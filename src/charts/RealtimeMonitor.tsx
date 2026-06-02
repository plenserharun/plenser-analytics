"use client";

import useFacebookLive
from "../hooks/useFacebookLive";

export default function
RealtimeMonitor() {

  const {
    data,
  } = useFacebookLive();

  const latest =
    data?.[0];

  const previous =
    data?.[1];

  const engagementSpike =
    latest &&
    previous &&
    latest.engagement >
    previous.engagement * 1.2;

  const followerSpike =
    latest &&
    previous &&
    latest.followers >
    previous.followers * 1.1;

  return (

    <div className="bg-[#232329] rounded-2xl p-6">

      <div className="flex items-center justify-between mb-8">

        <div>

          <h2 className="text-3xl font-bold text-white">
            Realtime Monitoring
          </h2>

          <p className="text-gray-400 mt-2">
            AI anomaly detection engine
          </p>

        </div>

        <div className="text-red-400 font-bold">
          LIVE ALERTS
        </div>

      </div>

      <div className="space-y-5">

        <div className="bg-[#2b2b33] rounded-xl p-5">

          <h3 className="text-xl font-bold text-blue-400 mb-2">
            Follower Monitoring
          </h3>

          <p className="text-gray-300">

            Current followers:
            {" "}
            <span className="font-bold text-white">
              {latest?.followers || 0}
            </span>

          </p>

          <p className="mt-2">

            {followerSpike ? (

              <span className="text-green-400 font-bold">
                Rapid audience growth detected
              </span>

            ) : (

              <span className="text-gray-400">
                Audience growth stable
              </span>

            )}

          </p>

        </div>

        <div className="bg-[#2b2b33] rounded-xl p-5">

          <h3 className="text-xl font-bold text-green-400 mb-2">
            Engagement Monitoring
          </h3>

          <p className="text-gray-300">

            Current engagement:
            {" "}
            <span className="font-bold text-white">
              {latest?.engagement || 0}
            </span>

          </p>

          <p className="mt-2">

            {engagementSpike ? (

              <span className="text-orange-400 font-bold">
                Engagement spike detected
              </span>

            ) : (

              <span className="text-gray-400">
                Engagement operating normally
              </span>

            )}

          </p>

        </div>

        <div className="bg-[#2b2b33] rounded-xl p-5">

          <h3 className="text-xl font-bold text-cyan-400 mb-2">
            AI Recommendation
          </h3>

          <p className="text-gray-300 leading-7">

            Continue publishing industrial
            project visuals and equipment
            installation content to maintain
            audience engagement consistency.

          </p>

        </div>

      </div>

    </div>

  );

}