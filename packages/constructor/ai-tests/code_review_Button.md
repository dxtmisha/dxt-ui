# Entity Code Review: `Button` (`packages/constructor/src/constructors/Button/`)

**Директория:** [Button](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Button) · **UI-обёртка:** [D1Button](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Button)
**Дата прогона:** 2026-12-23 (UTC+7)
**Связанные отчёты:**
[Button.ts](./code_review_Button.ts.md) · [ButtonDesign.tsx](./code_review_ButtonDesign.md) · [ButtonInclude.ts](./code_review_ButtonInclude.md) · [test-report.md](./Button/test-report.md)

## 1. Executive Summary & Quality Score

- **Оценка сущности:** **86 / 100 (`B`, Frozen) → 98 / 100 (`A`, Fast Track)** *(исправлен `P1` / `FAIL-003`: неактивные ссылки-кнопки `href`/`to` не получают `href` в DOM в `Button.ts:get eventList()`, а `EventClickInclude.ts` блокирует навигацию при `readonly`/`loading` на клике и `Enter`, сохраняя `icon-trailing` и программный `options`; также обновлены устаревшие утверждения в `EventClickInclude.test.ts` и `Chip.unit.test.ts`)*
- **Гейт:** **Fast Track** (`0` нерешённых `P0`/`P1`; `@dxtmisha/constructor` и `@dxtmisha/d1` пересобраны и проверены без CSR-патчей)
- **Quality Gate:** `eslint` (`Button`, `EventClickInclude.ts`, `EventClickInclude.test.ts`, `Chip.unit.test.ts`, `DemoButtonPage.vue`) — `0` ошибок/предупреждений, `vue-tsc --noEmit` (`constructor`, `d1`) — `0` ошибок, `vitest` (`Button`, `ButtonGroup`, `EventClickInclude`, `Chip`, `ListItem`, `TabItem`, `NavigationItem`, `InputPhone`, `InputPhoneDialCode`) — **`55/55` файлов (`362/362` тестов)**, сборка `constructor` + `d1` — exit `0` (`styleToken.css`: `has :lang: false`, `has dir=rtl: true`), Chromium на чистом `packages/d1/dist` без патчей и алиасов: `Button` — **`17` ✅ / `1` ⚠️ / `0` ❌** (`1354` запросов), `InputPhoneDialCode` — **`15/15` ✅** (`1353` запросов), `InputPhone` — **`96/96` масок** (`2705` запросов), везде `0` ошибок/предупреждений консоли и сети.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистая декомпозиция на `Button` (7 ленивых зависимостей + DI), `ButtonDesign`, `ButtonInclude`. |
| Dependencies & Usages | A | Все зависимости (`EnabledInclude`, `EventClickInclude`, `LabelInclude`, `IconTrailingInclude`, `ProgressInclude`, `RippleInclude`, `SkeletonInclude`) проверены в `ai-review.md`. |
| Modernity vs Legacy | A | `ConstrItems`, `mergeProps`, `DesignLogicAbstract`, `DesignConstructorAbstract`. |
| Component / Class / Hook Design | A | `binds.disabled` выводится только при `this.tag === 'button'`; ветка `this.tag === 'a'` корректно обрабатывает `href`/`to` без явного `tag`. |
| Security | A | Нет `v-html`/`innerHTML`; `target="_blank"` с `rel="noopener noreferrer"` (`relUnsafeCount: 0`); XSS экранирован (`xssImgCount: 0`). |
| Accessibility & ARIA | A | Целевые размеры `32–64px` (`smallTargetsCount: 0`), `aria-label` на иконочной кнопке (`48×48px`), `role="button"`/`tabindex="0"`/`aria-disabled="true"` без невалидного `disabled` на `span`, `aria-disabled="true"` + `tabindex="-1"` на `a[disabled]`, `aria-disabled="true"` на `<button readonly>`. |
| SSR & Isomorphism | A | `Button.ssr.test.ts` (`4/4`) проходит в Node. |
| Memory Safety | A | Нет ручных слушателей/таймеров/observers. |
| Bugs & Edge Cases | A | Замена `:dir(rtl)`/`:dir(ltr)` на `[dir="rtl"]`/`.dir-rtl`/`[dir="ltr"]`/`.dir-ltr` устраняет поломку LightningCSS (`:lang(...)`) при `<html lang="en" dir="rtl">`. |
| Unit Tests | A | `Button`, `ButtonGroup`, `EventClickInclude`, `Chip`, `ListItem`, `TabItem`, `NavigationItem`, `InputPhone`, `InputPhoneDialCode` — `55/55` файлов (`362/362` тестов) проходят. |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет `any`, системные метки не нарушены, `properties.json`/`props.ts`/`types.ts`/`basicTypes.ts`/`index.ts` в порядке. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`P1` (`packages/constructor/src/constructors/Button/style.scss:115-118`):** заменены `:dir(rtl)` / `:dir(ltr)` (которые LightningCSS в продакшн-сборке разворачивал в `:lang(...)`) на `[dir="rtl"] &--labelDir--ltr`, `.dir-rtl &--labelDir--ltr`, `[dir="ltr"] &--labelDir--rtl`, `.dir-ltr &--labelDir--rtl`.
2. **`P1` (`packages/constructor/src/constructors/Button/Button.ts:153-187`):**
   - `binds.disabled` выводится только при `this.tag === 'button'` (на `<span>`/`<a>`/`<div>` атрибут `disabled` не попадает).
   - Для `this.tag === 'a'` при `!enabled.isEnabled` добавляется `aria-disabled="true"`, а при `enabled.isDisabled` — также `tabindex: '-1'`.
