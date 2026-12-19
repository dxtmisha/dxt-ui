import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/isElementVisible - Проверка видимости элемента`}),`
`,c.jsx(n.h1,{id:`iselementvisible`,children:c.jsx(n.code,{children:`isElementVisible`})}),`
`,c.jsx(n.p,{children:`Проверяет, является ли элемент видимым (не скрыт через CSS и находится в DOM).
Элемент может находиться за пределами экрана и при этом считаться видимым.`}),`
`,c.jsxs(n.p,{children:[`При поддержке в браузере функция использует нативный `,c.jsx(n.code,{children:`checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })`}),`. Иначе фолбэк проверяет вычисленные `,c.jsx(n.code,{children:`display`}),`, `,c.jsx(n.code,{children:`visibility`}),` и `,c.jsx(n.code,{children:`opacity`}),` самого элемента, доступные геометрические размеры и `,c.jsx(n.code,{children:`opacity: 0`}),` у обычных предков по `,c.jsx(n.code,{children:`parentElement`}),`. Положительная прозрачность предка, например `,c.jsx(n.code,{children:`0.5`}),`, сохраняет видимость. `,c.jsx(n.code,{children:`visibility: visible`}),` потомка может переопределять `,c.jsx(n.code,{children:`visibility: hidden`}),` предка, поэтому видимость предков безусловно не отсекается.`]}),`
`,c.jsxs(n.p,{children:[`Обход предков во фолбэке следует по `,c.jsx(n.code,{children:`parentElement`}),`. Назначение слотов и переходы через shadow-host остаются частью нативной браузерной проверки. Вне DOM-среды, без целевого элемента или для отключённого от DOM элемента возвращается `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — селектор, Element, Window (преобразуется в `,c.jsx(n.code,{children:`document.body`}),`) или null.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если элемент является видимым, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isElementVisible } from '@dxtmisha/functional-basic'

const div = document.createElement('div')
document.body.appendChild(div)
console.log(isElementVisible(div)) // true

div.style.display = 'none'
console.log(isElementVisible(div)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};