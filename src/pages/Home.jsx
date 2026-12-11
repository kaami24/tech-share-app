import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/articles`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('記事の取得に失敗しました');
        }
        return res.json();
      })
      .then((data) => setArticles(data))
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return <p>読み込み中...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        記事一覧
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((article) => (
          <Link
            key={article.id}
            to={`/articles/${article.id}`}
            className="block bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              {article.title}
            </h2>

            <p className="text-sm text-gray-500 mb-4">
              {article.author} ・ {article.createdAt}
            </p>

            <p className="text-gray-600">
              {article.content.slice(0, 100)}
              {article.content.length > 100 ? '...' : ''}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
