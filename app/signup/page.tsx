import Link from "next/link";

const roleOptions = [
  {
    href: "/signup/staff",
    title: "직원입니다",
    description: "내 칭찬, 배지, 등급, 팁을 쌓는 개인 프로필을 만듭니다.",
    detail: "업태, 직종, 경력, 현재 근무 매장 입력",
  },
  {
    href: "/signup/owner",
    title: "사장님입니다",
    description: "매장 QR, 직원 관리, 쿠폰, 대시보드를 운영합니다.",
    detail: "가게 이름, 업종, 위치, 기본 쿠폰 혜택 입력",
  },
];

export default function SignupRolePage() {
  return (
    <main className="min-h-screen bg-[#f7f4ed] px-5 py-8 text-[#1f2933]">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col justify-center">
        <Link href="/" className="mb-6 text-xl font-black">
          칭찬QR
        </Link>
        <div className="rounded-[28px] bg-white p-6 shadow-xl shadow-[#8b7d6b]/15">
          <p className="text-sm font-black text-[#46684f]">회원가입</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight">
            당신은 직원인가요, 사장님인가요?
          </h1>
          <p className="mt-3 leading-7 text-[#596371]">
            먼저 역할을 선택해주세요. 다음 화면에서 역할에 맞는 가입 정보를
            입력합니다.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {roleOptions.map((option) => (
              <Link
                key={option.href}
                href={option.href}
                className="rounded-2xl border border-[#e2dbcf] bg-[#fbfaf7] p-5 transition hover:border-[#d45232] hover:bg-[#fff7f1]"
              >
                <span className="block text-2xl font-black">{option.title}</span>
                <span className="mt-3 block leading-7 text-[#596371]">
                  {option.description}
                </span>
                <span className="mt-5 block rounded-xl bg-white px-4 py-3 text-sm font-black text-[#46684f]">
                  {option.detail}
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-5 text-center text-sm font-bold text-[#596371]">
            이미 계정이 있다면{" "}
            <Link href="/login" className="text-[#d45232]">
              로그인
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
