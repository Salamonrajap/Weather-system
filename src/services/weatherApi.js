import axios from "axios";

const API_KEY = "0e1ab32f80c58d7c703b23e0d95e25a8";

export const getWeather = async (city) => {

  const response = await axios.get(
    "https://api.openweathermap.org/data/2.5/weather",
    {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric"
      }
    }
  );

  return response.data;
};