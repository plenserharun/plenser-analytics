export default function PlatformComparison() {

  const metrics = [
    {
      label: "Followers",
      facebook: 109,
      linkedin: 92,
    },

    {
      label: "Engagement",
      facebook: 215,
      linkedin: 347,
    },

    {
      label: "Growth",
      facebook: "22%",
      linkedin: "33%",
    },

    {
      label: "Top Posts",
      facebook: 12,
      linkedin: 8,
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Platform Comparison
          </h2>

          <p className="text-gray-400 mt-1">
            Facebook vs LinkedIn performance
          </p>

        </div>

        <div className="text-blue-400 font-bold">
          Live
        </div>

      </div>

      <table className="w-full">

        <thead>

          <tr className="border-b border-[#2e2e38] text-gray-400">

            <th className="text-left pb-4">
              Metric
            </th>

            <th className="text-left pb-4">
              Facebook
            </th>

            <th className="text-left pb-4">
              LinkedIn
            </th>

          </tr>

        </thead>

        <tbody>

          {metrics.map((metric, index) => (

            <tr
              key={index}
              className="border-b border-[#2e2e38]"
            >

              <td className="py-4">
                {metric.label}
              </td>

              <td className="py-4">
                {metric.facebook}
              </td>

              <td className="py-4 font-bold">
                {metric.linkedin}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}