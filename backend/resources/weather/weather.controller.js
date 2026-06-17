import axios from "axios";

import {
  getWeatherAdvice
} from "../../utils/weatherAdvice.js";

export const getCurrentWeather = async (req, res) => {

  try {

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=Banjul,GM&appid=${process.env.WEATHER_API_KEY}&units=metric`
    );

    const condition = response.data.weather[0].main;

    const advice = getWeatherAdvice(condition);

    return res.json({
      ...response.data,
      advice,
    });

  } catch (error) {

    return res.status(500).json({
      message: "Unable to fetch weather",
    });

  }

};