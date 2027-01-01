# Код-ревью: `NotificationItem.ts`

## 1. Резюме и оценка качества

- **Оценка**: **A (после исправлений)**
- **Файл**: [NotificationItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/NotificationItem.ts)
- **Назначение**: Логика компонента `NotificationItem`.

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
| Unit Tests | A | `NotificationItem.test.ts` и `NotificationItem.ssr.test.ts` проходят; story-тесты d1 проходят. |
| Project Rules | A | `any` и сокращений нет, JSDoc двуязычный. |

## 2. Применённые исправления

| Серьёзность | Что исправлено | Где | Проверка |
| --- | --- | --- | --- |
| P3 | Скрытое уведомление оставалось скрытым, если компонент переиспользован с новым `id` | [NotificationItem.ts:97](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/NotificationItem.ts#L97) | `NotificationItem.test.ts`: «shows itself again…». |

## 3. Детальные замечания (`P0`–`P3`)

### P3 — Скрытое уведомление оставалось скрытым, если компонент переиспользован с новым `id` — исправлено

- **Где:** [NotificationItem.ts:97](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/NotificationItem.ts#L97)
- **Было:** Флаг скрытия не привязывался к `id`.
- **Стало:** Запоминается `id` скрытого уведомления.
- **Проверка:** `NotificationItem.test.ts`: «shows itself again…».

```diff
-    return !this.hidden.value
+    return !this.hidden.value || this.hidden.value.id !== this.props.id
```

Нерешённых замечаний по файлу нет.
