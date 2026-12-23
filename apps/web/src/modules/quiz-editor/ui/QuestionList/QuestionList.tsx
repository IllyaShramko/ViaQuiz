import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type Modifier,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { QuestionListProps, SortableItemProps } from './QuestionList.types';
import {
  CopyLineIcon,
  GripLineIcon,
  MultiChoiceLineIcon,
  PlusLineIcon,
  SingleChoiceLineIcon,
  TrashLineIcon,
  TypeLettersLineIcon,
  TypeWordLineIcon,
  WarningLineIcon,
} from '../editorIcons';
import { validateQuestion } from '../../utils/quizValidation';
import styles from './QuestionList.module.css';

const restrictToVerticalAxis: Modifier = ({ transform }) => {
  return {
    ...transform,
    x: 0,
  };
};

function getTypeIcon(type: string) {
  switch (type) {
    case 'ONE_ANSWER':
      return <SingleChoiceLineIcon size={16} />;
    case 'MANY_ANSWERS':
      return <MultiChoiceLineIcon size={16} />;
    case 'TYPE_ANSWER_V1':
      return <TypeWordLineIcon size={16} />;
    case 'TYPE_ANSWER_V2':
      return <TypeLettersLineIcon size={16} />;
    default:
      return null;
  }
}

function SortableQuestionItem({
  question,
  index,
  isSelected,
  onSelect,
  onDelete,
  onDuplicate,
}: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: question.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(
      transform ? { ...transform, x: 0, scaleX: 1, scaleY: 1 } : null,
    ),
    transition,
    opacity: isDragging ? 0.6 : 1,
    zIndex: isDragging ? 10 : 'auto',
  };

  const questionErrors = validateQuestion(question, index);
  const isValid = questionErrors.length === 0;
  const formattedIndex = String(index + 1).padStart(2, '0');
  const trimmedText = question.text.trim();

  const handleRowKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(question.id);
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${styles['question-list-item']} ${isSelected ? styles['selected'] : ''} ${isDragging ? styles['is-dragging'] : ''}`}
      onClick={() => onSelect(question.id)}
      onKeyDown={handleRowKeyDown}
      role="button"
      tabIndex={0}
      aria-current={isSelected ? 'true' : undefined}
    >
      <div
        className={styles['question-list-item-drag-handle']}
        aria-label="Перетягнути питання"
        {...attributes}
        {...listeners}
      >
        <GripLineIcon size={16} />
      </div>

      <div className={styles['question-list-item-content']}>
        <div className={styles['question-list-item-header']}>
          <span className={styles['question-list-item-number']}>{formattedIndex}</span>
          <span className={styles['question-list-item-icon']}>{getTypeIcon(question.type)}</span>
          {!isValid && (
            <span
              className={styles['question-list-item-warning-badge']}
              title={questionErrors.join('\n')}
              aria-label={questionErrors.join(', ')}
            >
              <WarningLineIcon size={14} />
            </span>
          )}
        </div>
        <div
          className={`${styles['question-list-item-text']} ${!trimmedText ? styles['is-empty'] : ''}`}
        >
          {trimmedText || 'Без тексту'}
        </div>
      </div>

      <div className={styles['question-list-item-actions']}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDuplicate(question.id);
          }}
          title="Дублювати"
          aria-label="Дублювати"
        >
          <CopyLineIcon size={14} />
        </button>
        <button
          type="button"
          className={styles['delete-btn']}
          onClick={(e) => {
            e.stopPropagation();
            onDelete(question.id);
          }}
          title="Видалити"
          aria-label="Видалити"
        >
          <TrashLineIcon size={14} />
        </button>
      </div>
    </div>
  );
}

export function QuestionList({
  questions,
  selectedId,
  onSelect,
  onAdd,
  onDelete,
  onDuplicate,
  onReorder,
}: QuestionListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = questions.findIndex((q) => q.id === active.id);
      const newIndex = questions.findIndex((q) => q.id === over.id);

      const newQuestions = [...questions];
      const [moved] = newQuestions.splice(oldIndex, 1);
      newQuestions.splice(newIndex, 0, moved);

      onReorder(newQuestions.map((q) => q.id));
    }
  };

  return (
    <aside className={styles['question-list-sidebar']}>
      <div className={styles['question-list-header']}>
        <span className={styles['question-list-label']}>Питання</span>
        <span className={styles['question-list-count']}>{questions.length}</span>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis]}
        onDragEnd={handleDragEnd}
      >
        <div className={styles['question-list-items']}>
          <SortableContext
            items={questions.map((q) => q.id)}
            strategy={verticalListSortingStrategy}
          >
            {questions.map((q, i) => (
              <SortableQuestionItem
                key={q.id}
                question={q}
                index={i}
                isSelected={q.id === selectedId}
                onSelect={onSelect}
                onDelete={onDelete}
                onDuplicate={onDuplicate}
              />
            ))}
          </SortableContext>
        </div>
      </DndContext>

      <div className={styles['question-list-footer']}>
        <button type="button" className={styles['add-question-btn']} onClick={onAdd}>
          <PlusLineIcon size={16} />
          <span>Додати питання</span>
        </button>
      </div>
    </aside>
  );
}
