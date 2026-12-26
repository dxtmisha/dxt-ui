# Код-ревью: `CarouselDesignAbstract.tsx`

Файл: [CarouselDesignAbstract.tsx](../../src/constructors/Carousel/CarouselDesignAbstract.tsx)

## 1. Итог и оценка качества

**Оценка: A (100/100)** (без правок).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Разделение логики рендера на публичные `readonly render*` методы (`renderAutoplay`, `renderControls`, `renderNext`, `renderPagination`, `renderPrevious`, `renderTrack`, `renderTrackItems`, `renderViewport`) |
| Зависимости и использование | A | Интерфейс `CarouselDesignLogic` устраняет жёсткую связанность между `Carousel` и `CarouselMultiple` |
| Современность (vs Legacy) | A | `mergeProps` вместо `toBind`, строгие дженерики `DesignConstructorAbstract` |
| Дизайн компонента | A | Полная поддержка слотов `default`, `item`, `previous`, `next`, `autoplay`, `pagination` и всех режимов `arrowsPosition`/`paginationPosition` |
| Безопасность | A | Нет `innerHTML` или сырых HTML-вставок |
| Доступность и ARIA | A | Корректно привязывает `trackBinds` и `ref: this.item.trackElement`, а также корневой `ref: this.element` |
| SSR и изоморфизм | A | Чистая функция рендера `h(...)` без обращений к DOM |
| Безопасность памяти | A | Нет локальных слушателей/таймеров |
| Баги и граничные случаи | A | При отсутствии видимых кнопок `renderControls()` возвращает `[]` без пустой обёртки |
| Unit-тесты | A | Покрыт [CarouselDesign.test.ts](../../src/constructors/Carousel/__tests__/CarouselDesign.test.ts) и [Carousel.test.ts](../../src/constructors/Carousel/__tests__/Carousel.test.ts) |
| Правила проекта | A | Двуязычный JSDoc/TSDoc, без `any`, без сокращений |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

Автоматические исправления не потребовались (код изначально чистый).

## 3. Подробные находки и дефекты (`P0`–`P3`)

Открытых дефектов `P0`–`P3` нет.
