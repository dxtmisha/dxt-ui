import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as u,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r as h,t as g}from"./D1ChatQuote-DNUbs1f1.js";var _,v,y,b;function x(){return(x=n((()=>{c(),i(),_=[{name:`author`,type:`string`},{name:`clickable`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconQuote`,type:`IconValue<IconProps>`},{name:`iconRemove`,type:`IconValue<IconProps>`},{name:`iconTurn`,type:`boolean`},{name:`id`,type:`string`},{name:`inline`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`maxLength`,type:`number`},{name:`messageId`,type:`string`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`removable`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`text`,type:`string`},{name:`textQuote`,type:`TextValue`},{name:`textRemoveQuote`,type:`TextValue`}],v=[{name:`author`,description:`Custom author header content / Пользовательское содержимое имени автора`,properties:[{name:`props`,type:`(ChatQuoteSlotData) | undefined`}]},{name:`default`,description:`Custom quote text content / Пользовательское содержимое текста цитаты`,properties:[{name:`props`,type:`(ChatQuoteSlotData) | undefined`}]}],y=[{name:`click`,description:`Triggered when a clickable quote body is activated / Вызывается при активации кликабельного тела цитаты`,properties:[{name:`item`,type:`ChatQuoteItem`}]},{name:`remove`,description:`Triggered when the remove button is clicked / Вызывается при нажатии на кнопку удаления`,properties:[{name:`item`,type:`ChatQuoteItem`}]}],b={component:`ChatQuote`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,t)})))()}var w=r({ChatQuote:()=>O,ChatQuoteEventRemove:()=>A,ChatQuoteInline:()=>k,ChatQuoteTestStates:()=>j,__namedExportsOrder:()=>M,default:()=>D}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{p(),m(),C(),u(),a(),{expect:T,userEvent:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/ChatQuote`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:n=>({components:{D1ChatQuote:g},setup:()=>({args:n}),template:`
      <D1ChatQuote
      v-bind="args"
      :author="args.author ?? 'Assistant'"
      :text="args.text ?? 'Your parcel is on the way and arrives tomorrow.'"
    />
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chatQuote`);await T(r).toBeInTheDocument()}},k={name:`Строчный и блочный режимы`,render:()=>({components:{D1ChatQuote:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatQuote
            author="Assistant"
            text="Check the token schema before regenerating design styles."
            clickable
          />
          <D1ChatQuote
            text="Updated 00-constructors-dependencies.md with new coverage metrics"
            inline
            removable
            :max-length="34"
          />
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-chatQuote`);await T(r.length).toBe(2),await T(r[0]).toHaveClass(`d1-chatQuote--clickable`),await T(r[1]).toHaveClass(`d1-chatQuote--inline`)}},A={name:`Событие: remove`,render:()=>({components:{D1ChatQuote:g},setup(){let n=e(``);return{removedText:n,onRemove:r=>{n.value=r.text}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatQuote
            text="Selected fragment to remove"
            inline
            removable
            @remove="onRemove"
          />
          <div class="wiki-storybook-card">Removed: <span data-testid="removed">{{ removedText }}</span></div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chatQuote__remove`);await E.click(r),await T(n.querySelector(`[data-testid="removed"]`)).toHaveTextContent(`Selected fragment to remove`)}},j={name:`Тест: Отключённое, кликабельное состояния и усечение`,render:()=>({components:{D1ChatQuote:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatQuote text="Disabled quote" clickable removable disabled/>
          <D1ChatQuote text="Long text that gets truncated cleanly" :max-length="12"/>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-chatQuote`);await T(r.length).toBe(2),await T(r[0]).toHaveClass(`d1-chatQuote--disabled`),await T(r[1]?.querySelector(`.d1-chatQuote__text`)?.textContent).toBe(`Long text th…`)}},M=[`ChatQuote`,`ChatQuoteInline`,`ChatQuoteEventRemove`,`ChatQuoteTestStates`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatQuote },
    setup: () => ({ args }),
    template: \`
      <D1ChatQuote
      v-bind="args"
      :author="args.author ?? 'Assistant'"
      :text="args.text ?? 'Your parcel is on the way and arrives tomorrow.'"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatQuote')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Строчный и блочный режимы',
  render: () => ({
    components: { D1ChatQuote },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatQuote
            author="Assistant"
            text="Check the token schema before regenerating design styles."
            clickable
          />
          <D1ChatQuote
            text="Updated 00-constructors-dependencies.md with new coverage metrics"
            inline
            removable
            :max-length="34"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatQuote')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveClass('d1-chatQuote--clickable')
    await expect(items[1]).toHaveClass('d1-chatQuote--inline')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Событие: remove',
  render: () => ({
    components: { D1ChatQuote },
    setup() {
      const removedText = ref('')
      const onRemove = (item: ChatQuoteItem) => {
        removedText.value = item.text
      }

      return { removedText, onRemove }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatQuote
            text="Selected fragment to remove"
            inline
            removable
            @remove="onRemove"
          />
          <div class="wiki-storybook-card">Removed: <span data-testid="removed">{{ removedText }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const removeButton = canvasElement.querySelector('.d1-chatQuote__remove') as HTMLElement
    await userEvent.click(removeButton)
    await expect(canvasElement.querySelector('[data-testid="removed"]')).toHaveTextContent('Selected fragment to remove')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключённое, кликабельное состояния и усечение',
  render: () => ({
    components: { D1ChatQuote },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatQuote text="Disabled quote" clickable removable disabled/>
          <D1ChatQuote text="Long text that gets truncated cleanly" :max-length="12"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatQuote')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveClass('d1-chatQuote--disabled')
    await expect(items[1]?.querySelector('.d1-chatQuote__text')?.textContent).toBe('Long text th…')
  }
}`,...j.parameters?.docs?.source}}}})))()}export{N as a,w as i,A as n,S as o,k as r,C as s,O as t};