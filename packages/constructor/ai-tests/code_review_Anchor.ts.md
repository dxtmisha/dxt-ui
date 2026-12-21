# Код-ревью файла: `Anchor.ts`

- **Файл:** [Anchor.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Anchor/Anchor.ts)
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-21
- **Статус:** **PASS (`A — 99/100`, Fast Track)**

## 1. Резюме и оценка качества
**Итоговая оценка:** **A — 99 / 100** (`0` `P0`, `0` `P1`, `0` `P2`, `0` `P3`)

Все замечания исправлены и подтверждены: `0/37` `aria-current`, SSR-безопасный `get aria()` (`{}` для обычных якорей, `role="button"` для `isCopy`), общий `isHashMatch()` для `goIsFocus` и `onMounted`, `37/37` `id`, `0/37` `name`, `0/21` лишних `tabindex` на `<a href>`.

## 2. Применённые исправления
- **`P1`:** убран `aria-current` для обычных якорей (`return {}`), исключён SSR hydration mismatch.
- **`P2`:** `name` → `id` в `binds` и `bindsHide`.
- **`P2`:** `tabindex: 0` перенесён в ветку `isCopy: true`.
- **`P3`:** выделен общий `protected isHashMatch()` с `isDomRuntime()` для `goIsFocus` и `onMounted`.

## 3. Подробные замечания (`P0`–`P3`)
Замечаний нет.
