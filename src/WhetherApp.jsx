import { useState } from 'react'
import './WhetherApp.css'

export const WhetherApp = () => {
  const [city, setCity] = useState('')
  const [weatherData, setWeatherData] = useState(null)

  const urlBase = 'https://api.openweathermap.org/data/2.5/weather'
  const apiKey = '4f51b4bbf8324c667cc5f14bccfbc3b3'
  const difKelvin = 273.15

  // Función para buscar los datos del clima
  const fetchWeatherData = async () => {
    try {
      const response = await fetch(
        `${urlBase}?q=${city}&appid=${apiKey}&lang=es`
      )
      const data = await response.json()
      setWeatherData(data)
    } catch (error) {
      console.log('HAY UN ERROR', error)
    }
  }

  // Manejar el submit del formulario
  const handleSubmit = (event) => {
    event.preventDefault()
    fetchWeatherData()
  }

  // Manejar cambios en el input
  const handleCityChange = (event) => {
    setCity(event.target.value)
  }

  return (
    <div className="container">
      <h1>App Clima</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Ingresa una ciudad"
          value={city}
          onChange={handleCityChange}
        />
        <button type="submit">Buscar</button>
      </form>

      {weatherData && weatherData.main && (
        <div>
          <h2>
            {weatherData.name}, {weatherData.sys.country}
          </h2>
          <p>
            La temperatura es{' '}
            {Math.floor(weatherData.main.temp - difKelvin)}°C
          </p>
          <p>
            Condición meteorológica:{' '}
            {weatherData.weather[0].description}
          </p>
          <img
            src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt={weatherData.weather[0].description}
          />
        </div>
      )}
    </div>
  )
}
