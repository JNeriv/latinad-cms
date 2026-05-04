import { UserProvider, useUser } from "./shared/user-context";
import LoginPage from "./modules/auth/pages/LoginPage";
import ContentsPage from "./modules/contents/pages/ContentsPage";

function AppInner() {
  const { user, setUser } = useUser();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  if (!user) return <LoginPage />;

  return (
    <div className="min-h-screen bg-gray-950">

      {/* Navbar */}
      <nav className="bg-gray-900 border-b border-gray-700 px-6 py-3 flex items-center justify-between">
        <span className="text-white font-bold text-lg">LatinAd CMS</span>
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-sm">👤 {user.name}</span>
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 text-sm text-gray-400 hover:text-white border border-gray-700 rounded-md hover:border-gray-500 transition-colors"
          >
            Cerrar sesión
          </button>
        </div>
      </nav>

      <ContentsPage />

    </div>
  );
}

export default function App() {
  return (
    <UserProvider>
      <AppInner />
    </UserProvider>
  );
}