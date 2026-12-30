# Код-ревью сущности: `Drawer` (Constructor + `D1Drawer`)

Сводный пост-фикс аудит сущности [packages/constructor/src/constructors/Drawer/](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer) (включая вспомогательные файлы `basicTypes.ts`, `props.ts`, `types.ts`, `properties.json`, `style.scss`, `index.ts` и новый набор Vitest-тестов `__tests__/`) и обёртки [packages/d1/src/components/Ui/Drawer/](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer).

Персональные отчёты по файлам с логикой:
- [code_review_DrawerInclude.md](./code_review_DrawerInclude.md) — `Grade A (100/100)`
- [code_review_Drawer.md](./code_review_Drawer.md) — `Grade A (100/100)`
- [code_review_DrawerDesign.md](./code_review_DrawerDesign.md) — `Grade A (100/100)`

- **Зависимости:** `Modal` (`ModalAbstract`, `ModalDesignAbstract`), `Window`, `Bars`, `Actions`
- **Статус финализации:** ✅ **Пройдено (`Grade A — 100/100`)** *(перегенерация `D1Drawer` через `npm run ui -- --name drawer` выполнена и верифицирована)*

## 1. Резюме и оценка качества

- **Итоговая оценка сущности:** **Grade B (`88/100`) → Grade A (`100/100`)**
  - Исходный расчёт текущего пост-фикс прохода: `100 - 12 (неповеденческий P1 в D1Drawer/properties.json: широкий селектор "& .?bars" перебивал контрастный фон .d1-bars--action и протекал в пользовательские D1Bars внутри слота) = 88/100`.
  - После немедленного исправления и добавления полного набора тестов `__tests__/`: **`100/100` (`Grade A`, `0` нерешённых `P0`–`P3`)**.
- **Проверка вспомогательных файлов конструктора и обёртки `D1Drawer`:**
  - [basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/basicTypes.ts), [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/props.ts), [types.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/types.ts), [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/properties.json), [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/style.scss), [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/index.ts): полностью согласованы с `ModalAbstract` / `ModalDesignAbstract`, системные метки `// :* [!]` целостны, экспорты подключены в `packages/constructor/package.json` (`./Drawer`), `src/library/drawer.ts` и `src/library/style.scss`.
  - Визуально-аудитные изменения верифицированы: [Drawer.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/Drawer.ts) передаёт `divider: false` в `Window` (исключая двойные скролл-линии `Scrollbar`), а [D1Drawer/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/properties.json) реализует симметричные статические разделители `~divider` на `& [data-window-body]:not(:first-child)` и `:not(:last-child)` (работающие одинаково для `Bars`, `#title`, `Actions` и `#footer` с восстановлением `padding-top`/`padding-bottom` на `#body`) и корректный `width="auto"`.
  - [D1Drawer.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/D1Drawer.vue), [D1Drawer/props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/props.ts), [D1Drawer/index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/index.ts): корректно подключены `D1Window`, `D1Bars`, `D1Actions`, порядок дженериков `<WindowProps, BarsProps, ActionsProps>` точный, `0` неиспользуемых импортов, системные метки не нарушены.
  - [D1Drawer.mdx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/D1Drawer.mdx) и [D1Drawer.stories.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/D1Drawer.stories.ts): актуальны (`bars-label` / `bars-description` исправлены в сторис `DrawerBarsAndActions`, все 5 сторис и play-тесты соответствуют контракту `DrawerProps`, `DrawerSlots`, `DrawerExpose`).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Согласованное наследование `ModalAbstract`/`ModalDesignAbstract`; чёткое разделение ответственности: `Drawer.ts` отключает скролл-разделитель `Window`, а `D1Drawer` стилизует единые статические разделители на `[data-window-body]` |
