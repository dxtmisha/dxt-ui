import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldPatternInclude - Резолвер паттернов регулярных выражений`}),`
`,c.jsx(t.h1,{id:`класс-fieldpatterninclude`,children:`Класс FieldPatternInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FieldPatternInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` вычисляет строку регулярного выражения для HTML-атрибута `,c.jsx(t.code,{children:`pattern`}),` полей ввода. Он возвращает явно заданный `,c.jsx(t.code,{children:`props.pattern`}),`, а при его отсутствии подставляет встроенный шаблон по умолчанию для типов `,c.jsx(t.code,{children:`email`}),` и `,c.jsx(t.code,{children:`password`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Приоритет пользовательского паттерна`}),` — возвращает `,c.jsx(t.code,{children:`props.pattern`}),` напрямую при наличии непустого пользовательского значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Встроенные шаблоны по умолчанию`}),` — предоставляет HTML5-паттерны для `,c.jsx(t.code,{children:`type="email"`}),` (`,c.jsx(t.code,{children:`'[^@\\s]+@[^@\\s]{2,}\\.[\\w]{2,}'`}),`) и `,c.jsx(t.code,{children:`type="password"`}),` (`,c.jsx(t.code,{children:`'[^\\x00-\\x1F\\x7F]+'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасный поиск без утечек прототипа`}),` — проверяет собственные ключи словаря через `,c.jsx(t.code,{children:`hasKey()`}),`, исключая возврат методов `,c.jsx(t.code,{children:`Object.prototype`}),` (например, `,c.jsx(t.code,{children:`'toString'`}),` или `,c.jsx(t.code,{children:`'constructor'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Без состояния и SSR-изоморфен`}),` — читает значения из реактивных `,c.jsx(t.code,{children:`Readonly<FieldAllProps>`}),` без обращений к DOM и побочных эффектов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует резолвер паттернов входными свойствами поля только для чтения.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Свойства поля с `,c.jsx(t.code,{children:`pattern`}),` и `,c.jsx(t.code,{children:`type`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldPatternInclude`}),` — Инициализированный экземпляр резолвера паттернов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldPatternInclude } from '@dxtmisha/constructor'

const patternItem = new FieldPatternInclude({ type: 'email' })
// patternItem.item === '[^@\\\\s]+@[^@\\\\s]{2,}\\\\.[\\\\w]{2,}'
`})}),`
`,c.jsx(t.h3,{id:`вычисляемый-паттерн`,children:`Вычисляемый паттерн`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get item(): string | undefined`}),` — Возвращает `,c.jsx(t.code,{children:`props.pattern`}),`, если он не пуст; иначе возвращает встроенный паттерн для `,c.jsx(t.code,{children:`props.type`}),` (`,c.jsx(t.code,{children:`'email'`}),` или `,c.jsx(t.code,{children:`'password'`}),`), либо `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`fieldpatternprops`,children:`FieldPatternProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pattern?: string`}),` — Явная строка регулярного выражения для HTML5-валидации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-в-оркестраторах`,children:`Архитектура интеграции в оркестраторах`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldPatternInclude`}),` регистрируется в `,c.jsx(t.code,{children:`Input`}),` через `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` и используется в `,c.jsx(t.code,{children:`FieldAttributesInclude`}),` при сборке атрибутов `,c.jsx(t.code,{children:`<input>`}),` и нативной валидации:`]}),`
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