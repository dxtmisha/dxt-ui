# Код-ревью: `CarouselDesignAbstract.tsx`

**Файл:** [CarouselDesignAbstract.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Carousel/CarouselDesignAbstract.tsx)
**Дата ревью:** 2026-12-27

## 1. Итоговая оценка и сводка

**Оценка:** `100 / 100` (**Grade A**)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Общий базовый класс рендеринга для `CarouselDesign` и `CarouselMultipleDesign`, декомпозированный на `readonly render* = () => ...`. |
| Dependencies & Usages | 10/10 | Работает через структурный интерфейс `CarouselDesignLogic` и `ComponentIncludeAbstract`. |
| Modernity vs Legacy | 10/10 | Декларативный рендер `h()` / `mergeProps()`, нулевое дублирование разметки между `Carousel` и `CarouselMultiple`. |
| Component / Class / Hook Design | 10/10 | Строгая типобезопасность, единая точка выбора слота `namedSlot ?? itemSlot` с автоматическим исключением `image`/`imageAttrs` из пропов `CarouselItem`. |
| Security | 10/10 | `FORBIDDEN_SLOT_KEYS` (`/* #__PURE__ */ new Set([...])`) + `hasKey(this.slots, slotName)` + `isFunction(candidate)` полностью исключают prototype pollution и коллизии с системными слотами. |
| Accessibility & ARIA | 10/10 | Корректно делегирует ARIA-привязки корню, дорожке, кнопкам и пагинации. |
| SSR & Isomorphism | 10/10 | Чистый рендер без обращений к DOM API, стабильные VNode-ключи. |
| Memory Safety | 10/10 | Не создаёт утекающих ресурсов или подписок. |
| Bugs & Edge Cases | 10/10 | Исправлен дефект дублирования `<D1Image>` при передаче `image` в элементе `list` с активным `#item` или `#[item.index]` — `image` и `imageAttrs` снимаются с пропов `CarouselItem`, но полный оригинальный `slideItem` передаётся в слот. |
| Unit Tests | 10/10 | Покрыто интеграционными тестами `Carousel.test.ts` и `CarouselMultiple.test.ts`, включая именованные слоты, fallback, защиту от `__proto__`/`constructor` и отсутствие дубля `image`. |
| Project Rules | 10/10 | `/* #__PURE__ */`, полные имена, двуязычный TSDoc, порядок методов. |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

Автоматических исправлений в этом проходе не потребовалось (код изначально чист; добавлен дополнительный интеграционный тест именованных слотов и отсутствия дублирования `image` в `Carousel.test.ts`).

## 3. Детальные замечания (`P0`–`P3`)

Замечаний `P0`–`P3` нет.
