# Код-ревью файла: `ActionsDesign.tsx`

- **Файл:** [ActionsDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Actions/ActionsDesign.tsx)
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-20
- **Статус:** **PASS (`A — 98/100`, Fast Track)**

---

## 1. Резюме и оценка качества

**Итоговая оценка:** **A — 98 / 100** (`0` `P0`, `0` `P1`, `0` `P2`, `1` `P3`)

`ActionsDesign.tsx` аккуратно рендерит основной/вторичный списки, разделитель и слоты через общий метод `renderItems()`, безопасно объединяет атрибуты через `mergeProps()` и не дублирует код.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Общий `renderItems()` без дублирования для `list` и `secondary` |
| Dependencies & Usages | A | Чистые импорты |
| Modernity vs Legacy | A | `mergeProps`, корректный порядок композиции `onClick` (`emit + buttonAttrs + item`) |
| Component / Class / Hook Design | A | Системные метки `// :classes [!]` сохранены |
| Security | A | `<img src=x onerror=alert(1)>` экранируется как текст (`0` внедрённых тегов) |
| Accessibility & ARIA | A | Пробрасывает `this.item.aria` на корневой `<div>` |
| SSR & Isomorphism | A | `Actions.ssr.test.ts` — `7/7` passed |
| Memory Safety | A | Нет слушателей и таймеров |
| Bugs & Edge Cases | A | Порядок `emit + buttonAttrs + item` подтверждён в браузере |
| Unit Tests | A | `ActionsDesign.test.ts` — `9/9` passed |
| Project Rules | A | Двуязычный JSDoc, `eslint`/`vue-tsc` — `0` ошибок |

---

## 2. Применённые автоматические исправления

Автоматические исправления не потребовались (код изначально чист).

---

## 3. Подробные замечания и баги (`P0`–`P3`)

### `P3` — `ActionsDesign.tsx:206-208` — `renderSpacer()` всегда создаёт DOM-узел
- **Описание:** `<div class="d1-actions__spacer">` рендерится даже при пустом `<D1Actions />` или когда показан только один список (`list` либо `listSecondary`). На визуальное выравнивание это не влияет (`height: 0`, прижимает кнопки к краям `16px`), но добавляет лишний пустой элемент в DOM.
- **Предложение:** рендерить spacer только при `this.item.isList() && this.item.isSecondary()`.
