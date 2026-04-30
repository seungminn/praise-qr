"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

const employeeStats = [
  { label: "받은 칭찬", value: "37개", note: "이번 달 +12개" },
  { label: "응원 팁", value: "73,000원", note: "데모 정산 예정" },
  { label: "현재 등급", value: "Pro", note: "Master까지 9개" },
  { label: "대표 배지", value: "친절 끝판왕", note: "친절 키워드 1위" },
];

const badges = [
  { name: "친절 끝판왕", description: "친절해요 키워드가 가장 많이 선택됐어요." },
  { name: "상담 장인", description: "설명이 자세해요 리뷰가 쌓이고 있어요." },
  { name: "재방문 메이커", description: "다시 방문하고 싶어요 선택률이 높아요." },
];

const goals = [
  "Master 등급까지 칭찬 리뷰 9개",
  "응원 팁 100,000원까지 27,000원",
  "상담 장인 배지 강화까지 설명 리뷰 4개",
];

const reviews = [
  "처음 방문했는데 설명을 친절하게 해주셔서 편했어요.",
  "응대가 밝아서 기분 좋게 이용했습니다.",
  "메뉴 추천을 잘해주셔서 다음에도 오고 싶어요.",
];

const praiseTrend = [
  { month: "1월", reviews: 12, tips: 18000 },
  { month: "2월", reviews: 18, tips: 26000 },
  { month: "3월", reviews: 25, tips: 41000 },
  { month: "4월", reviews: 37, tips: 73000 },
];

const keywordShare = [
  { label: "친절해요", value: 42, color: "bg-[#46684f]" },
  { label: "설명이 자세해요", value: 28, color: "bg-[#d45232]" },
  { label: "다시 방문하고 싶어요", value: 18, color: "bg-[#1f2933]" },
  { label: "응대가 빨라요", value: 12, color: "bg-[#c7a15a]" },
];

const maxTrendValue = Math.max(...praiseTrend.map((item) => item.reviews));

