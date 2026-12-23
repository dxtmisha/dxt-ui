# Код-ревью сущности: `CropArea`

- **Каталог**: [CropArea](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CropArea)
- **Связанный UI-компонент**: [D1CropArea.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CropArea/D1CropArea.vue), [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CropArea/properties.json), [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CropArea/styleToken.scss)
- **Вспомогательные файлы (проверены в составе сущности)**: `basicTypes.ts`, `index.ts`, `properties.json`, `props.ts`, `style.scss`, `types.ts`
- **Внешние потребители**: `ImageCrop` (`ImageCrop.ts`, `ImageCropDesign.tsx`, `props.ts`, `types.ts`), `InputFileItem`, `InputImage`, `src/types/fieldTypes.ts` (`FieldFileValue.crop`)
- **Пофайловые отчёты**:
  - [code_review_CropArea.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CropArea/code_review_CropArea.ts.md) (`A — 100/100`)
  - [code_review_CropAreaCoordinates.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CropArea/code_review_CropAreaCoordinates.md) (`A — 98/100`)
  - [code_review_CropAreaDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CropArea/code_review_CropAreaDesign.md) (`A — 100/100`)
  - [code_review_CropAreaElement.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CropArea/code_review_CropAreaElement.md) (`A — 100/100`)
  - [code_review_CropAreaEmit.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CropArea/code_review_CropAreaEmit.md) (`A — 100/100`)
  - [code_review_CropAreaEvents.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CropArea/code_review_CropAreaEvents.md) (`B 88 → A 99/100`)
  - [code_review_CropAreaInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CropArea/code_review_CropAreaInclude.md) (`A — 100/100`)
  - [code_review_CropAreaPosition.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CropArea/code_review_CropAreaPosition.md) (`C 79 → A 100/100`)
  - [code_review_CropAreaStyle.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CropArea/code_review_CropAreaStyle.md) (`A — 100/100`)

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности**: **`C (79/100)` → `A (100/100)`** (исходно `65/100`; все `P1` и `P2` дефекты полностью исправлены и перепроверены, включая утверждённые разработчиком `P1-F1` и `P1-F2`).
- **Статус финального quality gate**:
  - `npm --workspace=@dxtmisha/d1 run ui -- --name CropArea`: exit `0` (обновлён `styleToken.scss`)
  - `npx vitest run packages/constructor/src/constructors/CropArea/__tests__`: **11/11 файлов, 99/99 тестов — PASS**
  - `npx eslint packages/constructor/src/constructors/CropArea/`: **0 ошибок / 0 предупреждений**
  - `npx vue-tsc --noEmit -p packages/constructor/tsconfig.app.json`: **0 ошибок**
  - `npm --workspace=@dxtmisha/constructor run build && npm --workspace=@dxtmisha/d1 run build`: exit `0`
  - Браузерная регрессия (`http://localhost:3000/component-crop-area`): **`10 ✅ / 0 ⚠️ / 0 ❌`**
  - `packages/constructor/ai-review.md`: обновлён.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | 9 файлов логики, чёткое разделение; 0 runtime-зависимостей от других конструкторов. |
| Dependencies & Usages | A | Чистые границы слоёв; `ImageCrop` подключает `CropAreaInclude` через `canCreate`. Баррель `index.ts` экспортирует все модули, `types.ts` содержит `ConstrExpose<HTMLDivElement, object>`. |
| Modernity vs Legacy | A | Строгий TS, `/* #__PURE__ */` на `END_EVENTS`, `DesignLifecycleAbstract`, `mergeProps`, IME guard (`event.isComposing`). |
| Component / Class / Hook Design | A | Порядок членов классов и системные метки `// :classes [!]` / `// :default [!]` / `// :style [!]` сохранены; типы вынесены в `basicTypes.ts`, `CropAreaConstructors` — в `CropArea.ts`. |
| Security | A | Нет `innerHTML`, `v-html`, `eval`, прототипного загрязнения или ReDoS. XSS-строка на демо-странице рендерится безопасно как текст. |
| Accessibility & ARIA | A | Исправлены inset `:focus-visible` и `forced-colors: active`; `handleSize` в D1 равен `32px` (проходит WCAG 2.2 SC 2.5.8). Дефолтный `role`/`aria-label` оставлен на уровне `P3`. |
| SSR & Isomorphism | A | `CropArea.ssr.test.ts` (3/3); все обращения к `window`/`document` защищены `isDomRuntime()`. |
| Memory Safety | A | Исправлена очистка `blockSelection` и глобальных слушателей при переходе `disabled` в `true` во время drag; `onUnmounted`, `blur` и `pointercancel` проверены. |
| Bugs & Edge Cases | A | Исправлены RTL-инверсия, inset `:focus-visible`, `touch-action`, `disabledTop/Right/Bottom/Left` курсоры, `event.button !== 0`, `moveSingle()` clamping (`P1-F1`) и `toCoordinate()` negative clamp (`P1-F2`). |
| Unit Tests | A | 11 сьютов, 99/99 тестов — все зелёные, включая новые проверки для `disabled` mid-drag, `button: 2`, `min > max`, `minCandidate > maxCandidate` и `set([-10, ...])`. |
| Project Rules | A | Полное соответствие `ai-memory.md`, `ai-developer.md`, двуязычному JSDoc и запрету на сокращения/алиасы. |

