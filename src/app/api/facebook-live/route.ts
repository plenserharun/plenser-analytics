import { supabase }
from "../../../lib/supabase";

export async function GET() {

  const response =
    await supabase
      .from("facebook_metrics")
      .select("*")
      .order(
        "created_at",
        { ascending: false }
      )
      .limit(10);

  return Response.json({
    success: true,
    data:
      response.data,
  });

}