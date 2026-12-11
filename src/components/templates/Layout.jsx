import { Outlet } from 'react-router-dom';
import Header from '../organisms/Header';

export default function Layout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-amber-50 text-slate-800">

      {/* 共通ヘッダー */}
      <Header />

      {/* 各ページの表示エリア */}
      <main className="mx-auto max-w-5xl px-4 py-6 md:px-6 md:py-8">
        <Outlet />
      </main>

    </div>
  );
}