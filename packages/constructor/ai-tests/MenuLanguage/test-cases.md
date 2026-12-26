# Спецификация визуального и функционального тестирования: `MenuLanguage` (`D1MenuLanguage`)

- **Компонент:** `D1MenuLanguage` (`packages/d1/src/components/Ui/MenuLanguage/D1MenuLanguage.vue`) ← `MenuLanguage` (`packages/constructor/src/constructors/MenuLanguage/`) ← `MenuCountry` (`packages/constructor/src/constructors/MenuCountry/`) ← `Menu`
- **Демо-стенд:** `http://127.0.0.1:4175/component-menu-language` (`packages/demo/src/pages/components/DemoMenuLanguagePage.vue`)
- **Браузерная матрица:** Google Chrome (Blink, полный набор + `axe-core` + CDP IME + rAF motion + `forced-colors` + 6 viewport), Mozilla Firefox (Gecko), WebKit (Playwright)

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Рендеринг в светлой теме (`1440×900`)
- Приоритет: P1
- Окружения: Chrome, Firefox, WebKit
- Ожидаемый результат: Все 14 групп стенда отрендерены чисто, без горизонтального переполнения, наложений и обрезаний.

### [TC-VIS-002] Рендеринг в тёмной теме (`.d1-dark`, `1440×900`)
- Приоритет: P1
- Окружения: Chrome, Firefox, WebKit
- Ожидаемый результат: Переключение темы через контрол `Theme: Light` применяет `.d1-dark`; фон, тексты, рамки и флаги читаемы во всех 3 движках.

### [TC-VIS-003] RTL-направление (`dir="rtl"`, `1440×900`) и bidi-изоляция телефонных кодов
- Приоритет: P1
- Окружения: Chrome, Firefox, WebKit
- Ожидаемый результат: Интерфейс зеркалирован (`dir="rtl"`), подписи телефонных кодов (`+1`, `+33`, `+7`, `+84`) отображаются в порядке LTR (`direction: ltr; unicode-bidi: isolate;`).

### [TC-VIS-004] Открытое базовое попап-меню (список по умолчанию)
- Приоритет: P1
- Окружения: Chrome
- Ожидаемый результат: Меню открывается, содержит полный список языков (`79`), поле поиска, флаги, локализованные и нативные названия, выделение активного элемента.

### [TC-VIS-005] Встроенный, статический режимы и `show-phone-code`
- Приоритет: P1
- Окружения: Chrome
- Ожидаемый результат: Режимы `embedded`, `staticMode` и `show-phone-code` отображают флаги, названия и коды (`+1`, `+33`, `+7`, `+84`) без искажений.

### [TC-VIS-006] Слоты (`#control`, `#title`, `#contextTop`, `#contextBottom`, `#footer`)
- Приоритет: P1
- Окружения: Chrome
- Ожидаемый результат: Все 5 слотов с scoped-привязками корректно отображаются в открытом окне меню.

### [TC-VIS-007] Визуальные состояния (`disabled`, `loading`, `multiple checkbox`)
- Приоритет: P1
- Окружения: Chrome
- Ожидаемый результат: Кнопка `disabled` визуально заблокирована, `multiple` показывает чекбоксы для выбранных элементов (`en`, `vi`).

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Базовый выбор языка в попап-меню
- Приоритет: P1
- Окружения: Chrome, Firefox, WebKit
- Ожидаемый результат: Клик открывает меню (`79` языков), выбор элемента обновляет `selected` и подпись триггера и закрывает окно.

### [TC-INT-002] Динамическая смена списка (`list`: `8` → `4` → `[]`)
- Приоритет: P1
- Окружения: Chrome, Firefox, WebKit
- Ожидаемый результат: Список переключается между `8`, `4` и полным списком (`79` при `list: []`).

### [TC-INT-003] Реактивная локализация (`language`: `en` → `ru` → `vi` → `fr`)
- Приоритет: P1
- Окружения: Chrome, Firefox, WebKit
- Ожидаемый результат: Название выбранного языка (`vi`) пересчитывается при смене `language`.

### [TC-INT-004] Режимы выбора (`is-selected-by-value`, `v-model:model-selected`, `Multiple max: 3`)
- Приоритет: P1
- Окружения: Chrome
- Ожидаемый результат: В `Multiple` (`:is-selected-by-value="false"`, `menuAttrs.autoClose: false`, `@click-lite`) клик по `ru` оставляет меню открытым, обновляет `selectedMultiple` до `['en','vi','ru']` и выставляет `aria-disabled="true"` на оставшихся пунктах (`ja`, `fr`); повторный клик по `ru` снимает выбор и разблокирует `ja`.

### [TC-INT-005] Программная мутация `v-model:selected`
- Приоритет: P1
- Окружения: Chrome
- Ожидаемый результат: Кнопки `Set vi`, `Set ja`, `Clear Selection` синхронно обновляют `selectedMutation` и подпись триггера.

### [TC-INT-006] Поиск, фильтрация (`min=2`), подсветка и CDP IME
- Приоритет: P1
- Окружения: Chrome, Firefox, WebKit (+ CDP IME в Chrome)
- Ожидаемый результат: Ввод `"vi"` фильтрует до `Vietnamese` с `.d1-listItem__highlight`; очистка и ввод `"ja"` находит `Japanese` и выбирает `ja`; CDP IME (`にほん` → `日本語`) фильтрует корректно.

