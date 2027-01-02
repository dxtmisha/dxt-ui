# Код-ревью сущности: `Result` (`@dxtmisha/constructor` + `@dxtmisha/d1`)

Сводный пост-фикс аудит сущности `src/constructors/Result/` (включая вспомогательные файлы `basicTypes.ts`, `props.ts`, `types.ts`, `properties.json`, `style.scss`, `index.ts`), обёртки `packages/d1/src/components/Ui/Result/` (`D1Result.vue`, `props.ts`, `properties.json`, `styleToken.scss`, `index.ts`, `D1Result.mdx`, `D1Result.stories.ts`, `wiki.ts`, `wikiData.ts`, `D1ResultAiWiki.vue`) и полного набора тестов Vitest (`__tests__/`).

Персональные отчёты по файлам с логикой:
- [code_review_ResultInclude.md](./code_review_ResultInclude.md)
- [code_review_Result.md](./code_review_Result.md)
- [code_review_ResultDesign.md](./code_review_ResultDesign.md)

## 1. Итоговая сводка и оценка качества

**Оценка сущности:** **81 → 100 / 100 (Grade A)** после устранения остаточных `P1`–`P3` замечаний и создания полного набора Vitest-тестов (5 тестовых файлов, 45 тестов).
**Статус гейта финализации:** **Без блокеров (Fast Track — `0` P0, `0` нерешённых P1, `0` P2)**

Все ранее замороженные `P0`/`P1`-блокеры подтверждены полностью решёнными в актуальном коде:
- **`#default` vs `#label` (`P0`):** `ResultSlots` наследует `LabelAlternativeSlots`, `LabelInclude` получает `alternativeSlots = true` и изолированный `getLabelSlots()`, `#default` рендерится однократно в `.d1-result__extra` без загрязнения `aria-labelledby`.
- **`D1Image` и `#image` (`P1`):** `&__image` имеет `position: relative`, в `D1Result/properties.json` заданы токен-размеры `#image` для `sm`/`md`/`lg`/`compact`, при отсутствии `image`-компонента пустые обёртки не создаются.
- **`#icon`, `compact` vs `size="md"`, токены (`P1`):** удалена дублирующая обёртка `.d1-result__icon`, мёртвая переменная `--d1-icon-font-size` заменена на рабочие `--d1-icon-width` и `--d1-image-font-size`, `~size.md` оставлен пустым (не перебивает `compact`), все 45 CSS-переменных в `D1Result/styleToken.scss` верифицированы в `packages/d1/src/styles/Ui/vars.scss`, а `border-radius: {sys.rounded.full}` перенесён в `D1Result/properties.json`.
- **`D1Actions` и `Skeleton`:** `D1Result.vue` передаёт `compMod: { actions: { paddingByIndent: false } }`, `Result.ts` переключает `align` на `'right'` при `actionsSecondary`, скелетон работает поэлементно (`classBorder`, `classBackground`, `classText`, `classTextVariant`, `buttonAttrs.isSkeleton`).

В текущем проходе выявлены и сразу устранены два оставшихся неповеденческих `P1`-дефекта (`Result.ts` — перезапись `buttonAttrs.isSkeleton` пользовательским `actionsAttrs.buttonAttrs`, и `Result/style.scss` — перезапись внутреннего выравнивания встроенного `D1Actions` селектором `&__actions`) и три `P2`-улучшения, а также написан полный набор тестов (5 файлов, 45 тестов).

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Чистая 3-файловая логика (`ResultInclude`, `Result`, `ResultDesign`) + `D1Result` с корректной композицией `D1Actions`, `D1Icon`, `D1Image` |
| Dependencies & Usages | A | Корректные экспорты в `index.ts`, `src/library/result.ts`, `src/library/style.scss`, `package.json`, `D1/src/library/*`; циклических зависимостей нет |
| Modernity vs Legacy | A | `DesignLogicAbstract`, `DesignConstructorAbstract`, `mergeProps`, `initSlot`, Vue 3.5+ `defineRender`/`defineSlots`/`defineExpose` |
| Component / Class / Hook Design | A | Строгие дженерики `ResultPropsBasic<ActionsProps, IconProps, ImageProps>`, `ResultExpose extends ConstrExpose<HTMLDivElement, object>`, чистые контракты слотов (`LabelAlternativeSlots`) |
| Security | A | Отсутствуют `v-html`/`innerHTML`, динамические `RegExp` или небезопасные URL |
| Accessibility & ARIA | A | `role="alert"` + `aria-live="assertive"` для `error`, `role="status"` + `aria-live="polite"` для остальных статусов, `aria-atomic="true"`, точные `aria-labelledby`/`aria-describedby`, условный `aria-hidden` для `dynamic`-иконок, `forced-colors` и `prefers-reduced-motion` |
| SSR & Isomorphism | A | Проверен в чистой Node-среде (`typeof window === 'undefined'`) с `createSSRApp` + `renderToString` и изоляцией запросов `ServerStorage` |
| Memory Safety | A | Нет слушателей, таймеров, observers или глобального состояния |
| Bugs & Edge Cases | A | Устранены баги потери `isSkeleton` в `actionsAttrs.buttonAttrs` и перебивания `D1Actions` align в `Result/style.scss`; проверены `0`, пустые строки, `File`, все 7 слотов |
| Unit Tests | A | 5 тестовых файлов + 2 вспомогательных (45 тестов: `ResultInclude.test.ts`, `Result.unit.test.ts`, `ResultDesign.test.ts`, `Result.test.ts`, `Result.ssr.test.ts`, `0` предупреждений) |
| Project Rules | A | Полное разделение слоёв стилей (`constructor/style.scss` — только структура/a11y, `d1/properties.json` — только токены и `@@palette`, все 45 CSS-переменных валидны, системные метки `// :* [!]` не затронуты), `eslint` `0` ошибок/предупреждений |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

