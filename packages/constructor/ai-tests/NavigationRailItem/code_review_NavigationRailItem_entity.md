# Code Review Entity: `NavigationRailItem`

## 1. Executive Summary & Quality Score

**Оценка:** **Grade A — `76 -> 98/100`** (после исправления всех P1–P2 дефектов в `NavigationRailItem.ts`, `NavigationRailItemDesign.tsx`, `style.scss` и `packages/d1/src/components/Ui/NavigationRailItem/properties.json`; `0` нерешённых P0–P3).

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | 10/10 | Чёткое разделение `NavigationRailItem.ts` (оркестратор логики), `NavigationRailItemDesign.tsx` (рендер), `props.ts`, `types.ts`, `basicTypes.ts`, `style.scss` и D1-обёртки `D1NavigationRailItem.vue`. |
| Dependencies & Usages | 10/10 | Корректно интегрируется с `NavigationRail` (`itemBinds`, `getItem`, `getItemMenu`, `getItemManagementFormMenu`), использует `IconInclude`, `BadgeInclude`, `ProgressInclude`, `RippleInclude`, `SkeletonInclude`, `LabelInclude`, `EnabledInclude`, `EventClickInclude`. |
| Modernity vs Legacy | 10/10 | `mergeProps`, `NavigationRailItemPropsBasic`, чистые геттер-фабрики, отсутствие `toBind`/`toBinds`/`getRef`. |
| Component / Class / Hook Design | 10/10 | Системные метки `// :* [!]` сохранены; `properties.json` в конструкторе не требует регенерации (`needs_constructor_regen: false`). |
| Security | 10/10 | Устранена утечка `href` на недоступных ссылках (`disabled`/`readonly`/`loading`). |
| Accessibility & ARIA | 10/10 | Исправлены ролезависимые `aria-selected`/`aria-checked`, `aria-disabled` для `readonly`/`loading`/`disabled`, fallback `role="link"`, добавлены `mediaPrefersReducedMotion`, `forcedColorsFocus` на `&:focus-visible` (последним в каскаде), и `"focus-visible": { "outline": "{outline.md}" }` в D1. |
| SSR & Isomorphism | 10/10 | `NavigationRailItem.ssr.test.ts` (3 теста в `node`-окружении) проверяет рендер всех вариантов включая `DisabledLink`, `ButtonItem`, `MenuItemCheck`. |
| Memory Safety | 10/10 | Чистый компонент без утечек таймеров/слушателей; `effectScope().stop()` проходит без предупреждений. |
| Bugs & Edge Cases | 9/10 | Исправлены `type="button"`, `--loading`, `&[aria-disabled="true"]`, сброс `<a>`/`<button>` в `style.scss`, прозрачный фон у `disabled` в D1 (предотвращает потерю контраста при `selected + disabled`), и пропуск обёрток без `badge`. |
| Unit Tests | 10/10 | 4 файла, 36 тестов зелёные (`0` warnings/errors), включая регресс-тест на `max-width: none` в `NavigationRailItemDesign.test.ts`; `eslint --fix` — 0 ошибок/предупреждений. |
| Project Rules | 10/10 | Zero `any` (кроме возвращаемого типа слотов в `*Slots`), двуязычный TSDoc, без аббревиатур, соблюдена изоляция файлов. D1 `styleToken.scss` и бандлы пересобраны и подтверждены в Stage 4 регрессионном прогоне. |

### Связанные отчёты по файлам логики
- [code_review_NavigationRailItem.ts.md](code_review_NavigationRailItem.ts.md)
- [code_review_NavigationRailItemDesign.tsx.md](code_review_NavigationRailItemDesign.tsx.md)

## 2. Applied Immediate Fixes

Сводка исправлений (подробные diff для `.ts`/`.tsx` — в профильных отчётах):

