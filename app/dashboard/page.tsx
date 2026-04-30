"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

const stats = [
  { label: "이번 달 리뷰", value: "128", change: "+34%" },
  { label: "직원 팁 총액", value: "286,000원", change: "+18%" },
  { label: "쿠폰 발급", value: "96장", change: "+21%" },
  { label: "쿠폰 사용률", value: "43%", change: "+7%" },
];

const staffRanking = [
  {
    name: "지윤",
    role: "매장 매니저",
    reviews: 48,
    tips: 116000,
    tier: "Master",
    badge: "상담 장인",
    percentile: "서울 카페 응대 상위 3%",
    nextGoal: "Legend까지 칭찬 리뷰 12개",
    topTag: "설명이 자세해요",
    score: 96,
  },
  {
    name: "민호",
    role: "홀 담당",
    reviews: 43,
    tips: 97000,
    tier: "Pro",
    badge: "스피드 마스터",
    percentile: "매장 내 빠른 응대 1위",
    nextGoal: "Master까지 칭찬 리뷰 7개",
    topTag: "응대가 빨라요",
    score: 91,
  },
  {
    name: "서연",
    role: "바리스타",
    reviews: 37,
    tips: 73000,
    tier: "Pro",
    badge: "친절 끝판왕",
    percentile: "친절 키워드 상위 10%",
    nextGoal: "Master까지 칭찬 리뷰 9개",
    topTag: "친절해요",
    score: 88,
  },
];

const recentReviews = [
  {
    staff: "지윤",
    text: "예약 확인부터 자리 안내까지 차분하게 도와주셔서 좋았어요.",
    tags: ["설명이 자세해요", "친절해요"],
    tip: 3000,
    coupon: "발급",
  },
  {
    staff: "민호",
    text: "바쁜 시간인데도 요청을 빠르게 처리해주셨어요.",
    tags: ["응대가 빨라요"],
    tip: 5000,
    coupon: "사용 완료",
  },
  {
    staff: "서연",
    text: "처음 온 매장인데 메뉴 추천이 좋아서 만족했습니다.",
    tags: ["다시 방문하고 싶어요", "친절해요"],
    tip: 1000,
    coupon: "발급",
  },
];

const revenueItems = [
  { label: "매장 월 이용료", value: "29,000원", note: "사장님 결제" },
  { label: "팁 결제 수수료", value: "데모 7%", note: "직원 팁에서 플랫폼 수수료" },
  { label: "프리미엄 기능", value: "준비중", note: "알림톡, 다지점, 리포트" },
];

const tierRules = [
  { tier: "Rookie", rule: "칭찬 리뷰 0~9개" },
  { tier: "Pro", rule: "칭찬 리뷰 10~39개" },
  { tier: "Master", rule: "칭찬 리뷰 40~79개" },
  { tier: "Legend", rule: "칭찬 리뷰 80개 이상" },
];

