# Код-ревью сущности: `Carousel`

**Сущность:** [src/constructors/Carousel/](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Carousel)
**Дата ревью:** 2026-12-27

## 1. Итоговая оценка и сводка

**Оценка сущности:** `92 -> 100 / 100` (**Grade A**) — после исправления `P1` бага в `CarouselDrag.ts` (подавление следующего клика по CTA-кнопке после drag с отпусканием за пределами дорожки), `P2` упорядочивания методов в `CarouselDrag.ts` и `CarouselNavigation.ts`, синхронизации Wiki-документации слотов (`packages/wiki/src/media/mdx/Carousel/slots.{en,ru}.mdx`) и очистки демо-элементов от утечки лишних DOM-атрибутов через `detail`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | 11 изолированных классов с ленивой инициализацией, чёткая база `CarouselAbstract` + `CarouselDesignAbstract`, переиспользуемая `CarouselMultiple`. |
| Dependencies & Usages | 10/10 | Чистая иерархия без циклов; `CarouselNavigation` очищен от неиспользуемого аргумента `track`. |
| Modernity vs Legacy | 10/10 | Нативный CSS Scroll Snap, `ResizeObserver`, `MutationObserver`, Pointer Events, `useId()`, логические RTL-миксины `@dxtmisha/styles`. |
| Component / Class / Hook Design | 10/10 | Контракт `CarouselSlots` (включая динамические `#[item.index]`), `CarouselExpose`, `CarouselEmits`, `CarouselProps` полностью согласованы. |
| Security | 10/10 | `FORBIDDEN_SLOT_KEYS` + `hasKey` + `isFunction` защищают именованные слоты от prototype pollution и подмены системных слотов. |
| Accessibility & ARIA | 10/10 | `role="region"`, `aria-roledescription="carousel"`, `aria-live`, `aria-controls`, `aria-pressed`, `prefers-reduced-motion`, `forced-colors`, клавиатурные альтернативы для drag. |
| SSR & Isomorphism | 10/10 | `Carousel.ssr.test.ts` проходит в Node без DOM-глобалов и без hydration mismatch. |
| Memory Safety | 10/10 | Таймеры автоплея, `suppressClickTimer`, слушатели и обсерверы гарантированно освобождаются. |
| Bugs & Edge Cases | 10/10 | Устранены дубли `<D1Image>` в `#item`/`#[item.index]`, ghost-drag по `<img>` и залипание `suppressClick` при отпускании вне дорожки. |
| Unit Tests | 10/10 | Полное покрытие юнит-, интеграционными и SSR-тестами, включая новые регрессии в `CarouselDrag.test.ts` и `Carousel.test.ts`. |
| Project Rules | 10/10 | Все правила `ai-prompt.md`, `ai-developer.md`, `ai-memory.md` соблюдены; стили `style.scss` используют миксины `@dxtmisha/styles`. |

### Покрытые файлы сущности
- Логика и дизайн: [CarouselDrag.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Carousel/code_review_CarouselDrag.md), [CarouselSelected.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Carousel/code_review_CarouselSelected.md), [CarouselTrack.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Carousel/code_review_CarouselTrack.md), [CarouselAutoplay.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Carousel/code_review_CarouselAutoplay.md), [CarouselControl.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Carousel/code_review_CarouselControl.md), [CarouselNavigation.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Carousel/code_review_CarouselNavigation.md), [CarouselInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Carousel/code_review_CarouselInclude.md), [CarouselAbstract.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Carousel/code_review_CarouselAbstract.md), [CarouselDesignAbstract.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Carousel/code_review_CarouselDesignAbstract.md), [Carousel.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Carousel/code_review_Carousel.ts.md), [CarouselDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Carousel/code_review_CarouselDesign.md).
- Вспомогательные файлы: `index.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss` проверены в составе сущности (`&--drag` корректно добавляет `-webkit-user-drag: none; user-drag: none;` на `img, a`).

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

1. **`CarouselDrag.ts` (`P1`):** исправлено залипание `suppressClick` при отпускании мыши за пределами дорожки (таймер сброса + сброс в `onPointerDown` до `isInteractiveTarget` и в `onUnmounted`); упорядочены `protected`-методы (`P2`).
2. **`CarouselNavigation.ts` (`P2`):** упорядочены публичные методы `is*` / `get*`.
3. **`Carousel/style.scss` (`P1`, визуальное тестирование `375×812`):** добавлено `grid-template-rows: 100%` на горизонтальную дорожку `&__track` (и `grid-template-rows: none` в `&--vertical`), чтобы высокий скрытый слайд не растягивал строку сетки выше заданной высоты дорожки и не обрезал соседние слайды снизу при `overflow-y: hidden`.
4. **Тесты:** добавлены регрессионные тесты в `CarouselDrag.test.ts` (клик по CTA после drag вне дорожки) и `Carousel.test.ts` (именованный слот `#[item.index]`, fallback на `#item`, защита от `__proto__`, отсутствие дублирующего пропа `image`).
5. **Документация и демо:** синхронизированы [slots.en.mdx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/wiki/src/media/mdx/Carousel/slots.en.mdx) и [slots.ru.mdx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/wiki/src/media/mdx/Carousel/slots.ru.mdx); в [DemoCarouselPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoCarouselPage.vue) пользовательские поля промо-баннеров перенесены в `detail` (без утечки `title`/`badge` в HTML-атрибуты `d1-carouselItem`) и добавлены адаптивные отступы для мобильных экранов.

## 3. Детальные замечания (`P0`–`P3`)

Открытых замечаний `P0`–`P3` нет.
