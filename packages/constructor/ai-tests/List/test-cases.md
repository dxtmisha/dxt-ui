# Спецификация тестов: `List` (`D1List`)

- **Компонент:** `D1List` (`packages/d1/src/components/Ui/List/`) / конструктор `List` (`packages/constructor/src/constructors/List/`)
- **Демо-страница:** `http://127.0.0.1:4175/component-list` ([DemoListPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoListPage.vue))
- **Браузерная матрица:** Google Chrome (`159.0.8154.113`), Mozilla Firefox (`162.0.1`), WebKit (`27.2`)

## VIS — Визуальный рендеринг и соответствие дизайну

| ID | Приоритет | Сценарий | Ожидаемый результат |
| --- | --- | --- | --- |
| `TC-VIS-001` | P0 | Светлая тема (1440×900, Chrome/Firefox/WebKit) | Все 30 экземпляров `D1List` отображаются без наложений, обрезаний и смещений; одинаковый рендер во всех 3 движках |
| `TC-VIS-002` | P0 | Тёмная тема `.d1-dark` (1440×900, Chrome/Firefox/WebKit) | Фон и токены текста/выделения переключаются (`rgb(30, 41, 59)`), элементы и иконки читаемы |
| `TC-VIS-003` | P1 | Режим RTL (`dir="rtl"`, 1440×900, Chrome/Firefox/WebKit) | Иконки, чекбоксы, стрелки раскрытия, отступы и горизонтальная ось `axis="x"` зеркально отражаются |
| `TC-VIS-004` | P1 | Базовый выбор (`single` и `multiple`), `focus`, `disabled` | Визуально различимы выбранный, сфокусированный, обычный и отключённый элементы |
| `TC-VIS-005` | P1 | Типы элементов (`subtitle`, `line`, `space`, `group`, `menu`, `html`) | Подзаголовок, разделители, заголовки групп/меню, именованный слот и inline HTML отображаются корректно |
| `TC-VIS-006` | P1 | Стили выбора (`none`, `checkmark`, `checkbox`, `radio`), `divider`, теги (`div`, `button`, `a`, `span`) | Все 4 стиля, разделители и полиморфные теги отображаются ровно |
| `TC-VIS-007` | P1 | Оси компоновки `axis="y"` и `axis="x"` | Вертикальный и горизонтальный списки корректно строят `space` и `line` разделители |
| `TC-VIS-008` | P1 | Поиск, `filterMode` и подсветка `highlight` | Поле поиска отображается сверху (sticky), совпадающая подстрока визуально выделена |
| `TC-VIS-009` | P1 | Режим `lite`, `D1Skeleton`, отключённые списки | В `lite` скрываются иконки; в `D1Skeleton` нет дублирования разметки; в `disabled` визуально приглушены элементы и поиск |
| `TC-VIS-010` | P2 | Граничные значения и узкий контейнер `240px` | `0`, пустые строки, Unicode/emoji, экранированный XSS-текст и длинные строки переносятся без поломки верстки |

## INT — Интерактивное поведение и переходы состояний

| ID | Приоритет | Сценарий | Ожидаемый результат |
| --- | --- | --- | --- |
| `TC-INT-001` | P0 | Одиночный и множественный выбор (`max=2`) | Клик переключает `selected`; при `max=2` непомеченные элементы получают `aria-disabled="true"`; снятие выбора разблокирует `Delete`; клик по `disabled` не меняет состояние |
| `TC-INT-002` | P1 | Record-объект, `keyLabel`/`keyValue`, строковый массив | Выбор по кастомному `keyValue` обновляет `selectedCustomKey` |
| `TC-INT-003` | P1 | Группы (`ListGroup` + rAF) и меню (`ListMenu`) | Клик по группе переключает `data-status="open"` и показывает дочерние элементы; клик по меню открывает выпадающий список |
| `TC-INT-004` | P0 | Реальный ввод в поиск (`exam`, `zzzzzz`, очистка + `proj`) и кнопки `highlight` | Список фильтруется, подсвечивает совпадения, показывает `.d1-list__none` при отсутствии совпадений и восстанавливается после очистки |
| `TC-INT-005` | P1 | Нативная IME-композиция через CDP (`Input.imeSetComposition` / `Input.insertText`) | Композиция не ломает ввод и фильтрацию списка, сессия CDP корректно завершается |
| `TC-INT-006` | P1 | Переключение `lite` и заблокированные клики при `disabled` | `Disable Lite Mode` отображает иконки (`0 → 5`); при `disabled=true` клики не инкрементируют счётчик и поиск имеет `disabled` |
| `TC-INT-007` | P1 | `expose`-методы и события `click` / `clickLite` | `Read Expose State` возвращает актуальные `isSelected`, `selectedList`, `selectedNames`, `selectedValues`; события логируются |
| `TC-INT-008` | P0 | Клавиатурное управление (`Tab`, `ArrowDown`, `Enter`, `Escape` в `control=false` и `control=true`) | Навигация и выбор работают с клавиатуры; `Escape` в режиме `control=true` всегда закрывает активный список с первого нажатия и инкрементирует `closeCount` |
| `TC-INT-009` | P1 | Условное монтирование `v-if` (`Toggle Mount`) | Размонтирование удаляет `.d1-list` из DOM без ошибок; повторное монтирование восстанавливает рабочий экземпляр |

