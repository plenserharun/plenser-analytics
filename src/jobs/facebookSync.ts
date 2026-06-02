import cron from "node-cron";

import axios from "axios";

let started = false;

export function
startFacebookSync() {

  if (started) {

    return;

  }

  started = true;

  console.log(
    "Facebook auto sync started"
  );

  cron.schedule(

    "*/5 * * * *",

    async () => {

      try {

        console.log(
          "Running live Facebook sync..."
        );

        const response =
          await axios.get(
            "http://localhost:3000/api/save-facebook"
          );

        console.log(
          "Facebook sync success:",
          response.data
        );

      } catch (error) {

        console.error(
          "Facebook sync failed:",
          error
        );

      }

    }

  );

}