# Код-ревью: MotionScrollObserver

## 1. Оценка качества

**A — 100/100** (до исправлений в рамках цикла: **C — 76/100**). Все найденные `P1`/`P2` замечания исправлены на месте и подтверждены тестами.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Архитектура и модульность | A | Инкапсулирует `IntersectionObserver`, резервный пассивный `scroll`-слушатель, компенсацию `scrollTop` и программную прокрутку; наследует `FrameAbstract`. |
| Зависимости и вызовы | A | Использует `EventItem`, `isDomRuntime`, `isFunction` из `@dxtmisha/functional` и `FrameAbstract`. |
| Современные API | A | `IntersectionObserver` с `{ passive: true }` fallback, `requestAnimationFrame` через `FrameAbstract`, `getBoundingClientRect()`. |
| Проектирование класса | A | Корректная декомпозиция и порядок protected-методов (`add...` → `update...` → алфавитный порядок). |
| Безопасность | N/A | Не рендерит пользовательский HTML и не выполняет динамический код. |
| Доступность и ARIA | N/A | Работает только со скрытыми сенсорами и позицией прокрутки. |
| SSR и изоморфность | A | Все обращения к `window` и DOM защищены `isDomRuntime()`. |
| Безопасность памяти | A | `onUnmounted()` останавливает `rAF`, сбрасывает `isCompensating`, отключает `IntersectionObserver` и останавливает `EventItem`. |
| Ошибки и граничные случаи | A | Подавление ложного первичного снимка `IntersectionObserver`, запуск `EventItem` (`isStart = true`), поддержка вложенных `offsetParent`. |
| Модульные тесты | A | `MotionScrollObserver.test.ts` (6/6) и `MotionScroll.test.ts` (1/1). |
| Правила проекта | A | Двуязычный TSDoc EN/RU, отсутствие `any`, использование `isFunction`, ESLint и `vue-tsc` без ошибок. |

## 2. Применённые исправления (`P2` и не-поведенческие `P1`)

1. **`P1` · `MotionScrollObserver.ts:155-205` — Ложное первичное срабатывание `IntersectionObserver` при монтировании и сброс `isCompensating`**
   - **Категория:** Bugs & Edge Cases / Memory Safety
   - **Причина:** При монтировании контейнера на `scrollTop = 0` первичный callback `IntersectionObserver` сразу сдвигал страницу (`0 → -1`), а `onUnmounted()` не сбрасывал `isCompensating`.
   - **Исправление:** Добавлены `isTopInitialized`, `isBottomInitialized`, `initialScrollTop`, отложенный `triggerShift()` после обхода всех записей batch, сброс флагов в `disconnectObserver()` и `this.isCompensating = false` в `onUnmounted()`.
   - **Проверка:** `MotionScrollObserver.test.ts` (5/5), `MotionScroll.test.ts` (1/1), Chromium/Firefox/Safari (`initialBasicPage=0`, `0→1→0`).

2. **`P1` · `MotionScrollObserver.ts:155-185` — Резервный слушатель `scroll` не стартовал (`isStart = true`)**
   - **Категория:** Bugs & Edge Cases
   - **Причина:** `this.registerEventItem('scroll', ...)` вызывался без `isStart = true`, из-за чего в окружениях без `IntersectionObserver` слушатель не регистрировался.
   - **Исправление:** Передан третий аргумент `true` в `registerEventItem`.
   - **Проверка:** `MotionScrollObserver.test.ts` (тест fallback без `IntersectionObserver`).

3. **`P1` · `MotionScrollObserver.ts:95-106` — `scrollToPage()` для вложенных позиционированных элементов**
   - **Категория:** Bugs & Edge Cases
   - **Причина:** `target.offsetTop` измеряется относительно ближайшего позиционированного `offsetParent`; если он не равен контейнеру `MotionScroll`, прокрутка смещалась на неверную величину.
   - **Исправление:**
     ```diff
       if (target) {
     -   container.scrollTop = target.offsetTop
     +   if (target.offsetParent && target.offsetParent !== container) {
     +     container.scrollTop = target.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop
     +   } else {
     +     container.scrollTop = target.offsetTop
     +   }
       }
     ```
   - **Проверка:** `MotionScrollObserver.test.ts` (`nestedMarker` с отдельным `offsetParent` → `scrollTop = 400`).

4. **`P2` · `MotionScrollObserver.ts:2, 165` — Использование `isFunction` и порядок protected-методов**
   - **Категория:** Project Rules
   - **Причина:** Предпочтение примитивов `@dxtmisha/functional` вместо `typeof ... === 'function'` и строгое соблюдение порядка методов (`addEventScroll` → `updateObserver` → `disconnectObserver`, `onIntersection`, `onScrollFallback`, `triggerShift`).
   - **Исправление:** Импортирован `isFunction`, заменена проверка `IntersectionObserver`, методы отсортированы.
   - **Проверка:** ESLint и `vue-tsc --noEmit` прошли без ошибок.

## 3. Детальные замечания и дефекты (`P0`–`P3`)

Нерешённых дефектов `P0`–`P3` нет.

**Дополнение (двунаправленная компенсация скролла через якорь):** добавлен `getVisibleAnchor()`, который запоминает видимый `[data-motion-scroll-page]` элемент до сдвига и компенсирует `scrollTop` по его реальному `getBoundingClientRect().top` в **обоих** направлениях (`next` при обрезке сверху и `previous` при вставке сверху и обрезке снизу), с fallback на `scrollHeight`-дельту при отсутствии якоря. Подтверждено `MotionScrollObserver.test.ts` (6/6) и живым скроллом в Chromium (`#1–#10` → `#16–#30` → `#6–#20`).
