import type { InputHTMLAttributes } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';

export interface PasswordInputProps {
  id: string;
  placeholder?: string;
  registration: UseFormRegisterReturn;
  error?: string;
  showPasswordLabel?: string;
  hidePasswordLabel?: string;
  disabled?: boolean;
  autoComplete?: string;
  enterKeyHint?: InputHTMLAttributes<HTMLInputElement>['enterKeyHint'];
  required?: boolean;
  ariaDescribedBy?: string;
}
