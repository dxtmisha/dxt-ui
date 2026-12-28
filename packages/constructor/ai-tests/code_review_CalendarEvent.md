# Код-ревью сущности: `CalendarEvent`

## 1. Резюме и оценка качества

- **Сущность:** `packages/constructor/src/constructors/CalendarEvent/` (+ D1-обёртка [D1CalendarEvent.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CalendarEvent/D1CalendarEvent.vue))
- **Состав:** [CalendarEvent.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarEvent/CalendarEvent.ts), [CalendarEventDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarEvent/CalendarEventDesign.tsx), [CalendarEventInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarEvent/CalendarEventInclude.ts), вспомогательные `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`.
- **Пофайловые отчёты:** [code_review_CalendarEvent.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_CalendarEvent.ts.md), [code_review_CalendarEventDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_CalendarEventDesign.md), [code_review_CalendarEventInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_CalendarEventInclude.md).
- **Оценка:** **A · 86 → 98 / 100**
- **Статус:** Fast Track (0 нерешённых `P0`/`P1`)

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Чёткое разделение `Logic` / `Design` / `Include`, переиспользование `LabelInclude`, `DescriptionInclude`, `IconInclude`, `RippleInclude`, `EnabledInclude`, `AriaStaticInclude` |
| Зависимости и использование | A | Используется в `CalendarBoardMonth`, `CalendarBoardTimeline` (`Day`/`Week`), `D1CalendarEvent`; циклических импортов нет |
| Современность | A | `as const` в `defaultsCalendarEvent`, строгие TS-контракты без `any` (кроме допустимых возвратов слотов `*Slots`) |
| Проектирование сущности | A | Контракты `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json` и `D1CalendarEvent` полностью согласованы |
| Безопасность | A | Нет XSS, неактивные `<a>` блокируют переход |
| Доступность и ARIA | A | Полная клавиатурная и ARIA-поддержка для `button`, `div`, `a`; `forcedColorsFill` для `&__dot`, `forcedColorsSelected`/`Disabled` |
| SSR и изоморфизм | A | SSR-тест проходит в чистом Node-окружении |
| Безопасность памяти | A | Нет утечек |
| Ошибки и граничные случаи | A | Покрыты `disabled`, `readonly`, `dot: false`, `card`, `allDay`, `continuedStart`/`End`, `compact`, `selected`, пустые значения |
| Unit-тесты | A | `CalendarEvent.test.ts` (4 теста) + `CalendarEvent.ssr.test.ts` (1 тест) + Storybook (7 тестов) |
| Правила проекта | A | Все замечания по `style.scss` и `props.ts` устранены |

## 2. Применённые автоматические исправления (`P2` и `P1` без смены логики)

1. **`props.ts:59` (`P2`):** `tag: 'button' as CalendarEventTag` → `tag: 'button' as const`.
2. **`style.scss` (`P2`):**
   - Удалён дубликат `max-width: 100%` (уже задаётся через `@include ui.fluid`).
   - Добавлен `text-decoration: none` для корректного отображения `tag="a"`.
   - Удалён лишний `&:focus-visible { @include ui.forcedColorsFocus; }` (нативный `:focus-visible` не требует `forcedColorsFocus`).
   - Добавлен `@include ui.forcedColorsFill` на `&__dot` для видимости точки в Windows High Contrast.
   - В `&--card` заменён `@include ui.flexStretchY` + `justify-content: flex-start` на `@include ui.flexY; align-items: flex-start; @include ui.justifyContent(flex-start);`.
   - Убрана лишняя обёртка `@at-root #{&}#{&}` вокруг `@include ui.mediaPrefersReducedMotion`.
3. **`CalendarEvent.ts` (`P1`/`P2`):** см. [code_review_CalendarEvent.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_CalendarEvent.ts.md).
4. **`CalendarEvent.test.ts`:** добавлены unit-тесты для клавиатурной активации `tag="div"` (с проверкой IME `isComposing`) и блокировки `disabled` `<a>`.

## 3. Подробные замечания (`P0`–`P3`)

Нерешённых замечаний `P0`–`P2` нет.
