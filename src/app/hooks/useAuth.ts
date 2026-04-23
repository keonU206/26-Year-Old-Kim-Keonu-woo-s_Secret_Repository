import { useMutation } from "@tanstack/react-query";
import { login, logout, signup } from "../api/auth";
import type { LoginPayload, SignupPayload } from "../types/user";

export function useLogin() {
  return useMutation({
    mutationFn: (payload: LoginPayload) => login(payload),
  });
}

export function useSignup() {
  return useMutation({
    mutationFn: (payload: SignupPayload) => signup(payload),
  });
}

export function useLogout() {
  return useMutation({
    mutationFn: () => logout(),
  });
}
