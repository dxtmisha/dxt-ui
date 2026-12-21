# Код-ревью сущности: `Avatar`

## 1. Executive Summary & Quality Score

- **Сущность:** `packages/constructor/src/constructors/Avatar/` (+ `D1Avatar.vue`, `properties.json`, `style.scss`, `props.ts`, `types.ts`, `basicTypes.ts`, `index.ts`)
- **Итоговая оценка:** **A — 100/100** (initial: `96` → post-fix: `100`, после исправления `z-index` у `&__badge` в `style.scss`)
- **Статус:** **PASS (Fast Track)** — блокирующих дефектов `P0`/`P1` не обнаружено.
- **Покрытие файлами (1 компонент + 1 класс, в лимите 8/12):**
  - [code_review_Avatar.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_Avatar.ts.md) — **A (100/100)**
  - [code_review_AvatarDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_AvatarDesign.md) — **A (100/100)**
- **Автоматические проверки:**
  - `vitest`: **4/4 файлов, 12/12 тестов пройдено**
  - `eslint`: **0 ошибок** (`packages/constructor/src/constructors/Avatar`, `DemoAvatarPage.vue`)
  - `vue-tsc -p packages/constructor/tsconfig.json --noEmit`: **0 ошибок**

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Компактный, чистый конструктор с полным переиспользованием `*Include`. |
| Dependencies & Usages | A | Все зависимости ленивые (`canCreate`), циклических импортов нет. |
| Modernity vs Legacy | A | TS 5, корректная работа с Unicode/emoji (`Array.from`). |
| Component / Class / Hook Design | A | Системные метки синхронны; `AvatarConstructors` объявлен в оркестраторе. |
| Security | A | XSS-строка безопасно экранируется (`0` внедрённых `<img>`). |
| Accessibility & ARIA | A | Корректные `role`/`tabindex`/`aria-label`; поведение `label: 0` задано `AriaStaticInclude.label()`. |
| SSR & Isomorphism | A | Проверено в Node SSR (`Avatar.ssr.test.ts`). |
| Memory Safety | A | Нет утечек или собственных таймеров. |
| Bugs & Edge Cases | A | Исправлен `z-index` у `&__badge` (`8 → 16`), чтобы бейдж гарантированно отображался поверх `&__label` (`12`). |
| Unit Tests | A | 12 тестов покрывают unit, design, integration и SSR. |
| Project Rules | A | Двуязычный JSDoc, отсутствие `any` и сокращений. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`Avatar/style.scss:28-30`** — **`P2` (Visual stacking bug — бейдж перекрывался `&__label`)**:
  - **Причина:** в `style.scss` `&__label` имел `z-index: 12`, а `&__badge` — `z-index: 8`. На текстовых аватарах с инициалами (`JD`, `JS`, `ZB`, `BA`) бейдж оказывался позади слоя метки.
  - **Diff:**
```diff
   &__badge {
-    z-index: 8;
+    z-index: 16;
   }
```
  - **Примечание:** сборка `@dxtmisha/constructor`/`@dxtmisha/d1` после этой правки не запускалась (`Build Execution Guard`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P2` (D1-токены, не менялись без подтверждения) — `packages/d1/src/components/Ui/Avatar/properties.json`**:
  - `Primary Disabled` (`PD`) практически невидим в светлой теме (`background-opacity: 0` при светлом тексте `onPrimary` + `color-opacity: surface.disabled`).
  - `Palette white` (`W`) в светлой теме сливается с белым фоном, а `Palette black` (`B`) в тёмной теме имеет низкий контраст.
- **`P3` (только демо) — `DemoAvatarPage.vue`**:
  - `<D1Group>` не задаёт `tag-header="h2"` (скачок `<h1> → <h4>`).
  - В секции `Interactive Actions` JSON-сериализация события `@load` выводит полный base64 `image1` в `DemoValue` (длинная простыня текста внизу страницы).
- **`P3` (справочно) — `Avatar.ts:127`**: при числовом `label: 0` `AriaStaticInclude.label(0)` намеренно опускает `aria-label` (для сохранения метки используйте строку `'0'` или `ariaLabel`).
