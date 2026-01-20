import { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

/**
 * アプリケーション全体のレイアウトコンポーネント
 */
export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-md mx-auto px-4 py-3">
          <h1 className="text-lg font-bold text-gray-900">
            ファッションモール会員証
          </h1>
        </div>
      </header>

      <main className="max-w-md mx-auto">{children}</main>

      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-md mx-auto px-4 py-4">
          <p className="text-xs text-gray-500 text-center">
            © 2026 Fashion Mall. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};
