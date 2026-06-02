"use client";

import Sidebar
from "../../components/Sidebar";

import TopBar
from "../../components/TopBar";

import MetricCard
from "../../components/MetricCard";

import AudienceChart
from "../../charts/AudienceChart";

import GrowthTrendChart
from "../../charts/GrowthTrendChart";

import EngagementPieChart
from "../../charts/EngagementPieChart";

import TopPostsTable
from "../../charts/TopPostsTable";

import AIRecommendations
from "../../charts/AIRecommendations";

import ActivityFeed
from "../../charts/ActivityFeed";

import RealtimeMonitor
from "../../charts/RealtimeMonitor";

import CampaignTracker
from "../../charts/CampaignTracker";

import ConversionFunnel
from "../../charts/ConversionFunnel";

import GrowthForecast
from "../../charts/GrowthForecast";

import ExecutiveSummary
from "../../charts/ExecutiveSummary";

import ExportReport
from "../../charts/ExportReport";

import useFacebookLive
from "../../hooks/useFacebookLive";

export default function
FacebookPage() {

  const {
    data,
    loading,
    error,
  } = useFacebookLive();

  const latest =
    data?.[0];

  if (loading) {

    return (

      <main className="min-h-screen bg-[#1d1d24] flex items-center justify-center">

        <h1 className="text-4xl font-bold text-white">
          Loading Live Analytics...
        </h1>

      </main>

    );

  }

  if (error) {

    return (

      <main className="min-h-screen bg-[#1d1d24] flex items-center justify-center">

        <h1 className="text-3xl font-bold text-red-500">
          {error}
        </h1>

      </main>

    );

  }

  return (

    <main className="flex min-h-screen bg-[#1d1d24] text-white">

      <Sidebar />

      <section
        id="dashboard-report"
        className="flex-1 p-8 overflow-auto bg-[#1d1d24]"
      >

        <TopBar />

        <div className="mb-8">

          <h1 className="text-5xl font-bold text-white">
            Facebook Analytics
          </h1>

          <p className="text-gray-400 mt-2 text-lg">
            Executive Social Intelligence Dashboard
          </p>

        </div>

        <div className="grid grid-cols-4 gap-6 mb-8">

          <MetricCard
            title="Followers"
            value={
              latest?.followers || 0
            }
            change="+7%"
          />

          <MetricCard
            title="Engagement"
            value={
              latest?.engagement || 0
            }
            change="+18%"
          />

          <MetricCard
            title="Growth"
            value={
              latest?.growth || 0
            }
            change="+4%"
          />

          <MetricCard
            title="Records"
            value={
              data.length
            }
            change="LIVE"
          />

        </div>

        <div className="grid grid-cols-2 gap-6 mb-8">

          <AudienceChart />

          <EngagementPieChart />

        </div>

        <GrowthTrendChart />

        <TopPostsTable />

        <div className="grid grid-cols-2 gap-6 mt-8">

          <RealtimeMonitor />

          <CampaignTracker />

        </div>

        <div className="grid grid-cols-2 gap-6 mt-8">

          <ConversionFunnel />

          <GrowthForecast />

        </div>

        <ExecutiveSummary />

        <ExportReport />

        <ActivityFeed />

        <AIRecommendations />

      </section>

    </main>

  );

}