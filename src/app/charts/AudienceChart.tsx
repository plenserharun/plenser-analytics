"use client";

import Chart from "react-apexcharts";

export default function AudienceChart() {

  const options = {
    chart: {
      toolbar: {
        show: false,
      },
      background: "transparent",
    },

    theme: {
      mode: "dark",
    },

    stroke: {
      curve: "smooth" as const,
      width: 3,
    },

    xaxis: {
      categories: [
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat",
        "Sun",
      ],
    },
  };

  const series = [
    {
      name: "Audience",
      data: [120, 140, 165, 180, 201, 215, 238],
    },
  ];

  return (
    <div className="bg-[#232329] p-5 rounded-2xl mt-6">
      
      <h2 className="text-xl font-bold mb-4">
        Audience Growth
      </h2>

      <Chart
        options={options}
        series={series}
        type="line"
        height={320}
      />

    </div>
  );
}