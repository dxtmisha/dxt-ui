import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{S,Wt as f,b,dn as a,vi as o,yi as s,zt as c}from"./iframe-iCmjGDZ9.js";import{L as l,R as u,n as d,t}from"./cmsComponentList-BDZQR1gD.js";import{n as p,t as m}from"./translate-en-BIDVasFo.js";var h=r({Component:()=>y,TestCustomLabel:()=>x,TestDefaultRender:()=>i,TestEmptyLabelFallback:()=>e,__namedExportsOrder:()=>C,default:()=>v}),g,_,v,y,i,x,e,C;function w(){return(w=n((()=>{o(),b(),c(),d(),m(),u(),s(),{expect:g,within:_}=__STORYBOOK_MODULE_TEST__,S.addList(t),a.addSyncByLocation({[f]:p}),v={title:`@dxtmisha (components)/cms/CmsAuthenticatedWarning - CMS already-authenticated warning`,component:l,argTypes:{label:{control:`text`,description:`Optional custom warning message overriding the default translation`,table:{defaultValue:{summary:`undefined`}}}}},y={render:n=>({components:{CmsAuthenticatedWarning:l},setup(){return{args:n}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthenticatedWarning v-bind="args" />
    </div>`})},i={name:`Test: Default localized warning and status semantics`,render:()=>({components:{CmsAuthenticatedWarning:l},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthenticatedWarning />
    </div>`}),play:async({canvasElement:n})=>{let r=_(n).getByRole(`status`);await g(r).toBeInTheDocument(),await g(r).toHaveAttribute(`aria-live`,`polite`),await g(r).toHaveTextContent(p[`cms-auth-already_authenticated`])}},x={name:`Test: Custom label override`,args:{label:`You are currently signed in. Sign out first to continue.`},render:n=>({components:{CmsAuthenticatedWarning:l},setup(){return{args:n}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthenticatedWarning v-bind="args" />
    </div>`}),play:async({canvasElement:n})=>{let r=_(n).getByRole(`status`);await g(r).toBeInTheDocument(),await g(r).toHaveTextContent(`You are currently signed in. Sign out first to continue.`)}},e={name:`Test: Empty label falls back to default translation`,args:{label:``},render:n=>({components:{CmsAuthenticatedWarning:l},setup(){return{args:n}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthenticatedWarning v-bind="args" />
    </div>`}),play:async({canvasElement:n})=>{let r=_(n).getByRole(`status`);await g(r).toBeInTheDocument(),await g(r).toHaveTextContent(p[`cms-auth-already_authenticated`])}},C=[`Component`,`TestDefaultRender`,`TestCustomLabel`,`TestEmptyLabelFallback`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: { CmsAuthenticatedWarning },
    setup() {
      return { args }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthenticatedWarning v-bind="args" />
    </div>\`
  })
}`,...y.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Test: Default localized warning and status semantics',
  render: () => ({
    components: { CmsAuthenticatedWarning },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthenticatedWarning />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const status = canvas.getByRole('status')

    await expect(status).toBeInTheDocument()
    await expect(status).toHaveAttribute('aria-live', 'polite')
    await expect(status).toHaveTextContent(translateEn['cms-auth-already_authenticated'])
  }
}`,...i.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Test: Custom label override',
  args: {
    label: 'You are currently signed in. Sign out first to continue.'
  },
  render: args => ({
    components: { CmsAuthenticatedWarning },
    setup() {
      return { args }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthenticatedWarning v-bind="args" />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const status = canvas.getByRole('status')

    await expect(status).toBeInTheDocument()
    await expect(status).toHaveTextContent('You are currently signed in. Sign out first to continue.')
  }
}`,...x.parameters?.docs?.source}}},e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Test: Empty label falls back to default translation',
  args: {
    label: ''
  },
  render: args => ({
    components: { CmsAuthenticatedWarning },
    setup() {
      return { args }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthenticatedWarning v-bind="args" />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const status = canvas.getByRole('status')

    await expect(status).toBeInTheDocument()
    await expect(status).toHaveTextContent(translateEn['cms-auth-already_authenticated'])
  }
}`,...e.parameters?.docs?.source}}}})))()}export{y as n,w as r,h as t};