import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { AppShell } from "../components/common/AppShell";
import { GradientButton } from "../components/common/GradientButton";
import { useLogin, useSignup } from "../hooks/useAuth";
import type { SignupPayload, Weekday, BusinessType } from "../types/user";

export default function LoginPage({
  initialMode = "login",
}: {
  initialMode?: "login" | "signup";
}) {
  const [isLogin, setIsLogin] = useState(initialMode === "login");

  return (
    <AppShell variant="auth">
      <AnimatePresence mode="wait">
        {isLogin ? (
          <motion.div
            key="login"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <LoginScreen onSwitchToSignup={() => setIsLogin(false)} />
          </motion.div>
        ) : (
          <motion.div
            key="signup"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <SignupScreen onSwitchToLogin={() => setIsLogin(true)} />
          </motion.div>
        )}
      </AnimatePresence>
    </AppShell>
  );
}

const inputClass =
  "w-full px-4 py-3.5 rounded-xl bg-white border-2 border-[#e2e8f0] focus:border-[#0EA5E9] focus:outline-none transition-colors placeholder:text-[#94a3b8]";

function LoginScreen({ onSwitchToSignup }: { onSwitchToSignup: () => void }) {
  const navigate = useNavigate();
  const loginMutation = useLogin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [autoLogin, setAutoLogin] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await loginMutation.mutateAsync({ email, password, autoLogin });
      navigate("/main");
    } catch {
      alert("로그인에 실패했습니다.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center lg:text-left"
      >
        <div className="w-16 h-16 mx-auto lg:mx-0 mb-4 rounded-2xl bg-gradient-to-br from-[#0EA5E9] to-[#38BDF8] flex items-center justify-center lg:hidden">
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h1 className="text-[32px] font-semibold text-[#1e293b] mb-2">로그인</h1>
        <p className="text-[#64748b]">계정에 로그인하세요</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-5"
      >
        <div className="space-y-2">
          <label className="block text-sm text-[#334155]">이메일</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@email.com"
            className={inputClass}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm text-[#334155]">비밀번호</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className={inputClass}
            required
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="auto-login"
            checked={autoLogin}
            onChange={(e) => setAutoLogin(e.target.checked)}
            className="w-5 h-5 rounded-md border-2 border-[#e2e8f0] text-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 focus:ring-offset-0 cursor-pointer accent-[#0EA5E9]"
          />
          <label htmlFor="auto-login" className="text-sm text-[#334155] cursor-pointer">
            자동 로그인
          </label>
        </div>

        <GradientButton type="submit" disabled={loginMutation.isPending}>
          {loginMutation.isPending ? "로그인 중..." : "로그인"}
        </GradientButton>

        <button
          type="button"
          className="w-full text-sm text-[#64748b] hover:text-[#0EA5E9] transition-colors"
        >
          비밀번호를 잊으셨나요?
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center pt-4 border-t border-[#e2e8f0]"
      >
        <span className="text-[#64748b]">계정이 없으신가요? </span>
        <button
          type="button"
          onClick={onSwitchToSignup}
          className="text-[#0EA5E9] font-medium hover:underline"
        >
          회원가입
        </button>
      </motion.div>
    </form>
  );
}

function SignupScreen({ onSwitchToLogin }: { onSwitchToLogin: () => void }) {
  const navigate = useNavigate();
  const signupMutation = useSignup();
  const [form, setForm] = useState<SignupPayload>({
    username: "",
    password: "",
    email: "",
    name: "",
    storeName: "",
    storeAddress: "",
    openTime: "",
    closeTime: "",
    orderDay: "월",
    businessType: "카페",
  });

  const setField = <K extends keyof SignupPayload>(key: K, value: SignupPayload[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signupMutation.mutateAsync(form);
      navigate("/main");
    } catch {
      alert("회원가입에 실패했습니다.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pb-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center lg:text-left"
      >
        <div className="w-16 h-16 mx-auto lg:mx-0 mb-4 rounded-2xl bg-gradient-to-br from-[#0EA5E9] to-[#38BDF8] flex items-center justify-center lg:hidden">
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
        </div>
        <h1 className="text-[32px] font-semibold text-[#1e293b] mb-2">회원가입</h1>
        <p className="text-[#64748b]">가게 정보를 입력하세요</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <Field label="아이디">
          <input
            type="text"
            value={form.username}
            onChange={(e) => setField("username", e.target.value)}
            placeholder="아이디를 입력하세요"
            className={inputClass}
            required
          />
        </Field>

        <Field label="비밀번호">
          <input
            type="password"
            value={form.password}
            onChange={(e) => setField("password", e.target.value)}
            placeholder="••••••••"
            className={inputClass}
            required
          />
        </Field>

        <Field label="이메일">
          <input
            type="email"
            value={form.email}
            onChange={(e) => setField("email", e.target.value)}
            placeholder="example@email.com"
            className={inputClass}
            required
          />
        </Field>

        <Field label="이름">
          <input
            type="text"
            value={form.name}
            onChange={(e) => setField("name", e.target.value)}
            placeholder="홍길동"
            className={inputClass}
            required
          />
        </Field>

        <Field label="상호명">
          <input
            type="text"
            value={form.storeName}
            onChange={(e) => setField("storeName", e.target.value)}
            placeholder="가게 이름을 입력하세요"
            className={inputClass}
            required
          />
        </Field>

        <Field label="가게 주소">
          <input
            type="text"
            value={form.storeAddress}
            onChange={(e) => setField("storeAddress", e.target.value)}
            placeholder="서울시 강남구 테헤란로 123"
            className={inputClass}
            required
          />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="오픈 시간">
            <input
              type="time"
              value={form.openTime}
              onChange={(e) => setField("openTime", e.target.value)}
              className={inputClass}
              required
            />
          </Field>
          <Field label="마감 시간">
            <input
              type="time"
              value={form.closeTime}
              onChange={(e) => setField("closeTime", e.target.value)}
              className={inputClass}
              required
            />
          </Field>
        </div>

        <Field label="발주 요일">
          <select
            value={form.orderDay}
            onChange={(e) => setField("orderDay", e.target.value as Weekday)}
            className={`${inputClass} text-[#1e293b]`}
          >
            {(["월", "화", "수", "목", "금", "토", "일"] as Weekday[]).map((d) => (
              <option key={d} value={d}>{d}요일</option>
            ))}
          </select>
        </Field>

        <Field label="업종">
          <select
            value={form.businessType}
            onChange={(e) => setField("businessType", e.target.value as BusinessType)}
            className={`${inputClass} text-[#1e293b]`}
          >
            {(["카페", "음식점", "베이커리", "편의점", "마트", "기타"] as BusinessType[]).map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </Field>

        <GradientButton type="submit" disabled={signupMutation.isPending}>
          {signupMutation.isPending ? "가입 중..." : "가입하기"}
        </GradientButton>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center pt-4 border-t border-[#e2e8f0]"
      >
        <span className="text-[#64748b]">이미 계정이 있으신가요? </span>
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="text-[#0EA5E9] font-medium hover:underline"
        >
          로그인
        </button>
      </motion.div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm text-[#334155]">{label}</label>
      {children}
    </div>
  );
}
