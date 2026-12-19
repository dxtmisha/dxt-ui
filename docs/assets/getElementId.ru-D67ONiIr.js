import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/getElementId - Получение или назначение ID элемента`}),`
`,c.jsx(n.h1,{id:`getelementid`,children:c.jsx(n.code,{children:`getElementId`})}),`
`,c.jsxs(n.p,{children:[`Возвращает `,c.jsx(n.code,{children:`id`}),` указанного DOM-элемента. Если элемент существует, но у него нет атрибута `,c.jsx(n.code,{children:`id`}),`, функция автоматически сгенерирует уникальный идентификатор, назначит его элементу и вернет. При передаче объекта `,c.jsx(n.code,{children:`Window`}),` идентификатор получается или назначается для `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Также функция позволяет опционально добавить CSS-селектор к возвращаемой строке, чтобы сразу использовать результат как готовый составной селектор (например, `,c.jsx(n.code,{children:`"#id-123456 .child-class"`}),`).`]}),`
`,c.jsxs(n.p,{children:[`В этом CSS-режиме через `,c.jsx(n.code,{children:`CSS.escape`}),` экранируется только ID элемента; суффикс селектора сохраняется. Вызов без суффикса возвращает исходный ID без изменений для DOM- и ARIA-связей.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — DOM-элемент, объект `,c.jsx(n.code,{children:`Window`}),`, селектор или `,c.jsx(n.code,{children:`null`}),`, для которого нужно получить/назначить ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector?: string`}),` — Опциональная строка, которая будет добавлена к возвращаемому значению (например, псевдоклассы или селекторы потомков).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — Строка с ID элемента, либо строка сгенерированного ID, если элемент не найден.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getElementId } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`initgetelementid`,children:c.jsx(n.code,{children:`initGetElementId`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует функцию для работы в SSR-окружении пользовательским слушателем генерации ID (`,c.jsx(n.code,{children:`newListener: () => string | number | Undefined`}),`). Это необходимо для обеспечения синхронности генерируемых ID между сервером и клиентом. Если слушатель не зарегистрирован, используется изолированный счетчик через `,c.jsx(n.code,{children:`ServerStorage`}),` (`,c.jsx(n.code,{children:`id-100000`}),`).`]}),`
`,c.jsxs(n.p,{children:[`При использовании `,c.jsx(n.strong,{children:`Vue 3.5+`}),` рекомендуется использовать встроенную функцию `,c.jsx(n.code,{children:`useId()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useId } from 'vue'
import { initGetElementId, resetGetElementId } from '@dxtmisha/functional-basic'

// Инициализация (например, в плагине или в корневом компоненте)
initGetElementId(() => useId())

// Сброс слушателя при необходимости (например, в тестах)
resetGetElementId()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};