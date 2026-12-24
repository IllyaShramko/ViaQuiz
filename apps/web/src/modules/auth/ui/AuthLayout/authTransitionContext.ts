import { createContext, useContext } from 'react';

export interface AuthTransitionContextValue {
  navigateWithTransition: (to: string) => void;
  isTransitioning: boolean;
}

export const AuthTransitionContext = createContext<AuthTransitionContextValue | null>(null);

export function useAuthTransition() {
  return useContext(AuthTransitionContext);
}
