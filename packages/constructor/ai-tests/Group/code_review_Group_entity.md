# Code Review Entity: `Group` (`src/constructors/Group/`)

- **Сущность:** [packages/constructor/src/constructors/Group](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Group) и D1-обёртка [D1Group.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Group/D1Group.vue)
- **Пофайловые отчёты:**
  - [code_review_Group.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Group/code_review_Group.ts.md) — **A (100 / 100)**
  - [code_review_GroupDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Group/code_review_GroupDesign.tsx.md) — **A (96 → 100 / 100)**
- **Статус гейта:** **PASSED / FINALIZED** — `0` открытых дефектов в изолированных файлах `Group`; `5` унаследованных замечаний в общих файлах (`Block.ts`, `HeaderInclude.ts`, `DescriptionInclude.ts`, `setAreaValue.ts`) зафиксированы в `shared_fixes_needed`.

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **A (92 → 100 / 100)** (для периметра `Group` и его D1-обёртки; унаследованные баги общих файлов вынесены в `shared_fixes_needed`).
- **Сводка проверок:**
  - `npx vitest run src/constructors/Group`: **`4` файла, `22/22` теста пройдены, `0` предупреждений и `0` ошибок** (`testWarnings.ts` активен во всех 4 сьютах) ✅.
  - `npx eslint --fix` (по изменённым файлам `Group`): **`0` ошибок и `0` предупреждений** ✅.
  - Выравнивание D1 (`packages/d1/src/components/Ui/Group/`): `D1Group.vue`, `props.ts`, `properties.json`, `styleToken.scss`, `index.ts` полностью согласованы с конструктором `Group` ✅.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистая специализация `Block` / `BlockDesign` с наследованием контрактов (`props`, `types`, `properties.json`, `style.scss`). |
| Dependencies & Usages | A (100) | Экспорт `./Group` в `package.json`, `src/library/group.ts` и `@forward` в `src/library/style.scss` настроены корректно; D1 использует `@dxtmisha/constructor/Group`. |
| Modernity vs Legacy | A (100) | `import type` в `GroupDesign.tsx`, `satisfies GroupProps` в `props.ts` (TypeScript 5). |
| Component / Class / Hook Design | A (100) | `defaultsGroup` задаёт `{ area: 'group', tag: 'div', tagHeader: 'h4' }` и проверяется на уровне типов; `D1Group.vue` использует `inheritAttrs: false`, `defineSlots<GroupSlots>()`, `defineExpose(design.expose())`. |
| Security | A (100) | XSS-экранирование проверено во всех текстовых полях (`headline`, `label`, `description`) на клиенте и в Node SSR. |
| Accessibility & ARIA | A (100) | Собственный код `Group` корректно пробрасывает `Block.aria`; унаследованный вопрос по `role` для `<div>` и граничные кейсы `labelId`/`label`/`description` вынесены в `shared_fixes_needed`. |
| SSR & Isomorphism | A (100) | `Group.ssr.test.ts` (`4/4`) проверяет Node-окружение без `window`/`document`, изоляцию `ServerStorage`, `effectScope()`, числовой `0` и экранирование XSS. |
| Memory Safety | A (100) | Управление реактивным `effectScope()` и жизненным циклом делегировано `Block` / `DesignLogicAbstract`. |
| Bugs & Edge Cases | A (100) | В собственных файлах `Group` багов нет; `5` унаследованных багов в общих файлах зафиксированы с путями и воспроизведением. |
| Unit Tests | A (100) | Добавлен `testWarnings.ts`, расширены `Group.unit.test.ts` (`10`), `Group.test.ts` (`3`), `GroupDesign.test.ts` (`5`), `Group.ssr.test.ts` (`4`). |
| Project Rules | A (100) | Системные блоки `// :* [!]` не затронуты, `properties.json` не менялся, `style.scss` структурный, D1 `styleToken.scss` использует palette/opacity миксины без RAW HEX/RGB. |

## 2. Applied Immediate Fixes

1. **`packages/constructor/src/constructors/Group/GroupDesign.tsx:L1-L24` (`P2`, Modernity vs Legacy / Project Rules):** перевод типовых импортов на `import type` и добавление двуязычных `@template` в TSDoc.
   - *Результат:* `eslint` и `vitest` — чисто.
2. **`packages/constructor/src/constructors/Group/props.ts:L34-L42` (`P2`, Typing / Project Rules):** добавлено `satisfies GroupProps` к `defaultsGroup` для проверки ключей и типов значений по умолчанию на этапе компиляции с сохранением литеральных типов (`'group'`, `'div'`, `'h4'`).
   ```diff
    export const defaultsGroup = {
      area: 'group',
      tag: 'div',
      tagHeader: 'h4',
      ...{
        // :default [!] System label / Системная метка
        // :default [!] System label / Системная метка
      }
   -}
   +} satisfies GroupProps
   ```
   - *Результат:* совместимо с `D1Group/props.ts` (`Record<never, never>`), `eslint` и `vitest` — чисто.
