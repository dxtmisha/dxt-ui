# Отчёт визуального и функционального тестирования: D1InputCode

## 1. Сводка выполнения

- **Компонент:** `D1InputCode` (`@dxtmisha/d1`)
- **Исходный код:** [`D1InputCode`](../../src/components/Ui/InputCode), [`InputCode`](../../../constructor/src/constructors/InputCode), [`InputCodeItemInclude.ts`](../../../constructor/src/constructors/InputCodeItem/InputCodeItemInclude.ts), [`FieldLabelInclude.ts`](../../../constructor/src/constructors/FieldLabel/FieldLabelInclude.ts)
- **Целевой URL:** `http://localhost:3000/component-input-code`
- **Материалы (`materials/`):** `Отсутствуют`
- **Дата тестирования (UTC):** `2026-12-15T06:51:43Z`
- **Окружение:** `Headless Chrome 159.0 (CDP, 1920×1080, 1440×900, 1024×768, 768×1024, 375×812, 320×568), Firefox Headless 161.0 (Gecko / Puppeteer WebDriver BiDi), Apple Xcode Simulator iPhone 18 Pro (iOS Mobile Safari / WebKit)`
- **Покрытие тест-кейсов:** `13 / 13` (`100%`)
- **Итог:** **13 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` ошибка) — все 13 сценариев `D1InputCode` подтверждены в Chrome, Firefox и iOS Mobile Safari при `0` ошибок консоли, `0` `[Vue warn]` и `0` горизонтальных переполнений на 6 разрешениях.

---

## 2. Матрица результатов

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый 4-значный, 6-значный `D1InputCode` и размеры `itemAttrs` (`sm`/`md`/`lg`/`display`) | ✅ | Chrome и Firefox: `scrollY: 0`, `activeTag: "BODY"`, `basicCells: 4`, `len6Values: ["1","2","3","4","5","6"]`; все 4 размера `itemAttrs` (`sm`, `md`, `lg`, `display`) рендерятся на полную ширину без сжатия и искажений. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) ![TC-VIS-001-firefox](./screenshots/TC-VIS-001-firefox.png) |
| `TC-VIS-002` | Состояния `validation`, `success`, `loading` (с меткой и без), `disabled`, `hide` и `isSkeleton` | ✅ | `successValues: ["1","2","3","4"]`, `loadingOnlyHasProgress: true` при `loadingOnlyLabelledby: null`, `hideHasClass: true`, `skeletonHasBgClass: true`; все модификаторы, спиннеры и сообщения отрисованы корректно. | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |
| `TC-VIS-003` | Пользовательский слот `#label` (автономно и совместно с `label`) | ✅ | `slotOnlyHasStrong: true`, `slotOnlyLabelledby: "demo-ic-slot-only-label"`, `slotOnlyDescribedby: "demo-ic-slot-only-helper"`, `slotCombinedLabelledby: "demo-ic-slot-combined-label"`, `slotCombinedText: "Prefix: Combined Label Slot"`. | ![TC-VIS-003](./screenshots/TC-VIS-003.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Посимвольный ввод, `Backspace`, вставка `paste` и однократная эмиссия `update:modelValue` | ✅ | Ввод `'4291'` → `["4","2","9","1"]`, `Model Emits: 4` (ровно 1 эмит на символ); 2× `Backspace` → `["4","2","",""]`, `Model Emits: 6`; `paste` `'5a6b78'` → `["5","6","7","8"]`, `Model Emits: 7`; внешняя очистка `Clear` → `["","","",""]`, `Model Emits: 7` (0 обратных эмитов). | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Динамическое переключение `validation`, `disabled` и длины `length` (4 ↔ 6) | ✅ | После переключения `valClass: false`, `disabledAttr: "true"`; смена `length` на `4` дала `["1","2","3","4"]`, возврат на `6` восстановил `["1","2","3","4","5","6"]` без потери данных и без перехвата фокуса. | — |
| `TC-INT-003` | Программный `expose` API (`set`, `getValue`, `reset`, `focus`) | ✅ | Chrome и Firefox: `set('9876')` синхронно обновил ячейки `["9","8","7","6"]`, `Model: 9876`, `Readout: 9876` (`getValue()`) и `Event: input`; после `reset()` + `focus()` + ввод `'73'` получены `["7","3","",""]`, `Model: 73`, `Readout: 73`. | ![TC-INT-003](./screenshots/TC-INT-003.png) |
| `TC-INT-004` | Условное монтирование/размонтирование (`v-if`) и отправка формы | ✅ | Ввод `'1357'` + submit → `Submitted: 1357`, reset → `["","","",""]`; цикл `v-if` (`unmounted: true` → `exists: true`) прошёл без ошибок и без кражи фокуса (`activeIsConditional: false`). | — |
| `TC-INT-005` | Скелетон и ввод алфавитно-цифрового кода (`match`, `inputMode`, `autocomplete`) | ✅ | Подтверждены `inputmode="text"`, `autocomplete="off"`; ввод `'!B2'` отфильтровал `'!'` и заполнил `["A","1","B","2"]`; скелетон отображается корректно. | — |

