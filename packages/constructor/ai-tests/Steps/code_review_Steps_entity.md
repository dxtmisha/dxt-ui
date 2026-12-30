# Код-ревью сущности: `Steps`

Сводный пост-фикс архитектурный аудит сущности `packages/constructor/src/constructors/Steps/` (включая вспомогательные файлы [basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/basicTypes.ts), [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/props.ts), [types.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/types.ts), [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/properties.json), [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/style.scss), [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/index.ts), набор тестов `__tests__/`) и обёртки D1 `packages/d1/src/components/Ui/Steps/` ([D1Steps.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/D1Steps.vue), [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/props.ts), [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/properties.json), [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/styleToken.scss), [D1Steps.mdx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/D1Steps.mdx), [D1Steps.stories.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/D1Steps.stories.ts)).

Персональные отчёты по файлам с логикой:
- [code_review_StepsState.md](./code_review_StepsState.md): **A (100/100)**
- [code_review_StepsInclude.md](./code_review_StepsInclude.md): **A (99/100)**
- [code_review_Steps.md](./code_review_Steps.md): **A (97/100 -> 99/100)**
- [code_review_StepsDesign.md](./code_review_StepsDesign.md): **A (98/100)**

## 1. Итоговая сводка и оценка качества

**Оценка:** **B (83/100) -> A (100/100)**

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чистая 4-файловая логика (`StepsState`, `StepsInclude`, `Steps`, `StepsDesign`) + вспомогательные контракты + `D1Steps.vue` с композицией `D1Icon`. В `Steps/style.scss` — только структура/a11y; в `D1Steps/properties.json` — токены, `@@palette`, `~size`, `~dot`, `media-max\|sm`. |
| Dependencies & Usages | A | Корректные экспорты в `index.ts`, `src/library/steps.ts`, `package.json`; использование `ModelEmits<number>`, `ModelProps<number, number>`, `ConstrExpose<HTMLElement, object>`, `StepsItem<Icon>`; все 46 CSS-переменных D1 верифицированы в `vars.scss`. |
| Modernity vs Legacy | A | `DesignLogicAbstract`, `DesignConstructorAbstract`, Vue 3.5+ `defineRender`/`defineSlots`/`defineExpose`, `mergeProps`, `getBind`, `isRtl`, `isMetaKey`; строгий TS без `any` (кроме возвращаемого типа слотов в `StepsSlots` по правилу проекта). |
| Component / Class / Hook Design | A | Единый поток данных `props/v-model -> ModelValueInclude -> StepsState <-> Steps <-> StepsDesign`, чёткое разделение `disabled` vs `readonly`, точечный `getSkeletonClass()`, корректное сворачивание горизонтального режима в вертикальный на `media-max\|sm`. |
| Security | A | Отсутствуют XSS/инъекции, сырой HTML и небезопасные URL; DOM-запросы фокуса ограничены BEM-классом кнопки шага. |
| Accessibility & ARIA | A | `<nav aria-label>` + `<ol>` + `<li>`, `aria-current="step"`, `aria-invalid="true"`, `aria-disabled="true"` для `readonly` без потери фокусируемости, sr-only подписи статусов, RTL-клавиатура (`Arrow*`/`Home`/`End`, IME/meta guard), `forced-colors` (исправлено сочетание active+disabled) и `prefers-reduced-motion`. |
| SSR & Isomorphism | A | Полный SSR-рендер всех режимов (default, clickable/linear, error, vertical/dot, readonly, disabled, skeleton, empty) подтверждён в Node-среде с детерминированным HTML и конкурентной изоляцией запросов (`AsyncLocalStorage` + `ServerStorage`). |
| Memory Safety | A | Очистка наблюдателей в `EffectScope`, отсутствие динамических кэш-ключей в `components.render()`, ленивое создание `SkeletonInclude` через `canCreate`. |
| Bugs & Edge Cases | A | В текущем проходе выявлены и исправлены: баг специфичности `dot` + `disabled` (`(0,5,0) > (0,4,0)`) и hover-подсветка на отключённых/linear-заблокированных кнопках в `D1Steps/properties.json`, конфликт `active`+`disabled` в `forced-colors` (`style.scss`), лишнее копирование в `Steps.binds`. |
| Unit Tests | A | Создан полный набор из 8 файлов (6 тестовых файлов, 34 теста + 2 хелпера) в `packages/constructor/src/constructors/Steps/__tests__/`: `StepsState.test.ts` (8), `StepsInclude.test.ts` (3), `Steps.unit.test.ts` (10), `StepsDesign.test.ts` (5), `Steps.test.ts` (5), `Steps.ssr.test.ts` (3). Все 34/34 pass, ESLint 0 errors / 0 warnings. |
| Project Rules | A | Полный двуязычный TSDoc, порядок членов класса, нулевые сокращения, системные метки `// :* [!]` не затронуты, `D1Steps` перегенерирован (`styleToken.scss` и `D1Steps.mdx` синхронизированы). |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`packages/d1/src/components/Ui/Steps/properties.json:215-228`** — **`P1` (неповеденческий визуальный баг каскада), Bugs & Edge Cases**:
   - **Причина**: В блоке `&.??--dot` правила статусов `& .??__item.??--status--process/finish/error .??__indicator` компилировались в селектор специфичности `(0,5,0)`, что перекрывало правило отключённого состояния `& .??__item.??--disabled, &.??--disabled .??__item` (`(0,4,0)`). В результате `<D1Steps dot disabled />` или отключённый шаг в режиме `dot` сохранял яркий цвет `primary`/`error` (`primary-high`) вместо нейтрального серого (`onSurface` + `opacity.disabled`).
   - **Исправление**: Ограничение 3 селекторов статуса внутри `&.??--dot` через `&:not(.??--disabled) .??__item.??--status--*:not(.??--disabled) .??__indicator`.
   ```diff
   -    "& .??__item.??--status--process .??__indicator": {
   +    "&:not(.??--disabled) .??__item.??--status--process:not(.??--disabled) .??__indicator": {
          "palette-background": "{sys.palette.primary}",
          "background-opacity": "{sys.opacity.primary.high}"
        },
   -    "& .??__item.??--status--finish .??__indicator": {
   +    "&:not(.??--disabled) .??__item.??--status--finish:not(.??--disabled) .??__indicator": {
          "palette-background": "{sys.palette.primary}",
          "background-opacity": "{sys.opacity.primary.high}"
        },
   -    "& .??__item.??--status--error .??__indicator": {
   +    "&:not(.??--disabled) .??__item.??--status--error:not(.??--disabled) .??__indicator": {
          "background-color": "{sys.palette.error}",
          "background-opacity": "{sys.opacity.primary.high}"
        }
   ```
   - **Проверка:** Перегенерация `npm run ui -- --name steps` выполнена, `styleToken.scss` синхронизирован и верифицирован.

