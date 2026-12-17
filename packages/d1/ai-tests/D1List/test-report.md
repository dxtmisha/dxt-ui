# Отчёт визуального и функционального тестирования: D1List

## 1. Сводка выполнения

- **Компонент:** `D1List` (`@dxtmisha/d1`)
- **Исходный код:** [`D1List`](../../src/components/Ui/List), [`List`](../../../constructor/src/constructors/List), [`DemoListPage.vue`](../../../demo/src/pages/components/DemoListPage.vue)
- **Целевой URL:** `http://localhost:3000/component-list`
- **Материалы (`materials/`):** `None`
- **Дата тестирования (UTC):** `2026-12-17T17:55:45Z`
- **Окружение:** `Headless Chrome 159 (CDP, 1920x1080, 1440x900, 1024x768, 768x1024, 375x812, 320x568), Headless Firefox (Puppeteer); safaridriver (таймаут создания сессии Safari) и Apple Xcode Simulator (CoreSimulatorService Connection refused в песочнице) недоступны`
- **Покрытие тест-кейсов:** `12 / 12` (`100%`)
- **Итог:** **12 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` ошибка) — все 12 сценариев (включая `axis="y"/"x"`, `divider`, `selectionStyle`, `group`/`menu`/`html`, `filterMode` + `.d1-listItem__highlight`, `expose`, `lazy`, `control`, WAI-ARIA, 6 разрешений и чистоту консоли/Vue) полностью пройдены в Chrome и Firefox.

---

## 2. Матрица результатов

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый рендеринг `D1List`, `axis`, `divider`, `tag` и `selectionStyle` | ✅ | Chrome & Firefox: `.d1-list--axis--y`, `.d1-list--axis--x` (`horizontalRow: true`), `.d1-list--divider`, все теги (`div`, `button`, `a`, `span`) и стили выбора отображаются корректно. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Специальные типы (`group`, `menu`, `subtitle`, `line`, `space`, `html`), `lite`, `isSkeleton` и `disabled` | ✅ | Chrome & Firefox: подтверждены `.d1-list__subtitle`, `.d1-list__line`, `.d1-list__space`, `.d1-list__html`, `lite`, `isSkeleton` и блокировка `disabled`. | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Синхронизация `selected`, `focus`, `Record` / `Custom Keys` и раскрытие `group` / `menu` | ✅ | Chrome & Firefox: выбор, фокус, `max=2`, кастомные ключи (`selectedCustomKey: key-3`) и раскрытие `Workspace Group` / `More Menu` работают синхронно. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Живой поиск, фильтрация (`show-search`, `filter-mode`) и динамическая подсветка (`highlight`) | ✅ | Chrome & Firefox: `Highlight 'exam'` выделяет `.d1-listItem__highlight`, ввод `'ex'` в поиск активирует `.d1-list--searchActive` и `.d1-list--highlightActive`. | ![TC-INT-002](./screenshots/TC-INT-002.png) |
| `TC-INT-003` | Проверка всех методов `expose` и динамического переключения `lite` | ✅ | Chrome & Firefox: `expose` возвращает `{"isSelected":true,"selectedList":["edit"],"selectedNames":["Edit"],"selectedValues":["edit"]}`; переключатель `lite` обновляет список. | — |
| `TC-INT-004` | Ленивый рендеринг (`lazy`), кастомные роли/атрибуты (`roleItem`, `item*Attrs`) и жизненный цикл (`v-if`) | ✅ | Chrome & Firefox: `role="menu"`, `role="menuitem"`, `[data-demo-item="true"]` применены; `Toggle Mount` чисто размонтирует и восстанавливает `D1List`. | ![TC-INT-004](./screenshots/TC-INT-004.png) |

### 2.3 Граничные случаи и крайние сценарии (`BND`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Состояние `.d1-list__none`, пустые списки (`[]`, `undefined`) и блокировка `disabled` | ✅ | Chrome & Firefox: при поиске `"zzzzzz"` выводится `No matching items`, `Empty list fallback` рендерится, `Blocked Click Count: 0`. | ![TC-BND-001](./screenshots/TC-BND-001.png) |
| `TC-BND-002` | Граничные значения (`0`, `""`, `"   "`, `"A"`), узкий контейнер `240px`, Unicode и XSS | ✅ | Chrome & Firefox: числовой `0` выбран (`[data-value="0"]`), XSS экранирован (`badImgs: 0`), узкий контейнер `240px` переносится без переполнения (`narrowScrollOk: true`). | ![TC-BND-002](./screenshots/TC-BND-002.png) |

### 2.4 Адаптивность (`RSP`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптация `D1List` на `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` и `320×568` | ✅ | Chrome & Firefox: `scrollWidth === innerWidth` на всех 6 разрешениях (`1920`, `1440`, `1024`, `768`, `375`, `320`) без горизонтального переполнения страницы. | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | WAI-ARIA атрибуты списка и элементов | ✅ | Chrome & Firefox: подтверждены `role="listbox"`, `role="option"`, `role="separator"`, `aria-live="polite"`, `aria-multiselectable="true"`. | — |
| `TC-A11Y-002` | Клавиатурная навигация в режиме `control` (`ArrowDown`, `Home`, `End`, `Enter`, `Escape`) | ✅ | Chrome & Firefox: навигация, выбор по `Enter` и сброс по `Escape` (`control: false`, `closeCount: 1`) отработали синхронно. | — |

### 2.6 Логи и консоль (`LOG`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | События `@click`, `@click-lite`, `@close` с payload и чистота консоли/сети | ✅ | Chrome & Firefox: события фиксируются, `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Повторная кроссбраузерная проверка и Storybook:** Подтверждена стабильность `D1List` в Headless Chrome и Headless Firefox на всех 6 разрешениях (`1920..320px`) и пройдено `9/9` Storybook-тестов (`D1List.stories.ts`) после устранения двух ESLint-предупреждений `storybook/await-interactions` в `wikiDescriptionsList.ts`.
2. **Укрепление жизненного цикла (`List.ts`, `ListControl.ts`):** В `List.ts` (`onMounted`) обеспечена идемпотентная очистка watchers при повторном монтировании, а в `ListControl.ts` добавлена обработка `.catch(() => {})` для `nextTick().then(...)`.
3. **Наблюдение по мобильной оси `axis="x"` (`TC-RSP-001.png`):** На узких экранах (`375×812`) пункты горизонтального списка `Axis Layout (y & x)` сжимаются внутри ограниченной ширины; при необходимости запрета переноса слов в горизонтальном меню стоит дополнительно рассмотреть настройку токенов `ListItem` в отдельной задаче.
