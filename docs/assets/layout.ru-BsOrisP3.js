import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,d as r,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/wiki/styles/# Макетные утилиты`}),`
`,l.jsx(t.h1,{id:`макетные-утилиты`,children:`Макетные утилиты`}),`
`,l.jsx(t.p,{children:`Набор CSS-классов для организации пространственной структуры демонстрационных зон в Storybook и Wiki. Эти классы позволяют быстро создавать сетки, флекс-контейнеры и ограничивать ширину контента.`}),`
`,l.jsxs(t.p,{children:[`Все классы имеют префикс `,l.jsx(t.code,{children:`.wiki-storybook-`}),`.`]}),`
`,l.jsx(t.h2,{id:`контейнер`,children:`Контейнер`}),`
`,l.jsxs(t.p,{children:[`Класс `,l.jsx(t.code,{children:`.wiki-storybook-container`}),` инициализирует контейнер типа `,l.jsx(t.code,{children:`inline-size`}),`. Это позволяет вложенным элементам использовать `,l.jsx(t.code,{children:`@container`}),` запросы.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-container">
  <!-- Контент, реагирующий на ширину этого контейнера -->
</div>
`})}),`
`,l.jsx(t.h2,{id:`сетка`,children:`Сетка`}),`
`,l.jsxs(t.p,{children:[`Класс `,l.jsx(t.code,{children:`.wiki-storybook-group`}),` создает CSS Grid контейнер с 12 колонками и стандартным отступом `,l.jsx(t.code,{children:`8px`}),`.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-group">
  <div class="wiki-storybook-item wiki-storybook-item--squared--xs">Span XS</div>
  <div class="wiki-storybook-item wiki-storybook-item--squared--xs">Span XS</div>
  <div class="wiki-storybook-item wiki-storybook-item--squared--sm">Span SM</div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-group`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`Span XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`Span XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--sm`,children:`Span SM`})]})}),`
`,l.jsx(t.h2,{id:`флекс-слои`,children:`Флекс-слои`}),`
`,l.jsx(t.p,{children:`Утилиты для быстрого выравнивания элементов по горизонтали или вертикали.`}),`
`,l.jsx(t.h3,{id:`стандартный-flex`,children:`Стандартный Flex`}),`
`,l.jsxs(t.p,{children:[`Класс `,l.jsx(t.code,{children:`.wiki-storybook-flex`}),` — горизонтальный стек с переносом и отступом `,l.jsx(t.code,{children:`8px`}),`.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-flex">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(t.h3,{id:`центрирование-flex-center`,children:`Центрирование (Flex Center)`}),`
`,l.jsxs(t.p,{children:[`Класс `,l.jsx(t.code,{children:`.wiki-storybook-flex-center`}),` выравнивает контент строго по центру.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-center">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-center`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(t.h3,{id:`выравнивание-по-центру-flex-align-center`,children:`Выравнивание по центру (Flex Align Center)`}),`
`,l.jsxs(t.p,{children:[`Класс `,l.jsx(t.code,{children:`.wiki-storybook-flex-align-center`}),` выравнивает элементы по горизонтали с центрированием по вертикали.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-align-center">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-align-center`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(t.h3,{id:`вертикальный-стек-flex-column`,children:`Вертикальный стек (Flex Column)`}),`
`,l.jsxs(t.p,{children:[`Класс `,l.jsx(t.code,{children:`.wiki-storybook-flex-column`}),` располагает элементы вертикально с отступом `,l.jsx(t.code,{children:`16px`}),`.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-column">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-column`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})})]})}function c(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{c as default};