import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/FieldPatternInclude - Резолвер паттернов регулярных выражений`}),`
`,c.jsx(n.h1,{id:`класс-fieldpatterninclude`,children:`Класс FieldPatternInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FieldPatternInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` вычисляет строку регулярного выражения для HTML-атрибута `,c.jsx(n.code,{children:`pattern`}),` полей ввода. Он возвращает явно заданный `,c.jsx(n.code,{children:`props.pattern`}),`, а при его отсутствии подставляет встроенный шаблон по умолчанию для типов `,c.jsx(n.code,{children:`email`}),` и `,c.jsx(n.code,{children:`password`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Приоритет пользовательского паттерна`}),` — возвращает `,c.jsx(n.code,{children:`props.pattern`}),` напрямую при наличии непустого пользовательского значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Встроенные шаблоны по умолчанию`}),` — предоставляет HTML5-паттерны для `,c.jsx(n.code,{children:`type="email"`}),` (`,c.jsx(n.code,{children:`'[^@\\s]+@[^@\\s]{2,}\\.[\\w]{2,}'`}),`) и `,c.jsx(n.code,{children:`type="password"`}),` (`,c.jsx(n.code,{children:`'[^\\x00-\\x1F\\x7F]+'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасный поиск без утечек прототипа`}),` — проверяет собственные ключи словаря через `,c.jsx(n.code,{children:`hasKey()`}),`, исключая возврат методов `,c.jsx(n.code,{children:`Object.prototype`}),` (например, `,c.jsx(n.code,{children:`'toString'`}),` или `,c.jsx(n.code,{children:`'constructor'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Без состояния и SSR-изоморфен`}),` — читает значения из реактивных `,c.jsx(n.code,{children:`Readonly<FieldAllProps>`}),` без обращений к DOM и побочных эффектов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует резолвер паттернов входными свойствами поля только для чтения.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Свойства поля с `,c.jsx(n.code,{children:`pattern`}),` и `,c.jsx(n.code,{children:`type`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldPatternInclude`}),` — Инициализированный экземпляр резолвера паттернов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldPatternInclude } from '@dxtmisha/constructor'

const patternItem = new FieldPatternInclude({ type: 'email' })
// patternItem.item === '[^@\\\\s]+@[^@\\\\s]{2,}\\\\.[\\\\w]{2,}'
`})}),`
`,c.jsx(n.h3,{id:`вычисляемый-паттерн`,children:`Вычисляемый паттерн`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get item(): string | undefined`}),` — Возвращает `,c.jsx(n.code,{children:`props.pattern`}),`, если он не пуст; иначе возвращает встроенный паттерн для `,c.jsx(n.code,{children:`props.type`}),` (`,c.jsx(n.code,{children:`'email'`}),` или `,c.jsx(n.code,{children:`'password'`}),`), либо `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`fieldpatternprops`,children:`FieldPatternProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pattern?: string`}),` — Явная строка регулярного выражения для HTML5-валидации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldPatternInclude`}),` регистрируется в `,c.jsx(n.code,{children:`Input`}),` через `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` и используется в `,c.jsx(n.code,{children:`FieldAttributesInclude`}),` при сборке атрибутов `,c.jsx(n.code,{children:`<input>`}),` и нативной валидации:`]}),`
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