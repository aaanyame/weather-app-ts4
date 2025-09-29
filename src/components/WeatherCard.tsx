import React from 'react';
import { Card, Button, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import weatherInterpretationRu, { weatherCodeToIconClass } from '../utils/weatherCodes';
import { motion } from 'framer-motion';

type Props = { city: string };

type Geocode = {
  results?: Array<{ latitude: number; longitude: number; name: string }>;
};

const WeatherCard: React.FC<Props> = ({ city }) => {
  const navigate = useNavigate();

  const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}`;
  const { data: geoData, loading: geoLoading, error: geoError, refetch: refetchGeo } = useFetch<Geocode | null>(geocodeUrl);

  const lat = geoData?.results?.[0]?.latitude;
  const lng = geoData?.results?.[0]?.longitude;

  const weatherUrl = lat && lng
    ? `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true&windspeed_unit=ms`
    : null;

  const { data: weatherData, loading: weatherLoading, error: weatherError, refetch: refetchWeather } = useFetch<any | null>(weatherUrl);

  const loading = geoLoading || weatherLoading;
  const error = geoError || weatherError;

  const handleView = () => {
    if (lat && lng) {
      navigate(`/weather/${encodeURIComponent(city)}?lat=${lat}&lng=${lng}`);
    }
  };

  const temp = weatherData?.current_weather?.temperature;
  const weathercode = weatherData?.current_weather?.weathercode;
  const windspeed = weatherData?.current_weather?.windspeed;
  const iconClass = weatherCodeToIconClass(weathercode);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Card className="h-100">
        <Card.Body>
          <Card.Title>{city}</Card.Title>

          {loading ? (
            <div className="d-flex align-items-center">
              <Spinner animation="border" />
              <span className="ms-2">Загрузка...</span>
            </div>
          ) : error ? (
            <div>
              <div className="text-danger">Ошибка при получении данных</div>
              <Button variant="outline-secondary" size="sm" className="mt-2 me-2" onClick={() => { refetchGeo(); refetchWeather(); }}>
                Повторить
              </Button>
            </div>
          ) : (
            <>
              <div className="d-flex align-items-center">
                {iconClass && <i className={`wi ${iconClass} me-2`} style={{ fontSize: 28 }} aria-hidden />}
                <h3 className="mb-0">{temp !== undefined ? `${Math.round(temp)}°C` : '—'}</h3>
              </div>
              <div>{weatherInterpretationRu[weathercode] || weathercode}</div>
              <div>Ветер: {windspeed ?? '—'} м/с</div>
              <Button variant="primary" className="mt-2" onClick={handleView}>
                Смотреть прогноз
              </Button>
            </>
          )}
        </Card.Body>
      </Card>
    </motion.div>
  );
};

export default WeatherCard;
