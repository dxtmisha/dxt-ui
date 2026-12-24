# Form — комплексное код-ревью сущности

## 1. Резюме и оценка качества

**82 → 100/100 (Grade A)**. Первичная оценка снижена из-за двух `P1`-багов без изменения задуманной логики и публичного API (рассинхронизация `v-model` при `expose.set`/`expose.reset` и двойная эмиссия `onInput` при всплытии DOM-события из дочерних полей), а также `P2`-уточнения зависимости `setFormRecordValue` в реестре; все дефекты устранены на месте и подтверждены unit/integration/SSR-тестами (`79/79`), `eslint`, `vue-tsc`, сборкой (`constructor` + `d1`) и кросс-браузерным тестированием. Открытых замечаний `P0`–`P3` нет; статус: **Fast Track завершён**.

| Файл / Зависимость | Оценка | Применённые правки | Подробный отчёт |
| --- | --- | --- | --- |
| `setFormRecordValue.ts` *(зависимость)* | 100 (A) | Без правок | [code_review_setFormRecordValue.md](../code_review_setFormRecordValue.md) |
| `FormElements.ts` | 100 (A) | Без правок | [code_review_FormElements.md](./code_review_FormElements.md) |
| `FormElementsNative.ts` | 100 (A) | Без правок | [code_review_FormElementsNative.md](./code_review_FormElementsNative.md) |
| `FormElementsValue.ts` | 100 (A) | Без правок | [code_review_FormElementsValue.md](./code_review_FormElementsValue.md) |
| `FormError.ts` | 100 (A) | Без правок | [code_review_FormError.md](./code_review_FormError.md) |
| `FormEvent.ts` | 86 → 100 (A) | `P1`: дедупликация DOM `Event` через `WeakSet` | [code_review_FormEvent.md](./code_review_FormEvent.md) |
| `FormProvide.ts` | 100 (A) | Без правок | [code_review_FormProvide.md](./code_review_FormProvide.md) |
| `FormValue.ts` | 100 (A) | Без правок | [code_review_FormValue.md](./code_review_FormValue.md) |
| `Form.ts` | 88 → 100 (A) | `P1`: `readonly set` и `readonly reset` с `model.emit` | [code_review_Form.md](./code_review_Form.md) |
| `FormDesign.tsx` | 88 → 100 (A) | `P1`: делегирование `reset`/`set` в `this.item` | [code_review_FormDesign.md](./code_review_FormDesign.md) |

| Категория | Оценка |
| --- | --- |
| Архитектура и модульность | A |
| Зависимости и вызовы | A |
| Современные API | A |
| Проектирование | A |
| Безопасность | A |
| Доступность и ARIA | A |
| SSR и изоляция | A |
| Управление памятью | A |
| Ошибки и границы | A |
| Тесты | A |
| Правила проекта | A |

## 2. Применённые исправления (`P1`)

1. **`P1` · `Form.ts:184-229`, `FormDesign.tsx:81-91` (`set`, `reset`, `initExpose`)**:
   - На оркестраторе `Form` добавлены `readonly set` и `readonly reset`, которые вызывают `this.i('value').set(...)` / `reset()` и затем `this.i('model').emit(formValue.get())`, согласуя их с `setValues` и `setValuesAll`.
   - В `FormDesign.tsx` методы `expose.reset` и `expose.set` подключены к `this.item.reset` и `this.item.set`.
2. **`P1` · `FormEvent.ts:18-19, 63-69` (`handledInputEvents`, `onInput`)**:
   - Добавлен `protected readonly handledInputEvents = new WeakSet<Event>()` для предотвращения повторной обработки одного и того же DOM-события `input`, которое сначала проходит через `FormProvide.updateData(..., event)`, а затем всплывает к корневому `<form onInput>`.
3. **Регрессионные тесты**: добавлены сценарии проверки синхронизации `model` на `set`/`reset` и одноразовой эмиссии `onInput` при всплытии в `Form.unit.test.ts` (6/6), `Form.test.ts` (4/4) и `FormEvent.test.ts` (9/9).

## 3. Детальные замечания, архитектура и согласованность вспомогательных файлов

Открытых замечаний `P0`–`P3` нет.

- **Архитектура оркестрации и ленивый граф зависимостей**: `Form.ts` объединяет 8 подчинённых зависимостей (`elements`, `elementsValue`, `error`, `event`, `model`, `native`, `provide`, `value`) в алфавитном порядке через ленивые геттеры `() => Helper` без циклических импортов; при `setup()` с активным `getCurrentInstance()` синхронно создаётся только `provide` для регистрации дочерних полей, остальные экземпляры создаются строго по требованию (`conditions` для `value` срабатывает на клиенте при задании `value` / `modelValue`).
- **Потоки данных и режимы**:
  - Пользовательские поля (`native=false`): `FieldFormInclude` регистрируется в `FormElements`, передаёт ввод через `FormProvide.updateData` -> `FormElementsValue` -> `FormEvent`, а ошибки агрегируются в `FormError`.
  - Нативные элементы (`native=true`): `FormElementsNative` считывает `HTMLInputElement`/`HTMLTextAreaElement`/`HTMLSelectElement` из `element.value.elements`, корректно учитывает невыбранные обязательные радиокнопки и обновляется через DOM-обработчики `Form.binds`.
- **Безопасность и SSR**: все записи в словари `values`/`data`/`errors` изолированы от `__proto__` функцией `setFormRecordValue`; все наблюдатели `watch` вынесены в `onMounted` (`DesignLifecycleAbstract`), что обеспечивает изоляцию при SSR (`Form.ssr.test.ts` 3/3) и очистку при размонтировании.
- **Согласованность вспомогательных файлов**: `basicTypes.ts`, `props.ts`, `types.ts`, `properties.json`, `style.scss` и `index.ts` полностью согласованы с `Form.ts`, `FormDesign.tsx` и `D1Form.vue`; все 11 наборов тестов (`79/79`), `eslint`, `vue-tsc` и кросс-браузерная проверка ([test-report.md](./test-report.md)) пройдены.
