import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import MetricCard from "../components/MetricCard";

import AudienceChart from "../charts/AudienceChart";
import EngagementPieChart from "../charts/EngagementPieChart";
import TopPostsTable from "../charts/TopPostsTable";
import PlatformComparison from "../charts/PlatformComparison";
import ActivityFeed from "../charts/ActivityFeed";
import PerformanceHeatmap from "../charts/PerformanceHeatmap";
import AudienceSources from "../charts/AudienceSources";
import AIRecommendations from "../charts/AIRecommendations";
import CampaignTracker from "../charts/CampaignTracker";
import RealtimeMonitor from "../charts/RealtimeMonitor";
import AdPerformance from "../charts/AdPerformance";
import GrowthForecast from "../charts/GrowthForecast";
import ExecutiveSummary from "../charts/ExecutiveSummary";

export default function Home() {
  return (
    <main className="flex min-h-screen bg-[#1d1d24] text-white">

      <Sidebar />

      <section className="flex-1 p-8 overflow-auto">

        <TopBar />

        <div className="grid grid-cols-4 gap-6 mb-6">

          <MetricCard
            title="Total Audience"
            value="201"
            change="+12%"
          />

          <MetricCard
            title="Total Engagement"
            value="562"
            change="+28%"
          />

          <MetricCard
            title="Top Product"
            value="Installations"
            change="+9%"
          />

          <MetricCard
            title="Best Platform"
            value="LinkedIn"
            change="+33%"
          />

        </div>

        <div className="grid grid-cols-2 gap-6">

          <AudienceChart />

          <EngagementPieChart />

        </div>

        <TopPostsTable />

        <PlatformComparison />

        <PerformanceHeatmap />

        <AudienceSources />

        <AIRecommendations />

        <CampaignTracker />

        <AdPerformance />

        <GrowthForecast />

        <ExecutiveSummary />

        <RealtimeMonitor />

        <ActivityFeed />

      </section>

    </main>
  );
}