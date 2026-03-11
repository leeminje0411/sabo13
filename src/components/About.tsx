export default function About() {
  return (
    <section id="about" className="bg-slate-50 py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              신뢰와 혁신으로
              <br />
              함께 성장합니다
            </h2>
            <p className="mb-6 text-slate-600 leading-relaxed">
              NEXUS는 2015년 설립 이래, 다양한 산업의 기업들과 협력하며 디지털 전환과
              비즈니스 성장을 지원해 왔습니다. 고객의 성공이 우리의 목표입니다.
            </p>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-indigo-600" />
                전담 매니저를 통한 원스톱 지원
              </li>
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-indigo-600" />
                보안·품질 기준을 충족한 프로젝트 수행
              </li>
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-indigo-600" />
                지속적인 유지보수 및 개선 지원
              </li>
            </ul>
          </div>
          <div className="rounded-2xl bg-slate-200/80 p-12 text-center">
            <div className="grid grid-cols-3 gap-6">
              <div>
                <p className="text-3xl font-bold text-indigo-600 sm:text-4xl">150+</p>
                <p className="mt-1 text-sm font-medium text-slate-600">프로젝트</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-indigo-600 sm:text-4xl">50+</p>
                <p className="mt-1 text-sm font-medium text-slate-600">파트너사</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-indigo-600 sm:text-4xl">9+</p>
                <p className="mt-1 text-sm font-medium text-slate-600">년 경력</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
