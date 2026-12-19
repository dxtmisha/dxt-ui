import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/FieldChangeInclude - Отслеживание изменения поля`}),`
`,c.jsx(n.h1,{id:`класс-fieldchangeinclude`,children:`Класс FieldChangeInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FieldChangeInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` отслеживает, было ли значение поля изменено пользователем или изначально предзаполнено. Используется в `,c.jsx(n.code,{children:`FieldValidationInclude`}),` и `,c.jsx(n.code,{children:`FieldEventInclude`}),` для управления моментом отображения сообщений валидации, чтобы нетронутые поля не показывали ошибки `,c.jsx(n.code,{children:`required`}),` раньше времени.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Точное определение начального состояния`}),` — проверяет `,c.jsx(n.code,{children:`props?.value`}),` и `,c.jsx(n.code,{children:`props?.modelValue`}),` через `,c.jsx(n.code,{children:`isFilledOrNumber`}),`: предзаполненные значения (включая `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`'0'`}),`, `,c.jsx(n.code,{children:`true`}),` и непустые массивы/объекты) сразу помечаются как `,c.jsx(n.code,{children:`true`}),`, а пустые коллекции (`,c.jsx(n.code,{children:`[]`}),`, `,c.jsx(n.code,{children:`{}`}),`), пробельные строки, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` и `,c.jsx(n.code,{children:`NaN`}),` остаются в состоянии `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Реактивное состояние Vue (`,c.jsx(n.code,{children:`item`}),`)`]}),` — хранит флаг в `,c.jsx(n.code,{children:`Ref<boolean>`}),`, обеспечивая автоматическое обновление `,c.jsx(n.code,{children:`FieldValidationInclude`}),` и шаблонов при изменении состояния.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Идемпотентная фиксация (`,c.jsx(n.code,{children:`to()`}),`)`]}),` — переводит состояние в `,c.jsx(n.code,{children:`true`}),` только если оно ещё `,c.jsx(n.code,{children:`false`}),`, исключая лишние реактивные записи при повторных событиях blur или input.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Опциональные неизменяемые свойства`}),` — безопасно принимает `,c.jsx(n.code,{children:`props?: Readonly<FieldAllProps>`}),` без мутации входных данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфность`}),` — опирается исключительно на реактивность Vue и `,c.jsx(n.code,{children:`isFilledOrNumber`}),` без обращений к браузерному DOM.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует трекер состояния изменения, устанавливая `,c.jsx(n.code,{children:`item.value`}),` в `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`props?.value`}),` или `,c.jsx(n.code,{children:`props?.modelValue`}),` заполнены по правилам `,c.jsx(n.code,{children:`isFilledOrNumber`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: Readonly<FieldAllProps>`}),` — Необязательные неизменяемые свойства поля с начальными `,c.jsx(n.code,{children:`value`}),` или `,c.jsx(n.code,{children:`modelValue`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldChangeInclude`}),` — Инициализированный экземпляр трекера изменения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldChangeInclude } from '@dxtmisha/constructor'

const pristine = new FieldChangeInclude({ modelValue: [] })
pristine.is() // false

const prefilled = new FieldChangeInclude({ modelValue: 0 })
prefilled.is() // true
`})}),`
`,c.jsx(n.h3,{id:`управление-состоянием`,children:`Управление состоянием`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если поле помечено как изменённое, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(change: boolean): void`}),` — Явно устанавливает `,c.jsx(n.code,{children:`item.value`}),` в переданное булево состояние.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(): void`}),` — Помечает поле как изменённое (`,c.jsx(n.code,{children:`true`}),`), если текущее значение `,c.jsx(n.code,{children:`item.value`}),` равно `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly item: Ref<boolean>`}),` — Реактивный Vue `,c.jsx(n.code,{children:`Ref`}),`, хранящий текущее состояние изменения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldChangeInclude`}),` регистрируется в оркестраторах полей (`,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),`, `,c.jsx(n.code,{children:`SliderField`}),`) через `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` и передаётся в `,c.jsx(n.code,{children:`FieldEventInclude`}),` и `,c.jsx(n.code,{children:`FieldValidationInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldChangeInclude,
  FieldEventInclude,
  FieldValidationInclude
} from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    change: {
      item: FieldChangeInclude,
      parameters: () => [this.props]
    },
    event: {
      item: FieldEventInclude,
      parameters: () => [
        this.props,
        () => this.i('change'),
        () => this.i('value'),
        () => this.i('validation'),
        this.emits
      ]
    },
    validation: {
      item: FieldValidationInclude,
      parameters: () => [
        this.props,
        () => this.i('attributes'),
        () => this.i('value'),
        () => this.i('change')
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};