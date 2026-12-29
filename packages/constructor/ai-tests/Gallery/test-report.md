# Gallery: отчёт о проверке в браузере

## 1. Сводка

- Цель: `packages/constructor/src/constructors/Gallery`, демо `http://localhost:5199/component-gallery`.
- Ревизия: ветка `main`, незакоммиченные изменения поверх `f2a3fa90d`.
- Дата: 2026-12-28 – 2026-12-29, часовой пояс UTC+07.
- Chromium: Google Chrome 159.0.8154.113 (headless, Puppeteer), macOS 27.2; 1440×900 и узкие ширины.
- Firefox 162.0.1 (headless, Puppeteer): тот же сценарный скрипт (кроме эмуляции reduced motion).
- WebKit: Mobile Safari, iOS Simulator, iPhone 17, iOS 27.3 (только полноэкранный просмотр Gallery, свайп и щипок).
- Тема светлая, локаль en. Данные: фото `picsum.photos` и намеренно отсутствующий `/demo-broken-image.jpg`; бэкенда и авторизации нет.
- Не проверено: настольный Safari, реальные устройства, программы чтения с экрана, forced colors, измерение контраста.
- Кейсов: 28; ✅ 27, ⚠️ 1, ❌ 0, ⏭️ 0.

## 2. Результаты

### VIS — Визуальные

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Открытый просмотрщик | ✅ | Окно на весь экран, 3 / 6, 6 миниатюр. В Firefox справа видна обычная полоса прокрутки страницы | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png) ![TC-VIS-001](./screenshots/TC-VIS-001-firefox-1440x900.png) |
| `TC-VIS-002` | Открытие на выбранной (Chromium) | ✅ | Прокрутка одним шагом 0 → 7200 px | — |
| `TC-VIS-003` | Минимальный режим | ✅ | Только закрытие, без счётчика и миниатюр | ![TC-VIS-003](./screenshots/TC-VIS-003-chromium-minimal.png) ![TC-VIS-003](./screenshots/TC-VIS-003-firefox-minimal.png) |
| `TC-VIS-004` | RTL и стрелки | ✅ | ArrowLeft: 3 / 6 → 4 / 6. Переключение темы в этот прогон не входило | ![TC-VIS-004](./screenshots/TC-VIS-004-chromium-rtl.png) ![TC-VIS-004](./screenshots/TC-VIS-004-firefox-rtl.png) |
| `TC-VIS-005` | Выравнивание подписи | ✅ | left, center, right работают | ![TC-VIS-005](./screenshots/TC-VIS-005-chromium-center.png) ![TC-VIS-005](./screenshots/TC-VIS-005-chromium-left.png) ![TC-VIS-005](./screenshots/TC-VIS-005-chromium-right.png) ![TC-VIS-005](./screenshots/TC-VIS-005-firefox-center.png) ![TC-VIS-005](./screenshots/TC-VIS-005-firefox-left.png) ![TC-VIS-005](./screenshots/TC-VIS-005-firefox-right.png) |
| `TC-VIS-006` | Длинная подпись, 30 картинок | ✅ | Подпись показана целиком и прокручивается сама, миниатюры на месте (1440 и 320 px) | ![TC-VIS-006](./screenshots/TC-VIS-006-chromium-1440x900.png) ![TC-VIS-006](./screenshots/TC-VIS-006-chromium-320x568.png) ![TC-VIS-006](./screenshots/TC-VIS-006-firefox-1440x900.png) ![TC-VIS-006](./screenshots/TC-VIS-006-firefox-320x568.png) |
| `TC-VIS-007` | Битая картинка | ✅ | Переход 1 / 2 → 2 / 2, окно не ломается | ![TC-VIS-007](./screenshots/TC-VIS-007-chromium-broken.png) ![TC-VIS-007](./screenshots/TC-VIS-007-firefox-broken.png) |

