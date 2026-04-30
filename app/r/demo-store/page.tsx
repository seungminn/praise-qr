"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";

type Store = {
  id: string;
  name: string;
  slug: string;
  reward_text: string;
};

type StaffMember = {
  id: string;
  store_id: string;
  name: string;
  role: string;
  initial: string;
  summary: string;
  tip_enabled: boolean;
};

const praiseTags = [
  "친절해요",
  "응대가 빨라요",
  "설명이 자세해요",
  "다시 방문하고 싶어요",
  "분위기를 좋게 만들어요",
  "문제를 잘 해결해줘요",
];

const tipOptions = [1000, 3000, 5000];

function getStaffProof(name: string) {
  const profiles: Record<
    string,
    { tier: string; badge: string; percentile: string; nextGoal: string }
  > = {
    지윤: {
      tier: "Master",
      badge: "상담 장인",
      percentile: "서울 카페 응대 상위 3%",
      nextGoal: "Legend까지 칭찬 리뷰 12개",
    },
    민호: {
      tier: "Pro",
      badge: "스피드 마스터",
      percentile: "매장 내 빠른 응대 1위",
      nextGoal: "Master까지 칭찬 리뷰 7개",
    },
    서연: {
      tier: "Pro",
      badge: "친절 끝판왕",
      percentile: "친절 키워드 상위 10%",
      nextGoal: "Master까지 칭찬 리뷰 9개",
    },
  };

  return (
    profiles[name] ?? {
      tier: "Rookie",
      badge: "새로운 기대주",
      percentile: "첫 칭찬 데이터를 쌓는 중",
      nextGoal: "Pro까지 칭찬 리뷰 5개",
    }
  );
}

