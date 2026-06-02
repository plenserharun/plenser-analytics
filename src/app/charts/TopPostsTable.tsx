import Sidebar from "@/components/Sidebar";
import KpiCard from "@/components/KpiCard";
import AudienceChart from "@/charts/AudienceChart";
import EngagementPieChart from "@/charts/EngagementPieChart";
import TopPostsTable from "@/charts/TopPostsTable";

export default function Home() {
  return (
    <main className="flex min-h-screen bg-[#2b2b31] text-white">

      <Sidebar />

      <section className="flex-1 p-6">

        <div className="flex items-center justify-between mb-8">

          <div>
            <h1 className="text-3xl font-bold">
              Social Media Analytics
            </h1>

            <p className="text-gray-400 mt-1">
              Facebook + LinkedIn Intelligence
            </p>
          </div>

        </div>

        <div className="grid grid-cols-4 gap-5">

          <KpiCard
            title="Total Audience"
            value="201"
          />

          <KpiCard
            title="Total Engagement"
            value="438"
          />

          <KpiCard
            title="Top Product"
            value="Installations"
          />

          <KpiCard
            title="Best Platform"
            value="Facebook"
          />

        </div>

        <div className="grid grid-cols-2 gap-6">

          <AudienceChart />

          <EngagementPieChart />

        </div>

        <TopPostsTable />

      </section>

    </main>
  );
}