2. **`packages/d1/src/components/Ui/Steps/properties.json:32-45`** — **`P2`, Interactive States / Styling Consistency**:
   - **Причина**: Блок `~clickable > &:not(.??--readonly) > #button > hover` компилировался в `@include ui.hover('.d1-steps')`, который проверяет `:not(:disabled, --disabled, --readonly, --loading)` только на корневом `<nav>`, но не на конкретной `<button class="d1-steps__button" disabled>`. Наведение на индивидуально отключённый (`item.disabled`) или заблокированный в режиме `linear` будущий шаг показывало hover-подсветку при курсоре `not-allowed`. Также отсутствовало состояние `active` (`{sys.opacity.pressed}`).
   - **Исправление**: Обёртывание `hover` и добавление `active` внутри `"&:not(:disabled)"` на `#button`.
   ```diff
      "~clickable": {
        "&:not(.??--readonly)": {
          "#button": {
   -        "hover": {
   -          "gradient-opacity": "{sys.opacity.hover}"
   +        "&:not(:disabled)": {
   +          "hover": {
   +            "gradient-opacity": "{sys.opacity.hover}"
   +          },
   +          "active": {
   +            "gradient-opacity": "{sys.opacity.pressed}"
   +          }
            }
          }
        }
      },
   ```

3. **`packages/d1/src/components/Ui/Steps/properties.json:161-169`** — **`P2`, Palette & Contrast Consistency**:
   - **Причина**: У индикатора `& .??__item.??--status--process .??__indicator` с контрастным `"color": "{sys.palette.onPrimary}"` не был явно задан `"color-opacity": "{sys.opacity.primary.high}"` (наследовался `surface.high`).
   - **Исправление**: Добавлен `"color-opacity": "{sys.opacity.primary.high}"`.

