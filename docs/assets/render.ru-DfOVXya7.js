import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/render - Рендеринг компонентов с ключами`}),`
`,c.jsx(t.h1,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsxs(t.p,{children:[`Обёртка над функцией Vue `,c.jsx(t.code,{children:`h`}),` (hyperscript), которая автоматически формирует ключи компонентов из стабильных идентификаторов.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: Parameters<typeof h>[0]`}),` — Имя, тег или определение компонента для рендеринга.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: T`}),` — Свойства, передаваемые компоненту.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`children?: RawChildren | RawSlots`}),` — Дочерние элементы или слоты компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: string`}),` — Необязательный индекс или идентификатор, используемый для генерации ключа.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`VNode`}),` — Отрендеренный виртуальный узел.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { render } from '@dxtmisha/functional'

// Рендерит div с автоматически сгенерированным ключом
const vnode = render('div', { class: 'container' }, 'Привет, мир')
// key => 'div'

// Рендерит компонент с определенным индексом для генерации ключа
const item = render('my-component', { data: itemData }, null, 'item-1')
// key => 'my-component.item-1'
`})}),`
`,c.jsx(t.h3,{id:`генерация-ключа`,children:`Генерация ключа`}),`
`,c.jsxs(t.p,{children:[`Явный `,c.jsx(t.code,{children:`props.key`}),` сохраняется. Если он отсутствует, ключ формируется из следующих идентификаторов по порядку: строковое имя компонента записывается без точки в начале, остальные идентификаторы добавляются через точку:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`name`})}),` — если `,c.jsx(t.code,{children:`name`}),` является строкой.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`.index`})}),` — из четвёртого аргумента `,c.jsx(t.code,{children:`render`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`.props.index`})}),` — если передан строкой.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`.props.id`})}),` — если ID указан в `,c.jsx(t.code,{children:`props`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`CSS-классы не влияют на автоматически сформированный ключ, поэтому их смена сохраняет DOM-узел и состояние компонента. Намеренное изменение явного `,c.jsx(t.code,{children:`props.key`}),` по-прежнему может заменить узел. Для соседних элементов списка передавайте уникальные стабильные ключи или идентификаторы: само имя компонента не гарантирует уникальность.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};