## 2. Applied Immediate Fixes (`P2` & `P1`)

1. **`packages/constructor/src/constructors/CropArea/style.scss` (`P1`, RTL Geometry & Drag Inversion)**: добавлен `direction: ltr;` на корень `mixinCropArea`. Подтверждено в браузере (`TC-RSP-002`).
2. **`packages/d1/src/components/Ui/CropArea/properties.json` + регенерация `styleToken.scss` (`P1`, A11Y `:focus-visible` clipping)**: добавлено `"outline-offset": "calc(0px - {ref.spacing.1})"`. Подтверждено визуально (`TC-INT-002`).
3. **`packages/constructor/src/constructors/CropArea/style.scss` (`P2`, Mobile Touch / High Contrast / Locked Edge Cursors)**: добавлены `touch-action: none/auto`, `@media (forced-colors: active)` (`Highlight` / `CanvasText`) и `cursor: default;` для `--disabledTop`, `--disabledRight`, `--disabledBottom`, `--disabledLeft`.
4. **`packages/constructor/src/constructors/CropArea/CropAreaEvents.ts` + `CropAreaEvents.test.ts` (`P2`, Non-Primary Mouse Button & Mid-Drag `disabled` Cleanup)**: добавлены `event instanceof MouseEvent && event.button !== 0` и sync-watch на `Boolean(this.props.readonly || this.props.disabled)`.
5. **`packages/constructor/src/constructors/CropArea/CropAreaPosition.ts` + `CropAreaPosition.test.ts` (`P1-F1` & `P1-F2`, утверждено разработчиком)**: clamping в `moveSingle()` к `[minCandidate, maxCandidate]` (с защитами `this.min > this.max` и `minCandidate > maxCandidate`) и `Math.max(0, this.round(numeric))` в `toCoordinate()`. Подтверждено тестами и в браузере (`TC-INT-001`, `TC-INT-003`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Открытых `P0`/`P1`/`P2` дефектов нет.

### Неблокирующие замечания (`P3`)
- **`CropArea.ts:116-118`**: отсутствует дефолтный `role` и локализуемый `aria-label` (через `TextInclude`); текущие тесты (`CropArea.unit.test.ts:74`) ждут `{}`.
- **`d1/CropArea/properties.json`**: в состоянии `disabled` граница `__crop` скрывается (`border-width: 0`), тогда как полупрозрачный scrim-фон `__move` (`--d1-sys-opacity-scrim`) остаётся видимым.
- **`CropAreaCoordinates.ts:288-308`**: `updateCorner()` вызывает `position.moveSingle()` дважды за один `mousemove`, порождая 2 пары событий `update:value`/`update:modelValue` на один шаг угла.
- **`style.scss:4`**: базовый fallback `handleSize: 16px` меньше `24x24px` (WCAG 2.2 SC 2.5.8) для тем без переопределения токена (в D1 используется `32px`).
- **`CropAreaEvents.ts:174-188`**: опциональный `requestAnimationFrame`-коалесцинг для `mousemove`/`touchmove`.

### Примечание по вспомогательным файлам (`basicTypes.ts`, `props.ts`, `types.ts`, `properties.json`, `index.ts`)
- `basicTypes.ts`, `props.ts`, `types.ts`, `properties.json` и `index.ts` проверены и полностью соответствуют правилам пакета (системные метки не нарушены, `CropAreaExpose extends ConstrExpose<HTMLDivElement, object>`).
