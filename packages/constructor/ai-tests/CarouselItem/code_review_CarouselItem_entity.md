# Код-ревью сущности: `CarouselItem`

Директория: [CarouselItem](../../src/constructors/CarouselItem)

## 1. Итог и оценка качества

**Оценка: A (100/100)**, до исправлений C (`71/100`, Frozen).
Все выявленные дефекты уровней `P1`–`P3` исправлены в конструкторе, стилях, тестах, документации и демо-стенде, пакеты `@dxtmisha/constructor` и `@dxtmisha/d1` пересобраны, реестр [ai-review.md](../../ai-review.md) обновлён.

Пофайловые отчёты:

| Файл | До | После |
| --- | :---: | :---: |
| [CarouselItemData.ts](./code_review_CarouselItemData.md) | 85 (cap C) | 100 |
| [CarouselItem.ts](./code_review_CarouselItem.ts.md) | 96 | 100 |
| [CarouselItemDesign.tsx](./code_review_CarouselItemDesign.md) | 98 | 100 |

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | `CarouselItemData`, DI-оркестратор `CarouselItem` (`canCreate` для `ImageInclude`/`SkeletonInclude`) и `CarouselItemDesign` |
| Зависимости и использование | A | Зависит от `Image` и `Skeleton`; общий `EventClickInclude` проверен после коммита `8ed4a032f` без регрессий; циклов нет |
| Современность (vs Legacy) | A | Vue 3 JSX, `defineRender`, `mergeProps`, ленивое инстанцирование, строгий TS |
| Дизайн сущности | A | `index.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, [style.scss](../../src/constructors/CarouselItem/style.scss) и слой [D1CarouselItem](../../../d1/src/components/Ui/CarouselItem/D1CarouselItem.vue) согласованы |
| Безопасность | A | Безопасное экранирование текста в слотах, защита внешних ссылок (`rel="noopener noreferrer"`), фильтрация вложенных кликов |
| Доступность и ARIA | A | Исправлены WCAG 2.5.3 `aria-label` на ссылках, контраст ссылок `<a>` в тёмной теме, `prefers-reduced-motion: reduce`, `forced-colors: active` (`--selected`) и видимый `:focus-visible` (`2px solid`, `-2px` offset) |
| SSR и изоморфизм | A | Node SSR-тесты (`4/4` PASS с `ServerStorage.reset()`), гидратация без ошибок |
| Безопасность памяти | A | Нет слушателей, наблюдателей и таймеров |
| Баги и граничные случаи | A | Нулевые (`0`), пустые, отрицательные (`-1.5`) значения, `hideUnselected` (`inert`/`tabindex="-1"`/`aria-hidden`) и изоляция кликов от вложенных кнопок подтверждены тестами |
| Unit-тесты и Storybook | A | `5/5` файлов Vitest (`43/43` PASS); [D1CarouselItem.stories.ts](../../../d1/src/components/Ui/CarouselItem/D1CarouselItem.stories.ts) и документация в [packages/wiki](../../../wiki/src/media/descriptions/wikiDescriptionsCarouselItem.ts) синхронизированы |
| Правила проекта | A | Двуязычный JSDoc/TSDoc, системные метки соблюдены, `/* #__PURE__ */` на константе модуля, без `any` в логике и без сокращений |

## 2. Применённые автоматические исправления (`P1`–`P3`)

| Уровень | Что исправлено | Где |
| --- | --- | --- |
| `P1` | `aria-label` больше не затирает видимый текст `<a>` (`href`/`to`/`role="link"`) и не ставится на `<a>` без назначения и роли (`resolveAriaLabel`) | [CarouselItemData.ts](../../src/constructors/CarouselItem/CarouselItemData.ts#L31-L51) |
| `P1` | Добавлены `color: inherit`, `text-decoration: none` и `@include ui.hover { text-decoration: none; }` — устранён контраст `1.22:1` ссылок в тёмной теме | [style.scss](../../src/constructors/CarouselItem/style.scss#L12-L21) |
| `P2` | Добавлены `@include ui.forcedColorsSelected` и `@include ui.mediaPrefersReducedMotion` (`&#{&}` для приоритета над токенными transition) | [style.scss](../../src/constructors/CarouselItem/style.scss#L41-L60) |
| `P2` | Изолированы клики от вложенных интерактивных элементов слота (`NESTED_CONTROL_SELECTOR`, `isNestedControlClick`) | [CarouselItem.ts](../../src/constructors/CarouselItem/CarouselItem.ts#L19-L32) |
| `P2` | Добавлен `ServerStorage.reset()` в SSR-тестах | [CarouselItem.ssr.test.ts](../../src/constructors/CarouselItem/__tests__/CarouselItem.ssr.test.ts) |
| `P3` | Добавлен `:focus-visible` (`outline-width: 2px; outline-offset: -2px`), расширены unit/integration/SSR тесты, обновлены MDX/Storybook/демо | [style.scss](../../src/constructors/CarouselItem/style.scss#L45-L51) |

```diff
--- a/packages/constructor/src/constructors/CarouselItem/style.scss
+++ b/packages/constructor/src/constructors/CarouselItem/style.scss
+  color: inherit;
+  text-decoration: none;
+
+  @include ui.hover {
+    text-decoration: none;
+  }
...
+  &--selected {
+    @include ui.forcedColorsSelected;
+  }
+
+  &:focus-visible {
+    outline-style: solid;
+    outline-width: 2px;
+    outline-offset: -2px;
+  }
+
+  &#{&} {
+    @include ui.mediaPrefersReducedMotion {
+      transition-duration: 0s;
+      transition-property: none;
+    }
+  }
```

## 3. Подробные находки и дефекты (`P0`–`P3`)

Открытых находок `P0`–`P3` нет. Пакеты `@dxtmisha/constructor` и `@dxtmisha/d1` пересобраны, `Vitest` (`5/5`, `43/43` PASS), `ESLint` (`0`), `vue-tsc` (`0`) и кроссбраузерный регресс ([test-report.md](./test-report.md), `25 ✅ / 2 ⚠️ / 0 ❌`) подтверждены.
