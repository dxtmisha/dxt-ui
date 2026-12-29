# Код-ревью сущности: `Drawer` (Constructor + `D1Drawer`)

- **Сущность:** [packages/constructor/src/constructors/Drawer/](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer) + [packages/d1/src/components/Ui/Drawer/](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer)
- **Пофайловые отчёты:**
  - [code_review_DrawerInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Drawer/code_review_DrawerInclude.md) — `Grade B (84/100) → Grade A (100/100)`
  - [code_review_Drawer.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Drawer/code_review_Drawer.md) — `Grade A (92/100) → Grade A (100/100)`
  - [code_review_DrawerDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Drawer/code_review_DrawerDesign.md) — `Grade A (100/100) → Grade A (100/100)`
- **Зависимости:** `Modal` (`ModalAbstract`, `ModalDesignAbstract`), `Window`, `Bars`, `Actions`
- **Статус финализации:** ⏸️ **Заморожено (`Grade C — 79/100`)** — требуется решение разработчика по поведенческому `P1` (конфликт двойного `divider` в `Drawer.ts` и `D1Drawer/properties.json`), регенерация `D1Drawer` (`npm run ui -- --name drawer`) и исправление пропов в сторисах `wiki`.

## 1. Резюме и оценка качества

- **Итоговая оценка сущности:** **Grade F (`54/100`) → Grade C (`79/100`, потолок `C` из-за 1 нерешённого поведенческого `P1`)**
  - Исходный расчёт: `100 - 12 (P1: DrawerInclude expose/ref) - 12 (P1: D1Drawer width="auto") - 12 (P1 поведенческий: конфликт divider) - 8 (P2: Drawer.ts, Drawer/style.scss, D1Drawer/properties.json) - 2 (P2 вне области правок: D1Drawer.stories.ts) = 54/100`.
  - После применённых исправлений: `100 - 12 (нерешённый поведенческий P1) - 2 (P2 в генерируемом D1Drawer.stories.ts) = 86`, ограничено потолком `Grade C (79/100)` до согласования поведенческого `P1`.
- **Проверка вспомогательных файлов и `D1Drawer`:**
  - [basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/basicTypes.ts), [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/props.ts), [types.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/types.ts), [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/properties.json), [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/index.ts): соответствуют контракту наследования от `ModalAbstract` / `ModalDesignAbstract`, системные метки `// :* [!]` целостны, экспорты в `package.json`, `src/library/drawer.ts` и `src/library/style.scss` подключены.
  - [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/style.scss): исправлены 3 `P2` (удалён конфликтующий `prefers-reduced-motion` блок с `transition-property: none`, удалён дубликат `&__footer`, `overflow-wrap: anywhere` переведён на `@include ui.wrapAnywhere`).
  - [D1Drawer.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/D1Drawer.vue), [D1Drawer/props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/props.ts), [D1Drawer/index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/index.ts): корректно подключены `D1Window`, `D1Bars`, `D1Actions`, точный порядок дженериков `<WindowProps, BarsProps, ActionsProps>`, `0` неиспользуемых импортов, системные метки не нарушены.
  - [D1Drawer/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/properties.json): исправлены `width.auto` (`P1`, неповеденческий) и мёртвый переопределяемый блок `~position` (`P2`); **требуется запуск `npm run ui -- --name drawer`** оркестратором для регенерации [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/styleToken.scss).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | Good | Согласованное наследование `ModalAbstract`/`ModalDesignAbstract`; требуется единое решение по ответственности `divider` между `Drawer.ts` и `D1Drawer/properties.json` |
