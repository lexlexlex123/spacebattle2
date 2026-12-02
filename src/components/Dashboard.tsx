import { Github, LogOut, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function Dashboard() {
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Github className="w-6 h-6 text-white" />
            <span className="text-white font-semibold text-lg">GitHub App</span>
          </div>
          <button
            onClick={signOut}
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/10"
          >
            <LogOut className="w-4 h-4" />
            Выйти
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          <div className="flex items-center gap-4 mb-8">
            {user?.user_metadata?.avatar_url ? (
              <img
                src={user.user_metadata.avatar_url}
                alt="Avatar"
                className="w-16 h-16 rounded-full border-2 border-purple-500"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
            )}
            <div>
              <h1 className="text-2xl font-bold text-white">
                {user?.user_metadata?.name || user?.user_metadata?.user_name || 'Пользователь'}
              </h1>
              <p className="text-gray-400">{user?.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <h3 className="text-white font-medium mb-2">Профиль GitHub</h3>
              <p className="text-gray-400 text-sm">
                @{user?.user_metadata?.user_name || 'username'}
              </p>
              {user?.user_metadata?.user_name && (
                <a
                  href={`https://github.com/${user.user_metadata.user_name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 text-sm mt-2 inline-block"
                >
                  Открыть профиль →
                </a>
              )}
            </div>

            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <h3 className="text-white font-medium mb-2">Email</h3>
              <p className="text-gray-400 text-sm">{user?.email || 'Не указан'}</p>
            </div>

            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <h3 className="text-white font-medium mb-2">ID пользователя</h3>
              <p className="text-gray-400 text-sm font-mono truncate">{user?.id}</p>
            </div>
          </div>

          <div className="mt-8 p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
            <p className="text-green-400 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              GitHub успешно подключён!
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
