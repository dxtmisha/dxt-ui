# Код-ревью: `CarouselAbstract.ts`

Файл: [CarouselAbstract.ts](../../src/constructors/Carousel/CarouselAbstract.ts)

## 1. Итог и оценка качества

**Оценка: A (100/100)** (без правок).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Базовый DI-оркестратор, переиспользуемый `Carousel` и `CarouselMultiple` через `getSharedItems` |
| Зависимости и использование | A | Все 12 ключей `constructorItems` отсортированы по алфавиту, без суффикса `Constructor`, чистые фабрики `() => this.i(...)` / `callInstance` |
| Современность (vs Legacy) | A | Vue 3 `useId()` с фолбэком `getElementId()` для SSR-детерминизма |
| Дизайн класса | A | `aria`, `binds`, `classes`, `expose`, `slotData`, `styles`, `tag`, `trackBinds`; `styles` нужен для полиморфного переопределения в `CarouselMultiple` |
| Безопасность | A | Нет инъекций |
| Доступность и ARIA | A | `role="region"`, `aria-roledescription="carousel"`, `aria-label` (из `ariaLabel` или `TextInclude`), `aria-live="off"` при autoplay и `"polite"` на паузе |
| SSR и изоморфизм | A | `useId()` детерминирован; `autoplay`/`drag`/`wheel` ленивые и не запускаются на сервере |
| Безопасность памяти | A | Жизненный цикл подчинённых классов полностью оркестрируется `DesignLogicAbstract` |
| Баги и граничные случаи | A | При выключенном `autoplay` слушатели hover/focus не вешаются и экземпляр не создаётся |
| Unit-тесты | A | Покрыт [Carousel.unit.test.ts](../../src/constructors/Carousel/__tests__/Carousel.unit.test.ts), [Carousel.test.ts](../../src/constructors/Carousel/__tests__/Carousel.test.ts) и [Carousel.ssr.test.ts](../../src/constructors/Carousel/__tests__/Carousel.ssr.test.ts) |
| Правила проекта | A | Двуязычный JSDoc/TSDoc, без `any`, без сокращений, `TextInclude` вместо прямых переводов |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

Автоматические исправления не потребовались (код изначально чистый).

## 3. Подробные находки и дефекты (`P0`–`P3`)

Открытых дефектов `P0`–`P3` нет.
