import axios from "axios";
import * as cheerio from "cheerio";

export async function scrapeLinkedInPage() {

  try {

    const response =
      await axios.get(
        "https://ke.linkedin.com/company/plenser-limited-kenya",
        {
          headers: {
            "User-Agent":
              "Mozilla/5.0",
          },
        }
      );

    const html =
      response.data;

    const $ =
      cheerio.load(html);

    const text =
      $("body").text();

    const followerMatch =
      text.match(
        /(\d+)\s+followers/i
      );

    return {

      followers:
        followerMatch
          ? Number(
              followerMatch[1]
            )
          : 0,

      pageTitle:
        $("title").text(),

      preview:
        text.substring(
          0,
          2000
        ),

    };

  } catch (error) {

    return {

      followers: 0,

      error:
        String(error),

    };

  }

}