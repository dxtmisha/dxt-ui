# Отчёт визуального и функционального тестирования: D1TableFlex

## 1. Сводка выполнения

- **Компонент:** `D1TableFlex` (`@dxtmisha/d1`)
- **Исходный код:** [`D1TableFlex`](../../src/components/Ui/TableFlex), [`TableFlex`](../../../constructor/src/constructors/TableFlex), [`DemoTableFlexPage.vue`](../../../demo/src/pages/components/DemoTableFlexPage.vue)
- **Целевой URL:** `http://localhost:3000/component-table-flex`
- **Материалы (`materials/`):** `Отсутствуют`
- **Дата тестирования (UTC):** `2026-12-17T18:05:01Z`
- **Окружение:** `Headless Chrome 159 (CDP, 1920x1080, 1440x900, 1024x768, 768x1024, 375x812, 320x568), Headless Firefox (Puppeteer); safaridriver (таймаут создания сессии Safari) и Apple Xcode Simulator (CoreSimulatorService Connection refused в песочнице) недоступны`
- **Покрытие тест-кейсов:** `12 / 12` (`100%`)
- **Итог:** **12 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` ошибка) — все 12 визуальных, интерактивных (3-состоятельная сортировка, поиск `Search: Developer`, пагинация, `lazy` + `defaultHeight`, `stickyTop`/`stickyLeft`/`headerTop`, `selected`, `v-if` mount/unmount), граничных (`320px`, XSS, Unicode, `0`), адаптивных (6 разрешений), ARIA и runtime-кейсов `D1TableFlex` успешно пройдены в Chrome и Firefox без ошибок и предупреждений (`consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`).

---

## 2. Матрица результатов

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый рендер `role="table"` на `<div>` без нативных тегов `<table>` и кастомный слот ячейки `#age` | ✅ | Chrome & Firefox: отрендерено групп: `11`, экземпляров `.d1-tableFlex`: `14`, нативных `<table>`/`<tr>`/`<th>`/`<td>`: `0`, нулевых размеров: `0`, подтверждён `D1Chip` в `#age`. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Подпись `caption`, `captionBottom`, `captionDecorative`, слот `#caption` и модификатор `bleed` | ✅ | Chrome & Firefox: подтверждены переключения `captionBottom` (`true`), `bleed` (`true`) и кастомный слот `#caption`. | — |
| `TC-VIS-003` | Многострочная шапка (`colspan`, `*none`), футер (`foot`, `#foot-*`, `#foot-default`), слоты и `isSkeleton` | ✅ | Chrome & Firefox: подтверждены `data-colspan` (`hasColspan: true`), футер (`hasFoot: true`), кастомный `#header-*` (`hasCustomHeaderSlot: true`) и классы скелетона (`hasSkeletonClasses: true`). | — |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | 3-состоятельная сортировка (`sort`, `sortDir`, `aria-sort` и событие `@sort`) | ✅ | Chrome & Firefox: стартовый `aria-sort="ascending"` -> клик даёт `"descending"` + текст направления `desc` -> сброс очищает все активные `aria-sort` (`0`). | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Фильтрация (`search`, `searchColumns`) и пагинация (`page`, `rows`) | ✅ | Chrome & Firefox: `Search: Developer` находит `2` записи (`Mobile Developer`, `Fullstack Developer`); `Rows: 4` -> `Page 2` отображает `4` строки. | — |
| `TC-INT-003` | Ленивый рендеринг (`lazy`, `defaultHeight`: `64` / `48` / `4rem`) и динамический размер данных (`16` / `48`) | ✅ | Chrome & Firefox: переменная `--d1-tableFlexRecord-sys-minHeight` переключается с `64px` на `4rem` синхронно. | — |
| `TC-INT-004` | Закрепление (`headerTop`, `stickyLeft`, `stickyTop`, `stickyScrollBottom`), выделение `selected` и `Toggle Mount` | ✅ | Chrome & Firefox: `Toggle headerTop` переключает `.d1-tableFlex--headerTop` (`false`), `.d1-tableFlex--stickyTop` активен (`true`), `Select Rows 1 & 4` выделяет `2` строки `[role="row"][aria-selected="true"]`, `Toggle Mount` чисто размонтирует и восстанавливает компонент. | — |

### 2.3 Граничные значения и безопасность (`BND`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Граничные значения (`0`, пустой список `list="[]"`), Unicode и защита от XSS | ✅ | Chrome & Firefox: инъекций `img[onerror]`: `0`, таблица `Empty Records Table` отображается корректно (`hasEmptyCaption: true`). | — |
| `TC-BND-002` | Узкий контейнер `.demo-table-flex-page__narrow` (`max-width: 320px`) и длинные неразрывные строки | ✅ | Chrome & Firefox: ширина узкого контейнера `320px`, неразрывные строки переносятся без горизонтального переполнения (`narrowScrollOk: true`). | — |

### 2.4 Адаптивность (`RSP`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Проверка адаптивности на 6 разрешениях (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`) | ✅ | Chrome & Firefox: `scrollWidth === innerWidth` на всех 6 разрешениях (`1920/1920`, `1440/1440`, `1024/1024`, `768/768`, `375/375`, `320/320`). | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Полная ARIA-иерархия `role="table"` -> `role="rowgroup"` -> `role="row"` -> `role="columnheader"`/`role="cell"` | ✅ | Chrome & Firefox: подтверждены `roleTable: true`, `hasRowgroup: true`, `hasRow: true`, `hasColHeader: true`, `hasCell: true` и отсутствие `scope` в футере (`noScopeOnFoot: true`). | — |

### 2.6 Логи и консоль (`LOG`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Отсутствие ошибок консоли, Vue-предупреждений и сетевых сбоев | ✅ | Chrome & Firefox: `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Улучшение демо-данных (`DemoTableFlexPage.vue`):** Ранее `paginatedList = generateRecords(12)` содержал только первые 12 записей без ролей `*Developer`, из-за чего кнопка `Search: Developer` возвращала 0 строк. Увеличение выборки до `generateRecords(28)` и добавление корневого класса `demo-table-flex-page` обеспечили реальную фильтрацию `2` записей и чистую структуру страницы.
2. **Устранение ESLint-ошибок в Storybook-историях (`wikiDescriptionsTableFlex.ts`):** Добавлены недостающие `await` на 20 вызовах `expect(...)` и `waitFor` (`storybook/await-interactions`), после чего `D1TableFlex.stories.ts` прошёл `test-storybook` (`8/8`).
3. **Наблюдение по мобильной разметке (`TC-RSP-001.png`):** На `375×812` в `Basic Usage` с 9 колонками без `scrollX` / фиксированных минимальных ширин `TableFlex` сжимает колонки и переносит слова внутри ячеек без горизонтального скролла страницы (`scrollWidth === 375`). Для многоколоночных таблиц на узких экранах при необходимости предотвращения переноса стоит задавать ширины колонок или режим горизонтальной прокрутки.