### INT — Поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Клавиатура | ✅ | 3, 4, 3, End 6, Home 1, ArrowRight 2 | — |
| `TC-INT-002` | Выбор миниатюрой | ✅ | 5 / 6 | — |
| `TC-INT-003` | Увеличение и drag | ✅ | Предел 4×, `0` → 1×, колесо увеличивает, двойной клик 2×, drag смещает, переход сбрасывает | ![TC-INT-003](./screenshots/TC-INT-003-chromium-zoomed.png) ![TC-INT-003](./screenshots/TC-INT-003-firefox-zoomed.png) |
| `TC-INT-004` | Закрытие | ✅ | Escape и кнопка; фокус вернулся на превью | — |
| `TC-INT-005` | Зацикливание | ✅ | 6 → 1 → 6 | — |
| `TC-INT-006` | Методы и события | ✅ | `next`, `previous`, `setSelected`, `zoomIn` 3×, `zoomOut` 2×, `resetZoom`, `toClose` | ![TC-INT-006](./screenshots/TC-INT-006-chromium-methods.png) ![TC-INT-006](./screenshots/TC-INT-006-firefox-methods.png) |
| `TC-INT-007` | Изменение списка | ✅ | 5 / 7 … 3 / 3, миниатюры совпадают | — |
| `TC-INT-008` | Ввод в поле внутри подписи | ✅ | В поле `a-0+Xb`, слайд и масштаб не изменились | — |
| `TC-INT-010` | Свайп в iOS Safari | ✅ | 3 → 4 → 5; счётчик обновляется после остановки прокрутки. Из трёх свайпов один (сразу после нажатия кнопки) не перелистнул | ![TC-INT-010](./screenshots/TC-INT-010-ios-safari-swipe.png) |
| `TC-INT-011` | Щипок в iOS Safari | ✅ | Увеличение до предела, слайд не меняется | ![TC-INT-011](./screenshots/TC-INT-011-ios-safari-pinch.png) |

