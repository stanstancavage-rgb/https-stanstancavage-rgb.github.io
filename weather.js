
// https://api.weather.gov/points/{latitude},{longitude}

function getPublicIP() {
  try {
    const response = await fetch('https://ipify.org');
    const data = await response.json();
    return data.ip;
  } catch (error) {
    return false;
  }
}

function getVisitorCoordinates() {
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

function getVisitorLocation(ip) {
  if(ip !== false) {
    try {
      const response = await fetch('https://ipapi.co/' + ip + '/json/');
      const data = response.json();
      return data.city + ', ' + data.country_name;
    } catch (error) {
      return "Error fetching IP location:" + error;
    }
  } else {
    return "Error fetching IP location...";
  }
}
