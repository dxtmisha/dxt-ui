# Код-ревью сущности: `SnackbarItem` (Constructor + `D1SnackbarItem`)

- **Сущность:** [`packages/constructor/src/constructors/SnackbarItem/`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem) + [`packages/d1/src/components/Ui/SnackbarItem/`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/SnackbarItem)
- **Пофайловые отчёты:**
  - [`code_review_SnackbarItem.ts.md`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/SnackbarItem/code_review_SnackbarItem.ts.md) — `Grade A (88 → 98/100)`
  - [`code_review_SnackbarItemDesign.tsx.md`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/SnackbarItem/code_review_SnackbarItemDesign.tsx.md) — `Grade A (88 → 100/100)`
- **Статус:** ✅ **Пройдено (`Grade A — 98/100`)** — все локальные `P2`-дефекты исправлены, `0` нерешённых `P0`/`P1`, 2 общих улучшения вынесены в `shared_fixes_needed`.

---

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **Grade A — `87/100 → 98/100`** *(исправлены дефекты в `SnackbarItem.ts`, `SnackbarItemDesign.tsx` и `style.scss`; расширен набор тестов Vitest)*
- **Вспомогательные файлы (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `index.ts`) и обёртка `D1SnackbarItem`:** проверены, несоответствий контрактов и дефектов D1 не обнаружено. Регенерация `properties.json` не требуется (`needs_constructor_regen: false`, `needs_d1_ui_regen: false`); требуется пересборка D1 (`needs_d1_rebuild: true`) из-за правок в исходниках конструктора.
- **Верификация:**
  - Vitest (`src/constructors/SnackbarItem`): **4 файла, 32 теста — 100% pass, 0 warnings/errors**
  - ESLint (все изменённые `.ts`/`.tsx` файлы): **0 ошибок, 0 предупреждений**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | Pass | Чёткое разделение `SnackbarItem.ts` (оркестратор логики) и `SnackbarItemDesign.tsx` (VNode-рендерер); чистые контракты в `props.ts`, `types.ts`, `basicTypes.ts`, `index.ts` |
