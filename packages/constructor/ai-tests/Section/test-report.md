# Отчёт о визуальном и функциональном тестировании: `Section` (`D1Section`)

## 1. Executive Summary

- **Целевой компонент:** `D1Section` ([D1Section.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Section/D1Section.vue)) ← `Section` ([Section.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Section/Section.ts), [SectionDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Section/SectionDesign.tsx), [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Section/props.ts), [types.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Section/types.ts)) ← `Block` ([Block.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Block/Block.ts), [BlockDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Block/BlockDesign.tsx))
- **URL стенда:** `http://127.0.0.1:4175/component-section` ([DemoSectionPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoSectionPage.vue))
- **Дата и время прогона:** `2026-12-26T02:45:32+07:00` (`macOS`, временный скрипт Playwright: `/Users/tung/.gemini/antigravity/brain/1069a6d1-94d2-4b36-a2fb-f8b4433b6494/scratch/pw_Section.mjs`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, полный прогон + `axe-core` + контраст WCAG 1.4.3 + rAF-замер `iconTurn` + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12 + рефлоу `320×568`)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright, ключевые сценарии, Light/Dark/RTL, адаптивность `1920×1080`..`375×812`, логи)
  - WebKit `27.2` (Playwright, ключевые сценарии, Light/Dark/RTL, адаптивность `1920×1080`..`375×812`, логи)
  - *Примечание по iOS Simulator:* утилита `xcrun simctl` / iOS Simulator недоступны в текущем окружении (`xcrun: error: unable to find utility "simctl"`), поэтому проверка в iOS Simulator не выполнялась.
