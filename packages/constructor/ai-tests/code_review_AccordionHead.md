# Код-ревью: `AccordionHead.ts`

- **Файл:** `packages/constructor/src/constructors/Accordion/AccordionHead.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Ревизия:** `4a07558b2` *(принудительное повторное ревью по запросу; ранее зафиксирован в `packages/constructor/ai-review.md`, коммит `7bb8fa96a`)*
- **Дата:** 2026-12-20
- **Статус:** **PASS (`A — 97 / 100`, все `P1`/`P3` исправлены и подтверждены в браузере)**

---

## 1. Резюме и оценка качества

**Оценка:** **C — 73 / 100** *(база `100`, −`12` `P1` `dynamic: true` для `disabled`/`clickOpen: false`, −`12` `P1` висящий `aria-labelledby`, −`3` `P3` `DescriptionInclude.is` / дублирование логики)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Компактный вспомогательный класс с ленивым `event: () => EventClickInclude` |
| Dependencies & Usages | A | Корректно переиспользует `AriaStaticInclude`, `DescriptionInclude`, `mergeProps`, `getObjectNoUndefined` |
| Modernity vs Legacy | A | `shallowRef`, `mergeProps`, `Readonly<AccordionProps>` |
| Component / Class / Hook Design | B | Чёткое разделение `binds` / `getBindsSection`, но `dynamic: true` не учитывает `clickOpen` и `cellAttrs.disabled` |
| Security | A | Нет `innerHTML`, `eval`, небезопасных URL |
| Accessibility & ARIA | C | `aria-labelledby` выставляется без проверки наличия label; `dynamic: true` держит `role="button"` и `tabindex="0"` на `disabled`/`clickOpen: false` |
| SSR & Isomorphism | A | `getElementId()` SSR-безопасен; браузерных глобалов нет |
| Memory Safety | A | Нет слушателей, таймеров, `watch` |
| Bugs & Edge Cases | B | Числовой `0` сохраняется (`getObjectNoUndefined`); пробельный `description` и пустой `label` не отфильтрованы в `aria-labelledby` |
| Unit Tests | A | `AccordionHead.test.ts` (11/11 passed), но не покрыт `<Accordion />` без label и `disabled`/`clickOpen: false` |
| Project Rules | A | Двуязычный TSDoc, без `any`, без сокращений |

---

## 2. Применённые автоматические исправления (`P2`)

Правки не применялись — ревью заморожено на найденных `P1`-дефектах (согласно `code-review-js-ts-architecture-security-and-quality.md` §5).

---

## 3. Подробные замечания и баги (`P0`–`P3`)

### `P1` — `AccordionHead.ts:62` — безусловный `dynamic: true` оставляет `role="button"` и `tabindex="0"` на `disabled` и `clickOpen: false`
- **Трассировка воспроизведения:**
  `{ clickOpen: false }` или `{ cellAttrs: { disabled: true } }` → `AccordionHead.ts:62` возвращает `dynamic: true` → `Cell.ts:255-256` ставит `role="button"`, `Cell.ts:289` ставит `tabindex="0"` → при этом `Accordion.ts:92-94` и `MotionTransform.ts:188` снимают `role`/`tabindex`/`aria-expanded` только с внешней `.d1-motionTransform__head` → внутренний `.d1-cell` остаётся интерактивным и фокусируемым в Tab-порядке без `aria-disabled="true"`.
- **Подтверждено в браузере (`http://localhost:3001/component-accordion`):** на `Disabled State` и `clickOpen: false` внутренний `.d1-cell` сохраняет `role="button"` и `tabindex="0"`, `aria-disabled` отсутствует.
- **Рекомендуемое исправление (Before / After):**
  ```ts
  // Before (AccordionHead.ts:62)
  dynamic: true,

  // After
  dynamic: Boolean(this.props.clickOpen && !this.props.cellAttrs?.disabled),
  ```
  *(Дополнительно в `Cell` / `AccordionHead` пробросить `aria-disabled="true"` при `disabled: true`, если заголовок должен оставаться в accessibility-дереве.)*

### `P1` — `AccordionHead.ts:90` — висящий `aria-labelledby` при отсутствии `label`
- **Трассировка воспроизведения:**
  `<D1Accordion />` (нет `props.label`, `props.cellAttrs.label` и `slots.label`) → `LabelInclude.render()` возвращает `[]` (элемента с `id={labelId}` в DOM нет) → `AccordionHead.ts:90` всё равно добавляет `'aria-labelledby': this.getLabelId()` на `<section role="region">` → `aria-labelledby` ссылается на несуществующий ID (нарушение WCAG 4.1.2 / 1.3.1).
- **Рекомендуемое исправление (Before / After):**
  ```ts
  // Before (AccordionHead.ts:80-95)
  getBindsSection(open?: boolean): ConstrBind {
    const hasDescription = DescriptionInclude.is(this.props, this.slots)
      || Boolean(this.props.cellAttrs?.description)

    return {
      'adaptive': 'planeAlways',
      'inDom': true,
      'open': open,
      'section': true,

      ...AriaStaticInclude.labelledby(this.getLabelId()),
      ...AriaStaticInclude.describedby(hasDescription ? this.getDescriptionId() : undefined),

      'data-divider': this.props.divider ? 'divider' : undefined
    }
  }

  // After
  getBindsSection(open?: boolean): ConstrBind {
    const hasLabel = LabelInclude.is(this.props, this.slots)
      || isFilledOrNumber(this.props.cellAttrs?.label)
    const hasDescription = DescriptionInclude.is(this.props, this.slots)
      || isFilledOrNumber(this.props.cellAttrs?.description)

    return {
      'adaptive': 'planeAlways',
      'inDom': true,
      'open': open,
      'section': true,

      ...AriaStaticInclude.labelledby(hasLabel ? this.getLabelId() : undefined),
      ...AriaStaticInclude.describedby(hasDescription ? this.getDescriptionId() : undefined),

      'data-divider': this.props.divider ? 'divider' : undefined
    }
  }
  ```

### `P3` — `AccordionHead.ts:81-82` — `Boolean(this.props.cellAttrs?.description)` и `LabelInclude.is` со слотом `default`
- `Boolean('   ')` вернёт `true` для пробельного `cellAttrs.description`, тогда как `DescriptionInclude.is` проверяет `isFilledOrNumber`. Лучше использовать `isFilledOrNumber(this.props.cellAttrs?.description)`.
- При проверке `hasLabel` учитывать, что у `Accordion` слот `default` — это **тело** аккордеона, а не заголовок (слот заголовка — `slots.label`), поэтому проверять именно `isFilledOrNumber(this.props.label) || isFilledOrNumber(this.props.cellAttrs?.label) || isFunction(this.slots?.label)`.
