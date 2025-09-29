import React from 'react';
import { useSearchParams, useParams, Link } from 'react-router-dom';
import { Container, Table, Button } from 'react-bootstrap';
import useFetch from '../hooks/useFetch';
import { formatDayMonth } from '../utils/formatDate';
import weatherInterpretationRu, { weatherCodeToIconClass } from '../utils/weatherCodes';

type DailyResponse = {
  daily: {
    time: string[];
    temperature_2m_min: number[];
    temperature_2m_max: number[];
    weathercode: number[];
  };
};

const WeatherDetail: React.FC = () => {
  const { city } = useParams();
  const [searchParams] = useSearchParams();
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');

  const url = lat && lng
    ? `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=GMT`
    : null;

  const { data, loading, error, refetch } = useFetch<DailyResponse | null>(url);

  return (
    <Container className="py-4">
      <Link to="/">← Назад</Link>
      <h2 className="mt-2">Прогноз для {city}</h2>

      {loading && <div className="mt-3">Загрузка...</div>}
      {error && (
        <div className="mt-3">
          <div className="text-danger">Ошибка при получении данных</div>
          <Button variant="outline-secondary" size="sm" className="mt-2" onClick={refetch}>Повторить</Button>
        </div>
      )}

      {data && (
        <Table striped bordered hover className="mt-3">
          <thead>
            <tr>
              <th>Дата</th>
              <th>Мин t</th>
              <th>Макс t</th>
              <th>Погода</th>
            </tr>
          </thead>
          <tbody>
            {data.daily.time.map((t, i) => {
              const wc = data.daily.weathercode[i];
              const iconClass = weatherCodeToIconClass(wc);
              return (
                <tr key={t}>
                  <td>{formatDayMonth(t)}</td>
                  <td>{Math.round(data.daily.temperature_2m_min[i])}°C</td>
                  <td>{Math.round(data.daily.temperature_2m_max[i])}°C</td>
                  <td>
                    {iconClass && <i className={`wi ${iconClass} me-2`} style={{ fontSize: 20 }} aria-hidden />}
                    {weatherInterpretationRu[wc] || wc}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default WeatherDetail;