- **Тестовое покрытие демо-стенда:** `DemoSectionPage.vue` полностью покрывает публичный контракт `D1Section` (анатомия `headline`/`header`/`caption`/`description`/`icon`/`default`, реактивные `tag` и `tagHeader`, `labelId`/`descriptionId`, `captionDecorative`, `icon`, `iconActive`, `iconTurn`, `iconHide`, `iconDir`, `iconPalette`, `iconAttrs`, `selected`, `icon=null`, `headerAttrs`, все 6 слотов `#headline`/`#label`/`#caption`/`#trailing`/`#description`/`#default`, составная интеграция с `D1Badge` и `D1Block`, каскадный контекст `area`, `role="region"` и клавиатурный порядок фокуса, пустые/whitespace/body-only/нулевые/отрицательные/Unicode/XSS/узкий `280px` сценарии и `v-if` lifecycle). Правки в `DemoSectionPage.vue` и исходный код компонента не потребовались.
- **Итог прогона:** **20 кейсов выполнено** (**`19 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **0 дефектов** внутри `Section` / `D1Section`, **0 нарушений `axe-core`** внутри `D1Section` в Light и Dark темах, **0 ошибок консоли / `pageerror` / failed-запросов** во всех 3 движках.
  - **Единственное предупреждение (`1 ⚠️`, `TC-A11Y-001`):** относится исключительно к обёртке демо-страницы (`heading-order` от `D1Group` `h4` внутри `D1Page` `h1` и пустой `<title>` в `packages/demo/index.html`).
  - Редактируемых полей ввода (`<input>`, `<textarea>`, `contenteditable`) и бэкенд-запросов у `Section` нет, поэтому CDP IME и эмуляция API не применяются.

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все 18 `.d1-section` без переполнения (`docOverflow: false`, `overflowingSections: []`). `[data-testid="demo-section-full"]`: `<section>`, `h2` (`User Profile Settings`), `gap: 20px`, `display: flex`, `flex-direction: column`, `PROFILE`, `Auto-saved`, `aria-labelledby="ui-10009"`, `aria-describedby="ui-10010"` (обе цели существуют). | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` `![TC-VIS-001 Closeup](./screenshots/TC-VIS-001-chrome-full-closeup.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `docOverflow: false` во всех 3 движках; в `.d1-dark` все поверхности (`rgb(30, 41, 59)`), тексты (`headline`, `label`, `caption`, `description`), иконки и границы чётко читаемы. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `docOverflow: false` во всех 3 движках; `headline`, иконка, `label`, `caption`, `#trailing` (`Configure`, `D1Badge`, `Header Action`) и `description` корректно отзеркалены без наложений. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` `![TC-VIS-003 RTL Closeup](./screenshots/TC-VIS-003-chrome-rtl-closeup.png)` |
| `TC-VIS-004` | Все 6 слотов (`#headline`, `#label`, `#caption`, `#trailing`, `#description`, `#default`) и составная интеграция с `D1Badge`/`D1Block` (Chrome) | ✅ | Отрендерены `SLOT HEADLINE`, `Slot-Only Header Label`, `Slot Caption`, кнопка `Configure`, описание и `default`-текст; `Connected Services` отображает `D1Badge` (`"2"`) и вложенный `.d1-block`. | `![TC-VIS-004 Slots](./screenshots/TC-VIS-004-chrome-slots-closeup.png)` |
| `TC-VIS-005` | Иконки, `headerAttrs`, `caption-decorative`, `icon=null` и `selected` (Chrome) | ✅ | `demo-section-header-extra` применён к шапке; `[data-section-icon="shield"]` присутствует; `(active)` имеет `aria-hidden="true"`; `Null Icon Section` содержит `0` `.d1-icon`; при `selected` `star` сменяется на `favorite`. | `![TC-VIS-005 Icons](./screenshots/TC-VIS-005-chrome-icons-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Полиморфные `tag` (`section`/`div`/`article`/`aside`) и `tagHeader` (`h1`..`h6`) (Chrome / Firefox / WebKit) | ✅ | Все 3 движка: `tag` синхронно меняет `tagName` (`div`, `article`, `aside`, `section`); `tagHeader` меняет заголовок (`h1`, `h3`, `h4`, `h5`, `h6`, `h2`); `aria-labelledby="demo-section-custom-label-id"` и `aria-describedby="demo-section-custom-desc-id"` сохраняются на всех шагах. | — |
| `TC-INT-002` | Состояния иконки (`iconTurn`, `iconHide`, `selected`) и rAF-анимация поворота (Chrome / Firefox / WebKit) | ✅ | `iconTurn` добавляет `.d1-icon--turn` и плавно поворачивает дочерний `.d1-image--turn` (`0deg → 180deg`, `transitionDuration: 0.15s`); `iconHide` добавляет `.d1-icon--hide` и применяет `clip-path: inset(0px 100% 0px 0px)`; `Toggle Selected` переключает `opacity` с `star` (`1 → 0`) на `favorite` (`0 → 1`). | — |
| `TC-INT-003` | Каскадный контекст `area` (`section` vs `compact`) и изоляция `#trailing` (`#header`) (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: исходно `trailing: #header`, `body: #section`; после `area = compact` → `body: #compact`, `trailing` остаётся `#header`; после восстановления → `body: #section`. | — |
| `TC-INT-004` | Клик по кнопке в слоте `#trailing` (`Configure`) (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `actionClicks: 0` → два клика → `actionClicks: 2`. | — |

### BND — Граничные значения, устойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Пустая секция, whitespace-пропсы и body-only (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `empty` (`<section>`, `hasBody: false`, `aria-labelledby: null`, `aria-describedby: null`); `whitespace` (`hasBody: false`, контент `default` отображается); `body-only` (`hasBody: false`). | — |
| `TC-BND-002` | Граничные числа (`0`, `-42`, `A`, `99.95`, `-12.5`), Unicode, длинная неразрывная строка и `280px` (Chrome / Firefox / WebKit) | ✅ | Все значения (`0`/`0`/`0`/`0`, `-42`/`A`/`99.95`/`-12.5`) и Unicode (`Tiếng Việt`, `Кириллица`, `🚀`) отрендерены корректно; `narrow-box` (`280px`, внутренняя секция `246px` / `254px` на `320px`) без переполнения (`overflow: false`). | `![TC-BND-002 Narrow](./screenshots/TC-BND-002-chrome-narrow-closeup.png)` `![TC-BND-002 Unicode](./screenshots/TC-BND-002-chrome-unicode-closeup.png)` |
| `TC-BND-003` | XSS-экранирование (Chrome) | ✅ | Строка `<script>alert('xss')</script> — <img src=x onerror=alert(1)>` отображается буквально (`literal: true`), внутри секции `0` тегов `<script>` и `0` тегов `<img>`, диалоги не вызывались. | — |
| `TC-BND-004` | Жизненный цикл `v-if` (unmount / remount) (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках: `visibleWhenUnmounted: false`, `visibleWhenRemounted: true`, `0` ошибок консоли. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `docOverflow: false` и `overflowingSections: []` на всех 5 разрешениях во всех 3 браузерах (`scrollWidth === innerWidth`). | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth=320 === clientWidth=320`, `docOverflow: false`, `overflowingSections: []`; `narrowBox` (`280px`, `right=292 <= 308`) полностью помещается в экран. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome `1440×900`) | ⚠️ | **`0` нарушений внутри `D1Section`** в Light и Dark. Вне компонента (обёртка демо-страницы) зафиксированы предсуществующие нарушения: `heading-order` (`moderate`, 8 узлов `#ui-10007`..`#ui-10085` — `D1Group` `h4` внутри `D1Page` `h1`) и `document-title` (`serious`, `html` — пустой `<title>` в `packages/demo/index.html`). | — |
| `TC-A11Y-002` | Контрастность текста WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: `headline` `7.19:1` (≥4.5), `label` (`28px`) `11.68:1` (≥3.0), `caption` `6.29:1` (≥4.5), `description` `6.29:1` (≥4.5). Dark: `headline` `8.95:1`, `label` `9.46:1`, `caption` `6.61:1`, `description` `6.61:1` (все pass). | — |
| `TC-A11Y-003` | ARIA-семантика, клавиатура `:focus-visible`, цели ≥ `24×24px` (Chrome) | ✅ | `[data-testid="demo-section-a11y"]`: `role="region"`, `aria-labelledby="demo-section-header-attrs-id"` совпадает с реальным `<h2>`; `duplicateIds: []`; `invalidAria: []`; цели `Header Action` `123×40px`, `Body Action` `1246×40px`; при `Tab`/`Shift+Tab` оба фокусируются с `:focus-visible: true` и `outline: 4px solid rgba(30, 64, 175, 0.72)`. | — |
| `TC-A11Y-004` | `prefers-reduced-motion: reduce`, `forced-colors: active` и WCAG 1.4.12 (Chrome) | ✅ | `prefers-reduced-motion: reduce` → `iconTransitionDuration: "0s"`, `iconAnimationDuration: "0s"`; `forced-colors: active` контрастен и читаем; WCAG 1.4.12 (`640px`): `scrollWidth=640 === clientWidth=640`, `docOverflow: false`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror` и сетевые запросы (Chrome / Firefox / WebKit) | ✅ | Chrome `159`: `0` errors / `0` warnings / `0` pageErrors / `0` failedRequests; Firefox `162`: `0` errors / `0` warnings / `0` pageErrors / `0` failedRequests; WebKit `27.2`: `0` errors / `0` warnings / `0` pageErrors / `0` failedRequests. (`compatMode: "CSS1Compat"`). | — |

---

## 3. Engineering & UX Audit

- **Архитектура и качество рендера `Section` / `D1Section`:** Компонент чисто разделяет ответственность (`Section extends Block`, `SectionDesign extends BlockDesign`, делегирование шапки `D1Header`). Отсутствие пустого `.d1-section__body` при пустых/whitespace-пропсах и корректное сохранение числового `0` подтверждены во всех 3 движках.
- **Типографика и контраст:** Все текстовые слои `D1Section` в обеих темах с запасом превышают пороги WCAG 1.4.3 (`6.29:1–11.68:1` в Light и `6.61:1–9.46:1` в Dark).
- **Наблюдение по внешним компонентам / демо-обёртке (не дефекты `Section`):**
  1. `packages/demo/index.html` не задаёт непустой `<title>` (`axe-core`: `document-title`).
  2. Обёртка демо-страницы использует `D1Group` (`h4`) напрямую внутри `D1Page` (`h1`), что вызывает `axe-core` `heading-order` (8 узлов вне самого `D1Section`).
  3. На ширине `320px` в секции `Area Context Container` длинное слово `Container` переносится по буквам (`Containe / r`) рядом со слотом `#trailing` (`Trailing Area: #header`) из-за строчной flex-раскладки `D1Header`; горизонтального переполнения нет (`scrollWidth === 320`).
  4. На ранее проведённом ревью кода (`code_review_Section_entity.md`) зафиксировано замечание к общему классу `packages/constructor/src/classes/DescriptionInclude.ts:38` (`slots && 'description' in slots` → `Boolean(slots?.description)`), которое на текущем демо-стенде не проявлялось, но остаётся в списке `shared_fixes_needed`.

---

## 4. Active Failure & Regression Log

- **Активных дефектов `P0`–`P3` в `Section` / `D1Section` и `DemoSectionPage.vue` не обнаружено (`0 ❌`).**
- Регрессионные перепроверки не требуются.
