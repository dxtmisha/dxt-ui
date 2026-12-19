import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/FieldInputModeInclude - Резолвер inputmode и autocomplete`}),`
`,c.jsx(n.h1,{id:`класс-fieldinputmodeinclude`,children:`Класс FieldInputModeInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FieldInputModeInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` вычисляет значения HTML-атрибутов `,c.jsx(n.code,{children:`inputmode`}),` (тип виртуальной клавиатуры) и `,c.jsx(n.code,{children:`autocomplete`}),` на основе свойств поля и `,c.jsx(n.code,{children:`FieldType`}),`. Явно переданные свойства (`,c.jsx(n.code,{children:`props.inputMode`}),` и `,c.jsx(n.code,{children:`props.autocomplete`}),`) всегда имеют приоритет над значениями по умолчанию для типа поля.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Выбор виртуальной клавиатуры (`,c.jsx(n.code,{children:`item`}),`)`]}),` — автоматически сопоставляет `,c.jsx(n.code,{children:`search`}),`, числовые и временные типы (`,c.jsx(n.code,{children:`numeric`}),`), форматированные числа и валюту (`,c.jsx(n.code,{children:`decimal`}),`), `,c.jsx(n.code,{children:`tel`}),`, `,c.jsx(n.code,{children:`url`}),` и `,c.jsx(n.code,{children:`email`}),` со стандартными значениями `,c.jsx(n.code,{children:`inputmode`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Разумные значения `,c.jsx(n.code,{children:`autocomplete`})]}),` — включает подсказки браузера для `,c.jsx(n.code,{children:`email`}),`, `,c.jsx(n.code,{children:`tel`}),`, `,c.jsx(n.code,{children:`url`}),` и `,c.jsx(n.code,{children:`password`}),` (`,c.jsx(n.code,{children:`'new-password'`}),`) и отключает лишнее автозаполнение (`,c.jsx(n.code,{children:`'off'`}),`) для поиска, форматированных чисел, валюты и полей даты/времени.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Приоритет пользовательских пропсов`}),` — сохраняет любое непустое значение `,c.jsx(n.code,{children:`props.inputMode`}),` или `,c.jsx(n.code,{children:`props.autocomplete`}),`, переданное извне.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Без состояния и SSR-изоморфен`}),` — читает значения напрямую из реактивных `,c.jsx(n.code,{children:`Readonly<FieldAllProps>`}),` без обращений к DOM и побочных эффектов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует резолвер входными свойствами поля только для чтения.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Свойства поля с `,c.jsx(n.code,{children:`type`}),`, `,c.jsx(n.code,{children:`inputMode`}),` и `,c.jsx(n.code,{children:`autocomplete`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldInputModeInclude`}),` — Инициализированный экземпляр резолвера режима ввода.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldInputModeInclude } from '@dxtmisha/constructor'

const inputMode = new FieldInputModeInclude({ type: 'currency' })
// inputMode.item === 'decimal'
// inputMode.autocomplete === 'off'
`})}),`
`,c.jsx(n.h3,{id:`вычисляемые-атрибуты`,children:`Вычисляемые атрибуты`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get item(): string | undefined`}),` — Возвращает `,c.jsx(n.code,{children:`props.inputMode`}),`, если он не пуст; иначе сопоставляет `,c.jsx(n.code,{children:`props.type`}),` со значениями `,c.jsx(n.code,{children:`'search'`}),`, `,c.jsx(n.code,{children:`'numeric'`}),`, `,c.jsx(n.code,{children:`'decimal'`}),`, `,c.jsx(n.code,{children:`'tel'`}),`, `,c.jsx(n.code,{children:`'url'`}),`, `,c.jsx(n.code,{children:`'email'`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get autocomplete(): string | undefined`}),` — Возвращает `,c.jsx(n.code,{children:`props.autocomplete`}),`, если он не пуст; иначе сопоставляет `,c.jsx(n.code,{children:`props.type`}),` со значениями `,c.jsx(n.code,{children:`'off'`}),`, `,c.jsx(n.code,{children:`'email'`}),`, `,c.jsx(n.code,{children:`'new-password'`}),`, `,c.jsx(n.code,{children:`'tel'`}),`, `,c.jsx(n.code,{children:`'url'`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`fielduxprops`,children:`FieldUxProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputMode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url' | string`}),` — Явное переопределение типа виртуальной клавиатуры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`autocomplete?: string`}),` — Явное переопределение подсказки автозаполнения браузера.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldInputModeInclude`}),` регистрируется в `,c.jsx(n.code,{children:`Input`}),` и `,c.jsx(n.code,{children:`InputSearch`}),` через `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` и используется в `,c.jsx(n.code,{children:`FieldAttributesInclude`}),` при сборке атрибутов `,c.jsx(n.code,{children:`<input>`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};