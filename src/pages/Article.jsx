import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../contexts/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

export default function Article() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [article, setArticle] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    fetch(`${API_URL}/articles/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('記事の取得に失敗しました');
        }
        return res.json();
      })
      .then((data) => setArticle(data))
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!user || user.name !== article?.author) {
      return;
    }

    if (!window.confirm('この記事を削除しますか？')) {
      return;
    }

    try {
      const res = await fetch(`${API_URL}/articles/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        throw new Error('削除に失敗しました');
      }

      navigate('/');
    } catch (err) {
      alert(err.message);
    }
  };

  if (isLoading) {
    return <p>読み込み中...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (!article) {
    return <p>記事が見つかりません</p>;
  }

  const isOwner = user && user.name === article.author;

  return (
    <div>
      <Link
        to="/"
        className="text-blue-600 hover:underline"
      >
        ← 記事一覧に戻る
      </Link>

      <article className="bg-white rounded-lg shadow p-8 mt-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          {article.title}
        </h1>

        <p className="text-sm text-gray-500 mb-6">
          {article.author} ・ {article.createdAt}
        </p>

        {isOwner && (
          <div className="flex gap-3 mb-6">
            <Link
              to={`/edit/${article.id}`}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              編集
            </Link>

            <button
              onClick={handleDelete}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              削除
            </button>
          </div>
        )}

        <hr className="mb-6" />

        <div className="prose max-w-none">
          <ReactMarkdown>
            {article.content}
          </ReactMarkdown>
        </div>
      </article>
    </div>
  );
}
