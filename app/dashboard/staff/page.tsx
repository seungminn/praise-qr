"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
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

const emptyForm = {
  name: "",
  role: "",
  summary: "",
  tip_enabled: true,
};

export default function StaffManagementPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [store, setStore] = useState<Store | null>(null);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadStaff() {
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

      const { data: storeData, error: storeError } = await supabase
        .from("stores")
        .select("id, name, slug, reward_text")
        .eq("slug", "demo-store")
        .single();

      if (storeError || !storeData) {
        setMessage(storeError?.message ?? "매장 정보를 찾을 수 없습니다.");
        setIsLoading(false);
        return;
      }

      setStore(storeData);
      await fetchStaff(storeData.id);
      setIsLoading(false);
    }

    loadStaff();

    return () => {
      isMounted = false;
    };
  }, [router]);

  async function fetchStaff(storeId: string) {
    const { data, error } = await supabase
      .from("store_members")
      .select("id, store_id, name, role, initial, summary, tip_enabled")
      .eq("store_id", storeId)
      .order("created_at", { ascending: true });

    if (error) {
      setMessage(error.message);
      return;
    }

    setStaff(data ?? []);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!store) {
      return;
    }

    setIsSaving(true);
    setMessage("");

    const payload = {
      store_id: store.id,
      name: form.name.trim(),
      role: form.role.trim(),
      initial: form.name.trim().slice(0, 1) || "?",
      summary: form.summary.trim(),
      tip_enabled: form.tip_enabled,
    };

    const response = editingId
      ? await supabase
          .from("store_members")
          .update(payload)
          .eq("id", editingId)
          .eq("store_id", store.id)
      : await supabase.from("store_members").insert(payload);

    setIsSaving(false);

    if (response.error) {
      setMessage(response.error.message);
      return;
    }

    setForm(emptyForm);
    setEditingId(null);
    setMessage(editingId ? "직원 정보가 수정됐습니다." : "직원이 추가됐습니다.");
    await fetchStaff(store.id);
  }

  function startEdit(member: StaffMember) {
    setEditingId(member.id);
    setForm({
      name: member.name,
      role: member.role,
      summary: member.summary,
      tip_enabled: member.tip_enabled,
    });
    setMessage("");
  }

  async function deleteStaff(member: StaffMember) {
    if (!store) {
      return;
    }

    const shouldDelete = window.confirm(`${member.name}님을 직원 목록에서 삭제할까요?`);

    if (!shouldDelete) {
      return;
    }

    const { error } = await supabase
      .from("store_members")
      .delete()
      .eq("id", member.id)
      .eq("store_id", store.id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("직원이 삭제됐습니다.");
    await fetchStaff(store.id);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f7f8] px-5 text-[#1f2933]">
        <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
          <p className="text-lg font-black">직원 목록을 불러오고 있어요.</p>
          <p className="mt-2 text-sm text-[#687484]">잠시만 기다려주세요.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f7f8] text-[#1f2933]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-6 sm:px-8">
        <header className="flex flex-col justify-between gap-4 border-b border-[#dde2e7] pb-5 sm:flex-row sm:items-end">
          <div>
            <Link href="/dashboard" className="text-sm font-bold text-[#596371]">
              대시보드로 돌아가기
            </Link>
            <h1 className="mt-2 text-4xl font-black tracking-tight">
              직원 관리
            </h1>
            <p className="mt-2 text-base text-[#596371]">
              {store?.name}의 QR 리뷰 화면에 노출될 직원을 추가, 수정, 삭제합니다.
            </p>
            <p className="mt-2 text-sm font-bold text-[#46684f]">
              로그인 계정: {user?.email}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/r/demo-store"
              className="w-fit rounded-full bg-[#1f2933] px-5 py-3 text-sm font-bold text-white"
            >
              QR 화면 확인
            </Link>
            <button
              onClick={handleLogout}
              className="w-fit rounded-full bg-white px-5 py-3 text-sm font-bold text-[#1f2933]"
            >
              로그아웃
            </button>
          </div>
        </header>

        {message ? (
          <div className="rounded-2xl border border-[#e5ded2] bg-white px-5 py-4 text-sm font-bold text-[#d45232]">
            {message}
          </div>
        ) : null}

        <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <form
            onSubmit={handleSubmit}
            className="h-fit rounded-2xl border border-[#e1e6eb] bg-white p-5"
          >
            <h2 className="text-xl font-black">
              {editingId ? "직원 정보 수정" : "직원 추가"}
            </h2>
            <div className="mt-5 grid gap-4">
              <label className="grid gap-2 text-sm font-bold">
                직원 이름
                <input
                  value={form.name}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, name: event.target.value }))
                  }
                  required
                  className="rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] px-4 py-3 text-base outline-none focus:border-[#d45232]"
                  placeholder="예: 지윤"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold">
                역할
                <input
                  value={form.role}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, role: event.target.value }))
                  }
                  required
                  className="rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] px-4 py-3 text-base outline-none focus:border-[#d45232]"
                  placeholder="예: 매장 매니저, 홀 담당, 디자이너"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold">
                소개 문구
                <textarea
                  value={form.summary}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      summary: event.target.value,
                    }))
                  }
                  className="min-h-28 resize-none rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] px-4 py-3 text-base outline-none focus:border-[#d45232]"
                  placeholder="예: 차분한 응대와 빠른 안내가 강점이에요."
                />
              </label>
              <label className="flex items-center justify-between rounded-2xl bg-[#fbfaf7] px-4 py-3 text-sm font-bold">
                팁 받기 활성화
                <input
                  type="checkbox"
                  checked={form.tip_enabled}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      tip_enabled: event.target.checked,
                    }))
                  }
                  className="size-5 accent-[#46684f]"
                />
              </label>
            </div>
            <div className="mt-5 flex gap-2">
              <button
                type="submit"
                disabled={isSaving}
                className="flex-1 rounded-full bg-[#d45232] px-5 py-4 text-base font-black text-white disabled:cursor-not-allowed disabled:bg-[#c8beb2]"
              >
                {isSaving ? "저장 중..." : editingId ? "수정 저장" : "직원 추가"}
              </button>
              {editingId ? (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(emptyForm);
                    setMessage("");
                  }}
                  className="rounded-full bg-[#f1ede5] px-5 py-4 text-base font-black text-[#394554]"
                >
                  취소
                </button>
              ) : null}
            </div>
          </form>

          <section className="rounded-2xl border border-[#e1e6eb] bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-black">등록된 직원</h2>
                <p className="mt-1 text-sm text-[#687484]">
                  총 {staff.length}명이 QR 리뷰 화면에 표시됩니다.
                </p>
              </div>
              <span className="rounded-full bg-[#e8f4eb] px-3 py-1 text-sm font-black text-[#46684f]">
                {store?.slug}
              </span>
            </div>

            <div className="mt-5 grid gap-3">
              {staff.map((member) => (
                <article
                  key={member.id}
                  className="rounded-2xl border border-[#edf0f3] p-4"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex gap-3">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#1f2933] text-lg font-black text-white">
                        {member.initial}
                      </span>
                      <div>
                        <p className="text-lg font-black">{member.name}</p>
                        <p className="text-sm font-bold text-[#d45232]">
                          {member.role}
                        </p>
                        <p className="mt-2 leading-7 text-[#596371]">
                          {member.summary || "소개 문구가 아직 없습니다."}
                        </p>
                        <p className="mt-2 text-sm font-bold text-[#46684f]">
                          팁 받기: {member.tip_enabled ? "활성화" : "비활성화"}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <button
                        onClick={() => startEdit(member)}
                        className="rounded-full bg-[#f1ede5] px-4 py-2 text-sm font-black text-[#394554]"
                      >
                        수정
                      </button>
                      <button
                        onClick={() => deleteStaff(member)}
                        className="rounded-full bg-[#fff2ea] px-4 py-2 text-sm font-black text-[#d45232]"
                      >
                        삭제
                      </button>
                    </div>
                  </div>
                </article>
              ))}

              {staff.length === 0 ? (
                <div className="rounded-2xl bg-[#f6f7f8] p-6 text-center">
                  <p className="font-black">아직 등록된 직원이 없습니다.</p>
                  <p className="mt-2 text-sm text-[#687484]">
                    왼쪽 입력창에서 첫 직원을 추가해보세요.
                  </p>
                </div>
              ) : null}
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}
