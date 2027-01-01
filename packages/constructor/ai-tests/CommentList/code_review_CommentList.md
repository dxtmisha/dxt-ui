# Код-ревью: `CommentList.ts`

## 1. Резюме и оценка качества

- **Оценка**: **A (после исправлений)**
- **Файл**: [CommentList.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CommentList/CommentList.ts)
- **Назначение**: Логика компонента `CommentList`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Слои «логика / Design / Include» по правилам конструктора. |
| Dependencies & Usages | A | Повторно используются существующие include и компоненты. |
| Modernity vs Legacy | A | Соответствует `DesignLogicAbstract` / `DesignConstructorAbstract`. |
| Component / Class / Hook Design | A | Компонент не меняет данные родителя, отправляет события. |
| Security | A | Текст выводится без `innerHTML`. |
| Accessibility & ARIA | A | Замечания ниже исправлены. |
| SSR & Isomorphism | A | DOM используется только в обработчиках событий; SSR-тесты проходят. |
| Memory Safety | A | Наблюдатели создаются в scope компонента; своих слушателей и таймеров нет. |
| Bugs & Edge Cases | A | Найденное исправлено. |
| Unit Tests | A | `CommentList.test.ts` и `CommentList.ssr.test.ts` проходят; story-тесты d1 проходят. |
| Project Rules | A | `any` и сокращений нет, JSDoc двуязычный. |

## 2. Применённые исправления

| Серьёзность | Что исправлено | Где | Проверка |
| --- | --- | --- | --- |
| P2 | После «Delete» фокус клавиатуры падал на `body` | [CommentList.ts:99](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CommentList/CommentList.ts#L99) | `CommentList.test.ts`, TC-A11Y в браузере. |

## 3. Детальные замечания (`P0`–`P3`)

### P2 — После «Delete» фокус клавиатуры падал на `body` — исправлено

- **Где:** [CommentList.ts:99](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CommentList/CommentList.ts#L99)
- **Было:** Родитель удаляет комментарий, фокус теряется.
- **Стало:** Фокус переходит на соседний комментарий. Работает, когда родитель удаляет сразу в обработчике; удаление после ответа сервера не отслеживается.
- **Проверка:** `CommentList.test.ts`, TC-A11Y в браузере.

```diff
+    const restore = this.focus.capture()
     this.emits?.('remove', item.id, item)
+    restore()
```

Нерешённых замечаний по файлу нет.
