# Ревью `Snackbar`

## 1. Резюме и оценка качества

25 декабря 2026 · 81764b227 · packages/constructor/src/constructors/Snackbar/

**A — 100/100 (до исправления C — 70/100)**

Публичный экспорт index.ts объединяет классы, настройки и типы. D1Snackbar передаёт события и expose в DemoSnackbarPage.vue. При добавлении очередь обновляется, затем через кадр отправляется show. Удаление завершается по transitionend или через 512 мс. Проверены типы, свойства, стили и токены. Проверены D1Snackbar.vue и сгенерированные стили. Адаптивные значения в properties.json применяются при отсутствии соответствующего модификатора. Результаты описаны в [браузерном отчёте](./Snackbar/test-report.md).

| Категория | Оценка |
| --- | --- |
| Архитектура и модульность | A |
| Зависимости и использование | A |
| Современные API | A |
| Устройство класса | A |
| Безопасность | A |
| Доступность и ARIA | A |
| SSR | A |
| Память | A |
| Ошибки и границы | A |
| Тесты | A |
| Правила проекта | A |

Повторное ревью 25 декабря 2026, 00:41 UTC+7. Все 44 теста в 6 файлах прошли, включая SSR. ESLint и vue-tsc --noEmit по tsconfig.app.json прошли. Проверены рабочие изменения SnackbarData, публичные методы, события, рендер и привязки D1. Новых замечаний не выявлено.

## 2. Исправления

Исправлен P1 в SnackbarData.ts:311. Генератор пропускает занятые ключи. Тест SnackbarData.test.ts:356 до исправления получил две записи вместо трёх, после исправления прошёл.

## 3. Результаты проверки

**Закрытый P1 до исправления. Потеря активного уведомления.** В пустой очереди вызвать `add({ value: 'snackbar-item-1', delay: -1, data: { label: 'First' } })`, затем `add({ delay: -1, data: { label: 'Second' } })`. Проверено через Node 26.15.0 с `node --import tsx` на исходном классе. В SnackbarData.ts:117, 311–314 первый вызов оставляет счётчик равным нулю. Второй генерирует занятый ключ. В строках 125–132 ветка обновления заменяет запись. Фактическая очередь содержит только Second с ключом snackbar-item-1. Ожидаются First и Second с разными ключами.

Применённая правка

```diff
-    return isFilled(item.value, true)
-      ? item.value
-      : `snackbar-item-${++this.itemNumber}`
+    if (isFilled(item.value, true)) {
+      return item.value
+    }
+
+    const occupiedValues = new Set(this.item.value.map(currentItem => currentItem.value))
+    let value: string
+
+    do {
+      value = `snackbar-item-${++this.itemNumber}`
+    } while (occupiedValues.has(value))
+
+    return value
```

Подтверждены пропуск двух занятых ключей и замена при явном повторе ID. Открытых блокирующих замечаний нет.

Отчёты по файлам — [SnackbarEvent.ts](./code_review_SnackbarEvent.ts.md), [SnackbarData.ts](./code_review_SnackbarData.ts.md), [Snackbar.ts](./code_review_Snackbar.ts.md), [SnackbarDesign.tsx](./code_review_SnackbarDesign.tsx.md)
