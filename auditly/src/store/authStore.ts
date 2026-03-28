import { create } from "zustand";
import type { AuthState, SignupPayload } from "../types/authTypes";

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  error: null,

  signup: async (data: SignupPayload) => {

    set({ loading: true, error: null });

    try {
      await new Promise((resolve) =>
        setTimeout(resolve, 1000)
      );

      set({
        user: {
          id: "1",
          name: data.name,
          email: data.email
        },
        loading: false
      });

    } catch (error) {

      set({
        loading: false,
        error: "Failed to sign up"
      });

    }
  }
}));