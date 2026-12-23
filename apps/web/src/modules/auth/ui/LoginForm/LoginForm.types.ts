export type AuthRole = 'teacher' | 'student';

export {
  createTeacherLoginSchema,
  createStudentLoginSchema,
  teacherLoginSchema,
  studentLoginSchema,
  type TeacherLoginFormData,
  type StudentLoginFormData,
} from '../../models/validators';

export interface LoginFormProps {
  onSuccess?: () => void;
  onError?: (error: string) => void;
  defaultRole?: AuthRole;
}
