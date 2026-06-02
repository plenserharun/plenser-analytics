useEffect(() => {

  async function loadData() {

    try {

      await fetch(
        "/api/save-linkedin"
      );

      const response =
        await fetch(
          "/api/linkedin-live"
        );

      const json =
        await response.json();

      setHistory(
        json.data || []
      );

    } catch (error) {

      console.error(error);

    }

  }

  loadData();

  const interval =
    setInterval(
      loadData,
      10000
    );

  return () =>
    clearInterval(
      interval
    );

}, []);