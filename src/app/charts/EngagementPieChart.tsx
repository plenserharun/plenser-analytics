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
      labels: {
        colors: "#ffffff",
      },
    },
  };

  const series = [44, 26, 18, 12];

  return (
    <div className="bg-[#232329] p-5 rounded-2xl mt-6">

      <h2 className="text-xl font-bold mb-4">
        Product Line Engagement
      </h2>

      <Chart
        options={options}
        series={series}
        type="donut"
        height={320}
      />

    </div>
  );
}