"use client";

import { useEffect, useState } from "react";

export default function LiveFacebookStats() {

  const [stats, setStats] = useState<any>(null);

  useEffect(() => {

    async function fetchStats() {

      const response =
        await fetch("/api/facebook");

      const data =
        await response.json();

      setStats(data);
    }

    fetchStats();

  }, []);

  if (!stats) {

    return (
      <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">
        Loading live analytics...
      </div>
    );
  }

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Live Facebook Analytics
          </h2>

          <p className="text-gray-400 mt-1">
            Real API analytics response
          </p>

        </div>

        <div className="text-green-400 font-bold">
          LIVE
        </div>

      </div>

      <div className="grid grid-cols-4 gap-5">

        <div className="bg-[#262630] rounded-2xl p-5">

          <p className="text-gray-400">
            Posts
          </p>

          <h3 className="text-3xl font-bold mt-3">
            {stats.totalPosts}
          </h3>

        </div>

        <div className="bg-[#262630] rounded-2xl p-5">

          <p className="text-gray-400">
            Reactions
          </p>

          <h3 className="text-3xl font-bold mt-3">
            {stats.totalReactions}
          </h3>

        </div>

        <div className="bg-[#262630] rounded-2xl p-5">

          <p className="text-gray-400">
            Comments
          </p>

          <h3 className="text-3xl font-bold mt-3">
            {stats.totalComments}
          </h3>

        </div>

        <div className="bg-[#262630] rounded-2xl p-5">

          <p className="text-gray-400">
            Shares
          </p>

          <h3 className="text-3xl font-bold mt-3">
            {stats.totalShares}
          </h3>

        </div>

      </div>

    </div>
  );
}