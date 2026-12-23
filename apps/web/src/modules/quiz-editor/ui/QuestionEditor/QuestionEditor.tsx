import { useEffect, useId, useRef, useState } from 'react';
import { VariantEditor } from '../VariantEditor';
import { TypeAnswerEditor } from '../TypeAnswerEditor';
import { useUploadImageMutation } from '../../api/quizEditorApi';
import { TrashLineIcon, UploadLineIcon } from '../editorIcons';
import type { QuestionEditorProps } from './QuestionEditor.types';
import styles from './QuestionEditor.module.css';

interface ScopedUploadError {
  questionId: number;
  message: string;
}

export function QuestionEditor({ question, onUpdate }: QuestionEditorProps) {
  const [uploadImage, { isLoading: isUploading }] = useUploadImageMutation();
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadErrorState, setUploadErrorState] = useState<ScopedUploadError | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const uploadErrorId = useId();

  const uploadError =
    uploadErrorState?.questionId === question.id ? uploadErrorState.message : null;

  // Fallback auto-resize for browsers without CSS `field-sizing: content`
  useEffect(() => {
    if (
      typeof window.CSS?.supports === 'function' &&
      window.CSS.supports('field-sizing', 'content')
    ) {
      return;
    }
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [question.text]);

  const handleFileUpload = async (file: File) => {
    setUploadErrorState(null);

    if (!file.type.startsWith('image/')) {
      setUploadErrorState({
        questionId: question.id,
        message: 'Оберіть файл зображення (PNG, JPG, WebP або GIF)',
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadErrorState({
        questionId: question.id,
        message: 'Розмір файлу не може перевищувати 5 МБ',
      });
      return;
    }

    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await uploadImage(formData).unwrap();
      if (res.data?.url) {
        onUpdate({ media: res.data.url });
      } else {
        setUploadErrorState({
          questionId: question.id,
          message: 'Сервер не повернув посилання на зображення',
        });
      }
    } catch (err) {
      console.error('Failed to upload image:', err);
      setUploadErrorState({
        questionId: question.id,
        message: 'Не вдалося завантажити зображення',
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
    // Reset input so the same file can be selected again if needed
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  return (
    <div className={styles['question-editor']}>
      <div className={styles['question-editor-header']}>
        <div
          className={styles['question-text-box']}
          onClick={() => textareaRef.current?.focus()}
        >
          <textarea
            ref={textareaRef}
            rows={1}
            className={styles['question-text-input']}
            placeholder="Текст запитання"
            aria-label="Текст запитання"
            value={question.text}
            onChange={(e) => onUpdate({ text: e.target.value })}
          />
        </div>

        <div className={styles['question-media-block']}>
          <div className={styles['question-media-area']}>
            <input
              type="file"
              ref={fileInputRef}
              className={styles['hidden-input']}
              onChange={handleFileChange}
              accept="image/png,image/jpeg,image/webp,image/gif"
              aria-describedby={uploadError ? uploadErrorId : undefined}
            />

            {question.media ? (
              <div className={styles['media-preview']}>
                <img src={question.media} alt="Зображення питання" />
                <button
                  type="button"
                  className={styles['media-remove-btn']}
                  onClick={() => {
                    setUploadErrorState(null);
                    onUpdate({ media: null });
                  }}
                  title="Видалити зображення"
                >
                  <TrashLineIcon size={14} />
                  <span>Видалити</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                className={`${styles['media-placeholder']} ${isDragOver ? styles['is-dragover'] : ''} ${isUploading ? styles['is-uploading'] : ''}`}
                onClick={() => !isUploading && fileInputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                disabled={isUploading}
              >
                {isUploading ? (
                  <div className={styles['media-placeholder-inner']}>
                    <div className={styles['media-upload-spinner']} aria-hidden="true" />
                    <span className={styles['placeholder-main']}>Завантаження</span>
                  </div>
                ) : (
                  <div className={styles['media-placeholder-inner']}>
                    <span className={styles['media-icon-chip']}>
                      <UploadLineIcon size={16} />
                    </span>
                    <span className={styles['placeholder-main']}>Додати зображення</span>
                    <span className={styles['placeholder-sub']}>PNG, JPG, WebP · до 5 МБ</span>
                  </div>
                )}
              </button>
            )}
          </div>

          {uploadError && (
            <p id={uploadErrorId} className={styles['media-error']} role="alert">
              {uploadError}
            </p>
          )}
        </div>
      </div>

      <div className={styles['question-editor-body']}>
        {(question.type === 'ONE_ANSWER' || question.type === 'MANY_ANSWERS') && (
          <VariantEditor
            variants={question.variants}
            questionType={question.type}
            onChange={(variants) => onUpdate({ variants })}
          />
        )}

        {(question.type === 'TYPE_ANSWER_V1' || question.type === 'TYPE_ANSWER_V2') && (
          <TypeAnswerEditor
            variants={question.variants}
            answerType={question.type}
            onChange={(variants) => onUpdate({ variants })}
          />
        )}
      </div>
    </div>
  );
}
