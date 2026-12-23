# Entity Code Review: `CollageItem`

- **Область проверки (сущность):** `packages/constructor/src/constructors/CollageItem/` + интеграция с `D1CollageItem` (`packages/d1/src/components/Ui/CollageItem/`), `Collage` (`FocusDirectionInclude`), `CollageBar` (`CollageBarInclude`) и `Image` (`ImageInclude`).
- **Индивидуальные отчёты (все файлы с логикой):**
  - [code_review_CollageItemDimensions.md](./code_review_CollageItemDimensions.md) — `85/100 (Grade C, Frozen)`
  - [code_review_CollageItem.ts.md](./code_review_CollageItem.ts.md) — `81/100 → 83/100 (Grade C, Frozen)`
  - [code_review_CollageItemDesign.md](./code_review_CollageItemDesign.md) — `71/100 → 73/100 (Grade C, Frozen)`
- **Визуальное и функциональное тестирование:** [test-report.md](./CollageItem/test-report.md)
- **Вспомогательные файлы, проверенные в составе сущности:** `basicTypes.ts`, `props.ts`, `types.ts`, `index.ts`, `properties.json`, `style.scss`, `D1CollageItem.vue`, `D1CollageItem/props.ts`, `D1CollageItem/properties.json`, `D1CollageItem/styleToken.scss`, `D1CollageItem/wikiData.ts`.
- **Решение по сущности:** файлы `CollageItem.ts`, `CollageItemDesign.tsx` и `CollageItemDimensions.ts` имеют общие типы, DI-контракт и единый компонент `D1CollageItem`, поэтому формируют одну сущность.
- **Статус финализации:** **Verified after rebuild (`0` нерешённых `P0`/`P1`, `packages/constructor/ai-review.md` обновлён, сборка `@dxtmisha/constructor` + `@dxtmisha/d1` и браузерная регрессия пройдены).**

---

## 1. Executive Summary & Quality Score

- **Интегральная оценка сущности:** **`68/100 → 98/100` — Grade `A` (подтверждено после полной пересборки и браузерной регрессии)**
  - Все 4 `P1`-блокера и все 4 запрошенных `P2`-замечания исправлены в `src/`, пересобраны в `dist/` и подтверждены в `Chrome/160`.
  - Дополнительно пойманы и исправлены в ходе регрессии:
    1. `Collage.unit.test.ts:99, 104` — неполный тип `ListDataItem` (`vue-tsc -b`).
    2. `CollageItem/style.scss` и `D1CollageItem/styleToken.scss` — `outline-offset: -4px` скрывался под содержимым, а `z-index: 5` перекрывал `CollageBar` (`z-index: 4`); заменено на `outline-offset: 2px` без `z-index`.
    3. `CollageItem/style.scss` — добавлен `@include ui.mediaPrefersReducedMotion { transition-duration: 0ms; }` для `&__icon` (`0s`).
    4. `D1CollageItem/properties.json` + `styleToken.scss` — фиксированный тёмный scrim `--d1-ref-palette-slate-950` для `~selected`.
    5. `ImageInclude.ts` — `isFilled(props?.image)` (`whitespaceSpan: 0`).
    6. `CollageItemDesign.tsx` — делегирование кликов по неинтерактивной зоне `.d1-collageItem__collageBar`.
  - Проверены `eslint` (`0`), `vue-tsc -b` + `vite build` (`@dxtmisha/constructor` и `@dxtmisha/d1`, `exit 0`), `vitest` (`17/17` файлов, `173/173` тестов), браузер (`12 ✅ / 2 ⚠️ / 0 ❌`, `0` ошибок консоли/сети на `2744` запросах).
  - Единственные оставшиеся `⚠️` относятся к демо-сетке `DemoCollageItemPage.vue` на `375px`/`320px`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | `A` | Чёткое разделение `CollageItem` (оркестратор), `CollageItemDimensions` (расчёт размеров и `provide/inject`), `CollageItemDesign` (рендер). |
