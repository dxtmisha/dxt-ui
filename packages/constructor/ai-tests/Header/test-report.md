# Отчёт о тестировании: `Header` (`D1Header`)

## 1. Краткое резюме

- **Цель:** Конструктор `Header` ([src/constructors/Header](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Header)), обёртка `D1Header` ([D1Header.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Header/D1Header.vue)), стили D1 ([styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Header/styleToken.scss)), демонстрационная страница ([DemoHeaderPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoHeaderPage.vue)).
- **URL стенда:** `http://127.0.0.1:4173/component-header`
- **Ревизия репозитория:** `787614439` (+ применённые правки в `Header.ts`, `HeaderDesign.tsx`, `HeaderInclude.ts`, `style.scss`, `Header.unit.test.ts`, `HeaderDesign.test.ts`, `HeaderInclude.test.ts`, `D1Header/styleToken.scss`, `DemoHeaderPage.vue` и пересобранные `@dxtmisha/constructor` + `@dxtmisha/d1`)
- **Дата и время прогона:** `2026-12-25 20:10 +07` (`13:10 UTC`, macOS)
- **Окружение и матрица браузеров:**
  - **Chromium (`channel: 'chrome'`):** `159.0.8154.113`
  - **Firefox:** `162.0.1`
  - **WebKit:** `27.2`
  - **Built-in Browser Subagent:** повторная живая проверка обновлённого стенда в видимой вкладке (`http://127.0.0.1:4173/component-header`, `0` ошибок консоли, `50` запросов `0` сбоев, `0px` overflow на `1016×777` и `375×812`).
  - **Примечание по iOS Simulator:** инструмент `xcrun simctl` отсутствует в окружении, поэтому мобильная проверка Safari выполнялась в WebKit `27.2` (`375×812`, `320×568`), а нативный iOS Simulator не запускался.
- **Тестовый охват и итог:**
  - Выполнено **21 из 21** запланированных сценариев в 3 браузерных движках (`63` кросс-браузерные проверки + `25` Vitest-наборов / `86` тестов).
  - **✅ Пройдено:** `21`
  - **⚠️ Предупреждения:** `0` (ранее открытые `TC-RSP-002` и `TC-A11Y-001` полностью исправлены и перепроверены; единственное не связанное с компонентом системное предупреждение `Quirks Mode` в Firefox относится к общему `packages/demo/index.html`)
  - **❌ Провалено:** `0`
  - **⏭️ Пропущено:** `0`
- **Темы и настройки:** Светлая тема (`Light`), тёмная тема (`.d1-dark`), направления `LTR` и `RTL` (`dir="rtl"`), заголовок страницы `document.title = "Header"`, локаль `en-GB`, вьюпорты `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`, масштабирование `200%` (`640×400`), WCAG `1.4.12`, `forced-colors`, `prefers-reduced-motion`. Бэкенд-моки/авторизация не требуются.

---

## 2. Матрица базовой проверки

### VIS — Визуальное отображение и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Шкалы `h1`–`h6` и базовая вёрстка (Light, `1440×900`) | ✅ | Chromium/Firefox/WebKit: все 34 `.d1-header` на странице без переполнения (`0px`), размеры `h1=32px`, `h2=28px`, `h3=24px`, `h4=16px`, `h5=14px`, `h6=12px` | `![TC-VIS-001](./screenshots/TC-VIS-001-chromium-light-1440x900.png)` |
| `TC-VIS-002` | Контрастность и отображение в Dark Mode (`.d1-dark`) | ✅ | Chromium/Firefox/WebKit: `labelContrast` = `11.65:1` (Light) и `9.44:1` (Dark); `captionContrast` = `6.27:1` (Light) и `6.64:1` (Dark) — выше `4.5:1` | `![TC-VIS-002](./screenshots/TC-VIS-002-chromium-dark-1440x900.png)` |
| `TC-VIS-003` | Инверсия RTL (`dir="rtl"`) и `iconDir` (`arrow_forward`) | ✅ | Chromium/Firefox/WebKit: `docDir: 'rtl'`, вычисляемый `direction: 'rtl'`, иконка получает `.d1-icon--dir` и выравнивается справа | `![TC-VIS-003](./screenshots/TC-VIS-003-chromium-rtl-1440x900.png)` |
| `TC-VIS-004` | Слоты `#default`, `#caption`, `#trailing` (`Action`) | ✅ | В `[data-testid="demo-header-slots"]` кастомный контент рендерится без клиппинга и наложений во всех 3 движках | — |

