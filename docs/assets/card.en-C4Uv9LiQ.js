import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{d as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/wiki/styles/# Demo Card`}),`
`,l.jsx(n.h1,{id:`demo-card`,children:`Demo Card`}),`
`,l.jsxs(n.p,{children:[`The `,l.jsx(n.code,{children:`.wiki-storybook-card`}),` class and its internal elements are designed for creating standard demonstration cards for components with a fixed width of `,l.jsx(n.strong,{children:`320px`}),`.`]}),`
`,l.jsx(n.h2,{id:`card-structure`,children:`Card Structure`}),`
`,l.jsx(n.p,{children:`A card consists of several named blocks:`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-card`}),`: The main wrapper with border, rounding, and `,l.jsx(n.code,{children:`overflow: hidden`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-card__image`}),`: A block for background images with a fixed height of `,l.jsx(n.strong,{children:`128px`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-card__content`}),`: The content area with a vertical stack and `,l.jsx(n.strong,{children:`16px`}),` inner padding.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-card__label`}),`: Header text with a `,l.jsx(n.strong,{children:`20px`}),` font size.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-card__information`}),`: Supplementary text for short descriptions.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-card__actions`}),`: A horizontal stack for buttons at the bottom.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-card">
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
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-card`,children:[l.jsx(`div`,{class:`wiki-storybook-card__image`,style:{backgroundImage:`url(https://picsum.photos/320/128)`}}),l.jsxs(`div`,{class:`wiki-storybook-card__content`,children:[l.jsx(`div`,{class:`wiki-storybook-card__label`,children:`Card Title`}),l.jsx(`div`,{class:`wiki-storybook-card__information`,children:l.jsx(n.p,{children:`Description or additional information about the component to be shown in this card.`})}),l.jsxs(`div`,{class:`wiki-storybook-card__actions`,children:[l.jsx(`button`,{class:`wiki-storybook-button`,children:`Action 1`}),l.jsx(`button`,{class:`wiki-storybook-button`,children:`Action 2`})]})]})]})})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};