"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { formatDateTime } from "@/lib/formatDate";

type PostRow = {
  id: string;
  title: string;
  created_at: string;
  updated_at: string | null;
  author_id: string | null;
};

type UserInfo = {
  id: string;
  username: string;
  name: string | null;
  role: string | null;
};

type UserPublic = { id: string; name: string | null; username: string };

export default function ProjectsPage() {
  const [posts, setPosts] = useState<PostRow[]>([]);
  const [usersById, setUsersById] = useState<Record<string, UserPublic>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<UserInfo | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("user");
    if (!stored) return;
    try {
      setUser(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data: postData, error: postError } = await supabase
          .from("posts")
          .select("id,title,created_at,updated_at,author_id")
          .order("created_at", { ascending: false });

        if (postError) throw postError;
        const fetchedPosts = (postData ?? []) as PostRow[];
        if (!cancelled) setPosts(fetchedPosts);

        const authorIds = Array.from(
          new Set(fetchedPosts.map((p) => p.author_id).filter(Boolean) as string[])
        );
        if (authorIds.length === 0) {
          if (!cancelled) setUsersById({});
          return;
        }

        const { data: userData, error: userError } = await supabase
          .from("users")
          .select("id,name,username")
          .in("id", authorIds);

        if (userError) throw userError;
        const map: Record<string, UserPublic> = {};
        for (const u of (userData ?? []) as UserPublic[]) map[u.id] = u;
        if (!cancelled) setUsersById(map);
      } catch (err: any) {
        if (!cancelled) setError(err.message ?? "목록을 불러오지 못했습니다.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  const rows = useMemo(() => posts, [posts]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-6xl px-6 pt-28 pb-16">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">프로젝트</h1>
          <p className="mt-2 text-slate-600">카드를 클릭하면 게시글 상세로 이동합니다.</p>
        </div>
        <div className="flex gap-3">
          {user ? (
            <Link
              href="/projects/new"
              className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
              글 쓰기
            </Link>
          ) : (
            <Link
              href="/auth/login"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              로그인하고 글 쓰기
            </Link>
          )}
        </div>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-sm text-slate-600 shadow-sm">
          불러오는 중...
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-sm text-red-600 shadow-sm">
          {error}
        </div>
      ) : rows.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-sm text-slate-600 shadow-sm">
          아직 게시글이 없습니다.
        </div>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((p) => {
            const authorUser = p.author_id ? usersById[p.author_id] : undefined;
            const author = authorUser?.name ?? authorUser?.username ?? "알 수 없음";
            const created = formatDateTime(p.created_at);

            return (
              <li key={p.id}>
                <Link
                  href={`/projects/${p.id}`}
                  className="group block h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="line-clamp-2 text-lg font-semibold tracking-tight text-slate-900 group-hover:text-indigo-700">
                      {p.title}
                    </h2>
                    {p.updated_at && p.updated_at !== p.created_at && (
                      <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-600">
                        수정됨
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
                      작성자: {author}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
                      {created}
                    </span>
                  </div>

                  <div className="mt-6 flex items-center justify-end text-sm font-medium text-slate-600 group-hover:text-indigo-700">
                    자세히 보기 →
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      </div>
    </main>
  );
}

