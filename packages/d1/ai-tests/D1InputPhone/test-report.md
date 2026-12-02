# Отчёт о визуальном и функциональном тестировании: D1InputPhone

## 1. Сводка тестирования

- **Компонент:** `D1InputPhone` (`@dxtmisha/d1`)
- **Исходный код:** [`InputPhone`](packages/d1/src/components/Ui/InputPhone) ([`constructor`](packages/constructor/src/constructors/InputPhone), [`demo`](packages/demo/src/pages/components/DemoInputPhonePage.vue))
- **Демо / целевой URL:** `http://localhost:3000/component-input-phone`
- **Материалы:** `None`
- **Дата тестирования (UTC):** `2026-12-02T14:19:37Z`
- **Окружение:** `Headless Chrome (CDP, Desktop 1440x900, Tablet 768x1024, Mobile 375x812 / 320x568)`
- **Покрытие тест-кейсов:** 24 / 24 (`100%`)
- **Итог:** **24 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` провалено) — все 24 тест-кейса пройдены успешно при `0` ошибках консоли, `0` `[Vue warn]` и `0` сетевых/страничных ошибках. Ранее выявленная в `TC-INT-009` регрессия валидации для альтернативных подкодов (`DO +1-829`) устранена и повторно проверена в браузере.

---

## 2. Базовая матрица

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый рендеринг, варианты оформления (`classic`, `filled`, `outlined`, `tonal`, `boxed`, `basic`, `isValue`) | ✅ | Все `9` вариантов оформления, `isValue`, `width: 280px` и `block` отрисованы с корневыми классами `.d1-inputPhone`, `.d1-inputPhoneDialCode__button` (`96/96` иконок флагов сразу при первом рендере) и `.d1-mask` без клиппинга и нулевых размеров (`zeroSize: 0`). | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Размеры (`sm`, `md`, `lg`, `display`), выравнивание (`align`) и настройка `DialCode` (`labelType`) | ✅ | Высоты полей соответствуют токенам (`32px`, `48px`, `64px`, `72px`); триггеры `DialCode` корректно отображают флаг, код `+84` (`expand_more`) и название `United States` (`keyboard_arrow_down`). | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |
| `TC-VIS-003` | Иконки, индикаторы загрузки (`loading`) и состояние скелетона (`is-skeleton`) | ✅ | Отрисованы иконка `call`, кнопки очистки `cancel` (`auto`/`always`/`none`), спиннеры загрузки (`progressCount: 2`), состояния `focus`, `selected` и скелетоны (`skeletonCount: 2`). | ![TC-VIS-003](./screenshots/TC-VIS-003.png) |
| `TC-VIS-004` | Палитры (`fieldAttrs.palette`) и HTML-сообщения (`hasHtmlCode`) | ✅ | Все `12` палитр (`red`, `orange`, `amber`, `green`, `emerald`, `teal`, `blue`, `indigo`, `purple`, `rose`, `slate`, `neutral`) через `fieldAttrs` окрашивают рамку/метку поля (`+1-202-555-0147`); HTML-подсказка рендерится с тегом `<strong>`. | ![TC-VIS-004](./screenshots/TC-VIS-004.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Двусторонний `v-model` и динамическое определение страны по цифрам номера | ✅ | Ввод немецкого номера обновляет маску и `DemoValue` (`+49-4430-123-45678`) и автоматически переключает флаг страны в `DialCode` на `DE`. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Выбор страны из меню `DialCode`, `countryBlock` и `maskAttrs` | ✅ | Выбор `Germany` (`+49`) из меню `DialCode` на `US Default` обновляет флаг и значение на `+49-`; при `countryBlock: true` (`Locked to Germany (DE)`) селектор `DialCode` скрыт (`blockedHasDial: false`). | ![TC-INT-002](./screenshots/TC-INT-002.png) |
| `TC-INT-003` | Слоты (`prefix`, `suffix`, `leading`, `trailing`, `label`) и кнопка очистки (`cancel`) | ✅ | Все слоты (`Tel:`, `EXT`, `[OK]`, кастомный `#leading` `+1`, `#label` `Custom`) отображаются на своих позициях; клик по `cancel` сбрасывает `+1-202-555-0147` -> `+1-`. | ![TC-INT-003](./screenshots/TC-INT-003.png) |
| `TC-INT-004` | Динамическое изменение маски в зависимости от длины номера | ✅ | Пресеты перестраивают маску по длине (`+49-301-234` ↔ `+49-301-234-5678` ↔ `+49-3012-345-6789`, `CN` `+86-138-0013-8000`) без потери цифр и переполнения. | ![TC-INT-004](./screenshots/TC-INT-004.png) |
| `TC-INT-005` | Разрешение всех конфликтующих и общих кодов стран (`GeoPhone`) | ✅ | Корректно определяются `US (+1-202)`, `CA (+1-416)`, `RU (+7-900)`, `KZ (+7-701)`, `GB (+44-20)`, `GG (+44-1481)` с соответствующим переключением флага, названия страны и маски. | ![TC-INT-005](./screenshots/TC-INT-005.png) |
| `TC-INT-006` | Горизонтальный скролл и обрезка `&__character` в узком поле (`MaskScroll`) | ✅ | При длинном номере `+49-3012-345-6789` слой `.d1-mask__character` имеет `overflow: hidden`, `inputScrollLeft: 76`, контейнер сохраняет `scrollWidth: 238 === clientWidth: 238` без наложения на кнопку `cancel`. | ![TC-INT-006](./screenshots/TC-INT-006.png) |
| `TC-INT-007` | Реактивное обновление `countryDefault` (`InputPhoneData` watcher) | ✅ | Смена `countryDefault` (`DE` -> `+49-`, сброс -> `VN` -> `+84-`) обновляет нетронутое поле (`Untouched`), сохраняя `+7-900-123-45-67` в изменённом поле (`Modified`). | ![TC-INT-007](./screenshots/TC-INT-007.png) |
| `TC-INT-008` | Ввод номеров с внутренним префиксом страны (`8` для России, `0` для Вьетнама) | ✅ | Ведущие внутренние префиксы `8` и `0` отбрасываются маской (как в обычном режиме, так и при `countryBlock: true`), формируя `+7-900-123-45-67` и `+84-91-2345-678`. | ![TC-INT-008](./screenshots/TC-INT-008.png) |
| `TC-INT-009` | Открытие группы альтернативных кодов без выбора подкода и выбор подкода (`InputPhoneDialCode` / `MenuCountry`) | ✅ | Открытие группы `Dominican Republic` и закрытие по `Escape` сохраняет `+84` корректно; выбор альтернативного подкода `+1-829` обновляет флаг `DO`, триггер `+1-829` и маску `+1-829-` без ложной ошибки валидации (`hasValidationClass: false`, `validationMessage: ""`, синяя рамка фокуса). | ![TC-INT-009](./screenshots/TC-INT-009.png) |
| `TC-INT-010` | Форматы вывода (`format-output`: `mask`, `e164`, `digits`), мульти-модели и прямой `country-list` | ✅ | Подтверждены `mask` (`+1-202-555-0147`), `e164` (`+12025550147`), `digits` (`84912345678`); в `Multi-Model Sync` после `Set e164 = +84912345678` выведено `mask=+84912345678 \| e164=+84912345678 \| digits=84912345678 \| country=VN`; `Restricted Country List` содержит `3` пункта (`US, VN, RU`). | ![TC-INT-010](./screenshots/TC-INT-010.png) |
| `TC-INT-011` | Динамические переключатели состояний, блокировка `disabled`/`readonly` и жизненный цикл `v-if` | ✅ | Переключатели `Disabled`, `Readonly`, `Loading`, `Skeleton` работают корректно; `Blocked Trigger Count: 0`; `v-if` цикл: `48 -> 9 -> 48` DOM-узлов. | ![TC-INT-011](./screenshots/TC-INT-011.png) |
| `TC-INT-012` | Интеграция с `<form>` (валидация `required`, `submit` и `reset`) | ✅ | На пустом обязательном поле: `Form blocked (required)`; после ввода `2025550147`: `Form submitted (+1-202-555-0147)`; после `Reset Form`: `Form reset`. | ![TC-INT-012](./screenshots/TC-INT-012.png) |

