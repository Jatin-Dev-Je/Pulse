import { WelcomeBanner } from "@/components/dashboard/WelcomeBanner";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { RecentActivity } from "@/components/dashboard/RecentActivity";

export default function DashboardPage() {
  return (
    <div className="h-full flex flex-col space-y-4">
      {/* Welcome Banner */}
      <WelcomeBanner />
      
      {/* Stats Cards */}
      <DashboardStats />
      
      {/* Quick Actions */}
      <QuickActions />
      
      {/* Recent Activity */}
      <div className="flex-1 min-h-0">
        <RecentActivity />
      </div>
    </div>
  );
}
