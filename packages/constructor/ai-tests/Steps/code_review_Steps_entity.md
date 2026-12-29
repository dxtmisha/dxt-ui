# Код-ревью сущности: `Steps`

## 1. Резюме и оценка качества

- **Оценка**: **F (48/100) -> C (70/100)** *(грейд ограничен `C` из-за 4 нерешённых `P1`-блокеров на уровне контракта состояния, A11y и каскада стилей D1)*
- **Область охвата**:
  - Логика конструктора: `packages/constructor/src/constructors/Steps/` (`StepsState.ts`, `StepsInclude.ts`, `Steps.ts`, `StepsDesign.tsx`)
  - Вспомогательные файлы конструктора: [basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/basicTypes.ts), [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/props.ts), [types.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/types.ts), [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/properties.json), [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/style.scss), [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/index.ts)
  - Обёртка D1: [D1Steps.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/D1Steps.vue), [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/props.ts), [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/properties.json), [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/styleToken.scss), [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/index.ts)
- **Пофайловые отчёты**:
  - [code_review_StepsState.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Steps/code_review_StepsState.md): `D (61/100) -> C (74/100)`
  - [code_review_StepsInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Steps/code_review_StepsInclude.md): `A (92/100) -> A (98/100)`
  - [code_review_Steps.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Steps/code_review_Steps.md): `F (34/100) -> C (76/100)`
  - [code_review_StepsDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Steps/code_review_StepsDesign.md): `D (67/100) -> C (79/100)`

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | B | Чистое разделение `StepsState` / `Steps` / `StepsDesign` / `StepsInclude` / `D1Steps.vue`; `index.ts`, `types.ts`, `D1Steps.vue` и системные метки согласованы. Нарушено разделение слоёв стилей в `style.scss` (`border-radius: 50%`, `min-width/min-height: 1rem`) и порядок каскада в D1 `properties.json`. |
| Dependencies & Usages | A | Компонент новый (untracked), без циклических зависимостей; мёртвый `IconInclude` удалён; `D1Steps.vue` прокидывает `D1Icon` и корректно типизирует `StepsPropsBasic<IconProps>`. |
| Modernity vs Legacy | A | `DesignLogicAbstract`, `DesignConstructorAbstract`, `mergeProps`, `getBind`, `isRtl`, `isMetaKey`, `defineRender`/`defineSlots`/`defineExpose`. |
| Component / Class / Hook Design | C | Конфликт контракта `readonly` vs `disabled` между `StepsState`, `Steps` и `ModelValueInclude`; мёртвый токен `--d1-icon-font-size` в D1 `properties.json`. |
| Security | A | Отсутствуют XSS-векторы, сырой HTML и небезопасные URL. |
| Accessibility & ARIA | C | Клавиатурная RTL-навигация и инкапсуляция `aria-current="step"` исправлены; остаются нерешённые проблемы: статусы `error`/`finish`/`wait` скрыты от скринридеров, в `dot`-режиме различаются только цветом, а в `readonly` кнопки получают нативный `disabled`. |
| SSR & Isomorphism | A | Все слои конструктора и `D1Steps.vue` безопасны для SSR без утечек браузерных API. |
| Memory Safety | A | Нет неконтролируемых слушателей, таймеров или утечек `EffectScope`. |
| Bugs & Edge Cases | C | В D1 `styleToken.scss` критически сломан режим `dot` (перебиваются размер `12px -> 32px` и прозрачность `finish`/`error` до `8%`) и стили `disabled` (перебиваются правилами статусов). |
| Unit Tests | F | Полностью отсутствует папка `packages/constructor/src/constructors/Steps/__tests__/` (нет unit, integration, `StepsInclude`, `StepsDesign` и SSR-тестов). |
| Project Rules | B | В логике соблюдены TSDoc, порядок членов, запрет `any` (кроме возвращаемого типа слотов) и запрет сокращений; системные метки `// :* [!]` не затронуты. Требуются правки в `style.scss` и D1 `properties.json` (с последующей регенерацией `npm run ui -- --name steps`). |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

Все безопасные `P2` и неповеденческие `P1`-исправления применены точечно в 4 файлах логики `packages/constructor/src/constructors/Steps/` без изменения вспомогательных файлов с системными метками и без запуска генераторов:

- **[StepsState.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/StepsState.ts)**:
  - `StepsState.ts:156-168` (`P1`): защита `setCurrent(Number.NaN)` от возврата `NaN`.
  - `StepsState.ts:82-95` (`P2`): ранний выход в `getCurrent()` при пустом `items` до ленивого создания `model`.
