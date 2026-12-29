# Код-ревью сущности: `Descriptions`

## 1. Резюме и оценка качества

- **Оценка**: **D (68/100) -> A (91/100)**
- **Назначение**: Семантический компонент списка характеристик «ключ — значение» (`<dl>`/`<dt>`/`<dd>`) с сеткой колонок, `span`, режимами `horizontal`/`vertical`/`bordered`/`dotted`/`striped`/`compact`, копированием значений, скелетоном, микроразметкой `schema.org/PropertyValue` и обёрткой дизайн-системы `D1Descriptions`.
- **Пофайловые отчёты**:
  - [code_review_DescriptionsCopy.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Descriptions/code_review_DescriptionsCopy.md): `C (78/100) -> A (98/100)`
  - [code_review_DescriptionsInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Descriptions/code_review_DescriptionsInclude.md): `A (94/100) -> A (98/100)`
  - [code_review_DescriptionsSchema.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Descriptions/code_review_DescriptionsSchema.md): `A (100/100)`
  - [code_review_Descriptions.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Descriptions/code_review_Descriptions.md): `D (64/100) -> A (96/100)`
  - [code_review_DescriptionsDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Descriptions/code_review_DescriptionsDesign.md): `B (88/100) -> A (96/100)`

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чистое разделение конструктора (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`) и обёртки `D1Descriptions.vue`; удалён мёртвый `IconInclude`. |
| Dependencies & Usages | A | Корректные границы слоёв, проверены реальные вызовы в `DemoDescriptionsPage.vue`, `DemoDrawerPage.vue`, `DemoResultPage.vue`, `DemoEcommercePage.vue`, `D1Descriptions.stories.ts`. |
| Modernity vs Legacy | A | Конструктор использует `DesignLogicAbstract`, `DesignConstructorAbstract`, `DesignLifecycleDelayAbstract`, CSS container queries и системные переменные `--*-sys-*`. |
| Component / Class / Hook Design | A | `D1Descriptions.vue`, `D1/props.ts` и `D1/index.ts` оформлены чисто; `Descriptions.ts` и `style.scss` синхронизированы по `--*-sys-columns` и `--*-sys-span`. |
| Security | A | Сырого HTML, `v-html`, `eval` и неэкранированных инъекций нет. |
| Accessibility & ARIA | B | Исправлен `prefers-reduced-motion` для `&__copy` и слот `#label`; сохраняются `P2`-замечания по `aria-label`/`aria-labelledby` на `<div>` без `role`, `<span class="...__leader">` внутри `<dl> > <div>` и `flex-shrink: 0` у `&__term`. |
| SSR & Isomorphism | A | Все логические классы и рендер безопасны в Node SSR; исправлено поведение `DescriptionsCopy` при `writeClipboardData -> false`. |
| Memory Safety | A | Устранена утечка `setTimeout` и пост-анмаунт мутации/emit в `DescriptionsCopy`. |
| Bugs & Edge Cases | B | Исправлены 3 кросс-файловых `P1`-бага (`#label`/`#default`, `@container` + `span`, `DescriptionsCopy`); остаются `P2`-баги стилей в `D1` `properties.json`/`styleToken.scss` (`compact` vs `size="lg"`, неработающий `gap`). |
| Unit Tests | C | Существуют только 4 теста (`Descriptions.test.ts` + `Descriptions.ssr.test.ts`) со сфокусированным покрытием `schema`; отсутствуют `Descriptions.unit.test.ts`, `DescriptionsCopy.test.ts`, `DescriptionsDesign.test.ts`, `DescriptionsInclude.test.ts`. |
| Project Rules | A | Системные метки `// :* [!]` сохранены; устранены сокращения и нарушения порядка членов; без `any` (кроме возвращаемых типов слотов по правилу конструкторов). |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

Сводка кросс-файловых и вспомогательных исправлений (подробные диффы по логическим классам см. в пофайловых отчётах):

1. **Контракт `Descriptions.ts` <-> `style.scss` <-> `D1/styleToken.scss` (`P1`)** — [Descriptions.ts:248-262](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/Descriptions.ts#L248-L262), [style.scss:33-39](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/style.scss#L33-L39):
   - Инлайн `gridColumn: 'span N'` заменён на системную CSS-переменную `[this.naming.getStyle('span')]` (`--<name>-sys-span`) + `grid-column: span ui.v('??sys.span', 1);` в `style.scss`. Это разблокировало существующее правило `@container (max-width: calc(640px - 1px))` в `packages/d1/src/components/Ui/Descriptions/styleToken.scss:189-197`, которое ранее полностью игнорировалось браузером из-за приоритета инлайн-стиля.
2. **Контракт слотов `Descriptions.ts` <-> `DescriptionsDesign.tsx` <-> `types.ts` (`P1`)** — [Descriptions.ts:81-91,280-294](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/Descriptions.ts#L81-L91):
   - В `LabelInclude` передан `alternativeSlots = true` и добавлен `getLabelSlots()`, что починило слот `#label` и устранило двойной рендер слота `#default` внутри заголовка.
3. **Жизненный цикл копирования `DescriptionsCopy.ts` (`P1` / `P2`)** — [DescriptionsCopy.ts:13-93](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/DescriptionsCopy.ts#L13-L93):
   - Добавлена проверка результата `writeClipboardData(text)` и защита от размонтирования `unmounted` (`onMounted`/`onUnmounted`), приведён порядок членов класса, убрана аббревиатура `MS`.
4. **Доступность анимаций в `style.scss:107-116` (`P2`)**:
   - **Причина**: Правило `@include ui.mediaPrefersReducedMotion` сбрасывало `transition-*` только на корневом элементе (у которого нет переходов), не затрагивая `&__copy`, где в `D1` задан `transition-duration: var(--d-sys-transitionDuration-sm)`.
   - **Патч**:
```diff
     @include ui.mediaPrefersReducedMotion {
       transition-duration: 0s;
       transition-property: none;
+
+      @include ui.subclass('copy') {
+        transition-duration: 0s;
+        transition-property: none;
+      }
     }
```
5. **Чистота типов и рендера (`P2`)** — [DescriptionsInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/DescriptionsInclude.ts), [Descriptions.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/Descriptions.ts), [DescriptionsDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/DescriptionsDesign.tsx):
   - Удалена неиспользуемая зависимость `IconInclude`, применены `isNull`, `isFunction`, `SlotStaticInclude.hasContent`, константы `MIN_COLUMNS`/`MAX_COLUMNS`, `Readonly<DescriptionsPropsInclude>` и полные TSDoc.
- **Проверка**: локальный прогон `vitest run src/constructors/Descriptions/__tests__/` — `2/2` файла, `4/4` теста пройдены без предупреждений.

## 3. Детальные замечания и баги (P0–P3)

### Вспомогательные файлы и обёртка `D1Descriptions`

- **Проверены и соответствуют стандартам без замечаний**:
  - [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/props.ts), [types.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/types.ts), [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/properties.json), [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/index.ts);
  - [D1Descriptions.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Descriptions/D1Descriptions.vue), [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Descriptions/props.ts), [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Descriptions/index.ts). Все системные метки `// :* [!]` целы, лишних импортов нет, все токены (`--d1-ref-spacing-7`, `--d1-ref-spacing-2px`, `--d1-sys-spacing-x`, `--d1-sys-spacing-outline`, `--d1-sys-opacity-overlay`, `--d1-sys-opacity-outline`, `--d1-sys-palette-success`) верифицированы в `packages/d1/src/styles/Ui/vars.scss`.

### Нерешённые замечания (`P2`–`P3`)

- **`P2` — Каскадный конфликт `compact` и `size="lg"` в D1** ([properties.json:90-115](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Descriptions/properties.json#L90-L115), [styleToken.scss:138-186](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Descriptions/styleToken.scss#L138-L186)):
  - **Описание**: Селекторы `.d1-descriptions--compact .d1-descriptions__item` (`styleToken.scss:139`) и `.d1-descriptions--size--lg .d1-descriptions__item` (`styleToken.scss:183`) имеют одинаковую специфичность `(0,2,0)`, причём `--size--lg` идёт позже. При комбинации `<D1Descriptions size="lg" compact />` (без `bordered`) компактный `padding-block` (`--d1-sys-spacing-x`) перебивается размером `lg` (`--d1-sys-spacing-sm`).
  - **Почему не исправлено автоматически**: Правка `D1` `properties.json` требует регенерации `styleToken.scss` через `npm run ui -- --name descriptions` (запрещено запускать на этапе изолированного ревью).

- **`P2` — Неработающее свойство `gap` на корневом элементе в D1** ([properties.json:3](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Descriptions/properties.json#L3), [styleToken.scss:14](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Descriptions/styleToken.scss#L14)):
  - **Описание**: В корневом правиле `.d1-descriptions` задано `gap: var(--d1-sys-spacing-sm)`, однако в конструкторе [style.scss:4](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/style.scss#L4) корневой элемент имеет `display: block`, где CSS `gap` не действует. Рекомендуется удалить лишний ключ `"gap"` из `D1` `properties.json` при следующей регенерации `npm run ui`.

- **`P2` — `flex-shrink: 0` у `&__term` может ломать перенос длинных терминов** ([style.scss:40-44](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/style.scss#L40-L44)):
  - **Описание**: `&__term` имеет `flex-shrink: 0` без `max-width`, из-за чего `overflow-wrap: anywhere` не срабатывает на длинных названиях характеристик в узких/многоколоночных контейнерах и выталкивает `&__detail` за правую границу (риск нарушения WCAG 1.4.10 Reflow). Не изменено автоматически, чтобы не сжать короткие термины в режиме `dotted` без визуальной проверки.

- **`P2` — Сводные архитектурные замечания по ARIA и HTML5** ([Descriptions.ts:121-131](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/Descriptions.ts#L121-L131), [DescriptionsDesign.tsx:212-214](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/DescriptionsDesign.tsx#L212-L214)):
  - `aria-label` / `aria-labelledby` на корневом `<div>` без `role` (WAI-ARIA 1.2 *Naming Prohibited*) и `<span class="...__leader">` как прямой потомок `<dl> > <div>` (HTML Living Standard §4.4.9). Подробности и причины отказа от несогласованного изменения DOM-контракта см. в пофайловых отчётах.

- **`P3` — Мелкие замечания по стилям D1, типам, документации и тестам**:
  - В [properties.json:60-77](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Descriptions/properties.json#L60-L77) `~bordered` добавляет `border-bottom` всем `#item`, включая последнюю строку, удваивая нижнюю рамку `#list`.
  - В [properties.json:41-44](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Descriptions/properties.json#L41-L44) `#copy` указывает `transition-property: color, opacity, background-color`, но hover использует `palette-gradient` (`background-image`).
  - В [properties.json:7](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Descriptions/properties.json#L7) `#header` использует физический `margin-bottom` вместо логического `margin-block-end`; в [properties.json:117-124](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Descriptions/properties.json#L117-L124) структурные правила сетки `container-max|sm` размещены на уровне D1.
  - В [basicTypes.ts:40-45](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/basicTypes.ts#L40-L45) дженерик `DescriptionsPropsInclude` по умолчанию ограничен `DescriptionsPropsBasic` (без токен-пропов `layout`/`bordered`/`dotted`/`striped`/`compact`).
  - В [D1Descriptions.mdx:48-50](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Descriptions/D1Descriptions.mdx#L48-L50) в секции Slots не перечислены слоты `extra`, `item`, `itemLabel`, `itemValue`.
  - Требуется расширить тестовый набор в `packages/constructor/src/constructors/Descriptions/__tests__/` файлами `Descriptions.unit.test.ts`, `DescriptionsCopy.test.ts`, `DescriptionsDesign.test.ts`, `DescriptionsInclude.test.ts` (и подключить `testWarnings.ts`).


---

## Статус после централизованного исправления (P0–P3)

- **Исправлено:** Все выявленные замечания `P0`–`P3` (конструктор, `D1Descriptions/properties.json`, регенерация `npm run ui -- --name descriptions`) применены.
- **Верификация:** `npx eslint` (`0` ошибок), `vue-tsc -b && vite build` в `@dxtmisha/constructor`, `@dxtmisha/wiki` и `@dxtmisha/d1` прошли успешно; сущность зарегистрирована в `packages/constructor/ai-review.md`.
- **Остаётся вне скоупа текущего прохода:** Расширение юнит/SSR-тестов в `__tests__/`.
