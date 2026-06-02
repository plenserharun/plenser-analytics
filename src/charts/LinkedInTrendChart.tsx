"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface Props {

  data: any[];

}

export default function
LinkedInTrendChart({
  data,
}: Props) {

  const chartData =
    data
      ?.slice()
      .reverse()
      .map(
        (
          item,
          index
        ) => ({

          period:
            `#${index + 1}`,

          followers:
            item.followers,

          impressions:
            item.impressions,

          visitors:
            item.page_visitors || 0,

        })
      );

  return (

    <div className="bg-[#232329] rounded-2xl p-6 mt-8">

      <h2 className="text-3xl font-bold text-white mb-6">
        LinkedIn Performance Trends
      </h2>

      <ResponsiveContainer
        width="100%"
        height={400}
      >

        <LineChart
          data={chartData}
        >

          <CartesianGrid
            stroke="#333"
          />

          <XAxis
            dataKey="period"
            stroke="#999"
          />

          <YAxis
            stroke="#999"
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="followers"
            stroke="#0A66C2"
            strokeWidth={4}
          />

          <Line
            type="monotone"
            dataKey="impressions"
            stroke="#10B981"
            strokeWidth={4}
          />

          <Line
            type="monotone"
            dataKey="visitors"
            stroke="#F59E0B"
            strokeWidth={4}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  );

}