### 2.3 Граничные случаи и крайние сценарии (`BND`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Форматирование `disabled` / `readonly` (полный, частичный, `countryBlock`), валидация, Unicode и XSS | ✅ | `Disabled` / `Readonly` отформатированы (`+7-900-123-45-67`, `+7-900-123`, `+1-202-555-0`); XSS-строка `<img src=x onerror=alert(1)>` экранирована как текст (`badImgs: 0`, `hasEscapedXss: true`). | ![TC-BND-001](./screenshots/TC-BND-001.png) |
| `TC-BND-002` | Валидация `required` при голом телефонном префиксе (`InputPhoneValidation`) | ✅ | Голый префикс `+1-` не проходит `required` (`valid=false`), после ввода `2025550147` валидация проходит (`valid=true`). | ![TC-BND-002](./screenshots/TC-BND-002.png) |
| `TC-BND-003` | Валидация неполного номера телефона (`isFull === false` + `textInvalidPhone`) | ✅ | Голый префикс `+7-` валиден (`valid=true`), частичный ввод `90012` после `blur` выводит `Enter full phone number` (`valid=false`). | ![TC-BND-003](./screenshots/TC-BND-003.png) |
| `TC-BND-004` | Валидация `phoneMatch` (карта стран, глобальный `RegExp` и пользовательская функция) | ✅ | Все 3 режима (`Map`, `Global RegExp`, `Custom Validator Callback`) корректно отклоняют невалидный номер с заданным сообщением и принимают валидный (`valid=true`). | ![TC-BND-004](./screenshots/TC-BND-004.png) |
| `TC-BND-005` | Граничные значения (`""`, `"   "`, `"0"`, длинный текст) и узкий контейнер `240px` | ✅ | Пустые/пробельные/`"0"` значения и Unicode (`Học tiếng Việt / Привет`) рендерятся без сбоев; `.demo-input-phone-page__narrow` сохраняет `scrollWidth: 238 === clientWidth: 238` без выхода неразрывной метки `AAAA...` за границы. | ![TC-BND-005](./screenshots/TC-BND-005.png) |