- **[StepsInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/StepsInclude.ts)**:
  - `StepsInclude.ts:7-50` (`P2`): обобщённые параметры `<Props, PropsExtra>`, `Readonly<StepsPropsInclude>` в `static is()`, алфавитная сортировка `protected`-свойств, полный двуязычный TSDoc на `get is()`.
- **[Steps.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/Steps.ts)**:
  - `Steps.ts:241-343` (`P1`): пропуск отключённых и недоступных по `linear` шагов в `Arrow*`/`Home`/`End`, защита `event.isComposing || isMetaKey(event)`, предотвращение повторного `click` на граничном шаге, scoped-селектор `` `button.${this.naming.getSubClass('button')}` `` для фокуса.
  - `Steps.ts:7-9, 250` (`P2`): замена ручного `getComputedStyle(this.element.value!).direction === 'rtl'` на `isRtl(this.element.value)`.
  - `Steps.ts:12-38, 53-68` (`P2`): удаление мёртвой зависимости `icon: IconInclude` из `StepsConstructors`, `constructorItems` и импортов.
  - `Steps.ts:103-163` (`P2`): добавлен `getItemAria(index)` (инкапсуляция ARIA), удалено дублирующее условие `disabled || !clickable` в `getItemButtonBinds()`, убраны лишние spread-обёртки в `aria`/`classes`.
- **[StepsDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/StepsDesign.tsx)**:
  - `StepsDesign.tsx:100-118` (`P1`): обёртывание `icon` через `getBind(..., 'icon')` для корректной работы объектных `IconValue<Icon>`.
  - `StepsDesign.tsx:131-177` (`P2`): перенос `aria-current` на `this.item.getItemAria(index)` и защита VNode-ключей от коллизий `entry.value` / `index` через `isFilledOrNumber`.

*(Файлы `packages/d1/src/components/Ui/Steps/properties.json` и `styleToken.scss` не редактировались вручную, поскольку `styleToken.scss` генерируется через `npm run ui -- --name steps` и требует централизованной регенерации.)*

## 3. Детальные замечания и баги (P0–P3)

