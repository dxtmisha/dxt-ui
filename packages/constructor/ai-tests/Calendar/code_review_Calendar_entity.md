# Ревью сущности: `Calendar`

## 1. Резюме и оценка качества

- **Сущность**: `packages/constructor/src/constructors/Calendar/`
- **Состав**: 10 файлов логики (`CalendarDate`, `CalendarSelection`, `CalendarHover`, `CalendarGrid`, `CalendarControl`, `CalendarEmit`, `CalendarEvent`, `Calendar`, `CalendarDesign`, `CalendarInclude`) + вспомогательные (`index.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`)
- **Итоговая оценка**: **A (99 → 100 / 100)**
- **Статус**: Fast Track (0 `P0`, 0 `P1`, 0 `P2`, 0 открытых `P3`)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Отличная декомпозиция: каждая механика вынесена в отдельный класс с ленивым DI. |
| Dependencies & Usages | A | Композиция `CalendarItem` + `CalendarWeekdays`, без циклических импортов. |
| Modernity vs Legacy | A | O(1) `Set`/`Map`, единственный `Intl.DateTimeFormat`, IME + RTL поддержка. |
| Component / Class / Hook Design | A | `CalendarSlots` возвращает `any` по стандарту `ai-developer.md`. |
| Security | A | `escapeAttributeValue` в CSS-селекторе фокуса, строгая нормализация ISO-дат. |
| Accessibility & ARIA | A | Полный WAI-ARIA `grid` паттерн с roving `tabindex`, `aria-multiselectable`, `aria-readonly`. |
| SSR & Isomorphism | A | Проверено `Calendar.ssr.test.ts` (3/3 теста). |
| Memory Safety | A | `FrameAbstract` управляет `rAF`. |
| Bugs & Edge Cases | A | Покрыты `fixedWeeks`, `showOutsideDays`, `allowOutsideSelection`, перевёрнутый диапазон, `disabledDates` (список и предикат). |
| Unit Tests | A | Все 12 тестовых файлов `Calendar` проходят (включая 37/37 в связанном запуске). |
| Project Rules | A | `style.scss` чистый, использует CSS Grid и миксины `@dxtmisha/styles`. |

## 2. Применённые исправления

- **`P3` · `Calendar.ts` / `CalendarControl.ts`**: общая логика валидации даты фокуса вынесена в статический метод `CalendarControl.resolveFocusedDate()` с сохранением ленивого создания `CalendarControl`.

## 3. Детальные замечания (`P0`–`P3`)

- **Вспомогательные файлы**: `properties.json` (`#weekdays`, `#body`, `#week`, `#item`, `~disabled`, `~readonly`, `~range`, `~showOutsideDays: true`), `props.ts`, `types.ts`, `basicTypes.ts`, `index.ts`, `style.scss` полностью согласованы.
- **Нерешённых замечаний `P0`–`P3` нет** (подтверждено: Vitest 57/57, 82/82; ESLint 0 ошибок; сборки `constructor`/`d1` exit 0; Storybook `D1Calendar` 8/8).
