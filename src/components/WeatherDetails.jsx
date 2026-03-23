const WeatherDetails = ({ weather }) => {

  return (

    <div className="grid grid-cols-2 gap-4 mt-4 text-center">

      <div className="bg-white p-4 rounded shadow">
        Humidity
        <p>{weather.main.humidity}%</p>
      </div>

      <div className="bg-white p-4 rounded shadow">
        Wind
        <p>{weather.wind.speed} km/h</p>
      </div>

    </div>

  )

}

export default WeatherDetails