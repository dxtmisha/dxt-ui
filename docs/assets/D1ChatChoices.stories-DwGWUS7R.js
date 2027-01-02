import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t}from"./wiki-_4Is9OVk.js";import{i,n as m,r as h,t as g}from"./D1ChatChoices-BdBIdms4.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`allowCustom`,type:`boolean`},{name:`autoSubmit`,type:`boolean`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`cancelLabel`,type:`string`},{name:`compact`,type:`boolean`},{name:`confirmLabel`,type:`string`},{name:`customLabel`,type:`string`},{name:`description`,type:`string`},{name:`disabled`,type:`boolean`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconSelected`,type:`IconValue<IconProps>`},{name:`iconTurn`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`mode`,type:`string`,option:[`single`,`multiple`,`confirm`]},{name:`modelValue`,type:`ChatChoicesValue`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<ChatChoicesValue>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<ChatChoicesValue>`},{name:`options`,type:`ChatChoiceOption[]`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`question`,type:`string`},{name:`resolved`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`textCancel`,type:`TextValue`},{name:`textConfirm`,type:`TextValue`},{name:`textSelectItem`,type:`TextValue`},{name:`value`,type:`ChatChoicesValue`}],v=[{name:`actions`,description:`Custom actions footer slot / Пользовательский слот подвала действий`,properties:[{name:`props`,type:`(ChatChoicesSlotData) | undefined`}]},{name:`option`,description:`Custom option content slot / Пользовательский слот содержимого варианта`,properties:[{name:`props`,type:`(ChatChoicesOptionSlotData) | undefined`}]},{name:`question`,description:`Custom question header slot / Пользовательский слот заголовка вопроса`,properties:[{name:`props`,type:`(ChatChoicesSlotData) | undefined`}]}],y=[{name:`cancel`,description:`Emitted when the user cancels in confirm mode / Вызывается при отмене в режиме confirm`},{name:`custom`,description:`Emitted when the user chooses to enter a custom answer / Вызывается при выборе ввода своего ответа`},{name:`select`,description:`Emitted whenever an option is clicked or toggled / Вызывается при выборе или переключении варианта`,properties:[{name:`option`,type:`ChatChoiceOption`},{name:`value`,type:`ChatChoicesValue`}]},{name:`submit`,description:`Emitted when the answer is confirmed / Вызывается при подтверждении ответа`,properties:[{name:`value`,type:`ChatChoicesValue`},{name:`options`,type:`ChatChoiceOption[]`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`ChatChoicesValue`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`ChatChoicesValue`}]}],b={component:`ChatChoices`,props:_,slots:v,events:y,defaults:h,wikiDesign:u}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,s)})))()}var w=r({ChatChoices:()=>O,ChatChoicesEventSubmit:()=>A,ChatChoicesModes:()=>k,ChatChoicesTestStates:()=>j,__namedExportsOrder:()=>M,default:()=>D}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{a(),m(),C(),c(),p(),{expect:T,userEvent:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/ChatChoices`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:n=>({components:{D1ChatChoices:g},setup:()=>({args:n}),template:`
      <D1ChatChoices v-bind="args"/>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chatChoices`);await T(r).toBeInTheDocument()}},k={name:`Режимы single, multiple и resolved`,render:()=>({components:{D1ChatChoices:g},setup(){return{options:[{value:`status`,label:`Order status`,description:`Track delivery progress`},{value:`refund`,label:`Request refund`},{value:`operator`,label:`Talk to operator`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatChoices question="How can I help?" mode="single" :options="options"/>
          <D1ChatChoices question="Choose topics" mode="multiple" :options="options"/>
          <D1ChatChoices question="Answered prompt" mode="single" value="status" resolved :options="options"/>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-chatChoices`);await T(r.length).toBe(3),await T(r[2]).toHaveClass(`d1-chatChoices--resolved`)}},A={name:`Событие: submit`,render:()=>({components:{D1ChatChoices:g},setup(){let n=e(``);return{options:[{value:`yes`,label:`Confirm`},{value:`no`,label:`Cancel`}],submitted:n,onSubmit:r=>{n.value=String(r??``)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatChoices question="Proceed?" :options="options" @submit="onSubmit"/>
          <div class="wiki-storybook-card">Submitted: <span data-testid="submitted">{{ submitted }}</span></div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-chat-choice-option="yes"]`);await E.click(r),await T(n.querySelector(`[data-testid="submitted"]`)).toHaveTextContent(`yes`)}},j={name:`Тест: Режим confirm, свой ответ и отключённое состояние`,render:()=>({components:{D1ChatChoices:g},setup(){return{options:[{value:`a`,label:`Option A`,recommended:!0},{value:`b`,label:`Option B`,disabled:!0}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatChoices question="Apply fix?" mode="confirm" allow-custom custom-label="Other..." :options="options"/>
          <D1ChatChoices question="Disabled group" disabled :options="options"/>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-chatChoices`);await T(r.length).toBe(2),await T(r[1]).toHaveClass(`d1-chatChoices--disabled`)}},M=[`ChatChoices`,`ChatChoicesModes`,`ChatChoicesEventSubmit`,`ChatChoicesTestStates`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatChoices },
    setup: () => ({ args }),
    template: \`
      <D1ChatChoices v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatChoices')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Режимы single, multiple и resolved',
  render: () => ({
    components: { D1ChatChoices },
    setup() {
      const options: ChatChoiceOption[] = [
        { value: 'status', label: 'Order status', description: 'Track delivery progress' },
        { value: 'refund', label: 'Request refund' },
        { value: 'operator', label: 'Talk to operator' }
      ]

      return { options }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatChoices question="How can I help?" mode="single" :options="options"/>
          <D1ChatChoices question="Choose topics" mode="multiple" :options="options"/>
          <D1ChatChoices question="Answered prompt" mode="single" value="status" resolved :options="options"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const groups = canvasElement.querySelectorAll('.d1-chatChoices')
    await expect(groups.length).toBe(3)
    await expect(groups[2]).toHaveClass('d1-chatChoices--resolved')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Событие: submit',
  render: () => ({
    components: { D1ChatChoices },
    setup() {
      const submitted = ref('')
      const options: ChatChoiceOption[] = [
        { value: 'yes', label: 'Confirm' },
        { value: 'no', label: 'Cancel' }
      ]
      const onSubmit = (value: ChatChoicesValue) => {
        submitted.value = String(value ?? '')
      }

      return { options, submitted, onSubmit }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatChoices question="Proceed?" :options="options" @submit="onSubmit"/>
          <div class="wiki-storybook-card">Submitted: <span data-testid="submitted">{{ submitted }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const optionButton = canvasElement.querySelector('[data-chat-choice-option="yes"]') as HTMLElement
    await userEvent.click(optionButton)
    await expect(canvasElement.querySelector('[data-testid="submitted"]')).toHaveTextContent('yes')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Режим confirm, свой ответ и отключённое состояние',
  render: () => ({
    components: { D1ChatChoices },
    setup() {
      const options: ChatChoiceOption[] = [
        { value: 'a', label: 'Option A', recommended: true },
        { value: 'b', label: 'Option B', disabled: true }
      ]

      return { options }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatChoices question="Apply fix?" mode="confirm" allow-custom custom-label="Other..." :options="options"/>
          <D1ChatChoices question="Disabled group" disabled :options="options"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const groups = canvasElement.querySelectorAll('.d1-chatChoices')
    await expect(groups.length).toBe(2)
    await expect(groups[1]).toHaveClass('d1-chatChoices--disabled')
  }
}`,...j.parameters?.docs?.source}}}})))()}export{N as a,w as i,A as n,S as o,k as r,C as s,O as t};