import type { LoginPayload, SignupPayload, User } from "../types/user";
import { sleep } from "../lib/sleep";

export interface AuthResult {
  user: User;
  token: string;
}

const MOCK_USER: User = {
  id: 1,
  username: "demo",
  email: "demo@example.com",
  name: "홍길동",
  storeName: "데모 치킨",
  storeAddress: "서울시 강남구 테헤란로 123",
  openTime: "09:00",
  closeTime: "22:00",
  orderDay: "월",
  businessType: "음식점",
};

export async function login(_payload: LoginPayload): Promise<AuthResult> {
  await sleep(400);
  return { user: MOCK_USER, token: "mock-token" };
  // return apiClient.post<AuthResult>("/auth/login", _payload);
}

export async function signup(payload: SignupPayload): Promise<AuthResult> {
  await sleep(500);
  return {
    user: { ...MOCK_USER, ...payload, id: Date.now() },
    token: "mock-token",
  };
  // return apiClient.post<AuthResult>("/auth/signup", payload);
}

export async function logout(): Promise<void> {
  await sleep(100);
  // return apiClient.post<void>("/auth/logout", {});
}
