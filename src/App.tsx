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
    <div>
      <button onClick={handleLogout}>Cerrar sesión</button>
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