### INT — Функциональность и интерактивные состояния

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Реактивное переключение `tag` (`h1`–`h6`) и сохранение `labelId` | ✅ | Во всех 3 движках DOM-тег меняется `h3 -> h1 (32px) -> h6 (12px) -> h3` с сохранением `id="demo-header-reactive-id"` | — |
| `TC-INT-002` | Модификаторы иконки (`iconTurn`, `iconHide`, `selected`, `iconPalette`) | ✅ | Во всех 3 движках добавляются классы `--turn`, `--hide`, `--asPalette`, активная иконка переключается и корректно сбрасывается | — |
| `TC-INT-003` | Клики и клавиатурная активация (`Enter`/`Space`) кнопки `Action` | ✅ | Счётчик `trailingClicks` инкрементируется `0 -> 1 -> 2 -> 3` во всех 3 браузерах | — |
| `TC-INT-004` | Реактивная смена контекста `area` (`header` <-> `compact`) | ✅ | В `[data-testid="demo-header-area"]` дочерний `<D1Area>` переключает вывод `'Area slot: #compact'` <-> `'Area slot: #header'` во всех 3 движках | — |
| `TC-INT-005` | Повторное размонтирование и монтирование (`Toggle Mount`) | ✅ | Элемент `[data-testid="demo-header-lifecycle"]` переходит `1 -> 0 -> 1` без ошибок консоли/страницы | — |

### BND — Граничные значения, устойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Пустые, пробельные, `undefined`, `0/0`, `-42/3.14`, `A/B` | ✅ | Пустые/пробельные/`undefined` не создают DOM label/caption; `0/0`, `-42/3.14`, `A/B` отображаются точно | — |
| `TC-BND-002` | Многоязычный заголовок + длинный `caption` + `<D1Badge overlap="static"/>` | ✅ | Во всех 3 движках бейдж `position: static`, `insideHeaderX: true`, `insideHeaderY: true`, `insideViewportX: true` | `![TC-BND-001](./screenshots/TC-BND-001-chromium-merged-1440x900.png)` |
| `TC-BND-003` | Узкий контейнер (`demo-header-narrow`, 40×`A` + 40×`B`) | ✅ | На десктопе `width = 206px`, `scrollWidth === clientWidth = 206px`, а на мобильных (`375px`) переносится в 2 строки под заголовком с `0px` переполнения | `![TC-BND-001-FF](./screenshots/TC-BND-001-firefox-merged-1440x900.png)` |
| `TC-BND-004` | XSS-устойчивость (`<img onerror>`, `<script>`) | ✅ | `hasImgTag: false`, `hasScriptTag: false`, строки выводятся как безопасный текст во всех 3 движках | — |
| `TC-BND-005` | Vitest (Unit, Design, Include, Integration, SSR) | ✅ | `25/25` файлов, `86/86` тестов пройдены (включая `18` тестов `Header`, пустой `tag`/`#trailing`, без `window`/`document` в `Header.ssr.test.ts`) | — |

### RSP — Адаптивность и респонсивное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Матрица ширин (`1920`, `1440`, `1024`, `768`, `375`, `320`), `200%` zoom (`640px`), WCAG `1.4.12` | ✅ | `horizontalOverflowPx = 0` на всех 6 вьюпортах, при `200%` (`640px`) и при WCAG `1.4.12` (`clippedHeaders: []`) в Chromium, Firefox и WebKit; `New` внутри окна на всех ширинах | `![TC-RSP-375](./screenshots/TC-RSP-375-chromium.png)` |
| `TC-RSP-002` | Перенос слов длинного заголовка с длинной подписью и `#trailing` на `375px` и `320px` | ✅ | После добавления `@include ui.mediaMaxWidth('sm')` в `D1Header/styleToken.scss` на `< 640px`: `&__label` получает `240.66px` (`375px`) / `185.66px` (`320px`) рядом с иконкой и `New`, `&__caption` переносится ниже во всю ширину (`325px` / `270px`), а кнопка `#trailing` в `demo-header-slots` остаётся внутри границ (`slotsMobileOk: true`) в Chromium, Firefox и WebKit | `![TC-RSP-320](./screenshots/TC-RSP-320-chromium.png)` |