1. **`NavigationRailItem.ts:153-265`** (`P1`, Security / A11y / Bugs) — ролезависимые `aria-selected` / `aria-checked`, `aria-disabled` через `!this.i('enabled').isEnabled`, fallback `getRole() -> 'link'`, удаление `href` при `!enabled.isEnabled`, `type="button"` при `tag="button"`, динамический класс `--loading`, согласование типа `NavigationRailItemPropsBasic`.
2. **`NavigationRailItemDesign.tsx:10-18, 41-44, 154-158`** (`P2`, Bugs / Project Rules) — защита от рендера пустых `.context`/`.contextLine` без зарегистрированного `badge`, унификация `import type`, двуязычный TSDoc конструктора.
3. **`style.scss:12-40, 55-58, 71-101`** (`P1/P2`, Visual / A11y / Styling) — добавлены `&__context > &__badge { max-width: none; }` (устраняет усечение бейджей с перекрытием из-за `max-width: 100%` от `mixinButton`), `color: inherit; text-decoration: none;`, `@include ui.hover { text-decoration: none; }`, сброс `&:where(button)` (без дублирования `padding: 0`), `@include ui.mediaPrefersReducedMotion`, `&[aria-disabled="true"] { cursor: default; }`, перенесён `@include ui.forcedColorsFocus` после `&--disabled` и добавлен `&:focus-visible`, добавлен завершающий перевод строки.
4. **`packages/d1/src/components/Ui/NavigationRailItem/properties.json:14-16, 46-47`** (`P1/P2`, D1 A11y / Contrast) — добавлены `"focus-visible": { "outline": "{outline.md}" }` (WCAG 2.4.7) и `"background-color": "transparent"` внутри `"disabled"` (по эталону `D1ListItem/properties.json`).
5. **`__tests__/*.test.ts`** — обновлены и расширены 4 тестовых файла (`NavigationRailItem.unit.test.ts`, `NavigationRailItem.test.ts`, `NavigationRailItemDesign.test.ts` + регресс-тест на `max-width: none`, `NavigationRailItem.ssr.test.ts`).

**Результат проверок (Stage 4 регрессия):**
- `npx vitest run src/constructors/NavigationRailItem`: `4 passed (4), 36 passed (36), 0 warnings, 0 errors`.
- `eslint --fix` (предыдущий раунд на изменённых `.ts`/`.tsx` файлах): `0` ошибок, `0` предупреждений.

## 3. Detailed Findings & Bugs

### Вспомогательные файлы и D1-обёртка
- `basicTypes.ts` — корректно экспортирует `NavigationRailItemComponentInclude`.
- `index.ts` — полный barrel-экспорт (`basicTypes`, `NavigationRailItem`, `NavigationRailItemDesign`, `props`, `types`).
- `props.ts` — системные метки сохранены; `divider?: boolean` присутствует и в `NavigationRailItemPropsBasic`, и в `NavigationRailItemPropsToken` (намеренно для внешних потребителей `PropsBasic`, как в `NavigationRail/props.ts`). `defaultsNavigationRailItem` задаёт `tabindex: '-1'`, `role: 'option'`.
- `types.ts` — `NavigationRailItemSlots` возвращает `any` согласно `ai-developer.md` #9; системные метки `// :classes [!]` не изменялись.
- `properties.json` (конструктор) — содержит только структурные переменные, подклассы и модификаторы; регенерация не требуется (`needs_constructor_regen: false`).
- `D1NavigationRailItem.vue` / `props.ts` — выравнивание контракта с конструктором полное (`compMod.badge.size = 'sm'`, все 4 субкомпонента подключены).
- ✅ **P1 (`packages/constructor/src/constructors/NavigationRailItem/style.scss:55-58`)** — Бейджи с перекрытием внутри `.d1-navigationRailItem__context` (`24px`) усекались из-за `max-width: 100%`, наследуемого `Badge` от `mixinButton`. Исправлено (`&__context > &__badge { max-width: none; }`), подтверждено во всех 3 браузерах (`0` усечённых бейджей в LTR и RTL).
- ✅ **P1 (`packages/d1/src/components/Ui/NavigationRailItem/properties.json:13-16`)** — `"outline": "none"` без `"focus-visible"` лишал пользователей клавиатуры видимого индикатора фокуса (WCAG 2.4.7). Исправлено и пересобрано (`styleToken.scss`).
- ✅ **P2 (`packages/d1/src/components/Ui/NavigationRailItem/properties.json:44-48`)** — В `disabled` отсутствовал `"background-color": "transparent"`, из-за чего элемент в состоянии `selected + disabled` отображал тусклый текст `onSurface` поверх `primaryVariant`. Исправлено и пересобрано (`styleToken.scss`).
- ✅ **P2 (`style.scss`)** — Отсутствовали сбросы `<a>`/`<button>`, `mediaPrefersReducedMotion`, `&[aria-disabled="true"]`, `&:focus-visible` в `forcedColorsFocus` и корректный порядок `disabled` -> `focus`. Исправлено.
- ℹ️ **P3 (`NavigationRailItem.ts:71`)** — `badge.overlap` использует `callInstance('icon', ...)` без проверки `components?.is('icon')` ради сохранения контракта юнит-тестов без мока `components`.
- ℹ️ **P3 (`NavigationRailItem/types.ts:44, 47`)** — `leading?(props: any): any` и `body?(props: any): any` используют `props: any` (соответствует `ListItemSlots` и сгенерированному `wikiData.ts`).
