# Код-ревью: `TimePicker`

## 1. Резюме и оценка качества

- **Оценка**: **A (97 → 100)**
- **Объект**: [TimePicker](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TimePicker/TimePicker.ts)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A |  |
| Dependencies & Usages | A |  |
| Modernity vs Legacy | A |  |
| Component / Class / Hook Design | A |  |
| Security | A |  |
| Accessibility & ARIA | A | после исправления |
| SSR & Isomorphism | A |  |
| Memory Safety | A |  |
| Bugs & Edge Cases | A |  |
| Unit Tests | A |  |
| Project Rules | A |  |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

### `TimePicker.ts:251` — P2, ARIA

Кнопка переключения меняла и название, и `aria-pressed`: в режиме ввода читалось «Clock, нажата», хотя циферблат выключен.

```diff
- ...AriaStaticInclude.label(isInput ? text.clock : text.enterTime),
- ...AriaStaticInclude.pressed(isInput)
+ return AriaStaticInclude.label(this.i('state').mode === 'input' ? text.clock : text.enterTime)
```

Проверка: TC-A11Y-003.

## 3. Детальные замечания и баги (`P0`–`P3`)

Замечаний нет.
