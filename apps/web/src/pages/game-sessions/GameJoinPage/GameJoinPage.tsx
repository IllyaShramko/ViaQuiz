import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import {
	useValidateJoinCodeMutation,
	useJoinGameRoomMutation,
	getGameSessionToken,
	saveGameSessionToken,
	removeGameSessionToken,
	PinCodeInput,
} from '../../../modules/game-session';
import {
	useUserContext,
	createLoginRedirectUrl,
	getUserDashboardPath,
} from '../../../modules/auth';
import { getAuthToken } from '../../../shared/api/headers';
import { useLocale } from '../../../shared/i18n/useLocale';
import {
	ArrowLeftIcon,
	ArrowRightIcon,
	LockIcon,
	LogoIcon,
	WarningIcon,
} from '../../../shared/ui/icons';
import styles from './GameJoinPage.module.css';

function formatPin(code: string): string {
	return code.length === 6 ? `${code.slice(0, 3)} ${code.slice(3)}` : code;
}

export function GameJoinPage() {
	const { locale, setLocale, t } = useLocale();
	const navigate = useNavigate();
	const [searchParams] = useSearchParams();
	const { user } = useUserContext();
	const sanitizedUrlCode = (searchParams.get('code') || '').replace(/\D/g, '').slice(0, 6);

	const [prevUrlCode, setPrevUrlCode] = useState(sanitizedUrlCode);
	const [step, setStep] = useState<1 | 2>(1);
	const [joinCode, setJoinCode] = useState(sanitizedUrlCode);
	const [nickname, setNickname] = useState('');
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [requiresAuth, setRequiresAuth] = useState(false);

	// Sync local state cleanly when URL query parameter changes without an effect
	if (sanitizedUrlCode !== prevUrlCode) {
		setPrevUrlCode(sanitizedUrlCode);
		setJoinCode(sanitizedUrlCode);
		setStep(1);
		setErrorMessage(null);
		setRequiresAuth(false);
	}

	const [validateCode, { isLoading: isValidating }] = useValidateJoinCodeMutation();
	const [joinRoom, { isLoading: isJoining }] = useJoinGameRoomMutation();

	const autoProcessedCodeRef = useRef<string | null>(null);

	const validateAndProceed = useCallback(
		async (cleanCode: string) => {
			try {
				const res = await validateCode({ joinCode: cleanCode }).unwrap();
				const isLoggedIn = !!getAuthToken();

				// Join immediately if user already has an authenticated account session
				if (isLoggedIn) {
					const joinRes = await joinRoom({ joinCode: cleanCode }).unwrap();
					if (joinRes.token) {
						saveGameSessionToken(joinRes.room.uuid, joinRes.token);
					}
					navigate(`/game/play/${joinRes.room.uuid}`);
					return;
				}

				// Prompt login when room is restricted to enrolled classroom students
				if (res.requiresAuth) {
					setRequiresAuth(true);
					setErrorMessage(t('join.error_auth_required'));
					return;
				}

				// Reuse stored anonymous session token for this room if still valid
				const existingToken = getGameSessionToken(res.roomUuid);
				if (existingToken) {
					try {
						const joinRes = await joinRoom({
							joinCode: cleanCode,
							gameToken: existingToken,
						}).unwrap();

						if (joinRes.token) {
							saveGameSessionToken(joinRes.room.uuid, joinRes.token);
						}
						navigate(`/game/play/${joinRes.room.uuid}`);
						return;
					} catch {
						removeGameSessionToken(res.roomUuid);
					}
				}

				setErrorMessage(null);
				setStep(2);
			} catch (err: unknown) {
				const error = err as { data?: { message?: string } };
				setErrorMessage(error.data?.message || t('join.error_pin_invalid'));
			}
		},
		[validateCode, joinRoom, navigate, t],
	);

	useEffect(() => {
		if (sanitizedUrlCode.length === 6 && autoProcessedCodeRef.current !== sanitizedUrlCode) {
			autoProcessedCodeRef.current = sanitizedUrlCode;
			void validateAndProceed(sanitizedUrlCode);
		}
	}, [sanitizedUrlCode, validateAndProceed]);

	const handleStepOneSubmit = async (e: React.SyntheticEvent) => {
		e.preventDefault();
		const cleanCode = joinCode.trim();
		if (cleanCode.length < 6) {
			setErrorMessage(t('join.error_pin_length'));
			return;
		}

		setErrorMessage(null);
		setRequiresAuth(false);
		await validateAndProceed(cleanCode);
	};

	const handlePinComplete = useCallback(
		(completedCode: string) => {
			if (isValidating || isJoining) return;
			setErrorMessage(null);
			setRequiresAuth(false);
			void validateAndProceed(completedCode);
		},
		[isValidating, isJoining, validateAndProceed],
	);

	const handleStepTwoSubmit = async (e: React.SyntheticEvent) => {
		e.preventDefault();
		const cleanNick = nickname.trim();
		if (!cleanNick) {
			setErrorMessage(t('join.error_name_required'));
			return;
		}

		setErrorMessage(null);
		try {
			const res = await joinRoom({
				joinCode: joinCode.trim(),
				nickname: cleanNick,
			}).unwrap();

			if (res.token) {
				saveGameSessionToken(res.room.uuid, res.token);
			}

			navigate(`/game/play/${res.room.uuid}`);
		} catch (err: unknown) {
			const error = err as { data?: { message?: string } };
			setErrorMessage(error.data?.message || t('join.error_join_failed'));
		}
	};

	const isStepOneBusy = isValidating || isJoining;
	const displayName =
		user?.firstName && user?.lastName
			? `${user.firstName} ${user.lastName}`
			: user?.firstName || user?.login || user?.email || '';

	return (
		<div className={styles.gameRoot}>
			<header className={styles.topBar}>
				<Link to="/" className={styles.logo}>
					<LogoIcon size={24} className={styles.logoIcon} aria-hidden="true" />
					<span>ViaQuiz</span>
				</Link>

				<div className={styles.topActions}>
					{user ? (
						<Link to={getUserDashboardPath(user)} className={styles.topLink}>
							{t('join.to_dashboard')}
						</Link>
					) : (
						<Link
							to={createLoginRedirectUrl('/join', 'student')}
							className={styles.topLink}
						>
							{t('join.sign_in')}
						</Link>
					)}
					<div className={styles.langSwitcher} role="group" aria-label={t('nav.language')}>
						<button
							type="button"
							className={`${styles.langBtn} ${locale === 'uk' ? styles.langBtnActive : ''}`}
							aria-pressed={locale === 'uk'}
							onClick={() => setLocale('uk')}
							title="Українська"
						>
							UA
						</button>
						<button
							type="button"
							className={`${styles.langBtn} ${locale === 'en' ? styles.langBtnActive : ''}`}
							aria-pressed={locale === 'en'}
							onClick={() => setLocale('en')}
							title="English"
						>
							EN
						</button>
					</div>
				</div>
			</header>

			<main className={styles.main}>
				<div className={styles.joinContainer}>
					{step === 1 ? (
						<form onSubmit={handleStepOneSubmit} className={styles.card} noValidate>
							<div className={styles.header}>
								<h1 className={styles.title}>{t('join.title')}</h1>
								<p className={styles.subtitle}>{t('join.subtitle')}</p>
							</div>

							<PinCodeInput
								value={joinCode}
								onChange={(nextCode) => {
									setJoinCode(nextCode);
									setErrorMessage(null);
									setRequiresAuth(false);
								}}
								onComplete={handlePinComplete}
								hasError={Boolean(errorMessage && !requiresAuth)}
								disabled={isStepOneBusy}
								autoFocus={sanitizedUrlCode.length < 6}
								ariaLabelPrefix={t('join.pin_digit_label')}
								groupAriaLabel={t('join.pin_group_label')}
							/>

							{errorMessage &&
								(requiresAuth ? (
									<div className={styles.authNotice} role="status">
										<LockIcon
											size={16}
											className={styles.authNoticeIcon}
											aria-hidden="true"
										/>
										<span>{errorMessage}</span>
									</div>
								) : (
									<div className={styles.errorBanner} role="alert">
										<WarningIcon
											size={16}
											className={styles.errorIcon}
											aria-hidden="true"
										/>
										<span>{errorMessage}</span>
									</div>
								))}

							{requiresAuth ? (
								<Link
									to={createLoginRedirectUrl(`/join?code=${joinCode.trim()}`, 'student')}
									className={styles.authRedirectBtn}
								>
									<span>{t('join.login_to_join')}</span>
									<ArrowRightIcon size={16} aria-hidden="true" />
								</Link>
							) : (
								<button
									type="submit"
									disabled={isStepOneBusy || joinCode.length < 6}
									className={`${styles.submitBtn} ${isStepOneBusy ? styles.submitBtnBusy : ''}`}
								>
									<span>{isStepOneBusy ? t('join.checking') : t('join.continue')}</span>
									{!isStepOneBusy && <ArrowRightIcon size={16} aria-hidden="true" />}
								</button>
							)}
						</form>
					) : (
						<form onSubmit={handleStepTwoSubmit} className={styles.card} noValidate>
							<div className={styles.stepMetaRow}>
								<button
									type="button"
									onClick={() => {
										setStep(1);
										setErrorMessage(null);
									}}
									className={styles.backBtn}
								>
									<ArrowLeftIcon size={16} aria-hidden="true" />
									<span>{t('join.change_code')}</span>
								</button>
								<span className={styles.codeBadge}>PIN {formatPin(joinCode)}</span>
							</div>

							<div className={styles.header}>
								<h1 className={styles.title}>{t('join.name_title')}</h1>
								<p className={styles.subtitle}>{t('join.name_subtitle')}</p>
							</div>

							<div className={styles.field}>
								<label htmlFor="join-nickname" className={styles.label}>
									{t('join.name_label')}
								</label>
								<input
									id="join-nickname"
									type="text"
									maxLength={30}
									autoComplete="nickname"
									enterKeyHint="done"
									required
									aria-invalid={Boolean(errorMessage)}
									aria-describedby={errorMessage ? 'join-nickname-error' : undefined}
									placeholder={t('join.name_placeholder')}
									value={nickname}
									onChange={(e) => {
										setNickname(e.target.value);
										setErrorMessage(null);
									}}
									className={`${styles.inputNickname} ${errorMessage ? styles.inputNicknameError : ''}`}
									autoFocus
								/>
							</div>

							{errorMessage && (
								<div id="join-nickname-error" className={styles.errorBanner} role="alert">
									<WarningIcon
										size={16}
										className={styles.errorIcon}
										aria-hidden="true"
									/>
									<span>{errorMessage}</span>
								</div>
							)}

							<button
								type="submit"
								disabled={isJoining || !nickname.trim()}
								className={`${styles.submitBtn} ${isJoining ? styles.submitBtnBusy : ''}`}
							>
								<span>{isJoining ? t('join.joining') : t('join.join_action')}</span>
								{!isJoining && <ArrowRightIcon size={16} aria-hidden="true" />}
							</button>
						</form>
					)}

					<div className={styles.footerLinks}>
						{user ? (
							<>
								{displayName && (
									<>
										<span className={styles.footerUser}>{displayName}</span>
										<span className={styles.footerDivider} aria-hidden="true">
											·
										</span>
									</>
								)}
								<Link to={getUserDashboardPath(user)} className={styles.footerLink}>
									{t('join.to_dashboard')}
								</Link>
							</>
						) : (
							<>
								<Link to="/" className={styles.footerLink}>
									{t('join.to_home')}
								</Link>
								<span className={styles.footerDivider} aria-hidden="true">
									·
								</span>
								<Link
									to={createLoginRedirectUrl('/join', 'student')}
									className={styles.footerLink}
								>
									{t('join.sign_in')}
								</Link>
							</>
						)}
					</div>
				</div>
			</main>
		</div>
	);
}
