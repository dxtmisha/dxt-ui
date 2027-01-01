# Код-ревью: `ChatList.ts`

## 1. Резюме и оценка качества

- **Оценка**: **A (после исправлений)**
- **Файл**: [ChatList.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatList/ChatList.ts)
- **Назначение**: Логика компонента `ChatList`.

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
| Unit Tests | A | `ChatList.test.ts` и `ChatList.ssr.test.ts` проходят; story-тесты d1 проходят. |
| Project Rules | A | `any` и сокращений нет, JSDoc двуязычный. |

## 2. Применённые исправления

| Серьёзность | Что исправлено | Где | Проверка |
| --- | --- | --- | --- |
| P1 | Строки с роутерным `to` не отправляли `select` и `update:selected` | [ChatList.ts:75](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatList/ChatList.ts#L75) | `ChatList.test.ts`: «emits select for a row that opens a router address» (до правки падал). |

## 3. Детальные замечания (`P0`–`P3`)

### P1 — Строки с роутерным `to` не отправляли `select` и `update:selected` — исправлено

- **Где:** [ChatList.ts:75](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatList/ChatList.ts#L75)
- **Было:** `EventClickInclude` для `to` вызывает только `clickTo`, а список слушал `onClick`.
- **Стало:** Добавлен `onClickTo`.
- **Проверка:** `ChatList.test.ts`: «emits select for a row that opens a router address» (до правки падал).

```diff
-      onClick: () => this.onSelect(item)
+      onClick: () => this.onSelect(item),
+      onClickTo: () => this.onSelect(item)
```

Нерешённых замечаний по файлу нет.
