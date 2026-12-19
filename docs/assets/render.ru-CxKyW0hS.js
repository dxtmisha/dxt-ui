import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/render - Рендеринг компонентов с ключами`}),`
`,c.jsx(n.h1,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsxs(n.p,{children:[`Обёртка над функцией Vue `,c.jsx(n.code,{children:`h`}),` (hyperscript), которая автоматически формирует ключи компонентов из стабильных идентификаторов.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: Parameters<typeof h>[0]`}),` — Имя, тег или определение компонента для рендеринга.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: T`}),` — Свойства, передаваемые компоненту.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: RawChildren | RawSlots`}),` — Дочерние элементы или слоты компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: string`}),` — Необязательный индекс или идентификатор, используемый для генерации ключа.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`VNode`}),` — Отрендеренный виртуальный узел.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { render } from '@dxtmisha/functional'

// Рендерит div с автоматически сгенерированным ключом
const vnode = render('div', { class: 'container' }, 'Привет, мир')
// key => 'div'

// Рендерит компонент с определенным индексом для генерации ключа
const item = render('my-component', { data: itemData }, null, 'item-1')
// key => 'my-component.item-1'
`})}),`
`,c.jsx(n.h3,{id:`генерация-ключа`,children:`Генерация ключа`}),`
`,c.jsxs(n.p,{children:[`Явный `,c.jsx(n.code,{children:`props.key`}),` сохраняется. Если он отсутствует, ключ формируется из следующих идентификаторов по порядку: строковое имя компонента записывается без точки в начале, остальные идентификаторы добавляются через точку:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`name`})}),` — если `,c.jsx(n.code,{children:`name`}),` является строкой.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`.index`})}),` — из четвёртого аргумента `,c.jsx(n.code,{children:`render`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`.props.index`})}),` — если передан строкой.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`.props.id`})}),` — если ID указан в `,c.jsx(n.code,{children:`props`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`CSS-классы не влияют на автоматически сформированный ключ, поэтому их смена сохраняет DOM-узел и состояние компонента. Намеренное изменение явного `,c.jsx(n.code,{children:`props.key`}),` по-прежнему может заменить узел. Для соседних элементов списка передавайте уникальные стабильные ключи или идентификаторы: само имя компонента не гарантирует уникальность.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};