### BND — Границы

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Одна картинка | ✅ | 1 / 1 без миниатюр | — |
| `TC-BND-002` | Портретная при 2× | ✅ | x = 0 | — |
| `TC-BND-003` | Пустой список | ✅ | Счётчика нет (раньше «1 / 0»), Escape закрывает | ![TC-BND-003](./screenshots/TC-BND-003-chromium-empty.png) ![TC-BND-003](./screenshots/TC-BND-003-firefox-empty.png) |
| `TC-BND-004` | Свои тексты | ✅ | «1 of 6», «Farther / Fit / Closer», «Photo 1», имя диалога «Holiday photos» | ![TC-BND-004](./screenshots/TC-BND-004-chromium-texts.png) ![TC-BND-004](./screenshots/TC-BND-004-firefox-texts.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | 375 px, касания (Chromium) | ✅ | Свайп 1 → 2, щипок 3.56×, перемещение 0 → 100 px | — |
| `TC-RSP-002` | Свайп с кнопки-стрелки | ✅ | Свайп со стрелки перелистывает: 3 → 4 → 3 (Chromium), 3 → 4 (iOS Safari); тап работает как раньше | — |
| `TC-RSP-003` | Полный экран в iOS Safari | ⚠️ | Под панелью Safari и у строки состояния видна страница | — |
| `TC-RSP-004` | Ширины 1920 – 320 | ✅ | Окно на всю ширину без полосы прокрутки, кнопки внутри | ![TC-RSP-004](./screenshots/TC-RSP-004-chromium-1024x768.png) ![TC-RSP-004](./screenshots/TC-RSP-004-chromium-1920x1080.png) ![TC-RSP-004](./screenshots/TC-RSP-004-chromium-320x568.png) ![TC-RSP-004](./screenshots/TC-RSP-004-chromium-375x812.png) ![TC-RSP-004](./screenshots/TC-RSP-004-chromium-768x1024.png) ![TC-RSP-004](./screenshots/TC-RSP-004-firefox-1024x768.png) ![TC-RSP-004](./screenshots/TC-RSP-004-firefox-1920x1080.png) ![TC-RSP-004](./screenshots/TC-RSP-004-firefox-320x568.png) ![TC-RSP-004](./screenshots/TC-RSP-004-firefox-375x812.png) ![TC-RSP-004](./screenshots/TC-RSP-004-firefox-768x1024.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Фокус после открытия | ✅ | Фокус внутри; 14 нажатий Tab не вышли из окна | — |
| `TC-A11Y-002` | Reduced motion (Chromium) | ✅ | Переход отключён | — |

### LOG — Ошибки выполнения

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Ошибки в консоли | ✅ | Только ожидаемый 404 и предупреждения Vue из компонентов `Chart`, не относящихся к галерее | — |

## 3. Инженерный аудит

- Увеличение: 1 → 1.5 за ~250 мс, монотонно (кадры на 10, 62, 112, 160, 211, 262 мс: 1, 1.067, 1.307, 1.438, 1.488, 1.5).
- Во время прогона в репозитории менялись файлы `Chart*`, демо-сервер перезагружался. Один тайм-аут загрузки при этом пропал при повторе (25/25).

## 4. Журнал дефектов

### Открытые замечания

- `TC-RSP-003` (низкая): в iOS Safari страница видна под панелью браузера и у строки состояния. `viewport-fit=cover` не помогает (проверено 2026-12-29). Это поведение общего `Window fullscreen`, вне галереи.

### Найдено и исправлено 2026-12-29

| Кейс | Дефект | Исправление |
| --- | --- | --- |
| `TC-VIS-006` | Длинная подпись обрезалась в две строки | `Gallery/style.scss` |
| `TC-RSP-002` | Свайп со стрелки не перелистывал | `GallerySwipe.ts` |
| — | Значки панели бледные на светлых фото | Тень в `d1` `Gallery/styleToken.scss`, без подложки |
| — | `imageZoomAttrs.maxZoom` и кнопки панели имели разные пределы | `GalleryZoom.ts` |

После исправлений: Chrome 46/46, Firefox 45/45 сценариев, тесты конструкторов 153/153.

### Найдено и исправлено 2026-12-28

| Кейс | Дефект | Исправление |
| --- | --- | --- |
| `TC-BND-003` | Пустой список показывал «1 / 0» | `Gallery.ts`, `getCounter` |
| `TC-INT-008` | Клавиши из поля в слоте `caption` перехватывались | `GalleryControl.ts` |

### Найдено и исправлено 2026-12-27

| Кейс | Дефект | Причина | Исправление |
| --- | --- | --- | --- |
| `TC-VIS-002` | Открывалась не та картинка, лента пустая | Прокрутка скрытой или масштабированной дорожки не действует | `Carousel/CarouselTrack.ts`: учёт масштаба и повторное выравнивание при появлении |
| `TC-VIS-002` | Лента пролистывалась на глазах при открытии | `behavior: 'auto'` подчиняется CSS `scroll-behavior: smooth` | Начальное позиционирование через `instant` |
| `TC-A11Y-001` | Стрелки клавиатуры не работали после открытия | `Window` переносит фокус, пока его тело ещё прозрачно | `Gallery/GalleryOpen.ts`: `focusAfterOpen` |
| `TC-VIS-001` | Подпись обрезалась по высоте | Подпись сжималась во flex | `Gallery/style.scss`: `flex: 0 0 auto` |
| `TC-VIS-004` | Счётчик «6 / 3» в RTL | Двунаправленный текст | `Gallery/style.scss`: `direction: ltr; unicode-bidi: isolate` |

## Регрессия 2026-12-29 (свежая сборка)

- Chrome headless, общий скрипт для трёх компонентов: 72 из 72 проверок.
- Firefox headless: падения `TC-VIS-001` и `TC-RSP-004` вызваны полосой прокрутки 15 px; тач-жесты и reduced motion не запускались (нужен CDP).
- iOS Simulator (iPhone 17, iOS 27.3): открытие, свайп, щипок работают.
- `TC-INT-012`, `TC-INT-013` — ✅. `TC-A11Y-003` — ❌ до исправления, ✅ после.
- ⚠️ Firefox: после удаления картинок при открытом окне лента на пару секунд прокручивается к соседнему слайду и возвращается. Если в этот момент снова изменить список, выбор может остаться на соседнем. Источник — общий `Carousel`, не менялся.
- ⚠️ iOS Safari: на увеличенной светлой картинке значки верхних кнопок почти не видны (стиль `d1`: без подложки, только тень).
- ⚠️ `TC-RSP-003` без изменений.
- Новые скриншоты в отчёт не добавлялись.