export default function DashboardPage() {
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

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.replace("/login");
        return;
      }

      setUser(session.user);
      setIsCheckingAuth(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  if (isCheckingAuth) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f7f8] px-5 text-[#1f2933]">
        <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
          <p className="text-lg font-black">로그인 상태를 확인하고 있어요.</p>
          <p className="mt-2 text-sm text-[#687484]">잠시만 기다려주세요.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f7f8] text-[#1f2933]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-6 sm:px-8">
        <header className="flex flex-col justify-between gap-4 border-b border-[#dde2e7] pb-5 sm:flex-row sm:items-end">
          <div>
            <Link href="/" className="text-sm font-bold text-[#596371]">
              칭찬QR
            </Link>
            <h1 className="mt-2 text-4xl font-black tracking-tight">
              브라운테이블 성수 대시보드
            </h1>
            <p className="mt-2 text-base text-[#596371]">
              리뷰, 직원 팁, 쿠폰 성과, 구독 수익 구조를 한 화면에서 봅니다.
            </p>
            <p className="mt-2 text-sm font-bold text-[#46684f]">
              로그인 계정: {user?.email}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/dashboard/staff"
              className="w-fit rounded-full bg-[#d45232] px-5 py-3 text-sm font-bold text-white"
            >
              직원 관리
            </Link>
            <Link
              href="/dashboard/qr"
              className="w-fit rounded-full bg-[#46684f] px-5 py-3 text-sm font-bold text-white"
            >
              QR 만들기
            </Link>
            <Link
              href="/r/demo-store"
              className="w-fit rounded-full bg-[#1f2933] px-5 py-3 text-sm font-bold text-white"
            >
              QR 리뷰 페이지 열기
            </Link>
            <button
              onClick={handleLogout}
              className="w-fit rounded-full bg-white px-5 py-3 text-sm font-bold text-[#1f2933]"
            >
              로그아웃
            </button>
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <article
              key={item.label}
              className="rounded-2xl border border-[#e1e6eb] bg-white p-5"
            >
              <p className="text-sm font-bold text-[#687484]">{item.label}</p>
              <div className="mt-4 flex items-end justify-between gap-3">
                <p className="text-3xl font-black">{item.value}</p>
                <p className="rounded-full bg-[#e8f4eb] px-3 py-1 text-sm font-black text-[#46684f]">
                  {item.change}
                </p>
              </div>
            </article>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <article className="rounded-2xl border border-[#e1e6eb] bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black">직원별 리뷰와 팁</h2>
                <p className="mt-1 text-sm text-[#687484]">
                  직원 보상은 칭찬 수, 팁 금액, 등급 성장을 함께 봅니다.
                </p>
              </div>
              <span className="rounded-full bg-[#fff2ea] px-3 py-1 text-sm font-black text-[#d45232]">
                월간
              </span>
            </div>

            <div className="mt-5 grid gap-3">
              {staffRanking.map((person, index) => (
                <div
                  key={person.name}
                  className="rounded-2xl border border-[#edf0f3] p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-full bg-[#1f2933] text-sm font-black text-white">
                        {index + 1}
                      </span>
                      <div>
                        <p className="font-black">{person.name}</p>
                        <p className="text-sm font-semibold text-[#687484]">
                          {person.role}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <span className="rounded-full bg-[#1f2933] px-3 py-1 text-xs font-black text-white">
                            {person.tier}
                          </span>
                          <span className="rounded-full bg-[#e8f4eb] px-3 py-1 text-xs font-black text-[#46684f]">
                            {person.badge}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right text-sm font-bold text-[#687484]">
                      <p>{person.reviews}개 리뷰</p>
                      <p className="text-[#46684f]">
                        팁 {person.tips.toLocaleString()}원
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-[#edf0f3]">
                    <div
                      className="h-2 rounded-full bg-[#d45232]"
                      style={{ width: `${person.score}%` }}
                    />
                  </div>
                  <p className="mt-3 text-sm font-bold text-[#46684f]">
                    대표 키워드: {person.topTag}
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <p className="rounded-xl bg-[#f6f7f8] px-3 py-2 text-xs font-black text-[#394554]">
                      {person.percentile}
                    </p>
                    <p className="rounded-xl bg-[#fff2ea] px-3 py-2 text-xs font-black text-[#d45232]">
                      {person.nextGoal}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-[#e1e6eb] bg-white p-5">
            <h2 className="text-xl font-black">수익 구조</h2>
            <div className="mt-5 grid gap-3">
              {revenueItems.map((item) => (
                <div key={item.label} className="rounded-2xl bg-[#f6f7f8] p-4">
                  <p className="text-sm font-bold text-[#687484]">{item.label}</p>
                  <p className="mt-1 text-2xl font-black">{item.value}</p>
                  <p className="mt-2 text-sm leading-6 text-[#596371]">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <article className="rounded-2xl border border-[#e1e6eb] bg-white p-5">
            <h2 className="text-xl font-black">등급 기준</h2>
            <p className="mt-1 text-sm text-[#687484]">
              하위 순위는 공개하지 않고 다음 성장 목표만 보여줍니다.
            </p>
            <div className="mt-5 grid gap-3">
              {tierRules.map((item) => (
                <div
                  key={item.tier}
                  className="flex items-center justify-between rounded-2xl bg-[#f6f7f8] px-4 py-3"
                >
                  <p className="font-black">{item.tier}</p>
                  <p className="text-sm font-bold text-[#687484]">{item.rule}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-[#e1e6eb] bg-white p-5">
            <h2 className="text-xl font-black">긍정 리더보드 원칙</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                "상위권은 신뢰 문구로 공개",
                "하위권은 비공개",
                "개선은 다음 목표로 안내",
              ].map((item) => (
                <div key={item} className="rounded-2xl bg-[#f6f7f8] p-4">
                  <p className="font-black">{item}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 rounded-2xl bg-[#fff2ea] p-4 text-sm font-bold leading-6 text-[#8a4d37]">
              예: “꼴찌입니다” 대신 “Pro까지 칭찬 리뷰 5개가 남았습니다”처럼
              직원이 받아들이기 쉬운 성장 문구를 사용합니다.
            </p>
          </article>
        </section>

        <section className="rounded-2xl border border-[#e1e6eb] bg-white p-5">
          <h2 className="text-xl font-black">최근 칭찬 리뷰</h2>
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {recentReviews.map((review) => (
              <div key={review.text} className="rounded-2xl bg-[#f6f7f8] p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-black">{review.staff}님</p>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-[#46684f]">
                    팁 {review.tip.toLocaleString()}원
                  </span>
                </div>
                <p className="mt-2 leading-7 text-[#394554]">{review.text}</p>
                <p className="mt-3 text-sm font-bold text-[#d45232]">
                  쿠폰 상태: {review.coupon}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {review.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#596371]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
