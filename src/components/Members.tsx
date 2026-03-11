const members = ["고재현", "김민성", "이민제", "이재원"];

export default function Members() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-2 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">멤버</h2>
          <p className="text-slate-600">산업보안 13조 구성원</p>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((name, idx) => (
            <li
              key={name}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white hover:shadow-lg"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600/10 text-lg font-bold text-indigo-700">
                {name.slice(0, 1)}
              </div>
              <p className="mt-4 text-lg font-semibold text-slate-900">{name}</p>
              <p className="mt-1 text-sm text-slate-600">Member {idx + 1}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

