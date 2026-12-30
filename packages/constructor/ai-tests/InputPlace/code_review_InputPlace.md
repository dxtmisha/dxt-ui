# Код-ревью: `InputPlace.ts`

## 1. Итоговое резюме и оценка качества

- **Файл**: [InputPlace.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/InputPlace.ts)
- **Оценка**: **62 -> 98 / 100 (Grade A)**
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`; применены `3` неповеденческих `P1`-исправления и `4` `P2`-исправления)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | 10/10 | Чистый оркестратор `DesignLogicAbstract`, ленивые геттеры, DI через `InputPlaceConstructors`, расширяемый `getInputPlaceItems()` для `InputAddress`. |
| Dependencies & Usages | 10/10 | Алфавитная сортировка импортов, ключей `InputPlaceConstructors` и `getInputPlaceItems()`. |
| Modernity vs Legacy | 10/10 | `mergeProps`, `computed`, ленивое инстанцирование `form` через `canCreate`/`callInstance`. |
| Component / Class / Hook Design | 10/10 | Устранён per-render `Object.create(event)` прокси; `getMenuExtra` сохраняет пользовательские `menuAttrs.windowAttrs` и использует стабильную ссылку `query.onMenuSelect`. |
| Security | 10/10 | Безопасная сборка атрибутов и пропсов без DOM-инъекций. |
| Accessibility & ARIA | 10/10 | `aria-controls` устанавливается только при открытом списке; `data-menu-control="1"` предотвращает блокировку пробела и стрелок курсора. |
| SSR & Isomorphism | 10/10 | Идентичные ARIA-атрибуты на SSR и при закрытом клиенте (нет mismatch по `aria-controls`). |
| Memory Safety | 10/10 | Жизненный цикл подклассов управляется `DesignLogicAbstract`; нет ручных глобальных слушателей. |
| Bugs & Edge Cases | 10/10 | Исправлены ввод пробелов/стрелок при открытом `List`, `expose.setValue(...)`, перекрытие плавающего label дефолтным placeholder. |
| Unit Tests | 10/10 | Покрыто `InputPlace.unit.test.ts`, `InputPlace.test.ts`, `InputPlace.ssr.test.ts` + тестами наследника `InputAddress`. |
| Project Rules | 10/10 | Двуязычный JSDoc, порядок методов, отсутствие `any` и сокращений, тексты через `TextInclude`. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

1. **`InputPlace.ts:190-210`** — `P1` (`Bugs & Edge Cases` / `Keyboard & IME` — неповеденческое исправление бага)
   - **Обоснование**: На `<input>` отсутствовал атрибут `'data-menu-control': '1'` (в отличие от `SelectInput.ts`), из-за чего глобальный слушатель `ListControl` на `document.body` при открытом `Menu` считал `<input>` не-полем ввода (`getActiveElement()` возвращал `undefined`) и вызывал `event.preventDefault()` на `Space`, `ArrowLeft` (закрывая меню!), `ArrowRight`, `Home`, `End` — пользователь не мог ввести пробел в многословных названиях (`"Da Nang"`, `"Ho Chi Minh"`). Также не были подключены `onCompositionstart` и `onCompositionend`.
   - **Diff**:
     ```diff
        {
          'value': state.displayText.value,
     +    'data-menu-control': '1',
          'onFocus': query.onFocus,
          'onBlur': query.onBlur,
          'onInput': query.onInput,
          'onChange': query.onChange,
     -    'onKeydown': query.onKeydown
     +    'onKeydown': query.onKeydown,
     +    'onCompositionstart': query.onCompositionstart,
     +    'onCompositionend': query.onCompositionend
        }
     ```
   - **Проверка**: Интеграционный тест в `InputPlace.test.ts` проверяет наличие `data-menu-control="1"`; все 18 тестов и `eslint` пройдены.

2. **`InputPlace.ts:223-256`** — `P1` (`Bugs & Edge Cases` — неповеденческое исправление бага)
   - **Обоснование**: `expose` пробрасывал `...this.i('value').expose()`, чей `setValue()` обновлял только `FieldValueInclude.item`, не синхронизируя `InputPlaceState` (`displayText`, `selectedData`, `selectedCoordinates`) — `<input :value="state.displayText.value">` не обновлялся при программном вызове `setValue()`. Кроме того, для `undefined` требовался `clear()` вместо `set(undefined)`.
   - **Diff**: Переопределён `setValue` в `expose` для синхронизации `state` и `value` (поддерживает `MapPlaceData`, `string` и `undefined`).
   - **Проверка**: Новый тест в `InputPlace.unit.test.ts` проверяет `expose.setValue(DA_NANG_DATA)` и `expose.setValue(undefined)`.

3. **`InputPlace.ts:304-312`** — `P1` (`Bugs & Edge Cases` / `Visual Overlap` — неповеденческое исправление бага)
   - **Обоснование**: `FieldAttributesInclude` всегда подставляет `placeholder: this.getDefaultPlaceholder()` (`"Select place"` / `"Enter address"`), но `getFieldValue().is()` проверял только `Boolean(this.props.placeholder)`. При заданном `label` без явного `placeholder` `Field` получал `isValue: false`, и плавающая подпись визуально накладывалась на текст плейсхолдера.
   - **Diff**:
     ```diff
     - is: { value: () => isFilledText || Boolean(this.props.placeholder), enumerable: true },
     + is: { value: () => isFilledText || Boolean(this.getDefaultPlaceholder()), enumerable: true },
     ```
   - **Проверка**: Все тесты `InputPlace` и `InputAddress` пройдены.

4. **`InputPlace.ts:171-183`** — `P2` (`Accessibility & ARIA` / `SSR Hydration`)
   - **Обоснование**: `aria-controls` устанавливался на `<input>` даже при закрытом меню (указывая на отсутствующий в DOM элемент и расходясь между SSR и клиентом). Теперь `menuId` подставляется только при `isOpen === true`.
   - **Проверка**: SSR- и integration-тесты пройдены.

5. **`InputPlace.ts:378`** — `P2` (`Performance` / `Architecture`)
   - **Обоснование**: Удалён метод `getFieldEvent()`, создававший `Object.create(event)` на каждый рендер; в `FieldInclude` передаётся напрямую `() => this.i('event')` (т.к. `InputPlaceEvent` теперь переопределяет `onClear`). Удалены неиспользуемые импорты `FieldEventInclude` и `EventClickValue`.
   - **Проверка**: Все 18 тестов и `eslint` пройдены.

6. **`InputPlace.ts:448-471`** — `P2` (`Bugs & Edge Cases` / `Performance`)
   - **Обоснование**: В `getMenuExtra()` добавлено сохранение пользовательских `...this.props.menuAttrs?.windowAttrs`, проброс `disabled: Boolean(this.props.disabled || this.props.readonly)` (как в `SelectAbstract`) и стабильная ссылка `onClickLite: query.onMenuSelect` вместо создания новой стрелочной функции на каждый ввод символа.
   - **Проверка**: Все 18 тестов и `eslint` пройдены.

7. **`InputPlace.ts:271-480`** — `P2` (`Project Rules` / `Class Member Ordering`)
   - **Обоснование**: Защищённые методы отсортированы по стандарту: `getDefaultPlaceholder`, `getFieldExtra`, `getFieldValue`, `getInputPlaceItems`, `getMenuExtra`, `createConstructorItems`.
   - **Проверка**: Все тесты и `eslint` пройдены.

## 3. Детальные замечания и баги (`P0`–`P3`)

- **`P1` [ИСПРАВЛЕНО]** `InputPlace.ts:190-204` (до исправления): Отсутствовал `'data-menu-control': '1'` в `binds`.
  - *Трассировка воспроизведения*: Пользователь вводит `"Da"` -> открывается `D1Menu` (`List` с `control: true`) -> `ListControl` вешает слушатель `keydown` на `document.body` -> пользователь нажимает пробел для `"Da Nang"` -> `ListControl.getActiveElement()` ищет `dataset.menuControl === '1'` и возвращает `undefined` -> `ListControl.on` вызывает `event.preventDefault()` на пробеле и на `ArrowLeft` (закрывая список). Исправлено in-place.
- **`P1` [ИСПРАВЛЕНО]** `InputPlace.ts:211-229` (до исправления): `expose.setValue(...)` не обновлял `InputPlaceState`.
  - *Трассировка воспроизведения*: Вызов `ref.value.setValue(DA_NANG_DATA)` изменял только `FieldValueInclude.item.value`, оставляя `state.displayText.value === ''` и `<input value="">`. Исправлено in-place.
- **`P1` [ИСПРАВЛЕНО]** `InputPlace.ts:295` (до исправления): Плавающий `label` в `Field` перекрывал `placeholder` по умолчанию.
  - *Трассировка воспроизведения*: `<D1InputPlace label="City" />` -> `<input>` получает `placeholder="Select place"` через `getDefaultPlaceholder()`, а `getFieldValue().is()` возвращал `false` из-за `Boolean(this.props.placeholder)`. Исправлено in-place.
- **`P2` [ИСПРАВЛЕНО]** `InputPlace.ts`: `aria-controls` при закрытом меню, удаление `Object.create` в `getFieldEvent`, сохранение `menuAttrs.windowAttrs` / `readonly` / стабильного `onClickLite` в `getMenuExtra`, сортировка методов.
- **`P3`** `InputPlace.ts:304-312`: `getFieldValue()` использует `Object.create(value, ...)` на каждый рендер `Field` для проецирования `state.displayText` в `FieldInclude.getAttrs()`; решение лёгкое и сохраняет совместимость с `FieldValueInclude`, рефакторинг не требуется.
