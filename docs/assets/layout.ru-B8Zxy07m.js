import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{d as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/wiki/styles/# Макетные утилиты`}),`
`,l.jsx(n.h1,{id:`макетные-утилиты`,children:`Макетные утилиты`}),`
`,l.jsx(n.p,{children:`Набор CSS-классов для организации пространственной структуры демонстрационных зон в Storybook и Wiki. Эти классы позволяют быстро создавать сетки, флекс-контейнеры и ограничивать ширину контента.`}),`
`,l.jsxs(n.p,{children:[`Все классы имеют префикс `,l.jsx(n.code,{children:`.wiki-storybook-`}),`.`]}),`
`,l.jsx(n.h2,{id:`контейнер`,children:`Контейнер`}),`
`,l.jsxs(n.p,{children:[`Класс `,l.jsx(n.code,{children:`.wiki-storybook-container`}),` инициализирует контейнер типа `,l.jsx(n.code,{children:`inline-size`}),`. Это позволяет вложенным элементам использовать `,l.jsx(n.code,{children:`@container`}),` запросы.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-container">
  <!-- Контент, реагирующий на ширину этого контейнера -->
</div>
`})}),`
`,l.jsx(n.h2,{id:`сетка`,children:`Сетка`}),`
`,l.jsxs(n.p,{children:[`Класс `,l.jsx(n.code,{children:`.wiki-storybook-group`}),` создает CSS Grid контейнер с 12 колонками и стандартным отступом `,l.jsx(n.code,{children:`8px`}),`.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-group">
  <div class="wiki-storybook-item wiki-storybook-item--squared--xs">Span XS</div>
  <div class="wiki-storybook-item wiki-storybook-item--squared--xs">Span XS</div>
  <div class="wiki-storybook-item wiki-storybook-item--squared--sm">Span SM</div>
</div>
`})}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-group`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`Span XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`Span XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--sm`,children:`Span SM`})]})}),`
`,l.jsx(n.h2,{id:`флекс-слои`,children:`Флекс-слои`}),`
`,l.jsx(n.p,{children:`Утилиты для быстрого выравнивания элементов по горизонтали или вертикали.`}),`
`,l.jsx(n.h3,{id:`стандартный-flex`,children:`Стандартный Flex`}),`
`,l.jsxs(n.p,{children:[`Класс `,l.jsx(n.code,{children:`.wiki-storybook-flex`}),` — горизонтальный стек с переносом и отступом `,l.jsx(n.code,{children:`8px`}),`.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-flex">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-flex`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(n.h3,{id:`центрирование-flex-center`,children:`Центрирование (Flex Center)`}),`
`,l.jsxs(n.p,{children:[`Класс `,l.jsx(n.code,{children:`.wiki-storybook-flex-center`}),` выравнивает контент строго по центру.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-center">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-center`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(n.h3,{id:`выравнивание-по-центру-flex-align-center`,children:`Выравнивание по центру (Flex Align Center)`}),`
`,l.jsxs(n.p,{children:[`Класс `,l.jsx(n.code,{children:`.wiki-storybook-flex-align-center`}),` выравнивает элементы по горизонтали с центрированием по вертикали.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-align-center">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-align-center`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(n.h3,{id:`вертикальный-стек-flex-column`,children:`Вертикальный стек (Flex Column)`}),`
`,l.jsxs(n.p,{children:[`Класс `,l.jsx(n.code,{children:`.wiki-storybook-flex-column`}),` располагает элементы вертикально с отступом `,l.jsx(n.code,{children:`16px`}),`.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-column">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-column`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};