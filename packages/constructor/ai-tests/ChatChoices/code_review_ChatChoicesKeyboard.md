# Код-ревью: `ChatChoicesKeyboard.ts`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `97 -> 100 / 100` (**Grade: A**)

`ChatChoicesKeyboard` реализует RTL-осведомлённую клавиатурную навигацию по активным вариантам (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`/`Home`/`End`) с SSR-проверкой `isDomRuntime()`. В ходе ревью добавлена защита от IME-композиции (`event.isComposing`).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Выделенный контроллер клавиатурной навигации |
| Dependencies & Usages | 10/10 | Использует `isDomRuntime` из `@dxtmisha/functional` |
| Modernity vs Legacy | 10/10 | Чистый TS, учёт `getComputedStyle(rootElement).direction === 'rtl'` |
| Component / Class / Hook Design | 10/10 | Компактный, без побочных мутаций |
| Security | N/A | Локальное переключение фокуса |
| Accessibility & ARIA | 10/10 | Полная навигация стрелками, `Home` и `End` с учётом RTL и IME |
| SSR & Isomorphism | 10/10 | Защищён `isDomRuntime()` |
| Memory Safety | 10/10 | Не регистрирует глобальных слушателей |
| Bugs & Edge Cases | 10/10 | Пропускает `:disabled`, учитывает `disabled`/`resolved`/`isComposing` |
| Unit Tests | 10/10 | Проверены `ArrowRight`, `End`, `Home` в `ChatChoices.test.ts` |
| Project Rules | 10/10 | Без сокращений, двуязычный TSDoc |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

- **`src/constructors/ChatChoices/ChatChoicesKeyboard.ts:30-33`** | **Severity:** `P2` | **Category:** `Accessibility & ARIA` / `Bugs & Edge Cases`
  - **Обоснование:** Добавлена проверка `event.isComposing` для соблюдения IME-гварда при вводе составных символов (вьетнамский Telex/VNI, CJK).
  - **Diff:**
    ```diff
       readonly onKeydown = (event: KeyboardEvent): void => {
    -    if (this.props.disabled || this.props.resolved || !isDomRuntime()) {
    +    if (event.isComposing || this.props.disabled || this.props.resolved || !isDomRuntime()) {
           return
         }
    ```

---

## 3. Подробные находки и дефекты (P0–P3)

Нерешённых дефектов `P0`–`P3` после автоисправления не выявлено.
