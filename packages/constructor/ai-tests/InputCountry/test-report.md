# Отчёт визуального и функционального тестирования: `InputCountry` (`D1InputCountry`)

## 1. Executive Summary

- **Целевой компонент**: `D1InputCountry` (`packages/d1/src/components/Ui/InputCountry/D1InputCountry.vue`) на базе конструктора `InputCountry` (`packages/constructor/src/constructors/InputCountry/`)
- **Демонстрационная страница**: `packages/demo/src/pages/components/DemoInputCountryPage.vue`
- **Проверенный URL**: `http://localhost:3000/component-input-country`
- **Ревизия репозитория**: `b2c22be18` (с локальными рабочими изменениями `InputCountry`, `InputLanguage`, `Select`, `d1`, `demo`)
- **Дата и время прогона**: `2026-12-29 14:35–14:56 +07:00`
- **Окружение**:
  - Браузер: Chromium (встроенный интерактивный браузер среды, Blink), светлая тема, локаль страницы `en` (системная локаль браузера для нативных сообщений валидации HTML5 — `ru`)
  - ОС: macOS
  - Проверенные вьюпорты: `1440×900` (десктоп), `768×1024` (планшет), `375×812` (мобильный)
  - Бэкенд / аутентификация: не требуются (клиентские данные `GeoFlagRef` / `GeoPhone`)
- **Ограничения матрицы окружений**:
  - Кросс-браузерные прогоны в **Firefox (Gecko)** и **WebKit** не выполнялись (отсутствует локальный кэш браузеров Playwright `~/Library/Caches/ms-playwright`).
  - Проверка в **iOS Simulator** не выполнялась (`xcrun: error: unable to find utility "simctl"`).
- **Итоговое покрытие (после исправлений и повторного прогона)**:
  - Запланировано кейсов: **25** (`VIS`: 6, `INT`: 10, `BND`: 3, `RSP`: 3, `A11Y`: 2, `LOG`: 2 — итого 26? Нет: `6 + 10 + 3 + 3 + 2 + 2 = 26`? Проверим: `TC-VIS-001..006` (6), `TC-INT-001..010` (10), `TC-BND-001..003` (3), `TC-RSP-001..003` (3), `TC-A11Y-001..002` (2), `TC-LOG-001..002` (2) = **26 кейсов**; в том числе все 26 выполнены в Chromium)
  - Пройдено (`✅`): **26 / 26** (после исправления и повторной проверки 2 выявленных дефектов)
  - Провалено (`❌`): **0**
  - Предупреждения (`⚠️`): **0**
  - Пропущено (`⏭️`): **0** (в рамках Chromium)