1. **`P1` (блокер каскада D1) — Режим `dot` полностью перебивается дефолтным модификатором `size="md"` в `D1Steps`** ([packages/d1/src/components/Ui/Steps/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/properties.json#L103-L157), [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/styleToken.scss#L116-L197)):
   - **Описание**: В `packages/d1/src/components/Ui/Steps/props.ts:39` задано значение по умолчанию `size: 'md'`, поэтому `<D1Steps dot />` всегда рендерит на корне оба класса `d1-steps--dot` и `d1-steps--size--md`. В сгенерированном `styleToken.scss` блок `&--dot` (`styleToken.scss:116-123`, специфичность `(0,2,0)`) идёт **раньше**, чем `&--size--sm/md/lg` (`styleToken.scss:148-197`, такая же специфичность `(0,2,0)`). В результате размеры точки (`12px × 12px`, `--d1-ref-spacing-3`) всегда перезаписываются на `32px × 32px` (`--d1-ref-spacing-8`, либо `24px`/`40px` для `sm`/`lg`).
   - **Детерминированная трасса**:
     `<D1Steps dot :value="1" :items="items" />` (включая стори `D1Steps.stories.ts:124`) -> `D1Steps.vue:28-36` добавляет `d1-steps--dot` и `d1-steps--size--md` -> браузер применяет `styleToken.scss:117` (`.d1-steps--dot .d1-steps__indicator { width: 0.75rem; height: 0.75rem }`), затем перезаписывает его правилом `styleToken.scss:171` (`.d1-steps--size--md .d1-steps__indicator { width: 2rem; height: 2rem }`) -> индикатор точки имеет размер `32px × 32px` вместо ожидаемых `12px × 12px`.
   - **Предлагаемое исправление** *(требует обновления `packages/d1/src/components/Ui/Steps/properties.json` и запуска `npm run ui -- --name steps`)*:
     Использовать более специфичный селектор внутри `~dot` (`"& .??__indicator"` либо задавать `width`/`height` через CSS-переменную компонента `indicatorSize` на `~size` и переопределять её в `~dot` с более высокой специфичностью `&.??--dot .??__indicator`).

2. **`P1` (блокер каскада D1) — Селекторы статусов `& .??__item.??--status--*` в `styleToken.scss` перезаписывают цвета/прозрачность `~dot` и `~disabled`** ([packages/d1/src/components/Ui/Steps/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/properties.json#L10-L58), [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/styleToken.scss#L116-L263)):
   - **Описание**: Компилятор токенов выносит сырые SCSS-ключи `& .??__item.??--status--*` в конец `styleToken.scss` (строки `199-263`) **после** состояний `&--dot` (`116-140`) и `&--disabled` (`143-146`).
     - Для `dot`: `.d1-steps--dot .d1-steps__item.d1-steps--status--finish .d1-steps__indicator` (`styleToken.scss:131`, специфичность `(0,4,0)`) проигрывает по порядку исходного кода правилу `.d1-steps .d1-steps__item.d1-steps--status--finish .d1-steps__indicator` (`styleToken.scss:233`, специфичность `(0,4,0)`), которое ставит `--sys-background-opacity: var(--d1-sys-opacity-overlay)` (`8%`). Аналогично для `status--error` (`styleToken.scss:137` проигрывает `styleToken.scss:251`). Завершённые и ошибочные точки становятся полупрозрачными (`8%`), тогда как недостигнутые `wait`-точки остаются сплошными (`100%` outline).
     - Для `disabled`: `.d1-steps--disabled` (`styleToken.scss:143`, специфичность `(0,1,0)`) полностью перебивается правилами `.d1-steps .d1-steps__item.d1-steps--status--* .d1-steps__indicator` и `.d1-steps__label` (`styleToken.scss:199-263`, специфичность `(0,4,0)`), поэтому отключённый компонент `<D1Steps disabled>` и отключённые элементы `item.disabled: true` сохраняют полную яркость `primary-high` / `error` вместо `--d1-sys-opacity-surface-disabled`.
   - **Детерминированная трасса**:
     - `<D1Steps dot :value="1" :items="[{ label: 'A' }, { label: 'B' }, { label: 'C' }]" />` -> шаг 0 получает `d1-steps--status--finish` -> `styleToken.scss:236` переписывает `--sys-background-opacity` на `var(--d1-sys-opacity-overlay)` (`0.08`) -> точка завершённого шага едва видна.
     - `<D1Steps disabled :value="1" :items="items" />` -> `styleToken.scss:226-227` переписывает цвет и прозрачность `.d1-steps__label` активного шага на `primary` с `primary-high` (`0.92`) вместо нейтрального `onSurface` с `surface-disabled` (`0.36`).
   - **Предлагаемое исправление** *(после подтверждения и регенерации `npm run ui -- --name steps`)*:
     Повысить специфичность правил в `~dot` (`"&.??--dot .??__item.??--status--finish"` с явным `"background-opacity": "{sys.opacity.primary.high}"`) и добавить явные правила для `& .??__item.??--disabled` / `&.??--disabled` в `packages/d1/src/components/Ui/Steps/properties.json` со статическими нейтральными цветами `onSurface` / `surface.disabled` / `opacity.disabled` (без `palette-*`, по правилам `constructor-component-styling-separation-and-consistency.md`).

3. **`P1` (поведенческий / сквозной контракт) — Расхождение контракта `readonly` и `disabled` между `StepsState`, `Steps` и `ModelValueInclude`** ([StepsState.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/StepsState.ts#L71-L74), [Steps.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/Steps.ts#L62-L77)):
   - **Описание**: См. подробные трассы в [code_review_StepsState.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Steps/code_review_StepsState.md) и [code_review_Steps.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Steps/code_review_Steps.md). Коротко: `isItemDisabled()` помечает `readonly`-шаги как `disabled` (класс `d1-steps--disabled`, `slotData.disabled: true`, нативный `disabled` на `<button>`), а программные методы `setCurrent()`/`next()`/`previous()` обходят `readonly`/`disabled` и не пропускают `item.disabled`.

4. **`P1` (поведенческий / A11y WCAG 1.4.1 & 4.1.2) — Отсутствие доступной семантики статуса шага (`error`, `finish`, `wait`)** ([StepsDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/StepsDesign.tsx#L78-L127)):
   - **Описание**: См. подробную трассу в [code_review_StepsDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Steps/code_review_StepsDesign.md). Индикаторы статуса имеют `aria-hidden="true"`, скринридерам не передаётся статус ошибки/завершения, а в `dot`-режиме статус передаётся только цветом.

5. **`P2` — Мёртвая CSS-переменная `--d1-icon-font-size` в D1 `properties.json`** ([packages/d1/src/components/Ui/Steps/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/properties.json#L80), [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/styleToken.scss#L42)):
   - **Описание**: Ключ `"=?icon-font-size": "{ref.spacing.4}"` компилируется в `--d1-icon-font-size: var(--d1-ref-spacing-4)`. Проверка `Icon/style.scss` и `packages/d1/src/components/Ui/Icon/styleToken.scss` подтверждает, что `D1Icon` нигде не читает `--d1-icon-font-size` — размер иконки управляется через `--d1-icon-width` (`ui.v('??width')`) или проп `size` через `compMod`. Объявление не даёт никакого визуального эффекта.
   - **Рекомендация**: Заменить в `properties.json` на `"=?icon-width": "{ref.spacing.4}"` (или передать `compMod: { icon: { size: 'x' } }` в `D1Steps.vue` с учётом размеров `sm`/`md`/`lg`) и перегенерировать `styleToken.scss`.

6. **`P2` — Нарушение разделения слоёв стилей и неполная поддержка `forced-colors` в `style.scss`** ([packages/constructor/src/constructors/Steps/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/style.scss#L59-L130)):
   - **Описание**:
     - `style.scss:59` задаёт визуальный `border-radius: 50%`, а `style.scss:76, 118` — фиксированные `min-width: 1rem` / `min-height: 1rem` вместо дизайн-токенов (`{sys.rounded.full}` и переменных конструктора `"_type": "var"` в `properties.json`, по `constructor-component-styling-separation-and-consistency.md`). *(Не удалялось из `style.scss`, чтобы индикаторы не стали квадратными до обновления D1 `properties.json` и регенерации `styleToken.scss`.)*
     - `style.scss:124-130` (`@include ui.mediaForcedColors`) рисует одинаковую рамку `2px solid CanvasText` всем индикаторам, без выделения активного шага (`@include ui.forcedColorsSelected` / `Highlight`) и отключённого состояния (`@include ui.forcedColorsDisabled`).
     - `style.scss:80-84`: в `&--labelPlacement--vertical` правило `@include ui.subclass('item') { flex: 1 1 0; align-items: flex-start; }` перебивает `&:last-child { flex: 0 0 auto; }` и прижимает коннектор к верхнему краю вместо вертикального центра индикатора.

7. **`P2` — Жёсткое смещение вертикального коннектора в D1 `properties.json` ломает выравнивание для `sm`, `lg` и `dot`** ([packages/d1/src/components/Ui/Steps/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/properties.json#L118-L129)):
   - **Описание**: `"margin-inline-start": "{ref.spacing.5}"` (`20px`) выравнивает вертикальную линию точно по центру индикатора только при `size="md"` (`padding 4px + width 32px / 2 = 20px`), но смещает линию относительно центра для `size="sm"` (`16px`), `size="lg"` (`24px`) и `dot` (`10px`). Рекомендуется вычислять смещение через переменную размера индикатора (`calc({sys.spacing.x} + var(--d1-steps-indicatorSize) / 2)`).

8. **`P2` — Полное отсутствие набора модульных, интеграционных и SSR-тестов** (`packages/constructor/src/constructors/Steps/__tests__/`):
   - **Описание**: По `packages/constructor/ai-developer.md` (раздел 6) и `constructor-architecture-and-scaffolding.md` (раздел 9) конструктор обязан содержать `testWarnings.ts`, `Steps.unit.test.ts`, `Steps.test.ts`, `StepsDesign.test.ts`, `StepsInclude.test.ts` и `Steps.ssr.test.ts`.

9. **`P3` — Мелкие улучшения контрактов типов и UX**:
   - В [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/props.ts#L17-L36) свойство `clickable?: boolean` продублировано в `StepsPropsToken` и `StepsPropsBasic`, тогда как `dot?: boolean` (также читаемое в `Steps.ts` и `StepsDesign.tsx`) присутствует только в `StepsPropsToken`.
   - В [basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/basicTypes.ts#L14-L27) тип `StepsItem` не параметризован дженериком `Icon extends IconPropsBasic = IconPropsBasic`, из-за чего в `D1Steps` поле `item.icon` не даёт автодополнения D1-свойств иконки (в отличие от `iconFinish` и `iconError`).
   - В [packages/d1/src/components/Ui/Steps/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Steps/properties.json#L60-L71) у `#button` в кликабельном режиме отсутствуют визуальные состояния `hover` и `active` (`gradient` / `gradient-opacity`).


---

## Статус после централизованного исправления (P0–P3)

- **Исправлено:** Все замечания `P1`–`P3` закрыты: разделены `readonly` и `disabled` (`aria-disabled`), добавлены `aria-invalid` и sr-only подписи статусов, удалён динамический 4-й аргумент `icon-${index}` (утечка `DesignComponents.caching`), параметризован `StepsItem<Icon>`, исправлен каскад `~dot`/`~disabled`/`~size.md` и `--d1-icon-width`/`--d1-image-font-size` в `D1Steps/properties.json`, перегенерирован `D1Steps` (`npm run ui -- --name steps`).
- **Верификация:** `npx eslint` (`0` ошибок), `vue-tsc -b && vite build` в `@dxtmisha/constructor`, `@dxtmisha/wiki` и `@dxtmisha/d1` прошли успешно; сущность зарегистрирована в `packages/constructor/ai-review.md`.
- **Остаётся вне скоупа текущего прохода:** Создание юнит/SSR-тестов в `__tests__/`.
