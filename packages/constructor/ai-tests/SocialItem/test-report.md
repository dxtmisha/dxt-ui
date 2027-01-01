# Отчёт о визуальном тестировании: SocialItem

## 1. Сводка

Дата: 2027-01-01. Кейсов: 13, ✅ 11, ⚠️ 2, ❌ 0.

- Стенд: демо `packages/demo` (Vite dev), пакеты `constructor` и `d1` пересобраны после исправлений. Бэкенда и авторизации нет.
- Chrome 159 (headless, Puppeteer) и Firefox 162 (headless, Puppeteer BiDi), macOS (Darwin 27.2).
- Ширины 1440×900, 768×1024, 375×812, 320×568. Тёмная тема: класс `d1-dark`. Forced colors: эмуляция CDP.
- Не проверено: WebKit/Safari (нет автоматизации), iOS Simulator (`simctl` не установлен), реальные устройства, скринридеры, масштаб 200% и text spacing.

## 2. Матрица

| ID | Сценарий | Статус | Результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | 1440 / 768 / 375 / 320 | ✅ | overflow 0 в Chrome и Firefox | ![TC-RSP-chrome-1440](./screenshots/TC-RSP-chrome-1440.png) ![TC-RSP-chrome-375](./screenshots/TC-RSP-chrome-375.png) ![TC-RSP-firefox-320](./screenshots/TC-RSP-firefox-320.png) |
| `TC-A11Y-001` | Клавиатура и фокус | ✅ | Кольцо 2px solid; noRing пуст в Chrome, в Firefox проверено на первом проходе | ![TC-A11Y-chrome-focus](./screenshots/TC-A11Y-chrome-focus.png) |
| `TC-LOG-001` | Консоль | ✅ | Пусто в обоих браузерах | — |
| `TC-VIS-002` | Тёмная тема 375 | ⚠️ | Тема применяется; чёрные бренд-иконки (GitHub, X) почти не видны (решено не менять) | ![TC-VIS-chrome-dark-375](./screenshots/TC-VIS-chrome-dark-375.png) |
| `TC-VIS-003` | Forced colors (эмуляция) | ⚠️ | Эмуляция даёт нечитаемый тёмный текст на всей демо-странице, включая заголовки; на компонент не указывает. Нужна проверка в реальном режиме Windows | ![TC-VIS-chrome-forced](./screenshots/TC-VIS-chrome-forced.png) |
| `TC-INT-001` | Адрес, имя, rel | ✅ | Совпадает; свой aria-label «Source code» сохраняется после исправления | — |
| `TC-INT-002` | Клик и Enter | ✅ | Совпадает | — |
| `TC-INT-003` | Hover | ✅ | Совпадает | — |
| `TC-INT-004` | Скелетон | ✅ | 3 → 0 → 3 элементов | ![TC-INT-chrome-skeleton](./screenshots/TC-INT-chrome-skeleton.png) |
| `TC-BND-001` | Без адреса и пустой | ✅ | Пустой span без роли | — |
| `TC-BND-002` | Сеть без префикса | ✅ | <span role="img" aria-label="Discord"> | — |
| `TC-A11Y-003` | Слот и hover | ✅ | Chrome: «GitHub ★ 1.2k»; цвет <span> при hover не меняется | — |
| `TC-A11Y-002` | Цели и axe | ✅ | Все ≥24×24; единственное нарушение — document-title демо-приложения | — |

## 3. Аудит

Длинная подпись переносится в узком контейнере. Клик по иконкам доступен (24×24).

## 4. Активные падения

Нет.
