"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import useFacebookLive
from "../hooks/useFacebookLive";

export default function
AudienceChart() {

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

          name:
            `#${index + 1}`,

          followers:
            item.followers,

        })
      );

  return (

    <div className="bg-[#232329] rounded-2xl p-6 h-[400px]">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold text-white">
            Audience Growth
          </h2>

          <p className="text-gray-400">
            Live follower analytics
          </p>

        </div>

        <div className="text-green-400 font-bold">
          LIVE
        </div>

      </div>

      <ResponsiveContainer
        width="100%"
        height="85%"
      >

        <LineChart
          data={chartData}
        >

          <CartesianGrid
            stroke="#333"
          />

          <XAxis
            dataKey="name"
            stroke="#888"
          />

          <YAxis
            stroke="#888"
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="followers"
            stroke="#2563eb"
            strokeWidth={4}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  );

}