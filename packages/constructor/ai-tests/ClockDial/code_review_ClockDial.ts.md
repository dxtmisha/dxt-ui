# Код-ревью: `ClockDial.ts`

Файл: [ClockDial.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ClockDial/ClockDial.ts) (252 строки)

## 1. Итог и оценка качества

**Оценка: C (79/100) — Frozen (`P1` ARIA-контракт `aria-valuemin`/`aria-valuemax`).**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Чистый оркестратор на `DesignLogicAbstract` с 9 ленивыми зависимостями в `constructorItems` |
| Зависимости и использование | A | 0 зависимостей от других конструкторов; `canCreate` для `event` и `select` в режиме `clock` |
| Современность (vs Legacy) | A | Строгий TypeScript, `readonly`, `override`, `computed` |
| Дизайн класса | A | Порядок членов и методов соблюдён (`constructorItems` → `aria`/`binds`/`classes`/`tabindex` → `onClick`/`onKeydown`/`onStart`) |
| Безопасность | A | Нет HTML-инъекций, пользовательских `RegExp` или небезопасных ссылок |
| Доступность и ARIA | C | **P1**: `aria-valuemin`/`aria-valuemax` берутся напрямую из `props.min`/`props.max` (по умолчанию `0`/`60` для всех режимов, включая `12h` и `24h`) |
| SSR и изоморфизм | A | Нет обращений к `window`/`document`/`navigator`; ленивые помощники не создаются в SSR |
| Безопасность памяти | A | Нет собственных слушателей, таймеров или кэшей |
| Баги и граничные случаи | A | Корректно обрабатываются `clock`, `readonly`, `disabled`, `section`, `selected` |
| Unit-тесты | A | `ClockDial.unit.test.ts` (6), `ClockDial.test.ts` (3), `ClockDial.ssr.test.ts` (3) — все PASS |
| Правила проекта | A | Двуязычный JSDoc/TSDoc, без `any`, без сокращений, `ClockDialConstructors` в файле оркестратора |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

No automated fixes applied (entity frozen due to `P1` findings requiring contract approval).

## 3. Подробные находки (`P0`–`P3`)

- **P1 (Accessibility / ARIA контракт `aria-valuemin`/`aria-valuemax`)** — `ClockDial.ts:168-172`, `props.ts:51-59`.
  - **Трасса воспроизведения:** `<D1ClockDial type="12" v-model="value12" />` (или `type="24"`, `type="minute"`, `type="second"` без явных `min`/`max`) → `defaultsClockDial` подставляет `min: 0, max: 60` → `ClockDial.aria` передаёт `AriaStaticInclude.valueMinMax(value, this.props.min, this.props.max)` → в DOM попадают `aria-valuemin="0"` и `aria-valuemax="60"` (подтверждено браузерным тестом `TC-A11Y-001`).
  - **Ожидаемый контракт:** для `type="12"` диапазон меток `1..12`, для `type="24"` — `0..23`, для `minute`/`second` — `0..59`.
  - **Почему заморожено:** изменение дефолтного `min`/`max` (или расчёт fallback в `get aria()` с учётом `this.props.type`) меняет публичный контракт и значения по умолчанию `defaultsClockDial`.
  - **Предложение (Before / After):**
    ```ts
    // ClockDial.ts (get aria)
    // Before:
    ...AriaStaticInclude.valueMinMax(
      this.i('value').value,
      this.props.min,
      this.props.max
    ),

    // After (вычисление эффективного диапазона по type, если min/max не заданы явно, либо удаление универсальных min: 0 / max: 60 из defaultsClockDial):
    const min = this.props.min ?? (this.props.type === '12' ? 1 : 0)
    const max = this.props.max ?? (this.props.type === '12' ? 12 : (this.props.type === '24' ? 23 : 59))
    ```
