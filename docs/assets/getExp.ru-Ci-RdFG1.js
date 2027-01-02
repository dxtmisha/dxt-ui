import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Поиск и RegExp/getExp - Создание регулярного выражения из строки с экранированием`}),`
`,c.jsx(t.h1,{id:`getexp`,children:c.jsx(t.code,{children:`getExp`})}),`
`,c.jsxs(t.p,{children:[`Утилита, создающая объект регулярного выражения `,c.jsx(t.code,{children:`RegExp`}),` из строки-шаблона, предварительно экранируя во входном значении все специальные символы регулярных выражений (такие как `,c.jsx(t.code,{children:`-`}),` `,c.jsx(t.code,{children:`.`}),` `,c.jsx(t.code,{children:`*`}),` `,c.jsx(t.code,{children:`+`}),` `,c.jsx(t.code,{children:`?`}),` `,c.jsx(t.code,{children:`^`}),` `,c.jsx(t.code,{children:`$`}),` `,c.jsx(t.code,{children:`{`}),` `,c.jsx(t.code,{children:`}`}),` `,c.jsx(t.code,{children:`(`}),` `,c.jsx(t.code,{children:`)`}),` `,c.jsx(t.code,{children:`|`}),` `,c.jsx(t.code,{children:`[`}),` `,c.jsx(t.code,{children:`]`}),` `,c.jsx(t.code,{children:`\\`}),` `,c.jsx(t.code,{children:`/`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Это необходимо, если искомая строка поступает от пользователя или содержит символы, которые могли бы сломать регулярное выражение. В функции также можно задать флаги регулярного выражения и шаблон, в который будет подставлена экранированная строка вместо метки `,c.jsx(t.code,{children:`:value`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Экранируется только `,c.jsx(t.code,{children:`value`}),`; `,c.jsx(t.code,{children:`pattern`}),` остаётся шаблоном регулярного выражения. Некорректные flags или pattern вызывают стандартный `,c.jsx(t.code,{children:`SyntaxError`}),` конструктора `,c.jsx(t.code,{children:`RegExp`}),`. Каждый вызов создаёт отдельный экземпляр.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — (опционально) Искомое значение, которое будет приведено к строке и экранировано.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`flags?: string`}),` — (опционально) Флаги регулярного выражения (например, `,c.jsx(t.code,{children:`'ig'`}),`). По умолчанию `,c.jsx(t.code,{children:`'ig'`}),` (игнорирование регистра и глобальный поиск).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pattern?: string`}),` — (опционально) Строка-шаблон регулярного выражения. По умолчанию просто `,c.jsx(t.code,{children:`':value'`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`RegExp`}),` — Объект регулярного выражения.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getExp } from '@dxtmisha/functional-basic'

// Обычный поиск
const basicExpression = getExp('user.name')
console.log(basicExpression) // /user\\.name/gi  (точка экранирована)

// Поиск с пользовательским флагом и шаблоном (например, "начинается с")
const prefixExpression = getExp('query[1]', 'i', '^:value.*')
console.log(prefixExpression) // /^query\\[1\\].*/i
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};