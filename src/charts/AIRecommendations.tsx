export default function AIRecommendations() {

  const recommendations = [
    {
      title: "Increase LinkedIn Technical Posts",
      description:
        "Technical industrial content is driving the highest professional engagement growth.",
    },

    {
      title: "Boost Installation Campaigns",
      description:
        "Installation project posts consistently outperform all other product lines.",
    },

    {
      title: "Improve Friday Posting Strategy",
      description:
        "Friday engagement remains lower compared to mid-week performance.",
    },

    {
      title: "Scale Facebook Ad Reach",
      description:
        "Organic Facebook interactions are producing strong audience retention.",
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            AI Recommendations
          </h2>

          <p className="text-gray-400 mt-1">
            Automated strategic insights
          </p>

        </div>

        <div className="text-purple-400 font-bold">
          AI Powered
        </div>

      </div>

      <div className="grid grid-cols-2 gap-5">

        {recommendations.map((recommendation, index) => (

          <div
            key={index}
            className="bg-[#262630] rounded-2xl p-5"
          >

            <h3 className="text-lg font-bold mb-3">
              {recommendation.title}
            </h3>

            <p className="text-gray-400 leading-relaxed">
              {recommendation.description}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}