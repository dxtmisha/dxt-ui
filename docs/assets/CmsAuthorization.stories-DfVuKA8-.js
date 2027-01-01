import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{S,Wt as m,b,dn as a,vi as o,yi as s,zt as c}from"./iframe-BzIxgMt0.js";import{G as l,H as u,U as d,W as f,n as p,t}from"./cmsComponentList-BHfKUkdZ.js";import{n as h,t as g}from"./translate-en-BIDVasFo.js";import{i,n as v,r as y,t as _}from"./CmsAuthorization-Bpt9eQMo.js";var x=r({Component:()=>D,TestPasswordResetMode:()=>k,TestSwitchFlow:()=>O,__namedExportsOrder:()=>A,default:()=>E}),e,C,w,T,E,D,O,k,A;function j(){return(j=n((()=>{o(),b(),c(),d(),p(),g(),l(),i(),v(),s(),{expect:e,userEvent:C,waitFor:w,within:T}=__STORYBOOK_MODULE_TEST__,u({[f.passwordResetSms]:!0}),S.addList(t),a.addSyncByLocation({[m]:h}),E={title:`@dxtmisha (components)/cms/CmsAuthorization - Combined CMS authentication flow`,component:_,argTypes:{mode:{control:`select`,options:[void 0,y.authorization,y.passwordReset],description:`Active view mode (authorization or passwordReset)`,table:{defaultValue:{summary:`undefined`}}}}},D={render:n=>({components:{CmsAuthorization:_},setup(){return{args:n}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorization v-bind="args" />
    </div>`})},O={name:`Test: Switches between authorization and password reset views`,render:()=>({components:{CmsAuthorization:_},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorization />
    </div>`}),play:async({canvasElement:n})=>{let r=T(n);await e(r.getByText(h[`cms-auth-title`])).toBeInTheDocument();let S=r.getByRole(`button`,{name:h[`cms-auth-forgot_password`]});await C.click(S),await w(()=>{e(r.getByText(h[`cms-password_reset-title`])).toBeInTheDocument()});let m=r.getByRole(`button`,{name:h[`cms-password_reset-action_back`]});await C.click(m),await w(()=>{e(r.getByText(h[`cms-auth-title`])).toBeInTheDocument()})}},k={name:`Test: Starts in passwordReset mode via prop`,args:{mode:y.passwordReset},render:n=>({components:{CmsAuthorization:_},setup(){return{args:n}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorization v-bind="args" />
    </div>`}),play:async({canvasElement:n})=>{let r=T(n);await w(()=>{e(r.getByText(h[`cms-password_reset-title`])).toBeInTheDocument()})}},A=[`Component`,`TestSwitchFlow`,`TestPasswordResetMode`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: { CmsAuthorization },
    setup() {
      return { args }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorization v-bind="args" />
    </div>\`
  })
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Test: Switches between authorization and password reset views',
  render: () => ({
    components: { CmsAuthorization },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorization />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText(translateEn['cms-auth-title'])).toBeInTheDocument()

    const forgotPasswordLink = canvas.getByRole('button', { name: translateEn['cms-auth-forgot_password'] })
    await userEvent.click(forgotPasswordLink)

    await waitFor(() => {
      expect(canvas.getByText(translateEn['cms-password_reset-title'])).toBeInTheDocument()
    })

    const backLink = canvas.getByRole('button', { name: translateEn['cms-password_reset-action_back'] })
    await userEvent.click(backLink)

    await waitFor(() => {
      expect(canvas.getByText(translateEn['cms-auth-title'])).toBeInTheDocument()
    })
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Test: Starts in passwordReset mode via prop',
  args: {
    mode: CmsAuthorizationMode.passwordReset
  },
  render: args => ({
    components: { CmsAuthorization },
    setup() {
      return { args }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorization v-bind="args" />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await waitFor(() => {
      expect(canvas.getByText(translateEn['cms-password_reset-title'])).toBeInTheDocument()
    })
  }
}`,...k.parameters?.docs?.source}}}})))()}export{D as n,j as r,x as t};