# Спецификация тестирования: `TabItem` (`D1TabItem`)

- **Компонент:** `D1TabItem` (`@dxtmisha/d1`) ← конструктор `TabItem` (`@dxtmisha/constructor/TabItem`)
- **Демо-страница:** `/packages/demo/src/pages/components/DemoTabItemPage.vue`
- **URL:** `http://127.0.0.1:4175/component-tab-item`
- **Браузерная матрица:** Google Chrome (`159.0.8154.113`, полный прогон + `axe-core` + контраст + motion + `forced-colors` + `1920..320`), Mozilla Firefox (`162.0.1`), WebKit (`27.2`). iOS Simulator (`xcrun simctl`) недоступен.
- **Язык спецификации:** Русский

## 1. VIS — Визуальное отображение и соответствие дизайну

| ID | Сценарий | Приоритет | Ожидаемый результат |
| --- | --- | :---: | --- |
| `TC-VIS-001` | Базовый рендеринг в светлой теме (`1440×900`) | P0 | Все секции, иконки, метки, бейджи и индикатор активной вкладки отображаются без перекрытий, клиппинга и смещений (Chrome, Firefox, WebKit) |
| `TC-VIS-002` | Переключение на тёмную тему (`d1-dark`, `1440×900`) | P0 | Контрастные фоны, текст и индикаторы во всех состояниях (Chrome, Firefox, WebKit) |
| `TC-VIS-003` | Направление RTL (`dir="rtl"`, `1440×900`) | P1 | Порядок вкладок, иконки и бейджи корректно зеркалятся, индикатор расположен под активной вкладкой (Chrome, Firefox, WebKit) |
| `TC-VIS-004` | Состояния `Default`, `Selected`, `Focus`, `Open`, `Readonly`, `Disabled`, `Loading` | P1 | Каждое состояние визуально различимо; в `Loading` отображается круговой спиннер, текст и иконка скрыты |
| `TC-VIS-005` | Комбинированное состояние `Selected + Disabled` с SVG-маской (`check`) | P1 | Иконка и текст одинаково приглушены в disabled-состоянии, индикатор активной вкладки сохранён |
| `TC-VIS-006` | Все 24 цветовые палитры (`red`..`white`) | P2 | Акцентный индикатор каждой палитры отображается корректно в светлой и тёмной темах |
| `TC-VIS-007` | Завершающая иконка (`icon-trailing` на `Settings`, `Trailing icon`, `Both icons`) | P1 | Рендерится `.d1-icon.d1-tabItem__trailing` (`data-event-type="icon-trailing"`, `order: 99999`); HTML-атрибут `icon-trailing` не утекает в DOM |
| `TC-VIS-008` | Форматы иконок и бейджей (string, number, dot, object, cleared, hidden, custom ARIA, `icon-only`, `iconAttrs`) | P1 | Бейджи и иконки отображаются согласно контракту; при `badge-dot` нет текста; при очищенном/скрытом бейдже бейдж не виден |
| `TC-VIS-009` | Полиморфные ссылки (`<a>` с `href`, `to`, `role="link"`) | P2 | Ссылки выглядят как элементы вкладок без браузерного подчёркивания `text-decoration: underline` |
| `TC-VIS-010` | Адаптивные/контейнерные режимы (`auto`, `iconAlways`, `iconSm..2xl`, `fullSm..2xl`) и `D1Skeleton` | P2 | `iconAlways` скрывает текст во всех ширинах; `D1Skeleton` накладывает шиммер и снимает его при переключении |

## 2. INT — Функциональное поведение и интерактивные состояния

| ID | Сценарий | Приоритет | Ожидаемый результат |
| --- | --- | :---: | --- |
| `TC-INT-001` | Цикл выбора вкладок (`Overview → Analytics → Settings → Overview`) | P0 | `Selected Tab` и `aria-selected` синхронно обновляются во всех 3 браузерах |
| `TC-INT-002` | Блокировка кликов в `Readonly`, `Disabled`, `Loading`, заблокированных ссылках и `Disabled router link` | P0 | Счётчик `Blocked Clicks` остаётся `0` во всех 3 браузерах |
| `TC-INT-003` | Нажатие `Enter` на `Disabled anchor` | P0 | Навигация по `#blocked-anchor` не происходит, URL остаётся прежним (`EventClickInclude` + отсутствие `href`) |
| `TC-INT-004` | События `click` и `clickLite` при клике мышью, `Enter` и `Space` | P0 | Оба счётчика достигают `3`, payload содержит `{ value: 'tracked-tab', detail: { section: 'events', index: 1 } }` |
| `TC-INT-005` | Программный `expose` (`getValue`, `getDetail`, `elementHtml`) | P1 | Кнопка `Read Expose` выводит `{"value":"tracked-tab","detail":{"section":"events","index":1},"hasElement":true}` |
| `TC-INT-006` | Контролируемые переходы состояний (`Toggle Selected/Disabled/Readonly/Open/Focus/Reset`) | P1 | Классы и `aria-*` обновляются, клики блокируются в `disabled`/`readonly`, `Reset` возвращает исходное состояние |
| `TC-INT-007` | Переключение `Toggle Loading` и `Toggle Skeleton` | P1 | При снятии `loading` убираются `d1-tabItem--loading` и `aria-disabled`; при снятии `skeleton` убирается `.d1-skeleton--active` |
| `TC-INT-008` | Анимация индикатора при переключении вкладки (`requestAnimationFrame`) | P2 | `::before` плавно меняет состояние/позицию без скачков и зависших стилей |

