# Отчёт визуального и функционального тестирования: `InputLanguage` (`D1InputLanguage`)

## 1. Executive Summary

- **Целевой компонент**: `D1InputLanguage` (`packages/d1/src/components/Ui/InputLanguage/D1InputLanguage.vue`) на базе конструктора `InputLanguage` (`packages/constructor/src/constructors/InputLanguage/`, наследует `InputCountry`)
- **Демонстрационная страница**: `packages/demo/src/pages/components/DemoInputLanguagePage.vue`
- **Проверенный URL**: `http://localhost:3000/component-input-language`
- **Ревизия репозитория**: `b2c22be18` (с локальными рабочими изменениями `InputCountry`, `InputLanguage`, `Select`, `d1`, `demo`)
- **Дата и время прогона**: `2026-12-29 14:40–14:57 +07:00`
- **Окружение**:
  - Браузер: Chromium (встроенный интерактивный браузер среды, Blink), светлая тема, локаль страницы `en` (системная локаль браузера для нативной валидации HTML5 — `ru`)
  - ОС: macOS
  - Проверенные вьюпорты: `1440×900` (десктоп), `768×1024` (планшет), `375×812` (мобильный)
  - Бэкенд / аутентификация: не требуются (клиентские данные `GeoFlagRef` / `MenuLanguageList`)
- **Ограничения матрицы окружений**:
  - Кросс-браузерные прогоны в **Firefox (Gecko)** и **WebKit** не выполнялись (отсутствует локальный кэш браузеров Playwright `~/Library/Caches/ms-playwright`).
  - Проверка в **iOS Simulator** не выполнялась (`xcrun: error: unable to find utility "simctl"`).
- **Итоговое покрытие (после исправлений и повторного прогона)**:
  - Запланировано и выполнено кейсов: **26** (`VIS`: 6, `INT`: 10, `BND`: 3, `RSP`: 3, `A11Y`: 2, `LOG`: 2)
  - Пройдено (`✅`): **26 / 26**
  - Провалено (`❌`): **0**
  - Предупреждения (`⚠️`): **0**
  - Пропущено (`⏭️`): **0** (в рамках Chromium)
- **Ключевые найденные и исправленные дефекты в ходе прогона**:
  1. **Дефект демо-стенда (исправлен и перепроверен)**: на `375×812` поле `Multiple Languages (max=3)` с фиксированным `width="420px"` выходило за правый край экрана (`x=12..432`). Заменено на `min(420px, 100%)` (и аналогично для `360px`/`380px`/`400px`) в `DemoInputLanguagePage.vue`; на повторной проверке `0` из `62` `.d1-field` превышают `375px`.
  2. **Уточнение контракта `iconShow` (`TC-VIS-004`)**: согласно `InputCountryPropsBasic` (`iconShow?: boolean`), флаг управляет видимостью иконки выбранного элемента **внутри поля** (`D1Field` и чипах `D1SelectValue`), а выпадающее меню `MenuLanguage` сохраняет флаги языков. Фактическое поведение (`1 → 0` в одиночном поле, `3 → 0` в чипах, сохранение флагов в меню) полностью соответствует контракту.

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг и соответствие дизайн-системе

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовый рендер поля, прямоугольный флаг языка в `D1Field` и `iconArrowDown` | ✅ | `Single Language` (`vi` → `Vietnamese`): ведущий флаг `24×14.4px` (`ratio 1.667`, 5:3, `rect: true, rounded: 'sm'`), правая стрелка `iconArrowDown` `24×24px` (`ratio 1.0`, `rect: false`). | `![TC-VIS-001](./screenshots/TC-VIS-001-003-chromium-1440x900.png)` |
| `TC-VIS-002` | Стилизация выпадающего меню языков (`D1MenuLanguage`) | ✅ | Открытое меню содержит поиск с лупой и 6 строк (`48px` высотой) с прямоугольными флагами `xl`, локализованными + нативными названиями (`Vietnamese / Tiếng Việt`, `Russian / русский`, `Japanese / 日本語`) и синим выделением активного пункта. | - |
| `TC-VIS-003` | Стилизация чипов в `multiple` (`D1SelectValue`) и `selectValueAttrs` | ✅ | `Multiple Languages (max=3)`: чипы `24px` высотой, флаги `20×12px` (`ratio 1.667`, `leftGap: 2px`, `top/bottom: 6px`), `iconCancel` (`close_small`) `24×24px` (`ratio 1.0`). В `Custom Chip Flags` (`selectValueAttrs`) круглые флаги `16×16px` (`d1-icon--circle`, отступы `4px`), крестик `24×24px`. | `![TC-VIS-003](./screenshots/TC-VIS-001-003-chromium-1440x900.png)` |
| `TC-VIS-004` | Переключение `iconShow` и резервная иконка (`icon="translate"`) | ✅ | Переключение `iconShow: true → false` скрыло флаги в `Toggleable Single Flag` (`1 → 0`) и `Toggleable Chip Flags` (`3 → 0`) при сохранении флагов в меню (согласно контракту `iconShow`). Возврат в `true` восстановил флаги (`1`, `3`). `Custom Icon Until Selected` перешёл `translate → VN flag → translate`. | - |
| `TC-VIS-005` | Варианты (`appearance`, `size`, `palette`, `block`) и состояния (`disabled`, `readonly`, `focus`, `loading`, `error`, `warning`, `skeleton`) | ✅ | Все 6 `appearance` (`260×48px`), 4 размера (`sm: 32px`, `md: 48px`, `lg: 64px`, `display: 72px`), 4 палитры, `Block Width` (`1265×48px`), состояния и `Skeleton` (`67` узлов, `61` видимых) отрендерены чисто. | - |
| `TC-VIS-006` | Локализация названий языков (`language`) и `RTL` (`dir="rtl"`) | ✅ | `en`: `Vietnamese`; `ru`: `вьетнамский` / `["английский", "вьетнамский", "русский"]`; `vi`: `Tiếng Việt`; `ja`: `ベトナム語`; `ar`: `الفيتنامية`. В `اللغة (RTL)` (`dir="rtl"`) флаг справа (`x=1001.8`, `24×14.4px`), стрелка слева (`x=784.2`, `24×24px`), открытое меню зеркалится без наложений. | - |

