# CardMedia: отчёт о тестировании

## 1. Сводка

- Цель: `packages/constructor/src/constructors/CardMedia`, `D1CardMedia`, демо `/component-card-media`.
- Ревизия: `4577b1f65` плюс незакоммиченные изменения. Дата: 2026-12-29 20:09 +07.
- Браузеры: Chrome/158.0.8127.91, firefox/162.0.1 (headless), macOS 27.2; iOS Simulator iPhone 17, iOS 27.3, Safari.
- Выполнено в Chrome и Firefox: 30, пройдено 26, с замечаниями 4. Плюс ручная проверка в iOS Simulator.
- Данные: статические из демо, запросов к бэкенду и авторизации нет.
- Не проверялось: настоящие устройства, Safari на macOS, программы чтения с экрана, сценарии Storybook, валидатор Google для микроразметки.

## 2. Матрица

### VIS

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Изображения: альбомное, портретное, битая ссылка, пусто (chrome) | ✅ | ширина/высота: 1.33, 1.33, 1.33, 1.33 | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome.png) |
| `TC-VIS-001` | Изображения: альбомное, портретное, битая ссылка, пусто (firefox) | ✅ | ширина/высота: 1.33, 1.33, 1.33, 1.33 | ![TC-VIS-001](./screenshots/TC-VIS-001-firefox.png) |
| `TC-VIS-002` | Тёмная тема (chrome) | ⚠️ | color-contrast (serious): 1, например .demo-box.demo-box--md:nth-child(1) > .d1-cardMedia--badgesDirection--vertical.d1-cardMedia > .d1-cardMedia__overlay | ![TC-VIS-002](./screenshots/TC-VIS-002-chrome.png) |
| `TC-VIS-002` | Тёмная тема (firefox) | ⚠️ | color-contrast (serious): 1, например .demo-box.demo-box--md:nth-child(1) > .d1-cardMedia--badgesDirection--vertical.d1-cardMedia > .d1-cardMedia__overlay | ![TC-VIS-002](./screenshots/TC-VIS-002-firefox.png) |
| `TC-VIS-003` | Направление RTL (chrome) | ✅ | direction=rtl, прокрутка 0px | ![TC-VIS-003](./screenshots/TC-VIS-003-chrome.png) |
| `TC-VIS-003` | Направление RTL (firefox) | ✅ | direction=rtl, прокрутка 0px | ![TC-VIS-003](./screenshots/TC-VIS-003-firefox.png) |

### INT

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Бейджи, кнопки, направление, скелетон (chrome) | ✅ | соответствует ожидаемому | - |
| `TC-INT-001` | Бейджи, кнопки, направление, скелетон (firefox) | ✅ | соответствует ожидаемому | - |
| `TC-INT-002` | actionsInert (chrome) | ✅ | соответствует ожидаемому | ![TC-INT-002](./screenshots/TC-INT-002-chrome.png) |
| `TC-INT-002` | actionsInert (firefox) | ✅ | соответствует ожидаемому | ![TC-INT-002](./screenshots/TC-INT-002-firefox.png) |
| `TC-INT-003` | Карусель: стрелка переключает слайд (chrome) | ✅ | изображений 3, точек 3, scrollLeft 0 -> 286 | - |
| `TC-INT-003` | Карусель: стрелка переключает слайд (firefox) | ✅ | изображений 3, точек 3, scrollLeft 0 -> 286 | - |
| `TC-INT-004` | Автовоспроизведение по наведению (chrome) | ✅ | соответствует ожидаемому | - |
| `TC-INT-004` | Автовоспроизведение по наведению (firefox) | ✅ | соответствует ожидаемому | - |

### BND

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Длинный бейдж и много бейджей (chrome) | ✅ | блоков с выходом за край: 0 | - |
| `TC-BND-001` | Длинный бейдж и много бейджей (firefox) | ✅ | блоков с выходом за край: 0 | - |

### RSP

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Ширина 1440px (chrome) | ✅ | прокрутка 0px, элементов за краем: 0 | ![TC-RSP-001](./screenshots/TC-RSP-001-chrome.png) |
| `TC-RSP-001` | Ширина 1440px (firefox) | ✅ | прокрутка 0px, элементов за краем: 0 | ![TC-RSP-001](./screenshots/TC-RSP-001-firefox.png) |
| `TC-RSP-002` | Ширина 768px (chrome) | ✅ | прокрутка 0px, элементов за краем: 0 | - |
| `TC-RSP-002` | Ширина 768px (firefox) | ✅ | прокрутка 0px, элементов за краем: 0 | - |
| `TC-RSP-003` | Ширина 375px (chrome) | ✅ | прокрутка 0px, элементов за краем: 0 | ![TC-RSP-003](./screenshots/TC-RSP-003-chrome.png) |
| `TC-RSP-003` | Ширина 375px (firefox) | ✅ | прокрутка 0px, элементов за краем: 0 | ![TC-RSP-003](./screenshots/TC-RSP-003-firefox.png) |
| `TC-RSP-004` | Ширина 320px (chrome) | ✅ | прокрутка 0px, элементов за краем: 0 | - |
| `TC-RSP-004` | Ширина 320px (firefox) | ✅ | прокрутка 0px, элементов за краем: 0 | - |
| `TC-RSP-010` | Блоки изображений в Safari (iOS Simulator) | ✅ | Изображения отрисованы, пропорции сохранены | - |

### A11Y

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Автоматическая проверка axe-core (светлая тема) (chrome) | ⚠️ | color-contrast (serious): 1, например .demo-box.demo-box--md:nth-child(1) > .d1-cardMedia--badgesDirection--vertical.d1-cardMedia > .d1-cardMedia__overlay | - |
| `TC-A11Y-001` | Автоматическая проверка axe-core (светлая тема) (firefox) | ⚠️ | color-contrast (serious): 1, например .demo-box.demo-box--md:nth-child(1) > .d1-cardMedia--badgesDirection--vertical.d1-cardMedia > .d1-cardMedia__overlay | - |
| `TC-A11Y-002` | У изображений есть alt (chrome) | ✅ | соответствует ожидаемому | - |
| `TC-A11Y-002` | У изображений есть alt (firefox) | ✅ | соответствует ожидаемому | - |

### LOG

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль за весь прогон (chrome) | ✅ | error: Failed to load resource: the server responded with a status of 404 (Not Found) | - |
| `TC-LOG-001` | Консоль за весь прогон (firefox) | ✅ | сообщений нет | - |

## 3. Инженерный и UX-аудит

Исправлено во время прогона и перепроверено:

- Компонент: overlay и bottomActions не накрывают друг друга, ключи бейджей по тексту.
- Демо: у каруселей разные имена.
- Демо: кнопкам добавлен ariaLabel (axe button-name).
- Демо: боксы 320px получили max-width: 100% (прокрутка 12px на 320px).
- Демо: добавлен блок actions-inert.

## 4. Открытые замечания

- `TC-VIS-002` (P3): Контраст текста слота overlay по оценке axe 2.09: подложка rgba 32% поверх фото. Зависит от картинки; значение задаёт дизайн-система, не менял.
- `TC-A11Y-001` (P3): Тот же контраст overlay.
- `TC-LOG-001` (P3): 404 на заведомо битую ссылку из демо, ожидаемо.
