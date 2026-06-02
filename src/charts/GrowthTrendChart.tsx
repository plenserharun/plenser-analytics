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

import useFacebookLive
from "../hooks/useFacebookLive";

export default function
GrowthTrendChart() {

  const {
    data,
  } = useFacebookLive();

  const chartData =
    data
      ?.slice()
      .reverse()
      .map(
        (
          item,
          index
        ) => ({

          sync:
            `Sync ${index + 1}`,

          followers:
            item.followers,

          engagement:
            item.engagement,

          growth:
            item.growth,

        })
      );

  return (

    <div className="bg-[#232329] rounded-2xl p-6 h-[450px] mt-8">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-3xl font-bold text-white">
            Historical Analytics Trends
          </h2>

          <p className="text-gray-400 mt-1">
            Live follower and engagement intelligence
          </p>

        </div>

        <div className="text-cyan-400 font-bold">
          LIVE HISTORY
        </div>

      </div>

      <ResponsiveContainer
        width="100%"
        height="82%"
      >

        <LineChart
          data={chartData}
        >

          <CartesianGrid
            stroke="#333"
          />

          <XAxis
            dataKey="sync"
            stroke="#999"
          />

          <YAxis
            stroke="#999"
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="followers"
            stroke="#2563eb"
            strokeWidth={4}
          />

          <Line
            type="monotone"
            dataKey="engagement"
            stroke="#10b981"
            strokeWidth={4}
          />

          <Line
            type="monotone"
            dataKey="growth"
            stroke="#f59e0b"
            strokeWidth={4}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  );

}