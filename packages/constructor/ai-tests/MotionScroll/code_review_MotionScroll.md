# Код-ревью: MotionScroll

## 1. Оценка качества

**A — 100/100** (до исправлений: **A — 96/100**). Все замечания исправлены на месте.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Архитектура и модульность | A | Чистый оркестратор на базе `DesignLogicAbstract`; логика полностью вынесена в `MotionScrollState` и `MotionScrollObserver` с поддержкой DI через `constructors`. |
| Зависимости и вызовы | A | Ленивое создание `state` и `observer` через `constructorItems`, `observer` создаётся при `!this.props.disabled`. |
| Современные API | A | Vue 3 `ref`, типизированные `DesignLogicAbstract` и `ConstrItems`. |
| Проектирование класса | A | Минимальный и ясный контракт (`sentinelTop`, `sentinelBottom`, `tag`, `slotData`). |
| Безопасность | N/A | Не разбирает HTML и не обрабатывает внешние URL. |
| Доступность и ARIA | N/A | Атрибуты задаются в `MotionScrollDesign.tsx`. |
| SSR и изоморфность | A | Без обращений к браузерным глобалам. |
| Безопасность памяти | A | Управляется базовым `DesignLogicAbstract` и зависимостями жизненного цикла. |
| Ошибки и граничные случаи | A | Пустой или пробельный `tag` безопасно нормализуется в `'div'`. |
| Модульные тесты | A | `MotionScroll.unit.test.ts` (1/1) проверяет ленивую инициализацию и нормализацию `tag`; `MotionScroll.test.ts` (1/1) проверяет интеграцию. |
| Правила проекта | A | Двуязычный TSDoc EN/RU, отсутствие `any`, использование `isFilled`/`isString`, ESLint и `vue-tsc` без ошибок. |

## 2. Применённые исправления (`P2` и не-поведенческие `P1`)

1. **`P2` · `MotionScroll.ts:1-12, 100-108` — Нормализация пустого/пробельного `tag`**
   - **Категория:** Bugs & Edge Cases / Project Rules
   - **Причина:** `this.props.tag ?? 'div'` пропускал пустую строку `''` или `'   '`, что могло приводить к невалидному имени тега в `h(this.item.tag, ...)`.
   - **Исправление:**
     ```diff
     - get tag(): string {
     -   return this.props.tag ?? 'div'
     - }
     + get tag(): string {
     +   const tag = isString(this.props.tag) ? this.props.tag.trim() : ''
     +   return isFilled(tag) ? tag : 'div'
     + }
     ```
   - **Проверка:** `MotionScroll.unit.test.ts` (`props.tag = '   '` → `'div'`).

## 3. Детальные замечания и дефекты (`P0`–`P3`)

Нерешённых дефектов `P0`–`P3` нет.
