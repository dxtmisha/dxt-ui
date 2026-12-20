# Код-ревью файла: `AccordionGroup.ts`

- **Файл:** [AccordionGroup.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Accordion/AccordionGroup.ts)
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-20
- **Статус:** **PASS (`A — 98/100`, Fast Track)**

---

## 1. Резюме и оценка качества

**Итоговая оценка:** **A — 98 / 100** (`0` `P0`, `0` `P1`, `0` `P2`, `1` `P3`)

Класс `AccordionGroup` корректно изолирует логику взаимоисключающих групп авто-закрытия аккордеона: использует `DesignLifecycleAbstract`, SSR-безопасный реестр `ServerStorage`, ленивый геттер `open: () => AccordionOpen`, очистку в `onUnmounted` и статический предикат `AccordionGroup.is(props)`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое выделение ответственности (SRP) из `AccordionOpen` |
| Dependencies & Usages | A | Только `vue`, `@dxtmisha/functional`, `import type` |
| Modernity vs Legacy | A | `DesignLifecycleAbstract`, `ServerStorage`, `Map<string, Set<AccordionGroup>>` |
| Component / Class / Hook Design | A | Ленивый геттер `open: () => AccordionOpen` без вызова в конструкторе |
| Security | A | `Map` вместо обычного объекта (защита от prototype pollution) |
| Accessibility & ARIA | N/A | Управляет только состоянием открытия в группе |
| SSR & Isomorphism | A | Изоляция реестра групп на уровне запроса через `ServerStorage` |
| Memory Safety | A | `unregister()` удаляет экземпляр и пустые `Set`, `stopAll()` останавливает все `watch` |
| Bugs & Edge Cases | A | Учтены пустые/пробельные имена, смена `group`, монтирование в открытом состоянии |
| Unit Tests | A | [AccordionGroup.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Accordion/__tests__/AccordionGroup.test.ts) — `4/4` passed |
| Project Rules | A | Двуязычный JSDoc, порядок членов класса, без сокращений, `eslint`/`vue-tsc` — `0` ошибок |

---

## 2. Применённые автоматические исправления (`P2` и неповеденческие `P1`)

Автоматические исправления не потребовались (код изначально чист).

---

## 3. Подробные замечания и баги (`P0`–`P3`)

### `P3` (необязательное улучшение) — Динамическая смена `group` у уже открытого аккордеона
- **Файл:** [AccordionGroup.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Accordion/AccordionGroup.ts#L112-L133)
- **Описание:** При вызове `setGroup()` для уже открытого экземпляра, который переносится в новую группу с другим открытым элементом, `closeOthers()` вызывается только при последующем изменении `open` (а не сразу в момент переключения `group`). В `onMounted()` аналогичная проверка `if (this.open().open.value) { this.closeOthers() }` уже выполняется.
- **Почему не исправлялось автоматически:** меняет поведение при редком динамическом переносе уже открытого аккордеона между группами; текущее поведение предсказуемо и покрыто тестами.
