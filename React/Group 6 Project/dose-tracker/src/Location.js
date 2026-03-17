import React, { useState, useEffect } from 'react';

const Location = () => {
  const [locationData, setLocationData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLocationData = async () => {
      try {
        const url = 'https://covid-19-data.p.rapidapi.com/country/code?format=json&code=it';
        const options = {
          method: 'GET',
          headers: {
            'x-rapidapi-key': 'e0074bf3cdmsha2a185b2da4b099p1b68c9jsnd5533ef1e128',
            'x-rapidapi-host': 'covid-19-data.p.rapidapi.com'
          }
        };

        console.log('Fetching COVID-19 data for Italy...');
        const response = await fetch(url, options);

        console.log('Response status:', response.status);

        if (!response.ok) {
          throw new Error(`Failed to fetch from API: ${response.statusText}`);
        }

        const data = await response.json();
        setLocationData(data[10]); 
      } catch (err) {
        console.error('Error fetching location data:', err);
        setError(`Failed to fetch location data: ${err.message}`);
      }
    };

    fetchLocationData();
  }, []);

  return (
    <div>
      <h2>COVID-19 Data for Italy</h2>
      {error ? (
        <div style={{ color: 'red' }}>
          <h3>Error:</h3>
          <p>{error}</p>
        </div>
      ) : (
        <div>
          {locationData ? (
            <div>
              <p><strong>Country:</strong> {locationData.country}</p>
              <p><strong>Confirmed Cases:</strong> {locationData.confirmed}</p>
              <p><strong>Recovered Cases:</strong> {locationData.recovered}</p>
              <p><strong>Critical Cases:</strong> {locationData.critical}</p>
              <p><strong>Deaths:</strong> {locationData.deaths}</p>
              <p><strong>Last Update:</strong> {new Date(locationData.lastUpdate).toLocaleString()}</p>
            </div>
          ) : (
            <p>Loading location data...</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Location;
