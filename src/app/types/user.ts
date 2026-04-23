export type BusinessType =
  | "카페"
  | "음식점"
  | "베이커리"
  | "편의점"
  | "마트"
  | "기타";

export type Weekday = "월" | "화" | "수" | "목" | "금" | "토" | "일";

export interface User {
  id: number;
  username: string;
  email: string;
  name: string;
  storeName: string;
  storeAddress: string;
  openTime: string;
  closeTime: string;
  orderDay: Weekday;
  businessType: BusinessType;
}

export interface LoginPayload {
  email: string;
  password: string;
  autoLogin?: boolean;
}

export interface SignupPayload {
  username: string;
  password: string;
  email: string;
  name: string;
  storeName: string;
  storeAddress: string;
  openTime: string;
  closeTime: string;
  orderDay: Weekday;
  businessType: BusinessType;
}
