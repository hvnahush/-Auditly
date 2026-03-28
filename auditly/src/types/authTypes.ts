
export interface SignupPayload {
  name: string;
  email: string;
  password: string;
}

// type for user object
export interface User {
  id: string;
  name: string;
  email: string;
}

// Zustand store type
export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;

  signup: (data: SignupPayload) => Promise<void>;
}