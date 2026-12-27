# Код-ревью сущности: `CarouselMultiple`

**Сущность:** [src/constructors/CarouselMultiple/](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CarouselMultiple)
**Дата ревью:** 2026-12-27

## 1. Итоговая оценка и сводка

**Оценка сущности:** `100 / 100` (**Grade A**) — повторно проверена после обновлений унаследованных базовых классов `CarouselDesignAbstract` (именованные слоты `#[item.index]` и отсутствие дублирования `<D1Image>`), `CarouselDrag` (защита от ghost-drag по `<img>` и исправление `suppressClick` при отпускании вне дорожки) и `CarouselNavigation`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Наследует `CarouselAbstract` и `CarouselDesignAbstract`, добавляя только многослайдовый слой `CarouselMultipleLayout` без дублирования кода. |
| Dependencies & Usages | 10/10 | Автоматически получает все исправления из `CarouselAbstract`, `CarouselDesignAbstract`, `CarouselDrag`, `CarouselNavigation`, `CarouselItemInclude` и `CarouselPagination`. |
| Modernity vs Legacy | 10/10 | Нативный CSS Grid + CSS Scroll Snap + `calc()` для условного `peek` и `itemWidth`/`itemAuto`. |
| Component / Class / Hook Design | 10/10 | Чистое разделение режимов шага (`number` с авто-ограничением по `visible`, `'page'`, `'overlap'`), реактивный clamping и пагинация по реальным остановкам. |
| Security | 10/10 | Именованные слоты защищены `FORBIDDEN_SLOT_KEYS` + `hasKey` в `CarouselDesignAbstract`; в демо-странице метаданные `variableSlides`/`securitySlides` перенесены в `detail` для чистых DOM-атрибутов. |
| Accessibility & ARIA | 10/10 | Полная семантика `CarouselAbstract` + `CarouselPagination` (`aria-setsize`/`aria-posinset` в динамическом окне, ориентационная фильтрация стрелок). |
| SSR & Isomorphism | 10/10 | `CarouselMultiple.ssr.test.ts` проходит в Node без DOM-глобалов. |
| Memory Safety | 10/10 | Полная очистка всех ресурсов через унаследованный жизненный цикл. |
| Bugs & Edge Cases | 10/10 | Условный `--peek` срабатывает строго при `total > visible`; `#item` и `#[item.index]` не дублируют `<D1Image>`; drag над картинками не вызывает ghost-drag. |
| Unit Tests | 10/10 | `CarouselMultipleLayout.test.ts`, `CarouselMultipleInclude.test.ts`, `CarouselMultiple.test.ts`, `CarouselMultiple.ssr.test.ts` — 100% PASS. |
| Project Rules | 10/10 | Полное соответствие `ai-prompt.md`, `ai-developer.md`, `ai-memory.md`; Wiki-документация `slots.{en,ru}.mdx` синхронизирована. |

### Покрытые файлы сущности
- [CarouselMultipleLayout.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CarouselMultiple/code_review_CarouselMultipleLayout.md)
- [CarouselMultipleInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CarouselMultiple/code_review_CarouselMultipleInclude.md)
- [CarouselMultiple.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CarouselMultiple/code_review_CarouselMultiple.md)
- [CarouselMultipleDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CarouselMultiple/code_review_CarouselMultipleDesign.md)
- Вспомогательные файлы (`index.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`) и унаследованная база [code_review_Carousel_entity.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Carousel/code_review_Carousel_entity.md).

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

В самом `CarouselMultiple/` исправлений не потребовалось (код чист); унаследованный `CarouselDrag.ts` получил фикс `P1` с `suppressClick`, а в [DemoCarouselMultiplePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoCarouselMultiplePage.vue) поля `width`/`background`/`title` перенесены в `detail` во избежание утечки в HTML-атрибуты `CarouselItem`.

## 3. Детальные замечания (`P0`–`P3`)

Открытых замечаний `P0`–`P3` нет.
