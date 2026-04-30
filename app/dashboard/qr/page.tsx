"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import QRCode from "qrcode";

export default function QrPage() {
  const [reviewUrl, setReviewUrl] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function generateQr() {
      const siteUrl =
        process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
      const url = `${siteUrl.replace(/\/$/, "")}/r/demo-store`;
      const dataUrl = await QRCode.toDataURL(url, {
        width: 360,
        margin: 2,
        color: {
          dark: "#1f2933",
          light: "#ffffff",
        },
      });

      if (!isMounted) {
        return;
      }

      setReviewUrl(url);
      setQrDataUrl(dataUrl);
    }

    generateQr();

    return () => {
      isMounted = false;
    };
  }, []);

  async function copyUrl() {
    await navigator.clipboard.writeText(reviewUrl);
    setMessage("손님용 링크를 복사했어요.");
  }

  function downloadQr() {
    if (!qrDataUrl) {
      return;
    }

    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = "praise-qr-demo-store.png";
    link.click();
    setMessage("QR 이미지 다운로드를 시작했어요.");
  }

  function printCard() {
    window.print();
  }

  return (
    <main className="min-h-screen bg-[#f6f7f8] px-5 py-6 text-[#1f2933] sm:px-8">
      <section className="mx-auto flex max-w-6xl flex-col gap-6">
        <header className="flex flex-col justify-between gap-4 border-b border-[#dde2e7] pb-5 sm:flex-row sm:items-end">
          <div>
            <Link href="/dashboard" className="text-sm font-bold text-[#596371]">
              대시보드로 돌아가기
            </Link>
            <h1 className="mt-2 text-4xl font-black tracking-tight">
              손님용 QR 만들기
            </h1>
            <p className="mt-2 text-base leading-7 text-[#596371]">
              매장 테이블, 카운터, 영수증 옆에 붙여둘 QR입니다. 손님은 스캔 후
              담당 직원을 칭찬하고 쿠폰을 받습니다.
            </p>
          </div>
          <Link
            href="/r/demo-store"
            className="w-fit rounded-full bg-[#1f2933] px-5 py-3 text-sm font-bold text-white"
          >
            손님 화면 열기
          </Link>
        </header>

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-[28px] bg-white p-6 shadow-sm">
            <p className="text-sm font-black text-[#46684f]">QR 미리보기</p>
            <div className="mt-5 rounded-[24px] border border-[#e1e6eb] bg-[#fbfaf7] p-6 text-center">
              <p className="text-sm font-bold text-[#687484]">브라운테이블 성수</p>
              <h2 className="mt-2 text-3xl font-black">
                오늘 친절했던 직원을 칭찬해주세요
              </h2>
              <p className="mt-3 leading-7 text-[#596371]">
                리뷰를 남기면 다음 방문 쿠폰을 받을 수 있어요.
              </p>
              <div className="mx-auto mt-6 flex size-72 items-center justify-center rounded-3xl bg-white p-4 shadow-inner">
                {qrDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qrDataUrl}
                    alt="손님 리뷰 페이지 QR"
                    className="size-full"
                  />
                ) : (
                  <p className="font-bold text-[#687484]">QR 생성 중...</p>
                )}
              </div>
              <p className="mt-5 break-all rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#596371]">
                {reviewUrl}
              </p>
            </div>
          </article>

          <article className="rounded-[28px] bg-white p-6 shadow-sm">
            <p className="text-sm font-black text-[#d45232]">사용 방법</p>
            <h2 className="mt-2 text-3xl font-black">매장에 붙이고 바로 테스트하세요.</h2>
            <div className="mt-6 grid gap-3">
              {[
                "QR 이미지를 다운로드합니다.",
                "테이블, 계산대, 거울 앞, 영수증 옆에 붙입니다.",
                "손님이 QR을 스캔하고 담당 직원을 선택합니다.",
                "칭찬 리뷰 완료 화면을 직원에게 보여주면 쿠폰을 제공합니다.",
              ].map((step, index) => (
                <div
                  key={step}
                  className="flex items-center gap-3 rounded-2xl bg-[#f6f7f8] p-4"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#46684f] text-sm font-black text-white">
                    {index + 1}
                  </span>
                  <p className="font-bold">{step}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <button
                onClick={copyUrl}
                className="rounded-full bg-[#1f2933] px-5 py-3 text-sm font-black text-white"
              >
                링크 복사
              </button>
              <button
                onClick={downloadQr}
                className="rounded-full bg-[#d45232] px-5 py-3 text-sm font-black text-white"
              >
                QR 다운로드
              </button>
              <button
                onClick={printCard}
                className="rounded-full bg-[#46684f] px-5 py-3 text-sm font-black text-white"
              >
                인쇄하기
              </button>
            </div>

            {message ? (
              <p className="mt-4 rounded-2xl bg-[#fff2ea] px-4 py-3 text-sm font-bold text-[#d45232]">
                {message}
              </p>
            ) : null}
          </article>
        </section>
      </section>
    </main>
  );
}
