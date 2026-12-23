# Отчёт о визуальном и функциональном тестировании: `CarouselPaginationItem`

## 1. Сводка

| Параметр | Значение |
| --- | --- |
| Компонент | `CarouselPaginationItem` (`packages/constructor/src/constructors/CarouselPaginationItem`, `packages/d1/src/components/Ui/CarouselPaginationItem`) |
| Стенд | `http://localhost:3000/component-carousel-pagination-item` (`@dxtmisha/demo`) |
| Дата прогона | 23.12.2026 |
| Ревизия | текущее дерево после `5d7e44f35` |
| Браузер и окружение | Встроенный браузер (macOS, `1440×900`, `375×812`, `320×568`, светлая/тёмная тема, LTR/RTL) |
| Данные бэкенда | Не используются |
| Итог | **14 ✅ / 2 ⚠️ / 0 ❌ / 1 ⏭️** (всего 17 кейсов) |
| Связанное код-ревью | [code_review_CarouselPaginationItem_entity.md](./code_review_CarouselPaginationItem_entity.md) — **A (98/100)** |
| Качество кода | `vitest`: 5/5 файлов (23/23 PASS), `eslint`: 0 ошибок, `vue-tsc`: 0 ошибок |

**Не проверялось в этом прогоне:** `iOS Simulator` (`CoreSimulatorService` недоступен: `Connection refused`), `Firefox`, `WebKit desktop`, скринридер, визуальная эмуляция `forced-colors` в DevTools (для `forced-colors` и `prefers-reduced-motion` подтверждены CSS-правила в активном `<style>`).

## 2. Матрица проверок

### VIS — Визуальный рендер и темы

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-VIS-001` | Варианты и ориентация | ✅ | `dot`: 8×8 px; `bullet` выбранный: 24×8 px (вертикальный: 8×24 px); `line`: 24×4 px (вертикальная: 4×24 px) |
| `TC-VIS-002` | Состояния (светлая тема) | ⚠️ | `default` — `rgba(2, 6, 23, 0.52)`, `selected` — `0.92`, `disabled` — `0.12`, `selected+disabled` — `0.36`. **Замечания:** `readonly` визуально не отличается по прозрачности от обычного/выбранного (убран только `cursor: pointer`, выставлены `aria-disabled="true"` и `tabindex="-1"`); `palette="white"` на светлом фоне сливается с поверхностью карточки |
| `TC-VIS-003` | Тёмная тема | ✅ | `.d1-dark` инвертирует поверхность (`slate-800`), индикаторы (`slate-50`) и фокус (`blue-200`), все состояния и палитры читаемы |
| `TC-VIS-004` | iOS Safari / Simulator | ⏭️ | `/Applications/Xcode.app` установлен, но `CoreSimulatorService` недоступен в песочнице (`Connection refused`) |

### INT — Интерактивность и состояния

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-INT-001` | Клик и события | ✅ | Клик по `Slide 2` обновляет `aria-selected="true"`, `tabindex="0"`, payload `clickLite`: `{"type":"click","value":2,"detail":{"slide":2,"group":"interactive"}}`. Проверены слот `#default`, `expose` и `mount`/`unmount` |
| `TC-INT-002` | Клавиатурная навигация | ✅ | Работают `Tab`, `ArrowRight`, `ArrowLeft`, `Home`, `End`, `Enter`, `Space` |
| `TC-INT-003` | Блокировка `disabled` / `readonly` | ✅ | На обоих `aria-disabled="true"` и `tabindex="-1"`; на `disabled` установлен нативный `disabled`. Клик, `Enter` и `Space` не меняют выбор (`Blocked Click Count: 0`) |
| `TC-INT-004` | Реактивность | ✅ | Переключение `type` (`bullet`/`dot`/`line`), `vertical`, `scale` (`none` → `scale(0)` и `tabindex="-1"`, `xs` → 3.84×3.84, `sm` → 6.08×6.08, `md` → 8×8), `selected`, `readonly`, `disabled` корректно обновляет DOM и классы |

