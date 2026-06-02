const response =
  await supabase
    .from("linkedin_metrics")
    .insert([
      {
        followers:
          liveData.followers,

        impressions: 198,

        engagement: 198,

        leads: 2,

        created_at:
          new Date(),
      },
    ]);