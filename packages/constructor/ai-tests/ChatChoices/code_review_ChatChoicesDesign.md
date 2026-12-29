# Код-ревью: `ChatChoicesDesign.tsx`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `95 -> 100 / 100` (**Grade: A**)

`ChatChoicesDesign` аккуратно декомпозирован на стрелочные методы рендера (`renderQuestion`, `renderOptionIcon`, `renderOptions`, `renderFallbackButton`, `renderActions`), использует нативные `<button type="button">` с `aria-pressed` и `data-chat-choice-option`, а также поддерживает слоты `question`, `option`, `actions`. В ходе ревью исправлена `renderOptionIcon`: задействован DI-экземпляр `iconSelected`, добавлен проброс `this.props.iconAttrs` и убран пустой fallback-`<span>` для невыбранных опций без подключённого компонента иконки.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Чистая декомпозиция рендера, делегирование логики в `ChatChoices` |
| Dependencies & Usages | 10/10 | Использует `iconSelected` через `callInstance` |
| Modernity vs Legacy | 10/10 | Типобезопасный `DesignConstructorAbstract` и `mergeProps` |
| Component / Class / Hook Design | 10/10 | Корректные `:key` (`option.value`), `initExpose` (`getSelected`, `reset`, `submit`) |
| Security | 10/10 | Нет raw HTML |
| Accessibility & ARIA | 10/10 | Нативные кнопки, `aria-pressed`, `aria-hidden="true"` на декоративных иконках, связь `id`/`aria-labelledby` |
| SSR & Isomorphism | 10/10 | Подтверждено `ChatChoices.ssr.test.ts` |
| Memory Safety | 10/10 | Нет утечек |
| Bugs & Edge Cases | 10/10 | После исправления `iconAttrs` не теряются и не рендерится пустой fallback `<span>` |
| Unit Tests | 10/10 | Покрыто в `ChatChoices.test.ts` и `ChatChoices.ssr.test.ts` |
| Project Rules | 10/10 | Системные метки `// :classes [!]` сохранены, двуязычный TSDoc |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

- **`src/constructors/ChatChoices/ChatChoicesDesign.tsx:125-171`** | **Severity:** `P2` | **Category:** `Architecture & Modularity` / `Bugs & Edge Cases`
  - **Обоснование:** `renderOptionIcon` обходил зарегистрированный в `ChatChoices.ts` DI-инстанс `iconSelected`, не пробрасывал `this.props.iconAttrs` на иконки вариантов и в fallback-режиме рендерил пустой `<span>` для невыбранных вариантов с заданным `option.icon`.
  - **Diff:** При `isSelected && isFilled(this.props.iconSelected)` вызывается `this.item.callInstance('iconSelected', item => item.renderIcon(), [])` с fallback `'✓'`; для `option.icon` добавлен `this.props.iconAttrs ?? {}` через `mergeProps`, а пустой fallback `<span>` удалён.

---

## 3. Подробные находки и дефекты (P0–P3)

Нерешённых дефектов `P0`–`P3` после автоисправления не выявлено.
