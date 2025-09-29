const weatherInterpretationRu: { [key: number]: string } = {
  0: 'Ясное небо',
  1: 'Преимущественно ясно',
  2: 'Переменная облачность',
  3: 'Пасмурно',
  45: 'Туман и мгла',
  48: 'Туман и мгла',
  51: 'Морось: легкая интенсивность',
  53: 'Морось: умеренная интенсивность',
  55: 'Морось: сильная интенсивность',
  56: 'Ледяная морось: легкая интенсивность',
  57: 'Ледяная морось: сильная интенсивность',
  61: 'Дождь: слабая интенсивность',
  63: 'Дождь: умеренная интенсивность',
  65: 'Дождь: сильная интенсивность',
  66: 'Ледяной дождь: легкая интенсивность',
  67: 'Ледяной дождь: сильная интенсивность',
  71: 'Снег: слабая интенсивность',
  73: 'Снег: умеренная интенсивность',
  75: 'Снег: сильная интенсивность',
  77: 'Снежные зерна',
  80: 'Дождь с прояснениями: слабая интенсивность',
  81: 'Дождь с прояснениями: умеренная интенсивность',
  82: 'Дождь с прояснениями: сильная интенсивность',
  85: 'Снег с прояслениями: слабая интенсивность',
  86: 'Снег с прояслениями: сильная интенсивность',
  95: 'Гроза: слабая или умеренная',
  96: 'Гроза с мелкой градиной',
  99: 'Гроза с крупной градиной'
};

// Mapping weather codes to Weather Icons classes (from Weather Icons library)
export const weatherCodeToIconClass = (code: number | undefined): string | null => {
  if (code === undefined || code === null) return null;
  if (code === 0) return 'wi-day-sunny';
  if (code === 1) return 'wi-day-sunny-overcast';
  if (code === 2) return 'wi-day-cloudy';
  if (code === 3) return 'wi-cloudy';
  if (code === 45 || code === 48) return 'wi-fog';
  if ([51,53,55,56,57,61,63,65,80,81,82].includes(code)) return 'wi-rain';
  if ([66,67].includes(code)) return 'wi-sleet';
  if ([71,73,75,77,85,86].includes(code)) return 'wi-snow';
  if ([95,96,99].includes(code)) return 'wi-thunderstorm';
  return 'wi-na';
};

export default weatherInterpretationRu;