## 3. BND — Граничные значения, устойчивость и безопасность

| ID | Сценарий | Приоритет | Ожидаемый результат |
| --- | --- | :---: | --- |
| `TC-BND-001` | Пустая метка `""`, пробельная `"   "`, одиночный символ `"A"` | P1 | Рендерится без ошибок; пустые/пробельные вкладки имеют корректный `aria-label` |
| `TC-BND-002` | Числовой `0` (`label=0`, `badge=0`, `value='zero-label'`) и `2026` + бейдж `0` | P1 | Ноль не теряется как falsy-значение; `aria-labelledby` связывает `"2026"` и `"0"` |
| `TC-BND-003` | Приоритет `index` над `value` (`data-value="idx-priority"`) и `tabindex=""` | P1 | `data-value` равен `idx-priority`; пустой `tabindex` приводится к `-1` |
| `TC-BND-004` | Длинные многословные и неразрывные строки в узком контейнере (`240px`) | P1 | Контейнер прокручивается локально, горизонтального скролла всей страницы нет |
| `TC-BND-005` | Мультиязычный Unicode и emoji (`Привет · Học tiếng Việt · 🚀`) | P2 | Текст отображается без искажений |
| `TC-BND-006` | Экранирование XSS-строки `<img src=x onerror=alert(1)>` и жизненный цикл `v-if` | P0 | Строка выводится как буквальный текст (`<img>` не создаётся); счётчик в контейнере переходит `9 → 0 → 9` |

## 4. RSP — Адаптивность и reflow

| ID | Сценарий | Приоритет | Ожидаемый результат |
| --- | --- | :---: | --- |
| `TC-RSP-001` | Десктоп и планшет (`1920×1080`, `1440×900`, `1024×768`, `768×1024`) | P1 | `scrollWidth <= innerWidth + 1`, горизонтальный скролл отсутствует |
| `TC-RSP-002` | Мобильная ширина `375×812` (Chrome, Firefox, WebKit) | P1 | Корректный перенос flex-рядов, отсутствие горизонтального скролла |
| `TC-RSP-003` | WCAG 1.4.10 Reflow `320×568` (Chrome) | P0 | `scrollWidth === 320`, `overflow: false`, элементы остаются доступными |

## 5. A11Y — Доступность и WAI-ARIA (WCAG 2.2 AA)

| ID | Сценарий | Приоритет | Ожидаемый результат |
| --- | --- | :---: | --- |
| `TC-A11Y-001` | Автосканирование `axe-core` — светлая тема (`D1TabItem`) | P0 | `0` нарушений внутри `D1TabItem` |
| `TC-A11Y-002` | Автосканирование `axe-core` — тёмная тема (`D1TabItem`) | P0 | `0` нарушений внутри `D1TabItem` |
| `TC-A11Y-003` | Нарушения оболочки демо-страницы (`heading-order`, `document-title`) | P3 | Отмечены отдельно как замечания обёртки демо (`D1Group h4` внутри `D1Page h1`) |
| `TC-A11Y-004` | Ограничение `aria-selected` ролями WAI-ARIA 1.2 | P0 | `tab`/`option` содержат `aria-selected`; `menuitem`/`button`/`link` не содержат |
| `TC-A11Y-005` | Выравнивание `aria-labelledby` с видимыми бейджами | P1 | Видимые бейджи и `badgeAttrs.ariaLabel` включены; `badge-dot`, очищенные и скрытые — исключены |
| `TC-A11Y-006` | Удаление `href` у заблокированных ссылок и доступное имя icon-only вкладки | P0 | `disabled`/`readonly`/`loading` ссылки не имеют `href`; icon-only вкладка использует `aria-label` |
| `TC-A11Y-007` | Контраст WCAG 1.4.3 (Light & Dark) | P0 | Все активные видимые подписи ≥ `4.5:1` (скрытый под спиннером текст `Loading` имеет `opacity: 0`) |
| `TC-A11Y-008` | Клавиатура `Tab`/`Shift+Tab`, roving `tabindex="0"`, `:focus-visible` и WCAG 2.5.8 target size | P0 | Видимый контур фокуса; все `98` элементов ≥ `24×24px` |
| `TC-A11Y-009` | `prefers-reduced-motion: reduce`, `forced-colors: active`, WCAG 1.4.12 text spacing | P1 | `transition-property: none`; в forced-colors различимы selected/focus/disabled; при text spacing `docOverflow: false`, `clipped: []` |

## 6. LOG — Ошибки консоли, исключения и сеть

| ID | Сценарий | Приоритет | Ожидаемый результат |
| --- | --- | :---: | --- |
| `TC-LOG-001` | Здоровье рантайма — Google Chrome | P0 | `0` console errors, `0` warnings, `0` pageerrors, `0` failed requests |
| `TC-LOG-002` | Здоровье рантайма — Mozilla Firefox | P0 | `0` console errors, `0` pageerrors, `0` failed requests (замечание Quirks Mode из-за `packages/demo/index.html` фиксируется как `⚠️`) |
| `TC-LOG-003` | Здоровье рантайма — WebKit | P0 | `0` console errors, `0` warnings, `0` pageerrors, `0` failed requests |
| `TC-LOG-004` | Нативный iOS Simulator (`xcrun simctl`) | P2 | Выполнить при наличии Xcode Simulator; при отсутствии отметить `⏭️` |