- **Ключевые найденные и исправленные дефекты в ходе прогона**:
  1. **Дефект компонента (исправлен и перепроверен)**: в `Multiple With Dial Codes` (`multiple` + `showPhoneCode`, значение `["VN", "DO"]`) чип мультикодовой страны Доминиканской Республики (`+1-809`) отображался без флага, так как `MenuCountryList.getPhoneCodeSubItems()` хранит иконку в `detail.icon`. Исправлено в `packages/constructor/src/constructors/InputCountry/InputCountryDesign.tsx` (`resolveSelectedIcons`), покрыто тестом `InputCountryDesign.test.ts` и подтверждено повторной проверкой в браузере (`ui-sys-flags--DO`, `20×12px`).
  2. **Дефект демо-стенда (исправлен и перепроверен)**: на мобильном экране `375×812` поля с жёсткой шириной `width="420px"` (`Multiple Countries (max=3)`) выходили за пределы экрана (`420px > 375px`). Заменено на `min(420px, 100%)` (и аналогично для `360px`/`380px`/`400px`) в `DemoInputCountryPage.vue`; на повторной проверке `0` из `63` `.d1-field` превышают `375px`.

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг и соответствие дизайн-системе

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовый рендер поля, прямоугольный флаг в `D1Field` и `iconArrowDown` | ✅ | `Single Country` (`VN`, `320×48px`): флаг `24×14.40px` (`ratio 1.667`, ~5:3, `.d1-icon--rect.d1-icon--rounded--sm`), текст `Vietnam`; стрелка `keyboard_arrow_down` `24×24px` (`ratio 1.0`, `.d1-icon--square.d1-icon--rounded--full`). | `![TC-VIS-001](./screenshots/TC-VIS-001-003-chromium-1440x900.png)` |
| `TC-VIS-002` | Стилизация выпадающего меню стран (`D1MenuCountry`) аналогично `InputPhone` | ✅ | Открытое меню отображает строку поиска с лупой и 6 пунктов (высота строки `48px`), прямоугольные флаги `xl` (~5:3), локализованное + нативное название (`Vietnam / Việt Nam`) и синюю подсветку выбранного элемента. | - |
| `TC-VIS-003` | Стилизация чипов в `multiple` (`D1SelectValue`) и кастомизация через `selectValueAttrs` | ✅ | Чипы `Multiple Countries`: высота `24px`, флаги `20×12px` (`ratio 1.667`, `leftGap: 2px`, `topGap: 6px`), `iconCancel` `24×24px` (`ratio 1.0`). В `Custom Chip Flags` (`selectValueAttrs`) круглые флаги `16×16px` (`d1-icon--circle`, `leftGap: 4px`), крестик `24×24px`. В `Multiple With Dial Codes` оба чипа (`+1-809` и `Vietnam`) после фикса отображают флаги `20×12px` (`DO` и `VN`). | `![TC-VIS-003](./screenshots/TC-VIS-001-003-chromium-1440x900.png)` |
| `TC-VIS-004` | Переключение `iconShow` и резервная иконка (`icon="public"`) | ✅ | Переключение `iconShow: true → false` скрыло флаги в `Toggleable Single Flag` (`1 → 0`) и `Toggleable Chip Flags` (`2 → 0`); возврат в `true` восстановил флаги. `Custom Icon Until Selected` перешёл `public → VN flag → public`. | - |
| `TC-VIS-005` | Варианты (`appearance`, `size`, `palette`, `block`) и состояния (`disabled`, `readonly`, `focus`, `loading`, `error`, `warning`, `skeleton`) | ✅ | Все 6 `appearance`, 4 размера (`sm: 32px`, `md: 48px`, `lg: 64px`, `display: 72px`), 4 палитры, `Block Width` (`1166×48px`), состояния и `Skeleton` (68 элементов) отрендерены чисто без артефактов. | - |
| `TC-VIS-006` | Локализация (`language`) и `RTL` (`dir="rtl"`) | ✅ | Переключение `en/ru/vi/ja/ar` обновило названия: `ru` → `Вьетнам` / `["Вьетнам", "Соединенные Штаты", "Япония"]`, `vi` → `Việt Nam`, `ja` → `ベトナム`, `ar` → `فيتنام`. В `الدولة (RTL)` (`dir="rtl"`) флаг справа, стрелка слева, меню зеркалится без наложений. | - |

