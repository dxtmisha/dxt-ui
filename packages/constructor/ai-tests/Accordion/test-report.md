# Отчёт визуального и функционального тестирования: Accordion (`D1Accordion`)

## 1. Краткое резюме

- **Цель тестирования:** `packages/constructor/src/constructors/Accordion` (после добавления пропа `group`, выделения `AccordionGroup.ts` и `:autoClose="false"` на стенде `Programmatic Control`)
- **Демо-страница:** `http://localhost:3001/component-accordion` (`packages/demo/src/pages/components/DemoAccordionPage.vue`)
- **Ревизия:** локальные правки поверх `4a07558b2` + пересборка `@dxtmisha/constructor` и `@dxtmisha/d1`
- **Дата и время полного регрессионного прогона:** `2026-12-20T21:20–21:22+07:00`
- **Окружение:** встроенный Chromium-webview (macOS), viewport `1440×900`, `375×812` (ранее также `768×1024`, `320×568`), светлая тема, `dir="ltr"`.
- **Ограничения окружения:**
  1. Проверка выполнена в Vite SPA (`http://localhost:3001/component-accordion`); SSR покрыт `Accordion.ssr.test.ts` (`7/7` passed).
  2. Firefox, WebKit и нативный Safari в данной сессии не запускались.
- **Сводка прогона (20 кейсов):**
  - ✅ Пройдено: **20** (`TC-VIS-001`–`006`, `TC-INT-001`–`005`, `TC-BND-001`, `TC-RSP-001`–`003`, `TC-A11Y-001`–`003`, `TC-LOG-001`–`002`)
  - ⚠️ Частично / предупреждение: **0**
  - ❌ Провалено: **0**

---

## 2. Базовая матрица

