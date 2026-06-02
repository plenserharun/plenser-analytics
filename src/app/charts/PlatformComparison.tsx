export default function PlatformComparison() {

  const data = [
    {
      metric: "Followers",
      facebook: 109,
      linkedin: 92,
    },

    {
      metric: "Engagement",
      facebook: 215,
      linkedin: 347,
    },

    {
      metric: "Top Posts",
      facebook: 12,
      linkedin: 8,
    },

    {
      metric: "Growth %",
      facebook: "22%",
      linkedin: "33%",
    },
  ];

  return (
    <div className="bg-[#232329] p-5 rounded-2xl mt-6">

      <h2 className="text-xl font-bold mb-4">
        Platform Comparison
      </h2>

      <table className="w-full">

        <thead>

          <tr className="border-b border-[#3a3a42] text-left text-gray-400">

            <th className="pb-3">
              Metric
            </th>

            <th className="pb-3">
              Facebook
            </th>

            <th className="pb-3">
              LinkedIn
            </th>

          </tr>

        </thead>

        <tbody>

          {data.map((item, index) => (

            <tr
              key={index}
              className="border-b border-[#3a3a42]"
            >

              <td className="py-4">
                {item.metric}
              </td>

              <td className="py-4">
                {item.facebook}
              </td>

              <td className="py-4">
                {item.linkedin}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}