Помимо исправлений, подробно отражённых в [code_review_Result.md](./code_review_Result.md) (`P1` слияние `actionsAttrs.buttonAttrs` с `isSkeleton`, `P2` отложенный `mergeProps` в `iconAttrs`, `P2` строгий тип `LabelAlternativeSlots | undefined` в `getLabelSlots()`) и [code_review_ResultDesign.md](./code_review_ResultDesign.md) (`P2` ленивый `getSkeletonClass` в `renderHeader()` и `renderMedia()`), на уровне вспомогательных файлов сущности выполнено:

1. **[style.scss:45-54](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/style.scss#L45-L54)** — **`P1` (неповеденческий баг / Styling Layer Separation)** (`Project Rules` / `Bugs & Edge Cases`)
   - **Причина:** Селектор `&__actions` безусловно задавал `display: flex; flex-wrap: wrap; align-items: center; justify-content: center;`. Поскольку `ActionsInclude` вешает `d1-result__actions` прямо на корневой элемент `<D1Actions class="d1-actions ... d1-result__actions">`, правило нарушало запрет переопределения внутреннего выравнивания дочернего компонента (`constructor-architecture-and-scaffolding.md`, раздел 8) и перебивало `--align--block` (`align-items: stretch`) и `--align--left` / `--align--right` у `D1Actions`. Ограничение `&:not(.#{ui.n('?actions')})` сохраняет flex-центрирование для сырого контейнера слота `#actions`, не вмешиваясь во внутреннюю раскладку встроенного `D1Actions`.
   - **Diff:**
     ```diff
        &__actions {
     -    display: flex;
     -    flex-wrap: wrap;
     -    align-items: center;
     -    justify-content: center;
          max-width: 100%;
     +
     +    &:not(.#{ui.n('?actions')}) {
     +      display: flex;
     +      flex-wrap: wrap;
     +      align-items: center;
     +      justify-content: center;
     +    }
        }
     ```
   - **Проверка:** Не затрагивает `properties.json` и системные метки (`needs_constructor_regen: false`, `needs_d1_ui_regen: false`); `D1Result/styleToken.scss` подключает `mixinResult` напрямую через `@include Result.mixinResult`.

2. **`packages/constructor/src/constructors/Result/__tests__/`** — **`P2`** (`Unit Tests`)
   - **Добавлены файлы:** `testWarnings.ts`, `testComponents.ts`, `ResultInclude.test.ts` (4 теста), `Result.unit.test.ts` (22 теста), `ResultDesign.test.ts` (6 тестов), `Result.test.ts` (11 тестов), `Result.ssr.test.ts` (2 теста).
   - **Проверка:** `cd packages/constructor && npx vitest run src/constructors/Result/__tests__/` — **5 test files, 45/45 tests passed**, `npx eslint packages/constructor/src/constructors/Result/` — **0 errors, 0 warnings**.

## 3. Подробные замечания и ошибки (P0–P3)

Нерешённых замечаний `P0`–`P3` нет. Сущность полностью готова и прошла пост-фикс проверку.

- **Устранённый `P3`:** В `packages/wiki` добавлен `Result/slot.{en,ru}.mdx` (`icon`, `image`, `subtitle`, `actions`), в `wikiDescriptionsResult.ts` подключено событие `Image:event.load` и локальные слоты, и перегенерирован `D1Result.mdx`.

## 4. Исправление после ревью `Hero` (2027-01-02)

- **`P2` (исправлено)**: в режиме скелетона общие `buttonAttrs` / `buttonSecondaryAttrs` заменяли значения по умолчанию дизайн-компонента, и вторичная кнопка `D1Result` становилась залитой. `isSkeleton` ставится на элементы списков через `ActionsInclude.getSkeletonProps`. Описание прежнего исправления выше про слияние `buttonAttrs` устарело.
- **`P3` (исправлено)**: обёртка слота, который ничего не вывел (`subtitle`, `image`, `icon`, `actions`, слот по умолчанию), занимала место (`style.scss`, `:empty`).
- **Не менялись** три замечания `P3`, это решения, а не ошибки: настройка `role` / `aria-live` (новый публичный API), `aria-hidden` у слота `#icon` (иконка декоративна, для значимой графики есть `#image`), `ResultInclude.is` без `resultAttrs` (общее поведение всех `*Include`).
- **Проверка**: тесты `Actions`, `Hero`, `Result` — 149 из 149, story-тесты `Hero` и `Result` — 11 из 11, axe на `/component-result` без нарушений, контраст не ниже 6.28.