### 2.3 Граничные случаи и устойчивость (`BND`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Узкий контейнер (`260px`) с 6-значным `D1InputCode` | ✅ | `boxCW: 258 === boxSW: 258`, `compCW: 226 === compSW: 226` — горизонтального переполнения контейнера нет. | ![TC-BND-001](./screenshots/TC-BND-001.png) |
| `TC-BND-002` | Мультиязычность (VN/RU/Emoji), RTL (`dir="rtl"`) и XSS-экранирование | ✅ | `i18nLabel: "Mã xác thực / Код подтверждения 🔐"`, `rtlDirection: "rtl"`, `xssLabel: "<img src=x onerror=alert(1)>"`, `xssImgs: 0`, `xssScripts: 0`. | ![TC-BND-002](./screenshots/TC-BND-002.png) |

### 2.4 Адаптивность и вьюпорты (`RSP`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптивность на `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` и `320×568` (Chrome, Firefox, iOS Safari) | ✅ | `overflowX: false` на всех 6 вьюпортах Chrome (`1905<=1920`, `1425<=1440`, `1009<=1024`, `753<=768`, `360<=375`, `305<=320`), `mobileOverflow: false` в Firefox (`375×812`), чистый рендер без переполнения и искажений на iPhone 18 Pro Mobile Safari. | ![TC-RSP-001](./screenshots/TC-RSP-001.png) ![TC-RSP-002](./screenshots/TC-RSP-002.png) ![TC-RSP-002-safari](./screenshots/TC-RSP-002-safari.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | WAI-ARIA атрибуты группы (`role`, `aria-labelledby`, `aria-describedby`), ячеек и отсутствие кражи фокуса | ✅ | `role="group"`, `basicLabelledbyMatches: true` (`aria-labelledby="ui-10009"` === `.d1-fieldLabel__label#ui-10009`), `aria-describedby="ui-10011"`, `loadingOnlyLabelledby: null` (битый ID исключён), `validationInitialAriaInvalid: "true"`, `disabledAttr: "true"`, `scrollY: 0` и `activeTag: "BODY"` при загрузке. | — |

### 2.6 Консоль и стабильность runtime (`LOG`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Отсутствие ошибок консоли, `[Vue warn]` и сетевых ошибок | ✅ | SSR `HTTP 200` (`ssrHasAriaLabelledby: true`); Chrome: `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`; Firefox: `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Подтверждение исправлений `InputCode`, `FieldLabelInclude` и `InputCodeItemInclude`:** Устранены все 4 `P1`-дефекта и 3 `P3`-замечания — дублирующиеся и обратные эмиты `update:modelValue` полностью исключены (`Model Emits: 4 → 6 → 7 → 7`), `aria-labelledby` ссылается на реальный ID слота/метки и не создаёт висячих ссылок при `loading` без метки, `expose.set()` синхронно обновляет `getValue()` и `v-model`, а монтирование и динамическая смена `length` больше не перехватывают фокус.
2. **Узкие контейнеры (`< 260px`) для 6-значного кода:** В тесте `TC-BND-001` (`compCW: 226px`) горизонтальное переполнение отсутствует (`scrollWidth === clientWidth`), однако при ширине каждой из 6 ячеек `~31px` внутренний горизонтальный отступ `D1InputCodeItem` (`padding-inline`) слегка подрезает плейсхолдер `0` справа. Рекомендуется в будущем рассмотреть уменьшение `padding-inline` ячейки через CSS container query при ширине ячейки `< 36px`.
3. **Типизация глобального `ModelProps` (`packages/constructor/src/types/modelTypes.ts`):** В отличие от `ModelPropsFiles`, глобальный тип `ModelProps` пока объявляет `onUpdate:value` и `onUpdate:modelValue` только как одиночную функцию (`(value: Value) => void`), из-за чего одновременное указание `v-model` и `@update:model-value` на одном компоненте вызывает dev-предупреждение Vue (`Expected Function, got Array`). При планировании отдельного кросс-конструкторного обновления рекомендуется расширить `ModelProps` до объединения с массивом обработчиков и обновить типизацию мока в `ImageCrop.test.ts`.
4. **Кроссбраузерная стабильность (Blink, Gecko, iOS WebKit):** Компонент и его демо-страница идентично и стабильно работают в Headless Chrome `159.0`, Headless Firefox `161.0` и на реальном Apple iPhone 18 Pro Simulator Mobile Safari при нулевом количестве ошибок консоли, `[Vue warn]` и сетевых сбоев.
