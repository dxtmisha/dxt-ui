import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{S,Wt as f,b,bi as a,dn as o,yi as s,zt as c}from"./iframe-DcaNqZNv.js";import{i,n as u,r as d,t}from"./cmsComponentList-MvE_g45q.js";import{n as p,t as m}from"./translate-en-BIDVasFo.js";var h=r({Component:()=>l,TestDisabled:()=>e,TestSwitchModes:()=>x,__namedExportsOrder:()=>C,default:()=>y}),g,_,v,y,l,x,e,C;function w(){return(w=n((()=>{s(),b(),c(),u(),m(),i(),a(),{expect:g,userEvent:_,within:v}=__STORYBOOK_MODULE_TEST__,S.addList(t),o.addSyncByLocation({[f]:p}),y={title:`@dxtmisha (components)/cms/CmsThemeSwitch - CMS color theme switcher`,component:d,argTypes:{disabled:{control:`boolean`,description:`Disables theme switching controls`,table:{defaultValue:{summary:`false`}}}}},l={render:n=>({components:{CmsThemeSwitch:d},setup(){return{args:n}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsThemeSwitch v-bind="args" />
    </div>`})},x={name:`Test: Switches between Auto, Light, and Dark modes`,render:()=>({components:{CmsThemeSwitch:d},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsThemeSwitch />
    </div>`}),play:async({canvasElement:n})=>{let r=v(n),S=r.getByRole(`tab`,{name:p[`cms-theme-auto`]}),f=r.getByRole(`tab`,{name:p[`cms-theme-light`]}),b=r.getByRole(`tab`,{name:p[`cms-theme-dark`]});await g(S).toBeInTheDocument(),await g(f).toBeInTheDocument(),await g(b).toBeInTheDocument(),await _.click(b),await g(document.documentElement.classList.contains(`d1-dark`)).toBe(!0),await _.click(f),await g(document.documentElement.classList.contains(`d1-dark`)).toBe(!1),await _.click(S)}},e={name:`Test: Disabled state`,args:{disabled:!0},render:n=>({components:{CmsThemeSwitch:d},setup(){return{args:n}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsThemeSwitch v-bind="args" />
    </div>`})},C=[`Component`,`TestSwitchModes`,`TestDisabled`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: { CmsThemeSwitch },
    setup() {
      return { args }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsThemeSwitch v-bind="args" />
    </div>\`
  })
}`,...l.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Test: Switches between Auto, Light, and Dark modes',
  render: () => ({
    components: { CmsThemeSwitch },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsThemeSwitch />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const autoTab = canvas.getByRole('tab', { name: translateEn['cms-theme-auto'] })
    const lightTab = canvas.getByRole('tab', { name: translateEn['cms-theme-light'] })
    const darkTab = canvas.getByRole('tab', { name: translateEn['cms-theme-dark'] })

    await expect(autoTab).toBeInTheDocument()
    await expect(lightTab).toBeInTheDocument()
    await expect(darkTab).toBeInTheDocument()

    await userEvent.click(darkTab)
    await expect(document.documentElement.classList.contains('d1-dark')).toBe(true)

    await userEvent.click(lightTab)
    await expect(document.documentElement.classList.contains('d1-dark')).toBe(false)

    await userEvent.click(autoTab)
  }
}`,...x.parameters?.docs?.source}}},e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Test: Disabled state',
  args: {
    disabled: true
  },
  render: args => ({
    components: { CmsThemeSwitch },
    setup() {
      return { args }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsThemeSwitch v-bind="args" />
    </div>\`
  })
}`,...e.parameters?.docs?.source}}}})))()}export{l as n,w as r,h as t};