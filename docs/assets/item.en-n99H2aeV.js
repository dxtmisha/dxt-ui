import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,d as r,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/wiki/styles/# Item Containers`}),`
`,l.jsx(t.h1,{id:`item-containers`,children:`Item Containers`}),`
`,l.jsxs(t.p,{children:[`The `,l.jsx(t.code,{children:`.wiki-storybook-item`}),` class is a versatile container for demonstrating components. It provides standard rounding, borders, and aspect ratio management.`]}),`
`,l.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,l.jsxs(t.p,{children:[`By default, an element has a `,l.jsx(t.strong,{children:`1:1`}),` aspect ratio and a maximum width of `,l.jsx(t.strong,{children:`1080px`}),`.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-item">
  <!-- Content -->
</div>
`})}),`
`,l.jsx(r,{children:l.jsx(`div`,{class:`wiki-storybook-item`,children:l.jsx(t.p,{children:`1:1 Element`})})}),`
`,l.jsx(t.h2,{id:`internal-labels`,children:`Internal Labels`}),`
`,l.jsxs(t.p,{children:[`The `,l.jsx(t.code,{children:`.wiki-storybook-item__label`}),` element is used for subtitles or notes. By default, it is positioned in the top-left corner.`]}),`
`,l.jsx(t.h3,{id:`label-positioning-options`,children:`Label positioning options:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsx(t.li,{children:`Default: Absolute positioning overlaying the content.`}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item__label--static`}),`: Standard static positioning (standard text block).`]}),`
`]}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-column`,children:[l.jsxs(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--compact`,children:[l.jsx(`div`,{class:`wiki-storybook-item__label`,children:`Overlay Label`}),l.jsx(`div`,{class:`wiki-storybook-dummy--size--sm wiki-storybook-dummy--color--blue`})]}),l.jsxs(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--compact`,children:[l.jsx(`div`,{class:"wiki-storybook-item__label `.wiki-storybook-item__label--static`",children:`Static Label`}),l.jsx(`div`,{class:`wiki-storybook-dummy--size--sm wiki-storybook-dummy--color--blue`})]})]})}),`
`,l.jsx(t.h2,{id:`aspect-ratio-modifiers`,children:`Aspect Ratio Modifiers`}),`
`,l.jsx(t.p,{children:`Use these modifiers to change the proportions:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--auto`}),`: Automatic height based on content`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--rectangle`}),`: `,l.jsx(t.strong,{children:`16:9`}),` aspect ratio`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--widescreen`}),`: `,l.jsx(t.strong,{children:`32:9`}),` aspect ratio`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--compact`}),`: `,l.jsx(t.strong,{children:`64:9`}),` aspect ratio`]}),`
`]}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-column`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto`,children:`Automatic Height`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--rectangle`,children:`16:9 Element`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen`,children:`32:9 Element`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--compact`,children:`64:9 Element`})]})}),`
`,l.jsx(t.h2,{id:`grid-sizing`,children:`Grid Sizing`}),`
`,l.jsxs(t.p,{children:[`Classes in the format `,l.jsx(t.code,{children:`--squared--[size]`}),` control the element's width within a `,l.jsx(t.code,{children:`.wiki-storybook-group`}),` grid.`]}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--squared--xs`}),`: Spans 3 columns on mobile, 2 on desktop.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--squared--sm`}),`: Spans 6 columns on mobile, 2 or 4 on desktop.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--squared--md`}),`: Spans 12 columns on mobile, 4 or 6 on desktop.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--squared--lg`}),`: Spans 12 columns on mobile, 6 on desktop.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--squared--max`}),`: Full width (12 columns) on any device.`]}),`
`]}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-group`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--sm`,children:`SM`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen wiki-storybook-item--squared--md`,children:`MD`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen wiki-storybook-item--squared--max`,children:`MAX`})]})}),`
`,l.jsx(t.h2,{id:`additional-modifiers`,children:`Additional Modifiers`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--widthAuto`}),`: Sets an automatic width (default is `,l.jsx(t.code,{children:`100%`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--overflowVisible`}),`: Allows content to overflow the borders (disables `,l.jsx(t.code,{children:`hidden`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--overflowAuto`}),`: Enables standard browser scrollbar (`,l.jsx(t.code,{children:`overflow: auto`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--borderNone`}),`: Removes the default border.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--padding`}),`: Adds a standard `,l.jsx(t.code,{children:`16px`}),` inner padding.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--center`}),`: Centers the internal content.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--rtl`}),`: Sets the text direction to right-to-left (for RTL testing).`]}),`
`]}),`
`,l.jsx(r,{children:l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--center`,children:l.jsx(t.p,{children:`Centered content with padding (width: auto)`})})})]})}function c(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{c as default};