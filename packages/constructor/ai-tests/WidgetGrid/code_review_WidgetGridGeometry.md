# Код-ревью: `WidgetGridGeometry.ts`

## 1. Резюме и оценка качества

- **Оценка**: **A (98/100) → A (100/100)**
- **Объект**: [WidgetGridGeometry.ts](../../src/constructors/WidgetGrid/WidgetGridGeometry.ts)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Единственное место чтения DOM и перевода пикселей в ячейки. |
| Dependencies & Usages | A | Замечаний нет. |
| Modernity vs Legacy | A | Замечаний нет. |
| Component / Class / Hook Design | A | Замечаний нет. |
| Security | A | Замечаний нет. |
| Accessibility & ARIA | N/A | Не относится к этому файлу. |
| SSR & Isomorphism | A | Все обращения к браузеру за `isDomRuntime()`. |
| Memory Safety | A | Замечаний нет. |
| Bugs & Edge Cases | A | Замечаний нет. |
| Unit Tests | A | `WidgetGridGeometry.test.ts`, добавлены 4 случая для `getSize`. |
| Project Rules | A | Замечаний нет. |

## 2. Применённые исправления (P2 и P1 без изменения поведения)

### P2 · Дублирование перевода размера в ячейки — [WidgetGridGeometry.ts:192](../../src/constructors/WidgetGrid/WidgetGridGeometry.ts#L192)
Одна формула была в `getBox` и в `WidgetGridPointer.update`.

```diff
- Math.max(1, Math.round((rect.width + metrics.columnGap) / (metrics.columnWidth + metrics.columnGap)))
+ const size = this.getSize(metrics, rect.width, rect.height)
```
Проверки после правок: `vitest` (Widget, WidgetGrid) — 18 файлов, 158/158; `vue-tsc --noEmit` — 0 ошибок; `eslint` — 0 замечаний; Storybook (d1) — 16/16.

## 3. Подробные находки (P0–P3)

Открытых находок нет.
