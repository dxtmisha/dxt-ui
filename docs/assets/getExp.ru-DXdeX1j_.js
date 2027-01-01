import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Поиск и RegExp/getExp - Создание регулярного выражения из строки с экранированием`}),`
`,c.jsx(n.h1,{id:`getexp`,children:c.jsx(n.code,{children:`getExp`})}),`
`,c.jsxs(n.p,{children:[`Утилита, создающая объект регулярного выражения `,c.jsx(n.code,{children:`RegExp`}),` из строки-шаблона, предварительно экранируя во входном значении все специальные символы регулярных выражений (такие как `,c.jsx(n.code,{children:`-`}),` `,c.jsx(n.code,{children:`.`}),` `,c.jsx(n.code,{children:`*`}),` `,c.jsx(n.code,{children:`+`}),` `,c.jsx(n.code,{children:`?`}),` `,c.jsx(n.code,{children:`^`}),` `,c.jsx(n.code,{children:`$`}),` `,c.jsx(n.code,{children:`{`}),` `,c.jsx(n.code,{children:`}`}),` `,c.jsx(n.code,{children:`(`}),` `,c.jsx(n.code,{children:`)`}),` `,c.jsx(n.code,{children:`|`}),` `,c.jsx(n.code,{children:`[`}),` `,c.jsx(n.code,{children:`]`}),` `,c.jsx(n.code,{children:`\\`}),` `,c.jsx(n.code,{children:`/`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Это необходимо, если искомая строка поступает от пользователя или содержит символы, которые могли бы сломать регулярное выражение. В функции также можно задать флаги регулярного выражения и шаблон, в который будет подставлена экранированная строка вместо метки `,c.jsx(n.code,{children:`:value`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Экранируется только `,c.jsx(n.code,{children:`value`}),`; `,c.jsx(n.code,{children:`pattern`}),` остаётся шаблоном регулярного выражения. Некорректные flags или pattern вызывают стандартный `,c.jsx(n.code,{children:`SyntaxError`}),` конструктора `,c.jsx(n.code,{children:`RegExp`}),`. Каждый вызов создаёт отдельный экземпляр.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — (опционально) Искомое значение, которое будет приведено к строке и экранировано.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`flags?: string`}),` — (опционально) Флаги регулярного выражения (например, `,c.jsx(n.code,{children:`'ig'`}),`). По умолчанию `,c.jsx(n.code,{children:`'ig'`}),` (игнорирование регистра и глобальный поиск).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pattern?: string`}),` — (опционально) Строка-шаблон регулярного выражения. По умолчанию просто `,c.jsx(n.code,{children:`':value'`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`RegExp`}),` — Объект регулярного выражения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getExp } from '@dxtmisha/functional-basic'

// Обычный поиск
const basicExpression = getExp('user.name')
console.log(basicExpression) // /user\\.name/gi  (точка экранирована)

// Поиск с пользовательским флагом и шаблоном (например, "начинается с")
const prefixExpression = getExp('query[1]', 'i', '^:value.*')
console.log(prefixExpression) // /^query\\[1\\].*/i
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};