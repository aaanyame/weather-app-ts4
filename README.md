# Weather App (Updated)

Проект: React + TypeScript + React-Bootstrap

Особенности обновлённой версии:
- Иконки погоды через Weather Icons (CDN).
- Анимация карточек через Framer Motion.
- useFetch поддерживает `refetch()` (Retry) и обработку ошибок.
- Базовые unit-тесты для WeatherCard и useFetch.

## Как запустить
1. Распакуйте проект
2. `npm install` (или `yarn`)
3. `npm start` — приложение на http://localhost:3000
4. `npm test` — запустить тесты

## Замечания
- Для иконок используется CDN https://cdnjs.cloudflare.com/ajax/libs/weather-icons
- Тесты используют глобальное мок-реализацию fetch (в примерах). В реальном CI лучше настраивать msw для моков запросов.

---

Автор: Автоматическая сборка от ассистента