### INT — Функциональное поведение и цепочки пользовательских состояний

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Поиск, фильтрация (`showSearch` + `filterMode`), выбор и повторный выбор | ✅ | Ввод `Viet` в поиск `Search & Filter (min 2)` отфильтровал список до `Vietnam`, выбор `Enter` установил `Vietnam` + флаг VN; повторный поиск `Japan` и выбор обновил поле на `Japan` + флаг JP. (Примечание: на данном демо-экземпляре `cancel` не включён по умолчанию `none`.) | - |
| `TC-INT-002` | Редактируемый режим (`editValue`) — реальный ввод с клавиатуры | ✅ | Стирание `US`, ввод `Fra` и выбор `France` обновил `editableCountry = "FR"` и флаг FR; последующий ввод `Ger` и выбор `Germany` обновил `editableCountry = "DE"` и флаг DE. | - |
| `TC-INT-003` | Режимы стрелок `arrow="carousel"` и `arrow="stepper"` | ✅ | Оба режима синхронно переключают значения и флаги через `Menu.previous()` / `Menu.next()` (наследуемое циклическое поведение `Select`). | - |
| `TC-INT-004` | Множественный выбор (`multiple`), лимит `max=3`, удаление чипа и повторное добавление | ✅ | Выбор `DE` довёл чипы до 3 (`["VN", "US", "DE"]`); попытка выбрать 4-ю страну заблокирована (`max=3`, пункты неактивны); удаление чипа `US` сохранило остальные; выбор `JP` добавил новый чип корректно. | - |
| `TC-INT-005` | Динамический `list` и телефонные коды `showPhoneCode` (включая группу `DO`) | ✅ | `8 Countries` → 8 пунктов, `North America` → 3 пункта (`CA`, `MX`, `US`), `All Countries ([])` → полный список. `Phone Dial Codes & Groups` показывает коды и подгруппу `DO` (`+1-809`, `+1-829`, `+1-849`), выбор `VN` обновил `phoneCodeCountry = "VN"`. В `Multiple With Dial Codes` после фикса чип `+1-809` отображает флаг `DO` (`20×12px`). | `![TC-INT-005](./screenshots/TC-VIS-001-003-chromium-1440x900.png)` |
| `TC-INT-006` | Динамическая блокировка `disabled` и `readonly` | ✅ | При `disabled=true` и `readonly=true` клики не открывают меню (`aria-expanded="false"`); после снятия ограничений выбор `Japan` сработал штатно. | - |
| `TC-INT-007` | Валидация и отправка `D1Form` (`required` → ошибка → выбор → отправка → `reset`) | ✅ | Пустая отправка заблокирована (`formStatus: Form invalid (blocked)`, `aria-invalid="true"`, отображена ошибка нативной валидации в системной локали браузера); после выбора `DE` отправка вернула `{"billingCountry":"DE","shippingCountries":["VN"]}`; `Reset D1Form` очистил форму (`Form reset`). | - |
| `TC-INT-008` | Слоты поля/меню и `hideList` | ✅ | Отображены `#label`, `#prefix`, `#suffix`, `#caption`, `#leading`, `#trailing`, `#title`, `#contextTop`, `#contextBottom`, `#footer`. При `hideList=true` показан только кастомный `#contextTop` без списка стран. | - |
| `TC-INT-009` | Отслеживание событий (`Event Tracker`) | ✅ | Выбор `US` и снятие фокуса зафиксировали `eventCount: 10`, события обновления значения и `blur` (`{"type":"blur"}`). | - |
| `TC-INT-010` | Программное управление (`expose`) | ✅ | `toOpen()` (`open=true`), `toClose()` (`open=false`), `setValue('US')` (`value="US"`, `names=["United States"]`), `previous()`, `next()`, `clear()` (`value=undefined`, `values=[]`) отработали синхронно с UI. | - |

### BND — Граничные значения, устойчивость и безопасность ввода

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустые значения (`''`, `undefined`) и неизвестный код `ZZ` | ✅ | Пустые поля показывают placeholder; `ZZ` не вызывает ошибок и после открытия позволяет выбрать `VN`. | - |
| `TC-BND-002` | Узкий контейнер (`220px`), `inDom` меню и `v-if` unmount/remount | ✅ | `Narrow Container (220px)` ровно `220×48px` без переполнения; `In-DOM Menu` открывается корректно; двойной цикл `Unmount`/`Mount` (`1 → 0 → 1 → 0 → 1`) без ошибок и с рабочим выбором после повторного монтирования. | - |
| `TC-BND-003` | Устойчивость поиска к XSS и спецсимволам RegExp | ✅ | Ввод `<img src=x onerror=alert(1)>` не вызвал `alert`/инъекции (`dialogTriggered: false`); ввод `[a-z](.*)+` не вызвал `SyntaxError`; очистка поиска восстановила список. | - |

### RSP — Адаптивная вёрстка и поведение на разных экранах

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Десктоп `1440×900` | ✅ | `html`/`body`/`main` ширина `1265px <= 1440px`, горизонтальный скролл отсутствует. | `![TC-RSP-001](./screenshots/TC-VIS-001-003-chromium-1440x900.png)` |
| `TC-RSP-002` | Планшет `768×1024` | ✅ | `html`/`body` `753px <= 768px`, `main` `721px`; меню `Single Country` полностью внутри `[0, 768]`. | - |
| `TC-RSP-003` | Мобильный `375×812` | ✅ | После исправления ширины на демо-странице (`min(..., 100%)`): `Multiple Countries (max=3)` `336×80px` (`right: 348px <= 375px`), чипы переносятся на 2 строки без обрезания, `0` из `63` `.d1-field` превышают `375px`, `Block Width` `336×48px`, меню открывается и выбирает страну внутри `375px`. | - |

