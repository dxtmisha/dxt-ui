# Test Cases: `D1InputPhone` (`InputPhone`)

## VIS — Визуальный рендеринг
- `TC-VIS-001` (P1): Light / LTR (`1440×900`) — отображение всех 21 секций `DemoInputPhonePage.vue`, флагов стран, масок, `Appearances & Layout`, `Palettes`, `Sizes & Alignments`, `Loading`, `Skeleton`, `placeholder`.
- `TC-VIS-002` (P1): Dark (`html.d1-dark`, `1440×900`) — контраст текста, флагов, рамок и сообщений об ошибках.
- `TC-VIS-003` (P1): RTL (`html[dir="rtl"]`, `1440×900`) — зеркалирование контролов и направление цифр телефонной маски (`ltr`).
- `TC-VIS-004` (P1): Комбинированный режим Dark + RTL (`html.d1-dark[dir="rtl"]`, `1440×900`, свежая загрузка без resize) — контраст, выравнивание масок, невидимость hover+focus `<input>` и читаемость каретки.

## INT — Интерактивность и состояния
- `TC-INT-001` (P0): Ввод `9001234567`, `Backspace × 3`, `blur` в `"Phone Number (v-model:value)"`.
- `TC-INT-002` (P0): Выбор страны через `DialCode` (`US` → поиск `Vietnam` → выбор `VN` `+84` → ввод `912345678`) и закрытие меню по `Escape`.
- `TC-INT-003` (P1): Реактивное обновление `countryDefault = DE` (Untouched и Modified).
- `TC-INT-004` (P0): `format-output` (`mask`, `e164`, `digits`) и мульти-модельная синхронизация (`Set e164 = +84912345678`, `Set digits = 493012345678`, `Set e164 = +79001234567`).
- `TC-INT-005` (P1): Внутренние префиксы `8` (RU `89001234567`) и `0` (VN `0912345678`).
- `TC-INT-006` (P0): `Event Tracker` — ввод, `blur` и выбор страны `DE` (проверка `domEvent.type` без `TypeError`).
- `TC-INT-007` (P0): Валидация (`required`, неполный номер, `pattern="^7[0-9]{10}$"`, `phoneMatch` map / RegExp / callback).
- `TC-INT-008` (P0): Expose API (`Read Values`, `setValue('4930123456')`, `clear()`).
- `TC-INT-009` (P1): `Form Integration` (отправка пустой формы, валидный US-номер + отправка, `Reset Form`).
- `TC-INT-010` (P1): `Cancel Always + Custom Close`, `Disabled` / `Readonly` (`Blocked Trigger Count`), динамический `Skeleton`.
- `TC-INT-011` (P0): Цепочка реальных правок: paste `+49 30 12345678` → `Backspace × 2` → повторный ввод `99` → select-all замена на `79001234567` → очистка `×` → немедленный ввод `9001234567`.
- `TC-INT-012` (P1): Нативная IME-композиция через CDP (`Input.imeSetComposition('202')` → `Input.insertText('2025550147')`).
- `TC-INT-013` (P1): Автозаполнение `insertReplacementText` со склеенным префиксом `+1-829-+7 900 123 45 67` (`appendedPlus`).
- `TC-INT-014` (P1): Режим `countryBlock: true` (`Locked to Germany (DE)`) — цветной readonly-флаг без стрелки и без открытия меню, ввод национального номера `3012345678` и очистка `×`.

## BND — Граничные случаи
- `TC-BND-001` (P1): `Empty Value`, `Whitespace Value`, `Zero Value`, `Unicode / Việt / Emoji 🚀`, XSS `<img src=x onerror=alert(1)>`, узкий контейнер `240px`.

## RSP — Адаптивность
- `TC-RSP-001` (P1): `768×1024`, отсутствие горизонтального переполнения.
- `TC-RSP-002` (P1): `375×812`, отсутствие горизонтального переполнения.
- `TC-RSP-003` (P1): `320×568`, отсутствие горизонтального переполнения.
- `TC-RSP-004` (P2): `1920×1080` и `1024×768`, отсутствие горизонтального переполнения.

## A11Y — Доступность
- `TC-A11Y-001` (P0): `id`, `aria-label`, `aria-describedby`, `aria-invalid`, `autocomplete="tel"`, `inputmode="tel"`, `tabindex`, `aria-haspopup`, `aria-expanded`, target size `>= 24×24px`.

## LOG — Состояние рантайма
- `TC-LOG-001` (P1): `0` ошибок консоли, `0` Vue-предупреждений, `0` failed-запросов при загрузке и базовых сценариях.
- `TC-LOG-002` (P1): `0` ошибок консоли, `0` Vue-предупреждений, `0` failed-запросов при расширенных сценариях (`TC-INT-011..014`, `TC-VIS-004`, `TC-RSP-004`).
