# 1. Placeholder — A, 95/100

Финальное ревью от 25.12.2026 (после исправления `TC-INT-002`, пересборки `@dxtmisha/constructor` и `@dxtmisha/d1` и кроссбраузерной верификации). Проверены [Placeholder.ts](../src/constructors/Placeholder/Placeholder.ts), [PlaceholderDesign.tsx](../src/constructors/Placeholder/PlaceholderDesign.tsx), [ActionsInclude.ts](../src/constructors/Actions/ActionsInclude.ts), [Actions/style.scss](../src/constructors/Actions/style.scss), пропсы, типы, `D1Placeholder`, демо [DemoPlaceholderPage.vue](../../demo/src/pages/components/DemoPlaceholderPage.vue) и тесты Vitest (`38/38` файлов, `192/192` тестов по зависимостям; `Placeholder`: `4/4` файла, `12/12` тестов; `ActionsInclude.test.ts`: `14/14`).

| Область | Результат |
| --- | --- |
| Архитектура и модульность | A. Ленивое создание четырёх зависимостей (`actions`, `description`, `image`, `label`), DI, статический предикат `ActionsInclude.isSecondary` |
| Зависимости и использование | A. При наличии `actionsSecondary` передаётся `align: 'right'` (с возможностью явного переопределения через `actionsAttrs.align`), без вторичных действий сохраняется `'center'` |
| Современность | A. Реактивные геттер-фабрики, `Vue` `VNode`, статические фабрики `AriaStaticInclude` |
| Дизайн компонента | A. Вторичные и основные кнопки корректно отображаются, кликаются и не усекаются в сжимающемся flex-контейнере |
| Безопасность | A. HTML в описании отображается как текст, 0 внедрённых элементов |
| Доступность и ARIA | B. Вторичная кнопка доступна с клавиатуры (`≥ 24×24 px`), связки `aria-labelledby`/`aria-describedby` ведут на реальные ID; открыто неблокирующее замечание `P2` по `role` на корневом `<div>` (`axe-core`: `aria-prohibited-attr`) |
| SSR | A. Три теста Node в `Placeholder.ssr.test.ts` (с контентом, пустой и с `actionsSecondary`), `ServerStorage.reset()` |
| Память | A. Собственных таймеров, слушателей и подписок нет |
| Граничные случаи | A. Нули, Unicode/XSS, только `actionsSecondary`, `actionsSecondary: []` поверх `actionsAttrs.listSecondary` и переключение `actionsHide` работают корректно |
| Тесты | A. `Placeholder` (`12/12`) + `ActionsInclude` (`14/14`) + зависимые конструкторы (`192/192`), `ESLint`, `tsc` и `vue-tsc` (`0` ошибок) |
| Правила проекта | A. Порядок зависимостей, типы слотов, классы и токены согласованы |

# 2. Исправления

1. **`P1` (`TC-INT-002`) — [ActionsInclude.ts](../src/constructors/Actions/ActionsInclude.ts#L36-L64) и [Placeholder.ts](../src/constructors/Placeholder/Placeholder.ts#L47-L60):**
   - Добавлен метод `ActionsInclude.isSecondary(props)` (учитывает `actionsSecondary !== undefined ? actionsSecondary : actionsAttrs?.listSecondary`) и переиспользован в `ActionsInclude.is(props)`.
   - В `Placeholder.constructorItems.actions.parameters` фабрика `extra` переведена на `() => ({ align: ActionsInclude.isSecondary(this.props) ? 'right' : 'center' })`.
   - Результат: при наличии `actionsSecondary` или `actionsAttrs.listSecondary` (включая сценарий без `actionsList`) `D1Actions` получает `d1-actions--align--right`, кнопка `Help Center` видна (`110.67×48 px`), кликается и участвует в `Tab`-навигации; при отсутствии вторичных действий сохраняется `align: 'center'`; явный `actionsAttrs.align` по-прежнему имеет приоритет.
2. **`P1` (визуальная регрессия обрезки кнопок) — [Actions/style.scss](../src/constructors/Actions/style.scss#L12-L15):**
   - В `&__spacer` после `@include ui.flexDynamic` задан `flex-basis: 0`.
   - Причина и результат: `flex-basis: 1px` в `ui.flexDynamic` внутри сжимающегося flex-контейнера `Placeholder` (`@include ui.flexY`) забирал 1 px у кнопок `.d1-actions__item`, вызывая усечение `"Help Cent..."` и `"Sign ..."`. После `flex-basis: 0` обе подписи отображаются полностью без обрезки во всех 3 движках (и без регрессий на `/component-actions`).
3. **Тесты:** расширены [Placeholder.unit.test.ts](../src/constructors/Placeholder/__tests__/Placeholder.unit.test.ts), [PlaceholderDesign.test.ts](../src/constructors/Placeholder/__tests__/PlaceholderDesign.test.ts), [Placeholder.test.ts](../src/constructors/Placeholder/__tests__/Placeholder.test.ts), [Placeholder.ssr.test.ts](../src/constructors/Placeholder/__tests__/Placeholder.ssr.test.ts) и [ActionsInclude.test.ts](../src/constructors/Actions/__tests__/ActionsInclude.test.ts). Проверены в [браузерном отчёте](./Placeholder/test-report.md) (`7 ✅ / 3 ⚠️ / 0 ❌`).

# 3. Неблокирующие замечания (`P2`–`P3`)

## P2 (`-3`) — `aria-labelledby` и `aria-describedby` на корневом `<div>` без ARIA `role` (`axe-core`: `aria-prohibited-attr`)

[Placeholder.ts](../src/constructors/Placeholder/Placeholder.ts#L96-L111) в `get aria()` назначает `aria-labelledby` и `aria-describedby` на корневой `<div>`, не задавая `role`. В `axe-core` это вызывает предупреждение `aria-prohibited-attr` (`incomplete`, impact `serious`) на 11 заполненных карточках в обоих темах. Оставлено без правки контракта до отдельного решения о дефолтной `role` / пропе `role`.

## P3 (`-2`) — дублирование класса `.d1-placeholder__image` (см. [code_review_PlaceholderDesign.md](./code_review_PlaceholderDesign.md))

В `PlaceholderDesign.tsx` (`renderBodyImage`) внешняя обёртка `<div>` и внутренний узел `D1Image` от `ImageInclude` разделяют один и тот же класс `d1-placeholder__image`. Оставлено без изменения DOM-структуры.