export default function StaffPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function checkSession() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!isMounted) {
        return;
      }

      if (!session) {
        router.replace("/login");
        return;
      }

      setUser(session.user);
      setIsCheckingAuth(false);
    }

    checkSession();

    return () => {
      isMounted = false;
    };
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  if (isCheckingAuth) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f4ed] px-5 text-[#1f2933]">
        <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
          <p className="text-lg font-black">직원 화면을 준비하고 있어요.</p>
          <p className="mt-2 text-sm text-[#687484]">잠시만 기다려주세요.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f4ed] text-[#1f2933]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-6 sm:px-8">
        <header className="flex flex-col justify-between gap-4 border-b border-[#ded6c8] pb-5 sm:flex-row sm:items-end">
          <div>
            <Link href="/" className="text-sm font-bold text-[#596371]">
              칭찬QR
            </Link>
            <h1 className="mt-2 text-4xl font-black tracking-tight">
              직원 성장 페이지
            </h1>
            <p className="mt-2 text-base leading-7 text-[#596371]">
              내 칭찬 리뷰, 배지, 등급, 응원 팁을 확인하는 직원 전용 화면입니다.
            </p>
            <p className="mt-2 text-sm font-bold text-[#46684f]">
              로그인 계정: {user?.email}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="w-fit rounded-full bg-white px-5 py-3 text-sm font-bold text-[#1f2933]"
          >
            로그아웃
          </button>
        </header>

        <section className="rounded-[28px] bg-[#1f2933] p-6 text-white">
          <p className="text-sm font-black text-[#f4b08f]">내 프로필 상태</p>
          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-4xl font-black">Pro · 친절 끝판왕</h2>
              <p className="mt-3 leading-7 text-[#dce2e8]">
                고객 만족도 상위 10% 구간입니다. 하위 순위는 표시하지 않고,
                다음 성장 목표만 보여줍니다.
              </p>
            </div>
            <div className="rounded-2xl bg-white px-5 py-4 text-[#1f2933]">
              <p className="text-sm font-bold text-[#687484]">다음 목표</p>
              <p className="mt-1 text-xl font-black">Master까지 리뷰 9개</p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {employeeStats.map((item) => (
            <article key={item.label} className="rounded-2xl bg-white p-5">
              <p className="text-sm font-bold text-[#687484]">{item.label}</p>
              <p className="mt-3 text-3xl font-black">{item.value}</p>
              <p className="mt-2 text-sm font-bold text-[#46684f]">{item.note}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-2xl bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-black">칭찬 성장 추이</h2>
                <p className="mt-1 text-sm text-[#687484]">
                  리뷰가 꾸준히 쌓이는지 한눈에 봅니다.
                </p>
              </div>
              <span className="rounded-full bg-[#e8f4eb] px-3 py-1 text-sm font-black text-[#46684f]">
                +208%
              </span>
            </div>
            <div className="mt-6 flex h-56 items-end gap-3 rounded-2xl bg-[#f7f4ed] p-4">
              {praiseTrend.map((item) => (
                <div key={item.month} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex h-40 w-full items-end justify-center rounded-xl bg-white px-2 py-2">
                    <div
                      className="w-full rounded-t-xl bg-[#d45232]"
                      style={{
                        height: `${Math.max((item.reviews / maxTrendValue) * 100, 8)}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs font-black text-[#596371]">{item.month}</p>
                  <p className="text-sm font-black">{item.reviews}개</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl bg-white p-5">
            <h2 className="text-xl font-black">이번 달 핵심 지표</h2>
            <div className="mt-5 grid gap-4">
              <div>
                <div className="flex items-center justify-between text-sm font-bold">
                  <span>Master 등급 진행률</span>
                  <span>80%</span>
                </div>
                <div className="mt-2 h-3 rounded-full bg-[#edf0f3]">
                  <div className="h-3 w-4/5 rounded-full bg-[#46684f]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-sm font-bold">
                  <span>응원 팁 목표</span>
                  <span>73%</span>
                </div>
                <div className="mt-2 h-3 rounded-full bg-[#edf0f3]">
                  <div className="h-3 w-[73%] rounded-full bg-[#d45232]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-sm font-bold">
                  <span>재방문 키워드 강화</span>
                  <span>62%</span>
                </div>
                <div className="mt-2 h-3 rounded-full bg-[#edf0f3]">
                  <div className="h-3 w-[62%] rounded-full bg-[#1f2933]" />
                </div>
              </div>
            </div>
          </article>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-2xl bg-white p-5">
            <h2 className="text-xl font-black">칭찬 키워드 비중</h2>
            <div className="mt-5 grid gap-4">
              {keywordShare.map((keyword) => (
                <div key={keyword.label}>
                  <div className="flex items-center justify-between text-sm font-bold">
                    <span>{keyword.label}</span>
                    <span>{keyword.value}%</span>
                  </div>
                  <div className="mt-2 h-3 rounded-full bg-[#edf0f3]">
                    <div
                      className={`h-3 rounded-full ${keyword.color}`}
                      style={{ width: `${keyword.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl bg-white p-5">
            <h2 className="text-xl font-black">팁 성장 추이</h2>
            <div className="mt-5 grid gap-3">
              {praiseTrend.map((item) => (
                <div
                  key={item.month}
                  className="flex items-center justify-between rounded-2xl bg-[#f7f4ed] px-4 py-3"
                >
                  <p className="font-black">{item.month}</p>
                  <div className="flex flex-1 items-center gap-3 px-4">
                    <div className="h-2 flex-1 rounded-full bg-white">
                      <div
                        className="h-2 rounded-full bg-[#46684f]"
                        style={{ width: `${Math.min((item.tips / 73000) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                  <p className="text-sm font-black">
                    {item.tips.toLocaleString()}원
                  </p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          <article className="rounded-2xl bg-white p-5">
            <h2 className="text-xl font-black">내 배지</h2>
            <div className="mt-5 grid gap-3">
              {badges.map((badge) => (
                <div key={badge.name} className="rounded-2xl bg-[#f7f4ed] p-4">
                  <p className="font-black">{badge.name}</p>
                  <p className="mt-2 text-sm leading-6 text-[#596371]">
                    {badge.description}
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl bg-white p-5">
            <h2 className="text-xl font-black">다음 성장 목표</h2>
            <div className="mt-5 grid gap-3">
              {goals.map((goal) => (
                <div key={goal} className="rounded-2xl bg-[#fff2ea] p-4">
                  <p className="font-black text-[#d45232]">{goal}</p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="rounded-2xl bg-white p-5">
          <h2 className="text-xl font-black">최근 받은 칭찬</h2>
          <div className="mt-5 grid gap-3 lg:grid-cols-3">
            {reviews.map((review) => (
              <div key={review} className="rounded-2xl bg-[#f7f4ed] p-4">
                <p className="leading-7 text-[#394554]">{review}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