### [TC-INT-007] Пользовательские ключи, `No Search`, `Forced Lite`, `disable-focus-return`
- Приоритет: P2
- Окружения: Chrome
- Ожидаемый результат: `keyLabel: 'nationalLanguage', keyValue: 'standard'` формирует `en-US`/`fr-FR`/`ru-RU`/`vi-VN`; `showSearch: false` скрывает `<input>`; `listAttrs.lite: true` отображает список; `disable-focus-return` не возвращает фокус на триггер при закрытии.

### [TC-INT-008] Защищённые состояния (`disabled`, `ajax` загрузка)
- Приоритет: P1
- Окружения: Chrome, Firefox, WebKit
- Ожидаемый результат: `disabled` блокирует открытие и не меняет `selectedDisabled`; `ajax` загружает 4 элемента и инкрементирует `ajaxRequestCount`.

### [TC-INT-009] Управление через scoped-привязки слотов (`previous`, `next`, `classesWindow.close`)
- Приоритет: P2
- Окружения: Chrome
- Ожидаемый результат: `Prev`/`Next` меняют `selectedSlots` (`ja` → `fr` → `ja`), кнопка `Done` в `#footer` закрывает окно.

### [TC-INT-010] Expose API, события и покадровая анимация rAF
- Приоритет: P1
- Окружения: Chrome, Firefox, WebKit (+ rAF в Chrome)
- Ожидаемый результат: `toOpen()`, `toClose()`, `toggle()`, `next()`, `previous()`, `Check Expose` работают и генерируют `window`/`updateValue`; `.d1-window__body` плавно анимируется (`opacity`/`scale`) и корректно прерывается при быстром `toggle()`.

---

## BND — Граничные значения, устойчивость и безопасность

### [TC-BND-001] Пустые, пробельные, `undefined`, неизвестные коды и `list: []`
- Приоритет: P1
- Окружения: Chrome, Firefox, WebKit
- Ожидаемый результат: Триггеры с `''`, `'   '`, `undefined`, `['zz','xx','en','vi']` не падают; `list: []` возвращает полный список (`79`).

### [TC-BND-002] Экранирование XSS и Unicode/emoji
- Приоритет: P1
- Окружения: Chrome
- Ожидаемый результат: `<img src=x onerror=alert(1)>` отображается как буквальный текст (`xssAlert: false`, `brokenImgs: 0`), `Tiếng Việt / Кириллица / 🚀🔥✨` рендерится корректно.

### [TC-BND-003] Жизненный цикл (`inDom` и `v-if` unmount/remount)
- Приоритет: P2
- Окружения: Chrome
- Ожидаемый результат: Размонтирование и повторное монтирование проходят без ошибок и осиротевших DOM-элементов.

### [TC-BND-004] Узкий контейнер (`240px`) и длинная неразрывная строка
- Приоритет: P2
- Окружения: Chrome
- Ожидаемый результат: `scrollWidth <= clientWidth` без горизонтального переполнения.

### [TC-BND-005] Отсутствие утечки служебных полей `GeoFlagNational` в DOM-атрибуты
- Приоритет: P2
- Окружения: Chrome
- Ожидаемый результат: Элементы `.d1-listItem` во встроенном и попап-меню не содержат HTML-атрибутов `language`, `languagecode`, `country`, `countrycode`, `standard`, `phonecode`, `nationallanguage`, `nationalcountry`.

---

## RSP — Адаптивность

### [TC-RSP-001] Адаптивная матрица (`1920×1080` .. `320×568`, WCAG 1.4.10)
- Приоритет: P1
- Окружения: Chrome (все 6 viewport), Firefox и WebKit (`1440×900`, `375×812`, `320×568`)
- Ожидаемый результат: `documentElement.scrollWidth <= window.innerWidth` на всех разрешениях, включая `320×568`.

---

## A11Y — Доступность

### [TC-A11Y-001] `axe-core` в светлой теме (закрытое и открытое меню)
- Приоритет: P1
- Окружения: Chrome
- Ожидаемый результат: `0` нарушений WCAG 2.2 AA / best-practice внутри `D1MenuLanguage` и демо-обёртки.

### [TC-A11Y-002] `axe-core` в тёмной теме (закрытое и открытое меню)
- Приоритет: P1
- Окружения: Chrome
- Ожидаемый результат: `0` нарушений WCAG 2.2 AA / best-practice внутри `D1MenuLanguage`.

### [TC-A11Y-003] Клавиатурная навигация и `:focus-visible`
- Приоритет: P1
- Окружения: Chrome
- Ожидаемый результат: `Tab` показывает видимый `:focus-visible` контур (`>= 3:1`), `Enter` открывает меню, `ArrowDown` переводит фокус внутрь, `Escape` закрывает и возвращает фокус на кнопку-триггер.

### [TC-A11Y-004] `forced-colors`, `prefers-reduced-motion`, WCAG 1.4.12 и размер целей `>= 24×24px`
- Приоритет: P2
- Окружения: Chrome
- Ожидаемый результат: В `forced-colors: active` границы и выбранные элементы различимы; интервалы текста WCAG 1.4.12 не вызывают переполнения; все интерактивные кнопки `>= 24×24px`.

### [TC-A11Y-005] Контрастность WCAG 1.4.3 в светлой и тёмной темах
- Приоритет: P1
- Окружения: Chrome
- Ожидаемый результат: Все текстовые элементы (`label`, `description`, `caption`, selected) имеют контраст `>= 4.5:1`.

---

## LOG — Рантайм, события и сеть

### [TC-LOG-001] Консоль, `pageerror` и сетевые запросы
- Приоритет: P1
- Окружения: Chrome, Firefox, WebKit
- Ожидаемый результат: `0` ошибок консоли, `0` `pageerror`, `0` упавших сетевых запросов (`status >= 400`).