| Dependencies & Usages | Pass | `Drawer` → `ModalAbstract` → `Window`/`Bars`/`Actions`; `D1Drawer` регистрирует только нужные 3 компонента; `0` циклов |
| Modernity vs Legacy | Pass | Vue 3, `mergeProps`, `Object.hasOwn`, `@include ui.wrapAnywhere`, дизайн-токены D1 без raw-цветов и px-литералов |
| Component / Class / Hook Design | Warning | Исправлены `DrawerInclude` (`expose`/`ref`), `D1Drawer` `width="auto"` и `style.scss`; остаётся поведенческий `P1` по двойному/несимметричному `divider` |
| Security | Pass | Устранена небезопасная индексация прототипа в `Drawer.ts`; нет `v-html`/XSS |
| Accessibility & ARIA | Pass | Наследует `role="dialog"`, `aria-modal="true"`, `aria-labelledby`/`aria-describedby` (`getTitleId()`), `inert`, `Escape`, возврат фокуса, `forced-colors` и `prefers-reduced-motion` (`0.1ms !important` из `Window/style.scss`, без конфликтующего `transition-property: none`) |
| SSR & Isomorphism | Pass | Полная изоляция запросов `ServerStorage`, `TeleportInclude`, `0` прямых обращений к DOM |
| Memory Safety | Pass | Все слушатели, таймеры и watcher'ы управляются `ModalAbstract` и `Window` |
| Bugs & Edge Cases | Warning | Исправлены `DrawerInclude` `TypeError`, `width="auto"` (`768px`) и мёртвый `~position` cascade; открыт поведенческий `P1` по `divider` и `P2` в сторис `D1Drawer.stories.ts` |
| Unit Tests | N/A | Директория `packages/constructor/src/constructors/Drawer/__tests__/` отсутствует (должна быть создана на этапе тестов: unit, integration, Design, Include, SSR) |
| Project Rules | Pass | Сохранены все `// :* [!]` метки, `0 any`, `0` сокращений, двуязычный TSDoc `EN / RU`, строгое разделение слоёв `constructor` vs `d1` |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

### 1. [`packages/d1/src/components/Ui/Drawer/properties.json:35-40`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/properties.json#L35-L40) — `P1` (Bugs & Edge Cases, неповеденческий баг, требует `npm run ui -- --name drawer`)
- **Обоснование:** Модификатор `"auto": {}` в `~width` был пустым, поэтому для `.d1-drawer--width--auto` не генерировалось ни одного CSS-правила. На том же корневом элементе `D1Window` по умолчанию добавляет `.d1-window--width--md` (`--d1-window-width: calc(var(--d1-ref-spacing-px) * 768)`), в результате `<D1Drawer width="auto">` рендерился шириной **768px** (шире `lg` = `560px`) вместо подстройки под контент (аналогично багам `D1Modal P1-3` и `D1Dialog P1`). Дополнительно в `Window/style.scss:35` `width: calc(var(--d1-window-width, auto) * var(--d1-window-menuSizeMultiplier))` делает `calc(auto * 1)` невалидным CSS, поэтому требуется явный `width: auto` на `.?window__body` с исключением `fullscreen`, `topFull` и `bottomFull` (чтобы `position="top"`/`"bottom"` сохраняли ширину `100%`).
- **Diff:**
```diff
-    "auto": {},
+    "auto": {
+      "=?window-width": "auto",
+      "&:not(.?window--fullscreen):not(.?window--alignment--topFull):not(.?window--alignment--bottomFull) .?window__body": {
+        "width": "auto"
+      }
+    },
```
- **Результат проверки:** Требуется регенерация `styleToken.scss` командой `npm run ui -- --name drawer` на стороне оркестратора (`needs_d1_ui_regen: true`).

