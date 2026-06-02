"use client";

import Chart from "react-apexcharts";

export default function EngagementPieChart() {

  const options = {

    labels: [
      "Installation Projects",
      "Waste Management",
      "Boiler Systems",
      "Pollution Control",
    ],

    theme: {
      mode: "dark",
    },

    legend: {
      position: "right" as const,

      labels: {
        colors: "#ffffff",
      },
    },

    dataLabels: {
      enabled: true,
    },

    stroke: {
      colors: ["#1d1d24"],
    },
  };

  const series = [44, 26, 18, 12];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Product Line Engagement
          </h2>

          <p className="text-gray-400 mt-1">
            Most engaging industrial solutions
          </p>

        </div>

        <div className="text-blue-400 font-bold">
          Live
        </div>

      </div>

      <Chart
        options={options}
        series={series}
        type="donut"
        height={340}
      />

    </div>
  );
}