4. **`packages/constructor/src/constructors/Steps/style.scss:162-175`** — **`P2`, Accessibility (`forced-colors`)**:
   - **Причина**: В `@include ui.mediaForcedColors` активный шаг, который одновременно отключён (`<D1Steps disabled :value="0" />` или `item.disabled: true` на активном индексе), получал `@include ui.forcedColorsSelected` (`Highlight`) на индикаторе вместо `GrayText`, поскольку `@include ui.forcedColorsDisabled` применялся только к `__item`, а не к `__indicator`.
   - **Исправление**: Добавлен guard `:not(.#{ui.n('?steps--disabled')})` для активного индикатора и `@include ui.forcedColorsDisabled` для `__indicator` внутри отключённого `__item`.
   ```diff
          @include ui.subclass('item') {
   -        &.#{ui.n('?steps--active')} {
   +        &.#{ui.n('?steps--active')}:not(.#{ui.n('?steps--disabled')}) {
              @include ui.subclass('indicator') {
                @include ui.forcedColorsSelected;
              }
            }

            &.#{ui.n('?steps--disabled')} {
              @include ui.forcedColorsDisabled;
   +
   +          @include ui.subclass('indicator') {
   +            @include ui.forcedColorsDisabled;
   +          }
            }
          }
   ```

5. **`packages/constructor/src/constructors/Steps/Steps.ts:111-113`** — **`P2`, Light Optimization**:
   - **Причина**: Удалено избыточное копирование `{ ...this.aria }` в `get binds()`.

6. **`packages/constructor/src/constructors/Steps/__tests__/`** — **Полный набор Vitest-тестов**:
   - Созданы `testWarnings.ts`, `testComponents.ts`, `StepsState.test.ts`, `StepsInclude.test.ts`, `Steps.unit.test.ts`, `StepsDesign.test.ts`, `Steps.test.ts`, `Steps.ssr.test.ts`.
   - Проверка: `cd packages/constructor && npx vitest run src/constructors/Steps/__tests__/` → **6 passed (6), 34 passed (34)**; `npx eslint packages/constructor/src/constructors/Steps/` → **0 errors, 0 warnings**.

## 3. Подробные замечания и ошибки (P0–P3)

Нерешённых замечаний `P0`–`P3` нет (`0`). Все ранее отмеченные `P3` устранены:

1. **Локализация sr-only суффиксов статуса (`Steps.ts`, `StepsDesign.tsx`, `Steps/props.ts`):** зарегистрирован ключ `completed` (`textCompleted`) в `textTypes.ts` / `TextIncludeInstance.ts` / `TextInclude.ts`, подключены `TextCompletedPropsInclude` и `TextErrorPropsInclude`, добавлен `Steps.getItemStatusText()`, обновлены тесты.
2. **Документация слотов и `expose` (`packages/wiki` → `D1Steps.mdx`):** добавлены `Steps/{expose,slot}.{en,ru}.mdx` (`getCurrent`, `setCurrent`, `next`, `previous`, `item`, `indicator`), пересобран `packages/wiki` и перегенерирован `D1Steps.mdx`.
3. **Удалён пустой геттер `Steps.classes`:** удалён из `Steps.ts`, `StepsDesign.initClasses()` использует `main: {}`.