### 2.4 Адаптивность (`RSP`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптивность на разрешениях `1440×900`, `768×1024`, `375×812` и `320×568` | ✅ | На всех 4 разрешениях горизонтальное переполнение отсутствует (`overflowX: false`): `1440 === 1440`, `768 === 768`, `375 === 375`, `320 === 320`. | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | WAI-ARIA атрибуты, `inputmode="tel"`, связь `label/input` и возврат фокуса | ✅ | Проверены `id="demo-phone-a11y"`, `inputmode="tel"`, `aria-label="Accessible telephone input"`, `tabindex="0"`, `label-id`, `helper-id`; закрытие меню `DialCode` по `Escape` вернуло фокус на `<input>` (`focusReturnedToInput: true`). | — |

### 2.6 Логи и консоль (`LOG`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Все события, методы `expose` (`value`, `setValue`, `clear`, `getDetail`, `checkValidity`) и чистота консоли | ✅ | `Exposed API`: начальное состояние `reactive=1, value=undefined, valid=false, country=US, e164=+1, isFull=false`; после `setValue('4930123456')` -> `valid=true, country=DE, e164=+4930123456, isFull=true`; после `clear()` -> `reactive=undefined, value=undefined`; SSR `HTTP 200` (`hasComponent: true`, `hasDialCode: true`); `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`, `dialogs: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Валидация альтернативных подкодов (`TC-INT-009`):** После добавления `InputPhoneCountry.isPhonePrefix()` и `InputPhoneData.isBarePrefix()` выбор любого альтернативного подкода (`DO +1-829`, `PR +1-939`, `JM +1-658`) корректно распознаётся как пустой префикс без ложной ошибки валидации.
2. **Рендеринг, адаптивность и XSS-безопасность:** Иконки флагов отображаются мгновенно при первом рендере (`96/96`), SSR отдаёт `HTTP 200`, горизонтальный скролл отсутствует вплоть до `320px`, XSS-нагрузка безопасно экранируется (`badImgs: 0`), а консоль полностью чиста (`0` ошибок и `[Vue warn]`).
3. **Поведение обрезки в узком контейнере (`TC-BND-005`):** Контейнер `.demo-input-phone-page__narrow` сохраняет `scrollWidth: 238 === clientWidth: 238`, а маска корректно обрезает и прокручивает длинный номер (`inputScrollLeft: 76`, `.d1-mask__character` с `overflow: hidden`).
