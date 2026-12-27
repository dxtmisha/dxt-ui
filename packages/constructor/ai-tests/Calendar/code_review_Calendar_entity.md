# Ревью сущности: `Calendar`

## 1. Резюме и оценка качества

- **Сущность**: `packages/constructor/src/constructors/Calendar/` (+ обёртка `packages/d1/src/components/Ui/Calendar/D1Calendar.vue`)
- **Состав**: 10 файлов логики (`CalendarDate`, `CalendarSelection`, `CalendarHover`, `CalendarGrid`, `CalendarControl`, `CalendarEmit`, `CalendarEvent`, `Calendar`, `CalendarDesign`, `CalendarInclude`) + вспомогательные (`index.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`)
- **Дата регресс-ревью**: 2026-12-27
- **Итоговая оценка**: **A (100 / 100)**
- **Статус**: Fast Track (0 `P0`, 0 `P1`, 0 `P2`, 0 открытых `P3`)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Отличная декомпозиция: каждая механика вынесена в отдельный класс с ленивым DI (`CalendarControl` инициализируется только при фокусе/клавиатуре). |
| Dependencies & Usages | A | Композиция `CalendarItem` + `CalendarWeekdays`, без циклических импортов; `CalendarInclude` пробрасывает только не-listener data-пропсы (`min`, `max`, `locale`, `range`, `disabled`, `readonly`) при `binds[key] === undefined`. |
| Modernity vs Legacy | A | O(1) `Set`/`Map`, единственный `Intl.DateTimeFormat`, IME + RTL поддержка, круговой skeleton и `paletteOutline` через `CalendarItem`. |
| Component / Class / Hook Design | A | `CalendarSlots` возвращает `any` по стандарту `ai-developer.md`; `D1Calendar.vue` корректно пробрасывает `defineExpose`. |
| Security | A | `escapeAttributeValue` в CSS-селекторе фокуса, строгая нормализация ISO-дат (`REGEXP_ISO_DATE` + валидация несуществующих дат). |
| Accessibility & ARIA | A | Полный WAI-ARIA `grid` паттерн с roving `tabindex`, `aria-multiselectable`, `aria-readonly`, `role="rowgroup"`/`"row"`/`"gridcell"`. |
| SSR & Isomorphism | A | Проверено `Calendar.ssr.test.ts`; при `isMounted && !isMounted.value` без явного `today` возвращает `undefined` (без расхождений гидратации). |
| Memory Safety | A | `FrameAbstract` управляет `rAF`; ручные слушатели отсутствуют. |
| Bugs & Edge Cases | A | Покрыты `fixedWeeks`, `showOutsideDays`, `allowOutsideSelection`, перевёрнутый диапазон, `disabledDates` (список и предикат). |
| Unit Tests | A | `vitest run src/constructors/Calendar` — 12/12 файлов (29/29 тестов) и 37/37 в связанном прогоне (57/57 тестов); Storybook `D1Calendar.stories.ts` — 8/8 `play`-тестов. |
| Project Rules | A | `style.scss` чистый, использует CSS Grid и миксины `@dxtmisha/styles`; `Array.isArray` в `CalendarDate` оправдан сужением `readonly NumberOrStringOrDate[]`. |

## 2. Применённые исправления

- **`P3` (ранее в сессии) · `Calendar.ts` / `CalendarControl.ts`**: общая логика валидации даты фокуса вынесена в статический метод `CalendarControl.resolveFocusedDate()` с сохранением ленивого создания `CalendarControl`.
- В текущем регресс-проходе все 10 файлов логики и `D1Calendar.vue` чисты; дополнительных правок кода не потребовалось.

## 3. Детальные замечания (`P0`–`P3`)

- **Вспомогательные файлы**: `properties.json` (`#weekdays`, `#body`, `#week`, `#item`, `~disabled`, `~readonly`, `~range`, `~showOutsideDays: true`), `props.ts`, `types.ts`, `basicTypes.ts`, `index.ts`, `style.scss`, `D1Calendar.vue` полностью согласованы.
- **Нерешённых замечаний `P0`–`P3` нет** (подтверждено: `eslint` 0 ошибок/предупреждений, `vue-tsc --noEmit` 0 ошибок, Vitest 12/12 и 37/37, Storybook `D1Calendar` 8/8, `packages/constructor` сборка exit 0).
