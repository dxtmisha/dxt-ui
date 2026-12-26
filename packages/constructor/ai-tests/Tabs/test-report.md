# Отчёт о визуальном и функциональном тестировании: `Tabs` (`D1Tabs`)

## 1. Executive Summary

- **Целевой компонент:** `D1Tabs` ([D1Tabs.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Tabs/D1Tabs.vue)) ← `Tabs` ([Tabs.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tabs/Tabs.ts), [TabsDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tabs/TabsDesign.tsx), [TabsSelected.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tabs/TabsSelected.ts))
- **URL стенда:** `http://127.0.0.1:4175/component-tabs` ([DemoTabsPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTabsPage.vue))
- **Дата и время прогона (Stage 4 Regression):** `2026-12-26T03:31:46+07:00` (`macOS`, после фикса `overflow-x: clip` в `MotionAxis/style.scss` и повторной проверки code review `Tabs`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, + `axe-core` + `requestAnimationFrame` + `reduced-motion` + `forced-colors`)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении (`xcrun: error: unable to find utility "simctl", not a developer tool or in PATH`), поэтому проверка в iOS Simulator не выполнялась.
- **Скрипт прогона:** `/Users/tung/.gemini/antigravity/brain/02dd3d1b-e4f8-4cb1-bd4f-c0abfad04d77/scratch/pw_Tabs.mjs` (вынесен за пределы репозитория)
- **Code Review Re-Check (Stage 4):**
  - Изменённые файлы (`Tabs.ts`, `TabsDesign.tsx`, `TabsSelected.ts`) повторно проверены — Grade **A**, `0` открытых P0–P3 дефектов в `Tabs`.
  - `npx vitest run src/constructors/Tabs` (в `packages/constructor`): **16 passed (16), 96 passed (96), 0 warnings, 0 errors**.
  - `npx eslint` на `Tabs/*`, `D1Tabs.vue`, `D1Tabs/props.ts`, `DemoTabsPage.vue`: **exit code 0, 0 ошибок, 0 предупреждений**.
