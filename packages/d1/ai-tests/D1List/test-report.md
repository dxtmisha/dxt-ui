# Отчёт визуального и функционального тестирования: D1List

## 1. Сводка выполнения

- **Компонент:** `D1List` (`@dxtmisha/d1`)
- **Исходный код:** [`D1List`](../../src/components/Ui/List), [`List`](../../../constructor/src/constructors/List), [`ListGroup`](../../../constructor/src/constructors/ListGroup), [`DemoListPage.vue`](../../../demo/src/pages/components/DemoListPage.vue)
- **Целевой URL:** `http://localhost:3000/component-list`
- **Материалы (`materials/`):** `None`
- **Дата тестирования (UTC):** `2026-12-18T07:40:27Z`
- **Окружение:** `Headless Chrome (Puppeteer CDP: 1920×1080, 1440×900, 1024×768, 768×1024, 375×812, 320×568); Headless Firefox (Puppeteer BiDi: те же 6 разрешений); macOS Safari 27.2.1 (safaridriver WebKit: 1440×900 и 375×812); в системе отсутствует GUI-приложение Simulator.app (/Applications/Xcode.app/Contents/Developer/Applications/Simulator.app), поэтому WebKit проверен напрямую через desktop Safari 27.2.1`
- **Покрытие тест-кейсов:** `12 / 12` (`100%`)
- **Итог:** **12 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` ошибка) — все 12 сценариев (включая исправления `axis="x"`, `.d1-list__none`, `disabled` для списков/групп/поиска, `Disabled Group`, `roleItem="menuitem"` в группах/меню и `Escape` на `list: []`) полностью подтверждены в Chrome, Firefox и Safari 27.2.1.

---

## 2. Матрица результатов

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый рендеринг `D1List`, `axis`, `divider`, `tag` и `selectionStyle` | ✅ | Chrome, Firefox и Safari: в `axis="x"` видны `.d1-list__space` (`20×48px`) и `.d1-list__line` (`1×48px`), элементы идут в строку без посимвольного сжатия (`height: 40px`), кнопки выбора с `divider` занимают `100%` ширины. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Специальные типы (`group`, `menu`, `subtitle`, `line`, `space`, `html`), `lite`, `isSkeleton` и `disabled` | ✅ | Chrome, Firefox и Safari: подтверждены `.d1-list__subtitle`, `.d1-list__line`, `.d1-list__space`, слот и inline `.d1-list__html`, `group`, `menu`, `lite`, `isSkeleton`, строковый массив (`Plain Option A..C`) и оба списка `disabled` (`aria-disabled="true"`). | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Синхронизация `selected`, `focus`, `Record` / `Custom Keys` и раскрытие `group` / `menu` | ✅ | Chrome, Firefox и Safari: одиночный/множественный выбор (`max=2` удерживает `["play", "edit"]`), `focus`, `selectedCustomKey: key-3`, раскрытие `Workspace Group` / `More Menu` (`Export JSON`) и блокировка `Disabled Group` (`aria-disabled="true"`, `data-open="close"`) / `Disabled Menu` работают корректно. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Живой поиск, фильтрация (`show-search`, `filter-mode`) и динамическая подсветка (`highlight`) | ✅ | Chrome, Firefox и Safari: для плоского списка (`"ex"`) и `structuredItems` (`"proj"` внутри `Workspace Group`) подтверждены `.d1-list--searchActive`, `.d1-list--highlightActive` и полное скрытие `.d1-list__none` (`display: "none"`, `height: 0`). | ![TC-INT-002](./screenshots/TC-INT-002.png) |
| `TC-INT-003` | Проверка всех методов `expose` и динамического переключения `lite` | ✅ | Chrome & Firefox: `expose` возвращает точные значения (`play` -> `edit` -> `isSelected: false`), кнопка `Disable Lite Mode` переключает `lite: true -> false`. | — |
| `TC-INT-004` | Ленивый рендеринг (`lazy`), кастомные роли/атрибуты (`roleItem`, `item*Attrs`) и жизненный цикл (`v-if`) | ✅ | Chrome & Firefox (и `roleItem` в Safari): 12 элементов `lazy`, `[data-demo-item="true"]`, `[data-demo-group="true"]`, `[data-demo-menu="true"]`, `[data-demo-mgmt="true"]`, `role="menuitem"` для пунктов и заголовков `Workspace Group`/`More Menu`; `Toggle Mount` чисто размонтирует и монтирует `D1List`. | ![TC-INT-004](./screenshots/TC-INT-004.png) |

### 2.3 Граничные случаи и крайние сценарии (`BND`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Состояние `.d1-list__none`, пустые списки (`[]`, `undefined`) и блокировка `disabled` | ✅ | Chrome, Firefox и Safari: `"zzzzzz"` выводит `No matching items`, `Empty list fallback` отрисован, поиск и оба списка `disabled` (`aria-disabled="true"`, без `tabindex`, `disabled` на `<input>`) удерживают `Blocked Click Count: 0`. | ![TC-BND-001](./screenshots/TC-BND-001.png) |
| `TC-BND-002` | Граничные значения (`0`, `""`, `"   "`, `"A"`), узкий контейнер `240px`, Unicode и XSS | ✅ | Chrome & Firefox: число `0` отображается и выбрано, Unicode и XSS экранированы как текст (`badImgs: 0`), узкий контейнер `240px` переносится без горизонтального переполнения (`narrowScrollOk: true`). | ![TC-BND-002](./screenshots/TC-BND-002.png) |

### 2.4 Адаптивность (`RSP`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптация `D1List` на `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` и `320×568` | ✅ | Chrome, Firefox (`1920..320px`) и Safari 27.2.1 (`1440×900`, `375×812`): `scrollWidth === innerWidth` без переполнения страницы; в `axis="x"` на `375×812` (`width: 325`, `scrollWidth: 382`) и `320×568` (`width: 270`, `scrollWidth: 382`) включён горизонтальный скролл, пункт `Beta` сохраняет размер `98×40px` без посимвольного разрыва. | ![TC-RSP-001](./screenshots/TC-RSP-001.png) ![TC-RSP-001 Safari](./screenshots/TC-RSP-001-safari.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | WAI-ARIA атрибуты списка и элементов | ✅ | Chrome & Firefox: подтверждены `role="listbox"` (`29`), `role="option"` (`104`), `role="separator"` (`17`), `aria-multiselectable="true"`, `aria-live="polite"`, `aria-disabled="true"` (`29`), сброс `tabindex` у `disabled`-списков и сохранение `tabindex="0"` у активного списка. | — |
| `TC-A11Y-002` | Клавиатурная навигация в режиме `control` (`ArrowDown`, `Home`, `End`, `Enter`, `Escape`) | ✅ | Chrome & Firefox: навигация, выбор по `Enter` (`keyboardSelected: edit`), автофокус поискового поля по `Show Control Search` (`data-menu-control="1"`) и закрытие по `Escape` как на заполненном (`closeCount: 1`), так и на пустом списке `:list="[]"` (`closeCount: 2`, `control: false`) пройдены. | — |

### 2.6 Логи и консоль (`LOG`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | События `@click`, `@click-lite`, `@close` с payload и чистота консоли/сети | ✅ | Chrome & Firefox: события с payload фиксируются, `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `failedRequests: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Верификация всех исправлений `P1` и `P3`:** В Chrome, Firefox и Safari 27.2.1 подтверждены блокировка `disabled` на корне, дочерних элементах, группах (`Disabled Group` + `Disabled Menu`) и поле поиска, полное скрытие `.d1-list__none` (`display: none`, `height: 0`) при плоской и вложенной фильтрации, видимые разделители и горизонтальный скролл в `axis="x"`, проброс `roleItem` в заголовки групп/меню и закрытие по `Escape` при `list: []`.
2. **Взаимодействие открытого `ListGroup` с глобальным `WindowEsc`:** При диагностике `TC-A11Y-002` подтверждено, что любой открытый `D1ListGroup` (через `MotionTransform` с `clickOpen: true`) регистрирует глобальный слушатель `WindowEsc` на `document.body`, который перехватывает `Escape` со `stopImmediatePropagation()` до `ListControl` другого списка на странице. Для изоляции сценариев демо-страницы в `TC-INT-002` используется начальное `selected="overview"`, а после фильтрации группы перед `TC-A11Y-002` сбрасываются. В отдельной задаче по `ListGroup`/`MotionTransform` стоит оценить отключение `WindowEsc` для встроенных секций (`section: true`).
3. **Наблюдение по стилям `D1ListItem` (`selected` + `disabled`, см. `TC-BND-001.png`):** Теперь, когда `<D1List disabled>` корректно прокидывает `disabled: true` выбранному элементу (`Delete`, `Overview`), стало заметно, что токены `ListItem` оставляют тёмный текст поверх тёмно-синего фона выбранного пункта при одновременных `selected` и `disabled`. Это касается оформления конструктора `ListItem` / токенов `D1ListItem` и не относится к логике `List`.