### INT — Функциональное поведение и цепочки пользовательских состояний

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Поиск, фильтрация (`showSearch` + `filterMode`), выбор и повторный выбор | ✅ | Ввод `Viet` отфильтровал меню до `Vietnamese`, выбор установил язык и флаг; повторный ввод `French` и выбор обновил поле на `French` + флаг. | - |
| `TC-INT-002` | Редактируемый режим (`editValue`) — реальный ввод с клавиатуры | ✅ | Стирание `en`, ввод `Rus` и выбор `Russian` обновил `editableLanguage = "ru"` + флаг RU; последующий ввод `Jap` и выбор `Japanese` обновил `editableLanguage = "ja"` + флаг JP. | - |
| `TC-INT-003` | Режимы стрелок `arrow="carousel"` и `arrow="stepper"` | ✅ | `Arrow Carousel` (`vi → ru → fr → en → vi`) и `Arrow Stepper` (`ru → vi → en → fr`) синхронно переключают языки и флаги через `Menu.previous()` / `Menu.next()`. | - |
| `TC-INT-004` | Множественный выбор (`multiple`), лимит `max=3`, удаление чипа и повторное добавление | ✅ | Выбор `ru` довёл список до `["en", "vi", "ru"]`; 4-й язык `fr` заблокирован (`max=3`); удаление чипа `vi` сохранило `["en", "ru"]`; последующий выбор `fr` дал `["en", "ru", "fr"]`. | - |
| `TC-INT-005` | Динамический `list` и опциональный `showPhoneCode` | ✅ | `Asian (4)` отобразил 4 языка (`Chinese`, `Japanese`, `Korean`, `Vietnamese`); `All Languages ([])` восстановил полный список; `With show-phone-code` показал `+1/+33/+49/+7/+84` и обновил `phoneCodeLanguage` с `vi` на `ru`. | - |
| `TC-INT-006` | Динамическая блокировка `disabled` и `readonly` | ✅ | При `disabled=true` и `readonly=true` клики не открывают меню (`aria-expanded="false"`); после снятия ограничений выбор `French` (`fr`) сработал корректно. | - |
| `TC-INT-007` | Валидация и отправка `D1Form` (`required` → ошибка → выбор → отправка → `reset`) | ✅ | Пустая отправка заблокирована (`formStatus: Form invalid (blocked)`, `aria-invalid="true"`, нативное сообщение браузера в системной локали); после выбора `vi` отправка вернула `{"primaryLanguage":"vi","spokenLanguages":["en"]}`; `Reset D1Form` сбросил форму (`Form reset`). | - |
| `TC-INT-008` | Слоты поля/меню и `hideList` | ✅ | Отображены `#label`, `#prefix`, `#suffix`, `#caption`, `#leading`, `#trailing`, `#title`, `#contextTop`, `#contextBottom`, `#footer`; при `hideList=true` показан только `#contextTop` с `0` пунктами списка. | - |
| `TC-INT-009` | Отслеживание событий (`Event Tracker`) | ✅ | Выбор `Russian` (`ru`) и blur зафиксировали `eventCount: 36`, события обновления значения, `focus` и `blur`. | - |
| `TC-INT-010` | Программное управление (`expose`) | ✅ | `toOpen()`, `toClose()`, `setValue('en')`, `next()` (`French`), `previous()` (`English`), `clear()` (`value=undefined`) отработали синхронно с UI. | - |

