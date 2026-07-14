async function getWeather(city) {
    try {
      if (!city) {
        throw new Error("City name is required");
      }  
  
      const response = await fetch(
        `https://wttr.in/${city}?format=j1`
      );
  
      const data = await response.json();
  
      const temp =
        data.current_condition[0].temp_C;
  
      console.log(
        `${city}: ${temp}°C`
      );
    } catch (error) {
      console.log(
        `Could not fetch weather data for "${city}".`
      );
    } finally {
      console.log("Weather check complete.");
    }
  }
  
  getWeather("Islamabad");
  getWeather("");