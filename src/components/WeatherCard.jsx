const WeatherCard = ({ weather }) => {

  return (

    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">

      <h2 className="text-xl font-bold">
        {weather.name}
      </h2>

      <p className="text-4xl mt-2">
        {weather.main.temp}°C
      </p>

      <p className="capitalize mt-2">
        {weather.weather[0].description}
      </p>

    </div>

  )

}

export default WeatherCard