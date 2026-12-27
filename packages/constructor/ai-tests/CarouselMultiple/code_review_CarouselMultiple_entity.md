# Код-ревью сущности: `CarouselMultiple`

**Сущность:** [src/constructors/CarouselMultiple/](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CarouselMultiple)
**Дата ревью:** 2026-12-27

## 1. Итоговая оценка и сводка

**Оценка сущности:** `90 -> 100 / 100` (**Grade A**) — после исправления `P1` порядка обновления в `CarouselMultiple.onLayoutChange()` (`layout.update()` до `selected.clamp()`), добавления `props.vertical` в watcher `CarouselMultipleLayout.onMounted()`, дедупликации `peek`-форматирования и упорядочивания `ref`-свойств.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Наследует `CarouselAbstract` и `CarouselDesignAbstract`, добавляя только многослайдовый слой `CarouselMultipleLayout` без дублирования кода. |
| Dependencies & Usages | 10/10 | Все исправления базы (`CarouselDesignAbstract`, `CarouselDrag`, `CarouselNavigation`, `Carousel/style.scss`, `CarouselItemInclude`, `CarouselPagination`) наследуются автоматически. |
| Modernity vs Legacy | 10/10 | Нативный CSS Grid + CSS Scroll Snap + `calc()` для условного `peek`, `itemWidth` и `itemAuto`. |
| Component / Class / Hook Design | 10/10 | Режимы шага (`number` с авто-ограничением по `visible`, `'page'`, `'overlap'`), реактивный clamping по свежим DOM-метрикам и пагинация по реальным остановкам. |
| Security | 10/10 | Именованные слоты защищены `FORBIDDEN_SLOT_KEYS` + `hasKey`; метаданные демо и Wiki-историй передаются через `detail` без утечки в DOM-атрибуты. |
| Accessibility & ARIA | 10/10 | Полная семантика `CarouselAbstract` + `CarouselPagination` (`aria-setsize`/`aria-posinset` в динамическом окне, ориентационная фильтрация стрелок, `aria-valuetext` на `progressbar`). |
| SSR & Isomorphism | 10/10 | `CarouselMultiple.ssr.test.ts` проходит в Node без DOM-глобалов. |
| Memory Safety | 10/10 | Полная очистка всех ресурсов через унаследованный жизненный цикл `DesignLogicAbstract`. |
| Bugs & Edge Cases | 10/10 | Условный `--peek` при `total > visible`; переключение `vertical`/`itemWidth`/`itemAuto` корректно пересчитывает метрики до clamping; `#item` и `#[item.index]` не дублируют `<D1Image>`; drag над картинками не вызывает ghost-drag. |
| Unit Tests | 10/10 | `CarouselMultipleLayout.test.ts` (8/8), `CarouselMultipleInclude.test.ts`, `CarouselMultiple.unit.test.ts`, `CarouselMultiple.test.ts`, `CarouselMultipleDesign.test.ts`, `CarouselMultiple.ssr.test.ts` — 100% PASS. |
| Project Rules | 10/10 | Полное соответствие `ai-prompt.md`, `ai-developer.md`, `ai-memory.md`; Wiki (`wikiDescriptionsCarouselMultiple.ts`, `slots.{en,ru}.mdx`) и D1 (`D1CarouselMultiple`) синхронизированы. |

### Покрытые файлы сущности
- [CarouselMultipleLayout.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CarouselMultiple/code_review_CarouselMultipleLayout.md)
- [CarouselMultipleInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CarouselMultiple/code_review_CarouselMultipleInclude.md)
- [CarouselMultiple.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CarouselMultiple/code_review_CarouselMultiple.md)
- [CarouselMultipleDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CarouselMultiple/code_review_CarouselMultipleDesign.md)
- Вспомогательные файлы (`index.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`) и унаследованная база [code_review_Carousel_entity.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Carousel/code_review_Carousel_entity.md).

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

1. **`CarouselMultiple.ts` (`P1`):** вызов `this.i('layout').update()` перенесён перед `this.callInstance('selected', item => item.clamp())` в `onLayoutChange()`.
2. **`CarouselMultipleLayout.ts` (`P1` + `P2`):** добавлены `this.props.vertical` и `{ flush: 'post' }` в watcher `onMounted()` (замеры DOM выполняются после патча классов и CSS-переменных), дедуплицировано форматирование `peek` через `typeof this.props.peek !== 'boolean'` без type-cast, реактивные `ref`-поля размещены сразу после `constructor`.
3. **Wiki, D1 и Demo:** `wikiDescriptionsCarouselMultiple.ts` дополнен демонстрацией `#[item.index]` и `#autoplay` в `CarouselMultipleSlots`, переведён на `detail` в `CarouselMultipleItemSizing`, добавлен Tier-2 тест `CarouselMultipleTestNamedSlotsAndDrag`, синхронизированы `D1CarouselMultiple.*`; в `DemoCarouselMultiplePage.vue` для `cm-item-auto` включён `arrows-position="outside"` и увеличен боковой отступ карточек с внутренними стрелками (`52px` → `64px`).

## 3. Детальные замечания (`P0`–`P3`)

Открытых замечаний `P0`–`P3` нет.
