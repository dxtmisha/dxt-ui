# Code Review (Entity): `Tag`

Сводный пост-фиксовый архитектурный аудит сущности `packages/constructor/src/constructors/Tag/` (логика `TagInclude.ts`, `Tag.ts`, `TagDesign.tsx`, вспомогательные файлы `basicTypes.ts`, `props.ts`, `types.ts`, `properties.json`, `style.scss`, `index.ts`, набор тестов `__tests__/`) и её UI-обёртки `packages/d1/src/components/Ui/Tag/` (`D1Tag.vue`, `props.ts`, `properties.json`, `styleToken.scss`, `index.ts`, `D1Tag.mdx`, `D1Tag.stories.ts`, `wiki.ts`, `wikiData.ts`).

Персональные отчёты по файлам с логикой:
- [code_review_TagInclude.md](./code_review_TagInclude.md) (`100 / 100`, Grade A)
- [code_review_Tag.md](./code_review_Tag.md) (`100 / 100`, Grade A)
- [code_review_TagDesign.md](./code_review_TagDesign.md) (`100 / 100`, Grade A)

## 1. Итоговая сводка и оценка качества

**Оценка:** **89 → 100 / 100 (Grade A)** — `Fast Track`, нерешённых замечаний `P0`–`P3` нет (`0` блокеров).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Чёткое разделение `TagInclude` / `Tag` / `TagDesign` и обёртки `D1Tag.vue`; чистый [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/index.ts), `src/library/tag.ts` и экспорт `./Tag` в `package.json`. |
| Dependencies & Usages | A | `D1Tag` корректно подключает `D1Icon`, `defaultsTag`, `TagPropsBasic<IconProps>`; используется в `DemoTagPage.vue`, `DemoEcommercePage.vue` и Storybook-историях. |
| Modernity vs Legacy | A | Vue 3.5+ (`defineRender`, `defineSlots`, `defineExpose`), `DesignLogicAbstract`, `DesignConstructorAbstract`, `ComponentIncludeAbstract`, миксины `@dxtmisha/styles` (`flexInlineX`, `flexInlineCenter`, `paddingX`, `absoluteAfter`). |
| Component / Class / Hook Design | A | Согласованные контракты `basicTypes.ts`, `props.ts`, `types.ts`, `D1Tag.vue`, `D1Tag/props.ts`; слоты возвращают `any` по правилу проекта. |
| Security | A | Отсутствуют `v-html`/`innerHTML`, `eval`, небезопасные URL и регулярные выражения. |
| Accessibility & ARIA | A | `role="group"` (для `closable`) / `role="img"` (для статичных тегов) при `ariaLabel` на `span`/`div` с возможностью переопределения через `attrs`; `aria-disabled="true"` + `cursor: default` при `readonly`; `disabled` на `<button>`; область касания `24×24px` (WCAG 2.2 SC 2.5.8) на кнопке закрытия; контраст `#close` (`opacity: {sys.opacity.surface.high}` / hover `{sys.opacity.primary.high}` >= 3:1 в светлой и тёмной темах), `focus-visible` (`outline-color: as-color`), `forced-colors` и `prefers-reduced-motion`. |
| SSR & Isomorphism | A | Проверен полный SSR-рендер в Node (`typeof window === 'undefined'`), детерминированность HTML и изоляция `TextInclude` между конкурентными запросами (`AsyncLocalStorage` + `ServerStorage`). |
| Memory Safety | A | Собственных таймеров, глобальных слушателей и наблюдателей нет. |
| Bugs & Edge Cases | A | В данном проходе устранён неповеденческий баг `P1` в [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/style.scss#L45-L50): псевдоэлемент `::after` области касания `24×24px` ограничен селектором `&:is(button)`, чтобы не перехватывать клики поверх пользовательской кнопки внутри слота `#close` (`<span class="d1-tag__close">`). Проверено масштабирование иконок `sm` (`ref.spacing.3`), `md` (`ref.spacing.4`), `lg` (`ref.spacing.5`) при сохранении `12px` иконки закрытия внутри `16×16px` кнопки. |
| Unit Tests | A | Полный набор из 7 файлов в `packages/constructor/src/constructors/Tag/__tests__/` (5 тестовых файлов, 41 тест: `TagInclude.test.ts` — 7, `Tag.unit.test.ts` — 19, `TagDesign.test.ts` — 5, `Tag.test.ts` — 7, `Tag.ssr.test.ts` — 3; плюс `testWarnings.ts` и `testComponents.ts`) + 5 Storybook-историй в `D1Tag.stories.ts`. Все 41 тест и `eslint` проходят с `0` ошибками и `0` предупреждениями. |
| Project Rules | A | Полное разделение слоёв (`Tag/style.scss` — только структура/a11y, `D1Tag/properties.json` — только семантические токены и `@@palette`, `D1Tag/styleToken.scss` синхронизирован и чист без ручных правок вне `// :style [!]`). |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

1. **[style.scss:34-50](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/style.scss#L34-L50) — `P1` (Bugs & Edge Cases / Styling, неповеденческий)**
   - **Причина:** При использовании пользовательского слота `#close` (`TagDesign.tsx:78-87`) рендерится контейнер `<span class="d1-tag__close">` со встроенным содержимым (например, `<button @click="close">`). Миксин `@include ui.absoluteAfter(calc((100% - 24px) / 2))` создавал позиционированный (`position: absolute`) псевдоэлемент `::after` без `pointer-events: none` непосредственно на `<span class="d1-tag__close">`, который по порядку наложения CSS перекрывал статичную дочернюю кнопку внутри слота и перехватывал клики; кроме того, `cursor: pointer` применялся к самой `<span>`-обёртке слота.
   - **Исправление:** `@include ui.absoluteAfter(calc((100% - 24px) / 2))` и `cursor: pointer` ограничены селектором `&:is(button)` внутри `&__close`. Для штатной `<button class="d1-tag__close">` поведение и touch target `24×24px` полностью сохранены (причём `:disabled` и `[aria-disabled='true']` имеют более высокую специфичность `(0,2,0) > (0,1,1)`), а для `<span class="d1-tag__close">` слота `#close` клики свободно доходят до дочернего элемента.
   - **Проверка:** Прямая компиляция `mixinTag` через Dart Sass подтвердила корректный CSS; все 41 тест Vitest и `eslint` проходят с `0` ошибками.

```diff
--- a/packages/constructor/src/constructors/Tag/style.scss
+++ b/packages/constructor/src/constructors/Tag/style.scss
   &__close {
     @include ui.flexInlineCenter;
-    // WCAG 2.2 SC 2.5.8 minimum 24x24px touch target
-    @include ui.absoluteAfter(calc((100% - 24px) / 2));
 
     flex-shrink: 0;
     box-sizing: border-box;
     padding: 0;
     border-width: 0;
     background-color: transparent;
     color: inherit;
     font: inherit;
     appearance: none;
-    cursor: pointer;
+
+    &:is(button) {
+      // WCAG 2.2 SC 2.5.8 minimum 24x24px touch target
+      @include ui.absoluteAfter(calc((100% - 24px) / 2));
+
+      cursor: pointer;
+    }
```

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` нет (`0`). Сущность `Tag` полностью готова и верифицирована.

- **Устранённый `P3`:** В `packages/wiki` добавлен `Tag/slot.{en,ru}.mdx` (`icon`, `close`) и перегенерирован `D1Tag.mdx`.
