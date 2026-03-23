import { useState } from "react"
import SearchBar from "../components/SearchBar"
import WeatherCard from "../components/WeatherCard"
import WeatherDetails from "../components/WeatherDetails"
import { getWeather } from "../services/weatherApi"
import { isDayTime } from "../utils/isDayTime"

const Home = ()=>{

  const [weather,setWeather] = useState(null)

  const fetchWeather = async(city)=>{

    const data = await getWeather(city)

    setWeather(data)

  }

  const day = weather && isDayTime(
    weather.sys.sunrise,
    weather.sys.sunset
  )

  return(

    <div
      className={`min-h-screen flex items-center justify-center
      ${day
        ? "bg-gradient-to-r from-blue-300 to-sky-400"
        : "bg-gradient-to-r from-gray-900 to-black"}
      `}
    >

      <div className="max-w-md w-full p-6">

        <h1 className="text-3xl font-bold text-center mb-6">
          Weather App
        </h1>

        <SearchBar onSearch={fetchWeather}/>

        {weather && (
          <>
            <WeatherCard weather={weather} day={day}/>
            <WeatherDetails weather={weather} day={day}/>
          </>
        )}

      </div>

    </div>

  )
}

export default Home