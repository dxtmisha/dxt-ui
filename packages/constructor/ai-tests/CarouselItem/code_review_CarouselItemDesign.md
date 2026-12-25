# Код-ревью файла: `CarouselItemDesign.tsx`

Файл: [CarouselItemDesign.tsx](../../src/constructors/CarouselItem/CarouselItemDesign.tsx)

## 1. Итоговая оценка и сводка по категориям

**Оценка: A (100/100)**, до исправлений A (`98/100`).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Наследует `DesignConstructorAbstract`, не содержит бизнес-логики |
| Зависимости и использование | A | Зависит только от `DesignConstructorAbstract`, `CarouselItem`, `props.ts` и `types.ts` |
| Современность (vs Legacy) | A | Vue 3 JSX (`defineRender`, `h`, `mergeProps`), ленивый рендер `image.render()` |
| Дизайн компонента | A | Системная метка `// :classes [!]`, корректное слияние пропсов, проброс scoped-слота |
| Безопасность | A | Нет `innerHTML` / `v-html`, динамический тег ограничен безопасными значениями из `CarouselItemData.tag` |
| Доступность и ARIA | A | Корректно распределяет `setupItem.binds` (включая `aria`, `inert`, `tabindex`) и классы скелетона |
| SSR и изоморфизм | A | Полностью совместим с SSR |
| Безопасность памяти | A | Нет эффектов, DOM-обращений и неосвобождаемых ресурсов |
| Баги и граничные случаи | A | При пустом `default`-слоте и отсутствии `image` рендерит корректный пустой корневой узел |
| Unit-тесты | A | [CarouselItemDesign.test.ts](../../src/constructors/CarouselItem/__tests__/CarouselItemDesign.test.ts) (`4/4` PASS) и [CarouselItem.ssr.test.ts](../../src/constructors/CarouselItem/__tests__/CarouselItem.ssr.test.ts) (`4/4` PASS с полной изоляцией `ServerStorage.reset()`) |
| Правила проекта | A | Двуязычный JSDoc, системные метки не нарушены, допустимый `any` в возврате слота |

## 2. Применённые автоматические исправления (`P2`)

- **Уровень `P2` (SSR-изоляция тестов) — [CarouselItem.ssr.test.ts](../../src/constructors/CarouselItem/__tests__/CarouselItem.ssr.test.ts):**
  Добавлен `afterEach(() => { ServerStorage.reset() })`, перед каждым вызовом `ServerStorage.init(() => storage)` добавлен `ServerStorage.reset()`, а также актуализированы и расширены SSR-кейсы для ссылок с `to` и `slide`/`total`, явного `ariaLabel` и `tag="a"` без назначения (`4/4` PASS).

## 3. Подробные находки и дефекты (`P0`–`P3`)

Открытых находок `P0`–`P3` нет.
