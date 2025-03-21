
export type AuthAction =
  | { type: 'TOGGLE_PASSWORD_VISIBILITY' }
  | { type: 'SET_ERROR'; payload: string | null };