# Код-ревью: `Mask.ts`

## 1. Резюме и оценка качества

- **Файл**: [Mask.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/Mask.ts) (`488` строк)
- **Тесты**: [Mask.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.unit.test.ts) (`13` тестов), [Mask.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.test.ts) (`25` тестов), [Mask.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.ssr.test.ts) (`5` тестов) — все **`43` теста пройдены** (`vitest run`).
- **Итоговая оценка**: `79 / 100 (C)` → **`99 / 100 (Оценка: A, Fast Track)`** *(закрыты оба неповеденческих `P1` и упорядочен `updateByLocale`; `-1` за `P3`-заметку об автономном использовании `outlineNone: false`)*

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Чистый оркестратор на `DesignLogicAbstract` с `25` лениво создаваемыми подклассами, типом `MaskConstructors` в этом файле и без прокси-геттеров. |
| Dependencies & Usages | A | Все `25` конструкторов отсортированы по алфавиту и передают зависимости строго через ленивые фабрики `() => this.i(...)`. |
| Modernity vs Legacy | A | Использует `mergeProps`, `getObjectNoUndefined`, `anyToString` и реактивный `GeoRef.getStandard()`. |
| Component / Class / Hook Design | A | Порядок защищённых методов приведён к алфавитному (`onMounted` -> `onUnmounted` -> `updateByLocale`); `onMounted` отслеживает изменения `value`, `mask` и `type`. |
| Security | A | Фильтрует `inputAttrs` через `getObjectNoUndefined`; не вводит небезопасных DOM-привязок. |
| Accessibility & ARIA | A | Поддерживает `:outline-none="false"` для автономного использования (по умолчанию `outlineNone: true` рассчитан на обёртку `Field`). |
| SSR & Isomorphism | A | Ленивое создание зависимостей и отсутствие DOM-операций в конструкторе и `binds`/`classes`; SSR-тесты в Node (`5/5`) проходят чисто. |
| Memory Safety | A | Очищает все `watchStops` в `onUnmounted()`, а `DesignLogicAbstract` останавливает наблюдатели и таймеры всех подклассов. |
| Bugs & Edge Cases | A | Устранены оба `P1`: ленивая гонка наблюдателя даты при смене локали (совместно с `MaskValue.ts`) и сохранение лишних символов при переключении `props.type` (например, `'day-month'` -> `'month'`). |
| Unit Tests | A | `43/43` тестов (`unit`, `integration`, `SSR` с `./testWarnings`), включая регрессионные тесты смены локали на ленивой дате, переключения `'day-month'` -> `'month'` с `Backspace` и post-flush синхронизации каретки после `Backspace` на валюте. |
| Project Rules | A | `MaskConstructors` объявлен локально, без `any`, без сокращений, двуязычный JSDoc. |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

- **Сохранение даты при смене локали на лениво созданном `MaskValue`** (`P1`, совместно с [MaskValue.ts:74-96, 207-218](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskValue.ts#L74-L96)): перенесено отслеживание предыдущего полного состояния даты в `MaskValue.info` + прогрев в `MaskValue.onMounted`, благодаря чему срабатывание `Mask.updateByLocale` не зависит от порядка регистрации наблюдателей (регрессионный тест: [Mask.test.ts:766-791](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.test.ts#L766-L791)).
- **[Mask.ts:436-445](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/Mask.ts#L436-L445)** (`P1`, обнаружен в ходе живого браузерного регресса на `Short GeoDate`): наблюдатель `onMounted` теперь включает `() => this.props.type` и передаёт `force = mask !== previousMask || type !== previousType` в `control.reset(...)`.
  - **Причина**: при переключении `type` (например, `day-month` с `'09-23'` -> `month` с `'09'`) `value().item.value` уже совпадало с новым `'09'`, поэтому `control.reset('09', false)` пропускал `data().reset()` и оставлял в `MaskCharacter.item` осиротевшие `'2'`, `'3'`, которые всплывали при нажатии `Backspace` (`'92'`/`'23'`) и блокировали ввод.
  - **Регрессионный тест**: [Mask.test.ts:815-856](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.test.ts#L815-L856).
- **[Mask.ts:447-455](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/Mask.ts#L447-L455)** (`P1`, синхронизация каретки после очистки через `Backspace`): наблюдатель `watch(control.basic, ...)` переведён на `{ flush: 'post' }` с немедленным `this.i('data').syncSelection().goSelection(false)`, чтобы сразу после удаления выделенного значения в валютной/числовой маске (`'€150.50'` -> `'€0.00'`) курсор мгновенно смещался из конца строки (`5`) на позицию `1` (до ожидания кадра `rAF`), не теряя быстрый последующий ввод цифр (регрессионный тест: [Mask.test.ts:857-887](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/Mask.test.ts#L857-L887)).
- **[Mask.ts:471-492](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/Mask.ts#L471-L492)** (`P2`, Project Rules): метод `updateByLocale` перемещён по алфавиту после `onMounted` и `onUnmounted`.
- **Проверка**: `npx eslint`, `npx vue-tsc --noEmit`, `npm run build` (`@dxtmisha/constructor`, `@dxtmisha/d1`), `vitest run` (`13/13` unit, `25/25` integration, `5/5` SSR) — **пройдены**.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

- **P0 / P1 / P2**: не обнаружены.

### `P3` — Напоминание о `outlineNone` при автономном использовании (`Mask.ts:421`, `props.ts:86`)

- По умолчанию `outlineNone !== false` применяет модификатор `--outlineNone` (`outline: none !important` в расчёте на контейнер `Field`). При рендеринге `Mask` вне `Field` разработчик должен указывать `:outline-none="false"` для видимого `:focus-visible` контура по WCAG 2.2 SC 2.4.7.
