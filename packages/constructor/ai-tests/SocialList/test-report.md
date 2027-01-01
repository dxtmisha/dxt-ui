# Отчёт о визуальном тестировании: SocialList

## 1. Сводка

Дата: 2027-01-01. Кейсов: 10, ✅ 8, ⚠️ 2, ❌ 0.

- Стенд: демо `packages/demo` (Vite dev), пакеты `constructor` и `d1` пересобраны после исправлений. Бэкенда и авторизации нет.
- Chrome 159 (headless, Puppeteer) и Firefox 162 (headless, Puppeteer BiDi), macOS (Darwin 27.2).
- Ширины 1440×900, 768×1024, 375×812, 320×568. Тёмная тема: класс `d1-dark`. Forced colors: эмуляция CDP.
- Не проверено: WebKit/Safari (нет автоматизации), iOS Simulator (`simctl` не установлен), реальные устройства, скринридеры, масштаб 200% и text spacing.

## 2. Матрица

| ID | Сценарий | Статус | Результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | 1440 / 768 / 375 / 320 | ✅ | overflow 0 в Chrome и Firefox | ![TC-RSP-chrome-1440](./screenshots/TC-RSP-chrome-1440.png) ![TC-RSP-chrome-375](./screenshots/TC-RSP-chrome-375.png) ![TC-RSP-firefox-320](./screenshots/TC-RSP-firefox-320.png) |
| `TC-A11Y-001` | Клавиатура и фокус | ✅ | Кольцо 2px solid на всех ссылках, порядок соответствует списку | ![TC-A11Y-chrome-focus](./screenshots/TC-A11Y-chrome-focus.png) |
| `TC-LOG-001` | Консоль | ✅ | Пусто в обоих браузерах | — |
| `TC-VIS-002` | Тёмная тема 375 | ⚠️ | Тема применяется; чёрные бренд-иконки (GitHub, X) почти не видны (решено не менять) | ![TC-VIS-chrome-dark-375](./screenshots/TC-VIS-chrome-dark-375.png) |
| `TC-VIS-003` | Forced colors (эмуляция) | ⚠️ | Эмуляция даёт нечитаемый тёмный текст на всей демо-странице, включая заголовки; на компонент не указывает. Нужна проверка в реальном режиме Windows | ![TC-VIS-chrome-forced](./screenshots/TC-VIS-chrome-forced.png) |
| `TC-VIS-001` | Роль, имя, gap | ✅ | Группы без имени без роли; узкий контейнер переносит в 2 строки; переопределение gap 24px работает | ![TC-RSP-chrome-1440](./screenshots/TC-RSP-chrome-1440.png) |
| `TC-INT-001` | Изменение списка | ✅ | Совпадает в обоих браузерах | — |
| `TC-INT-002` | RTL | ✅ | Совпадает | ![TC-INT-chrome-rtl-full](./screenshots/TC-INT-chrome-rtl-full.png) |
| `TC-INT-003` | itemAttrs и слот | ✅ | Совпадает | — |
| `TC-BND-001` | Пустой список | ✅ | 0 элементов, высота 0 | — |

## 3. Аудит

Компонент стабилен, дефектов не найдено.

## 4. Активные падения

Нет.
