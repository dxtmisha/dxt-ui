import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{d as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/wiki/styles/# Layout Utilities`}),`
`,l.jsx(n.h1,{id:`layout-utilities`,children:`Layout Utilities`}),`
`,l.jsx(n.p,{children:`A set of CSS classes for organizing the spatial structure of demonstration areas within Storybook and Wiki. These classes allow you to quickly create grids, flex containers, and restrict content width.`}),`
`,l.jsxs(n.p,{children:[`All classes use the `,l.jsx(n.code,{children:`.wiki-storybook-`}),` prefix.`]}),`
`,l.jsx(n.h2,{id:`container`,children:`Container`}),`
`,l.jsxs(n.p,{children:[`The `,l.jsx(n.code,{children:`.wiki-storybook-container`}),` class initializes an `,l.jsx(n.code,{children:`inline-size`}),` container. This allows child elements to utilize `,l.jsx(n.code,{children:`@container`}),` queries.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-container">
  <!-- Content that reacts to the width of this container -->
</div>
`})}),`
`,l.jsx(n.h2,{id:`grid`,children:`Grid`}),`
`,l.jsxs(n.p,{children:[`The `,l.jsx(n.code,{children:`.wiki-storybook-group`}),` class creates a CSS Grid container with 12 columns and a standard `,l.jsx(n.code,{children:`8px`}),` gap.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-group">
  <div class="wiki-storybook-item wiki-storybook-item--squared--xs">Span XS</div>
  <div class="wiki-storybook-item wiki-storybook-item--squared--xs">Span XS</div>
  <div class="wiki-storybook-item wiki-storybook-item--squared--sm">Span SM</div>
</div>
`})}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-group`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`Span XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`Span XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--sm`,children:`Span SM`})]})}),`
`,l.jsx(n.h2,{id:`flex-layouts`,children:`Flex Layouts`}),`
`,l.jsx(n.p,{children:`Utilities for quickly aligning elements horizontally or vertically.`}),`
`,l.jsx(n.h3,{id:`standard-flex`,children:`Standard Flex`}),`
`,l.jsxs(n.p,{children:[`The `,l.jsx(n.code,{children:`.wiki-storybook-flex`}),` class — a horizontal stack with wrapping and an `,l.jsx(n.code,{children:`8px`}),` gap.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-flex">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-flex`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(n.h3,{id:`centering-flex-center`,children:`Centering (Flex Center)`}),`
`,l.jsxs(n.p,{children:[`The `,l.jsx(n.code,{children:`.wiki-storybook-flex-center`}),` class aligns content perfectly at the center.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-center">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-center`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(n.h3,{id:`vertical-alignment-flex-align-center`,children:`Vertical Alignment (Flex Align Center)`}),`
`,l.jsxs(n.p,{children:[`The `,l.jsx(n.code,{children:`.wiki-storybook-flex-align-center`}),` class aligns elements horizontally with centered vertical alignment.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-align-center">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-align-center`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(n.h3,{id:`vertical-stack-flex-column`,children:`Vertical Stack (Flex Column)`}),`
`,l.jsxs(n.p,{children:[`The `,l.jsx(n.code,{children:`.wiki-storybook-flex-column`}),` class arranges elements vertically with a `,l.jsx(n.code,{children:`16px`}),` gap.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-column">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-column`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};