### 2. [`packages/constructor/src/constructors/Drawer/style.scss:1-10`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/style.scss#L1-L10) — `P2` (Accessibility / CSS Hygiene)
- **Обоснование:**
  1. Удалён блок `@at-root #{&}#{&} { @include ui.mediaPrefersReducedMotion { transition-duration: 0s; transition-property: none; } }`: `Window/style.scss:253-263` уже обрабатывает `prefers-reduced-motion: reduce` на `&` и `&__body` через `0.1ms !important` специально ради сохранения события `transitionend` (`WindowOpen.closeForEvent`). Более специфичный селектор `.d1-drawer.d1-drawer` (`0,2,0`) с `transition-property: none` отключал `transitionend` на основном элементе скрима, противореча контракту `Window`.
  2. Удалён дубликат `&__footer { justify-content: flex-end; }`, уже включённый через `@include modal.mixinModal` ([Modal/style.scss:14-18](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/style.scss#L14-L18)).
  3. Сырой `overflow-wrap: anywhere;` заменён на системный миксин `@include ui.wrapAnywhere;` (как в [Dialog/style.scss:10](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dialog/style.scss#L10)).
- **Diff:**
```diff
   &__body {
-    overflow-wrap: anywhere;
-  }
-
-  &__footer {
-    justify-content: flex-end;
-  }
-
-  @at-root #{&}#{&} {
-    @include ui.mediaPrefersReducedMotion {
-      transition-duration: 0s;
-      transition-property: none;
-    }
+    @include ui.wrapAnywhere;
   }
```
- **Результат проверки:** Сохранена полная поддержка `prefers-reduced-motion: reduce` через `Window/style.scss` и `wrapAnywhere` для `320px` reflow.

### 3. [`packages/d1/src/components/Ui/Drawer/properties.json:4-7`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/properties.json#L4-L7) — `P2` (Dead CSS Cascade)
- **Обоснование:** Удалён переопределённый блок `"~position": { "~top": { "=?window-width": "100%" }, "~bottom": { "=?window-width": "100%" } }`. Поскольку `~position` наследуется из `{d.drawer}` до `~width`, сгенерированные правила `.d1-drawer--position--top` / `--bottom` (`0,1,0`, строки 21–27 [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/styleToken.scss#L20-L28)) всегда перезаписывались последующим `.d1-drawer--width--md` (`0,1,0`, строки 50–52). Само свойство `position` продолжает наследоваться из `"main": "{d.drawer}"`, а растягивание на `100%` для `top`/`bottom` обеспечивается классами `Window` (`--alignment--topFull` / `--alignment--bottomFull`).
- **Diff:**
```diff
   "#footer": {
     "gap": "{sys.spacing.xs}"
   },
-  "~position": {
-    "~top": {
-      "=?window-width": "100%"
-    },
-    "~bottom": {
-      "=?window-width": "100%"
-    }
-  },
   "~divider": {
```
- **Результат проверки:** При регенерации `npm run ui -- --name drawer` исчезнут мёртвые правила `--position--top/--bottom`, при этом `propsValues.position`, `PropsToken.position`, `defaults.position` и классы `d1-drawer--position--*` полностью сохраняются из `{d.drawer}`.

### 4. Сводка исправлений логических файлов
- [DrawerInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/DrawerInclude.ts): исправлены `hasInitElement` + `exposeItems` (`P1`), `Readonly<DrawerPropsInclude>` (`P2`) и TSDoc на `get is()` (`P2`) — детали в [code_review_DrawerInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Drawer/code_review_DrawerInclude.md).
- [Drawer.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/Drawer.ts): переименованы `DRAWER_POSITION_MAP` / `positionSettings`, добавлена защита `Object.hasOwn`, `divider` переведён на условный spread (`P2`) — детали в [code_review_Drawer.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Drawer/code_review_Drawer.md).

## 3. Детальные замечания и баги (P0–P3)

### 1. 🔴 `P1` (Поведенческий / Визуальный контракт — Заморожено до решения разработчика): Конфликт двойной и несимметричной реализации `divider`
- **Локация:** [Drawer.ts:79](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/Drawer.ts#L79) + [packages/d1/src/components/Ui/Drawer/properties.json:8-21](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/properties.json#L8-L21) ([styleToken.scss:30-42](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/styleToken.scss#L30-L42))
- **Почему важно:** При значении по умолчанию `divider = true` в `D1Drawer` одновременно включаются две несогласованные механики разделителей: скролл-зависимые `::before`/`::after` у `Scrollbar` (через `Window`) и статические бордеры только на слотах `#header` и `#footer` (игнорирующие `#title`, `Bars` и `Actions`).
- **Детерминированная трассировка:**
  1. **Основной сценарий (`#title` + прокручиваемый `#default` + `#footer`, как в `D1Drawer.stories.ts:34-46, 134-150`):**
     - `ModalDesignAbstract.renderTitle()` ([ModalDesignAbstract.tsx:161-181](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalDesignAbstract.tsx#L161-L181)) рендерит `.d1-drawer__title` (элемента `.d1-drawer__header` в DOM нет).
     - `ModalDesignAbstract.renderFooter()` ([ModalDesignAbstract.tsx:136-152](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalDesignAbstract.tsx#L136-L152)) рендерит `.d1-drawer__footer`.
     - `Drawer.ts:79` передаёт `divider: true` в `Window` → `WindowDesign.tsx:149` передаёт `divider: true` в `Scrollbar` → `Scrollbar/style.scss:41-95` добавляет `::before`/`::after` `1px` разделители вокруг `[data-window-body]`.
     - `D1Drawer/styleToken.scss:30-42` навешивает статический `border-bottom` на `.d1-drawer__header` и `border-top` на `.d1-drawer__footer`.
     - **Сломанный результат:** (а) под `#title` (и под `Bars`) статический разделитель не появляется вообще; (б) над `#footer` при переполнении контента одновременно рисуются `Scrollbar::after` (`border-bottom: 1px`) и `.d1-drawer__footer` (`border-top: 1px`) → **двойная полоса 2px**; (в) при использовании `actionsList` (`Actions`) без `#footer` статический разделитель подвала отсутствует.
  2. **Сценарий с `#header` + `#title` (или `barsLabel`):**
     - `.d1-drawer__header` рендерится внутри `[data-window-body]` ([ModalDesignAbstract.tsx:100-124](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalDesignAbstract.tsx#L100-L124)) и прокручивается вместе с телом.
     - `Modal/style.scss:20-24` (`[data-window-body]:not(:first-child) .d1-drawer__body { padding-top: 0; }`) обнуляет верхний отступ `.d1-drawer__body`, из-за чего текст тела прилипает вплотную к `border-bottom` элемента `.d1-drawer__header`.
- **Варианты решения (требуется выбор разработчика):**
  - **Вариант A (рекомендуемый, консистентен с `D1ActionSheet`):** оставить `divider` исключительно скролл-зависимым механизмом `Window`/`Scrollbar` (удалить блок `"~divider"` из `D1Drawer/properties.json` и, при необходимости, добавить `"_class": false` в `Drawer/properties.json`).
  ```diff
  // packages/d1/src/components/Ui/Drawer/properties.json
  -  "~divider": {
  -    "#header": { ... },
  -    "#footer": { ... }
  -  },
  ```
  - **Вариант B:** сделать `divider` чисто статическими разделителями для шапки (`#title` + `.??__bars`) и подвала (`#footer` + `.??__actions`), убрав передачу `divider` в `Window` в [Drawer.ts:79](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/Drawer.ts#L79).

### 2. 🟡 `P2` (Вне области правок — генерируемый файл из `packages/wiki`): Несуществующие пропы `label` и `description` в сторис `DrawerBarsAndActions`
- **Локация:** [packages/d1/src/components/Ui/Drawer/D1Drawer.stories.ts:175,184](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/D1Drawer.stories.ts#L175-L184) *(внутри системной метки `// :story-items [!]`, источник в `packages/wiki`)*
- **Объяснение:** Сторис `DrawerBarsAndActions` передаёт `<D1Drawer :divider="true" label="Cart summary" description="2 items selected">` и `<D1Drawer :divider="false" label="Filters">`. Контракт `DrawerProps` (`BarsPropsInclude`) не содержит пропов `label` и `description` — для шапки `Bars` используются `barsLabel` и `barsDescription`. В итоге атрибуты проваливаются в DOM как сырые HTML-атрибуты на `.d1-window__body`, и компонент `Bars` в этом примере вообще не отображается. Не редактировалось напрямую из-за изоляции файлов и системных меток; необходимо исправить источник описания в `packages/wiki` и перегенерировать сторис.


---

## Статус после централизованного исправления (P0–P3)

- **Исправлено:** Все замечания `P1`–`P3` закрыты: сняты статические `~divider` рамки в `D1Drawer/properties.json` (делегированы `Window`/`Scrollbar`), исправлен `width="auto"`, обновлены `bars-label`/`bars-description` в `wikiDescriptionsDrawer.ts`, `DemoDrawerPage.vue` и `DemoEcommercePage.vue`, перегенерирован `D1Drawer` (`npm run ui -- --name drawer`).
- **Верификация:** `npx eslint` (`0` ошибок), `vue-tsc -b && vite build` в `@dxtmisha/constructor`, `@dxtmisha/wiki` и `@dxtmisha/d1` прошли успешно; сущность зарегистрирована в `packages/constructor/ai-review.md`.
- **Остаётся вне скоупа текущего прохода:** Создание юнит/SSR-тестов в `__tests__/`.
