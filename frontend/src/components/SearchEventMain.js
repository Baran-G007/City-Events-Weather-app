import React, { useState } from 'react';

function SearchEventsAndWeather() {
  const [city, setCity] = useState('');
  const [events, setEvents] = useState([]);
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => setCity(e.target.value);

  const handleSearch = () => {
    if (!city.trim()) {
      setError('Please enter a city name');
      setEvents([]);
      setWeather(null);
      return;
    }

    setError('');
    setEvents([]);
    setWeather(null);

    fetch(`http://localhost:7171/BG/events?city=${encodeURIComponent(city)}`)
      .then(res => {
        if (!res.ok) throw new Error('Events not found');
        return res.json();
      })
      .then(data => {
        const eventList = data._embedded?.events || [];
        if (eventList.length === 0) {
          setError(`No events found for "${city}"`);
          setEvents([]);
        } else {
          setEvents(eventList);
          setError('');
        }
      })
      .catch(() => {
        setError('Failed to fetch events. Please try again later.');
        setEvents([]);
      });

    fetch(`http://localhost:7171/BG/weather?city=${encodeURIComponent(city)}`)
      .then(res => {
        if (!res.ok) throw new Error('Weather not found');
        return res.json();
      })
      .then(data => {
        const mappedWeather = {
          temperature: data.main?.temp,
          description: data.weather?.[0]?.main,
          humidity: data.main?.humidity,
          windSpeed: data.wind?.speed,
        };
        setWeather(mappedWeather);
      })
      .catch(() => {
        setWeather(null);
      });
  };

  return (
    <div className="search-section">
      <h3>Search Events and Weather by City</h3>
      <div className="search-input-container">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={handleChange}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {weather && (
        <div className="weather-details">
          <h4>Weather in {city}:</h4>
          <p><strong>Temperature:</strong> {weather.temperature} °C</p>
          <p><strong>Description:</strong> {weather.description}</p>
          <p><strong>Humidity:</strong> {weather.humidity} %</p>
          <p><strong>Wind Speed:</strong> {weather.windSpeed} m/s</p>
        </div>
      )}

      <div className="event-grid">
        {events.length > 0 ? (
          events.map((event, index) => (
            <div key={index} className="event-card">
              <h4>{event.name}</h4>
              <p><strong>Date:</strong> {event.dates?.start?.localDate || 'N/A'}</p>
              <p><strong>Venue:</strong> {event._embedded?.venues?.[0]?.name || 'N/A'}</p>
              {event.images && event.images.length > 0 && (
                <img src={event.images[0].url} alt={event.name} style={{ maxWidth: '300px' }} />
              )}
            </div>
          ))
        ) : !error && <p>No events to display.</p>}
      </div>
    </div>
  );
}

export default SearchEventsAndWeather;
