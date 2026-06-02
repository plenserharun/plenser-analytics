export default function ActivityFeed() {

  const activities = [
    {
      event: "LinkedIn engagement spike on industrial heating post",
      time: "2 hours ago",
    },

    {
      event: "Facebook installation project post gained 42 interactions",
      time: "5 hours ago",
    },

    {
      event: "Waste management campaign audience increased by 12%",
      time: "Yesterday",
    },

    {
      event: "Boiler systems post ranked top engagement this week",
      time: "2 days ago",
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Activity Feed
          </h2>

          <p className="text-gray-400 mt-1">
            Latest audience interactions
          </p>

        </div>

        <div className="text-green-400 font-bold">
          Live
        </div>

      </div>

      <div className="space-y-4">

        {activities.map((activity, index) => (

          <div
            key={index}
            className="bg-[#262630] rounded-xl p-4"
          >

            <p className="font-medium">
              {activity.event}
            </p>

            <p className="text-gray-400 text-sm mt-2">
              {activity.time}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}