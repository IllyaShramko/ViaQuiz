import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import type { RegisterFormInputs } from '../../../../models';

export interface StepVerificationProps {
  register: UseFormRegister<RegisterFormInputs>;
  code: string;
  onCodeChange: (code: string) => void;
  errors: FieldErrors<RegisterFormInputs>;
  targetEmail: string;
  cooldown: number;
  onResend: () => void;
  onBack: () => void;
  onSubmitForm?: () => void;
  verificationError?: string | null;
  onClearError?: () => void;
  isSubmitting: boolean;
  isVisible: boolean;
}
