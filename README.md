# Каталог товаров

Учебное frontend-приложение на React и TypeScript,
получающее данные товаров из внешнего REST API DummyJSON.

## Возможности

- Асинхронная загрузка товаров с сервера.
- Отображение карточек товаров с фотографиями,
  названиями, описаниями, категориями и ценами.
- Обработка состояний загрузки, ошибки и пустого результата.
- Отмена запросов через AbortController.
- Очистка эффектов React.
- Адаптивная сетка карточек на CSS Grid.
- Отложенная загрузка изображений.
- Серверный поиск товаров через DummyJSON API.
- Формирование параметров запросов через URLSearchParams.
- Debounce поиска с задержкой 500 мс.
- Отмена устаревших запросов и таймеров при изменении поисковой строки.

## Технологии

- React
- TypeScript
- Vite
- CSS (Grid, Flexbox)
- Fetch API
- DummyJSON
- Oxlint

## Запуск проекта

```bash
git clone https://github.com/BeLiXioM/react-product-catalog.git
cd react-product-catalog
npm ci
npm run dev
```

## Проверка проекта

```bash
npm run build
npm run lint
```

## Структура проекта

- `src/api/` — взаимодействие с API.
- `src/components/` — компоненты интерфейса.
- `src/types.ts` — типы данных.
- `src/App.tsx` — основная логика приложения.
- `src/App.css` — стили каталога.
- `src/index.css` — глобальные стили.

Проект находится в разработке.