| Dependencies & Usages | A | `Drawer` → `ModalAbstract` → `Window`/`Bars`/`Actions`; `D1Drawer` регистрирует только 3 требуемых подкомпонента; `0` циклов |
| Modernity vs Legacy | A | Vue 3.5+ (`defineRender`/`defineSlots`/`defineExpose`), `mergeProps`, `Object.hasOwn`, `@include ui.wrapAnywhere`, семантические дизайн-токены D1 без raw-цветов и px-литералов |
| Component / Class / Hook Design | A | Единый поток `props/v-model -> ModalAbstract -> Window/Bars/Actions`, ленивое создание `BarsInclude`/`ActionsInclude`, рабочие `DrawerInclude` (`ref` + 8 методов `exposeItems`) и `width="auto"` |
| Security | A | Защита `Object.hasOwn` от ключей прототипа в `DRAWER_POSITION_MAP`, XSS-экранирование подтверждено в SSR-тестах, отсутствие `v-html`/`eval` |
| Accessibility & ARIA | A | `role="dialog"`, `aria-modal="true"`, валидная связка `aria-labelledby`/`aria-describedby` без дублирования `id` между `Bars` и `#title`, `inert`, `Escape`, возврат фокуса, `forced-colors`, `prefers-reduced-motion`, и исправлен контраст `.d1-bars--action` в `D1Drawer` (WCAG 1.4.3) |
| SSR & Isomorphism | A | Полный SSR-рендер в Node (`typeof window === 'undefined'`), детерминированная разметка и изоляция запросов через `ServerStorage` подтверждены тестами |
| Memory Safety | A | Очистка наблюдателя `open`/`modelOpen` в `ModalAbstract.onUnmounted` подтверждена тестами; отсутствие глобального состояния |
| Bugs & Edge Cases | A | Закрыты все замечания: `divider` без двойной рамки, `width="auto"`, prototype-ключи `position`, числовой `0` в `barsLabel`/`actionsList`, и исправлена протечка/потеря контраста `& .?bars` → `& .??__bars:not(.?bars--action)` |
| Unit Tests | A | 7 файлов в `src/constructors/Drawer/__tests__/` (`5` тестовых наборов, `41` тест: `DrawerInclude`, `Drawer.unit`, `DrawerDesign`, `Drawer` integration, `Drawer.ssr`), `100%` pass в обычном и `--sequence.shuffle` режимах, `0` warnings/errors |
| Project Rules | A | Строгое разделение слоёв `constructor` vs `d1`, целостность всех `// :* [!]` меток, `0 any` (кроме слотов в базовом контракте), `0` сокращений, двуязычный TSDoc `EN / RU`, `0` ошибок и предупреждений ESLint |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

### 1. [packages/d1/src/components/Ui/Drawer/properties.json:5-8](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/properties.json#L5-L8) — `P1` (Accessibility / CSS Leakage, неповеденческий баг, требует `npm run ui -- --name drawer`)
- **Обоснование:** Правило `"& .?bars"` компилировалось в `.d1-drawer .d1-bars` (специфичность `0,2,0`) и вызывало два реальных дефекта:
  1. **Потеря контраста WCAG 1.4.3 в режиме `Bars` `action: true`:** селектор `.d1-drawer .d1-bars` (`0,2,0`) перебивал `background-color` у `.d1-bars--action` (`0,1,0`, `--d1-sys-palette-inverseSurface`) на `transparent`, оставляя инверсный цвет текста `--d1-sys-palette-inverseOnSurface` — в результате при `<D1Drawer :bars-attrs="{ action: true }" bars-label="..." />` светлый текст рендерился на светлом фоне (в светлой теме) или тёмный на тёмном (в тёмной теме).
  2. **Протечка стилей на вложенные `<D1Bars>` в слоте `#default`:** правило снимало фон и `backdrop-filter` со всех потомков `.d1-bars` внутри тела Drawer, хотя собственная шапка панели помечается `BarsInclude` уникальным БЭМ-классом `.d1-drawer__bars`.
- **Изменение:** Селектор сужен до `"& .??__bars:not(.?bars--action)"` (компилируется в `.d1-drawer .d1-drawer__bars:not(.d1-bars--action)`): прозрачность применяется строго к собственной шапке Drawer в обычном режиме, сохраняя контрастную инверсную подложку `action`-режима и не затрагивая вложенные `D1Bars`.
- **Diff:**
```diff
-  "& .?bars": {
+  "& .??__bars:not(.?bars--action)": {
     "background-color": "transparent",
     "backdrop-filter": "none"
   },
```
- **Результат проверки:** Перегенерация `npm run ui -- --name drawer` выполнена, [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Drawer/styleToken.scss) синхронизирован и верифицирован.

### 2. Создан полный набор Vitest-тестов в [packages/constructor/src/constructors/Drawer/__tests__/](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Drawer/__tests__)
- Добавлены `7` файлов: `testWarnings.ts`, `testComponents.ts`, `DrawerInclude.test.ts` (`5` тестов), `Drawer.unit.test.ts` (`18` тестов), `DrawerDesign.test.ts` (`5` тестов), `Drawer.test.ts` (`8` тестов), `Drawer.ssr.test.ts` (`5` тестов).
- **Результат проверки:**
  - `cd packages/constructor && npx vitest run src/constructors/Drawer/__tests__/`: `5` test files passed, `41` tests passed (`0` failed, `0` skipped, `0` warnings/errors; повторный прогон с `--sequence.shuffle` также `41/41` passed).
  - `npx eslint packages/constructor/src/constructors/Drawer/`: `0` errors, `0` warnings.

## 3. Детальные замечания и баги (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` нет. Сущность и `packages/d1/src/components/Ui/Drawer/styleToken.scss` полностью синхронизированы и готовы к финализации.
