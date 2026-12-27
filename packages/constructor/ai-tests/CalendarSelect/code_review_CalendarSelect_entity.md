# Ревью сущности: `CalendarSelect`

## 1. Резюме и оценка качества

- **Сущность**: `packages/constructor/src/constructors/CalendarSelect/` (+ обёртка `packages/d1/src/components/Ui/CalendarSelect/D1CalendarSelect.vue`)
- **Состав**: 5 файлов логики (`CalendarSelectView`, `CalendarSelectPeriod`, `CalendarSelect`, `CalendarSelectDesign`, `CalendarSelectInclude`) + вспомогательные (`index.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`)
- **Дата регресс-ревью**: 2026-12-27
- **Итоговая оценка**: **A (100 / 100)**
- **Статус**: Fast Track (0 `P0`, 0 `P1`, 0 `P2`, 0 `P3`)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Чистое разделение оркестратора, состояния просмотра, генерации периодов, рендера и include-адаптера. |
| Dependencies & Usages | A | Композиция `Calendar`, `Button`, `MotionAxis`, `Scrollbar`; `CalendarSelectInclude` безопасно объединяет слушатели через `mergeProps`. |
| Modernity vs Legacy | A | Нативные пропы `Button` (`textAlign: 'between'`, `selected` + `inverse`, `roundedFull`, `iconDir`), `MotionAxis` для плавного drill-down. |
| Component / Class / Hook Design | A | Заголовок разбит на отдельные методы рендера; кнопка `Today` между `<` и `>` при `showToday !== false`. |
| Security | A | Строгая нормализация ISO-дат, отсутствие небезопасных вставок. |
| Accessibility & ARIA | A | `aria-expanded`, `aria-label` через `TextInclude` (`text.today`, `text.previousMonth`, `text.nextMonth`, `text.selectYear`, `text.selectMonth`, `text.calendar`), `aria-pressed`, `role="grid"`. |
| SSR & Isomorphism | A | Проверено `CalendarSelect.ssr.test.ts`; детерминированные fallback-даты до `isMounted`. |
| Memory Safety | A | `DesignLifecycleAbstract` автоматически очищает `watch` при размонтировании. |
| Bugs & Edge Cases | A | Покрыты `min`/`max`, `minYear`/`maxYear`, `disabledDates`-предикат, `showToday: false`, RTL `iconDir`, `fixedWeeks`. |
| Unit Tests | A | `vitest run src/constructors/CalendarSelect/` — 7/7 файлов (10/10 тестов). |
| Project Rules | A | `style.scss` строго структурный, `D1CalendarSelect/properties.json` чист от костылей над дочерними компонентами. |

## 2. Применённые исправления

В текущем регресс-проходе все 5 файлов логики, вспомогательные файлы и `D1CalendarSelect.vue` чисты; дополнительных правок кода не потребовалось.

## 3. Детальные замечания (`P0`–`P3`)

- **Вспомогательные файлы**: `properties.json`, `props.ts`, `types.ts`, `basicTypes.ts`, `index.ts`, `style.scss`, `D1CalendarSelect.vue`, `D1CalendarSelect/properties.json` полностью согласованы.
- **Нерешённых замечаний `P0`–`P3` нет**.
