export function getWeatherAdvice(
condition
){

  switch(condition){

    case "Rain":

      return
      "Delay fertilizer application.";

    case "Clear":

      return
      "Good conditions for harvesting.";

    case "Thunderstorm":

      return
      "Avoid field activities.";

    default:

      return
      "Monitor weather conditions.";

  }

}