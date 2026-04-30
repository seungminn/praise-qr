"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setIsSubmitting(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    const role = data.user?.user_metadata?.role;
    router.push(role === "staff" ? "/staff" : "/dashboard");
  }

  return (
    <main className="min-h-screen bg-[#f7f4ed] px-5 py-8 text-[#1f2933]">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-center">
        <Link href="/" className="mb-6 text-xl font-black">
          칭찬QR
        </Link>
        <div className="rounded-[28px] bg-white p-6 shadow-xl shadow-[#8b7d6b]/15">
          <p className="text-sm font-black text-[#46684f]">로그인</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight">
            내 역할에 맞는 화면으로 이동합니다.
          </h1>
          <p className="mt-3 leading-7 text-[#596371]">
            직원은 내 칭찬과 팁 화면으로, 사장님은 매장 대시보드로 이동합니다.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
            <label className="grid gap-2 text-sm font-bold">
              이메일
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] px-4 py-3 text-base outline-none focus:border-[#d45232]"
                placeholder="owner@example.com"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              비밀번호
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                minLength={6}
                className="rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] px-4 py-3 text-base outline-none focus:border-[#d45232]"
                placeholder="6자 이상"
              />
            </label>

            {message ? (
              <p className="rounded-2xl bg-[#fff2ea] px-4 py-3 text-sm font-bold text-[#d45232]">
                {message}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-full bg-[#1f2933] px-5 py-4 text-base font-black text-white disabled:cursor-not-allowed disabled:bg-[#9aa4af]"
            >
              {isSubmitting ? "로그인 중..." : "로그인"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm font-bold text-[#596371]">
            계정이 없다면{" "}
            <Link href="/signup" className="text-[#d45232]">
              회원가입
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