### A11Y — Доступность и инклюзивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | Автоматизированный скан `axe-core` (Light & Dark, WCAG 2.2 AA) | ✅ | После добавления `useMeta().setTitle('Header')`: **`0` нарушений (`violations: []`)** в Light и Dark темах во всех 3 движках | — |
| `TC-A11Y-002` | Атрибуты подписи (`aria-live` vs `captionDecorative`) и `aria-labelledby` | ✅ | `demo-header-polite`: `aria-live="polite" aria-atomic="true"`; `demo-header-decorative`: `aria-hidden="true"`; связь `[aria-labelledby="demo-header-a11y-heading"]` -> `#demo-header-a11y-heading` подтверждена (`ariaRegion: true`) во всех 3 браузерах | — |
| `TC-A11Y-003` | Клавиатурный фокус, `:focus-visible` и размер интерактивной цели (`Action`) | ✅ | Размер кнопки `80×40px` (`>= 24×24px`), чёткий `outline` (`4px solid rgba(30, 64, 175, 0.72)` в Chromium/WebKit, `3px rgba(248, 250, 252, 0.92)` в Firefox) | — |
| `TC-A11Y-004` | Эмуляция `prefers-reduced-motion: reduce` и `forced-colors: active` | ✅ | `transitionDuration: '0s'` при `prefers-reduced-motion: reduce`; читаемый цвет заголовка при `forced-colors: active` (`rgb(0, 0, 0)` Chromium/Firefox) | — |

### LOG — Журналы, сеть и стабильность среды

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Логи консоли, ошибки страницы и сетевые запросы (3 движка) | ✅ | Chromium & WebKit: `0` ошибок, `0` предупреждений, `0` `pageerror`, `0` failed requests; Firefox: `0` ошибок, `0` `pageerror`, `0` failed requests и 1 системное предупреждение `Quirks Mode` (от общего `packages/demo/index.html` без связи с `Header`) | `![TC-RSP-320-WK](./screenshots/TC-RSP-320-webkit.png)` |

---

## 3. Инженерный и UX-аудит

1. **Закрыт мобильный перенос слов (`TC-RSP-002`):** При `< sm` (`< 640px`) в [styleToken.scss:156-171](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Header/styleToken.scss#L156-L171) правило `@include ui.mediaMaxWidth('sm')` переводит `D1Header` в `flex-wrap: wrap`, сохраняя `[icon] [label] [trailing]` в первой строке (`label` на `320px` расширился с `74.4px` до `185.66px`), а `&__caption` перенося во всю ширину второй строки (`270px` / `325px`). Это полностью устранило посимвольные разрывы слов на мобильных экранах при полном сохранении однострочной компоновки на `>= 640px`.
2. **Закрыт `document-title` в `axe-core` (`TC-A11Y-001`):** После добавления `useMeta().setTitle('Header')` в [DemoHeaderPage.vue:3-12](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoHeaderPage.vue#L3-L12) автоматический WCAG 2.2 AA аудит проходит с `0` нарушений как в Light, так и в Dark темах во всех трёх браузерах.
3. **Типографика, контраст и устойчивость:** Заголовок (`11.65:1` / `9.44:1`), полупрозрачная подпись (`6.27:1` / `6.64:1`), интерактивный `#trailing` и встроенный бейдж `overlap="static"` работают стабильно во всех 3 движках.

---

## 4. Журнал активных сбоев и регрессий

- **Закрытые проблемы:**
  1. `TC-BND-002`: добавлен `overlap="static"` на `<D1Badge label="New"/>` в [DemoHeaderPage.vue:238](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoHeaderPage.vue#L238). Перепроверено — бейдж внутри `#trailing` во всех браузерах.
  2. `TC-RSP-002`: добавлено мобильное правило `@include ui.mediaMaxWidth('sm')` в [styleToken.scss:156-171](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Header/styleToken.scss#L156-L171). Перепроверено на `375px` и `320px` в Chromium, Firefox и WebKit — посимвольные разрывы обычных слов устранены.
  3. `TC-A11Y-001`: подключён `useMeta().setTitle('Header')` в [DemoHeaderPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoHeaderPage.vue). Перепроверено — `0` нарушений `axe-core` в Light и Dark.
- **Активных блокирующих дефектов (`❌`) и предупреждений (`⚠️`):** нет (`0`).
