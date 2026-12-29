# Код-ревью: `WidgetGrid (entity)`

## 1. Резюме и оценка качества

- **Оценка**: **B (84/100) → A (100/100)**
- **Объект**: [src/constructors/WidgetGrid](../../src/constructors/WidgetGrid/)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Десять классов с одной ответственностью, связи через функции-геттеры, циклов во время выполнения нет. |
| Dependencies & Usages | A | Из `Widget` берутся каскад и подключение; общий `ResizeObserverInstance`. |
| Modernity vs Legacy | A | Замечаний нет. |
| Component / Class / Hook Design | A | Замечаний нет. |
| Security | A | Замечаний нет. |
| Accessibility & ARIA | A | Мышь, касание, два нажатия и клавиатура; перетаскивание имеет альтернативу без него (WCAG 2.5.7). |
| SSR & Isomorphism | A | Замечаний нет. |
| Memory Safety | A | Замечаний нет. |
| Bugs & Edge Cases | A | Найденные P1 и P2 исправлены. |
| Unit Tests | A | 12 наборов, включая SSR; строки 96,7%, ветки 88,8%. |
| Project Rules | A | Визуальные значения задаёт дизайн-система. |

## 2. Применённые исправления (P2 и P1 без изменения поведения)

- **P1** — отмена через `v-model:list` игнорировалась (`WidgetGridItems.ts`).
- **P2** — выбор двумя нажатиями не сбрасывался при выключении редактирования (`WidgetGridPointer.ts`).
- **P2** — две дублированные формулы (`WidgetGridEdit.ts`, `WidgetGridGeometry.ts`).

Проверки после правок: `vitest` (Widget, WidgetGrid) — 18 файлов, 158/158; `vue-tsc --noEmit` — 0 ошибок; `eslint` — 0 замечаний; Storybook (d1) — 16/16.

### Исправлено по запросу разработчика (P2 и P3)

- **P2 · Разделение слоёв** — контуры выбранного виджета и заполнителя перенесены в `d1`; вычисленные стили до и после совпали.
- **P3** — запасные визуальные значения в конструкторе нейтральны, `d1` задаёт `cellHeight`, `guideOpacity`, `placeholderOpacity` токенами.
- **P3** — свободная строка, `moveTo`, устаревший выбор, стрелки на запрещённом виджете, маркер размера.

Проверки после исправлений P2/P3: `vitest` (Widget, WidgetGrid, TextInclude) — 20 файлов, 308/308; `vue-tsc --noEmit` — 0 ошибок; `eslint` — 0 замечаний; Storybook (Widget, WidgetGrid) — 16/16; браузер — Chromium и Firefox.

## 3. Подробные находки (P0–P3)

Открытых находок нет.
