# Код-ревью: `NotificationList.ts`

## 1. Резюме и оценка качества

- **Оценка**: **A (после исправлений)**
- **Файл**: [NotificationList.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationList/NotificationList.ts)
- **Назначение**: Логика компонента `NotificationList`.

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
| Unit Tests | A | `NotificationList.test.ts` и `NotificationList.ssr.test.ts` проходят; story-тесты d1 проходят. |
| Project Rules | A | `any` и сокращений нет, JSDoc двуязычный. |

## 2. Применённые исправления

| Серьёзность | Что исправлено | Где | Проверка |
| --- | --- | --- | --- |
| P1 | Строки с роутерным `to` не отправляли `select` | [NotificationList.ts:144](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationList/NotificationList.ts#L144) | `NotificationList.test.ts`: «emits select for a row that opens a router address». |
| P2 | Скрытое через `autoHide` уведомление не показывалось после возврата в `list` (например, «Отменить») | [NotificationList.ts:193](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationList/NotificationList.ts#L193) | `NotificationList.test.ts`: «shows a dismissed row again…». |
| P2 | После крестика или «прочитать всё» фокус клавиатуры падал на `body` | [ListFocusInclude.ts:9](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/ListFocusInclude.ts#L9), [NotificationList.ts:170](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationList/NotificationList.ts#L170) | `NotificationList.test.ts`, `ListFocusInclude.test.ts`, TC-A11Y в браузере. |

## 3. Детальные замечания (`P0`–`P3`)

### P1 — Строки с роутерным `to` не отправляли `select` — исправлено

- **Где:** [NotificationList.ts:144](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationList/NotificationList.ts#L144)
- **Было:** Тот же дефект: слушался только `onClick`.
- **Стало:** Добавлен `onClickTo`.
- **Проверка:** `NotificationList.test.ts`: «emits select for a row that opens a router address».

```diff
       onClick: () => this.emits?.('select', item.id, item),
+      onClickTo: () => this.emits?.('select', item.id, item),
```

### P2 — Скрытое через `autoHide` уведомление не показывалось после возврата в `list` (например, «Отменить») — исправлено

- **Где:** [NotificationList.ts:193](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationList/NotificationList.ts#L193)
- **Было:** Идентификаторы скрытых строк копились навсегда.
- **Стало:** Идентификаторы, покинувшие `list`, забываются.
- **Проверка:** `NotificationList.test.ts`: «shows a dismissed row again…».

```diff
+    watch(() => this.props.list?.map(item => item.id), this.onListChange)
```

### P2 — После крестика или «прочитать всё» фокус клавиатуры падал на `body` — исправлено

- **Где:** [ListFocusInclude.ts:9](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/ListFocusInclude.ts#L9), [NotificationList.ts:170](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationList/NotificationList.ts#L170)
- **Было:** Элемент с фокусом удалялся из DOM, а фокус никуда не переносился (WCAG 2.4.3).
- **Стало:** Фокус переходит на крестик соседней строки; после «прочитать всё» — на первую строку; если строк с кнопками нет — на список или пустое состояние.
- **Проверка:** `NotificationList.test.ts`, `ListFocusInclude.test.ts`, TC-A11Y в браузере.

```diff
+    const restore = this.focus.capture(true)
     this.emits?.('remove', item.id, item)
+    restore()
```

Нерешённых замечаний по файлу нет.
