import { supabase }
from "../../../lib/supabase";

import {
  scrapeFacebookPage
}
from "../../../services/facebookScraper";

export async function GET() {

  const liveData =
    await scrapeFacebookPage();

  const response =
    await supabase
      .from("facebook_metrics")
      .insert([
        {
          followers:
            liveData.followers,

          engagement:
            liveData.engagement,

          growth:
            liveData.growth,

          created_at:
            new Date(),
        },
      ]);

  return Response.json({

    success: true,

    scraped:
      liveData,

    response,

  });

}