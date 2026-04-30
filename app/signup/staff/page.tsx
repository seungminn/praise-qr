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

export default function StaffSignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [workIndustry, setWorkIndustry] = useState("카페");
  const [jobTitle, setJobTitle] = useState("");
  const [career, setCareer] = useState("");
  const [currentStore, setCurrentStore] = useState("");
  const [portfolioName, setPortfolioName] = useState("");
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
          role: "staff",
          work_industry: workIndustry,
          job_title: jobTitle,
          career,
          current_store: currentStore,
          portfolio_name: portfolioName || name,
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

    router.push("/staff");
  }

  return (
    <main className="min-h-screen bg-[#f7f4ed] px-5 py-8 text-[#1f2933]">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col justify-center">
        <Link href="/signup" className="mb-6 text-xl font-black">
          ← 역할 선택으로
        </Link>
        <div className="rounded-[28px] bg-white p-6 shadow-xl shadow-[#8b7d6b]/15">
          <p className="text-sm font-black text-[#46684f]">직원 회원가입</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight">
            내 칭찬 프로필을 만듭니다.
          </h1>
          <p className="mt-3 leading-7 text-[#596371]">
            업태와 직종 정보를 기반으로 직원 성장 페이지와 포트폴리오가
            구성됩니다.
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
                    placeholder="name@example.com"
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
              <h2 className="text-lg font-black">직원 프로필 정보</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold">
                  일하는 업태
                  <select
                    value={workIndustry}
                    onChange={(event) => setWorkIndustry(event.target.value)}
                    className="rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] px-4 py-3 text-base outline-none focus:border-[#d45232]"
                  >
                    {industries.map((industry) => (
                      <option key={industry}>{industry}</option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-bold">
                  직종/역할
                  <input
                    value={jobTitle}
                    onChange={(event) => setJobTitle(event.target.value)}
                    required
                    className="rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] px-4 py-3 text-base outline-none focus:border-[#d45232]"
                    placeholder="예: 바리스타, 디자이너, 트레이너"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold">
                  경력
                  <input
                    value={career}
                    onChange={(event) => setCareer(event.target.value)}
                    className="rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] px-4 py-3 text-base outline-none focus:border-[#d45232]"
                    placeholder="예: 2년차"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold">
                  현재 근무 매장
                  <input
                    value={currentStore}
                    onChange={(event) => setCurrentStore(event.target.value)}
                    className="rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] px-4 py-3 text-base outline-none focus:border-[#d45232]"
                    placeholder="예: 브라운테이블 성수"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold sm:col-span-2">
                  포트폴리오 표시 이름
                  <input
                    value={portfolioName}
                    onChange={(event) => setPortfolioName(event.target.value)}
                    className="rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] px-4 py-3 text-base outline-none focus:border-[#d45232]"
                    placeholder="비워두면 이름으로 표시됩니다"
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
              {isSubmitting ? "가입 중..." : "직원 계정 만들기"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
