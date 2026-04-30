import Link from "next/link";

const valueFlows = [
  {
    audience: "사장님",
    title: "매장 관리 도구",
    description: "직원별 리뷰, 팁, 쿠폰 사용 현황을 보고 월 이용료로 운영합니다.",
    metric: "월 29,000원부터",
  },
  {
    audience: "직원",
    title: "칭찬과 응원 팁",
    description: "좋은 응대를 한 직원은 고객에게 직접 응원 팁을 받을 수 있습니다.",
    metric: "1,000원 / 3,000원 / 5,000원",
  },
  {
    audience: "손님",
    title: "리뷰 쿠폰",
    description: "칭찬 리뷰를 남기면 매장이 정한 할인이나 서비스 쿠폰을 받습니다.",
    metric: "다음 방문 3,000원 할인",
  },
];

const industries = [
  "카페",
  "음식점",
  "미용실/네일샵",
  "헬스장/PT샵",
  "학원",
  "숙박업",
];

const growthFeatures = [
  {
    title: "등급 성장",
    description: "Rookie에서 Pro, Master, Legend까지 리뷰 성과에 따라 성장합니다.",
  },
  {
    title: "특화 배지",
    description: "친절, 속도, 상담처럼 고객이 많이 선택한 강점이 배지로 남습니다.",
  },
  {
    title: "상위 퍼센트",
    description: "잘하는 직원에게는 지역/업종 내 상위권 문구를 프로필에 표시합니다.",
  },
  {
    title: "긍정 코칭",
    description: "하위권 공개 대신 다음 등급까지 필요한 리뷰 수를 보여줍니다.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f4ed] text-[#1f2933]">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-6 sm:px-8">
        <nav className="flex items-center justify-between border-b border-[#ded6c8] pb-5">
          <Link href="/" className="text-xl font-black tracking-tight">
            칭찬QR
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/r/demo-store"
              className="rounded-full border border-[#1f2933] px-4 py-2 text-sm font-bold transition hover:bg-[#1f2933] hover:text-white"
            >
              손님 데모
            </Link>
            <Link
              href="/login"
              className="rounded-full border border-[#1f2933] px-4 py-2 text-sm font-bold transition hover:bg-[#1f2933] hover:text-white"
            >
              로그인
            </Link>
            <Link
              href="/staff"
              className="rounded-full border border-[#1f2933] px-4 py-2 text-sm font-bold transition hover:bg-[#1f2933] hover:text-white"
            >
              직원 화면
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full bg-[#1f2933] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#3b4856]"
            >
              사장님 화면
            </Link>
          </div>
        </nav>

        <div className="grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-5 w-fit rounded-full bg-white px-4 py-2 text-sm font-bold text-[#46684f] shadow-sm">
              구독료 + 직원 팁 + 고객 쿠폰이 연결되는 QR 리뷰 도구
            </p>
            <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight text-[#1b252f] sm:text-6xl">
              리뷰 이벤트를 직원 보상과 매장 관리 도구로 바꿉니다.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#596371]">
              사장님은 월 이용료로 직원 만족도와 쿠폰 성과를 관리하고,
              직원은 칭찬과 응원 팁을 받으며, 손님은 리뷰 쿠폰을 받는 구조입니다.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/r/demo-store"
                className="rounded-full bg-[#d45232] px-6 py-3 text-base font-bold text-white shadow-sm transition hover:bg-[#bd4427]"
              >
                손님 흐름 체험하기
              </Link>
              <Link
                href="/dashboard"
                className="rounded-full bg-white px-6 py-3 text-base font-bold text-[#1f2933] shadow-sm transition hover:bg-[#f0ece3]"
              >
                수익 대시보드 보기
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] bg-white p-5 shadow-xl shadow-[#8b7d6b]/15">
            <div className="rounded-[22px] border border-[#ebe5da] bg-[#fbfaf7] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#73808f]">데모 매장</p>
                  <h2 className="mt-1 text-2xl font-black">브라운테이블 성수</h2>
                </div>
                <div className="grid size-24 grid-cols-5 gap-1 rounded-xl bg-white p-2 shadow-inner">
                  {Array.from({ length: 25 }).map((_, index) => (
                    <span
                      key={index}
                      className={`rounded-[3px] ${
                        [0, 1, 2, 5, 10, 12, 14, 16, 18, 20, 22, 23, 24].includes(
                          index,
                        )
                          ? "bg-[#1f2933]"
                          : "bg-[#e5ded2]"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                {[
                  "손님이 QR을 찍고 직원을 칭찬",
                  "쿠폰을 받고 선택적으로 팁 전송",
                  "직원은 팁과 리뷰를 개인 성과로 축적",
                  "사장님은 월 구독으로 매장 데이터를 관리",
                ].map((step, index) => (
                  <div
                    key={step}
                    className="flex items-center gap-3 rounded-2xl bg-white p-4"
                  >
                    <span className="flex size-8 items-center justify-center rounded-full bg-[#46684f] text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="font-bold">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <section className="grid gap-4 pb-8 lg:grid-cols-3">
          {valueFlows.map((flow) => (
            <article
              key={flow.audience}
              className="rounded-2xl border border-[#e4dccf] bg-white p-5"
            >
              <p className="text-sm font-black text-[#d45232]">{flow.audience}</p>
              <h3 className="mt-2 text-xl font-black">{flow.title}</h3>
              <p className="mt-3 min-h-20 leading-7 text-[#596371]">
                {flow.description}
              </p>
              <p className="mt-4 rounded-xl bg-[#f7f4ed] px-4 py-3 text-sm font-black">
                {flow.metric}
              </p>
            </article>
          ))}
        </section>

        <section className="rounded-[28px] bg-[#1f2933] p-6 text-white">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-black text-[#f4b08f]">
                직원 성장 시스템
              </p>
              <h2 className="mt-2 text-3xl font-black">
                칭찬 리뷰가 등급, 배지, 상위 퍼센트로 쌓입니다.
              </h2>
            </div>
            <Link
              href="/dashboard"
              className="w-fit rounded-full bg-white px-5 py-3 text-sm font-black text-[#1f2933]"
            >
              리더보드 보기
            </Link>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {growthFeatures.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl bg-white/10 p-4"
              >
                <h3 className="font-black">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#dce2e8]">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="flex flex-wrap gap-2 pb-10">
          {industries.map((industry) => (
            <span
              key={industry}
              className="rounded-full border border-[#ded6c8] bg-white px-4 py-2 text-sm font-bold"
            >
              {industry}
            </span>
          ))}
        </section>
      </section>
    </main>
  );
}
