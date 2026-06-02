import { supabase } from "../../../lib/supabase";

export async function GET() {

  const { data, error } = await supabase
    .from("linkedin_metrics")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(20);

  return Response.json({
    success: !error,
    error,
    data
  });

}