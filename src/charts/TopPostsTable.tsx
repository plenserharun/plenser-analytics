"use client";

import useFacebookLive
from "../hooks/useFacebookLive";

export default function
TopPostsTable() {

  const {
    data,
  } = useFacebookLive();

  const posts =
    data.map(
      (
        item,
        index
      ) => ({

        id:
          item.id,

        title:
          `Industrial Project Update ${index + 1}`,

        followers:
          item.followers,

        engagement:
          item.engagement,

        growth:
          item.growth,

      })
    );

  return (

    <div className="bg-[#232329] rounded-2xl p-6 mt-8">

      <div className="flex items-center justify-between mb-8">

        <div>

          <h2 className="text-3xl font-bold text-white">
            Top Performing Content
          </h2>

          <p className="text-gray-400 mt-2">
            Live post intelligence ranking
          </p>

        </div>

        <div className="text-cyan-400 font-bold">
          LIVE POSTS
        </div>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-[#333] text-gray-400">

              <th className="text-left py-4">
                Post
              </th>

              <th className="text-left py-4">
                Followers
              </th>

              <th className="text-left py-4">
                Engagement
              </th>

              <th className="text-left py-4">
                Growth
              </th>

            </tr>

          </thead>

          <tbody>

            {posts.map(
              (
                post
              ) => (

                <tr
                  key={post.id}
                  className="border-b border-[#2d2d35]"
                >

                  <td className="py-5 text-white font-medium">
                    {post.title}
                  </td>

                  <td className="py-5 text-blue-400 font-bold">
                    {post.followers}
                  </td>

                  <td className="py-5 text-green-400 font-bold">
                    {post.engagement}
                  </td>

                  <td className="py-5 text-orange-400 font-bold">
                    {post.growth}
                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}