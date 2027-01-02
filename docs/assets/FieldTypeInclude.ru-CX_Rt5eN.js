import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldTypeInclude - Определение типа ввода поля`}),`
`,c.jsx(t.h1,{id:`класс-fieldtypeinclude`,children:`Класс FieldTypeInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FieldTypeInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` вычисляет фактический тип ввода (`,c.jsx(t.code,{children:`FieldType`}),`) на основе свойств поля: переключает `,c.jsx(t.code,{children:`password`}),` на `,c.jsx(t.code,{children:`text`}),` при активной видимости пароля и нормализует неподдерживаемые или не заданные типы к `,c.jsx(t.code,{children:`text`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Переключение видимости пароля`}),` — динамически преобразует `,c.jsx(t.code,{children:`type="password"`}),` в `,c.jsx(t.code,{children:`'text'`}),` при активном состоянии `,c.jsx(t.code,{children:`FieldVisibilityInclude`}),` и возвращает `,c.jsx(t.code,{children:`'password'`}),` при скрытии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивое обращение по короткой схеме`}),` — вызывает необязательный колбэк `,c.jsx(t.code,{children:`visibility`}),` только при `,c.jsx(t.code,{children:`props.type === 'password'`}),`, не инициируя лишних зависимостей для остальных типов полей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная нормализация и фолбэк`}),` — приводит `,c.jsx(t.code,{children:`'checkbox'`}),`, `,c.jsx(t.code,{children:`'radio'`}),`, `,c.jsx(t.code,{children:`undefined`}),` и пустые строки к `,c.jsx(t.code,{children:`'text'`}),`, защищая текстовые конструкторы полей от некорректных нативных элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Лёгкий реактивный геттер`}),` — напрямую считывает `,c.jsx(t.code,{children:`props.type`}),` и `,c.jsx(t.code,{children:`visibility?.()?.item.value`}),` внутри стандартного TypeScript-геттера, бесшовно интегрируясь с реактивностью Vue без накладных расходов `,c.jsx(t.code,{children:`computed`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отсутствие runtime-зависимостей и SSR-изоморфность`}),` — использует исключительно `,c.jsx(t.code,{children:`import type`}),`, не обращается к браузерному DOM, гарантирует детерминированность в Node.js SSR и полный tree-shaking.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует класс вычисления типа ввода с неизменяемыми свойствами поля и необязательным ленивым колбэком для получения состояния видимости пароля.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Свойства поля с настроенным значением `,c.jsx(t.code,{children:`type`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`visibility?: () => FieldVisibilityInclude | undefined`}),` — Необязательный колбэк-геттер, возвращающий экземпляр `,c.jsx(t.code,{children:`FieldVisibilityInclude`}),` (или `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldTypeInclude`}),` — Инициализированный экземпляр класса определения типа ввода.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldTypeInclude, FieldVisibilityInclude } from '@dxtmisha/constructor'

const visibility = new FieldVisibilityInclude()
const fieldType = new FieldTypeInclude(
  { type: 'password' },
  () => visibility
)
`})}),`
`,c.jsx(t.h3,{id:`определение-типа`,children:`Определение типа`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get item(): FieldType`}),` — Возвращает вычисленный `,c.jsx(t.code,{children:`FieldType`}),`: `,c.jsx(t.code,{children:`'text'`}),`, если `,c.jsx(t.code,{children:`props.type`}),` равен `,c.jsx(t.code,{children:`'checkbox'`}),`, `,c.jsx(t.code,{children:`'radio'`}),`, пуст/не задан или равен `,c.jsx(t.code,{children:`'password'`}),` при активной видимости; иначе возвращает `,c.jsx(t.code,{children:`props.type`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`fieldtype`,children:`FieldType`}),`
`,c.jsxs(t.p,{children:[`Объединение поддерживаемых типов поля, экспортируемое из `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`'text' | 'search' | 'number' | 'number-format' | 'currency' | 'email' | 'password' | 'datetime' | 'date' | 'year-month' | 'time' | 'hour-minute' | 'tel' | 'url' | 'checkbox' | 'radio'`})}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldallprops-используемое-свойство`,children:`FieldAllProps (используемое свойство)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: FieldType`}),` — Заданный тип ввода, переданный в конструктор поля.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldTypeInclude`}),` регистрируется в `,c.jsx(t.code,{children:`Input`}),` через `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` и лениво используется в `,c.jsx(t.code,{children:`FieldAttributesInclude`}),`, `,c.jsx(t.code,{children:`FieldArrowInclude`}),` и `,c.jsx(t.code,{children:`MaskInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldAttributesInclude,
  FieldTypeInclude,
  FieldVisibilityInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    visibility: {
      item: FieldVisibilityInclude
    },
    type: {
      item: FieldTypeInclude,
      parameters: () => [
        this.props,
        () => this.i('visibility')
      ]
    },
    attributes: {
      item: FieldAttributesInclude,
      parameters: () => [
        this.props,
        () => this.i('type')
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};