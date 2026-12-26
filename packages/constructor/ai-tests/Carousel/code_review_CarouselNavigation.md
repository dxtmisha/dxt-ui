# Код-ревью: `CarouselNavigation.ts`

Файл: [CarouselNavigation.ts](../../src/constructors/Carousel/CarouselNavigation.ts)

## 1. Итог и оценка качества

**Оценка: 97 (A) → 100 (A)** после добавления `aria-controls` на кнопку автовоспроизведения по шаблону WAI-ARIA APG Carousel.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Чётко инкапсулирует видимость, отключение и привязки кнопок навигации |
| Зависимости и использование | A | Переиспользует `AriaStaticInclude`, `TextInclude`, `mergeProps` |
| Современность (vs Legacy) | A | `mergeProps` безопасно объединяет `buttonPreviousAttrs` / `buttonNextAttrs` / `buttonAutoplayAttrs` |
| Дизайн класса | A | Симметричные `isShowPrevious`/`isShowNext`, `isDisabledPrevious`/`isDisabledNext`, `getPreviousBinds`/`getNextBinds`/`getAutoplayBinds` |
| Безопасность | A | Нет инъекций |
| Доступность и ARIA | A | `aria-label`, `title`, `aria-controls={trackId}` на всех трёх кнопках, `aria-pressed` на кнопке autoplay |
| SSR и изоморфизм | A | Полностью SSR-безопасен |
| Безопасность памяти | A | Не хранит слушателей или таймеров |
| Баги и граничные случаи | A | Корректно учитывает `loop`, `hideArrowsIfFit`, `hideDisabledArrows`, `showArrows`, `showAutoplayControl` |
| Unit-тесты | A | Добавляется отдельный файл [CarouselNavigation.test.ts](../../src/constructors/Carousel/__tests__/CarouselNavigation.test.ts) |
| Правила проекта | A | Двуязычный JSDoc/TSDoc, без `any`, без сокращений |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

1. **`CarouselNavigation.ts:207-211` — `P2` (WAI-ARIA APG Carousel):** добавлен `...AriaStaticInclude.controls(this.trackId)` в `getAutoplayBinds()` по аналогии с кнопками «Назад» и «Вперёд».

```diff
--- a/packages/constructor/src/constructors/Carousel/CarouselNavigation.ts
+++ b/packages/constructor/src/constructors/Carousel/CarouselNavigation.ts
         ...AriaStaticInclude.label(label),
         ...AriaStaticInclude.pressed(playing),
+        ...AriaStaticInclude.controls(this.trackId),
         onClick: () => {
```

## 3. Подробные находки и дефекты (`P0`–`P3`)

- **`P3` (наблюдение, не блокирует):** параметр `track` в конструкторе `CarouselNavigation` сейчас не используется внутри методов класса. Сигнатура сохранена намеренно для совместимости с переопределением через `CarouselConstructors` (DI).
