import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RoleSwitcher from "@/components/RoleSwitcher";
import SuperAdminDashboard from "@/components/dashboards/SuperAdminDashboard";
import AdminDashboard from "@/components/dashboards/AdminDashboard";
import LenderDashboard from "@/components/dashboards/LenderDashboard";
import BrokerDashboard from "@/components/dashboards/BrokerDashboard";
import BrokerAdminDashboard from "@/components/dashboards/BrokerAdminDashboard";
import BorrowerDashboard from "@/components/dashboards/BorrowerDashboard";
import InvestorDashboard from "@/components/dashboards/InvestorDashboard";

export default function Dashboard() {
  const { user } = useAuth();
  const [demoRole, setDemoRole] = useState(user?.userType || "borrower");

  const renderDashboard = () => {
    switch (demoRole) {
      case "super_admin":
        return <SuperAdminDashboard />;
      case "admin":
        return <AdminDashboard />;
      case "lender":
        return <LenderDashboard />;
      case "broker":
        return <BrokerDashboard />;
      case "broker_admin":
        return <BrokerAdminDashboard />;
      case "borrower":
        return <BorrowerDashboard />;
      case "investor":
        return <InvestorDashboard />;
      default:
        return <BorrowerDashboard />; // Default to borrower dashboard
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <RoleSwitcher onRoleChange={setDemoRole} currentRole={demoRole} />
        {renderDashboard()}
      </main>

      <Footer />
    </div>
  );
}