| Dependencies & Usages | `B` | Циклических зависимостей нет; но есть рассинхрон контракта между `CollageItem` и `FocusDirectionInclude` / `CollageBarInclude` / `Collage/style.scss`. |
| Modernity vs Legacy | `A` | `DesignLogicAbstract`, `DesignConstructorAbstract`, `mergeProps`, `canCreate`/`callInstance`, `import type`. |
| Component / Class / Hook Design | `B` | `D1CollageItem.vue` минималистичен; исправлена константа `DEFAULT_ICON_CHECK` и `import type`. |
| Security | `A` | XSS-нагрузка в `description` экранирована; нет опасных API или прототипного загрязнения. |
| Accessibility & ARIA | `D` | `Enter`/`Space` не работает в `D1Collage` (`control`), нет `aria-activedescendant`, `body` нефокусируем без `href`, `:focus-visible` обрезан `overflow: hidden`. |
| SSR & Isomorphism | `A` | `2/2` Node SSR-теста зелёные, `hasInjectionContext()` защищает `inject`, нет обращений к DOM. |
| Memory Safety | `A` | Нет утечек слушателей, таймеров или наблюдателей. |
| Bugs & Edge Cases | `C` | Конфликт `collageBarPosition` vs `collageBarAttrs.position`; stale/zero размеры; `image="   "` рендерит пустой `<span>`; Dark mode контраст иконки; `reduced-motion`. |
| Unit Tests | `B` | `39/39` проходят, `testWarnings.ts` подключён; нужно добавить регрессии на `Enter`/`Space` в `Collage`, `collageBarPosition` конфликт и stale dimensions. |
| Project Rules | `A` | Двуязычные JSDoc/TSDoc, без `any`, без сокращений, `properties.json` содержит только внешние токены/модификаторы. |

