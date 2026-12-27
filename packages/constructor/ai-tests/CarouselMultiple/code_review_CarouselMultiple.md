# Код-ревью: `CarouselMultiple.ts`

**Файл:** [CarouselMultiple.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CarouselMultiple/CarouselMultiple.ts)
**Дата ревью:** 2026-12-27

## 1. Итоговая оценка и сводка

**Оценка:** `88 -> 100 / 100` (**Grade A**) — после исправления порядка вызовов в `onLayoutChange()` (`layout.update()` теперь вызывается до `selected.clamp()`, чтобы ограничение индекса всегда опиралось на актуальные DOM-метрики).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Тонкий оркестратор-наследник `CarouselAbstract`, подключает `CarouselMultipleLayout` без дублирования логики. |
| Dependencies & Usages | 10/10 | Переиспользует `getSharedItems(this.emits)` из `CarouselAbstract`. |
| Modernity vs Legacy | 10/10 | Ленивый DI `DesignLogicAbstract`, чистый `override`. |
| Component / Class / Hook Design | 10/10 | Флаг `isUpdatingLayout` с `try/finally` исключает рекурсивные циклы при обновлении макета. |
| Security | 10/10 | Нет угроз. |
| Accessibility & ARIA | 10/10 | Наследует полную WAI-ARIA модель `CarouselAbstract` и согласует число остановок пагинации. |
| SSR & Isomorphism | 10/10 | `CarouselMultiple.ssr.test.ts` проходит в Node без DOM. |
| Memory Safety | 10/10 | Полный жизненный цикл управляется `DesignLogicAbstract`. |
| Bugs & Edge Cases | 10/10 | Исправлен `P1` порядок обновления в `onLayoutChange()`: сначала `layout.update()`, затем `selected.clamp()`, затем `track.updateMetrics()`. |
| Unit Tests | 10/10 | `CarouselMultiple.unit.test.ts`, `CarouselMultiple.test.ts`, `CarouselMultiple.ssr.test.ts` — 100% PASS. |
| Project Rules | 10/10 | Полное соответствие `ai-prompt.md`, `ai-developer.md`, `ai-memory.md`. |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

1. **`CarouselMultiple.ts:201-212` (`P1`, Bugs & Edge Cases — без изменения контракта API):**
   - **Проблема:** в `onLayoutChange()` `selected.clamp()` вызывался до пересчёта DOM-метрик `layout.update()`, поэтому при изменении `itemWidth`, `itemAuto` или `vertical` индекс мог ограничиваться по устаревшему `measuredVisible` / `viewportSize`.
   - **Исправление:** добавлен вызов `this.i('layout').update()` перед `this.callInstance('selected', item => item.clamp())` под защитой `isUpdatingLayout`.

## 3. Детальные замечания (`P0`–`P3`)

Замечаний `P0`–`P3` нет.