3. **`P2` (`packages/constructor/src/constructors/Button/Button.ts:167-172`):** для `<button>` в состоянии `readonly` (когда `!enabled.isDisabled`) добавлен `aria-disabled="true"`.
4. **`P3` (`packages/demo/src/pages/components/DemoButtonPage.vue:197-203, 341`):** добавлены 5 примеров `label-dir="ltr"` / `label-dir="rtl"` (переключены на `text size="sm"`, где действует `--d1-button-compressed: .64`, чтобы swap отступов `10.24px`/`16px` был явно виден и проверяем) и `Link Disabled` (`href` + `disabled`).
5. **Тесты:** обновлены `Button.unit.test.ts` (`href + disabled`, `href + readonly`, `<button readonly>`, `tag="span" + disabled`) и `Button.test.ts` (`readonly`: `root.disabled === false`, `aria-disabled="true"`).

6. **`P2` (`packages/constructor/src/constructors/Button/Button.ts:199-214`, регрессия):** в `get classes()` добавлен `[this.naming.getStatusClass('loading')]: loading` (`this.callInstance('progress', item => item.is, false)`), по аналогии с `TabItem.ts:191`. Это активирует ранее не работавший `Button/style.scss:83` (`&--loading { cursor: default; }`) и исключение hover/focus/active в `@dxtmisha/styles` `selector.scss:34,43`. Обновлён `Button.test.ts:215-228` (`d1-button--loading` вкл/выкл). Подтверждено в Chromium (`TC-REG-001`): `hasLoadingClass: true`, `cursor: "default"` с `+50ms` и на `Blocked Loading`.
7. **`P1` (`packages/constructor/src/constructors/Button/Button.ts:222-227`, `packages/constructor/src/classes/EventClickInclude.ts:154-224`):**
   - В `Button.ts:get eventList()` `event.href` добавляется только при `this.i('enabled').isEnabled` (у `disabled`, `readonly`, `loading` ссылок `href` отсутствует в DOM).
   - В `EventClickInclude.ts:onClick()` добавлен перехват `event.preventDefault(); return` для `!options && !this.isEnabled() && Boolean(this.props?.href || this.props?.to) && this.getTargetType(event) !== 'icon-trailing'`.
   - В `EventClickInclude.ts:onKeydown()` проверка `this.isTargetHref(event)` ограничена `this.isEnabled() && this.isTargetHref(event)`, чтобы `Enter` по `readonly`/`loading` ссылке также перехватывался.
   - Добавлены примеры `Link Readonly` и `Link Loading` в `DemoButtonPage.vue:342-343`; расширены `Button.unit.test.ts` и `EventClickInclude.test.ts`; обновлены два устаревших ожидания (`EventClickInclude.test.ts:575` → `defaultPrevented: true`, `Chip.unit.test.ts:144` → `binds.disabled === undefined` на теге `<span>`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Нерешённых `P0`/`P1`/`P2` нет.

### Остаточные `P3` / заметки

- **`P3` (`D1Skeleton`):** в Light-режиме скелетон `Button` (`Skeleton`, `Dynamic Target`) имеет низкий контраст на белом фоне (глобальный токен `Skeleton`, не менялся).
- **`P3` (`TC-REG-003` — глобальный токен анимации):** при `prefers-reduced-motion: reduce` `transitionDuration` остаётся `0.15s` (`:focus-visible` на пересобранном `dist`: `4px solid rgba(30, 64, 175, 0.72)`).
- **Сборка:** `@dxtmisha/constructor` и `@dxtmisha/d1` пересобраны; в `packages/d1/dist/components/Ui/Button/styleToken.css` селекторов `:lang(...)` больше нет.
- *Примечание:* `Icon Hide` намеренно резервирует место (`opacity: 0; transform: scale(.8)` в `Icon/style.scss:37-40`) для предотвращения прыжка ширины при переключении иконки — это штатное поведение, не дефект.
