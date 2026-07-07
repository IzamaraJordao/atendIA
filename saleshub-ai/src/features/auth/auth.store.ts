import { create } from "zustand";

export interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  token: string | null;
  user: User | null;

  signIn: (token: string, user: User) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem("@atendia:token"),

  user: JSON.parse(localStorage.getItem("@atendia:user") || "null"),

  signIn(token, user) {
    localStorage.setItem("@atendia:token", token);
    localStorage.setItem("@atendia:user", JSON.stringify(user));

    set({
      token,
      user,
    });
  },

  signOut() {
    localStorage.removeItem("@atendia:token");
    localStorage.removeItem("@atendia:user");

    set({
      token: null,
      user: null,
    });
  },
}));