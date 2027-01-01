# Код-ревью: `NotificationItemDesign.tsx`

## 1. Резюме и оценка качества

- **Оценка**: **A (после исправлений)**
- **Файл**: [NotificationItemDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/NotificationItemDesign.tsx)
- **Назначение**: Рендер компонента `NotificationItem`.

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
| P1 | На узком экране кнопки `actions` сжимали текст в колонку по 5–6 символов | [NotificationItemDesign.tsx:244](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/NotificationItemDesign.tsx#L244), [style.scss:52](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/style.scss#L52) | Скриншоты 320 и 1280, iOS Safari. |
| P2 | Декоративный аватар имел `role="button"` внутри кнопки уведомления (axe `nested-interactive`) | [NotificationItemDesign.tsx:95](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/NotificationItemDesign.tsx#L95) | axe без `nested-interactive`; тест «keeps the decorative avatar…». |

## 3. Детальные замечания (`P0`–`P3`)

### P1 — На узком экране кнопки `actions` сжимали текст в колонку по 5–6 символов — исправлено

- **Где:** [NotificationItemDesign.tsx:244](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/NotificationItemDesign.tsx#L244), [style.scss:52](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/style.scss#L52)
- **Было:** Область, кнопки и крестик стояли в одной строке без переноса.
- **Стало:** Область и кнопки обёрнуты в `__body` с переносом: кнопки уходят под текст, крестик остаётся справа. На широких экранах вид не изменился.
- **Проверка:** Скриншоты 320 и 1280, iOS Safari.

```diff
+  &__body { display: flex; flex-wrap: wrap; flex: 1 1 auto; min-width: 0; }
+  &__body > &__area { flex-basis: 12rem; }
```

### P2 — Декоративный аватар имел `role="button"` внутри кнопки уведомления (axe `nested-interactive`) — исправлено

- **Где:** [NotificationItemDesign.tsx:95](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/NotificationItemDesign.tsx#L95)
- **Было:** Вложенные интерактивные элементы.
- **Стало:** Аватар по умолчанию `readonly`.
- **Проверка:** axe без `nested-interactive`; тест «keeps the decorative avatar…».

```diff
+            readonly: true,
             tabindex: '-1'
```

Нерешённых замечаний по файлу нет.
