# Код-ревью: `StepsInclude.ts`

## 1. Резюме и оценка качества

- **Оценка**: **A (92/100) -> A (98/100)**
- **Файл**: [StepsInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/StepsInclude.ts)
- **Назначение**: Класс подключения (`ComponentIncludeAbstract`) для встраивания компонента `Steps` в родительские конструкторы через свойство `stepsAttrs`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Корректно наследует `ComponentIncludeAbstract`, сохраняет родительский контракт конструктора без сужения типов, использует статический предикат `StepsInclude.is()`. |
| Dependencies & Usages | A | Минимальные импорты (`ComponentIncludeAbstract` + `import type`), циклических зависимостей нет. |
| Modernity vs Legacy | A | Обобщённая параметризация `<Props, PropsExtra>` соответствует эталонным классам (`BarsInclude`, `CarouselPaginationInclude`). |
| Component / Class / Hook Design | A | `static is()` согласован с `override get is()`; порядок `protected`-свойств алфавитный. |
| Security | A | Сырых DOM-операций и небезопасной обработки данных нет. |
| Accessibility & ARIA | N/A | Делегируется встроенному компоненту `Steps`. |
| SSR & Isomorphism | A | Полностью изоморфен, без браузерных API. |
| Memory Safety | A | `hasInitElement = false`, собственных подписок и ссылок на DOM нет. |
| Bugs & Edge Cases | A | Безопасная обработка `undefined` в `StepsInclude.is(props)` и `this.getProps()`. |
| Unit Tests | F | Файл `packages/constructor/src/constructors/Steps/__tests__/StepsInclude.test.ts` отсутствует. |
| Project Rules | A | Полный двуязычный TSDoc с `@template`, `@param`, `@returns`, без `any` и сокращений. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`StepsInclude.ts:7-50`** — **`P2`, Typing Ergonomics / Class Ordering / TSDoc**:
   - **Причина**:
     - Класс не принимал обобщённые параметры `<Props, PropsExtra>` (в отличие от `BarsInclude` и `CarouselPaginationInclude`), что затрудняло его расширение в дочерних конструкторах с расширенными `Props`.
     - Сигнатура `static is(props?: StepsPropsInclude)` не принимала `Readonly<StepsPropsInclude>` явно.
     - Защищённые свойства шли не в алфавитном порядке (`name`, `propsAttrsName`, `hasInitElement` вместо `hasInitElement`, `name`, `propsAttrsName`).
     - У геттера `override get is(): boolean` отсутствовал многострочный двуязычный TSDoc с тегом `@returns`.
   - **Исправление**: Добавлены параметры типа по умолчанию `<Props extends StepsPropsInclude = StepsPropsInclude, PropsExtra extends StepsProps = StepsProps>`, расширен параметр `static is` до `Readonly<StepsPropsInclude>`, свойства отсортированы по алфавиту, оформлен полный TSDoc.
   ```diff
   -export class StepsInclude extends ComponentIncludeAbstract<
   -  StepsPropsInclude,
   -  StepsProps,
   -  StepsExpose,
   -  StepsSlots
   -> {
   -  static is(props?: StepsPropsInclude): boolean {
   +export class StepsInclude<
   +  Props extends StepsPropsInclude = StepsPropsInclude,
   +  PropsExtra extends StepsProps = StepsProps
   +> extends ComponentIncludeAbstract<
   +    Props,
   +    PropsExtra,
   +    StepsExpose,
   +    StepsSlots
   +  > {
   +  static is(props?: Readonly<StepsPropsInclude>): boolean {
        return Boolean(props?.stepsAttrs)
      }
   
   -  /** Component sub-name / Имя субкомпонента */
   -  protected override readonly name = 'steps'
   -  /** Property name with raw attributes / Имя свойства с атрибутами */
   -  protected override readonly propsAttrsName = 'stepsAttrs'
      /** The element reference is not needed / Ссылка на элемент не нужна */
      protected override readonly hasInitElement = false
   +  /** Component sub-name / Имя субкомпонента */
   +  protected override readonly name = 'steps'
   +  /** Property name with raw attributes / Имя свойства с атрибутами */
   +  protected override readonly propsAttrsName = 'stepsAttrs'
   ```
   - **Проверка**: Полная обратная совместимость за счёт значений дженериков по умолчанию; общая проверка типов/линтера выполняется централизованно оркестратором.

## 3. Детальные замечания и баги (P0–P3)

1. **`P3` — Отсутствие проксирования `StepsExpose` при `hasInitElement = false`** (`StepsInclude.ts:34`):
   - **Описание**: Из-за `hasInitElement = false` и отсутствия `exposeItems` вызовы `stepsInclude.getElement()` всегда возвращают `undefined`, а `stepsInclude.expose` — пустой объект `{}` (несмотря на передачу `StepsExpose` третьим дженериком `ComponentIncludeAbstract`). Для чисто декларативного встраивания через `stepsAttrs` это допустимо (аналогично `CalendarInclude`), но если родительскому конструктору потребуется программно вызывать `next()`/`previous()`/`setCurrent()`, потребуется включить `hasInitElement = true` и определить `exposeItems`.

2. **`P3` — Отсутствуют тесты `StepsInclude.test.ts`** (`packages/constructor/src/constructors/Steps/__tests__/`):
   - **Описание**: Добавить тесты на `StepsInclude.is()`, `render()` при наличии/отсутствии `stepsAttrs`, слияние `extra` и `stepsAttrs`.
