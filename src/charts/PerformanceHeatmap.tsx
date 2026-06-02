export default function PerformanceHeatmap() {

  const metrics = [
    {
      day: "Mon",
      engagement: "High",
    },

    {
      day: "Tue",
      engagement: "Medium",
    },

    {
      day: "Wed",
      engagement: "Very High",
    },

    {
      day: "Thu",
      engagement: "High",
    },

    {
      day: "Fri",
      engagement: "Low",
    },

    {
      day: "Sat",
      engagement: "Medium",
    },

    {
      day: "Sun",
      engagement: "High",
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Engagement Heatmap
          </h2>

          <p className="text-gray-400 mt-1">
            Best audience interaction periods
          </p>

        </div>

        <div className="text-orange-400 font-bold">
          Weekly
        </div>

      </div>

      <div className="grid grid-cols-7 gap-4">

        {metrics.map((metric, index) => (

          <div
            key={index}
            className="bg-[#262630] rounded-xl p-5 text-center"
          >

            <p className="text-gray-400 mb-3">
              {metric.day}
            </p>

            <div className="bg-blue-600 rounded-xl py-4 font-bold">
              {metric.engagement}
            </div>

          </div>

        ))}

      </div>

    </div>
  );
}