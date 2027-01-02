import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldInputModeInclude - Резолвер inputmode и autocomplete`}),`
`,c.jsx(t.h1,{id:`класс-fieldinputmodeinclude`,children:`Класс FieldInputModeInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FieldInputModeInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` вычисляет значения HTML-атрибутов `,c.jsx(t.code,{children:`inputmode`}),` (тип виртуальной клавиатуры) и `,c.jsx(t.code,{children:`autocomplete`}),` на основе свойств поля и `,c.jsx(t.code,{children:`FieldType`}),`. Явно переданные свойства (`,c.jsx(t.code,{children:`props.inputMode`}),` и `,c.jsx(t.code,{children:`props.autocomplete`}),`) всегда имеют приоритет над значениями по умолчанию для типа поля.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Выбор виртуальной клавиатуры (`,c.jsx(t.code,{children:`item`}),`)`]}),` — автоматически сопоставляет `,c.jsx(t.code,{children:`search`}),`, числовые и временные типы (`,c.jsx(t.code,{children:`numeric`}),`), форматированные числа и валюту (`,c.jsx(t.code,{children:`decimal`}),`), `,c.jsx(t.code,{children:`tel`}),`, `,c.jsx(t.code,{children:`url`}),` и `,c.jsx(t.code,{children:`email`}),` со стандартными значениями `,c.jsx(t.code,{children:`inputmode`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Разумные значения `,c.jsx(t.code,{children:`autocomplete`})]}),` — включает подсказки браузера для `,c.jsx(t.code,{children:`email`}),`, `,c.jsx(t.code,{children:`tel`}),`, `,c.jsx(t.code,{children:`url`}),` и `,c.jsx(t.code,{children:`password`}),` (`,c.jsx(t.code,{children:`'new-password'`}),`) и отключает лишнее автозаполнение (`,c.jsx(t.code,{children:`'off'`}),`) для поиска, форматированных чисел, валюты и полей даты/времени.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Приоритет пользовательских пропсов`}),` — сохраняет любое непустое значение `,c.jsx(t.code,{children:`props.inputMode`}),` или `,c.jsx(t.code,{children:`props.autocomplete`}),`, переданное извне.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Без состояния и SSR-изоморфен`}),` — читает значения напрямую из реактивных `,c.jsx(t.code,{children:`Readonly<FieldAllProps>`}),` без обращений к DOM и побочных эффектов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует резолвер входными свойствами поля только для чтения.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Свойства поля с `,c.jsx(t.code,{children:`type`}),`, `,c.jsx(t.code,{children:`inputMode`}),` и `,c.jsx(t.code,{children:`autocomplete`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldInputModeInclude`}),` — Инициализированный экземпляр резолвера режима ввода.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldInputModeInclude } from '@dxtmisha/constructor'

const inputMode = new FieldInputModeInclude({ type: 'currency' })
// inputMode.item === 'decimal'
// inputMode.autocomplete === 'off'
`})}),`
`,c.jsx(t.h3,{id:`вычисляемые-атрибуты`,children:`Вычисляемые атрибуты`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get item(): string | undefined`}),` — Возвращает `,c.jsx(t.code,{children:`props.inputMode`}),`, если он не пуст; иначе сопоставляет `,c.jsx(t.code,{children:`props.type`}),` со значениями `,c.jsx(t.code,{children:`'search'`}),`, `,c.jsx(t.code,{children:`'numeric'`}),`, `,c.jsx(t.code,{children:`'decimal'`}),`, `,c.jsx(t.code,{children:`'tel'`}),`, `,c.jsx(t.code,{children:`'url'`}),`, `,c.jsx(t.code,{children:`'email'`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get autocomplete(): string | undefined`}),` — Возвращает `,c.jsx(t.code,{children:`props.autocomplete`}),`, если он не пуст; иначе сопоставляет `,c.jsx(t.code,{children:`props.type`}),` со значениями `,c.jsx(t.code,{children:`'off'`}),`, `,c.jsx(t.code,{children:`'email'`}),`, `,c.jsx(t.code,{children:`'new-password'`}),`, `,c.jsx(t.code,{children:`'tel'`}),`, `,c.jsx(t.code,{children:`'url'`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`fielduxprops`,children:`FieldUxProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputMode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url' | string`}),` — Явное переопределение типа виртуальной клавиатуры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`autocomplete?: string`}),` — Явное переопределение подсказки автозаполнения браузера.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldInputModeInclude`}),` регистрируется в `,c.jsx(t.code,{children:`Input`}),` и `,c.jsx(t.code,{children:`InputSearch`}),` через `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` и используется в `,c.jsx(t.code,{children:`FieldAttributesInclude`}),` при сборке атрибутов `,c.jsx(t.code,{children:`<input>`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldAttributesInclude,
  FieldInputModeInclude,
  FieldPatternInclude,
  FieldTypeInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    attributes: {
      item: FieldAttributesInclude,
      parameters: () => [
        this.props,
        () => this.i('type'),
        () => this.i('pattern'),
        () => this.i('inputMode')
      ]
    },
    inputMode: {
      item: FieldInputModeInclude,
      parameters: () => [this.props]
    },
    pattern: {
      item: FieldPatternInclude,
      parameters: () => [this.props]
    },
    type: {
      item: FieldTypeInclude,
      parameters: () => [this.props]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};