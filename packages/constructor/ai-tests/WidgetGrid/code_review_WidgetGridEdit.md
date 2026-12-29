# Код-ревью: `WidgetGridEdit.ts`

## 1. Резюме и оценка качества

- **Оценка**: **A (96/100) → A (100/100)**
- **Объект**: [WidgetGridEdit.ts](../../src/constructors/WidgetGrid/WidgetGridEdit.ts)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Вся сессия редактирования в одном месте: предпросмотр, отмена, сохранение. |
| Dependencies & Usages | A | Замечаний нет. |
| Modernity vs Legacy | A | `shallowRef` для состояния, без прямых изменений DOM. |
| Component / Class / Hook Design | A | Замечаний нет. |
| Security | A | Замечаний нет. |
| Accessibility & ARIA | A | Замечаний нет. |
| SSR & Isomorphism | A | Замечаний нет. |
| Memory Safety | A | Замечаний нет. |
| Bugs & Edge Cases | A | Замечаний нет. |
| Unit Tests | A | `WidgetGridEdit.test.ts`. |
| Project Rules | A | Замечаний нет. |

## 2. Применённые исправления (P2 и P1 без изменения поведения)

### P2 · Дублирование сравнения положений — [WidgetGridEdit.ts:536](../../src/constructors/WidgetGrid/WidgetGridEdit.ts#L536)
`isChanged()` и `setBoxes()` сравнивали четыре поля каждый по-своему. Вынесено в `isSamePlacement`.

```diff
- return placement.x !== former?.x || placement.y !== former?.y || placement.width !== former?.width || placement.height !== former?.height
+ !this.isSamePlacement(placement, origin.placements.get(value))
```
Проверки после правок: `vitest` (Widget, WidgetGrid) — 18 файлов, 158/158; `vue-tsc --noEmit` — 0 ошибок; `eslint` — 0 замечаний; Storybook (d1) — 16/16.

### Исправлено по запросу разработчика (P2 и P3)

- **P3** — `moveTo` на индекс закреплённого виджета берёт ближайший подвижный.
- **P3** — выбор удалённого или запрещённого виджета больше не съедает нажатие (`getPicked`).
- Правило «можно ли изменить» собрано в `isAllowed`, переключение выбора размера — в `toggleResize`.

Проверки после исправлений P2/P3: `vitest` (Widget, WidgetGrid, TextInclude) — 20 файлов, 308/308; `vue-tsc --noEmit` — 0 ошибок; `eslint` — 0 замечаний; Storybook (Widget, WidgetGrid) — 16/16; браузер — Chromium и Firefox.

## 3. Подробные находки (P0–P3)

Открытых находок нет.
