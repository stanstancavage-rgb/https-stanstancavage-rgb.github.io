function initWeather() {
  alert(getVisitorLocation());
  if (sessionStorage.getItem('hasVisited') == NULL) {
    alert(getVisitorLocation());
    sessionStorage.setItem('hasVisited', 'true');
  }
}

// https://api.weather.gov/points/{latitude},{longitude}

async function getVisitorCoordinates() {
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        console.log(`Latitude: ${latitude}, Longitude: ${longitude}`);
      },
      (error) => {
        console.error("Location access denied or unavailable:", error.message);
      }
    );
  } else {
    console.log("Geolocation is not supported by this browser.");
  }
}

async function getVisitorLocation() {
  try {
    const response = await fetch("https://ipapi.co");
    const data = response.json();
    return {`City: ${data.city}, Country: ${data.country_name}`};
  } catch (error) {
    return "Error fetching IP location " + error;
  }
}
