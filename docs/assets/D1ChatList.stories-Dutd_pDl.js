import{n as U,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Pr as r,Vn as l,Yn as _,b,dr as v,fr as c,i,or as u,rr as ee,vi as te,yi as ne}from"./iframe-BzIxgMt0.js";import{n as re}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as ie,t}from"./AriaStaticInclude-BETaxNx0-CjxR1IYm.js";import{n,t as p}from"./TextInclude-BohJ98qL-CAHKJYGy.js";import{d,f,n as g,o,s,t as y}from"./wiki-B-HQl-Q9.js";import{a,n as x,o as S,t as C}from"./D1ChatListItem-CHKP5QsF.js";var w,T,E;function D(){return(D=U((()=>{b(),p(),S(),l(),t(),w=class extends i{constructorItems={list:{item:a,parameters:()=>[this.props,this.naming,this.components]},text:n.getConstrItem(this.props)};getEmptyText(){return this.i(`text`).chatEmpty}getItemBinds(e){return{...e,selected:this.props.selected!==void 0&&e.id===this.props.selected,onClick:()=>this.onSelect(e),onClickTo:()=>this.onSelect(e)}}onSelect=e=>{e.disabled||(this.emits?.(`select`,e.id,e),e.id!==this.props.selected&&this.emits?.(`update:selected`,e.id))}},T=class extends O{item;constructor(e,m,O,r=w){super(e,m,O),this.item=this.createLogic(r)}getItemSlots(){let e={};return this.slots?.avatar&&(e.avatar=this.slots.avatar),this.slots?.message&&(e.default=this.slots.message),this.slots?.meta&&(e.meta=this.slots.meta),e}renderItem=e=>u(`li`,{key:e.id,class:this.classes?.value.item},this.item.i(`list`).render(this.getItemSlots(),this.item.getItemBinds(e),()=>!0,`chatListItem-${e.id}`));renderList=()=>{let e=this.props.list;return e?.length?[u(`ul`,c(ie.label(this.props.ariaLabel),{key:`list`,class:this.classes?.value.list}),e.map(this.renderItem))]:[u(`div`,{key:`empty`,class:this.classes?.value.empty},this.slots?.empty?[this.slots.empty()]:this.item.getEmptyText())]};initClasses(){return{main:{},list:this.naming.getSubClass(`list`),item:this.naming.getSubClass(`item`),empty:this.naming.getSubClass(`empty`)}}initRender(){let e=this.renderList();return this.initSlot(`default`,e),u(`div`,c(this.getAttrs(),this.getRootBindings()),e)}},E={}})))()}var h;function k(){return(k=U((()=>{x(),h=C})))()}var A;function j(){return(j=U((()=>{D(),A={...E}})))()}var M;function N(){return(N=U((()=>{l(),D(),k(),j(),M=ee({name:`D1ChatList`,inheritAttrs:!1,__name:`D1ChatList`,props:v({ariaLabel:{},itemAttrs:{},textChatEmpty:{type:[String,Function]},list:{},selected:{}},A),emits:[`select`,`update:selected`],setup(e,{expose:m,emit:O}){let r=_(()=>({main:{"d1-chatList":!0}})),l=_(()=>({})),b=new T(`d1.chatList`,e,{emits:O,classes:r,styles:l,components:{chatListItem:h}}),v=b.render();return m(b.expose()),v}})})))()}var P;function F(){return(F=U((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=U((()=>{y(),j(),I=[{name:`ariaLabel`,type:`string`},{name:`itemAttrs`,type:`ConstrBind<ChatListItemProps>`},{name:`list`,type:`readonly ChatListData[]`},{name:`selected`,type:`ChatListItemId`},{name:`textChatEmpty`,type:`TextValue`}],L=[{name:`avatar`,description:`Custom avatar of a row / Пользовательский аватар строки`,properties:[{name:`props`,type:`(ChatListItemSlotData) | undefined`}]},{name:`default`,description:`Content after the rows, for example a loading indicator / Содержимое после строк, например индикатор загрузки`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`empty`,description:`Empty state content / Содержимое пустого состояния`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`message`,description:`Replaces the last message preview of a row / Заменяет превью сообщения строки`,properties:[{name:`props`,type:`(ChatListItemSlotData) | undefined`}]},{name:`meta`,description:`Extra marks next to the time of a row / Дополнительные отметки рядом со временем строки`,properties:[{name:`props`,type:`(ChatListItemSlotData) | undefined`}]}],R=[{name:`select`,description:`A conversation was chosen / Выбран диалог`,properties:[{name:`id`,type:`ChatListItemId`},{name:`item`,type:`ChatListData`}]},{name:`update:selected`,description:`New value of 'selected' / Новое значение 'selected'`,properties:[{name:`id`,type:`ChatListItemId`}]}],z={component:`ChatList`,props:I,slots:L,events:R,defaults:A,wikiDesign:g}})))()}var V;function H(){return(H=U((()=>{f(),o(),B(),V=new d(z.component,z.props,z.defaults,z.wikiDesign,s,re)})))()}var m=e({ChatList:()=>q,ChatListEventSelect:()=>Y,ChatListSelected:()=>J,ChatListSlots:()=>X,ChatListTestEmpty:()=>Z,__namedExportsOrder:()=>Q,default:()=>K}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=U((()=>{te(),F(),H(),l(),ne(),{expect:W,userEvent:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/ChatList`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},q={render:e=>({components:{D1ChatList:P},setup:()=>({args:e}),template:`
      <D1ChatList v-bind="args" :list="[{ id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 }, { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' }]"/>
    `}),play:async({canvasElement:e})=>{let m=e.querySelector(`.d1-chatList`);await W(m).toBeInTheDocument(),await W(m?.querySelectorAll(`li`).length).toBe(2)}},J={name:`Выбранный диалог`,render:()=>({components:{D1ChatList:P},setup(){return{list:[{id:`anna`,name:`Anna`,message:`See you tomorrow!`,time:`12:30`,unread:2},{id:`boris`,name:`Boris`,message:`Invoice attached`,time:`11:02`},{id:`chi`,name:`Chi`,message:`Blocked contact`,time:`Sun`,disabled:!0}],selected:r(`anna`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatList :list="list" v-model:selected="selected"/>
          <div class="wiki-storybook-card">Selected: <span data-testid="result">{{ selected }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let m=e.querySelectorAll(`.d1-chatList li > *`);await G.click(m[1]),await W(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`boris`)}},Y={name:`Событие: select`,render:()=>({components:{D1ChatList:P},setup(){let e=[{id:`anna`,name:`Anna`,message:`See you tomorrow!`,time:`12:30`,unread:2},{id:`boris`,name:`Boris`,message:`Invoice attached`,time:`11:02`},{id:`chi`,name:`Chi`,message:`Blocked contact`,time:`Sun`,disabled:!0}],m=r(``);return{list:e,result:m,onSelect:e=>{m.value=String(e)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatList :list="list" @select="onSelect"/>
          <div class="wiki-storybook-card">Opened: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let m=e.querySelectorAll(`.d1-chatList li > *`);await G.click(m[0]),await W(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`anna`)}},X={name:`Слоты`,render:()=>({components:{D1ChatList:P},setup(){return{list:[{id:`anna`,name:`Anna`,message:`See you tomorrow!`,time:`12:30`,unread:2},{id:`boris`,name:`Boris`,message:`Invoice attached`,time:`11:02`},{id:`chi`,name:`Chi`,message:`Blocked contact`,time:`Sun`,disabled:!0}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatList :list="list">
            <template #meta>
              <span data-testid="meta">Pinned</span>
            </template>
            <span data-testid="after">Load more</span>
          </D1ChatList>
        </div>
      
    `}),play:async({canvasElement:e})=>{await W(e.querySelectorAll(`[data-testid="meta"]`).length).toBe(3),await W(e.querySelector(`[data-testid="after"]`)).toBeInTheDocument()}},Z={name:`Тест: Пустой список и отключённая строка`,render:()=>({components:{D1ChatList:P},setup(){return{list:[{id:`anna`,name:`Anna`,message:`See you tomorrow!`,time:`12:30`,unread:2},{id:`boris`,name:`Boris`,message:`Invoice attached`,time:`11:02`},{id:`chi`,name:`Chi`,message:`Blocked contact`,time:`Sun`,disabled:!0}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatList :list="[]"/>
          <D1ChatList :list="list"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let m=e.querySelectorAll(`.d1-chatList`);await W(m[0]).toHaveTextContent(`No conversations yet`),await W(m[1]?.querySelectorAll(`li > *`)[2]).toBeDisabled()}},Q=[`ChatList`,`ChatListSelected`,`ChatListEventSelect`,`ChatListSlots`,`ChatListTestEmpty`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatList },
    setup: () => ({ args }),
    template: \`
      <D1ChatList v-bind="args" :list="[{ id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 }, { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' }]"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatList')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelectorAll('li').length).toBe(2)
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Выбранный диалог',
  render: () => ({
    components: { D1ChatList },
    setup() {
      const list = [
        { id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 },
        { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' },
        { id: 'chi', name: 'Chi', message: 'Blocked contact', time: 'Sun', disabled: true }
      ]

      const selected = ref('anna')

      return { list, selected }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatList :list="list" v-model:selected="selected"/>
          <div class="wiki-storybook-card">Selected: <span data-testid="result">{{ selected }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const buttons = canvasElement.querySelectorAll('.d1-chatList li > *')
    await userEvent.click(buttons[1] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('boris')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Событие: select',
  render: () => ({
    components: { D1ChatList },
    setup() {
      const list = [
        { id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 },
        { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' },
        { id: 'chi', name: 'Chi', message: 'Blocked contact', time: 'Sun', disabled: true }
      ]

      const result = ref('')
      const onSelect = (id: string | number) => {
        result.value = String(id)
      }

      return { list, result, onSelect }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatList :list="list" @select="onSelect"/>
          <div class="wiki-storybook-card">Opened: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const buttons = canvasElement.querySelectorAll('.d1-chatList li > *')
    await userEvent.click(buttons[0] as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('anna')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1ChatList },
    setup() {
      const list = [
        { id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 },
        { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' },
        { id: 'chi', name: 'Chi', message: 'Blocked contact', time: 'Sun', disabled: true }
      ]

      return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatList :list="list">
            <template #meta>
              <span data-testid="meta">Pinned</span>
            </template>
            <span data-testid="after">Load more</span>
          </D1ChatList>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-testid="meta"]').length).toBe(3)
    await expect(canvasElement.querySelector('[data-testid="after"]')).toBeInTheDocument()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пустой список и отключённая строка',
  render: () => ({
    components: { D1ChatList },
    setup() {
      const list = [
        { id: 'anna', name: 'Anna', message: 'See you tomorrow!', time: '12:30', unread: 2 },
        { id: 'boris', name: 'Boris', message: 'Invoice attached', time: '11:02' },
        { id: 'chi', name: 'Chi', message: 'Blocked contact', time: 'Sun', disabled: true }
      ]

      return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChatList :list="[]"/>
          <D1ChatList :list="list"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-chatList')
    await expect(items[0]).toHaveTextContent('No conversations yet')
    await expect(items[1]?.querySelectorAll('li > *')[2]).toBeDisabled()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{m as a,H as c,X as i,Y as n,$ as o,J as r,V as s,q as t};