export default function ReviewPage() {
  const [store, setStore] = useState<Store | null>(null);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [selectedStaff, setSelectedStaff] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>(["친절해요"]);
  const [review, setReview] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [selectedTip, setSelectedTip] = useState<number | null>(3000);
  const [reviewId, setReviewId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [tipMessage, setTipMessage] = useState("");

  const staffMember = useMemo(
    () => staff.find((person) => person.id === selectedStaff) ?? null,
    [selectedStaff, staff],
  );

  useEffect(() => {
    let isMounted = true;

    async function loadStore() {
      const { data: storeData, error: storeError } = await supabase
        .from("stores")
        .select("id, name, slug, reward_text")
        .eq("slug", "demo-store")
        .single();

      if (!isMounted) {
        return;
      }

      if (storeError || !storeData) {
        setMessage(storeError?.message ?? "매장 정보를 찾을 수 없습니다.");
        setIsLoading(false);
        return;
      }

      setStore(storeData);

      const { data: staffData, error: staffError } = await supabase
        .from("store_members")
        .select("id, store_id, name, role, initial, summary, tip_enabled")
        .eq("store_id", storeData.id)
        .order("created_at", { ascending: true });

      if (!isMounted) {
        return;
      }

      if (staffError) {
        setMessage(staffError.message);
        setIsLoading(false);
        return;
      }

      const members = staffData ?? [];
      setStaff(members);
      setSelectedStaff(members[0]?.id ?? "");
      setIsLoading(false);
    }

    loadStore();

    return () => {
      isMounted = false;
    };
  }, []);

  function toggleTag(tag: string) {
    setSelectedTags((current) =>
      current.includes(tag)
        ? current.filter((item) => item !== tag)
        : [...current, tag],
    );
  }

  async function handleSubmit() {
    if (!store || !staffMember) {
      return;
    }

    setIsSubmitting(true);
    setMessage("");

    const couponCode = `PRAISE-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const { data: reviewData, error: reviewError } = await supabase
      .from("reviews")
      .insert({
        store_id: store.id,
        staff_member_id: staffMember.id,
        tags: selectedTags,
        comment: review,
        coupon_code: couponCode,
      })
      .select("id")
      .single();

    if (reviewError || !reviewData) {
      setMessage(reviewError?.message ?? "리뷰 저장에 실패했습니다.");
      setIsSubmitting(false);
      return;
    }

    const { error: couponError } = await supabase.from("coupons").insert({
      store_id: store.id,
      review_id: reviewData.id,
      code: couponCode,
      reward_text: store.reward_text,
      status: "issued",
    });

    if (couponError) {
      setMessage(couponError.message);
      setIsSubmitting(false);
      return;
    }

    setReviewId(reviewData.id);
    setSubmitted(true);
    setIsSubmitting(false);
  }

  async function handleSendTip() {
    if (!store || !staffMember || !selectedTip) {
      return;
    }

    setTipMessage("");

    const { error } = await supabase.from("tips").insert({
      store_id: store.id,
      staff_member_id: staffMember.id,
      review_id: reviewId,
      amount: selectedTip,
      status: "demo",
    });

    if (error) {
      setTipMessage(error.message);
      return;
    }

    setTipMessage(`${staffMember.name}님에게 ${selectedTip.toLocaleString()}원 응원 팁이 기록됐어요.`);
  }

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f4ed] px-5 text-[#1f2933]">
        <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
          <p className="text-lg font-black">직원 목록을 불러오고 있어요.</p>
          <p className="mt-2 text-sm text-[#687484]">잠시만 기다려주세요.</p>
        </div>
      </main>
    );
  }

  if (submitted && staffMember) {
    return (
      <main className="min-h-screen bg-[#f7f4ed] px-5 py-8 text-[#1f2933]">
        <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-xl flex-col justify-center">
          <div className="rounded-[28px] bg-white p-6 shadow-xl shadow-[#8b7d6b]/15">
            <p className="text-sm font-black text-[#46684f]">칭찬 등록 완료</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight">
              {staffMember.name}님에게 칭찬이 전달됐어요.
            </h1>
            <p className="mt-4 text-lg leading-8 text-[#596371]">
              쿠폰은 바로 사용할 수 있고, 응원 팁은 선택 사항입니다.
            </p>

            <div className="mt-6 rounded-3xl border border-dashed border-[#d45232] bg-[#fff7f1] p-5">
              <p className="text-sm font-black text-[#d45232]">고객 쿠폰</p>
              <p className="mt-2 text-2xl font-black">
                {store?.reward_text ?? "다음 방문 3,000원 할인"}
              </p>
              <p className="mt-3 text-sm font-bold text-[#786a5f]">
                직원에게 이 화면을 보여주세요. 코드: PRAISE-QR
              </p>
            </div>

            {staffMember.tip_enabled ? (
            <div className="mt-5 rounded-3xl border border-[#e5ded2] bg-[#fbfaf7] p-5">
              <p className="text-sm font-black text-[#46684f]">직원 응원 팁</p>
              <p className="mt-2 text-base leading-7 text-[#596371]">
                좋은 응대를 해준 직원에게 선택적으로 팁을 보낼 수 있습니다.
                현재는 결제 전 데모 화면입니다.
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {tipOptions.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setSelectedTip(amount)}
                    className={`rounded-2xl px-3 py-3 text-sm font-black transition ${
                      selectedTip === amount
                        ? "bg-[#1f2933] text-white"
                        : "bg-white text-[#1f2933]"
                    }`}
                  >
                    {amount.toLocaleString()}원
                  </button>
                ))}
              </div>
              <button
                onClick={handleSendTip}
                disabled={!selectedTip}
                className="mt-3 w-full rounded-full bg-[#46684f] px-5 py-3 font-black text-white disabled:cursor-not-allowed disabled:bg-[#b7c1b9]"
              >
                {staffMember.name}님에게 {selectedTip?.toLocaleString()}원 응원하기
              </button>
              <button
                onClick={() => setSelectedTip(null)}
                className="mt-2 w-full rounded-full bg-white px-5 py-3 font-black text-[#596371]"
              >
                팁은 다음에 할게요
              </button>
              {tipMessage ? (
                <p className="mt-3 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#46684f]">
                  {tipMessage}
                </p>
              ) : null}
            </div>
            ) : null}

            <Link
              href="/"
              className="mt-6 inline-flex w-full justify-center rounded-full bg-[#1f2933] px-5 py-3 font-bold text-white"
            >
              처음 화면으로
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f4ed] px-5 py-8 text-[#1f2933]">
      <section className="mx-auto max-w-3xl">
        <div className="mb-6">
          <Link href="/" className="text-sm font-bold text-[#596371]">
            칭찬QR 데모
          </Link>
          <h1 className="mt-4 text-4xl font-black tracking-tight">
            {store?.name ?? "오늘 응대한 직원"}을 칭찬해주세요
          </h1>
          <p className="mt-3 text-base leading-7 text-[#596371]">
            리뷰를 남기면 고객 쿠폰을 받고, 원하면 직원에게 응원 팁도 보낼 수
            있습니다.
          </p>
        </div>

        <div className="grid gap-5">
          <section className="rounded-[24px] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-black">1. 담당 직원 선택</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {staff.map((person) => (
                <button
                  key={person.id}
                  onClick={() => setSelectedStaff(person.id)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    selectedStaff === person.id
                      ? "border-[#d45232] bg-[#fff7f1]"
                      : "border-[#ebe5da] bg-white hover:bg-[#fbfaf7]"
                  }`}
                >
                  <span className="flex size-12 items-center justify-center rounded-full bg-[#1f2933] text-lg font-black text-white">
                    {person.initial}
                  </span>
                  <span className="mt-3 block text-xl font-black">
                    {person.name}
                  </span>
                  <span className="block text-sm font-bold text-[#d45232]">
                    {person.role}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-[#596371]">
                    {person.summary}
                  </span>
                  <span className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#1f2933] px-3 py-1 text-xs font-black text-white">
                      {getStaffProof(person.name).tier}
                    </span>
                    <span className="rounded-full bg-[#e8f4eb] px-3 py-1 text-xs font-black text-[#46684f]">
                      {getStaffProof(person.name).badge}
                    </span>
                  </span>
                  <span className="mt-3 block rounded-xl bg-white px-3 py-2 text-xs font-black text-[#596371]">
                    {getStaffProof(person.name).percentile}
                  </span>
                  <span className="mt-2 block text-xs font-bold text-[#9a6a5a]">
                    {getStaffProof(person.name).nextGoal}
                  </span>
                </button>
              ))}
            </div>
            {staff.length === 0 ? (
              <div className="mt-4 rounded-2xl bg-[#fbfaf7] p-5 text-center">
                <p className="font-black">아직 등록된 직원이 없습니다.</p>
                <p className="mt-2 text-sm text-[#596371]">
                  사장님 화면에서 직원을 추가하면 여기에 바로 표시됩니다.
                </p>
              </div>
            ) : null}
          </section>

          <section className="rounded-[24px] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-black">2. 좋았던 점 선택</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {praiseTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                    selectedTags.includes(tag)
                      ? "bg-[#46684f] text-white"
                      : "bg-[#f1ede5] text-[#394554] hover:bg-[#e6ded2]"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-[24px] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-black">3. 짧은 칭찬 한마디</h2>
            <textarea
              value={review}
              onChange={(event) => setReview(event.target.value)}
              placeholder="예: 메뉴 추천을 친절하게 해주셔서 좋았어요."
              className="mt-4 min-h-32 w-full resize-none rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] p-4 text-base outline-none transition placeholder:text-[#9b9288] focus:border-[#d45232]"
            />
            {message ? (
              <p className="mt-4 rounded-2xl bg-[#fff2ea] px-4 py-3 text-sm font-bold text-[#d45232]">
                {message}
              </p>
            ) : null}
            <button
              onClick={handleSubmit}
              disabled={selectedTags.length === 0 || !staffMember || isSubmitting}
              className="mt-4 w-full rounded-full bg-[#d45232] px-5 py-4 text-base font-black text-white transition hover:bg-[#bd4427] disabled:cursor-not-allowed disabled:bg-[#c8beb2]"
            >
              {isSubmitting ? "저장 중..." : "칭찬 남기고 쿠폰 받기"}
            </button>
          </section>
        </div>
      </section>
    </main>
  );
}
