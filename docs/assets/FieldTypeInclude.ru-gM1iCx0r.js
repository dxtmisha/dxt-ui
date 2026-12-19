import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/FieldTypeInclude - Определение типа ввода поля`}),`
`,c.jsx(n.h1,{id:`класс-fieldtypeinclude`,children:`Класс FieldTypeInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FieldTypeInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` вычисляет фактический тип ввода (`,c.jsx(n.code,{children:`FieldType`}),`) на основе свойств поля: переключает `,c.jsx(n.code,{children:`password`}),` на `,c.jsx(n.code,{children:`text`}),` при активной видимости пароля и нормализует неподдерживаемые или не заданные типы к `,c.jsx(n.code,{children:`text`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Переключение видимости пароля`}),` — динамически преобразует `,c.jsx(n.code,{children:`type="password"`}),` в `,c.jsx(n.code,{children:`'text'`}),` при активном состоянии `,c.jsx(n.code,{children:`FieldVisibilityInclude`}),` и возвращает `,c.jsx(n.code,{children:`'password'`}),` при скрытии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивое обращение по короткой схеме`}),` — вызывает необязательный колбэк `,c.jsx(n.code,{children:`visibility`}),` только при `,c.jsx(n.code,{children:`props.type === 'password'`}),`, не инициируя лишних зависимостей для остальных типов полей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная нормализация и фолбэк`}),` — приводит `,c.jsx(n.code,{children:`'checkbox'`}),`, `,c.jsx(n.code,{children:`'radio'`}),`, `,c.jsx(n.code,{children:`undefined`}),` и пустые строки к `,c.jsx(n.code,{children:`'text'`}),`, защищая текстовые конструкторы полей от некорректных нативных элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Лёгкий реактивный геттер`}),` — напрямую считывает `,c.jsx(n.code,{children:`props.type`}),` и `,c.jsx(n.code,{children:`visibility?.()?.item.value`}),` внутри стандартного TypeScript-геттера, бесшовно интегрируясь с реактивностью Vue без накладных расходов `,c.jsx(n.code,{children:`computed`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отсутствие runtime-зависимостей и SSR-изоморфность`}),` — использует исключительно `,c.jsx(n.code,{children:`import type`}),`, не обращается к браузерному DOM, гарантирует детерминированность в Node.js SSR и полный tree-shaking.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует класс вычисления типа ввода с неизменяемыми свойствами поля и необязательным ленивым колбэком для получения состояния видимости пароля.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Свойства поля с настроенным значением `,c.jsx(n.code,{children:`type`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`visibility?: () => FieldVisibilityInclude | undefined`}),` — Необязательный колбэк-геттер, возвращающий экземпляр `,c.jsx(n.code,{children:`FieldVisibilityInclude`}),` (или `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldTypeInclude`}),` — Инициализированный экземпляр класса определения типа ввода.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldTypeInclude, FieldVisibilityInclude } from '@dxtmisha/constructor'

const visibility = new FieldVisibilityInclude()
const fieldType = new FieldTypeInclude(
  { type: 'password' },
  () => visibility
)
`})}),`
`,c.jsx(n.h3,{id:`определение-типа`,children:`Определение типа`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get item(): FieldType`}),` — Возвращает вычисленный `,c.jsx(n.code,{children:`FieldType`}),`: `,c.jsx(n.code,{children:`'text'`}),`, если `,c.jsx(n.code,{children:`props.type`}),` равен `,c.jsx(n.code,{children:`'checkbox'`}),`, `,c.jsx(n.code,{children:`'radio'`}),`, пуст/не задан или равен `,c.jsx(n.code,{children:`'password'`}),` при активной видимости; иначе возвращает `,c.jsx(n.code,{children:`props.type`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`fieldtype`,children:`FieldType`}),`
`,c.jsxs(n.p,{children:[`Объединение поддерживаемых типов поля, экспортируемое из `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`'text' | 'search' | 'number' | 'number-format' | 'currency' | 'email' | 'password' | 'datetime' | 'date' | 'year-month' | 'time' | 'hour-minute' | 'tel' | 'url' | 'checkbox' | 'radio'`})}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldallprops-используемое-свойство`,children:`FieldAllProps (используемое свойство)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: FieldType`}),` — Заданный тип ввода, переданный в конструктор поля.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldTypeInclude`}),` регистрируется в `,c.jsx(n.code,{children:`Input`}),` через `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` и лениво используется в `,c.jsx(n.code,{children:`FieldAttributesInclude`}),`, `,c.jsx(n.code,{children:`FieldArrowInclude`}),` и `,c.jsx(n.code,{children:`MaskInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};