import { Outlet, useLocation } from "react-router";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

export function Root() {
  const location = useLocation();
  
  // Don't show navbar/footer on admin dashboard
  const isAdminDashboard = location.pathname === '/admin/dashboard';
  
  return (
    <div className="flex flex-col min-h-screen">
      {!isAdminDashboard && <Navbar />}
      <main className="flex-grow">
        <Outlet />
      </main>
      {!isAdminDashboard && <Footer />}
    </div>
  );
}