### VIS — Визуальный рендеринг и соответствие дизайн-системе

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовый рендеринг и числовые форматы | ✅ | `Default Accordion`, `Label Only`, `2048`/`99999` отрендерены ровно без обрезки. | ![TC-VIS-001](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-002` | Разделители `divider` между соседними аккордеонами | ✅ | Чёткие разделительные линии между соседними `divider: true` (`d1-accordion--divider`, `data-divider="divider"`); на `Without Divider` линии нет (`data-divider: null`). | ![TC-VIS-002](./screenshots/TC-INT-005-groups-chromium-1440x900.png) |
| `TC-VIS-003` | Статические и динамические состояния | ✅ | Все статические состояния и 4 переключателя (`Disabled`, `Loading`, `Skeleton`, `Divider`) работают чисто. | ![TC-VIS-003](./screenshots/TC-VIS-003-states-icons-chromium-1440x900.png) |
| `TC-VIS-004` | Иконки и `iconArrowDown` | ✅ | Красное сердце `favorite`, синяя стрелка `expand_circle_down`, `null` скрывает обе иконки. | ![TC-VIS-004](./screenshots/TC-VIS-003-states-icons-chromium-1440x900.png) |
| `TC-VIS-005` | Пользовательские слоты и scoped `default` | ✅ | `Custom Label Slot`, `caption`, `description`, `New` badge и scoped-метаданные корректны. | — |
| `TC-VIS-006` | Палитры заголовка через `cellAttrs` | ✅ | Все 6 заголовков (`Blue`, `Slate`, `Indigo`, `Green`, `Amber`, `Red`) отрендерены в своих цветах. | ![TC-VIS-006](./screenshots/TC-VIS-006-palettes-chromium-1440x900.png) |

### INT — Функциональное поведение и интерактивные состояния

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | `v-model:open` и `v-model:model-open` | ✅ | Оба режима двусторонне синхронны (кнопка ↔ заголовок ↔ `aria-expanded` ↔ `Value`). | — |
| `TC-INT-002` | Программное управление (`expose`) | ✅ | С `:autoClose="false"` все методы (`toOpen`, повторный `setOpen(true)` — идемпотентно, `toClose`, `toggle`×2, `setOpen(true)`, `setOpen(false)`) работают идеально. | — |
| `TC-INT-003` | `clickOpen: false`, `autoClose: false`, `v-if` lifecycle | ✅ | `clickOpen: false` открывается только кнопкой; `autoClose: false` не закрывается внешним кликом; `Unmount`/`Mount` чистые. | — |
| `TC-INT-004` | Эмиссия событий (`Interactive Event Tracker`) | ✅ | За клик открытия и за клик закрытия логируются ровно по **4 уникальных события** (`update:modelOpen`, `update:open`, `transformLite`, `transform`), **0 дублей**. | ![TC-INT-004](./screenshots/TC-INT-004-events-history-chromium-1440x900.png) |
| `TC-INT-005` | Разделение авто-закрытия по группам (`group`) | ✅ | `Group A — Item 1` + `Group B — Item 1` открыты одновременно; при открытии `Group A — Item 2` автоматически закрывается `Group A — Item 1` (`aria-expanded="false"`), а `Group B — Item 1` остаётся открытым (`aria-expanded="true"`). | ![TC-INT-005](./screenshots/TC-INT-005-groups-chromium-1440x900.png) |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустые, `0`, отрицательные/дробные, длинный токен, Unicode, XSS, `280px` | ✅ | Все кейсы чистые (`0` внедрённых тегов); стрелка пустого `<D1Accordion />` прижата к правому краю. | ![TC-BND-001](./screenshots/TC-RSP-002-boundary-chromium-375x812.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Десктоп `1440×900` | ✅ | Без горизонтального переполнения. | ![TC-RSP-001](./screenshots/TC-INT-005-groups-chromium-1440x900.png) |
| `TC-RSP-002` | Планшет `768×1024` и мобильный `375×812` | ✅ | На `375×812` без переполнения (`bodyWidth=360`, `mainWidth=336`, `longDesc=272×100`, `narrow=254`). | ![TC-RSP-002](./screenshots/TC-RSP-002-boundary-chromium-375x812.png) |
| `TC-RSP-003` | Узкий мобильный `320×568` | ✅ | Без переполнения (`mainWidth=281`, `longDesc=217`, `narrow=254`). | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-chromium-320x568.png) |

### A11Y — Доступность (WCAG 2.2 AA & WAI-ARIA)

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-A11Y-001` | Семантика триггера, уникальность `id`, вложенные `role="button"` | ✅ | `id="ui-10007-control"` (`count === 1`), единственный `role="button"` и `tabindex="0"` на `.d1-motionTransform__head`; внутренний элемент без дублей. `Enter` и `Space` переключают `aria-expanded`. |
| `TC-A11Y-002` | `disabled` и `clickOpen: false` | ✅ | `role=null` и `tabindex=null` на обоих элементах. |
| `TC-A11Y-003` | `aria-labelledby`, `aria-describedby` и пустой `<D1Accordion />` | ✅ | Пустой аккордеон без висящих ссылок; кастомные ID привязаны (`count: 1`). |

### LOG — Консоль, сеть и SSR

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, предупреждения Vue и сеть | ✅ | `0` ошибок консоли, `0` предупреждений Vue, `50` сетевых запросов (`>= 400`: `0`). |
| `TC-LOG-002` | SSR-изоморфизм | ✅ | `Accordion.ssr.test.ts` — `7/7` passed. |

---

## 3. Журнал регрессии

- **`TC-INT-002` (закрыт):** после добавления `:autoClose="false"` в `DemoAccordionPage.vue` для стенда `Programmatic Control` повторный клик `setOpen(true)` на открытом аккордеоне стал идемпотентным — статус изменён с `⚠️` на `✅`.
- **`TC-INT-005` (новый):** полностью подтверждён в живом браузере после пересборки `constructor` + `d1` и выделения `AccordionGroup.ts`.
