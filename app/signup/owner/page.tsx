"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";

const industries = [
  "카페",
  "음식점",
  "미용실/네일샵",
  "헬스장/PT샵",
  "학원",
  "숙박업",
  "기타",
];

export default function OwnerSignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [storeName, setStoreName] = useState("");
  const [storeIndustry, setStoreIndustry] = useState("카페");
  const [storeAddress, setStoreAddress] = useState("");
  const [rewardText, setRewardText] = useState("다음 방문 3,000원 할인");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          role: "owner",
          store_name: storeName,
          store_industry: storeIndustry,
          store_address: storeAddress,
          reward_text: rewardText,
        },
      },
    });

    setIsSubmitting(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    if (!data.session) {
      setMessage("가입 확인 이메일을 보냈어요. 이메일 인증 후 로그인해주세요.");
      return;
    }

    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen bg-[#f7f4ed] px-5 py-8 text-[#1f2933]">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col justify-center">
        <Link href="/signup" className="mb-6 text-xl font-black">
          ← 역할 선택으로
        </Link>
        <div className="rounded-[28px] bg-white p-6 shadow-xl shadow-[#8b7d6b]/15">
          <p className="text-sm font-black text-[#46684f]">사장님 회원가입</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight">
            매장 QR 운영을 시작합니다.
          </h1>
          <p className="mt-3 leading-7 text-[#596371]">
            매장 정보와 기본 쿠폰 혜택을 입력하면 직원 관리와 대시보드 운영을
            시작할 수 있습니다.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-5">
            <section className="rounded-2xl bg-[#fbfaf7] p-4">
              <h2 className="text-lg font-black">기본 계정 정보</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold">
                  이름
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                    className="rounded-2xl border border-[#e2dbcf] bg-white px-4 py-3 text-base outline-none focus:border-[#d45232]"
                    placeholder="홍길동"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold">
                  이메일
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    className="rounded-2xl border border-[#e2dbcf] bg-white px-4 py-3 text-base outline-none focus:border-[#d45232]"
                    placeholder="owner@example.com"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold sm:col-span-2">
                  비밀번호
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    minLength={6}
                    className="rounded-2xl border border-[#e2dbcf] bg-white px-4 py-3 text-base outline-none focus:border-[#d45232]"
                    placeholder="6자 이상"
                  />
                </label>
              </div>
            </section>

            <section className="rounded-2xl border border-[#e5ded2] p-4">
              <h2 className="text-lg font-black">매장 정보</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold">
                  가게 이름
                  <input
                    value={storeName}
                    onChange={(event) => setStoreName(event.target.value)}
                    required
                    className="rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] px-4 py-3 text-base outline-none focus:border-[#d45232]"
                    placeholder="예: 브라운테이블 성수"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold">
                  업종
                  <select
                    value={storeIndustry}
                    onChange={(event) => setStoreIndustry(event.target.value)}
                    className="rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] px-4 py-3 text-base outline-none focus:border-[#d45232]"
                  >
                    {industries.map((industry) => (
                      <option key={industry}>{industry}</option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-bold">
                  매장 위치
                  <input
                    value={storeAddress}
                    onChange={(event) => setStoreAddress(event.target.value)}
                    className="rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] px-4 py-3 text-base outline-none focus:border-[#d45232]"
                    placeholder="예: 서울 성동구"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold">
                  기본 쿠폰 혜택
                  <input
                    value={rewardText}
                    onChange={(event) => setRewardText(event.target.value)}
                    required
                    className="rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] px-4 py-3 text-base outline-none focus:border-[#d45232]"
                    placeholder="예: 다음 방문 3,000원 할인"
                  />
                </label>
              </div>
            </section>

            {message ? (
              <p className="rounded-2xl bg-[#fff2ea] px-4 py-3 text-sm font-bold text-[#d45232]">
                {message}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-full bg-[#d45232] px-5 py-4 text-base font-black text-white disabled:cursor-not-allowed disabled:bg-[#c8beb2]"
            >
              {isSubmitting ? "가입 중..." : "사장님 계정 만들기"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
