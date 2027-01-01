import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,d as r,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/wiki/styles/# Demo Card`}),`
`,l.jsx(t.h1,{id:`demo-card`,children:`Demo Card`}),`
`,l.jsxs(t.p,{children:[`The `,l.jsx(t.code,{children:`.wiki-storybook-card`}),` class and its internal elements are designed for creating standard demonstration cards for components with a fixed width of `,l.jsx(t.strong,{children:`320px`}),`.`]}),`
`,l.jsx(t.h2,{id:`card-structure`,children:`Card Structure`}),`
`,l.jsx(t.p,{children:`A card consists of several named blocks:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card`}),`: The main wrapper with border, rounding, and `,l.jsx(t.code,{children:`overflow: hidden`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card__image`}),`: A block for background images with a fixed height of `,l.jsx(t.strong,{children:`128px`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card__content`}),`: The content area with a vertical stack and `,l.jsx(t.strong,{children:`16px`}),` inner padding.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card__label`}),`: Header text with a `,l.jsx(t.strong,{children:`20px`}),` font size.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card__information`}),`: Supplementary text for short descriptions.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-card__actions`}),`: A horizontal stack for buttons at the bottom.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-card">
  <div class="wiki-storybook-card__image" style="background-image: ..."></div>
  <div class="wiki-storybook-card__content">
    <div class="wiki-storybook-card__label">Title</div>
    <div class="wiki-storybook-card__information">Description...</div>
    <div class="wiki-storybook-card__actions">
      <button class="wiki-storybook-button">Button</button>
    </div>
  </div>
</div>
`})}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-card`,children:[l.jsx(`div`,{class:`wiki-storybook-card__image`,style:{backgroundImage:`url(https://picsum.photos/320/128)`}}),l.jsxs(`div`,{class:`wiki-storybook-card__content`,children:[l.jsx(`div`,{class:`wiki-storybook-card__label`,children:`Card Title`}),l.jsx(`div`,{class:`wiki-storybook-card__information`,children:l.jsx(t.p,{children:`Description or additional information about the component to be shown in this card.`})}),l.jsxs(`div`,{class:`wiki-storybook-card__actions`,children:[l.jsx(`button`,{class:`wiki-storybook-button`,children:`Action 1`}),l.jsx(`button`,{class:`wiki-storybook-button`,children:`Action 2`})]})]})]})})]})}function c(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{c as default};