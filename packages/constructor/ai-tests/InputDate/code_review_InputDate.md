# Код-ревью: `InputDate.ts`

## 1. Резюме и оценка качества

- **Оценка**: **C (79/100) -> A (100/100)** после применённых исправлений (`1 × P1` не поведенческий баг + `2 × P2`)
- **Файл**: [InputDate.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputDate/InputDate.ts)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Оркестратор `DesignLogicAbstract`, ленивые геттеры `() => this.i(...)`, чистая координация `Field`, `Window`, `DatePicker`. |
| Dependencies & Usages | A | Неиспользуемый `TextInclude` удалён; все оставшиеся зависимости реально используются. |
| Modernity vs Legacy | A | `WindowInclude` получает `adaptive: 'menuWindow'` и `width: 'auto'` (десктоп-меню / мобильное окно). |
| Component / Class / Hook Design | A | Порядок членов и видимости выровнен (`public` методы перед `protected get iconTrailing`), добавлен `get aria()`. |
| Security | A | Нет инъекций, небезопасных редиректов или утечек данных. |
| Accessibility & ARIA | A | `get aria(): AriaList` инкапсулирует `AriaStaticInclude.haspopup('dialog')` в логическом слое. |
| SSR & Isomorphism | A | Нет прямого обращения к `window`/`document`; проверено в Node SSR. |
| Memory Safety | A | Жизненный цикл и очистка делегированы `DesignLogicAbstract` и `FieldFormInclude`. |
| Bugs & Edge Cases | A | Исправлен `P1`-баг открытия popup в режиме `readonly`. |
| Unit Tests | A | `InputDate.unit.test.ts` расширен проверкой `aria`, `adaptive: 'menuWindow'`, `width: 'auto'` и `readonly -> disabled: true`. |
| Project Rules | A | Полное соответствие `ai-prompt.md` и `ai-memory.md`. |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

1. **`InputDate.ts:177-194` — `P1` (Bugs & Edge Cases, исправлен на месте без изменения публичного контракта)**:
   - **Причина**: В `D1InputDate` проп `disabled` по умолчанию равен `false` (не `undefined`). `WindowInclude.toBinds()` перезаписывает `extra.disabled` значением `props.disabled`, поэтому при `readonly: true` окно получало `disabled: false` и открывалось по клику.
   - **Исправление**: Передача `props` в `WindowInclude` через геттер-фабрику `() => ({ ...this.props, disabled: Boolean(this.props.disabled || this.props.readonly), autoClose: false })`.
   - **Проверка**: `InputDate.unit.test.ts`, `WindowInclude.test.ts` (30/30 файлов, 222/222 теста), Chrome QA (`openCountAfterClicks: 0`).
2. **`InputDate.ts:104-107` — `P2` (Dead Code)**:
   - **Причина**: Зарегистрированный `text: TextInclude` в `InputDateConstructors` и `constructorItems` нигде не вызывался.
   - **Исправление**: Удалён неиспользуемый импорт и запись `text`.
3. **`InputDate.ts:250-291` — `P2` (Class Member Ordering & ARIA Encapsulation)**:
   - **Причина**: `protected get iconTrailing` располагался до публичных методов; `aria-haspopup` был захардкожен в `InputDateDesign.tsx`.
   - **Исправление**: Добавлен `get aria(): AriaList` (`AriaStaticInclude.haspopup('dialog')`), публичные методы отсортированы алфавитно (`focus`, `onCancel`, `onConfirm`, `toggleWindow`), `protected get iconTrailing` перенесён в конец класса.

## 3. Детальные замечания и баги (`P0`–`P3`)

Нерешённых замечаний нет.