- **Покрытие демо-стенда:** `DemoTabsPage.vue` покрывает полный публичный контракт (`v-model:selected`, внешние кнопки, иконки, бейджи, `disabled`/`readonly`/`loading`/`D1Skeleton`, `keyValue`/`keyLabel` с числовым `0`, объектный конфиг `tabs`, `palette`, `adaptive: 'iconAlways'`, `divider: false`, `tag: 'span'`, `horizontalScrollAlign`/`Bleed`, `MotionAxis` `x`/`y`/`z`/`next`/`back`/`animationHeight`, динамические слоты, события и `expose`, 10 вкладок, `inDom`/`inDomSlide`, граничные значения/Unicode/XSS, пустой `tabs=[]`, `v-if` mount/unmount, приоритет `tabsNavigationAttrs` над `tabs`). Изменения в `DemoTabsPage.vue` не потребовались.
- **Покрытие и итог:** **23 кейса выполнены** (**`21 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **`0 ❌`** во всех 3 браузерах! Ранее открытый `[FAIL-1]` (`TC-INT-007`) **полностью закрыт**: `overflow-x: clip` под `&--axis--x` в [MotionAxis/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MotionAxis/style.scss) применён ко всем 16 контейнерам `.d1-motionAxis--axis--x`, и покадровый `requestAnimationFrame`-замер во всех 3 движках подтвердил `maxDocSW: 1440 === clientWidth: 1440` (`overflowDuringAnimation: false`).
  - Внутри самого `D1Tabs` **`0` нарушений `axe-core`** в Light и Dark темах.
  - **`2 ⚠️`:** `TC-INT-006` (известное ограничение контракта `P3`: `expose.getValue()`/`getDetail()` возвращают `undefined` → `{}` из-за `EventClickInclude(undefined, undefined, this.emits)` в `Tabs.ts`) и `TC-A11Y-001` (предсуществующие замечания оболочки демо: `document-title` на `html` и `heading-order` на `#ui-10007`; в самом `D1Tabs` нарушений `0`).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все 18 `tablist` / 60 вкладок / 19 `tabpanel` / 18 `d1-motionAxis` отображаются без наложений и обрезки; `overflow: false` (`1440/1440`) во всех 3 движках; `hasBackDirection`, `hasEmptyTabs`, `hasPriorityTabs` = `true`. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Все поверхности, индикаторы, разделители, тексты и `disabled`-вкладки читаемы во всех 3 движках (`overflow: false`, `1440/1440`). | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Порядок вкладок зеркалирован справа налево, иконки и `tabpanel` выровнены, `overflow: false` (`1440/1440`) во всех 3 движках. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Палитры (`blue`, `emerald`), `adaptive: 'iconAlways'`, `divider: false`, `tag: 'span'` (Chrome) | ✅ | Палитры корректно окрашивают индикаторы и бейджи, `iconAlways` скрывает подписи оставляя иконки, `divider: false` убирает линию, `tag: 'span'` работает чисто. | `![TC-VIS-004 Variants](./screenshots/TC-VIS-004-chrome-variants-closeup.png)` |
| `TC-VIS-005` | Состояния (`disabled`, `readonly`, `loading`, `skeleton`) (Chrome) | ✅ | `Active`, приглушённый `Disabled`, `Readonly`, спиннер `Loading`, `Ready` и `D1Skeleton` визуально различимы; кнопка `Toggle Skeleton` переключает состояние (`Skeleton Active: false`). | `![TC-VIS-005 States](./screenshots/TC-VIS-005-chrome-states-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Клик по вкладкам и внешнее управление `v-model:selected` (Chrome / Firefox / WebKit) | ✅ | `Search` → `search`, `Reports` → `reports`, кнопки `Select Overview`/`Select Search` синхронизируют `aria-selected="true"`, `DemoValue` и видимую панель (`"Search results panel with a numeric badge indicator on the tab trigger."`) во всех 3 движках. | — |
| `TC-INT-002` | Защищённые состояния (`disabled`, `readonly`, `loading`) (Chrome / Firefox / WebKit) | ✅ | Клики по `Disabled`, `Readonly` и `Loading` (`force: true`) блокируют переключение (`Selected State Tab: active`, `Click Handler Count: 0`). Клик по `Ready` переключает на `ready` (`Click Handler Count: 1`) во всех 3 движках. | — |
| `TC-INT-003` | Пользовательские ключи (`keyValue`/`keyLabel`) с числовым `0` (Chrome / Firefox / WebKit) | ✅ | Начальное значение `0` выбирает первую вкладку (`aria-selected="true"`), переключение `0 → 1 → 2 → 0` и текст панели работают во всех 3 движках. | — |
| `TC-INT-004` | Покадровая проверка `MotionAxis` (`x`, `y`, `z`, `next`/`back`, `animationHeight`, прерывание, Chrome) | ✅ | `55` rAF-кадров (`minHeight: 40px`, `maxHeight: 88px`), активный класс `d1-motionAxis--move`, `maxDocScrollWidth: 1440 === clientWidth: 1440`, прерывание на `60ms` завершается чисто (`previousRemaining: 0`, финальный текст `"Summary slide returning to compact height."`). `direction: 'back'`: `maxDocSW: 1440`, `overflow: false`. | `![TC-INT-004 Motion](./screenshots/TC-INT-004-chrome-motion-mid.png)` |
| `TC-INT-005` | Динамические слоты (`Add Tab` / `Remove Last Tab`) (Chrome / Firefox / WebKit) | ✅ | `2 → 3 (dyn-3) → 4 (dyn-4) → 3 (dyn-1)` без ошибок во всех 3 движках. | — |
| `TC-INT-006` | События (`click`, `clickLite`, `update:selected`, `motionAxis`) и `expose` (`getValue`/`getDetail`) (Chrome / Firefox / WebKit) | ⚠️ | `motionAxis` эмитируется корректно (`{"type":"end","selected":"second","active":"second"}`, затем `third`) во всех 3 движках. Вызов `getValue()`/`getDetail()` возвращает `undefined` (`Expose Output: {}`), так как `Tabs.ts` создаёт `EventClickInclude(undefined, undefined, this.emits)` (задокументировано в `code_review_Tabs_entity.md`). | — |
| `TC-INT-007` | Горизонтальная прокрутка (10 вкладок) и переключение на `Travel` с rAF-замером overflow (Chrome / Firefox / WebKit) | ✅ | **Регрессия пройдена (фикс подтверждён):** `travelAriaSelected: "true"`, `axisOverflowX: "clip"` на всех `16` `.d1-motionAxis--axis--x`. Chrome (`55` кадров), Firefox (`56` кадров) и WebKit (`57` кадров): **`maxDocSW: 1440 === clientWidth: 1440`, `overflowDuringAnimation: false`, `finalOverflow: false`**. | `![TC-INT-007 Travel](./screenshots/TC-INT-007-chrome-scroll-after-travel.png)` |
| `TC-INT-008` | Приоритет `tabsNavigationAttrs` над `tabs` (Chrome / Firefox / WebKit) | ✅ | Отображаются `["Override First", "Override Second"]`, первая вкладка активна (`aria-selected="true"`), видна панель `"tabsNavigationAttrs.list and keyValue take precedence over tabs."` во всех 3 движках. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Граничные значения (`'0'`, `'A'`, длинное неразрывное слово в `280px`, Unicode/emoji) (Chrome / Firefox / WebKit) | ✅ | Все значения кликабельны, кириллица/вьетнамский/emoji отображаются чисто, длинное слово в панели безопасно переносится (`overflow: false`, `1440/1440` во всех 3 движках). | `![TC-BND-001 Boundary](./screenshots/TC-BND-001-chrome-boundary-closeup.png)` |
| `TC-BND-002` | XSS-безопасность (`<img src=x onerror=alert(1)>`) (Chrome / Firefox / WebKit) | ✅ | Строка отображается буквально (`"<img src=x onerror=alert(1)> rendered safely as text."`), `injectedImgCount: 0`, `dialogTriggered: false` во всех 3 движках. | — |
| `TC-BND-003` | Пустой список `tabs=[]` и жизненный цикл `v-if` unmount/remount (Chrome / Firefox / WebKit) | ✅ | `emptyTabsExists: true`, `0` ошибок; после unmount `count: 0`, после remount `count: 1`, значение `selectedBoundary: "xss"` сохранено во всех 3 движках. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `overflow: false` на всех 5 разрешениях во всех 3 движках (`scrollWidth === clientWidth`). | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth: 320 === clientWidth: 320`, `overflow: false`. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA & WAI-ARIA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ⚠️ | **`0` нарушений внутри `D1Tabs`** в обеих темах (`tabsViolations: []`). Вне компонента зафиксированы только предсуществующие замечания оболочки демо: `document-title` (`html` в `packages/demo/index.html`) и `heading-order` (`#ui-10007`, `h4` внутри `h1`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: активная/неактивная вкладка и панель **`11.65:1`** (`rgba(2, 6, 23, 0.8)` на `rgb(255, 255, 255)`). Dark: **`9.44:1`** (`rgba(248, 250, 252, 0.8)` на `rgb(30, 41, 59)`). Все ≥ `4.5:1`. | — |
| `TC-A11Y-003` | ARIA, клавиатурная навигация (`Arrows`/`Home`/`End`/`Enter`/`Space` + RTL-инверсия), `:focus-visible`, цели ≥ `24×24px` (Chrome / Firefox / WebKit) | ✅ | `role="tablist"`, `aria-orientation="horizontal"`, `tabindex="0"`, `19/19` `tabpanel` связаны через `aria-labelledby`, цели `114–142 × 40px` (`>= 24×24px`), `:focus-visible` (`4px solid rgba(30, 64, 175, 0.72)`). `ArrowRight` → `activeDescendant: ui-10012-2-search`, `End`+`Enter` → `reports`, `Home`+`Space` → `overview`; в RTL `ArrowLeft`+`Enter` → `search` во всех 3 движках. | `![TC-A11Y-003 Focus](./screenshots/TC-A11Y-003-chrome-focus-visible.png)` |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 (`640px`, Chrome) | ✅ | При `reduced-motion: reduce`: `slideTransitionDuration: "0.0001s"`, `tabBeforeTransitionProperty: "none"`. В `forced-colors: active` активная вкладка визуально отчётливо подчёркнута нижним индикатором на псевдоэлементе (на самой кнопке `borderBottomStyle: "none"`, `outlineStyle: "none"`, проверено на скриншоте). При text spacing на `640px`: `overflow: false` (`640/640`). | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | **`0` console errors, `0` console warnings, `0` page errors, `0` failed requests** во всех 3 браузерах (Google Chrome 159.0.8154.113, Mozilla Firefox 162.0.1, WebKit 27.2). | — |

---

## 3. Engineering & UX Audit

- **Визуальная консистентность:** Все скриншоты (Chrome Light/Dark/RTL/Variants/States/Motion/Travel/Boundary/Focus/375px/320px/Forced Colors, а также Firefox Light и WebKit Light) визуально проверены — наложений, обрезки текста, сломанных иконок и сдвигов макета нет.
- **Подтверждённое исправление overflow:** Фикс `overflow-x: clip` под `&--axis--x` в `MotionAxis/style.scss` применён ко всем 16 контейнерам `d1-motionAxis--axis--x` и полностью устранил транзиентный горизонтальный скроллбар при X-переключении слайдов во всех 3 движках (`maxDocSW: 1440` при `55–57` rAF-кадрах).
- **Клавиатура, контраст и доступность:** WAI-ARIA семантика (`tablist`/`tab`/`tabpanel` + `19/19` `aria-labelledby`), `ArrowLeft`/`ArrowRight` (с RTL-инверсией), `Home`/`End`, `Enter`/`Space`, `:focus-visible` `4px solid`, контраст `11.65:1` / `9.44:1`, `reduced-motion` (`0.0001s`), `forced-colors` и `320px` reflow соответствуют WCAG 2.2 AA.
- **Непроверенные среды:** iOS Simulator (`xcrun simctl`) недоступен в текущем окружении.

---

## 4. Active Failure & Regression Log

- **Активных дефектов (`❌`) нет.**
- **Закрытые дефекты:**
  - **✅ `[FAIL-1]` `TC-INT-007` (`P2`, закрыт `2026-12-26T03:31:46+07:00`):** ранее во время X-анимации `MotionAxis` страница временно получала горизонтальный overflow (`1488px` в Chrome, `1487px` в WebKit). После добавления `overflow-x: clip` в `packages/constructor/src/constructors/MotionAxis/style.scss` и пересборки `overflowDuringAnimation: false` (`maxDocSW: 1440 === clientWidth: 1440`) подтверждено во всех 3 движках (Chrome `55` кадров, Firefox `56` кадров, WebKit `57` кадров), а также для `direction: 'back'` и `animationHeight: true` в Chrome.

- **Остаточные межконструкторные улучшения (`shared_fixes_needed`, не блокируют `Tabs`):**
  1. `packages/constructor/src/constructors/MotionAxis/basicTypes.ts` + `MotionAxisInclude.ts`: расширить тип `selected` до `ListSelectedList` при пересечении с `TabsPropsBasic`.
  2. `packages/constructor/src/constructors/TabsNavigation/TabsNavigationDesignAbstract.tsx`: добавить `aria-controls="<tabpanelId>"` в пару к `aria-labelledby` на `role="tabpanel"`.