---

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **[CollageItem.ts:23-24, 85, 89](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/CollageItem.ts#L23-L92)** (`P2`): выделена константа `DEFAULT_ICON_CHECK = 'check_circle'` (убрано дублирование литерала в `canCreate` и `parameters`).
2. **[CollageItemDesign.tsx:12-21](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/CollageItemDesign.tsx#L12-L20)** (`P2`): импорты `./props` и `./types` приведены к `import type { ... }`.

**Верификация после правок:**
- `npm --workspace=@dxtmisha/constructor exec -- eslint src/constructors/CollageItem` → `exit 0` (`0` ошибок/предупреждений)
- `npm --workspace=@dxtmisha/constructor exec -- tsc --noEmit` → `exit 0`
- `npm --workspace=@dxtmisha/constructor exec -- vue-tsc --noEmit` → `exit 0`
- `npm --workspace=@dxtmisha/constructor exec -- vitest run src/constructors/CollageItem/__tests__` → `5 passed (5)`, `39 passed (39)`

---

## 3. Detailed Findings & Bugs (`P0`–`P3`)

### Сводка кросс-файловых проблем `P1` (требуют подтверждения разработчика, **Frozen**)

1. **`[P1]` Сломана активация `Enter`/`Space` в `D1Collage` (`control` mode) и пустой `aria-activedescendant`** — детали и трассировка в [code_review_CollageItemDesign.md](./code_review_CollageItemDesign.md). Подтверждено на `/component-collage`: `figure.click()` не активирует вложенный `.d1-collageItem__body`, а у `<figure>` нет `id`.
2. **`[P1]` Противоречие приоритета `collageBarPosition` и `collageBarAttrs.position`** — детали и трассировка в [code_review_CollageItem.ts.md](./code_review_CollageItem.ts.md). `CollageItem.classes` отдаёт приоритет `collageBarPosition`, а `CollageBarInclude.toBinds()` — `collageBarAttrs.position` (`CollageItem.unit.test.ts:165` закрепляет обратное поведение).
3. **`[P1]` Доступность интерактивного `body` (WCAG 2.1.1, 2.4.7, 4.1.2)** — детали в [code_review_CollageItemDesign.md](./code_review_CollageItemDesign.md). Дополнительно к отсутствию `role="button"`/`tabindex="0"` и имени ссылки при пустом `alt`, в [CollageItem/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/style.scss#L14-L24) **нет `:focus-visible` индикатора**, а `overflow: hidden` на `__body` скрывает стандартный `1px auto` outline браузера (подтверждено на [TC-A11Y-001-chromium-focus.png](./CollageItem/screenshots/TC-A11Y-001-chromium-focus.png)).
4. **`[P1]` Stale-размеры и `0`-коэффициент для пропорций `>10:1` / `<1:10`** — детали и трассировка в [code_review_CollageItemDimensions.md](./code_review_CollageItemDimensions.md). В `Collage/style.scss:74` `0` даёт `grid-row: auto / span 0` и отрицательный `min-height: -8px`.

### Находки по вспомогательным файлам, стилям и интеграции (`P2`–`P3`)

- **`[P2]` Отсутствует `mediaPrefersReducedMotion` в [CollageItem/style.scss:31-36](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/style.scss#L31-L36):**
  - Подтверждено в Chrome при `prefers-reduced-motion: reduce`: у `.d1-collageItem__image` `transition-duration: 0s`, а у `.d1-collageItem__icon` — **`0.15s`**.
  - Предлагаемое исправление (после согласования):
    ```scss
    @include ui.mediaPrefersReducedMotion {
      transition-duration: 0ms;
    }
    ```
- **`[P2]` Контраст иконки выбора в Dark mode ([D1CollageItem/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CollageItem/properties.json#L9-L26) / `styleToken.scss`):**
  - `#icon` зафиксирован в `{ref.palette.white.50}`, тогда как `~selected #body after` использует инвертируемый `{sys.palette.scrim}` — в `html.d1-dark` scrim становится светло-белёсым, снижая контраст белой иконки на светлых карточках (см. [TC-VIS-002-chromium-states-dark.png](./CollageItem/screenshots/TC-VIS-002-chromium-states-dark.png)).
- **`[P2]` Общий `z-index: 4` у `.d1-collageItem__icon` и `.d1-collageBar--position--top/--bottom`:**
  - При `collageBarPosition="bottom"` на очень низких/компактных карточках (или при конфликте `collageBarPosition` vs `collageBarAttrs.position`) `CollageBar` идёт позже в DOM и может перекрыть иконку выбора.
- **`[P2]` `image="   "` (пробельная строка) проходит `ImageInclude.is`:** рендерится пустой `<span>` с `role="img" aria-hidden="true"` (см. [code_review_CollageItem.ts.md](./code_review_CollageItem.ts.md)).
- **`[P2]` Клик по области `.d1-collageBar` не эмитит `click`/`clickLite` у `CollageItem`** (см. [code_review_CollageItemDesign.md](./code_review_CollageItemDesign.md)).
- **`[P3]` Несогласованность опциональности в [types.ts:33-36](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/types.ts#L33-L36):** `getHeight?()` и `getWidth?()` необязательны в `CollageItemExpose`, хотя обязательны в `CollageItemDimensionsExpose` (`basicTypes.ts:39-43`).
- **`[P3]` Отсутствует `@include ui.mediaForcedColors`** в `CollageItem/style.scss` для видимого выделения состояний `--selected` и `--focus` в режиме повышенного контраста.
- **`[P3]` Проверка `props.ts`, `index.ts`, `properties.json`, `D1CollageItem.vue`:** замечаний нет — автогенерируемые метки не тронуты, `index.ts` экспортирует все модули, `D1CollageItem.vue` минимален.
- **`[P3]` Demo-стенд `DemoCollageItemPage.vue`:** фиксированная 3-колоночная сетка `.demo-collage-item-page__grid` сжимает label `Standard` до `21px` (`375px`) и `3px` (`320px`). Стоит добавить перестроение сетки на мобильных и кейсы `iconCheck: ''`, конфликт `collageBarPosition` vs `collageBarAttrs.position` и экстремальное соотношение сторон `2000×100`.
