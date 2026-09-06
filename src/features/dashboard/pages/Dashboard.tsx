import { useState } from "react";
import { DashboardLayout } from "../components/DashboardLayout";
import { OverviewTab } from "../components/OverviewTab";
import { ProjectsTab } from "@/components/dashboard/ProjectsTab";
import { TasksTab } from "@/components/dashboard/TasksTab";
import { WalletTab } from "@/components/dashboard/WalletTab";
import { BadgesTab } from "@/features/profile/components/BadgesTab";
import { SettingsTab } from "@/components/dashboard/SettingsTab";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab />;
      case "projects":
        return <ProjectsTab />;
      case "tasks":
        return <TasksTab />;
      case "wallet":
        return <WalletTab />;
      case "badges":
        return <BadgesTab />;
      case "settings":
        return <SettingsTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </DashboardLayout>
  );
};

export default Dashboard;
