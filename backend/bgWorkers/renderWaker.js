async function checkPulse() {
  const start = performance.now();

  try {
    const response = await fetch("https://deragle.onrender.com");

    console.log({
      status: response.status,
      totalTime: ((performance.now() - start) / 1000).toFixed(2) + "s"
    });
  } catch (error) {
    console.error("Request failed:", error.message);
  }
}

checkPulse();