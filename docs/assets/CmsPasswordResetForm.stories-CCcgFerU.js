import{n as F,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{S,Wt as r,b,bi as i,dn as o,yi as l,zt as N}from"./iframe-DcaNqZNv.js";import{C,D,E,G,H,O,S as h,T,U,W,_,a,b as j,c,d,f,g,h as ee,l as te,m as ne,n as re,o as ie,p as ae,s,t as m,u,v,w,x,y}from"./cmsComponentList-MvE_g45q.js";import{n,t as P}from"./translate-en-BIDVasFo.js";var t=e({Component:()=>V,TestChannelSwitch:()=>M,TestDefaultRender:()=>p,TestStepProp:()=>Y,TestSubConfirmStep:()=>J,TestSubRequestStep:()=>A,TestSubSubmitButton:()=>Z,TestSubSuccessStep:()=>X,TestSubVerifyCodeStep:()=>q,TestSubVerifySentStep:()=>K,TestVerifyNavigationAndFocus:()=>k,__namedExportsOrder:()=>Q,default:()=>B}),I,L,R,z,B,V,p,M,k,A,K,q,J,Y,X,Z,Q;function $(){return($=F((()=>{l(),b(),N(),y(),D(),C(),x(),U(),re(),P(),ie(),g(),ne(),f(),u(),c(),v(),G(),E(),i(),{expect:I,userEvent:L,waitFor:R,within:z}=__STORYBOOK_MODULE_TEST__,H({[W.passwordResetSms]:!0}),S.addList(m),o.addSyncByLocation({[r]:n}),B={title:`@dxtmisha (components)/cms/CmsPasswordResetForm - CMS password reset form`,component:a,argTypes:{step:{control:`select`,options:[`request`,`verifySent`,`verifyCode`,`confirm`,`success`],description:`Forces the displayed step; every change switches the slide.`,table:{defaultValue:{summary:`undefined`}}}}},V={render:e=>({components:{CmsPasswordResetForm:a},setup(){return{args:e}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetForm v-bind="args" />
    </div>`})},p={name:`Test: Default render structure and labels`,render:()=>({components:{CmsPasswordResetForm:a},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetForm />
    </div>`}),play:async({canvasElement:e})=>{let t=z(e),S=e.querySelector(`form`);await I(S).not.toBeNull(),await I(t.getByText(n[`cms-password_reset-title`])).toBeInTheDocument(),await I(t.getByText(n[`cms-password_reset-description_request`])).toBeInTheDocument();let r=e.querySelector(`input[name="email"]`),b=t.getByRole(`button`,{name:n[`cms-password_reset-submit_request`]}),i=t.getByRole(`button`,{name:n[`cms-password_reset-action_have_code`]});await I(r).not.toBeNull(),await I(r?.type).toBe(`email`),await I(r?.autocomplete).toBe(`email`),await I(r?.required).toBe(!1),await I(b).toBeInTheDocument(),await I(b.getAttribute(`type`)).toBe(`submit`),await I(i).toBeInTheDocument(),await I(i.tagName).toBe(`A`),await I(t.queryByRole(`alert`)).not.toBeInTheDocument()}},M={name:`Test: Switches between Email and SMS channels`,render:()=>({components:{CmsPasswordResetForm:a},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetForm />
    </div>`}),play:async({canvasElement:e})=>{let t=z(e),S=e.querySelector(`input[name="email"]`);await I(S).not.toBeNull(),S&&await L.type(S,`admin@example.com`),await L.click(t.getByRole(`tab`,{name:n[`cms-password_reset-channel_sms`]})),await I(e.querySelector(`input[name="phone"]`)).not.toBeNull(),await L.click(t.getByRole(`tab`,{name:n[`cms-password_reset-channel_email`]}));let r=e.querySelector(`input[name="email"]`);await I(r?.value).toBe(`admin@example.com`)}},k={name:`Test: Opens verify step and focuses empty field`,render:()=>({components:{CmsPasswordResetForm:a},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetForm />
    </div>`}),play:async({canvasElement:e})=>{let t=z(e),S=t.getByRole(`button`,{name:n[`cms-password_reset-submit_request`]}),r=e.querySelector(`input[name="email"]`);await L.click(S),await I(document.activeElement).toBe(r),await L.click(t.getByRole(`button`,{name:n[`cms-password_reset-action_have_code`]})),await R(()=>{I(t.getByText(n[`cms-password_reset-description_verify_email`])).toBeInTheDocument(),I(e.querySelector(`input[name="token"]`)).not.toBeNull()});let b=e.querySelector(`input[name="token"]`);await L.click(t.getByRole(`button`,{name:n[`cms-password_reset-submit_verify`]})),await I(document.activeElement).toBe(b),await I(t.queryByRole(`tablist`)).toBeNull(),await L.click(t.getByRole(`button`,{name:n[`cms-password_reset-action_back`]})),await R(()=>{I(t.getByText(n[`cms-password_reset-description_request`])).toBeInTheDocument()}),await L.click(t.getByRole(`tab`,{name:n[`cms-password_reset-channel_sms`]})),await L.click(t.getByRole(`button`,{name:n[`cms-password_reset-action_have_code`]})),await R(()=>{I(t.getByText(n[`cms-password_reset-description_verify_sms`])).toBeInTheDocument(),I(e.querySelector(`input[name="phone"]`)).not.toBeNull(),I(e.querySelector(`input[name="code"]`)).not.toBeNull()})}},A={name:`Test: Subcomponent CmsPasswordResetFormStepRequest`,render:()=>({components:{CmsPasswordResetFormStepRequest:ae},setup(){j();let e=O(),t=h();e.updatePasswordResetFormChannel(`email`),t.updatePasswordResetFormEmail(`admin@example.com`)},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormStepRequest />
    </div>`}),play:async({canvasElement:e})=>{let t=e.querySelector(`input[name="email"]`);await I(t).not.toBeNull(),await I(t?.value).toBe(`admin@example.com`)}},K={name:`Test: Subcomponent CmsPasswordResetFormStepVerifySent`,render:()=>({components:{CmsPasswordResetFormStepVerifySent:s},setup(){j();let e=O(),t=h();e.updatePasswordResetFormChannel(`sms`),t.updatePasswordResetFormPhone(`+84901234567`),t.updatePasswordResetFormCode(`123456`)},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormStepVerifySent />
    </div>`}),play:async({canvasElement:e})=>{let t=z(e);await I(t.getByRole(`status`)).toBeInTheDocument(),await I(e.querySelector(`input[name="phone"]`)).toBeNull(),await I(e.querySelector(`input[name="code"]`)).not.toBeNull()}},q={name:`Test: Subcomponent CmsPasswordResetFormStepVerifyCode`,render:()=>({components:{CmsPasswordResetFormStepVerifyCode:te},setup(){j();let e=O(),t=h();e.updatePasswordResetFormChannel(`sms`),t.updatePasswordResetFormPhone(`+84901234567`),t.updatePasswordResetFormCode(`123456`)},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormStepVerifyCode />
    </div>`}),play:async({canvasElement:e})=>{let t=z(e);await I(t.queryByRole(`status`)).toBeNull(),await I(e.querySelector(`input[name="phone"]`)).not.toBeNull(),await I(e.querySelector(`input[name="code"]`)).not.toBeNull()}},J={name:`Test: Subcomponent CmsPasswordResetFormStepConfirm`,render:()=>({components:{CmsPasswordResetFormStepConfirm:ee},setup(){j()},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormStepConfirm />
    </div>`}),play:async({canvasElement:e})=>{await I(e.querySelector(`input[name="password"]`)).not.toBeNull(),await I(e.querySelector(`input[name="passwordConfirm"]`)).not.toBeNull()}},Y={name:`Test: Forced step`,args:{step:T.confirm},render:e=>({components:{CmsPasswordResetForm:a},setup(){return{args:e}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetForm v-bind="args" />
    </div>`}),play:async({canvasElement:e})=>{await R(()=>I(e.querySelector(`input[name="passwordConfirm"]`)).not.toBeNull())}},X={name:`Test: Subcomponent CmsPasswordResetFormStepSuccess`,render:()=>({components:{CmsPasswordResetFormStepSuccess:d},setup(){j()},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormStepSuccess />
    </div>`}),play:async({canvasElement:e})=>{let t=z(e);await I(t.getByRole(`status`)).toBeInTheDocument(),await I(t.getByRole(`button`,{name:n[`cms-password_reset-action_back`]})).toBeInTheDocument()}},Z={name:`Test: Subcomponent CmsPasswordResetFormSubmitButton`,render:()=>({components:{CmsPasswordResetFormSubmitButton:_},setup(){j(),w().setPasswordResetFormStep(T.verifySent)},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormSubmitButton />
    </div>`}),play:async({canvasElement:e})=>{let t=z(e);await I(t.getByRole(`button`,{name:n[`cms-password_reset-submit_verify`]})).toBeInTheDocument()}},Q=[`Component`,`TestDefaultRender`,`TestChannelSwitch`,`TestVerifyNavigationAndFocus`,`TestSubRequestStep`,`TestSubVerifySentStep`,`TestSubVerifyCodeStep`,`TestSubConfirmStep`,`TestStepProp`,`TestSubSuccessStep`,`TestSubSubmitButton`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: { CmsPasswordResetForm },
    setup() {
      return { args }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetForm v-bind="args" />
    </div>\`
  })
}`,...V.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Test: Default render structure and labels',
  render: () => ({
    components: { CmsPasswordResetForm },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetForm />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const form = canvasElement.querySelector('form')
    await expect(form).not.toBeNull()

    await expect(canvas.getByText(translateEn['cms-password_reset-title'])).toBeInTheDocument()
    await expect(canvas.getByText(translateEn['cms-password_reset-description_request'])).toBeInTheDocument()

    const emailInput = canvasElement.querySelector<HTMLInputElement>('input[name="email"]')
    const submitButton = canvas.getByRole('button', { name: translateEn['cms-password_reset-submit_request'] })
    const haveCodeButton = canvas.getByRole('button', { name: translateEn['cms-password_reset-action_have_code'] })

    await expect(emailInput).not.toBeNull()
    await expect(emailInput?.type).toBe('email')
    await expect(emailInput?.autocomplete).toBe('email')
    await expect(emailInput?.required).toBe(false)

    await expect(submitButton).toBeInTheDocument()
    await expect(submitButton.getAttribute('type')).toBe('submit')
    await expect(haveCodeButton).toBeInTheDocument()
    await expect(haveCodeButton.tagName).toBe('A')
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument()
  }
}`,...p.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Test: Switches between Email and SMS channels',
  render: () => ({
    components: { CmsPasswordResetForm },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetForm />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const emailInput = canvasElement.querySelector<HTMLInputElement>('input[name="email"]')

    await expect(emailInput).not.toBeNull()
    if (emailInput) {
      await userEvent.type(emailInput, 'admin@example.com')
    }

    await userEvent.click(canvas.getByRole('tab', { name: translateEn['cms-password_reset-channel_sms'] }))
    await expect(canvasElement.querySelector('input[name="phone"]')).not.toBeNull()

    await userEvent.click(canvas.getByRole('tab', { name: translateEn['cms-password_reset-channel_email'] }))
    const restoredEmailInput = canvasElement.querySelector<HTMLInputElement>('input[name="email"]')
    await expect(restoredEmailInput?.value).toBe('admin@example.com')
  }
}`,...M.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Test: Opens verify step and focuses empty field',
  render: () => ({
    components: { CmsPasswordResetForm },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetForm />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const submitRequestButton = canvas.getByRole('button', { name: translateEn['cms-password_reset-submit_request'] })
    const emailInput = canvasElement.querySelector<HTMLInputElement>('input[name="email"]')

    await userEvent.click(submitRequestButton)
    await expect(document.activeElement).toBe(emailInput)

    await userEvent.click(canvas.getByRole('button', { name: translateEn['cms-password_reset-action_have_code'] }))
    await waitFor(() => {
      expect(canvas.getByText(translateEn['cms-password_reset-description_verify_email'])).toBeInTheDocument()
      expect(canvasElement.querySelector<HTMLInputElement>('input[name="token"]')).not.toBeNull()
    })

    const tokenInput = canvasElement.querySelector<HTMLInputElement>('input[name="token"]')
    await userEvent.click(canvas.getByRole('button', { name: translateEn['cms-password_reset-submit_verify'] }))
    await expect(document.activeElement).toBe(tokenInput)

    await expect(canvas.queryByRole('tablist')).toBeNull()

    await userEvent.click(canvas.getByRole('button', { name: translateEn['cms-password_reset-action_back'] }))
    await waitFor(() => {
      expect(canvas.getByText(translateEn['cms-password_reset-description_request'])).toBeInTheDocument()
    })

    await userEvent.click(canvas.getByRole('tab', { name: translateEn['cms-password_reset-channel_sms'] }))
    await userEvent.click(canvas.getByRole('button', { name: translateEn['cms-password_reset-action_have_code'] }))
    await waitFor(() => {
      expect(canvas.getByText(translateEn['cms-password_reset-description_verify_sms'])).toBeInTheDocument()
      expect(canvasElement.querySelector('input[name="phone"]')).not.toBeNull()
      expect(canvasElement.querySelector('input[name="code"]')).not.toBeNull()
    })
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Test: Subcomponent CmsPasswordResetFormStepRequest',
  render: () => ({
    components: { CmsPasswordResetFormStepRequest },
    setup() {
      useCmsPasswordResetForm()
      const channel = useCmsPasswordResetFormChannel()
      const values = useCmsPasswordResetFormValues()
      channel.updatePasswordResetFormChannel('email')
      values.updatePasswordResetFormEmail('admin@example.com')
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormStepRequest />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const emailInput = canvasElement.querySelector<HTMLInputElement>('input[name="email"]')
    await expect(emailInput).not.toBeNull()
    await expect(emailInput?.value).toBe('admin@example.com')
  }
}`,...A.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Test: Subcomponent CmsPasswordResetFormStepVerifySent',
  render: () => ({
    components: { CmsPasswordResetFormStepVerifySent },
    setup() {
      useCmsPasswordResetForm()
      const channel = useCmsPasswordResetFormChannel()
      const values = useCmsPasswordResetFormValues()
      channel.updatePasswordResetFormChannel('sms')
      values.updatePasswordResetFormPhone('+84901234567')
      values.updatePasswordResetFormCode('123456')
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormStepVerifySent />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('status')).toBeInTheDocument()
    await expect(canvasElement.querySelector('input[name="phone"]')).toBeNull()
    await expect(canvasElement.querySelector('input[name="code"]')).not.toBeNull()
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Test: Subcomponent CmsPasswordResetFormStepVerifyCode',
  render: () => ({
    components: { CmsPasswordResetFormStepVerifyCode },
    setup() {
      useCmsPasswordResetForm()
      const channel = useCmsPasswordResetFormChannel()
      const values = useCmsPasswordResetFormValues()
      channel.updatePasswordResetFormChannel('sms')
      values.updatePasswordResetFormPhone('+84901234567')
      values.updatePasswordResetFormCode('123456')
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormStepVerifyCode />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByRole('status')).toBeNull()
    await expect(canvasElement.querySelector('input[name="phone"]')).not.toBeNull()
    await expect(canvasElement.querySelector('input[name="code"]')).not.toBeNull()
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Test: Subcomponent CmsPasswordResetFormStepConfirm',
  render: () => ({
    components: { CmsPasswordResetFormStepConfirm },
    setup() {
      useCmsPasswordResetForm()
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormStepConfirm />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('input[name="password"]')).not.toBeNull()
    await expect(canvasElement.querySelector('input[name="passwordConfirm"]')).not.toBeNull()
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Test: Forced step',
  args: { step: CmsPasswordResetFormStep.confirm },
  render: args => ({
    components: { CmsPasswordResetForm },
    setup() {
      return { args }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetForm v-bind="args" />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector('input[name="passwordConfirm"]')).not.toBeNull())
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Test: Subcomponent CmsPasswordResetFormStepSuccess',
  render: () => ({
    components: { CmsPasswordResetFormStepSuccess },
    setup() {
      useCmsPasswordResetForm()
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormStepSuccess />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('status')).toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: translateEn['cms-password_reset-action_back'] })).toBeInTheDocument()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Test: Subcomponent CmsPasswordResetFormSubmitButton',
  render: () => ({
    components: { CmsPasswordResetFormSubmitButton },
    setup() {
      useCmsPasswordResetForm()
      const step = useCmsPasswordResetFormStep()
      step.setPasswordResetFormStep(CmsPasswordResetFormStep.verifySent)
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <CmsPasswordResetFormSubmitButton />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: translateEn['cms-password_reset-submit_verify'] })).toBeInTheDocument()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{V as n,$ as r,t};