# Код-ревью: `ChatDesign.tsx`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `85 -> 100 / 100` (**Grade: A**)

`ChatDesign` чисто разделяет рендер шапки, пустого состояния со стартовыми подсказками, ленты сообщений в `role="log"` + `aria-live="polite"`, строки статуса, кнопки прокрутки вниз с бейджем, оверлея перетаскивания и подвала. В ходе ревью исправлен неповеденческий `P1`-баг в `renderMessages`, где `mergeProps(this.props.chatMessageAttrs ?? {}, { ... })` затирал пропсы из `chatMessageAttrs` (например, `copyable: true`, `quotable: true`) значениями `undefined` из `message.*`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Полная декомпозиция на стрелочные методы `render*` |
| Dependencies & Usages | 10/10 | Согласован с `D1ChatMessage`, `D1ChatComposer`, `D1Scrollbar`, `D1Badge`, `D1Button` |
| Modernity vs Legacy | 10/10 | Семантические `<section>`, `<header>`, `<footer>`, `getObjectNoUndefined` |
| Component / Class / Hook Design | 10/10 | Полные слоты (`default`, `message`, `header`, `empty`, `statusBar`, `dropOverlay`, `footer`) и `initExpose` |
| Security | 10/10 | Нет raw HTML |
| Accessibility & ARIA | 10/10 | `role="log"`, `aria-live="polite"`, `aria-relevant="additions text"`, `role="status"` на статус-баре |
| SSR & Isomorphism | 10/10 | Подтверждено `Chat.ssr.test.ts` |
| Memory Safety | 10/10 | Нет side-effects в рендере |
| Bugs & Edge Cases | 10/10 | `getObjectNoUndefined` сохраняет дефолтные пропсы из `chatMessageAttrs` |
| Unit Tests | 10/10 | Покрыто в `Chat.test.ts` и `Chat.ssr.test.ts` |
| Project Rules | 10/10 | Сохранены `// :classes [!]`, двуязычный TSDoc |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

- **`src/constructors/Chat/ChatDesign.tsx:161-218`** | **Severity:** `P1` (неповеденческий баг перезаписи `undefined`) | **Category:** `Bugs & Edge Cases`
  - **Обоснование:** `mergeProps` в Vue 3 копирует все собственные ключи второго объекта, включая `undefined`. Если разработчик передавал `:chat-message-attrs="{ copyable: true, quotable: true }"`, а у объекта `message` эти поля не были заданы (`undefined`), они перезаписывали `chatMessageAttrs` значением `undefined`.
  - **Diff:** Объект пропсов сообщения обёрнут в `getObjectNoUndefined({ ... })` из `@dxtmisha/functional`.

---

## 3. Подробные находки и дефекты (P0–P3)

Нерешённых дефектов `P0`–`P3` после автоисправления не выявлено.
