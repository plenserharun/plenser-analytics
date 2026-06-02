import "./globals.css";

import type {
  Metadata
}
from "next";

import {
  startFacebookSync
}
from "../jobs/facebookSync";

startFacebookSync();

export const metadata:
Metadata = {

  title:
    "PLENSER Analytics",

  description:
    "Realtime Social Intelligence Dashboard",

};

export default function
RootLayout({

  children,

}: {

  children:
    React.ReactNode;

}) {

  return (

    <html lang="en">

      <body>

        {children}

      </body>

    </html>

  );

}