### BND — Граничные значения

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-BND-001` | Крайние и небезопасные значения | ✅ | `0` и `"0"` → `aria-label="Slide 0"`, `-1` → `Slide -1`, пустые/`null`/`undefined` — без `aria-label`, Unicode (`"Trang 1 — Tiếng Việt 🚀"`) корректен, HTML (`<img src=x onerror=alert(1)>`) экранирован как текст |
| `TC-BND-002` | `to` / `href` | ⚠️ | У всех 81 `.d1-carouselPaginationItem` атрибуты `href` и `to` на `<button>` отсутствуют (`null`). Клик по `demo-cpi-bnd-empty` выполняет клиентский переход `vue-router` на `/slide` (маршрута нет в демо, открывается пустой `main` без readout); клики по `null`/`undefined` переход не вызывают |

### RSP — Адаптивность и RTL

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-RSP-001` | `375×812` и `320×568` | ✅ | Горизонтального переполнения нет (`scrollWidth <= innerWidth`). Мелкое замечание демо-страницы: на `320 px` заголовок `<h1>` `CarouselPaginationItem` переносится по буквам (`overflow-wrap: anywhere`) |
| `TC-RSP-002` | RTL (`dir="rtl"`) | ✅ | Переключено через `Direction: LTR → RTL` (`<html dir="rtl">`) и восстановлено обратно. На `1440×900` переполнение `0 px` (`scrolledHorizontally: false`), все секции и `Interactive Tablist` отзеркалены справа налево (`Slide 1..5`: `x = 1335, 1311, 1287, 1263, 1239`) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-A11Y-001` | Фокус-кольцо и контраст | ✅ | `:focus-visible` — `solid 2px`, `outline-offset: 2px`, `rgba(30, 64, 175, 0.72)` (светлая) / `rgba(191, 219, 254, 0.72)` (тёмная); контрастные opacity: `0.52` (невыбранный) vs `0.92` (выбранный) |
| `TC-A11Y-002` | Зона нажатия ≥ 24×24 px | ✅ | `::after` расширяет зону `8×8` до `24×24 px`; обратный масштаб для `xs`/`sm` (`2.08333` / `1.31579`). Реальные клики попадают на `±11 px` по X и Y и не попадают на `+13 px` по X |
| `TC-A11Y-003` | `forced-colors` (CSS) | ✅ | В активном `<style>` присутствуют все правила `@media (forced-colors:active)` (`buttontext`, `:disabled` → `graytext`, `[aria-selected=true]` → `highlight`, `[aria-selected=true]:disabled` → `graytext` + контур `var(--d1-sys-spacing-outline)`, `:focus-visible` → `highlight`) |
| `TC-A11Y-006` | `prefers-reduced-motion` (CSS) | ✅ | В активном `<style>` присутствует правило `@media (prefers-reduced-motion:reduce){.d1-carouselPaginationItem.d1-carouselPaginationItem{transition:none}}` |

### LOG — Консоль и сеть

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-LOG-001` | Ошибки консоли и запросы | ✅ | `0` ошибок `console.error`/исключений, `50/50` запросов успешно (`0` HTTP ≥ 400). HUD браузерного сабагента не выводит `console.warn` |

## 3. Инженерный и UX-аудит

- **Конструктор (`@dxtmisha/constructor`)**: поведение, ARIA-модель (`role="tab"`, `aria-selected`, `aria-disabled`, `aria-label`, roving `tabindex`), зона нажатия (`::after` с компенсацией масштаба для `xs`/`sm`), `forced-colors` и `prefers-reduced-motion` соответствуют контракту. Критических дефектов нет.
- **Слой оформления (`@dxtmisha/d1`)**: состояния `default`, `selected`, `disabled` и `selected+disabled` различимы в светлой и тёмной темах; фокус-кольцо заметно.
- **Ограничения стенда (`@dxtmisha/demo`)**: ссылка `/slide` не зарегистрирована в роутере демо; на `320 px` переносится по буквам заголовок `<h1>`.

## 4. Открытые замечания (без блокеров)

| ID | Уровень | Суть | Где |
| --- | :---: | --- | --- |
| `TC-VIS-002` | P3 | `--readonly` не имеет отдельного токена прозрачности (визуально совпадает с обычным/выбранным, отличается курсором и ARIA) | `packages/d1/src/components/Ui/CarouselPaginationItem/styleToken.scss` |
| `TC-VIS-002` | P3 | `palette="white"` на светлой поверхности карточки теряет визуальный контраст | `packages/d1/src/components/Ui/CarouselPaginationItem` / демо |
| `TC-BND-002` | P3 | Демо-ссылка `to="/slide"` ведёт на несуществующий маршрут в `@dxtmisha/demo` | `packages/demo/src/pages/components/DemoCarouselPaginationItemPage.vue` |
