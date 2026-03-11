"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { formatDateTime } from "@/lib/formatDate";

type PostRow = {
  id: string;
  title: string;
  created_at: string;
  author_id: string | null;
};

type UserPublic = { id: string; name: string | null; username: string };

const members = ["고재현", "김민성", "이민제", "이재원"];

export default function Hero() {
  const [posts, setPosts] = useState<PostRow[]>([]);
  const [usersById, setUsersById] = useState<Record<string, UserPublic>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      setLoading(true);
      try {
        const { data: postData } = await supabase
          .from("posts")
          .select("id,title,created_at,author_id")
          .order("created_at", { ascending: false })
          .limit(2);

        const fetchedPosts = (postData ?? []) as PostRow[];
        if (!cancelled) setPosts(fetchedPosts);

        const authorIds = Array.from(
          new Set(fetchedPosts.map((p) => p.author_id).filter(Boolean) as string[])
        );
        if (authorIds.length === 0) {
          if (!cancelled) setUsersById({});
          return;
        }

        const { data: userData } = await supabase
          .from("users")
          .select("id,name,username")
          .in("id", authorIds);

        const map: Record<string, UserPublic> = {};
        for (const u of (userData ?? []) as UserPublic[]) map[u.id] = u;
        if (!cancelled) setUsersById(map);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  const items = useMemo(() => posts, [posts]);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-slate-50 px-6 pt-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(99,102,241,0.20),transparent)]" />
      <div className="absolute -left-24 top-16 hidden h-130 w-130 rounded-full bg-indigo-500/10 blur-3xl md:block" />
      <div className="absolute -right-24 top-32 hidden h-130 w-130 rounded-full bg-sky-500/10 blur-3xl md:block" />
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] md:block">
        <div className="absolute inset-0 bg-linear-to-l from-slate-50 via-slate-50/70 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-slate-50" />
        <Image
          src="/images/champion.png"
          alt=""
          fill
          sizes="46vw"
          className="object-contain object-right opacity-35"
          priority
          aria-hidden
        />
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 py-12 md:grid-cols-2 md:py-20">
        <div className="text-center md:text-left">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/60 px-4 py-2 text-xs font-semibold tracking-wide text-indigo-700 backdrop-blur">
            산업보안학과 · 팀 프로젝트
          </p>
          <h1 className="mb-6 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl md:text-4xl">
            CORPORATE MANAGEMENT AND SECURITY 13조
            <br />
            <span className="text-indigo-700">프로젝트</span>
          </h1>
          <p className="mb-10 max-w-xl text-lg text-slate-700">
         
          </p>

          <div className="mb-8 flex flex-col items-center gap-3 md:items-start">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-900 shadow-sm">
              <span className="rounded-full bg-amber-200 px-2 py-0.5 text-[11px] font-bold">공지</span>
              <span>3월 25일 발표</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-2 text-xs font-medium text-slate-700 backdrop-blur">
              <span className="font-semibold text-slate-900">멤버</span>
              <span className="text-slate-400">·</span>
              <span className="flex flex-wrap justify-center gap-x-2 gap-y-1 md:justify-start">
                {members.map((m) => (
                  <span key={m} className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5">
                    {m}
                  </span>
                ))}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <Link
              href="/projects"
              className="rounded-lg bg-indigo-600 px-8 py-3 text-base font-medium text-white shadow-sm transition hover:bg-indigo-700"
            >
              프로젝트 보기
            </Link>
            <Link
              href="/auth/login"
              className="rounded-lg border border-slate-300 bg-white px-8 py-3 text-base font-medium text-slate-800 shadow-sm transition hover:bg-slate-50"
            >
              로그인
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-900">최근 프로젝트</p>
              <Link href="/projects" className="text-sm font-medium text-indigo-700 hover:underline">
                전체 보기 →
              </Link>
            </div>

            {loading ? (
              <div className="mt-4 text-sm text-slate-600">불러오는 중...</div>
            ) : items.length === 0 ? (
              <div className="mt-4 text-sm text-slate-600">게시글이 없습니다.</div>
            ) : (
              <ul className="mt-4 space-y-3">
                {items.map((p) => {
                  const authorUser = p.author_id ? usersById[p.author_id] : undefined;
                  const author = authorUser?.name ?? authorUser?.username ?? "알 수 없음";
                  return (
                    <li key={p.id}>
                      <Link
                        href={`/projects/${p.id}`}
                        className="block rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 transition hover:border-indigo-200 hover:bg-white"
                      >
                        <p className="line-clamp-1 text-sm font-semibold text-slate-900">{p.title}</p>
                        <p className="mt-1 text-xs text-slate-600">
                          {author} · {formatDateTime(p.created_at)}
                        </p>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[40px] bg-indigo-500/10 blur-2xl" />
        </div>
      </div>
    </section>
  );
}
