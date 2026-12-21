# Code Review: `Input` (Entity Review)

## 1. Executive Summary & Quality Score

- **Сущность:** [Input](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input) (`Input.ts`, `InputDesign.tsx`, `InputDesignAbstract.tsx`, `InputPassword.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `index.ts`, `properties.json`, `style.scss`) и обёртка [D1Input.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Input/D1Input.vue).
- **Итоговая оценка:** **99 / 100 (`A`)**
- **Пофайловые отчёты:**
  - [code_review_InputPassword.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_InputPassword.md) — `100 / 100 (A)`
  - [code_review_InputDesignAbstract.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_InputDesignAbstract.md) — `98 / 100 (A)`
  - [code_review_Input.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_Input.ts.md) — `98 / 100 (A)`
  - [code_review_InputDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_InputDesign.md) — `100 / 100 (A)`
- **Ключевое архитектурное решение:** метод фокусировки в `FieldBasicExpose` и всех конструкторах ввода (включая `InputCode`, `InputCodeItem`, `Mask`, `TextareaAutosize`) синхронизирован под единым именем **`toFocus(): void`**, что устраняет конфликт с дизайн-пропом `focus?: boolean` в 9 компонентах `@dxtmisha/d1` (`D1Input`, `D1InputPhone`, `D1InputSearch`, `D1InputSocial`, `D1Select`, `D1Checkbox`, `D1Radio`, `D1Switch`, `D1Textarea`).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | 10/10 | Чёткое разделение `Input`, `InputDesign`, `InputDesignAbstract`, `InputPassword`. |
| Dependencies & Usages | 10/10 | Чистая интеграция с `Field`, `Mask`, `FieldFormInclude`, `FieldElementInclude`; `index.ts` экспортирует канонические сущности без алиасов. |
| Modernity vs Legacy | 10/10 | Ленивая инициализация зависимостей, `mergeProps`, `unref`. |
| Component / Class / Hook Design | 10/10 | `InputExpose` наследует `FieldBasicExpose` (включая `toFocus()`). |
| Security | 10/10 | Без XSS/инъекций; значения пароля не логируются. |
| Accessibility & ARIA | 10/10 | Корректные `ariaLabel` для переключения пароля, связь `label`/`message`/`validation`, клавиатурное управление. |
| SSR & Isomorphism | 10/10 | Полный прогон SSR-тестов и `isDomRuntime()`-гвард в `FieldElementInclude.focusElement()`. |
| Memory Safety | 10/10 | Без утечек слушателей/таймеров. |
| Bugs & Edge Cases | 9.5/10 | Числовой `0`, `checkbox`/`radio`→`text`, `readonly`/`disabled`, `mask`↔plain; отмечен нюанс `maxlength ?? max` (`P3`). |
| Unit Tests | 9.5/10 | 5 файлов тестов `Input` + синхронизация `Form`, `Field`, `InputCode`, `InputCodeItem`. |
| Project Rules | 10/10 | Двуязычный JSDoc, нет `any`, нет сокращений, системные метки не нарушены. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- Синхронизирован метод **`toFocus(): void`** во всём слое полей и ввода (`FieldBasicExpose`, `FieldElementInclude`, `FieldFormInclude`, `Input`, `InputPhone`, `InputSearch`, `InputSocial`, `Textarea`, `TextareaAutosize`, `Mask`, `Select`, `Checkbox`/`Radio`/`Switch`, `InputImage`, `SliderField`, `MenuButton`, `MenuChip`, `InputCode`, `InputCodeItem`).
- Обновлены 17 старых моков `FormElementItem` в `packages/constructor/src/constructors/Form/__tests__/` (пойманы `vue-tsc -b` при сборке).
- Обновлены `DemoInputPage.vue`, `DemoInputCodePage.vue`, `DemoInputCodeItemPage.vue`, `D1InputCode*.stories.ts`, `wikiDescriptionsInputCode*.ts`, `wiki/src/media/mdx/InputCode*` и тесты `Field`/`Form`/`Input`/`InputCode`/`InputCodeItem`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P3` (наблюдение):** см. [code_review_Input.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_Input.ts.md) (`maxlength: this.props.maxlength ?? this.props.max` для `type="number"` с `counterShow`).
- **`P3` (покрытие):** см. [code_review_InputDesignAbstract.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_InputDesignAbstract.md).
