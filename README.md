# WIAR

Сайт-визитка хореографического коллектива WIAR. React + Vite.

## Запуск

```
npm install
npm run dev      # локально: http://localhost:5173/WIAR/
npm run build    # сборка в dist/
```

## Где менять тексты

Все тексты, даты и контакты — в `src/data.js`. Фото — в `public/photos/`, видео первого экрана — `public/hero.mp4`.

## Выкладка

При пуше в `main` сайт сам собирается и выкладывается на GitHub Pages (`.github/workflows/deploy.yml`).
