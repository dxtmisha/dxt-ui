import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldFormInclude - Менеджер контекста формы поля`}),`
`,c.jsx(t.h1,{id:`класс-fieldforminclude`,children:`Класс FieldFormInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FieldFormInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` наследует `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` и связывает именованное поле с родительской формой `,c.jsx(t.code,{children:`Form`}),` через Vue `,c.jsx(t.code,{children:`provide`}),`/`,c.jsx(t.code,{children:`inject`}),` (`,c.jsx(t.code,{children:`FORM_NAME_ELEMENT`}),`). Он генерирует SSR-безопасный уникальный идентификатор элемента, регистрирует публичный API значения и валидации при создании, передаёт актуальные данные валидации в форму и идемпотентно снимает регистрацию при завершении области видимости или размонтировании компонента.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Ленивая активация (`,c.jsx(t.code,{children:`static is()`}),`)`]}),` — позволяет оркестраторам (`,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),`) создавать `,c.jsx(t.code,{children:`FieldFormInclude`}),` только при непустом `,c.jsx(t.code,{children:`props.name`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отсутствие накладных расходов вне формы`}),` — защищает `,c.jsx(t.code,{children:`inject()`}),` проверкой `,c.jsx(t.code,{children:`hasInjectionContext()`}),` и пропускает сборку `,c.jsx(t.code,{children:`getElement()`}),` и подписку `,c.jsx(t.code,{children:`onScopeDispose`}),`, если контекст родительской формы `,c.jsx(t.code,{children:`Form`}),` не предоставлен (без предупреждений Vue как внутри, так и вне `,c.jsx(t.code,{children:`setup()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Идемпотентная очистка жизненного цикла`}),` — автоматически удаляет регистрацию из родительской формы через `,c.jsx(t.code,{children:`onScopeDispose`}),` и `,c.jsx(t.code,{children:`onUnmounted`}),`, исключая повторные вызовы `,c.jsx(t.code,{children:`unregister()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-безопасная уникальная идентификация`}),` — задаёт `,c.jsx(t.code,{children:`id`}),` через `,c.jsx(t.code,{children:`getElementId()`}),` на базе `,c.jsx(t.code,{children:`ServerStorage`}),` / `,c.jsx(t.code,{children:`useId()`}),` для изолированного серверного рендеринга.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`статические-предикаты`,children:`Статические предикаты`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`FieldFormInclude.is(props?: Readonly<FieldAllProps>): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`props?.name`}),` задан и не пуст.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Получает контекст родительской формы `,c.jsx(t.code,{children:`FormElementRegistration`}),` (`,c.jsx(t.code,{children:`FORM_NAME_ELEMENT`}),`) при наличии активного контекста внедрения (`,c.jsx(t.code,{children:`hasInjectionContext()`}),`, т. е. внутри `,c.jsx(t.code,{children:`setup()`}),` или `,c.jsx(t.code,{children:`app.runWithContext()`}),`). При наличии контекста и `,c.jsx(t.code,{children:`props.name`}),` регистрирует дескриптор элемента и подписывает `,c.jsx(t.code,{children:`onScopeDispose(this.unregister)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Входные свойства поля только для чтения (используется `,c.jsx(t.code,{children:`props.name`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: () => FieldValueInclude`}),` — Ленивый геттер менеджера значения поля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validation: () => FieldValidationInclude`}),` — Ленивый геттер менеджера валидации поля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extra?: FunctionOr<Record<string, unknown>>`}),` — Необязательный объект или фабрика дополнительных полей для записи `,c.jsx(t.code,{children:`FormElementItem`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldFormInclude`}),` — Инициализированный экземпляр интеграции с формой.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldFormInclude } from '@dxtmisha/constructor'

const formItem = new FieldFormInclude(
  props,
  () => valueItem,
  () => validationItem
)
`})}),`
`,c.jsx(t.h3,{id:`операции-с-контекстом-формы`,children:`Операции с контекстом формы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement(): FormElementItem | undefined`}),` — Формирует `,c.jsx(t.code,{children:`{ id, name, data, ...value().expose(), ...validation().expose(), ...executeFunction(extra) }`}),` или возвращает `,c.jsx(t.code,{children:`undefined`}),`, если `,c.jsx(t.code,{children:`props.name`}),` отсутствует.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue<Value = unknown>(name: string): Value | undefined`}),` — Возвращает значение зарегистрированного соседнего поля родительской формы по имени `,c.jsx(t.code,{children:`name`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updateData(data?: FieldValidationItem, event?: InputEvent | Event): void`}),` — Передаёт обновлённые данные валидации и ввода в родительскую форму по идентификатору `,c.jsx(t.code,{children:`id`}),` текущего элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unregister(): void`}),` — Идемпотентно удаляет элемент из родительской формы, если он был зарегистрирован.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`хуки-жизненного-цикла`,children:`Хуки жизненного цикла`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onUnmounted(): void`}),` — Вызывает `,c.jsx(t.code,{children:`unregister()`}),` при размонтировании компонента.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`элемент-constructoritems`,children:`Элемент constructorItems`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getConstrItem(props, ...)`}),` — Возвращает запись `,c.jsx(t.code,{children:`constructorItems`}),`, создающую `,c.jsx(t.code,{children:`FieldFormInclude`}),` только когда он нужен компоненту.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`formelementitem`,children:`FormElementItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Уникальный идентификатор регистрации (`,c.jsx(t.code,{children:`FieldFormInclude.id`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Атрибут `,c.jsx(t.code,{children:`name`}),` поля, используемый как ключ данных формы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: FieldValidationItem<T>`}),` — Актуальные данные валидации и значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`FieldBasicExpose<T>`}),` — Унаследованные методы экспонирования значения и валидации (`,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`getValue`}),`, `,c.jsx(t.code,{children:`setValue`}),`, `,c.jsx(t.code,{children:`clear`}),`, `,c.jsx(t.code,{children:`isChanged`}),`, `,c.jsx(t.code,{children:`checkValidity`}),`, `,c.jsx(t.code,{children:`getValidationMessage`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`formelementregistration`,children:`FormElementRegistration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue: (name: string) => any`}),` — Возвращает значение зарегистрированного дочернего поля по имени.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`register: (element: FormElementItem<T>) => void`}),` — Регистрирует дескриптор дочернего элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unregister?: (id: string) => void`}),` — Опциональный коллбэк удаления дочернего элемента по `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updateData: (id: string, data?: FieldValidationItem<T>, event?: InputEvent) => void`}),` — Обновляет состояние валидации дочернего элемента и инициирует событие ввода формы.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldFormInclude`}),` лениво регистрируется через `,c.jsx(t.code,{children:`canCreate: () => FieldFormInclude.is(this.props)`}),` в компонентах `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SelectAbstract`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),`, `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuChip`}),` и `,c.jsx(t.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldEventInclude,
  FieldFormInclude,
  FieldValidationInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    event: {
      item: FieldEventInclude,
      parameters: () => [
        this.props,
        () => this.i('change'),
        () => this.i('value'),
        () => this.i('validation'),
        this.emits,
        () => this.callInstance('form', item => item)
      ]
    },
    form: {
      item: FieldFormInclude,
      canCreate: () => FieldFormInclude.is(this.props),
      parameters: () => [
        this.props,
        () => this.i('value'),
        () => this.i('validation')
      ]
    },
    validation: {
      item: FieldValidationInclude,
      parameters: () => [/* ... */]
    },
    value: {
      item: FieldValueInclude,
      parameters: () => [this.props]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};