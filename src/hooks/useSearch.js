import { useMemo, useState } from 'react';

export function useSearch(articles) {
  const [searchQuery, setSearchQuery] = useState('');

  // 検索条件に一致する記事を抽出
  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    // 検索欄が空の場合は全件表示
    if (!query) {
      return articles;
    }

    // タイトルと本文の両方を検索
    return articles.filter((article) =>
      article.title.toLowerCase().includes(query) ||
      article.content.toLowerCase().includes(query)
    );
  }, [articles, searchQuery]);

  return {
    searchQuery,
    setSearchQuery,
    filteredArticles,
  };
}