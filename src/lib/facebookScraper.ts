import axios from "axios";
import * as cheerio from "cheerio";

export async function scrapeFacebook() {

  const url =
    "https://www.facebook.com/";

  const response =
    await axios.get(url);

  const $ =
    cheerio.load(response.data);

  const pageTitle =
    $("title").text();

  return {
    pageTitle,
  };
}