### A11Y — Доступность и клавиатурное взаимодействие

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Клавиатурная навигация (`Enter`, `ArrowDown`/`ArrowUp`, `Escape`) и возврат фокуса | ✅ | Открытие `Enter` (`aria-expanded="true"`), выбор стрелками + `Enter`, закрытие `Escape` (`aria-expanded="false"`) с сохранением фокуса на `combobox`. | - |
| `TC-A11Y-002` | Семантика, ARIA-атрибуты и размеры целей (WCAG 2.2 AA) | ✅ | `role="combobox"`, связь через `<label for>`, `aria-expanded`, `aria-invalid="true"` при ошибке, нативный `disabled` при блокировке; размеры целей: поле `48px` высотой, `iconCancel` / `Cancel Always` `24×24px` (соответствует порогу `>= 24×24px` WCAG 2.2 AA 2.5.8). | - |

### LOG — Рантайм, консоль, сеть и стабильность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, предупреждения Vue и `pageerror` | ✅ | `0` `console.error`, `0` `console.warn` (Vue warnings), `0` `pageerror` за весь прогон и повторную проверку. | - |
| `TC-LOG-002` | Сетевые запросы и ассеты | ✅ | `0` неуспешных запросов (`status >= 400` или `0`) из `50` запросов; все флаги, иконки и шрифты загружены успешно. | - |

---

## 3. Engineering & UX Audit

- **Флаги и пропорции**: Единообразие флагов между `D1Field` (`24×14.4px`, `rect: true, rounded: 'sm'`), `D1MenuCountry` (`rect: true, size: 'xl'`) и чипами `D1SelectValue` (`20×12px`, `rect: true, rounded: 'sm', size: 'xs'`) подтверждено измерениями. Вспомогательные иконки (`iconArrowDown`, `iconCancel`) сохраняют соотношение `1:1` (`24×24px`, `rect: false, rounded: 'full'`).
- **Наследуемое поведение `Select` (`arrow="stepper"`)**: В `Select.ts` оба режима (`carousel` и `stepper`) делегируют к `Menu.previous()` / `Menu.next()`, которые циклически переходят по списку. Это не дефект `InputCountry`, но как UX-улучшение базового `Select` в будущем можно рассмотреть опциональную остановку на границах для `arrow="stepper"`.
- **Нативная валидация `D1Form`**: Текст `"Заполните это поле."` приходит от `HTMLInputElement.validationMessage` в локали ОС/браузера, тогда как сама страница демо на английском — ожидаемое поведение нативной валидации браузера без пользовательского `validationMessage`.
- **Здоровье рантайма**: `0` ошибок консоли, `0` Vue warnings, `0` битых ресурсов, чистый цикл `v-if` unmount/remount.

---

## 4. Active Failure & Regression Log

Открытых (неисправленных) дефектов: **0**.

### Исправленные в ходе тестирования дефекты

1. **`DEF-IC-001` (RESOLVED — `TC-VIS-003` / `TC-INT-005`, Severity: P1, Компонент)**:
   - **Проблема**: В режиме `multiple` + `showPhoneCode` у мультикодовой страны (`DO`, Доминиканская Республика) чип `+1-809` отображался без флага, тогда как в одиночном режиме флаг `DO` присутствовал.
   - **Причина**: `MenuCountryList.getPhoneCodeSubItems()` записывает флаг в `detail.icon` (чтобы не дублировать флаг у дочерних строк подгруппы в меню), а `SelectValue` читает только верхнеуровневый `item.icon`.
   - **Исправление**: Добавлен метод `resolveSelectedIcons` в `packages/constructor/src/constructors/InputCountry/InputCountryDesign.tsx`, подставляющий `detail.icon` в `icon` при передаче `value` в `SelectValue` без мутации исходных элементов. Добавлен модульный тест в `InputCountryDesign.test.ts`.
   - **Повторная проверка**: `2026-12-29` (Chromium `1440×900`) — чип `+1-809` рендерит `.ui-sys-flags--DO` (`20×12px`, `ratio 1.667`), `0` ошибок консоли.

2. **`DEF-IC-002` (RESOLVED — `TC-RSP-003`, Severity: P2, Демо-стенд)**:
   - **Проблема**: На `375×812` поле `Multiple Countries (max=3)` с фиксированным `width="420px"` выходило за правый край экрана.
   - **Исправление**: В `packages/demo/src/pages/components/DemoInputCountryPage.vue` фиксированные ширины `420px`/`400px`/`380px`/`360px` заменены на `min(<N>px, 100%)`.
   - **Повторная проверка**: `2026-12-29` (Chromium `375×812`) — `Multiple Countries (max=3)` имеет ширину `336px` (`right: 348px <= 375px`), `0` из `63` `.d1-field` выходят за границы вьюпорта.
