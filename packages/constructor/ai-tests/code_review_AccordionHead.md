# Код-ревью: `AccordionHead.ts`

- **Файл:** `packages/constructor/src/constructors/Accordion/AccordionHead.ts`
- **Ревизия:** `19d66d009` + незакоммиченные исправления
- **Дата:** 2026-12-23
- **Статус:** **PASSED (`A — 95/100`)**: оба `P1` исправлены и проверены

## 1. Резюме и оценка

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Клик эмитится там же, где переключается панель |
| Dependencies & Usages | A | `AccordionHead` больше не зависит от `EventClickInclude` |
| Modernity vs Legacy | A | Без замечаний |
| Component / Class / Hook Design | A | Без замечаний |
| Security | A | Без замечаний |
| Accessibility & ARIA | A | Заголовок включается пропом `headingLevel` |
| SSR & Isomorphism | A | SSR-тесты проходят |
| Memory Safety | A | Без слушателей и таймеров |
| Bugs & Edge Cases | A | Открытых дефектов нет |
| Unit Tests | A | Мок `MotionTransform` переключает панель как настоящий |
| Project Rules | A | ESLint без ошибок |

## 2. Применённые исправления (согласованы разработчиком)

### `P1-1`: `click` / `clickLite` не приходили при клике по заголовку

- **Причина:** `dynamic: false` в `AccordionHead.binds` отключал эмиты `Cell`; появилось в `e25e39b9f`.
- **Исправление:** `onClick`/`onKeydown` убраны из `AccordionHead.binds`; `Accordion.onTransform` эмитит клик при `options.type === 'head'`. При `clickOpen: false` и `disabled` событий нет.

### `P1-2`: Space и Enter не работали у полей и кнопок

- **Причина:** `EventClickInclude.onKeydown` вызывал `preventDefault` для клавиш от вложенных элементов управления.
- **Исправление:** новый метод `isTargetControl` пропускает клавиши от вложенных `input`, `textarea`, `select`, `button`, `a[href]`, `[contenteditable]`.
- **Шире Accordion:** на демо до правки пробел не вводился в `D1Input`, `D1Textarea`, `D1Select`, `D1InputSearch`; после правки вводится.
- **Изменение поведения:** `Enter` на вложенной ссылке с другим `href` теперь открывает ссылку, а не активирует внешний элемент.

### `P3`: `aria-disabled`

Отключённый заголовок (`cellAttrs.disabled`) получает на `.d1-cell` `role="button"` и `aria-disabled="true"`, без `tabindex`.

## 3. Открытые замечания

- `P3`: сигнатура конструктора изменилась: `(props, event, slots)` → `(props, slots)`.
- Заголовок вокруг триггера (WAI-ARIA APG) включается пропом `headingLevel`.
- В поле или кнопке без класса `d1-motionTransform--none` клик и Enter/Space по-прежнему переключают панель (контракт `MotionTransform`).
