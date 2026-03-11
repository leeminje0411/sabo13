const services = [
  {
    title: "디지털 전략 컨설팅",
    description: "데이터 기반의 전략 수립과 실행 로드맵을 제안합니다.",
    icon: "📊",
  },
  {
    title: "웹·앱 개발",
    description: "브랜드에 맞는 웹사이트와 애플리케이션을 설계·구축합니다.",
    icon: "💻",
  },
  {
    title: "클라우드·인프라",
    description: "안정적이고 확장 가능한 클라우드 인프라를 구축합니다.",
    icon: "☁️",
  },
  {
    title: "UX/UI 디자인",
    description: "사용자 경험을 고려한 인터페이스와 서비스 디자인을 제공합니다.",
    icon: "🎨",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            서비스
          </h2>
          <p className="mx-auto max-w-2xl text-slate-600">
            고객의 비즈니스 목표에 맞춘 맞춤형 솔루션을 제공합니다.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-8 transition hover:border-indigo-200 hover:bg-white hover:shadow-lg"
            >
              <span className="mb-4 block text-3xl" aria-hidden>{item.icon}</span>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
