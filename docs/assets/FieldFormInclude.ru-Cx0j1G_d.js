import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldFormInclude - Менеджер контекста формы поля`}),`
`,c.jsx(n.h1,{id:`класс-fieldforminclude`,children:`Класс FieldFormInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FieldFormInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` наследует `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` и связывает именованное поле с родительской формой `,c.jsx(n.code,{children:`Form`}),` через Vue `,c.jsx(n.code,{children:`provide`}),`/`,c.jsx(n.code,{children:`inject`}),` (`,c.jsx(n.code,{children:`FORM_NAME_ELEMENT`}),`). Он генерирует SSR-безопасный уникальный идентификатор элемента, регистрирует публичный API значения и валидации при создании, передаёт актуальные данные валидации в форму и идемпотентно снимает регистрацию при завершении области видимости или размонтировании компонента.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Ленивая активация (`,c.jsx(n.code,{children:`static is()`}),`)`]}),` — позволяет оркестраторам (`,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),`) создавать `,c.jsx(n.code,{children:`FieldFormInclude`}),` только при непустом `,c.jsx(n.code,{children:`props.name`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отсутствие накладных расходов вне формы`}),` — защищает `,c.jsx(n.code,{children:`inject()`}),` проверкой `,c.jsx(n.code,{children:`hasInjectionContext()`}),` и пропускает сборку `,c.jsx(n.code,{children:`getElement()`}),` и подписку `,c.jsx(n.code,{children:`onScopeDispose`}),`, если контекст родительской формы `,c.jsx(n.code,{children:`Form`}),` не предоставлен (без предупреждений Vue как внутри, так и вне `,c.jsx(n.code,{children:`setup()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Идемпотентная очистка жизненного цикла`}),` — автоматически удаляет регистрацию из родительской формы через `,c.jsx(n.code,{children:`onScopeDispose`}),` и `,c.jsx(n.code,{children:`onUnmounted`}),`, исключая повторные вызовы `,c.jsx(n.code,{children:`unregister()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-безопасная уникальная идентификация`}),` — задаёт `,c.jsx(n.code,{children:`id`}),` через `,c.jsx(n.code,{children:`getElementId()`}),` на базе `,c.jsx(n.code,{children:`ServerStorage`}),` / `,c.jsx(n.code,{children:`useId()`}),` для изолированного серверного рендеринга.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`статические-предикаты`,children:`Статические предикаты`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`FieldFormInclude.is(props?: Readonly<FieldAllProps>): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`props?.name`}),` задан и не пуст.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Получает контекст родительской формы `,c.jsx(n.code,{children:`FormElementRegistration`}),` (`,c.jsx(n.code,{children:`FORM_NAME_ELEMENT`}),`) при наличии активного контекста внедрения (`,c.jsx(n.code,{children:`hasInjectionContext()`}),`, т. е. внутри `,c.jsx(n.code,{children:`setup()`}),` или `,c.jsx(n.code,{children:`app.runWithContext()`}),`). При наличии контекста и `,c.jsx(n.code,{children:`props.name`}),` регистрирует дескриптор элемента и подписывает `,c.jsx(n.code,{children:`onScopeDispose(this.unregister)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Входные свойства поля только для чтения (используется `,c.jsx(n.code,{children:`props.name`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: () => FieldValueInclude`}),` — Ленивый геттер менеджера значения поля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validation: () => FieldValidationInclude`}),` — Ленивый геттер менеджера валидации поля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extra?: FunctionOr<Record<string, unknown>>`}),` — Необязательный объект или фабрика дополнительных полей для записи `,c.jsx(n.code,{children:`FormElementItem`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldFormInclude`}),` — Инициализированный экземпляр интеграции с формой.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldFormInclude } from '@dxtmisha/constructor'

const formItem = new FieldFormInclude(
  props,
  () => valueItem,
  () => validationItem
)
`})}),`
`,c.jsx(n.h3,{id:`операции-с-контекстом-формы`,children:`Операции с контекстом формы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement(): FormElementItem | undefined`}),` — Формирует `,c.jsx(n.code,{children:`{ id, name, data, ...value().expose(), ...validation().expose(), ...executeFunction(extra) }`}),` или возвращает `,c.jsx(n.code,{children:`undefined`}),`, если `,c.jsx(n.code,{children:`props.name`}),` отсутствует.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue<Value = unknown>(name: string): Value | undefined`}),` — Возвращает значение зарегистрированного соседнего поля родительской формы по имени `,c.jsx(n.code,{children:`name`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updateData(data?: FieldValidationItem, event?: InputEvent | Event): void`}),` — Передаёт обновлённые данные валидации и ввода в родительскую форму по идентификатору `,c.jsx(n.code,{children:`id`}),` текущего элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unregister(): void`}),` — Идемпотентно удаляет элемент из родительской формы, если он был зарегистрирован.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`хуки-жизненного-цикла`,children:`Хуки жизненного цикла`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onUnmounted(): void`}),` — Вызывает `,c.jsx(n.code,{children:`unregister()`}),` при размонтировании компонента.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`элемент-constructoritems`,children:`Элемент constructorItems`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getConstrItem(props, ...)`}),` — Возвращает запись `,c.jsx(n.code,{children:`constructorItems`}),`, создающую `,c.jsx(n.code,{children:`FieldFormInclude`}),` только когда он нужен компоненту.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`formelementitem`,children:`FormElementItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Уникальный идентификатор регистрации (`,c.jsx(n.code,{children:`FieldFormInclude.id`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Атрибут `,c.jsx(n.code,{children:`name`}),` поля, используемый как ключ данных формы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: FieldValidationItem<T>`}),` — Актуальные данные валидации и значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`FieldBasicExpose<T>`}),` — Унаследованные методы экспонирования значения и валидации (`,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`getValue`}),`, `,c.jsx(n.code,{children:`setValue`}),`, `,c.jsx(n.code,{children:`clear`}),`, `,c.jsx(n.code,{children:`isChanged`}),`, `,c.jsx(n.code,{children:`checkValidity`}),`, `,c.jsx(n.code,{children:`getValidationMessage`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`formelementregistration`,children:`FormElementRegistration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue: (name: string) => any`}),` — Возвращает значение зарегистрированного дочернего поля по имени.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`register: (element: FormElementItem<T>) => void`}),` — Регистрирует дескриптор дочернего элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unregister?: (id: string) => void`}),` — Опциональный коллбэк удаления дочернего элемента по `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updateData: (id: string, data?: FieldValidationItem<T>, event?: InputEvent) => void`}),` — Обновляет состояние валидации дочернего элемента и инициирует событие ввода формы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldFormInclude`}),` лениво регистрируется через `,c.jsx(n.code,{children:`canCreate: () => FieldFormInclude.is(this.props)`}),` в компонентах `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SelectAbstract`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),`, `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuChip`}),` и `,c.jsx(n.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};