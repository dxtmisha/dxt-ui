import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldChangeInclude - Отслеживание изменения поля`}),`
`,c.jsx(t.h1,{id:`класс-fieldchangeinclude`,children:`Класс FieldChangeInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FieldChangeInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` отслеживает, было ли значение поля изменено пользователем или изначально предзаполнено. Используется в `,c.jsx(t.code,{children:`FieldValidationInclude`}),` и `,c.jsx(t.code,{children:`FieldEventInclude`}),` для управления моментом отображения сообщений валидации, чтобы нетронутые поля не показывали ошибки `,c.jsx(t.code,{children:`required`}),` раньше времени.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Точное определение начального состояния`}),` — проверяет `,c.jsx(t.code,{children:`props?.value`}),` и `,c.jsx(t.code,{children:`props?.modelValue`}),` через `,c.jsx(t.code,{children:`isFilledOrNumber`}),`: предзаполненные значения (включая `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`'0'`}),`, `,c.jsx(t.code,{children:`true`}),` и непустые массивы/объекты) сразу помечаются как `,c.jsx(t.code,{children:`true`}),`, а пустые коллекции (`,c.jsx(t.code,{children:`[]`}),`, `,c.jsx(t.code,{children:`{}`}),`), пробельные строки, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` и `,c.jsx(t.code,{children:`NaN`}),` остаются в состоянии `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Реактивное состояние Vue (`,c.jsx(t.code,{children:`item`}),`)`]}),` — хранит флаг в `,c.jsx(t.code,{children:`Ref<boolean>`}),`, обеспечивая автоматическое обновление `,c.jsx(t.code,{children:`FieldValidationInclude`}),` и шаблонов при изменении состояния.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Идемпотентная фиксация (`,c.jsx(t.code,{children:`to()`}),`)`]}),` — переводит состояние в `,c.jsx(t.code,{children:`true`}),` только если оно ещё `,c.jsx(t.code,{children:`false`}),`, исключая лишние реактивные записи при повторных событиях blur или input.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Опциональные неизменяемые свойства`}),` — безопасно принимает `,c.jsx(t.code,{children:`props?: Readonly<FieldAllProps>`}),` без мутации входных данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфность`}),` — опирается исключительно на реактивность Vue и `,c.jsx(t.code,{children:`isFilledOrNumber`}),` без обращений к браузерному DOM.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует трекер состояния изменения, устанавливая `,c.jsx(t.code,{children:`item.value`}),` в `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`props?.value`}),` или `,c.jsx(t.code,{children:`props?.modelValue`}),` заполнены по правилам `,c.jsx(t.code,{children:`isFilledOrNumber`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: Readonly<FieldAllProps>`}),` — Необязательные неизменяемые свойства поля с начальными `,c.jsx(t.code,{children:`value`}),` или `,c.jsx(t.code,{children:`modelValue`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldChangeInclude`}),` — Инициализированный экземпляр трекера изменения.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldChangeInclude } from '@dxtmisha/constructor'

const pristine = new FieldChangeInclude({ modelValue: [] })
pristine.is() // false

const prefilled = new FieldChangeInclude({ modelValue: 0 })
prefilled.is() // true
`})}),`
`,c.jsx(t.h3,{id:`управление-состоянием`,children:`Управление состоянием`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если поле помечено как изменённое, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(change: boolean): void`}),` — Явно устанавливает `,c.jsx(t.code,{children:`item.value`}),` в переданное булево состояние.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(): void`}),` — Помечает поле как изменённое (`,c.jsx(t.code,{children:`true`}),`), если текущее значение `,c.jsx(t.code,{children:`item.value`}),` равно `,c.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly item: Ref<boolean>`}),` — Реактивный Vue `,c.jsx(t.code,{children:`Ref`}),`, хранящий текущее состояние изменения.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldChangeInclude`}),` регистрируется в оркестраторах полей (`,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),`, `,c.jsx(t.code,{children:`SliderField`}),`) через `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` и передаётся в `,c.jsx(t.code,{children:`FieldEventInclude`}),` и `,c.jsx(t.code,{children:`FieldValidationInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};