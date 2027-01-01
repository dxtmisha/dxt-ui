import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,vi as p,yi as a}from"./iframe-BzIxgMt0.js";import{n as u}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{i,n as m,r as h,t as g}from"./D1ChatListItem-CHKP5QsF.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`avatar`,type:`string | ConstrBind<AvatarProps>`},{name:`avatarAttrs`,type:`ConstrBind<AvatarProps>`},{name:`badgeAttrs`,type:`ConstrBind<BadgeProps>`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`focus`,type:`boolean`},{name:`href`,type:`string`},{name:`id`,type:`ChatListItemId`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`message`,type:`string`},{name:`name`,type:`string`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`selected`,type:`boolean`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`textChatTyping`,type:`TextValue`},{name:`textUnread`,type:`TextValue`},{name:`time`,type:`string`},{name:`timeTitle`,type:`string`},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`typing`,type:`boolean`},{name:`unread`,type:`number`},{name:`value`,type:`EventClickValue['value']`}],v=[{name:`avatar`,description:`Custom avatar / Пользовательский аватар`,properties:[{name:`props`,type:`(ChatListItemSlotData) | undefined`}]},{name:`default`,description:`Replaces the last message preview / Заменяет превью последнего сообщения`,properties:[{name:`props`,type:`(ChatListItemSlotData) | undefined`}]},{name:`meta`,description:`Extra marks next to the time, for example pinned / Дополнительные отметки рядом со временем, например «закреплён»`,properties:[{name:`props`,type:`(ChatListItemSlotData) | undefined`}]}],y=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]}],b={component:`ChatListItem`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=r({ChatListItem:()=>O,ChatListItemSlots:()=>A,ChatListItemTestClick:()=>M,ChatListItemTestStates:()=>j,ChatListItemUnread:()=>k,__namedExportsOrder:()=>N,default:()=>D}),T,E,D,O,k,A,j,M,N;function P(){return(P=n((()=>{p(),m(),C(),c(),a(),{expect:T,userEvent:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/ChatListItem`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:n=>({components:{D1ChatListItem:g},setup:()=>({args:n}),template:`
      <D1ChatListItem v-bind="args" name="Anna" message="See you tomorrow!" time="12:30"/>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chatListItem`);await T(r).toHaveTextContent(`Anna`),await T(r).toHaveTextContent(`See you tomorrow!`)}},k={name:`Непрочитанные и набор текста`,render:()=>({components:{D1ChatListItem:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatListItem name="Boris" message="Invoice attached" time="11:02" :unread="3"/>
          <D1ChatListItem name="Chi" time="10:00" typing/>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-chatListItem`);await T(r[0]).toHaveClass(`d1-chatListItem--unread`),await T(r[0]).toHaveTextContent(`3`),await T(r[1]).toHaveClass(`d1-chatListItem--typing`),await T(r[1]).toHaveTextContent(`Typing`)}},A={name:`Слоты`,render:()=>({components:{D1ChatListItem:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatListItem name="Anna" time="12:00">
            <template #default>
              <span data-testid="preview">Photo</span>
            </template>
            <template #meta>
              <span data-testid="meta">Pinned</span>
            </template>
          </D1ChatListItem>
        </div>
      
    `}),play:async({canvasElement:n})=>{await T(n.querySelector(`[data-testid="preview"]`)).toBeInTheDocument(),await T(n.querySelector(`[data-testid="meta"]`)).toBeInTheDocument()}},j={name:`Тест: Выбранный, отключённый и ссылка`,render:()=>({components:{D1ChatListItem:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatListItem name="Selected" selected/>
          <D1ChatListItem name="Disabled" disabled/>
          <D1ChatListItem name="Link" href="#chat"/>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-chatListItem`);await T(r[0]).toHaveClass(`d1-chatListItem--selected`),await T(r[1]).toBeDisabled(),await T(r[2]?.tagName).toBe(`A`)}},M={name:`Тест: Клик`,render:()=>({components:{D1ChatListItem:g},setup(){let n=e(0);return{count:n,onClick:()=>{n.value++}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatListItem name="Anna" @click="onClick"/>
          <div class="wiki-storybook-card">Clicks: <span data-testid="result">{{ count }}</span></div>
        </div>
      
    `}),play:async({canvasElement:n})=>{await E.click(n.querySelector(`.d1-chatListItem`)),await T(n.querySelector(`[data-testid="result"]`)).toHaveTextContent(`1`)}},N=[`ChatListItem`,`ChatListItemUnread`,`ChatListItemSlots`,`ChatListItemTestStates`,`ChatListItemTestClick`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatListItem },
    setup: () => ({ args }),
    template: \`
      <D1ChatListItem v-bind="args" name="Anna" message="See you tomorrow!" time="12:30"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatListItem')
    await expect(component).toHaveTextContent('Anna')
    await expect(component).toHaveTextContent('See you tomorrow!')
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Непрочитанные и набор текста',
  render: () => ({
    components: { D1ChatListItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatListItem name="Boris" message="Invoice attached" time="11:02" :unread="3"/>
          <D1ChatListItem name="Chi" time="10:00" typing/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatListItem')
    await expect(items[0]).toHaveClass('d1-chatListItem--unread')
    await expect(items[0]).toHaveTextContent('3')
    await expect(items[1]).toHaveClass('d1-chatListItem--typing')
    await expect(items[1]).toHaveTextContent('Typing')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1ChatListItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatListItem name="Anna" time="12:00">
            <template #default>
              <span data-testid="preview">Photo</span>
            </template>
            <template #meta>
              <span data-testid="meta">Pinned</span>
            </template>
          </D1ChatListItem>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="preview"]')).toBeInTheDocument()
    await expect(canvasElement.querySelector('[data-testid="meta"]')).toBeInTheDocument()
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Выбранный, отключённый и ссылка',
  render: () => ({
    components: { D1ChatListItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatListItem name="Selected" selected/>
          <D1ChatListItem name="Disabled" disabled/>
          <D1ChatListItem name="Link" href="#chat"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatListItem')
    await expect(items[0]).toHaveClass('d1-chatListItem--selected')
    await expect(items[1]).toBeDisabled()
    await expect(items[2]?.tagName).toBe('A')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Клик',
  render: () => ({
    components: { D1ChatListItem },
    setup() {
      const count = ref(0)
      const onClick = () => {
        count.value++
      }

      return { count, onClick }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatListItem name="Anna" @click="onClick"/>
          <div class="wiki-storybook-card">Clicks: <span data-testid="result">{{ count }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('.d1-chatListItem') as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}`,...M.parameters?.docs?.source}}}})))()}export{P as a,w as i,A as n,S as o,k as r,C as s,O as t};