"use client";

import useFacebookLive
from "../hooks/useFacebookLive";

export default function
ExecutiveSummary() {

  const {
    data,
  } = useFacebookLive();

  const latest =
    data?.[0];

  const previous =
    data?.[1];

  const followerChange =
    latest && previous
      ? latest.followers -
        previous.followers
      : 0;

  const engagementChange =
    latest && previous
      ? latest.engagement -
        previous.engagement
      : 0;

  return (

    <div className="bg-[#232329] rounded-2xl p-8 mt-8">

      <div className="flex items-center justify-between mb-8">

        <div>

          <h2 className="text-4xl font-bold text-white">
            Executive Intelligence Summary
          </h2>

          <p className="text-gray-400 mt-2">
            AI generated strategic insights
          </p>

        </div>

        <div className="text-green-400 font-bold text-xl">
          LIVE ANALYSIS
        </div>

      </div>

      <div className="space-y-6">

        <div className="bg-[#2b2b33] rounded-xl p-6">

          <h3 className="text-2xl font-bold text-blue-400 mb-3">
            Audience Growth
          </h3>

          <p className="text-gray-300 text-lg leading-8">

            The Facebook page currently has
            {" "}
            <span className="font-bold text-white">
              {latest?.followers || 0}
            </span>
            {" "}
            followers.

            Recent analytics indicate a movement of
            {" "}
            <span className="font-bold text-green-400">
              {followerChange}
            </span>
            {" "}
            followers compared to the previous sync.

          </p>

        </div>

        <div className="bg-[#2b2b33] rounded-xl p-6">

          <h3 className="text-2xl font-bold text-green-400 mb-3">
            Engagement Intelligence
          </h3>

          <p className="text-gray-300 text-lg leading-8">

            Current engagement metrics stand at
            {" "}
            <span className="font-bold text-white">
              {latest?.engagement || 0}
            </span>
            {" "}
            interactions.

            Engagement changed by
            {" "}
            <span className="font-bold text-cyan-400">
              {engagementChange}
            </span>
            {" "}
            compared to the last historical record.

          </p>

        </div>

        <div className="bg-[#2b2b33] rounded-xl p-6">

          <h3 className="text-2xl font-bold text-orange-400 mb-3">
            Strategic Recommendation
          </h3>

          <p className="text-gray-300 text-lg leading-8">

            Industrial heating and boiler-related
            content continues to drive audience
            visibility.

            Increasing posting frequency and
            publishing project installation visuals
            may improve audience conversion and
            customer inquiries.

          </p>

        </div>

      </div>

    </div>

  );

}