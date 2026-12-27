# Код-ревью сущности: `InputDate`

## 1. Резюме и оценка качества

- **Оценка**: **C (79/100) -> A (100/100)** после применённых исправлений
- **Область**: [InputDate/](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputDate/) и [D1InputDate/](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/InputDate/)
- **Пофайловые отчёты**:
  - [code_review_InputDateDisplay.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/InputDate/code_review_InputDateDisplay.md) — `A (100/100)`
  - [code_review_InputDate.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/InputDate/code_review_InputDate.md) — `C (79) -> A (100/100)`
  - [code_review_InputDateDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/InputDate/code_review_InputDateDesign.md) — `A (96 -> 100/100)`
  - [code_review_InputDateInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/InputDate/code_review_InputDateInclude.md) — `A (100/100)`

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чистое разделение: `InputDateDisplay` (формат/сериализация), `InputDate` (оркестратор), `InputDateDesign` (рендер), `InputDateInclude` (встраивание). |
| Dependencies & Usages | A | Barrel `index.ts`, `basicTypes.ts`, `types.ts`, `props.ts`, `properties.json`, `D1InputDate.vue` согласованы; `adaptive: 'menuWindow'` + `width: 'auto'` опираются на `D1Window`. |
| Modernity vs Legacy | A | Адаптивное переключение десктоп-меню (`>= 768px`) / мобильное окно (`< 768px`) реализовано декларативно через `~adaptive.~menuWindow` в `D1Window/properties.json`. |
| Component / Class / Hook Design | A | Стили в `style.scss` и `D1InputDate/properties.json` не переопределяют внутренние стили дочерних компонентов. |
| Security | A | Безопасная нормализация ISO-дат и стандартное экранирование Vue. |
| Accessibility & ARIA | A | `aria-haspopup="dialog"`, `aria-expanded`, связь `<label for>`, `Escape`-закрытие, возврат фокуса. |
| SSR & Isomorphism | A | Проверено в Node SSR без DOM-глобалов. |
| Memory Safety | A | Все ресурсы управляются через `DesignLogicAbstract` и `FieldFormInclude`. |
| Bugs & Edge Cases | A | Устранён `P1`-баг открытия popup при `readonly: true`. |
| Unit Tests | A | `6/6` файлов `InputDate` + `24/24` файла `Window` (`222/222` теста), `eslint`: 0, `vue-tsc`: 0, сборки `constructor` и `d1` прошли. |
| Project Rules | A | Все правила `ai-prompt.md` и `ai-memory.md` соблюдены. |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

- Исправлен `P1`-баг в [InputDate.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputDate/InputDate.ts): `WindowInclude` получает вычисленный `disabled: Boolean(this.props.disabled || this.props.readonly)` через геттер-фабрику `props`, благодаря чему `readonly`-поле больше не открывает всплывающий календарь.
- Удалён неиспользуемый `TextInclude` из `InputDate.ts`, выровнен порядок членов класса, `aria-haspopup="dialog"` инкапсулирован в `InputDate.aria` и проброшен в `InputDateDesign.tsx`.
- Дополнен тест [InputDate.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputDate/__tests__/InputDate.unit.test.ts) проверками `aria`, `adaptive: 'menuWindow'`, `width: 'auto'` и `readonly -> disabled: true`.

## 3. Детальные замечания и баги (`P0`–`P3`)

- Нерешённых `P0`/`P1` нет.
- `P3` (опционально): перевод readonly-отображения в `InputDateDesign.tsx` на паттерн `SelectDesign` (элемент с `truncate` + фокусный `<input>`) для устранения `main thread scroll repaint` и обрезки без `...` при переполнении длинных диапазонов.
