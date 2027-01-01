import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/isElementVisible - Проверка видимости элемента`}),`
`,c.jsx(t.h1,{id:`iselementvisible`,children:c.jsx(t.code,{children:`isElementVisible`})}),`
`,c.jsx(t.p,{children:`Проверяет, является ли элемент видимым (не скрыт через CSS и находится в DOM).
Элемент может находиться за пределами экрана и при этом считаться видимым.`}),`
`,c.jsxs(t.p,{children:[`При поддержке в браузере функция использует нативный `,c.jsx(t.code,{children:`checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })`}),`. Иначе фолбэк проверяет вычисленные `,c.jsx(t.code,{children:`display`}),`, `,c.jsx(t.code,{children:`visibility`}),` и `,c.jsx(t.code,{children:`opacity`}),` самого элемента, доступные геометрические размеры и `,c.jsx(t.code,{children:`opacity: 0`}),` у обычных предков по `,c.jsx(t.code,{children:`parentElement`}),`. Положительная прозрачность предка, например `,c.jsx(t.code,{children:`0.5`}),`, сохраняет видимость. `,c.jsx(t.code,{children:`visibility: visible`}),` потомка может переопределять `,c.jsx(t.code,{children:`visibility: hidden`}),` предка, поэтому видимость предков безусловно не отсекается.`]}),`
`,c.jsxs(t.p,{children:[`Обход предков во фолбэке следует по `,c.jsx(t.code,{children:`parentElement`}),`. Назначение слотов и переходы через shadow-host остаются частью нативной браузерной проверки. Вне DOM-среды, без целевого элемента или для отключённого от DOM элемента возвращается `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelectors?: ElementOrString<E> | null`}),` — селектор, Element, Window (преобразуется в `,c.jsx(t.code,{children:`document.body`}),`) или null.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если элемент является видимым, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isElementVisible } from '@dxtmisha/functional-basic'

const div = document.createElement('div')
document.body.appendChild(div)
console.log(isElementVisible(div)) // true

div.style.display = 'none'
console.log(isElementVisible(div)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};