import React, { useState, useEffect } from 'react';
import { Form, ListGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';

type GeoItem = { name: string; latitude: number; longitude: number };

const AutocompleteInput: React.FC = () => {
  const [value, setValue] = useState('');
  const [query, setQuery] = useState('');
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => setQuery(value), 300);
    return () => clearTimeout(t);
  }, [value]);

  const url = query ? `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}` : null;
  const { data } = useFetch<{ results?: GeoItem[] } | null>(url);

  const items = data?.results ?? [];

  const handleSelect = (item: GeoItem) => {
    setValue(item.name);
    setShow(false);
    navigate(`/weather/${encodeURIComponent(item.name)}?lat=${item.latitude}&lng=${item.longitude}`);
  };

  return (
    <div className="autocomplete">
      <Form.Group>
        <Form.Control
          placeholder="Введите город..."
          value={value}
          onChange={(e) => { setValue(e.target.value); setShow(true); }}
        />
      </Form.Group>

      {show && items.length > 0 && (
        <ListGroup className="position-absolute z-3 w-100 mt-1">
          {items.map((it) => (
            <ListGroup.Item key={`${it.latitude}-${it.longitude}`} action onClick={() => handleSelect(it)}>
              {it.name}
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </div>
  );
};

export default AutocompleteInput;
