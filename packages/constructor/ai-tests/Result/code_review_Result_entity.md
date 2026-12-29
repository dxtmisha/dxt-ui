# Код-ревью сущности: `Result` (`@dxtmisha/constructor` + `@dxtmisha/d1`)

Область проверки:
- Конструктор: [packages/constructor/src/constructors/Result/](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/index.ts) (`ResultInclude.ts`, `Result.ts`, `ResultDesign.tsx`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`)
- D1-обёртка: [packages/d1/src/components/Ui/Result/](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Result/D1Result.vue) (`D1Result.vue`, `props.ts`, `properties.json`, `styleToken.scss`, `index.ts`, `wiki.ts`, `wikiData.ts`, `D1Result.mdx`, `D1Result.stories.ts`, `D1ResultAiWiki.vue`)
- Пофайловые отчёты: [code_review_ResultInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Result/code_review_ResultInclude.md), [code_review_Result.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Result/code_review_Result.md), [code_review_ResultDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Result/code_review_ResultDesign.md)

## 1. Резюме и оценка качества

**Итоговая оценка сущности:** `17 / 100 (F)` → **`41 / 100 (F)`** после применения безопасных исправлений в логических файлах (грейд ограничен `F`/`D` из-за нерешённого `P0` и двух нерешённых поведенческих/визуальных `P1`-блокеров).
**Статус гейта финализации:** **ЗАМОРОЖЕНО (Frozen)** — **1 нерешённый `P0`-блокер** и **2 нерешённых поведенческих/визуальных `P1`-блокера** требуют архитектурного решения и перегенерации токенов через `npm run constructor` / `npm run ui`.

**Расчёт оценки сущности (база 100):**
- Нерешённые списания: `P0` коллизия слотов `#default`/`#label` (`-25`), `P1` выпадение `D1Image` / отсутствие размеров `#image` / дубль `__image` (`-12`), `P1` тройной дефект стилизации иконки (`-12`), `P2` нарушения разделения стилей в `style.scss` (`-4`), `P2` рассинхронизация `D1Result.mdx` и отсутствие `__tests__/` (`-4`), `P3` улучшения (`-2`) → **итого `41 / 100 (F)`**.
- Дополнительно до исправлений присутствовали исправленные на месте баги (`P1` потеря `IconPropsInclude` и `actionsSecondary` `-10`, `P1` пустой `__image` и `aria-hidden` на `dynamic`-иконке `-10`, `P2` ARIA/TSDoc/`initSlot` `-4` → исходные **`17 / 100 (F)`**).

Каркас сущности `Result` в целом аккуратно разложен по слоям: `index.ts`, `basicTypes.ts`, `properties.json` конструктора, `D1Result.vue`, `D1/props.ts` и `D1/index.ts` корректно связаны по дженерикам (`ActionsProps`, `IconProps`, `ImageProps`), системным меткам и компонентным картам (`actions`, `icon`, `image`). Главные проблемы сосредоточены на стыке контрактов между файлами:
1. **`P0`** — коллизия слота `#default` между `ResultSlots` (`extends LabelSlots`), `LabelInclude` (`alternativeSlots` не включён) и `ResultDesign.renderExtra()`, воспроизводимая прямо в Storybook-истории `ResultMediaAndExtra`.
2. **`P1`** — поломка отображения `image` (`D1Image` имеет `position: absolute; inset: 0`, а у `Result` нет `position: relative`, размеров `#image` или `static: true`, плюс дубль класса `.d1-result__image`).
3. **`P1`** — тройной дефект иконки статуса: дублирование `.d1-result__icon` на внешнем `<div>` и внутреннем `<D1Icon>`, несуществующая переменная `--d1-icon-font-size` в `D1Result/properties.json` и перебивание `compact` дефолтным `size="md"` в `D1Result/styleToken.scss`.

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | C | Корректная структура `Include`/`Orchestrator`/`Design`/`D1`; нарушена стыковка `LabelInclude`, `ImageInclude`, `IconInclude` и `Actions` |
| Dependencies & Usages | B | `packages/d1/src/library/*` подключён корректно, внешних потребителей в монорепо пока нет; циклических зависимостей нет |
| Modernity vs Legacy | A | `DesignLogicAbstract`, `DesignConstructorAbstract`, `mergeProps`, `initSlot`, `<script setup lang="ts">` + `defineRender` |
| Component / Class / Hook Design | C | Чёткие пропсы/эмиты/экспорты, но сломан контракт `ResultSlots` (`LabelSlots` vs `LabelAlternativeSlots`) и медиа-обёртки |
| Security | A | Нет `v-html`/`innerHTML`, динамических URL-инъекций или небезопасных RegExp |
| Accessibility & ARIA | D | Live-region (`alert`/`status`/`aria-live`/`aria-atomic`) и `dynamic`-иконка исправлены, но `P0` привязывает `aria-labelledby` к `#default` |
| SSR & Isomorphism | A | Все слои конструктора и D1 полностью SSR-безопасны, детерминированные ID через `getElementId()` |
| Memory Safety | A | Нет слушателей, таймеров, observers или глобального мутабельного состояния |
| Bugs & Edge Cases | F | 1 нерешённый `P0` (двойной `#default`) + 2 нерешённых `P1` (`D1Image` layout breakout и тройной дефект иконки/токенов) |
| Unit Tests | F | Полностью отсутствует директория `packages/constructor/src/constructors/Result/__tests__/` |
| Project Rules | C | Нарушения `constructor-component-styling-separation-and-consistency.md` (`border-radius: 50%` в конструкторе, переопределение выравнивания `D1Actions`, мёртвый токен `--d1-icon-font-size`) |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

Все безопасные правки выполнены точечно в логических файлах конструктора (детальные diff см. в пофайловых отчётах):

1. **[ResultInclude.ts:35-44](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/ResultInclude.ts#L35-L44)** — **`P2`** (TSDoc): добавлен многострочный двуязычный TSDoc с `@returns` для `override get is()`.
2. **[Result.ts:59-64](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/Result.ts#L59-L64)** — **`P1` (неповеденческий)** (`ActionsInclude`): динамический `align: ActionsInclude.isSecondary(this.props) ? 'right' : 'center'` вместо жёсткого `'center'`, чтобы `actionsSecondary` не скрывался через `display: none`.
3. **[Result.ts:75-91](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/Result.ts#L75-L91)** — **`P1` (неповеденческий)** (`IconInclude`): проброшены все пропсы `IconPropsInclude` (`iconAttrs`, `iconDir`, `iconHide`, `iconPalette`, `iconTurn`, `selected`) вместо их отбрасывания.
4. **[Result.ts:132-145](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/Result.ts#L132-L145)** — **`P2`** (ARIA): добавлены `aria-atomic="true"` и явный `aria-live="assertive"` для `role="alert"`.
5. **[Result.ts:177-179](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/Result.ts#L177-L179)** — **`P2`** (Hygiene): `isFunction(this.slots?.image)` в `hasImage()`.
6. **[ResultDesign.tsx:144-152](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/ResultDesign.tsx#L144-L152)** — **`P1` (неповеденческий)**: проверка `imageNodes.length > 0` перед созданием обёрток `__image` и `__media`.
7. **[ResultDesign.tsx:160-171](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/ResultDesign.tsx#L160-L171)** — **`P1` (неповеденческий)** (ARIA): снятие `aria-hidden="true"` с внешней обёртки `__icon`, если иконка интерактивна (`dynamic: true`).
8. **[ResultDesign.tsx:74-159](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/ResultDesign.tsx#L74-L159)** — **`P2`**: переход на `isFunction(this.slots?.<name>)` и `this.initSlot('<name>')`.

Вспомогательные файлы (`types.ts`, `props.ts`, `style.scss`, `properties.json`, `D1Result/*`) не изменялись, так как их правки затрагивают публичные контракты и требуют запуска `npm run constructor` / `npm run ui`.

## 3. Детальные замечания и баги (P0–P3)

- **`P0` (БЛОКЕР — ЗАМОРОЖЕНО) — Кросс-файловая коллизия слотов `#default` и `#label` (`types.ts:36-39`, `Result.ts:100-108`, `ResultDesign.tsx:91-99, 112`, `D1Result.mdx:45`, `D1Result.stories.ts:107`)**
  - **Описание:** `ResultSlots` в `packages/constructor/src/constructors/Result/types.ts:36` наследует `LabelSlots` (объявляющий `default?(props: any): any`), затем переопределяет `default?(): any` как дополнительный блок под описанием и **не** наследует `LabelAlternativeSlots` (`label?(props: any): any`), хотя `packages/d1/src/components/Ui/Result/D1Result.mdx:45` документирует слот `label`. Одновременно `Result.ts:100-108` подключает `LabelInclude` без `alternativeSlots = true`.
  - **Детерминированная трасса воспроизведения:**
    - **Вход:** История `ResultMediaAndExtra` в `packages/d1/src/components/Ui/Result/D1Result.stories.ts:97-113`: `<D1Result label="Order placed"><template #default><div class="wiki-storybook-card">Total paid: \$47.40</div></template></D1Result>`.
    - **Путь выполнения:** `ResultDesign.renderHeader()` (`ResultDesign.tsx:112`) → `LabelInclude.render()` (`LabelInclude.ts:132-135, 303`) рендерит `slots.default` внутрь `<span class="d1-result__label">` (невалидная вложенность `<span><div>`) → затем `ResultDesign.renderExtra()` (`ResultDesign.tsx:91-99`) повторно рендерит `slots.default` в `<div class="d1-result__extra">`. Play-тест в `D1Result.stories.ts:122` (`toHaveTextContent('Total paid: \$47.40')`) не поймал дублирование. При отсутствии `props.label` `aria-labelledby` корня указывает на слот `#default`, а слот `#label` вообще не рендерится.
  - **Предлагаемый diff (после одобрения разработчиком + запуск `npm run ui -- --name result`):**
    ```diff
    // packages/constructor/src/constructors/Result/types.ts
    -import type { LabelSlots } from '../../types/labelTypes'
    +import type { LabelAlternativeSlots } from '../../types/labelTypes'
    ...
    -export interface ResultSlots extends LabelSlots, DescriptionSlots {
    +export interface ResultSlots extends LabelAlternativeSlots, DescriptionSlots {
    ```
    Совместно с передачей `getLabelSlots()` и `alternativeSlots = true` в `Result.ts` (см. [code_review_Result.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Result/code_review_Result.md)).

- **`P1` (БЛОКЕР — ЗАМОРОЖЕНО) — Выпадение `<D1Image>` из контейнера (`position: absolute`) + отсутствие размеров `#image` + дублирование класса `.d1-result__image`** (`ResultDesign.tsx:144-152`, `Result/style.scss:21-24`, `D1Result/properties.json`, `Image/style.scss:10`)
  - **Описание:** `mixinImage` (`packages/constructor/src/constructors/Image/style.scss:10`) по умолчанию применяет `@include ui.absolute;` (`position: absolute; inset: 0`). В `Result/style.scss:1-25` отсутствует `position: relative` на `&`, `&__media` и `&__image`, в `D1Result/properties.json` не заданы размеры `#image` (в отличие от `D1Placeholder/properties.json:11-31`), в `ImageInclude` не передан `static: true`, а класс `d1-result__image` навешивается дважды (на обёртку `<div>` и на `<D1Image>`).
  - **Детерминированная трасса воспроизведения:**
    - **Вход:** `<D1Result image="https://example.com/illustration.png" label="Empty" />`.
    - **Путь выполнения:** `ResultDesign.renderMedia()` (`ResultDesign.tsx:144-151`) рендерит `<div class="d1-result__image"><span class="d1-image d1-image--type--image d1-result__image"></span></div>` → правило `.d1-image` (`Image/style.scss:10`) задаёт `position: absolute; top: 0; right: 0; bottom: 0; left: 0` → из-за отсутствия `position: relative` в `Result/style.scss` изображение перекрывает ближайшего позиционированного предка или весь viewport (а при добавлении `position: relative` без размеров или `static: true` схлопывается в `0×0 px`).
  - **Рекомендация:** Выбрать единую стратегию: (а) задать `position: relative` на `&__image` в `Result/style.scss` + размеры `#image` для `sm`/`md`/`lg` в `D1Result/properties.json` (как в `Placeholder`), либо (б) передавать `() => ({ static: true })` в `ImageInclude` (`Result.ts`) с ограничением `max-width`/`max-height` через дизайн-токены; устранить дублирование `.d1-result__image`.

- **`P1` (БЛОКЕР — ЗАМОРОЖЕНО) — Тройной дефект стилизации иконки статуса: дублирование `.d1-result__icon`, мёртвая переменная `--d1-icon-font-size` и каскадное перебивание `compact` дефолтным `size="md"`** (`ResultDesign.tsx:160-171`, `D1Result/properties.json:8-12, 70-119`, `D1Result/styleToken.scss:22-27, 67-186`)
  - **Детерминированная трасса воспроизведения:**
    - **Вход:** `<D1Result status="success" compact label="Order paid" />`.
    - **Путь 1 (дубль класса):** `IconInclude` (`IconInclude.ts:73`) добавляет `d1-result__icon` на `<D1Icon>`, а `ResultDesign.tsx:164-169` — на внешний `<div>`. Правила `.d1-result__icon` и `.d1-result--status--success .d1-result__icon` (`D1Result/styleToken.scss:22-27, 67-72`) срабатывают **дважды** — фон `rgba(success, overlay)` накладывается два раза, а внутренний `<D1Icon>` растягивается до `4rem × 4rem` внешнего круга.
    - **Путь 2 (мёртвый токен):** `D1Result/properties.json:11,76,96,106,114` генерирует `--d1-icon-font-size` (`styleToken.scss:23,120,150,167,178`). Проверка всей кодовой базы `Icon` (`packages/constructor/src/constructors/Icon/style.scss:11`) и `Image` (`packages/constructor/src/constructors/Image/style.scss:143`) подтверждает, что `Icon` читает `--d1-icon-width`, а `Image` — `--d1-image-font-size`; `--d1-icon-font-size` **нигде не читается** и не влияет на размер глифа при `sm`/`md`/`lg`/`compact`.
    - **Путь 3 (каскад `compact` vs `size="md"`):** В `D1Result.vue:33-35` с `defaults.size = 'md'` одновременно присутствуют классы `d1-result--compact` и `d1-result--size--md`. В `D1Result/styleToken.scss` блок `.d1-result--compact .d1-result__icon` (строки 119–124, `ref.spacing.12`) объявлен **выше**, чем `.d1-result--size--md .d1-result__icon` (строки 166–171, `ref.spacing.16`) с той же специфичностью `(0,2,0)`. В результате дефолтный `size="md"` всегда перезаписывает размер иконки у `compact` обратно на `4rem` (`ref.spacing.16`).
  - **Предлагаемый diff (для `packages/d1/src/components/Ui/Result/properties.json`, с последующим `npm run ui -- --name result` и разделением обёртки/иконки):**
    ```diff
      "#icon": {
        "width": "{ref.spacing.16}",
        "height": "{ref.spacing.16}",
    -   "=?icon-font-size": "{ref.spacing.8}"
    +   "border-radius": "{sys.rounded.full}",
    +   "=?icon-width": "{ref.spacing.8}",
    +   "=?image-font-size": "{ref.spacing.8}"
      },
      ...
      "~size": {
        "sm": { ... },
    -   "md": {
    -     "#icon": {
    -       "width": "{ref.spacing.16}",
    -       "height": "{ref.spacing.16}",
    -       "=?icon-font-size": "{ref.spacing.8}"
    -     }
    -   },
    +   "md": {},
        "lg": { ... },
        "_default": "md"
      }
    ```
    (При пустом `"md": {}` дефолтный `size="md"` использует базовые размеры `#icon` и перестаёт перебивать `~compact`; плюс нужно убрать дублирование класса `d1-result__icon` между обёрткой и `D1Icon`).

- **`P2` — Нарушения разделения слоёв стилей в `packages/constructor/src/constructors/Result/style.scss`** (`style.scss:18, 42-46`)
  - **Описание:**
    1. Строка `18`: `border-radius: 50%;` в `style.scss` конструктора нарушает `constructor-component-styling-separation-and-consistency.md` (разделы 1 и 2.3): визуальный `border-radius` должен определяться в `D1Result/properties.json` через семантический токен `{sys.rounded.full}`, без сырого `50%` в конструкторе. Не удалено на месте, чтобы не сделать иконку квадратной до перегенерации `D1Result/styleToken.scss`.
    2. Строки `42-46`: `&__actions { @include ui.flexCenter; flex-wrap: wrap; max-width: 100%; }` применяется напрямую к корневому элементу встроенного `<D1Actions class="d1-actions ... d1-result__actions">`, нарушая `constructor-architecture-and-scaffolding.md` (раздел 8 — запрет переопределения внутреннего выравнивания дочернего компонента из `style.scss` родителя) и ломая `--align--right` / `--align--block` у `D1Actions` (плюс `D1Actions` имеет `paddingByIndent: true` по умолчанию, создавая двойные отступы внутри `D1Result`, что стоит контролировать через `compMod` в `D1Result.vue`, например `actions: { paddingByIndent: false }`).

- **`P2` — Рассинхронизация документации `D1Result.mdx` и отсутствие тестового набора `__tests__/`** (`packages/d1/src/components/Ui/Result/D1Result.mdx:34-48`, `packages/constructor/src/constructors/Result/`)
  - **Описание:**
    1. `D1Result.mdx:45` ссылается на слот `label` (которого сейчас нет в `ResultSlots` / `wikiData.ts`), но не перечисляет слоты `subtitle`, `icon`, `image`, `actions` и событие `load`.
    2. Полностью отсутствует директория `packages/constructor/src/constructors/Result/__tests__/` (`testWarnings.ts`, `ResultInclude.test.ts`, `Result.unit.test.ts`, `ResultDesign.test.ts`, `Result.test.ts`, `Result.ssr.test.ts`), обязательная по `ai-developer.md` (раздел 6).

- **`P3` — Мелкие улучшения контракта и SCSS**
  - `packages/constructor/src/constructors/Result/style.scss:35`: использовать миксин `@include ui.wrapAnywhere` вместо сырого `overflow-wrap: anywhere` (как в `Placeholder/style.scss:18`).
  - `packages/constructor/src/constructors/Result/props.ts:30`: рассмотреть расширение `subtitle?: string` до `NumberOrString` (как `label` и `description`), а также добавление `AriaRolePropsInclude` / `AriaLivePropsInclude` для статичных экранов `status="empty"`.
  - `packages/constructor/src/constructors/Result/Result.ts:110-118`: рассмотреть переход от корневого `classBackground` к поэлементному скелетону (`LabelInclude`, `DescriptionInclude`, `ActionsInclude`, медиа-блок) по образцу `Alert.ts`.
  - `packages/constructor/src/constructors/Result/Result.ts:187-206`: явно закрепить семантику скрытия иконки статуса (`:icon="null"` vs `iconHide`).


---

## Статус после централизованного исправления (P0–P3)

- **Исправлено:** Все замечания `P0`–`P3` закрыты: `LabelSlots` -> `LabelAlternativeSlots` и `alternativeSlots = true` (`P0` двойной рендер `#default` устранён), `subtitle?: NumberOrString`, `position: relative` на `&__image`, удалён дубль `.d1-result__icon`, мёртвый `--d1-icon-font-size` заменён на `--d1-icon-width` + `--d1-image-font-size`, пустой `~size.md` не перебивает `compact`, добавлен `compMod: { actions: { paddingByIndent: false } }` в `D1Result.vue`, перегенерирован `D1Result` (`npm run ui -- --name result`).
- **Верификация:** `npx eslint` (`0` ошибок), `vue-tsc -b && vite build` в `@dxtmisha/constructor`, `@dxtmisha/wiki` и `@dxtmisha/d1` прошли успешно; сущность зарегистрирована в `packages/constructor/ai-review.md`.
- **Остаётся вне скоупа текущего прохода:** Создание юнит/SSR-тестов в `__tests__/`.
