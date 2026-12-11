import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../contexts/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

// ログイン状態と編集モードを確認
export default function Editor() {
  const { id } = useParams();
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <ArticleEditor
      key={id ?? 'new'}
      id={id}
      user={user}
    />
  );
}

function ArticleEditor({ id, user }) {
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [error, setError] = useState('');

  // 編集時は既存の記事を取得
  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    async function fetchArticle() {
      try {
        const response = await fetch(
          `${API_URL}/articles/${id}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('記事を取得できませんでした。');
        }

        const article = await response.json();

        // 投稿者本人以外は編集できない
        if (article.author !== user.name) {
          navigate('/', { replace: true });
          return;
        }

        setTitle(article.title);
        setContent(article.content);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setLoadError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchArticle();

    return () => controller.abort();
  }, [id, user.name, navigate]);

  // 記事の投稿・更新
  async function handleSubmit(event) {
    event.preventDefault();

    if (saving) return;

    if (!title.trim() || !content.trim()) {
      setError('タイトルと本文を入力してください。');
      return;
    }

    setSaving(true);
    setError('');

    const articleData = {
      title: title.trim(),
      content: content.trim(),
    };

    // 新規投稿の場合だけ投稿者と作成日を追加
    if (!isEditMode) {
      const today = new Date();

      const year = today.getFullYear();
      const month = String(
        today.getMonth() + 1
      ).padStart(2, '0');
      const day = String(
        today.getDate()
      ).padStart(2, '0');

      articleData.author = user.name;
      articleData.createdAt = `${year}-${month}-${day}`;
    }

    try {
      const url = isEditMode
        ? `${API_URL}/articles/${id}`
        : `${API_URL}/articles`;

      const response = await fetch(url, {
        method: isEditMode ? 'PATCH' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(articleData),
      });

      if (!response.ok) {
        throw new Error('記事の保存に失敗しました。');
      }

      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // 読み込み中
  if (loading) {
    return (
      <p className="py-12 text-center text-pink-700">
        読み込み中です...
      </p>
    );
  }

  // 記事取得エラー
  if (loadError) {
    return (
      <div className="rounded-2xl bg-pink-50 p-6">
        <p role="alert" className="text-rose-700">
          {loadError}
        </p>
        <Link to="/" className="mt-4 inline-block text-pink-800 underline">
          記事一覧へ戻る
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen rounded-3xl bg-pink-50 p-4 md:p-6">

      {/* ページ見出し */}
      <section className="mb-6 rounded-3xl border border-pink-200 bg-gradient-to-r from-pink-100 via-rose-100 to-amber-50 p-6 shadow-sm md:p-8">

        <p className="mb-2 text-xs font-semibold tracking-widest text-pink-800">
          ✦ YOUR KNOWLEDGE STUDIO
        </p>

        <h1 className="mb-2 text-3xl font-bold text-pink-900">
          {isEditMode ? '記事の編集' : '記事を書く'}
        </h1>

        <p className="text-sm text-pink-800">
          あなたの学びを、誰かの未来につなげよう。
        </p>

      </section>

      {/* 入力フォーム */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-pink-100 bg-white p-5 shadow-sm md:p-8"
      >

        {/* タイトル */}
        <div className="mb-6">

          <label
            htmlFor="article-title"
            className="mb-2 block text-sm font-bold text-pink-800"
          >
            TITLE ｜ 記事タイトル
          </label>

          <input
            id="article-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="記事のタイトルを入力してください"
            required
            className="w-full rounded-xl border border-pink-200 bg-pink-50 px-4 py-3 text-slate-800 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
          />

        </div>

        {/* Markdown入力とプレビュー */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          {/* Markdown入力欄 */}
          <div>

            <label
              htmlFor="article-content"
              className="mb-2 block text-sm font-bold text-pink-800"
            >
              ✎ MARKDOWN ｜ 本文入力
            </label>

            <textarea
              id="article-content"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="Markdown形式で本文を書いてください"
              required
              className="min-h-[350px] w-full resize-y rounded-2xl border border-pink-200 bg-pink-50 p-4 font-mono text-sm text-slate-800 outline-none transition focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
            />

            <p className="mt-2 text-xs text-pink-800">
              # 見出し　**太字**　- 箇条書き
            </p>

          </div>

          {/* リアルタイムプレビュー */}
          <div>

            <h2 className="mb-2 text-sm font-bold text-pink-800">
              ♡ PREVIEW ｜ プレビュー
            </h2>

            <div className="min-h-[350px] overflow-x-auto rounded-2xl border border-pink-200 bg-white p-5">

              {content.trim() ? (
                <div className="prose prose-pink max-w-none break-words">
                  <ReactMarkdown>
                    {content}
                  </ReactMarkdown>
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  本文を入力すると、ここにプレビューが表示されます。
                </p>
              )}

            </div>

          </div>

        </div>

        {/* エラーメッセージ */}
        {error && (
          <p role="alert" className="mt-4 rounded-xl bg-rose-100 p-3 text-sm text-rose-800">
            {error}
          </p>
        )}

        {/* 操作ボタン */}
        <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-pink-100 pt-6">

          <Link
            to={isEditMode ? `/articles/${id}` : '/'}
            className="rounded-full border border-pink-200 bg-pink-100 px-6 py-3 text-sm font-semibold text-pink-800 transition hover:bg-pink-200"
          >
            キャンセル
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-gradient-to-r from-pink-700 to-rose-600 px-8 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving
              ? '保存中...'
              : isEditMode
                ? '♡ 更新する'
                : '♡ 投稿する'}
          </button>

        </div>

      </form>

    </div>
  );
}