export default function ContentPerformance() {

  const content = [
    {
      type: "Industrial Installations",
      posts: 18,
      engagement: "4.8K",
      growth: "+34%",
    },

    {
      type: "Steam Boilers",
      posts: 12,
      engagement: "3.1K",
      growth: "+21%",
    },

    {
      type: "Waste Management",
      posts: 9,
      engagement: "2.4K",
      growth: "+17%",
    },

    {
      type: "Pollution Control",
      posts: 6,
      engagement: "1.2K",
      growth: "+9%",
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Content Performance
          </h2>

          <p className="text-gray-400 mt-1">
            Top performing industrial content categories
          </p>

        </div>

        <div className="text-blue-400 font-bold">
          Analytics
        </div>

      </div>

      <table className="w-full">

        <thead>

          <tr className="border-b border-[#2e2e38] text-gray-400">

            <th className="text-left pb-4">
              Content Type
            </th>

            <th className="text-left pb-4">
              Posts
            </th>

            <th className="text-left pb-4">
              Engagement
            </th>

            <th className="text-left pb-4">
              Growth
            </th>

          </tr>

        </thead>

        <tbody>

          {content.map((item, index) => (

            <tr
              key={index}
              className="border-b border-[#2e2e38]"
            >

              <td className="py-4">
                {item.type}
              </td>

              <td className="py-4">
                {item.posts}
              </td>

              <td className="py-4">
                {item.engagement}
              </td>

              <td className="py-4 text-green-400 font-bold">
                {item.growth}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}