import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getElementId - Получение или назначение ID элемента`}),`
`,c.jsx(t.h1,{id:`getelementid`,children:c.jsx(t.code,{children:`getElementId`})}),`
`,c.jsxs(t.p,{children:[`Возвращает `,c.jsx(t.code,{children:`id`}),` указанного DOM-элемента. Если элемент существует, но у него нет атрибута `,c.jsx(t.code,{children:`id`}),`, функция автоматически сгенерирует уникальный идентификатор, назначит его элементу и вернет. При передаче объекта `,c.jsx(t.code,{children:`Window`}),` идентификатор получается или назначается для `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Также функция позволяет опционально добавить CSS-селектор к возвращаемой строке, чтобы сразу использовать результат как готовый составной селектор (например, `,c.jsx(t.code,{children:`"#id-123456 .child-class"`}),`).`]}),`
`,c.jsxs(t.p,{children:[`В этом CSS-режиме через `,c.jsx(t.code,{children:`CSS.escape`}),` экранируется только ID элемента; суффикс селектора сохраняется. Вызов без суффикса возвращает исходный ID без изменений для DOM- и ARIA-связей.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — DOM-элемент, объект `,c.jsx(t.code,{children:`Window`}),`, селектор или `,c.jsx(t.code,{children:`null`}),`, для которого нужно получить/назначить ID.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector?: string`}),` — Опциональная строка, которая будет добавлена к возвращаемому значению (например, псевдоклассы или селекторы потомков).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — Строка с ID элемента, либо строка сгенерированного ID, если элемент не найден.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getElementId } from '@dxtmisha/functional-basic'

// У элемента нет ID
const div = document.createElement('div')
console.log(div.id) // ''

const id = getElementId(div)
console.log(id) // Например: 'id-100000'
console.log(div.id) // 'id-100000' (назначился автоматически)

// Использование дополнительного селектора
const selector = getElementId(div, ' > span.active')
console.log(selector) // '#id-100000 > span.active'
`})}),`
`,c.jsx(t.h2,{id:`initgetelementid`,children:c.jsx(t.code,{children:`initGetElementId`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует функцию для работы в SSR-окружении пользовательским слушателем генерации ID (`,c.jsx(t.code,{children:`newListener: () => string | number | Undefined`}),`). Это необходимо для обеспечения синхронности генерируемых ID между сервером и клиентом. Если слушатель не зарегистрирован, используется изолированный счетчик через `,c.jsx(t.code,{children:`ServerStorage`}),` (`,c.jsx(t.code,{children:`id-100000`}),`).`]}),`
`,c.jsxs(t.p,{children:[`При использовании `,c.jsx(t.strong,{children:`Vue 3.5+`}),` рекомендуется использовать встроенную функцию `,c.jsx(t.code,{children:`useId()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useId } from 'vue'
import { initGetElementId, resetGetElementId } from '@dxtmisha/functional-basic'

// Инициализация (например, в плагине или в корневом компоненте)
initGetElementId(() => useId())

// Сброс слушателя при необходимости (например, в тестах)
resetGetElementId()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};