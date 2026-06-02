"use client";

import {
  useEffect,
  useState,
} from "react";

export default function
useFacebookLive() {

  const [data, setData] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  async function load() {

    try {

      const response =
        await fetch(
          "/api/facebook-live"
        );

      const result =
        await response.json();

      setData(
        result.data || []
      );

    } catch (error) {

      console.error(
        "Realtime fetch failed",
        error
      );

    } finally {

      setLoading(false);

    }

  }

  useEffect(() => {

    load();

    const interval =
      setInterval(
        load,
        5000
      );

    return () =>
      clearInterval(interval);

  }, []);

  return {
    data,
    loading,
  };

}