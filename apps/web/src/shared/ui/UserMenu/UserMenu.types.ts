export interface UserMenuProps {
  user: {
    firstName?: string | null;
    lastName?: string | null;
    login?: string | null;
    email?: string | null;
  } | null;
  onLogout: () => void;
  profilePath?: string;
  settingsPath?: string | null;
  fallbackName?: string;
}