### BND — Граничные значения, устойчивость и безопасность ввода

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустые значения (`''`, `undefined`) и неизвестный код `zz` | ✅ | Пустые поля показывают placeholder; `zz` не вызывает ошибок и допускает переключение на `en` (`English`). | - |
| `TC-BND-002` | Узкий контейнер (`220px`), `inDom` меню и `v-if` unmount/remount | ✅ | `Narrow Container (220px)` ровно `220×72px`; `In-DOM Menu` открывается корректно; двойной цикл `v-if` (`1 → 0 → 1 → 0 → 1`) без ошибок и с рабочим выбором после повторного монтирования. | - |
| `TC-BND-003` | Устойчивость поиска к XSS и спецсимволам RegExp | ✅ | `<img src=x onerror=alert(1)>` безопасно отрендерен как текст (`"Nothing found"`, без исполнения скрипта); `[a-z](.*)+` без ошибок RegExp; очистка поиска восстановила список. | - |

### RSP — Адаптивная вёрстка и поведение на разных экранах

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Десктоп `1440×900` | ✅ | `body`/`main` ширина `1265px <= 1440px`, горизонтального переполнения нет. | `![TC-RSP-001](./screenshots/TC-VIS-001-003-chromium-1440x900.png)` |
| `TC-RSP-002` | Планшет `768×1024` | ✅ | `body` `753px <= 768px`, `main` `721px`; открытое меню `Single Language` (`[16, 336]`) полностью в пределах `[0, 768]`. | - |
| `TC-RSP-003` | Мобильный `375×812` | ✅ | После исправления ширины на демо-странице (`min(..., 100%)`): `Multiple Languages (max=3)` `336×48px` (`right: 348px <= 375px`), `0` из `62` `.d1-field` превышают `375px`, `Block Width` `336px`, меню `Single Language` открывается и выбирает `ru` чисто. | - |

### A11Y — Доступность и клавиатурное взаимодействие

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Клавиатурная навигация (`Enter`, `ArrowDown`/`ArrowUp`, `Escape`) и возврат фокуса | ✅ | Открытие `Enter` (`aria-expanded="true"`), выбор стрелками + `Enter` (`singleLanguage: en`), закрытие `Escape` (`aria-expanded="false"`) с сохранением фокуса на `combobox`. | - |
| `TC-A11Y-002` | Семантика, ARIA-атрибуты и размеры целей (WCAG 2.2 AA) | ✅ | `role="combobox"`, `<label for>`, `aria-expanded`, `aria-invalid="true"` на невалидных полях, нативный `disabled`; размеры целей `48px` (поля) и `24×24px` (`iconCancel`), соответствуют WCAG 2.2 AA 2.5.8. | - |

### LOG — Рантайм, консоль, сеть и стабильность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, предупреждения Vue и `pageerror` | ✅ | `0` `console.error`, `0` `console.warn`, `0` `pageerror` на всём протяжении прогона и повторной проверки. | - |
| `TC-LOG-002` | Сетевые запросы и ассеты | ✅ | `0` неуспешных запросов (`status >= 400` или `0`) из `50` запросов. | - |

---

## 3. Engineering & UX Audit

- **Наследование от `InputCountry`**: `D1InputLanguage` полностью наследует геометрию флагов (`24×14.4px` в поле, `20×12px` в чипах, `rect: true, size: 'xl'` в меню), сохраняя `1:1` для `iconArrowDown` и `iconCancel`, и подменяет только провайдер списка на `MenuLanguageList`.
- **Локализация и RTL**: Динамическое переключение `language` (`en/ru/vi/fr/de/ja/ar`) мгновенно пересчитывает отображаемые названия языков без перезагрузки, а `dir="rtl"` корректно зеркалит как поле, так и выпадающее меню.
- **Здоровье рантайма**: `0` ошибок консоли, `0` Vue warnings, `0` битых сетевых ресурсов.

---

## 4. Active Failure & Regression Log

Открытых (неисправленных) дефектов: **0**.

### Исправленные в ходе тестирования дефекты

1. **`DEF-IL-001` (RESOLVED — `TC-RSP-003`, Severity: P2, Демо-стенд)**:
   - **Проблема**: На `375×812` поле `Multiple Languages (max=3)` с фиксированным `width="420px"` выходило за правый край экрана (`x=12..432`).
   - **Исправление**: В `packages/demo/src/pages/components/DemoInputLanguagePage.vue` фиксированные ширины `420px`/`400px`/`380px`/`360px` заменены на `min(<N>px, 100%)`.
   - **Повторная проверка**: `2026-12-29` (Chromium `375×812`) — `Multiple Languages (max=3)` `336×48px` (`right: 348px <= 375px`), `0` из `62` `.d1-field` превышают `375px`.
