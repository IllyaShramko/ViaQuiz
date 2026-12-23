import { useState, useEffect, type FormEvent } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { MailIcon, WarningIcon } from '../../../../shared';
import { useLocale } from '../../../../shared/i18n/useLocale';
import {
  useRegisterMutation,
  useCheckUniqueMutation,
  useSendCodeMutation,
} from '../../api/authApi';
import { useUserContext } from '../../context';
import {
  extractApiErrorMessage,
  getUserDashboardPath,
  getSafeRedirectUrl,
} from '../../utils';
import type { RegisterFormInputs } from '../../models';
import type { RegisterFormProps } from './RegisterForm.types';
import {
  RegisterSteps,
  StepCredentials,
  StepProfile,
  StepVerification,
} from './steps';
import styles from './RegisterForm.module.css';

export function RegisterForm({ onSuccess, onError }: RegisterFormProps) {
  const { t } = useLocale();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login: setAuthContext } = useUserContext();

  const [currentStep, setCurrentStep] = useState(0);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isCheckingUnique, setIsCheckingUnique] = useState(false);
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [targetEmail, setTargetEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');

  const [registerApi] = useRegisterMutation();
  const [checkUnique] = useCheckUniqueMutation();
  const [sendCode] = useSendCodeMutation();

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormInputs>({
    mode: 'onTouched',
    defaultValues: {
      code: '',
    },
  });

  useEffect(() => {
    let timer: number | undefined;
    if (cooldown > 0) {
      timer = window.setInterval(() => {
        setCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => {
      if (timer !== undefined) clearInterval(timer);
    };
  }, [cooldown]);

  const handleNextStep1 = async () => {
    const isValid = await trigger([
      'login',
      'email',
      'password',
      'confirmPassword',
    ]);
    if (!isValid) return;

    const { login, email } = getValues();
    try {
      setIsCheckingUnique(true);
      setServerError(null);
      const { loginIsTaken, emailIsTaken } = await checkUnique({
        login,
        email,
      }).unwrap();

      let hasError = false;
      if (loginIsTaken) {
        setError('login', {
          type: 'manual',
          message: t('register.error_login_taken'),
        });
        hasError = true;
      }
      if (emailIsTaken) {
        setError('email', {
          type: 'manual',
          message: t('register.error_email_taken'),
        });
        hasError = true;
      }

      if (!hasError) {
        setCurrentStep(1);
      }
    } catch (err: unknown) {
      const message = extractApiErrorMessage(err) || t('register.error_default');
      setServerError(message);
      if (onError) onError(message);
    } finally {
      setIsCheckingUnique(false);
    }
  };

  const moveToStep3 = async () => {
    const { email } = getValues();
    try {
      setIsSendingCode(true);
      setServerError(null);
      const response = await sendCode({ email }).unwrap();
      setTargetEmail(email);
      setCooldown(response.cooldownSeconds || 60);
      setCurrentStep(2);
    } catch (err: unknown) {
      const message = extractApiErrorMessage(err) || t('register.error_default');
      setServerError(message);
      if (onError) onError(message);
    } finally {
      setIsSendingCode(false);
    }
  };

  const handleNextStep2 = async () => {
    const isValid = await trigger(['firstName', 'lastName']);
    if (isValid) {
      await moveToStep3();
    }
  };

  const handleSkipStep2 = () => {
    void moveToStep3();
  };

  const handleCodeChange = (nextCode: string) => {
    if (serverError && currentStep === 2) {
      setServerError(null);
    }
    setVerificationCode(nextCode);
    setValue('code', nextCode, {
      shouldValidate: nextCode.length === 6 || Boolean(errors.code),
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  const handleResendCode = async () => {
    if (cooldown > 0) return;
    const { email } = getValues();
    try {
      setServerError(null);
      const response = await sendCode({ email }).unwrap();
      setCooldown(response.cooldownSeconds || 60);
      setVerificationCode('');
      setValue('code', '', { shouldValidate: false });
    } catch (err: unknown) {
      const message = extractApiErrorMessage(err) || t('register.error_default');
      setServerError(message);
      if (onError) onError(message);
    }
  };

  const onSubmit = async (data: RegisterFormInputs) => {
    if (currentStep !== 2) return;
    try {
      setServerError(null);
      const inviteToken = searchParams.get('inviteToken');
      const payload: RegisterFormInputs = {
        ...data,
        ...(inviteToken ? { inviteToken } : {}),
      };
      const response = await registerApi(payload).unwrap();
      setAuthContext(response.token, response.user);
      if (onSuccess) {
        onSuccess();
      } else {
        const defaultPath = inviteToken ? '/classes' : getUserDashboardPath(response.user);
        const targetUrl = getSafeRedirectUrl(searchParams, defaultPath);
        navigate(targetUrl, { replace: true });
      }
    } catch (err: unknown) {
      const message = extractApiErrorMessage(err) || t('register.error_default');
      setServerError(message);
      if (onError) onError(message);
    }
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    if (currentStep === 0) {
      e.preventDefault();
      void handleNextStep1();
      return;
    }
    if (currentStep === 1) {
      e.preventDefault();
      void handleNextStep2();
      return;
    }
    void handleSubmit(onSubmit)(e);
  };

  const inviteToken = searchParams.get('inviteToken');

  return (
    <div className={styles.wrapper}>
      {inviteToken && (
        <div className={styles.inviteNotice} role="status">
          <MailIcon size={16} className={styles.inviteIcon} aria-hidden="true" />
          <span>{t('register.invite_notice')}</span>
        </div>
      )}

      <RegisterSteps currentStep={currentStep} />

      {serverError && currentStep !== 2 && (
        <div className={styles.errorBanner} role="alert">
          <WarningIcon size={16} className={styles.errorIcon} aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <form className={styles.form} onSubmit={handleFormSubmit} noValidate>
        <StepCredentials
          register={register}
          errors={errors}
          getValues={getValues}
          onNext={handleNextStep1}
          isLoading={isCheckingUnique}
          isVisible={currentStep === 0}
        />

        <StepProfile
          register={register}
          onNext={handleNextStep2}
          onBack={() => setCurrentStep(0)}
          onSkip={handleSkipStep2}
          isLoading={isSendingCode}
          isVisible={currentStep === 1}
        />

        <StepVerification
          register={register}
          code={verificationCode}
          onCodeChange={handleCodeChange}
          errors={errors}
          targetEmail={targetEmail}
          cooldown={cooldown}
          onResend={handleResendCode}
          onBack={() => setCurrentStep(1)}
          onSubmitForm={() => void handleSubmit(onSubmit)()}
          verificationError={currentStep === 2 ? serverError : null}
          onClearError={() => setServerError(null)}
          isSubmitting={isSubmitting}
          isVisible={currentStep === 2}
        />
      </form>
    </div>
  );
}
