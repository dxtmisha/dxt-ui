# Отчёт по визуальному и функциональному тестированию: `Group` (`D1Group`)

## 1. Executive Summary

- **Компонент:** `D1Group` ([D1Group.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Group/D1Group.vue)) / конструктор `Group` ([Group.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Group/Group.ts), [GroupDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Group/GroupDesign.tsx), наследует `Block` / `BlockDesign`)
- **Демо-страница / URL:** `http://127.0.0.1:4175/component-group` ([DemoGroupPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoGroupPage.vue))
- **Спецификация:** [test-cases.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Group/test-cases.md)
- **Дата и время прогона:** `2026-12-26T02:45:20+07:00` (`2026-12-25T19:45:20.420Z`)
- **Платформа:** macOS (`darwin`)
- **Проверенные браузеры и версии:**
  - **Google Chrome** (Chromium/Blink): `159.0.8154.113` — полный прогон (`VIS`, `INT`, `BND`, `RSP`, `A11Y` + `axe-core` Light/Dark, контраст WCAG 1.4.3, rAF, `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12, `LOG`), `deviceScaleFactor: 2`
  - **Mozilla Firefox** (Gecko): `162.0.1` — Light, Dark, RTL, `INT` (`tag`/`#trailing`), `RSP` (`375×812`, `320×568`), `LOG`
  - **WebKit**: `27.2` — Light, Dark, RTL, `INT` (`tag`/`#trailing`), `RSP` (`375×812`, `320×568`), `LOG`
  - **iOS Simulator / Mobile Safari:** `xcrun simctl` недоступен в окружении (`unable to find utility "simctl", not a developer tool or in PATH`); проверка на реальном/эмулированном iOS Simulator не выполнялась.
- **Тестовый скрипт:** [pw_Group.mjs](file:///Users/tung/.gemini/antigravity/brain/1ca3a4f4-cb0a-49b0-ba53-91654af8315a/scratch/pw_Group.mjs) (Playwright + `axe-core`)
- **Покрытие демо-страницы:** `DemoGroupPage.vue` полностью покрывает публичный контракт `D1Group` (полная анатомия, полиморфные `tag`/`tagHeader`, `labelId`/`descriptionId`, иконки строкой/объектом/`null`, `iconTurn`/`iconHide`/`iconDir`/`iconPalette`/`iconAttrs`/`selected`/`captionDecorative`, `headerAttrs` включая fallback `labelId`, все 6 слотов `#headline`/`#label`/`#caption`/`#trailing`/`#description`/`#default`, составные интеграции `D1Badge`/`D1Bleed`/`D1Alert`, контекст `area`, a11y, границы, Unicode/emoji/XSS, узкий контейнер `260px`, `v-if` lifecycle). Правки в `DemoGroupPage.vue` не потребовались (`needs_demo_rebuild: false`).
- **Сводка результатов (`25` тест-кейсов):**
  - `✅` Пройдено: **22**
  - `⚠️` Предупреждение / замечание обёртки: **3** (`TC-A11Y-001`, `TC-A11Y-002`, `TC-A11Y-003`)
  - `❌` Провалено: **0**
  - `⏭️` Пропущено: **0**
- **Итоговый вывод:** `0` дефектов `P0`–`P3` в самом компоненте `Group` / `D1Group`. Все скриншоты визуально проверены — наложений, обрезаний, «сломанных» иконок или нечитаемого текста не обнаружено.

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Полная анатомия `D1Group` в Light теме (`Chrome`, `Firefox`, `WebKit`, `1440×900`) | ✅ | `rootTag=DIV`, `labelTag=H4` (`Two-Factor Authentication`), есть `body`, `headline`, `header`, `description`, `icon`; `display: flex`, `flex-direction: column`, `gap: 12px`, `description font-size: 14px`. Отображается идентично и чисто во всех 3 движках. | ![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-full-closeup.png) ![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-light-1440x900.png) |
| `TC-VIS-002` | Отображение в Dark теме (`.d1-dark`, `Chrome`, `Firefox`, `WebKit`, `1440×900`) | ✅ | Все уровни иерархии читаемы на `rgb(30, 41, 59)`: `headline` `rgba(191,219,254,0.92)` (`8.96:1`), `label` `rgba(248,250,252,0.8)` (`9.44:1`), `caption`/`description` `rgba(248,250,252,0.64)` (`6.64:1`). | ![TC-VIS-002 Chrome Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png) ![TC-VIS-002 WebKit Dark](./screenshots/TC-VIS-002-webkit-dark-1440x900.png) |
| `TC-VIS-003` | Направление RTL и зеркалирование `iconDir` (`Chrome`, `Firefox`, `WebKit`, `1440×900`) | ✅ | `dir="rtl"`: иконка `arrow_forward` получает `d1-icon--dir` и `transform: matrix(-1, 0, 0, 1, 0, 0)` (стрелка зеркалирована `←`), слоты `#trailing` корректно выстраиваются слева. `docOverflow=0` в Chrome, Firefox и WebKit. | ![TC-VIS-003 RTL full](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png) ![TC-VIS-003 RTL icon](./screenshots/TC-VIS-003-chrome-rtl-icon-closeup.png) |
| `TC-VIS-004` | Палитра `.d1-palette--blue`, `iconAttrs`/`headerAttrs`, объектная иконка и `icon=null` (`Chrome`) | ✅ | `headerExtraClass=true`, `groupIconDataAttr=true`, `hasPaletteParent=true`, объектная иконка рендерит `star`/`favorite`, при `icon=null` `nullIconCount=0`. | — |
| `TC-VIS-005` | Все слоты (`#headline`, `#label`, `#caption`, `#trailing`, `#description`, `#default`) и составные интеграции (`D1Badge`, `D1Bleed`, `D1Alert`) (`Chrome`) | ✅ | Все 6 слотов отрендерены без наложений; `D1Badge` аккуратно выровнен в `#trailing`, `D1Alert` внутри `D1Bleed` чисто растянут до краёв контейнера. | ![TC-VIS-005 Slots](./screenshots/TC-VIS-005-chrome-slots-closeup.png) ![TC-VIS-005 Compound](./screenshots/TC-VIS-005-chrome-compound-closeup.png) |

### INT — Функциональное поведение и интерактивные состояния

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Реактивная смена `tag` (`div`/`section`/`article`/`aside`) и `tagHeader` (`h1`..`h6`) (`Chrome`, `Firefox`, `WebKit`) | ✅ | Chrome: все переходы `section→article→aside→div` и `h1→h2→h3→h5→h6→h4` совпали с ожидаемыми тегами. Firefox: `section` ✅. WebKit: `article` ✅. | — |
| `TC-INT-002` | Переключение флагов иконки (`iconTurn`, `iconHide`, `iconDir`, `iconPalette`), `selected` и `captionDecorative` (`Chrome`) | ✅ | Классы `d1-icon--turn`, `d1-icon--hide`, `d1-icon--dir`, `d1-icon--asPalette` корректно добавляются/удаляются; `caption` переключает `aria-hidden` (`"true"` ↔ `null`); при `selected=true` после завершения анимации `star` скрыт (`opacity: 0`), `favorite` видим (`opacity: 1`). | ![TC-INT-002 Selected](./screenshots/TC-INT-002-chrome-selected-icon.png) |
| `TC-INT-003` | Интерактивная кнопка в слоте `#trailing` — мышь, `Enter`, `Space` (`Chrome`, `Firefox`, `WebKit`) | ✅ | Chrome: `actionClicks` прошёл `0 → 1 (click) → 2 (Enter) → 3 (Space)`. Firefox: `actionClicks: 1` ✅. WebKit: `actionClicks: 1` ✅. | — |
| `TC-INT-004` | Каскадирование контекста `area` (`group` ↔ `compact`) (`Chrome`) | ✅ | Исходно: trailing `#header`, body `#group`. После `area = compact`: trailing остался `#header`, body переключился на `#compact`. После возврата: `#group`. | — |
| `TC-INT-005` | rAF-проверка анимации `iconTurn` (`Chrome`) | ✅ | CSS-переход `0.15s` выполняется на дочернем элементе `.d1-icon > span` (`rotate: none → 180deg`). `43` кадра без `NaN` и скачков размеров (`18×18px`). | — |
| `TC-INT-006` | Жизненный цикл `v-if` Unmount → Mount (`Chrome`) | ✅ | Количество элементов: `1 → 0 → 1`. После повторного монтирования `aria-labelledby="ui-10103"` и `aria-describedby="ui-10104"` указывают на существующие узлы DOM (`lbExists=true`, `dbExists=true`). | — |

### BND — Граничные значения, отказоустойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустой, пробельный и body-only `D1Group` (`Chrome`) | ✅ | Во всех трёх кейсах `hasBody=false` (пустая обёртка `.d1-group__body` не рендерится); у пустого `D1Group` отсутствуют `aria-labelledby`/`aria-describedby`. | — |
| `TC-BND-002` | Числовой `0`, отрицательные/дробные числа и 1-символьный `label` (`Chrome`) | ✅ | `zeroTexts`: `headline="0"`, `label="0"`, `caption="0"`, `description="0"`. `numTexts`: `headline="-42"`, `label="A"`, `caption="99.95"`, `description="-12.5"`. | — |
| `TC-BND-003` | Unicode/Tiếng Việt/кириллица/🚀, длинная неразрывная строка и узкий контейнер `260px` (`Chrome`) | ✅ | `unicodeScrollMinusClient=0`, `narrowScrollMinusClient=0` (`width=226px`). Перенос `wrapAnywhere` работает чисто без обрезаний. | ![TC-BND-003 Narrow](./screenshots/TC-BND-003-chrome-narrow.png) ![TC-BND-003 Unicode/XSS](./screenshots/TC-BND-003-chrome-unicode-xss.png) |
| `TC-BND-004` | XSS-экранирование (`Chrome`, `Firefox`, `WebKit`) | ✅ | `scriptCount=0`, `imgCount=0`, `dialogs=0` во всех 3 браузерах; описание выводит буквальную строку `<script>alert('xss')</script> — <img src=x onerror=alert(1)>`. | ![TC-BND-003 Unicode/XSS](./screenshots/TC-BND-003-chrome-unicode-xss.png) |

### RSP — Адаптивность и поведение на разных ширинах

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024` (`Chrome`) | ✅ | `docOverflow=0` на всех 4 ширинах. На `768×1024` у `demo-group-compound` зафиксировано ожидаемое `scrollWidth - clientWidth = 16px` из-за отрицательных отступов вложенного `D1Bleed` (выравнивание по краю карточки без обрезания). | — |
| `TC-RSP-002` | Мобильный Reflow `375×812` и `320×568` (WCAG 1.4.10, `Chrome`, `Firefox`, `WebKit`) | ✅ | `docOverflow=0` на `375×812` и `320×568` во всех 3 браузерах. Единственное локальное смещение `12px` в `demo-group-compound` обусловлено вложенным `D1Bleed`; контент, кнопки и длинные строки переносятся чисто. | ![TC-RSP-001 375x812](./screenshots/TC-RSP-001-chrome-375x812.png) ![TC-RSP-002 320x568](./screenshots/TC-RSP-002-chrome-320x568.png) |

### A11Y — Доступность и инклюзивное взаимодействие

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `axe-core` в Light теме (`Chrome`, `1440×900`) | ⚠️ | **0 собственных нарушений `D1Group`**. Зафиксированы только замечания обёртки демо-страницы: `heading-order` (`moderate`, `h4` внутри `D1Page` `h1`) и `document-title` (`serious`, пустой `<title>` в `packages/demo/index.html`). Контраст Light: `headline` `7.21:1`, `label` `11.65:1`, `caption`/`description` `6.27:1` (все ≥ `4.5:1`). | — |
| `TC-A11Y-002` | `axe-core` и контраст WCAG 1.4.3 в Dark теме (`Chrome`, `1440×900`) | ⚠️ | **0 собственных нарушений `D1Group`**, 0 нарушений контраста (`headline` `8.96:1`, `label` `9.44:1`, `caption`/`description` `6.64:1`). Те же 2 замечания обёртки (`heading-order`, `document-title`). | — |
| `TC-A11Y-003` | WAI-ARIA семантика, `aria-labelledby`, `aria-describedby` и отсутствие висячих ID (`Chrome`) | ⚠️ | `danglingAria=[]` (0 висячих ID по всем 25 `.d1-group`). `demo-group-a11y` (`SECTION`, `role="region"`) и `demo-group-a11y-header-attrs` (`headerAttrs.labelId` fallback) валидны. Наблюдение для общего `Block.ts`: 23 экземпляра с дефолтным тегом `<div>` несут `aria-labelledby` без явного `role` (`generic` по WAI-ARIA 1.2). | — |
| `TC-A11Y-004` | Навигация клавиатурой (`Tab`), `:focus-visible` и размер целей ≥ `24×24px` (WCAG 2.5.8, `Chrome`) | ✅ | `Tab` перемещает фокус с `Header Action` на `Body Action`; видимое кольцо `outline: 4px solid rgba(30, 64, 175, 0.72)`; `smallTargets=[]` (все цели ≥ `24×24px`). | — |
| `TC-A11Y-005` | `prefers-reduced-motion: reduce`, `forced-colors: active` и WCAG 1.4.12 Text Spacing (`Chrome`) | ✅ | `reducedMotion`: `transitionDuration="0s"`. `forced-colors`: структура, заголовки и рамка фокуса хорошо различимы. WCAG 1.4.12: `docOverflow=0`, `maxGroupOverflow=0`. | ![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png) |

### LOG — Здоровье рантайма, события и сеть

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, `pageerror` и сеть — Google Chrome | ✅ | `consoleErrors=0`, `consoleWarnings=0`, `pageErrors=0`, `failedRequests=0`, `httpErrors=0`, `dialogs=0`. | — |
| `TC-LOG-002` | Консоль, `pageerror` и сеть — Mozilla Firefox | ✅ | `consoleErrors=0`, `consoleWarnings=0`, `pageErrors=0`, `failedRequests=0`, `httpErrors=0`, `dialogs=0` (известная особенность Quirks Mode относится к `packages/demo/index.html`, не к `Group`). | — |
| `TC-LOG-003` | Консоль, `pageerror` и сеть — WebKit | ✅ | `consoleErrors=0`, `consoleWarnings=0`, `pageErrors=0`, `failedRequests=0`, `httpErrors=0`, `dialogs=0`. | — |

---

## 3. Engineering & UX Audit

1. **Чистота компонента `Group` / `D1Group`:** визуальная и функциональная реализация полностью согласована между Chrome, Firefox и WebKit. В Light и Dark темах контраст всех текстовых элементов существенно превышает порог WCAG 1.4.3 `4.5:1` (`6.27:1`–`11.65:1` в Light, `6.64:1`–`9.44:1` в Dark).
2. **Семантика обёртки и `axe-core`:**
   - В `packages/demo/index.html` отсутствует непустой `<title>` (`document-title` на `<html>`), а `D1Group` (`h4`) внутри `D1Page` (`h1`) вызывает ожидаемый `heading-order` на оболочке демо-страницы.
   - В `packages/constructor/src/constructors/Block/Block.ts` (общий базовый класс) дефолтный `<div>` получает `aria-labelledby` без явного `role="group"` / `role="region"`. `axe-core` не помечает это как нарушение в текущей конфигурации, однако рекомендация из `code_review_Group_entity.md` остаётся актуальной для дальнейшей оценки на уровне `Block`.
3. **Поведение вложенных компонентов (не дефекты `Group`):**
   - В `demo-group-compound` отрицательные горизонтальные отступы `D1Bleed` дают ожидаемые `16px` (`768px`) / `12px` (`375px`/`320px`) в `scrollWidth - clientWidth` самого `D1Group`, при этом `document.documentElement.scrollWidth === window.innerWidth`.
   - На скриншоте `TC-A11Y-004-chrome-forced-colors.png` заполненная кнопка `D1Button` (`area = group`) не имеет видимой рамки в режиме `forced-colors` (особенность стилей `D1Button`, не `D1Group`).
   - Промежуточный кадр переключения иконки `star ↔ favorite` в `D1Icon` (`animationType--type2`) показал ожидаемый кросс-фейд; через `600ms` иконка полностью стабилизируется (`star` `opacity: 0`, `favorite` `opacity: 1`).
4. **Ограничения окружения:** `xcrun simctl` недоступен — тестирование на iOS Simulator / Mobile Safari не выполнялось.

---

## 4. Active Failure & Regression Log

Активных провалов (`❌`) и открытых дефектов `P0`–`P3` в `Group`, `D1Group` и `DemoGroupPage.vue` нет.

| ID | Тип | Статус | Описание |
| --- | --- | --- | --- |
| `NOTE-DEMO-001` | Обёртка демо | ⚠️ Info | `packages/demo/index.html`: отсутствует `<title>`, Quirks Mode notice в Firefox, `heading-order` (`D1Page` `h1` → `D1Group` `h4`). |
| `NOTE-SHARED-001` | Архитектурное замечание (`Block.ts`) | ⚠️ Info | `packages/constructor/src/constructors/Block/Block.ts`: 23 экземпляра `<div>` с `aria-labelledby` без явного `role` (см. [code_review_Group_entity.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Group/code_review_Group_entity.md)). |
