# Код-ревью: `WindowPosition.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowPosition.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`B — 88/100`)**

---

## 1. Резюме и оценка качества

**Оценка:** **B — 88 / 100**

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Разделение расчётов `setX`, `setY`, `calculationInner`, `calculationOver`, `updateScroll` |
| Dependencies & Usages | A | Чистые ленивые геттеры |
| Modernity vs Legacy | A | Чистый TypeScript |
| Component / Class / Hook Design | B | Смешивает локальный расчёт координат с мутацией глобального `document.body.dataset.scroll` |
| Security | A | Безопасно |
| Accessibility & ARIA | N/A | Позиционирование |
| SSR & Isomorphism | A | Проверки `isDomRuntime()` на месте |
| Memory Safety | A | Нет подписок/таймеров |
| Bugs & Edge Cases | B | `body.offsetHeight` вместо `documentElement.scrollHeight`, возможные отрицательные координаты при переполнении |
| Unit Tests | B | `WindowPosition.test.ts` — `5/5` passed (покрытие `calculationInner`/`calculationOver`/`updateScroll` неполное) |
| Project Rules | A | `eslint` и `vue-tsc` без ошибок |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

Автоматические исправления не потребовались (правка `updateBody()` и границ `calculationInner`/`calculationOver` влияет на геометрию и требует согласования).

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [P2] `WindowPosition.ts:160-169` — `updateBody()` использует `body.offsetHeight` и не обновляется при ресайзе открытого окна
- Если `body` ограничен `height: 100%` или переполнен через `scrollHeight`, `body.offsetHeight > window.innerHeight` вернёт `false`, и блокировка скролла в `style.scss:245` не сработает (точнее: `document.documentElement.scrollHeight > window.innerHeight`). Кроме того, `data-scroll` устанавливается один раз в `watchPosition()` и не сбрасывается при закрытии / изменении высоты страницы.

### [P2] `WindowPosition.ts:317-326, 348-350` — возможные отрицательные координаты `x`/`y`
- В `calculationInner`: `(innerLength / 2) - (maxSize / 2)` может вернуть отрицательное значение, если `maxSize > innerLength` (без `Math.max(padding, ...)`).
- В `calculationOver`: при `bottom < padding` возвращается `bottom`, который может быть `< 0`, если триггер прокручен выше верхней границы вьюпорта.

## Повторный регресс 2026-12-23

Исправлено: высота берётся из `document.documentElement.scrollHeight`; прижимаются к краю только окна больше экрана.

- **[Resolved P2]** Меню снова уезжает за экран вместе с кнопкой (проверено в Chrome).
- **[P2]** `style.scss`: блокировка прокрутки требует, чтобы телепорт был прямым потомком `body`. В приложении с контейнером `#teleports` `overflow` остаётся `visible` (было до правок; в Chrome подтверждено: после переноса в `body` становится `hidden`).
