import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,d as r,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/wiki/styles/# Layout Utilities`}),`
`,l.jsx(t.h1,{id:`layout-utilities`,children:`Layout Utilities`}),`
`,l.jsx(t.p,{children:`A set of CSS classes for organizing the spatial structure of demonstration areas within Storybook and Wiki. These classes allow you to quickly create grids, flex containers, and restrict content width.`}),`
`,l.jsxs(t.p,{children:[`All classes use the `,l.jsx(t.code,{children:`.wiki-storybook-`}),` prefix.`]}),`
`,l.jsx(t.h2,{id:`container`,children:`Container`}),`
`,l.jsxs(t.p,{children:[`The `,l.jsx(t.code,{children:`.wiki-storybook-container`}),` class initializes an `,l.jsx(t.code,{children:`inline-size`}),` container. This allows child elements to utilize `,l.jsx(t.code,{children:`@container`}),` queries.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-container">
  <!-- Content that reacts to the width of this container -->
</div>
`})}),`
`,l.jsx(t.h2,{id:`grid`,children:`Grid`}),`
`,l.jsxs(t.p,{children:[`The `,l.jsx(t.code,{children:`.wiki-storybook-group`}),` class creates a CSS Grid container with 12 columns and a standard `,l.jsx(t.code,{children:`8px`}),` gap.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-group">
  <div class="wiki-storybook-item wiki-storybook-item--squared--xs">Span XS</div>
  <div class="wiki-storybook-item wiki-storybook-item--squared--xs">Span XS</div>
  <div class="wiki-storybook-item wiki-storybook-item--squared--sm">Span SM</div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-group`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`Span XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`Span XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--squared--sm`,children:`Span SM`})]})}),`
`,l.jsx(t.h2,{id:`flex-layouts`,children:`Flex Layouts`}),`
`,l.jsx(t.p,{children:`Utilities for quickly aligning elements horizontally or vertically.`}),`
`,l.jsx(t.h3,{id:`standard-flex`,children:`Standard Flex`}),`
`,l.jsxs(t.p,{children:[`The `,l.jsx(t.code,{children:`.wiki-storybook-flex`}),` class — a horizontal stack with wrapping and an `,l.jsx(t.code,{children:`8px`}),` gap.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-flex">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(t.h3,{id:`centering-flex-center`,children:`Centering (Flex Center)`}),`
`,l.jsxs(t.p,{children:[`The `,l.jsx(t.code,{children:`.wiki-storybook-flex-center`}),` class aligns content perfectly at the center.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-center">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-center`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(t.h3,{id:`vertical-alignment-flex-align-center`,children:`Vertical Alignment (Flex Align Center)`}),`
`,l.jsxs(t.p,{children:[`The `,l.jsx(t.code,{children:`.wiki-storybook-flex-align-center`}),` class aligns elements horizontally with centered vertical alignment.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-align-center">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-align-center`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})}),`
`,l.jsx(t.h3,{id:`vertical-stack-flex-column`,children:`Vertical Stack (Flex Column)`}),`
`,l.jsxs(t.p,{children:[`The `,l.jsx(t.code,{children:`.wiki-storybook-flex-column`}),` class arranges elements vertically with a `,l.jsx(t.code,{children:`16px`}),` gap.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-flex-column">
    <div class="wiki-storybook-item">1</div>
    <div class="wiki-storybook-item">2</div>
    <div class="wiki-storybook-item">3</div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-column`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`1`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`2`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding`,children:`3`})]})})]})}function c(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{c as default};