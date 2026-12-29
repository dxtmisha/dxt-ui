# Код-ревью: `WidgetGridItems.ts`

## 1. Резюме и оценка качества

- **Оценка**: **B (88/100) → A (100/100)**
- **Объект**: [WidgetGridItems.ts](../../src/constructors/WidgetGrid/WidgetGridItems.ts)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Список, уровни и запись изменений; расчёты раскладки вынесены в `WidgetGridLayout`. |
| Dependencies & Usages | A | Замечаний нет. |
| Modernity vs Legacy | A | Замечаний нет. |
| Component / Class / Hook Design | A | Замечаний нет. |
| Security | A | Замечаний нет. |
| Accessibility & ARIA | N/A | Не относится к этому файлу. |
| SSR & Isomorphism | A | Замечаний нет. |
| Memory Safety | A | Наблюдатель создаётся внутри области эффектов компонента и останавливается вместе с ней. |
| Bugs & Edge Cases | A | P1 исправлен. |
| Unit Tests | A | `WidgetGridItems.test.ts`, добавлен регрессионный тест отмены. |
| Project Rules | A | Замечаний нет. |

## 2. Применённые исправления (P2 и P1 без изменения поведения)

### P1 · Родитель возвращает прежний список, а сетка его игнорирует — [WidgetGridItems.ts:54](../../src/constructors/WidgetGrid/WidgetGridItems.ts#L54)
Изменённый список считался актуальным, пока виджеты в `props.list` совпадали с виджетами **до** изменения. Возврат прежнего массива (обычная «Отмена» поверх `v-model:list`) снова давал совпадение.

**Трасса**: `list = [a, b]` → пользователь меняет местами → `update:list [b, a]` → родитель принимает → родитель пишет обратно `[a, b]` → геттер `list` возвращает `[b, a]` вместо `[a, b]`.

Теперь изменённый список сбрасывается, как только родитель передаёт другие виджеты. Новый массив с теми же виджетами по-прежнему не считается изменением.

```diff
- if (changed && changed.source.length === source.length && changed.source.every((item, index) => item === source[index])) return changed.list
- return source
+ watch(() => [...(this.props.list ?? [])], (list, former) => { if (отличаются) this.changed.value = undefined }, { flush: 'sync' })
+ return this.changed.value ?? this.props.list ?? []
```
Тест до правки падал (`['b','a']` вместо `['a','b']`), после — проходит. Проверки после правок: `vitest` (Widget, WidgetGrid) — 18 файлов, 158/158; `vue-tsc --noEmit` — 0 ошибок; `eslint` — 0 замечаний; Storybook (d1) — 16/16.

## 3. Подробные находки (P0–P3)

Открытых находок нет.
