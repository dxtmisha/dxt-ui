import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{S,Wt as f,b,dn as a,vi as o,yi as s,zt as c}from"./iframe-BzIxgMt0.js";import{F as l,I as u,n as d,t}from"./cmsComponentList-BHfKUkdZ.js";import{n as p,t as m}from"./translate-en-BIDVasFo.js";var h=r({Component:()=>i,TestDefaultRender:()=>x,TestEmptySubmitFocus:()=>e,TestUserInput:()=>C,__namedExportsOrder:()=>w,default:()=>y}),g,_,v,y,i,x,e,C,w;function T(){return(T=n((()=>{o(),b(),c(),d(),m(),u(),s(),{expect:g,userEvent:_,within:v}=__STORYBOOK_MODULE_TEST__,S.addList(t),a.addSyncByLocation({[f]:p}),y={title:`@dxtmisha (components)/cms/CmsAuthorizationForm - CMS user authorization form`,component:l,argTypes:{}},i={render:n=>({components:{CmsAuthorizationForm:l},setup(){return{args:n}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorizationForm v-bind="args" />
    </div>`})},x={name:`Test: Default render structure and labels`,render:()=>({components:{CmsAuthorizationForm:l},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorizationForm />
    </div>`}),play:async({canvasElement:n})=>{let r=v(n),S=n.querySelector(`form`);await g(S).not.toBeNull(),await g(r.getByText(p[`cms-auth-title`])).toBeInTheDocument(),await g(r.getByText(p[`cms-auth-description`])).toBeInTheDocument();let f=n.querySelector(`input[name="identifier"]`),b=n.querySelector(`input[name="password"]`),a=r.getByRole(`button`,{name:p[`cms-auth-submit`]}),o=r.getByRole(`button`,{name:p[`cms-auth-forgot_password`]});await g(f).not.toBeNull(),await g(f?.type).toBe(`text`),await g(f?.autocomplete).toBe(`username`),await g(f?.required).toBe(!1),await g(b).not.toBeNull(),await g(b?.type).toBe(`password`),await g(b?.autocomplete).toBe(`current-password`),await g(b?.required).toBe(!1),await g(a).toBeInTheDocument(),await g(a.getAttribute(`type`)).toBe(`submit`),await g(o).toBeInTheDocument(),await g(o.tagName).toBe(`A`),await g(r.queryByRole(`alert`)).not.toBeInTheDocument()}},e={name:`Test: Focuses first empty field on submit`,render:()=>({components:{CmsAuthorizationForm:l},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorizationForm />
    </div>`}),play:async({canvasElement:n})=>{let r=v(n),S=n.querySelector(`input[name="identifier"]`),f=n.querySelector(`input[name="password"]`),b=r.getByRole(`button`,{name:p[`cms-auth-submit`]});await g(S).not.toBeNull(),await g(f).not.toBeNull(),await _.click(b),await g(document.activeElement).toBe(S),S&&await _.type(S,`admin@example.com`),await _.click(b),await g(document.activeElement).toBe(f)}},C={name:`Test: Accepts identifier and password input`,render:()=>({components:{CmsAuthorizationForm:l},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorizationForm />
    </div>`}),play:async({canvasElement:n})=>{let r=n.querySelector(`input[name="identifier"]`),S=n.querySelector(`input[name="password"]`);await g(r).not.toBeNull(),await g(S).not.toBeNull(),r&&S&&(await _.type(r,`admin@example.com`),await _.type(S,`secret123`),await g(r.value).toBe(`admin@example.com`),await g(S.value).toBe(`secret123`))}},w=[`Component`,`TestDefaultRender`,`TestEmptySubmitFocus`,`TestUserInput`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: { CmsAuthorizationForm },
    setup() {
      return { args }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorizationForm v-bind="args" />
    </div>\`
  })
}`,...i.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Test: Default render structure and labels',
  render: () => ({
    components: { CmsAuthorizationForm },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorizationForm />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const form = canvasElement.querySelector('form')
    await expect(form).not.toBeNull()

    await expect(canvas.getByText(translateEn['cms-auth-title'])).toBeInTheDocument()
    await expect(canvas.getByText(translateEn['cms-auth-description'])).toBeInTheDocument()

    const identifierInput = canvasElement.querySelector<HTMLInputElement>('input[name="identifier"]')
    const passwordInput = canvasElement.querySelector<HTMLInputElement>('input[name="password"]')
    const submitButton = canvas.getByRole('button', { name: translateEn['cms-auth-submit'] })
    const forgotPasswordLink = canvas.getByRole('button', { name: translateEn['cms-auth-forgot_password'] })

    await expect(identifierInput).not.toBeNull()
    await expect(identifierInput?.type).toBe('text')
    await expect(identifierInput?.autocomplete).toBe('username')
    await expect(identifierInput?.required).toBe(false)

    await expect(passwordInput).not.toBeNull()
    await expect(passwordInput?.type).toBe('password')
    await expect(passwordInput?.autocomplete).toBe('current-password')
    await expect(passwordInput?.required).toBe(false)

    await expect(submitButton).toBeInTheDocument()
    await expect(submitButton.getAttribute('type')).toBe('submit')
    await expect(forgotPasswordLink).toBeInTheDocument()
    await expect(forgotPasswordLink.tagName).toBe('A')
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument()
  }
}`,...x.parameters?.docs?.source}}},e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Test: Focuses first empty field on submit',
  render: () => ({
    components: { CmsAuthorizationForm },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorizationForm />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const identifierInput = canvasElement.querySelector<HTMLInputElement>('input[name="identifier"]')
    const passwordInput = canvasElement.querySelector<HTMLInputElement>('input[name="password"]')
    const submitButton = canvas.getByRole('button', { name: translateEn['cms-auth-submit'] })

    await expect(identifierInput).not.toBeNull()
    await expect(passwordInput).not.toBeNull()

    await userEvent.click(submitButton)
    await expect(document.activeElement).toBe(identifierInput)

    if (identifierInput) {
      await userEvent.type(identifierInput, 'admin@example.com')
    }
    await userEvent.click(submitButton)
    await expect(document.activeElement).toBe(passwordInput)
  }
}`,...e.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Test: Accepts identifier and password input',
  render: () => ({
    components: { CmsAuthorizationForm },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsAuthorizationForm />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const identifierInput = canvasElement.querySelector<HTMLInputElement>('input[name="identifier"]')
    const passwordInput = canvasElement.querySelector<HTMLInputElement>('input[name="password"]')

    await expect(identifierInput).not.toBeNull()
    await expect(passwordInput).not.toBeNull()

    if (identifierInput && passwordInput) {
      await userEvent.type(identifierInput, 'admin@example.com')
      await userEvent.type(passwordInput, 'secret123')

      await expect(identifierInput.value).toBe('admin@example.com')
      await expect(passwordInput.value).toBe('secret123')
    }
  }
}`,...C.parameters?.docs?.source}}}})))()}export{i as n,T as r,h as t};