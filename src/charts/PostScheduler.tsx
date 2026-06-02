export default function PostScheduler() {

  const schedule = [
    {
      day: "Monday",
      time: "9:00 AM",
      content: "Industrial Installation",
      platform: "LinkedIn",
    },

    {
      day: "Tuesday",
      time: "1:00 PM",
      content: "Steam Boilers",
      platform: "Facebook",
    },

    {
      day: "Wednesday",
      time: "10:30 AM",
      content: "Waste Management",
      platform: "LinkedIn",
    },

    {
      day: "Friday",
      time: "3:00 PM",
      content: "Pollution Control",
      platform: "Facebook",
    },
  ];

  return (
    <div className="bg-[#202028] border border-[#2e2e38] rounded-2xl p-6 mt-6">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Smart Post Scheduler
          </h2>

          <p className="text-gray-400 mt-1">
            AI optimized publishing schedule
          </p>

        </div>

        <div className="text-purple-400 font-bold">
          Automated
        </div>

      </div>

      <div className="space-y-4">

        {schedule.map((item, index) => (

          <div
            key={index}
            className="bg-[#262630] rounded-2xl p-5 flex items-center justify-between"
          >

            <div>

              <h3 className="font-bold text-lg">
                {item.content}
              </h3>

              <p className="text-gray-400 mt-1">
                {item.platform}
              </p>

            </div>

            <div className="text-right">

              <p className="font-bold">
                {item.day}
              </p>

              <p className="text-gray-400 mt-1">
                {item.time}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}