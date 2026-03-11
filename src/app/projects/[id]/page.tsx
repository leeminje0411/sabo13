"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { formatDateTime } from "@/lib/formatDate";

type PostDetail = {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string | null;
  author_id: string | null;
};

type UserPublic = { id: string; name: string | null; username: string };

export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [post, setPost] = useState<PostDetail | null>(null);
  const [author, setAuthor] = useState<UserPublic | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;

    const run = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data, error: selectError } = await supabase
          .from("posts")
          .select("id,title,content,created_at,updated_at,author_id")
          .eq("id", id)
          .single();

        if (selectError) throw selectError;
        const fetched = data as PostDetail;
        if (!cancelled) setPost(fetched);

        if (!fetched.author_id) {
          if (!cancelled) setAuthor(null);
          return;
        }

        const { data: userData, error: userError } = await supabase
          .from("users")
          .select("id,name,username")
          .eq("id", fetched.author_id)
          .maybeSingle();

        if (userError) throw userError;
        if (!cancelled) setAuthor((userData as UserPublic | null) ?? null);
      } catch (err: any) {
        if (!cancelled) setError(err.message ?? "게시글을 불러오지 못했습니다.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-3xl px-6 pt-28 pb-16">
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link href="/projects" className="text-sm font-medium text-slate-600 hover:text-slate-900">
            ← 목록으로
          </Link>
          <Link
            href="/projects/new"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            글 쓰기
          </Link>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-sm text-slate-600 shadow-sm">
            불러오는 중...
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-sm text-red-600 shadow-sm">
            {error}
          </div>
        ) : !post ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-sm text-slate-600 shadow-sm">
            게시글이 없습니다.
          </div>
        ) : (
          <article className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{post.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
                작성자: {author?.name ?? author?.username ?? "알 수 없음"}
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
                작성일: {formatDateTime(post.created_at)}
              </span>
              {post.updated_at && post.updated_at !== post.created_at && (
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
                  수정일: {formatDateTime(post.updated_at)}
                </span>
              )}
            </div>
            <div className="mt-8 whitespace-pre-wrap text-slate-800 leading-relaxed">
              {post.content}
            </div>
          </article>
        )}
      </div>
    </main>
  );
}