## BND — Граничные случаи, устойчивость и безопасность

| ID | Приоритет | Сценарий | Ожидаемый результат |
| --- | --- | --- | --- |
| `TC-BND-001` | P1 | Пустой массив `[]` с `filterMode` | Показывается `.d1-list__none` с текстом «Empty list fallback» |
| `TC-BND-002` | P1 | `list="undefined"` | Безопасный рендер без ошибок в консоли |
| `TC-BND-003` | P2 | `0`, `''`, `'   '`, `'A'` | Значение `0` отображается как текст `0` и может быть выбрано; пустые/короткие значения не ломают строку |
| `TC-BND-004` | P2 | Unicode, кириллица, диакритика, emoji | `Tiếng Việt / Кириллица / 🚀` отображаются без искажений |
| `TC-BND-005` | P0 | Экранирование XSS-полезных нагрузок и HTML-слоты | В обычных элементах `<img src=x onerror=alert(1)>` и `<svg onload=alert(1)>` выводятся литерально (`0` инжектированных узлов, `0` alert); именованный слот `customSlot` и `rawHtml` рендерятся корректно |
| `TC-BND-006` | P2 | Узкий контейнер `240px` и неразрывная строка `'AAA...'` | Перенос строк внутри `206px`, без горизонтального переполнения |

## RSP — Адаптивность и reflow

| ID | Приоритет | Сценарий | Ожидаемый результат |
| --- | --- | --- | --- |
| `TC-RSP-001` | P2 | Chrome `1920×1080` | `scrollWidth <= innerWidth` |
| `TC-RSP-002` | P1 | Chrome `1440×900` | `scrollWidth <= innerWidth` |
| `TC-RSP-003` | P2 | Chrome `1024×768` | `scrollWidth <= innerWidth` |
| `TC-RSP-004` | P2 | Chrome `768×1024` | `scrollWidth <= innerWidth` |
| `TC-RSP-005` | P1 | Chrome, Firefox, WebKit `375×812` | `scrollWidth <= innerWidth` во всех 3 движках |
| `TC-RSP-006` | P1 | Chrome `320×568` (WCAG 1.4.10 reflow) | `scrollWidth <= innerWidth`, элементы остаются читаемыми и доступными |

## A11Y — Доступность (WCAG 2.2 AA & WAI-ARIA)

| ID | Приоритет | Сценарий | Ожидаемый результат |
| --- | --- | --- | --- |
| `TC-A11Y-001` | P0 | `axe-core` `aria-input-field-name` и fallback `aria-label="Search"` (`textSearch`) внутри `.d1-list` (Light & Dark) | Все `D1List` и поля поиска внутри `.d1-list` имеют доступное имя (`aria-label="Search"` по умолчанию) — `0` нарушений |
| `TC-A11Y-002` | P0 | `axe-core` структурные ARIA-правила внутри `.d1-list` (Light & Dark) | `0` нарушений `aria-valid-attr-value`, `aria-required-children`, `aria-allowed-attr`, `aria-required-parent`, `nested-interactive` |
| `TC-A11Y-003` | P0 | WCAG 1.4.3 контрастность текста (Light & Dark) | Обычный текст (включая `.d1-list__none`, `subtitle`, выбранный `D1ListItem` и подсветку `highlight`) имеет контраст `>= 4.5:1` в обеих темах |
| `TC-A11Y-004` | P2 | `forced-colors: active` (Chrome) | Выбранные, сфокусированные элементы и разделители `.d1-list__line` (`border-block-start: 1px solid CanvasText`) остаются различимыми |
| `TC-A11Y-005` | P1 | `:focus-visible` при навигации `Tab` | Видимый контур фокуса (`>= 3:1`) |
| `TC-A11Y-006` | P1 | WCAG 2.5.8 минимальный размер целей (`>= 24×24px`) | Все интерактивные элементы списка >= `24×24px` |
| `TC-A11Y-007` | P2 | `prefers-reduced-motion: reduce` | Режим корректно распознаётся |
| `TC-A11Y-008` | P2 | WCAG 1.4.12 Text Spacing overrides | При увеличении `line-height`, `letter-spacing` и `word-spacing` нет переполнения и обрезания |
| `TC-A11Y-009` | P3 | Оболочка демо-страницы (`heading-order`, `document-title`, Quirks Mode в Firefox) | Известные замечания демо-обёртки фиксируются как `⚠️` |
| `TC-A11Y-010` | P3 | Мобильная проверка в iOS Simulator (`xcrun simctl`) | Выполнить при наличии симулятора; иначе зафиксировать как `⏭️` |

## LOG — Ошибки времени выполнения, сеть и рендер

| ID | Приоритет | Сценарий | Ожидаемый результат |
| --- | --- | --- | --- |
| `TC-LOG-001` | P0 | Логи и сеть в Google Chrome | `0` console errors, `0` pageerrors, `0` failed network requests |
| `TC-LOG-002` | P0 | Логи и сеть в Mozilla Firefox | `0` console errors, `0` pageerrors, `0` failed network requests |
| `TC-LOG-003` | P0 | Логи и сеть в WebKit | `0` console errors, `0` pageerrors, `0` failed network requests |
