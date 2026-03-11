export default function Contact() {
  return (
    <section id="contact" className="bg-white py-24 px-6">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="mb-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          문의하기
        </h2>
        <p className="mb-10 text-slate-600">
          프로젝트나 협업에 관심이 있으시면 아래 양식을 작성해 주시거나 이메일로 연락해 주세요.
        </p>
        <form className="space-y-6 text-left">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
              이름 / 회사명
            </label>
            <input
              id="name"
              type="text"
              placeholder="홍길동 / (주)회사명"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
              이메일
            </label>
            <input
              id="email"
              type="email"
              placeholder="contact@example.com"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700">
              문의 내용
            </label>
            <textarea
              id="message"
              rows={5}
              placeholder="프로젝트 개요나 문의하실 내용을 적어 주세요."
              className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-3 text-base font-medium text-white transition hover:bg-indigo-500 sm:w-auto sm:px-10"
          >
            보내기
          </button>
        </form>
        <p className="mt-8 text-sm text-slate-500">
          이메일: contact@nexus.example.com | 대표번호: 02-1234-5678
        </p>
      </div>
    </section>
  );
}