| Dependencies & Usages | Pass | Повторное использование `ActionsInclude`, `ButtonInclude`, `IconTrailingInclude`, `AreaInclude`, `AriaStaticInclude`, `DescriptionInclude`, `EventClickInclude`, `LabelInclude`, `TextInclude`; `D1SnackbarItem` корректно подключает `D1Icon`, `D1Button`, `D1Actions` |
| Modernity vs Legacy | Pass | `mergeProps`, `toRaw`, `satisfies Partial<ActionsProps>`, переиспользование `isFilled`, `isFunction`, `isString`; нет устаревших `toBind`/`toBinds`/`getRef` |
| Component / Class / Hook Design | Pass | Порядок членов и методов приведён к каноническому (`public -> protected`); системные блоки `// :* [!]` сохранены без изменений |
| Security | Pass | Безопасное экранирование меток/описаний/строковых компонентов (подтверждено SSR XSS-тестом); `html` явно помечен в `props.ts` как доверенный HTML |
| Accessibility & ARIA | Good | Исправлен конфликт `role` + `aria-live` при явном переопределении `role`; добавлен `@include ui.forcedColorsSurface` в `style.scss`; кнопка закрытия `D1Button size="xs"` имеет высоту `32px` (≥ `24×24px` WCAG 2.2 AA). *Примечание:* нейтральное уведомление без `error`/`success`/`role` оставлено с `aria-atomic="true"` по текущему контракту |
| SSR & Isomorphism | Pass | Проверен чистый Node-рантайм (`typeof window === 'undefined'`, `typeof document === 'undefined'`), `renderToString`, изоляция `ServerStorage` между двумя запросами |
| Memory Safety | Pass | Watcher `AreaInclude` создаётся в компонентном `scope` и автоматически освобождается при размонтировании / `scope.stop()` |
| Bugs & Edge Cases | Pass | Исправлены баги пустой кнопки закрытия при `iconClose: '' \| '   ' \| {}`, противоречивого `aria-live` при явном `role`, и пустых `.d1-snackbarItem__body` при `html: '   '` / `slots: { body: undefined }` |
| Unit Tests | Pass | 4 файла / 32 теста (`SnackbarItem.unit.test.ts`, `SnackbarItem.test.ts`, `SnackbarItemDesign.test.ts`, `SnackbarItem.ssr.test.ts`), `testWarnings.ts` проверяет отсутствие предупреждений |
| Project Rules | Pass | Двуязычный TSDoc, отсутствие `any` (кроме возвращаемого типа слота `body?(props: any): any` по правилу `ai-developer.md` #9), сохранён внутренний `z-index: 48` (`ai-memory.md` #28) |

---

## 2. Applied Immediate Fixes

1. **[`SnackbarItem.ts:76`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItem.ts#L76) (`P2` — Strict TS):** заменено `{ align: 'left' } as ActionsProps` на `{ align: 'left' } satisfies Partial<ActionsProps>`.
2. **[`SnackbarItem.ts:110-121`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItem.ts#L110-L121) (`P2` — Bugs & Edge Cases):** `canCreate` и `extra()` для `buttonClose` синхронизированы через `isFilled(this.props.iconClose)`, устранив рендер пустой кнопки при `iconClose: '' | '   ' | {}`.
3. **[`SnackbarItem.ts:224-234`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItem.ts#L224-L234) (`P2` — Accessibility & ARIA):** при `error`/`success` дефолтные `role` и `ariaLive` назначаются только если `props.role` не указан явно, устранив противоречивый `aria-live="assertive"` на `role="status"` (и `polite` на `role="alert"`).
4. **[`SnackbarItemDesign.tsx:85-123`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItemDesign.tsx#L85-L123) (`P2` — Bugs & Edge Cases / Project Rules):** добавлены `isFilled(this.props.html)`, `isFunction(this.slots.body)`, переиспользован `isString(this.props.component)`.
5. **[`SnackbarItemDesign.tsx:79-240`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItemDesign.tsx#L79-L240) (`P2` — Class Ordering):** публичные методы `renderBody`, `renderContext`, `renderMain` перемещены перед `protected` (`initClasses`, `initExpose`, `initRender`, `initStyles`).
6. **[`style.scss:5`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/style.scss#L5) (`P2` — WCAG 1.4.11 Forced Colors):** добавлен `@include ui.forcedColorsSurface;` в `@mixin mixinSnackbarItem`, чтобы плавающая поверхность уведомления оставалась различимой в режиме Windows High Contrast.
7. **Тесты Vitest (`__tests__/*.test.ts`):** добавлены регрессионные тесты на `effectScope()`, пустые/falsy границы (`NaN`, `''`, `'   '`, `{}`), `role`/`ariaLive` без противоречий, `slots: { body: undefined }`, `html: '   '`, проброс `clickTo`/`actionsTo`, `initExpose()`, `typeof window === 'undefined'` и изоляцию `ServerStorage` в SSR; убран `any` из сигнатуры `emits` в `SnackbarItem.unit.test.ts`.

---

## 3. Detailed Findings & Bugs

- **✅ Все локальные находки `P2` в `SnackbarItem.ts`, `SnackbarItemDesign.tsx` и `style.scss` исправлены и покрыты тестами.**
- **Проверка вспомогательных файлов и `D1SnackbarItem`:**
  - `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `index.ts`: согласованы, системные метки `// :* [!]` сохранены; `style.scss` использует логические флекс-миксины без сырых цветов и медиа-запросов, `z-index: 48` на `&__close` сохранён согласно `ai-memory.md` #28.
  - `D1SnackbarItem.vue`, `properties.json`, `props.ts`, `styleToken.scss`, `index.ts`: полное соответствие контракту `SnackbarItem`; `media|sm/md/lg` в D1 используют токены ширины в связке с `max-width: 100%` (безопасно для reflow `320px`); `&--error` идёт после `&--success` и `paletteBackground`, согласуясь с приоритетом `error > success` в `SnackbarItem.ts`; `D1Button size="xs"` обеспечивает высоту `32px` (≥ `24×24px`).
- **➡️ Вынесено в `shared_fixes_needed` (общие файлы вне изолированной области):**
  1. `packages/constructor/src/constructors/Button/ButtonInclude.ts`: в `get is()` проверять `isFilledOrNumber(this.binds.value.label) || isFilled(this.binds.value.icon) || isFilled(this.binds.value.iconTrailing)` вместо `'label' in ...`, чтобы `{ label: '' }` / `{ icon: '' }` не рендерили пустую кнопку.
  2. `packages/constructor/src/constructors/Snackbar/Snackbar.ts`: расширить `onClose = (value: string)` до `(value?: string)` с ранним выходом при `!value` для точного соответствия `SnackbarItemEmits` (`close: [value: string | undefined]`).
- **ℹ️ Осознанно сохранённый контракт (`P3`):** нейтральный `SnackbarItem` (без `error`, `success`, `role`, `ariaLive`) возвращает только `{ 'aria-atomic': 'true' }`, как зафиксировано в TSDoc, `wikiDescriptionsSnackbarItem.ts` и существующем unit-тесте.