3. **`packages/constructor/src/constructors/Group/__tests__/testWarnings.ts` (`P2`, Unit Tests):** добавлен перехватчик неожиданных `console.warn` / `console.error`, подключённый во всех 4 тестовых файлах `Group`.
4. **`packages/constructor/src/constructors/Group/__tests__/Group.{unit,test,ssr}.test.ts` и `GroupDesign.test.ts` (`P2`, Unit Tests):**
   - `Group.unit.test.ts`: добавлены тесты `effectScope()` (с DI-заглушкой `area`, выявившей unguarded `provide()` в `setAreaValue.ts`), граничных значений (`''`, `'   '`, `undefined`) и DI-переопределений `header` и `description`.
   - `Group.test.ts`: добавлен тест числового `0` во всех полях (`headline`, `label`, `caption`, `description`), динамической смены `tag`/`tagHeader` и экранирования XSS в `headline`, `label`, `description`.
   - `GroupDesign.test.ts`: добавлен явный тест `initClasses()` (все подклассы `headline`, `header`, `description`, `body`) и `initExpose()`.
   - `Group.ssr.test.ts`: добавлены тесты `effectScope()` в Node SSR, числового `0` и экранирования XSS.
   - *Результат:* `4` файла, `22/22` теста пройдены, `0` предупреждений.

### Проверка вспомогательных файлов и D1

- **`basicTypes.ts`:** пустой (нормально для чистого наследника `Block` без дополнительных типов).
- **`types.ts`:** корректно наследует `BlockComponents`, `BlockEmits`, `BlockExpose`, `BlockSlots`; блок `// :classes [!]` согласован с `properties.json` (`headline`, `header`, `description`, `body`).
- **`properties.json`:** `{ "link|block": "{d.block}" }` — без дизайн-токенов и внутренних состояний (не редактировался, `needs_constructor_regen: false`).
- **`style.scss`:** `@use "@dxtmisha/styles/properties" as ui;`, `@use "../Block/style" as block;`, `@include block.mixinBlock;` — чисто структурный стиль.
- **`index.ts`:** реэкспортирует `./Group`, `./GroupDesign`, `./props`, `./types`, `./basicTypes`.
- **`packages/d1/src/components/Ui/Group/`:** `D1Group.vue` (`inheritAttrs: false`, `D1Header`), `props.ts` (`GroupPropsBasic<IconProps, HeaderProps>`, `...defaultsGroup`), `properties.json` (`"main": "{d.group}"`, токены `{sys.spacing.*}`, `{sys.palette.primary}`, `{sys.opacity.*}`, `{font.bodyMedium}`), `styleToken.scss` (palette/opacity миксины, без HEX/RGB и физических `left`/`right`), `index.ts` (`DefineSetupFnComponent`) — полностью согласованы, правки не требуются (`needs_d1_ui_regen: false`).

## 3. Detailed Findings & Bugs

Собственных открытых замечаний `P0`–`P3` в файлах `Group` и `D1Group` нет.

### Отложенные исправления в общих файлах (`shared_fixes_needed`)

1. **`P1` — `packages/constructor/src/constructors/Header/HeaderInclude.ts:L161`:** заменить `labelId: props.labelId ?? (superBinds.labelId as string | undefined) ?? this.labelId` на `props.labelId || (superBinds.labelId as string | undefined) || this.labelId`, чтобы согласовать с `Block.getHeaderLabelId()` (`||`) и избежать висячего `aria-labelledby` при `props.labelId === ''` и заданном `headerAttrs.labelId`.
2. **`P1` — `packages/constructor/src/constructors/Header/HeaderInclude.ts:L158-L174`:** не перезаписывать `superBinds.label` пустой строкой `props.label === ''` (использовать `label: isFilledOrNumber(props.label) ? props.label : undefined` либо фильтровать пустой `label` перед `mergeProps`), чтобы при `headerAttrs.label` не возникало висячего `aria-labelledby`.
3. **`P1` — `packages/constructor/src/classes/DescriptionInclude.ts:L39`:** заменить `slots && 'description' in slots` на `Boolean(slots?.description)`, чтобы `{ description: undefined }` не порождал висячий `aria-describedby` при пустом `render()`.
4. **`P2` — `packages/constructor/src/functions/setAreaValue.ts:L11-L13`:** добавить проверку `if (getCurrentInstance()) { provide(AREA_PROP_NAME, value) }`, чтобы вызов `new Group(...)` / `new Block(...)` внутри `effectScope()` вне `setup()` не эмитил `[Vue warn]: provide() can only be used inside setup().`.
5. **`P2` — `packages/constructor/src/constructors/Block/Block.ts:L119-L143`:** оценить добавление `role="group"` (для `Group`) или `role="region"` (для `Block`), когда `tag === 'div'` и присутствует `aria-labelledby`, для строгого соответствия правилу WAI-ARIA 1.2 `aria-prohibited-attr` на элементах с неявной ролью `generic` (не применено локально, чтобы не менять публичное семантическое поведение без согласования).
