import React from 'react';
import { render, screen } from '@testing-library/react';
import WeatherCard from '../components/WeatherCard';
import { BrowserRouter } from 'react-router-dom';

// Mock fetch to avoid network calls
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ results: [{ latitude: 55.75, longitude: 37.61, name: 'Moscow' }], current_weather: { temperature: 10, weathercode: 0, windspeed: 3 } })
  })
) as any;

test('renders WeatherCard and shows city name', async () => {
  render(<BrowserRouter><WeatherCard city="Moscow" /></BrowserRouter>);
  expect(screen.getByText(/Moscow/i)).toBeInTheDocument();
  // wait for async content
  const temp = await screen.findByText(/°C/);
  expect(temp).toBeInTheDocument();
});
