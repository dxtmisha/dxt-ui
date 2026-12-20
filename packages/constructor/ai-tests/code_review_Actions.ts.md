# Код-ревью файла: `Actions.ts`

- **Файл:** [Actions.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Actions/Actions.ts)
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-20
- **Статус:** **FROZEN (`C — 86/100`, есть поведенческий `P1` A11Y)**

---

## 1. Резюме и оценка качества

**Итоговая оценка:** **C — 86 / 100** *(база `100`, −`14` `P1` `aria-label` на generic `<div>` без `role`)*

Логический оркестратор `Actions` лаконичен, чист по архитектуре и типам, однако в `get aria()` по умолчанию выставляет `aria-label="Actions"` на `<div>` без атрибута `role`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Компактный оркестратор на `DesignLogicAbstract` |
| Dependencies & Usages | A | Чистые импорты `AreaInclude`, `AriaStaticInclude`, `EventClickInclude`, `TextInclude` |
| Modernity vs Legacy | A | `isFilled`, `isFunction`, строгая типизация |
| Component / Class / Hook Design | A | Инкапсуляция `aria`, `isLeft()`, `isList()`, `isSecondary()` |
| Security | A | Без опасных операций |
| Accessibility & ARIA | C | `aria-label="Actions"` на `<div>` без `role` (подтверждено в браузере) |
| SSR & Isomorphism | A | `Actions.ssr.test.ts` — `7/7` passed |
| Memory Safety | A | Нет подписок и таймеров |
| Bugs & Edge Cases | A | Учитывает как массивы пропов, так и слоты |
| Unit Tests | A | `Actions.unit.test.ts` (`10/10`), `Actions.test.ts` (`5/5`) |
| Project Rules | A | Двуязычный JSDoc, `eslint`/`vue-tsc` — `0` ошибок |

---

## 2. Применённые автоматические исправления

Правки не применялись — исправление `P1` меняет DOM-атрибут `role` / `aria-label` по умолчанию и требует подтверждения разработчика.

---

## 3. Подробные замечания и баги (`P0`–`P3`)

### `P1` — `Actions.ts:110-115` — `aria-label="Actions"` на generic `<div>` без `role`
- **Трассировка воспроизведения:**
  1. `<D1Actions :list="listBasic" />` не передаёт `role`; в [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Actions/props.ts#L58-L65) `defaultsActions` не задаёт `role`.
  2. `Actions.ts:112` вызывает `AriaStaticInclude.role(undefined)` → `{}`.
  3. `Actions.ts:113` вызывает `AriaStaticInclude.label(this.props.ariaLabel ?? this.i('text').actions)` → `{ 'aria-label': 'Actions' }`.
  4. **Фактический DOM (подтверждено в браузере):** `<div class="d1-actions ..." aria-label="Actions">` (`role=null`). Аналогично для `textActions="Custom Actions Landmark"` (`role=null`).
  5. **Ожидаемый контракт (WAI-ARIA 1.2):** `aria-label` на контейнере действий должен сопровождаться семантической ролью (например, `role="group"` или `role="toolbar"`), либо опускаться при отсутствии роли.
- **Вариант исправления:** добавить `role: 'group'` в `defaultsActions` (или возвращать `aria-label` только когда `role` задан).
