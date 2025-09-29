import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import WeatherCard from '../components/WeatherCard';
import AutocompleteInput from '../components/AutocompleteInput';

const cities = [
  'Moscow',
  'St Petersburg',
  'Rostov-on-Don',
  'Vladivostok',
  'Krasnodar',
  'Yekaterinburg'
];

const Home: React.FC = () => {
  return (
    <Container className="py-4">
      <h1 className="mb-4">Погода в городах</h1>
      <AutocompleteInput />
      <Row className="g-3 mt-3">
        {cities.map((c) => (
          <Col key={c} xs={12} sm={6} md={4}>
            <WeatherCard city={c} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Home;
