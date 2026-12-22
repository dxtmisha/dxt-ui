# Отчёт о регрессе (2026-12-23)

Окружение: Chrome headless 158, dev-сервер demo на собранных пакетах; iOS Simulator iPhone 17.

| ID | Результат |
|---|---|
| REG-BLD-01 | PASS: constructor, d1, cms, figma-style, figma-translate, demo, wiki |
| REG-UNIT-01 | PASS: constructor 7173/7173, cms 39/39, eslint и vue-tsc без ошибок; у figma-* тестов нет |
| REG-VIS-01 | PASS: 131 маршрут, скролла нет, плотных рамок нет, кольца `rgba(30,64,175,.72)`. Ошибки только две, не связаны с изменениями: 404 от XSS-примера в `/component-bullet`, hydration mismatch в `/cms-authorization-form` |
| REG-VIS-02 | PASS, кроме forced-colors у progressbar (не виден): шаг точек 24 px, зоны нажатия не перекрываются, RTL зеркалит стрелки |
| REG-VIS-03 | PASS по метрикам (375 px без скролла); скриншоты в `screenshots/`, просмотрены выборочно |
| REG-IOS-01 | PASS: касание ниже точки переключает слайд |

Не проверено: Firefox, desktop WebKit, скринридер, масштаб 200%. Эталонных скриншотов «до» нет, поэтому попиксельного сравнения не было.

## Повторная проверка после исправлений

Все 7 пакетов пересобраны; constructor 7178/7178.

| Проверка | Результат |
|---|---|
| Progressbar в forced-colors: дорожка и заполнение видны | PASS |
| Cmd-клик по ссылке с `to` (Button, ListItem): новая вкладка, роутер не перехватывает | PASS |
| Cmd+Enter: `preventDefault` не вызывается | PASS |
| Обычный клик: перехватывает роутер | PASS |
| `--d1-sys-color-outlineVariant` объявлен через существующий токен | PASS |
