import TodoList from '@/components/TodoList';

export default function Home() {
  return (
    <div className="min-h-screen p-4 sm:p-8">
      <div className="container mx-auto max-w-4xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-6xl font-bold text-gray-800 mb-4">
            <span className="bg-gradient-to-r from-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              ✨ 待辦清單 ✨
            </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            簡單而優雅的任務管理工具，幫助您高效地組織和完成日常事務
          </p>
        </header>
        
        <main className="flex justify-center">
          <TodoList />
        </main>

        <footer className="mt-16 text-center">
          <div className="inline-block bg-white/50 backdrop-blur rounded-xl px-6 py-4 shadow-lg border-2 border-yellow-200">
            <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
              <span>💡</span>
              使用快捷鍵：Enter 保存編輯，Escape 取消編輯
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
