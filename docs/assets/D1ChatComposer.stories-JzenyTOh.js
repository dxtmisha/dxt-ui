import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t}from"./wiki-_4Is9OVk.js";import{i,n as m,r as h,t as g}from"./D1ChatComposer-oeN9pEtl.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`accept`,type:`string`},{name:`allowEmptyWithAttachments`,type:`boolean`},{name:`attachable`,type:`boolean`},{name:`attachments`,type:`ChatAttachmentItem[]`},{name:`autosize`,type:`boolean`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`chatQuoteAttrs`,type:`ConstrBind<ChatQuoteProps>`},{name:`clearOnSubmit`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`iconAttach`,type:`IconValue<IconProps>`},{name:`iconSend`,type:`IconValue<IconProps>`},{name:`iconStop`,type:`IconValue<IconProps>`},{name:`inputAttrs`,type:`ConstrBind`},{name:`inputFileItemAttrs`,type:`ConstrBind<InputFileItemProps>`},{name:`maxFiles`,type:`number`},{name:`maxFileSize`,type:`number`},{name:`maxlength`,type:`number`},{name:`modelValue`,type:`string`},{name:`multiple`,type:`boolean`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<string>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<string>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`placeholder`,type:`string`},{name:`quoteInline`,type:`boolean`},{name:`quoteMaxLength`,type:`number`},{name:`quotes`,type:`ChatQuoteItem[]`},{name:`readonly`,type:`boolean`},{name:`removeQuoteOnBackspace`,type:`boolean`},{name:`rows`,type:`number`},{name:`streaming`,type:`boolean`},{name:`submitOnEnter`,type:`boolean`},{name:`textareaAttrs`,type:`ConstrBind<TextareaAutosizeProps>`},{name:`textAttachFile`,type:`TextValue`},{name:`textChatInput`,type:`TextValue`},{name:`textDelete`,type:`TextValue`},{name:`textRetry`,type:`TextValue`},{name:`textSend`,type:`TextValue`},{name:`textStop`,type:`TextValue`},{name:`value`,type:`string`}],v=[{name:`attachments`,description:`Custom attachments rendering slot / Пользовательский слот отображения вложений`,properties:[{name:`props`,type:`(ChatComposerSlotData) | undefined`}]},{name:`footer`,description:`Optional bottom footer area inside the composer / Необязательная нижняя зона внутри композера`,properties:[{name:`props`,type:`(ChatComposerSlotData) | undefined`}]},{name:`header`,description:`Optional top header area inside the composer / Необязательная верхняя зона внутри композера`,properties:[{name:`props`,type:`(ChatComposerSlotData) | undefined`}]},{name:`quotes`,description:`Custom quotes rendering slot / Пользовательский слот отображения цитат`,properties:[{name:`props`,type:`(ChatComposerSlotData) | undefined`}]},{name:`toolbarEnd`,description:`End toolbar controls before the submit button / Правые элементы тулбара перед кнопкой отправки`,properties:[{name:`props`,type:`(ChatComposerSlotData) | undefined`}]},{name:`toolbarStart`,description:`Start toolbar controls (e.g., model picker, extra menus) / Левые элементы тулбара (выбор модели, меню)`,properties:[{name:`props`,type:`(ChatComposerSlotData) | undefined`}]}],y=[{name:`attach`,description:`Emitted when valid files are attached via picker, drop, or paste / Вызывается при прикреплении валидных файлов`,properties:[{name:`files`,type:`File[]`}]},{name:`attachReject`,description:`Emitted when files fail size or count constraints / Вызывается при отклонении файлов по размеру или количеству`,properties:[{name:`files`,type:`File[]`},{name:`reason`,type:`ChatAttachmentRejectReason`}]},{name:`blur`,description:`Emitted when the textarea loses focus / Вызывается при потере фокуса поля ввода`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`focus`,description:`Emitted when the textarea receives focus / Вызывается при фокусе поля ввода`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on text input change / Вызывается при изменении текста`,properties:[{name:`value`,type:`string`},{name:`event`,type:`Event`}]},{name:`quoteClick`,description:`Emitted when clicking a quote in the composer / Вызывается при клике по цитате в композере`,properties:[{name:`item`,type:`ChatQuoteItem`}]},{name:`removeAttachment`,description:`Emitted when removing an attachment / Вызывается при удалении вложения`,properties:[{name:`item`,type:`ChatAttachmentItem`},{name:`index`,type:`number`}]},{name:`removeQuote`,description:`Emitted when removing a quote / Вызывается при удалении цитаты`,properties:[{name:`item`,type:`ChatQuoteItem`},{name:`index`,type:`number`}]},{name:`retryAttachment`,description:`Emitted when retrying a failed attachment / Вызывается при повторе загрузки вложения`,properties:[{name:`item`,type:`ChatAttachmentItem`},{name:`index`,type:`number`}]},{name:`stop`,description:`Emitted when stopping active AI generation / Вызывается при остановке генерации`},{name:`submit`,description:`Emitted when submitting the message / Вызывается при отправке сообщения`,properties:[{name:`data`,type:`ChatComposerSubmitData`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`string`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`string`}]}],b={component:`ChatComposer`,props:_,slots:v,events:y,defaults:h,wikiDesign:u}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,s)})))()}var w=r({ChatComposer:()=>O,ChatComposerContext:()=>k,ChatComposerEventSubmit:()=>A,ChatComposerTestStates:()=>j,__namedExportsOrder:()=>M,default:()=>D}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{a(),m(),C(),c(),p(),{expect:T,userEvent:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/ChatComposer`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:n=>({components:{D1ChatComposer:g},setup:()=>({args:n}),template:`
      <D1ChatComposer v-bind="args"/>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chatComposer`);await T(r).toBeInTheDocument()}},k={name:`Цитаты, вложения и стриминг`,render:()=>({components:{D1ChatComposer:g},setup(){return{quotes:[{id:`q1`,messageId:`m1`,author:`Assistant`,text:`Updated 00-constructors-dependencies.md`}],attachments:[{id:`a1`,name:`architecture.pdf`,size:245e3,status:`uploaded`},{id:`a2`,name:`screenshot.png`,size:84200,status:`uploading`,progress:65}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatComposer quote-inline :quotes="quotes" value="Please check this section"/>
          <D1ChatComposer :attachments="attachments" streaming value="Generating reply..."/>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-chatComposer`);await T(r.length).toBe(2),await T(r[0]).toHaveClass(`d1-chatComposer--quoteInline`),await T(r[1]).toHaveClass(`d1-chatComposer--streaming`)}},A={name:`Событие: submit`,render:()=>({components:{D1ChatComposer:g},setup(){let n=e(``);return{submittedText:n,onSubmit:r=>{n.value=r.text}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatComposer value="Hello chat" @submit="onSubmit"/>
          <div class="wiki-storybook-card">Submitted: <span data-testid="submitted">{{ submittedText }}</span></div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chatComposer__submitButton`);await E.click(r),await T(n.querySelector(`[data-testid="submitted"]`)).toHaveTextContent(`Hello chat`)}},j={name:`Тест: Отключённое и readonly состояния`,render:()=>({components:{D1ChatComposer:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatComposer disabled value="Disabled composer"/>
          <D1ChatComposer readonly value="Readonly composer"/>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-chatComposer`);await T(r.length).toBe(2),await T(r[0]).toHaveClass(`d1-chatComposer--disabled`),await T(r[1]).toHaveClass(`d1-chatComposer--readonly`)}},M=[`ChatComposer`,`ChatComposerContext`,`ChatComposerEventSubmit`,`ChatComposerTestStates`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatComposer },
    setup: () => ({ args }),
    template: \`
      <D1ChatComposer v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatComposer')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Цитаты, вложения и стриминг',
  render: () => ({
    components: { D1ChatComposer },
    setup() {
      const quotes: ChatQuoteItem[] = [
        { id: 'q1', messageId: 'm1', author: 'Assistant', text: 'Updated 00-constructors-dependencies.md' }
      ]
      const attachments: ChatAttachmentItem[] = [
        { id: 'a1', name: 'architecture.pdf', size: 245000, status: 'uploaded' },
        { id: 'a2', name: 'screenshot.png', size: 84200, status: 'uploading', progress: 65 }
      ]

      return { quotes, attachments }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatComposer quote-inline :quotes="quotes" value="Please check this section"/>
          <D1ChatComposer :attachments="attachments" streaming value="Generating reply..."/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatComposer')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveClass('d1-chatComposer--quoteInline')
    await expect(items[1]).toHaveClass('d1-chatComposer--streaming')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Событие: submit',
  render: () => ({
    components: { D1ChatComposer },
    setup() {
      const submittedText = ref('')
      const onSubmit = (data: ChatComposerSubmitData) => {
        submittedText.value = data.text
      }

      return { submittedText, onSubmit }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatComposer value="Hello chat" @submit="onSubmit"/>
          <div class="wiki-storybook-card">Submitted: <span data-testid="submitted">{{ submittedText }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const submitButton = canvasElement.querySelector('.d1-chatComposer__submitButton') as HTMLElement
    await userEvent.click(submitButton)
    await expect(canvasElement.querySelector('[data-testid="submitted"]')).toHaveTextContent('Hello chat')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключённое и readonly состояния',
  render: () => ({
    components: { D1ChatComposer },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatComposer disabled value="Disabled composer"/>
          <D1ChatComposer readonly value="Readonly composer"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatComposer')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveClass('d1-chatComposer--disabled')
    await expect(items[1]).toHaveClass('d1-chatComposer--readonly')
  }
}`,...j.parameters?.docs?.source}}}})))()}export{N as a,w as i,k as n,S as o,A as r,C as s,O as t};