import{n as B,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Pr as r,Tn as i,Tr as _,Vn as g,Yn as s,at as c,b,dr as ee,fr as u,i as te,or as p,pr as ne,rr as re,vi as ie,yi as ae}from"./iframe-iCmjGDZ9.js";import{t as m}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n as oe,t as se}from"./AriaStaticInclude-BETaxNx0-CArOb73m.js";import{n as ce,t as le}from"./TextInclude-BohJ98qL-BY9XCQfV.js";import{d,f,n,o,s as ue,t as de}from"./wiki-DYkaeY2K.js";import{n as et,t as tt}from"./Button-DAdgroZg.js";import{n as nt,t as rt}from"./ListFocusInclude-CWfAt4Xa-BtxRQPf2.js";import{a,n as v,o as y,t as l}from"./D1NotificationItem-Ch3F3zW5.js";var x,S,C;function w(){return(w=B((()=>{b(),g(),rt(),le(),y(),se(),x=class extends te{constructorItems={list:{item:a,parameters:()=>[this.props,this.naming,this.components]},text:ce.getConstrItem(this.props)};hidden=r([]);list=s(()=>{let e=new Set(this.hidden.value);return this.props.list?.filter(t=>!e.has(t.id))??[]});focus=new nt(this.element,()=>this.naming.getSubClass(`item`),()=>[this.naming.getSubClass(`empty`),this.naming.getSubClass(`list`)]);constructor(e,t,O,r,i,g){super(e,t,O,r,i,g),_(()=>this.props.list?.map(e=>e.id),this.onListChange),_(()=>this.hasUnread(),this.onUnreadChange)}getHeadline(){return this.i(`text`).notifications}getEmptyText(){return this.i(`text`).notificationEmpty}hasUnread(){return this.list.value.some(e=>e.unread)}getItemBinds(e){return{...e,onClick:()=>this.emits?.(`select`,e.id,e),onClickTo:()=>this.emits?.(`select`,e.id,e),onRemove:()=>this.onRemove(e)}}getReadAllBinds(){return{type:`button`,label:this.i(`text`).markAllRead,onClick:this.onReadAll}}onRemove=e=>{let t=this.focus.capture(!0);this.emits?.(`remove`,e.id,e),(this.props.autoHide||this.props.itemAttrs?.autoHide||e.autoHide)&&this.hidden.value.push(e.id),t()};onReadAll=()=>{this.emits?.(`readAll`)};onListChange=e=>{if(this.hidden.value.length){let t=new Set(e);this.hidden.value=this.hidden.value.filter(e=>t.has(e))}};onUnreadChange=e=>{if(e||!i())return;let t=this.element.value?.querySelector(`.${this.naming.getSubClass(`readAll`)}`);t&&t===document.activeElement&&ne(()=>{this.focus.isLost()&&this.focus.focus(0)}).then()}},S=class extends O{item;constructor(e,t,O,r=x){super(e,t,O),this.item=this.createLogic(r)}getItemSlots(){let e={};return this.slots?.icon&&(e.icon=this.slots.icon),this.slots?.description&&(e.default=this.slots.description),this.slots?.actions&&(e.actions=this.slots.actions),e}renderHeader=()=>{if(this.props.headerHide)return[];let e=[p(`div`,{key:`title`,class:this.classes?.value.title},this.item.getHeadline())];return!this.props.readAllHide&&this.item.hasUnread()&&e.push(...this.components?.render(`button`,u(c(this.item.getReadAllBinds()),c(this.props.buttonAttrs??{}),{class:this.classes?.value.readAll}),void 0,`notificationReadAll`)??[]),[p(`div`,{key:`header`,class:this.classes?.value.header},e)]};renderItem=e=>p(`li`,{key:e.id,class:this.classes?.value.item},this.item.i(`list`).render(this.getItemSlots(),this.item.getItemBinds(e),()=>!0,`notificationItem-${e.id}`));renderList=()=>{let e=this.item.list.value;return e.length?[p(`ul`,u(oe.label(this.props.ariaLabel??this.item.getHeadline()),{key:`list`,class:this.classes?.value.list,tabindex:`-1`}),e.map(this.renderItem))]:[p(`div`,{key:`empty`,class:this.classes?.value.empty,tabindex:`-1`},this.slots?.empty?[this.slots.empty()]:this.item.getEmptyText())]};initClasses(){return{main:{},header:this.naming.getSubClass(`header`),title:this.naming.getSubClass(`title`),readAll:this.naming.getSubClass(`readAll`),list:this.naming.getSubClass(`list`),item:this.naming.getSubClass(`item`),empty:this.naming.getSubClass(`empty`)}}initRender(){let e=[...this.renderHeader(),...this.renderList()];return this.initSlot(`default`,e),p(`div`,u(this.getAttrs(),this.getRootBindings()),e)}},C={}})))()}var T;function E(){return(E=B((()=>{v(),T=l})))()}var D;function h(){return(h=B((()=>{w(),D={...C}})))()}var k;function A(){return(A=B((()=>{g(),w(),et(),E(),h(),k=re({name:`D1NotificationList`,inheritAttrs:!1,__name:`D1NotificationList`,props:ee({ariaLabel:{},buttonAttrs:{},itemAttrs:{},textMarkAllRead:{type:[String,Function]},textNotificationEmpty:{type:[String,Function]},textNotifications:{type:[String,Function]},list:{},headerHide:{type:Boolean},readAllHide:{type:Boolean},autoHide:{type:Boolean}},D),emits:[`select`,`remove`,`readAll`],setup(e,{expose:t,emit:O}){let r=s(()=>({main:{"d1-notificationList":!0}})),i=s(()=>({})),_=new S(`d1.notificationList`,e,{emits:O,classes:r,styles:i,components:{button:tt,notificationItem:T},compMod:{notificationReadAll:{text:!0,roundedFull:!0,size:`sm`}}}),g=_.render();return t(_.expose()),g}})})))()}var j;function M(){return(M=B((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=B((()=>{de(),h(),N=[{name:`ariaLabel`,type:`string`},{name:`autoHide`,type:`boolean`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`headerHide`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<NotificationItemProps>`},{name:`list`,type:`readonly NotificationListData[]`},{name:`readAllHide`,type:`boolean`},{name:`textMarkAllRead`,type:`TextValue`},{name:`textNotificationEmpty`,type:`TextValue`},{name:`textNotifications`,type:`TextValue`}],P=[{name:`actions`,description:`Buttons of a notification / Кнопки уведомления`,properties:[{name:`props`,type:`(NotificationItemSlotData) | undefined`}]},{name:`default`,description:`Content after the list, for example a link to all notifications / Содержимое после списка, например ссылка на все уведомления`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`description`,description:`Replaces the description of a notification / Заменяет текст уведомления`,properties:[{name:`props`,type:`(NotificationItemSlotData) | undefined`}]},{name:`empty`,description:`Empty state content / Содержимое пустого состояния`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`icon`,description:`Custom icon of a notification / Пользовательская иконка уведомления`,properties:[{name:`props`,type:`(NotificationItemSlotData) | undefined`}]}],F=[{name:`readAll`,description:`All notifications have to be marked as read / Нужно отметить все уведомления прочитанными`},{name:`remove`,description:`The dismiss button of a notification was pressed / Нажата кнопка скрытия уведомления`,properties:[{name:`id`,type:`NotificationItemId`},{name:`item`,type:`NotificationListData`}]},{name:`select`,description:`A notification was chosen / Выбрано уведомление`,properties:[{name:`id`,type:`NotificationItemId`},{name:`item`,type:`NotificationListData`}]}],I={component:`NotificationList`,props:N,slots:P,events:F,defaults:D,wikiDesign:n}})))()}var R;function z(){return(z=B((()=>{f(),o(),L(),R=new d(I.component,I.props,I.defaults,I.wikiDesign,ue,m)})))()}var t=e({NotificationList:()=>W,NotificationListAutoHide:()=>K,NotificationListEventReadAll:()=>Y,NotificationListEventRemove:()=>J,NotificationListEventSelect:()=>q,NotificationListHeaderHide:()=>G,NotificationListSlots:()=>X,NotificationListTestEmpty:()=>Z,__namedExportsOrder:()=>Q,default:()=>U}),V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=B((()=>{ie(),M(),z(),g(),ae(),{expect:V,userEvent:H}=__STORYBOOK_MODULE_TEST__,U={title:`Ui/NotificationList`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},W={render:e=>({components:{D1NotificationList:j},setup:()=>({args:e}),template:`
      <D1NotificationList v-bind="args" :list="[{ id: 1, headline: 'Order shipped', unread: true, removable: true }, { id: 2, headline: 'Payment received' }]"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-notificationList`);await V(t?.querySelectorAll(`li`).length).toBe(2),await V(t?.querySelector(`.d1-notificationList__readAll`)).toBeInTheDocument()}},G={name:`Шапка и «прочитать все»`,render:()=>({components:{D1NotificationList:j},setup(){return{list:[{id:1,headline:`Order shipped`,description:`It is on its way.`,unread:!0,removable:!0},{id:2,headline:`Payment received`,description:`Confirmed.`,removable:!0}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list" header-hide/>
          <D1NotificationList :list="list" read-all-hide/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-notificationList`);await V(t[0]?.querySelector(`.d1-notificationList__header`)).not.toBeInTheDocument(),await V(t[1]?.querySelector(`.d1-notificationList__readAll`)).not.toBeInTheDocument()}},K={name:`Автоскрытие`,render:()=>({components:{D1NotificationList:j},setup(){return{list:[{id:1,headline:`Order shipped`,description:`It is on its way.`,removable:!0}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list" autoHide/>
        </div>
      
    `}),play:async({canvasElement:e})=>{await H.click(e.querySelector(`li [class*="__remove"]`)),await V(e.querySelector(`.d1-notificationList`)).toHaveTextContent(`No notifications`)}},q={name:`Событие: select`,render:()=>({components:{D1NotificationList:j},setup(){let e=[{id:1,headline:`Order shipped`,description:`It is on its way.`,unread:!0,removable:!0},{id:2,headline:`Payment received`,description:`Confirmed.`,removable:!0}],t=r(``);return{list:e,result:t,onSelect:e=>{t.value=String(e)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list" @select="onSelect"/>
          <div class="wiki-storybook-card">Opened: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await H.click(e.querySelector(`li [class*="__area"]`)),await V(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`1`)}},J={name:`Событие: remove`,render:()=>({components:{D1NotificationList:j},setup(){let e=[{id:1,headline:`Order shipped`,description:`It is on its way.`,unread:!0,removable:!0},{id:2,headline:`Payment received`,description:`Confirmed.`,removable:!0}],t=r(``);return{list:e,result:t,onRemove:e=>{t.value=String(e)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list" @remove="onRemove"/>
          <div class="wiki-storybook-card">Dismissed: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await H.click(e.querySelector(`li [class*="__remove"]`)),await V(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`1`)}},Y={name:`Событие: readAll`,render:()=>({components:{D1NotificationList:j},setup(){let e=[{id:1,headline:`Order shipped`,description:`It is on its way.`,unread:!0,removable:!0},{id:2,headline:`Payment received`,description:`Confirmed.`,removable:!0}],t=r(``);return{list:e,result:t,onReadAll:()=>{t.value=`done`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list" @read-all="onReadAll"/>
          <div class="wiki-storybook-card">Read all: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await H.click(e.querySelector(`.d1-notificationList__readAll`)),await V(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`done`)}},X={name:`Слоты`,render:()=>({components:{D1NotificationList:j},setup(){return{list:[{id:1,headline:`Order shipped`,description:`It is on its way.`,unread:!0,removable:!0},{id:2,headline:`Payment received`,description:`Confirmed.`,removable:!0}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list">
            <template #actions>
              <span data-testid="actions">Open</span>
            </template>
            <span data-testid="after">All notifications</span>
          </D1NotificationList>
        </div>
      
    `}),play:async({canvasElement:e})=>{await V(e.querySelectorAll(`[data-testid="actions"]`).length).toBe(2),await V(e.querySelector(`[data-testid="after"]`)).toBeInTheDocument()}},Z={name:`Тест: Пустой список`,render:()=>({components:{D1NotificationList:j},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="[]"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-notificationList`);await V(t).toHaveTextContent(`No notifications`),await V(t?.querySelector(`.d1-notificationList__readAll`)).not.toBeInTheDocument()}},Q=[`NotificationList`,`NotificationListHeaderHide`,`NotificationListAutoHide`,`NotificationListEventSelect`,`NotificationListEventRemove`,`NotificationListEventReadAll`,`NotificationListSlots`,`NotificationListTestEmpty`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1NotificationList },
    setup: () => ({ args }),
    template: \`
      <D1NotificationList v-bind="args" :list="[{ id: 1, headline: 'Order shipped', unread: true, removable: true }, { id: 2, headline: 'Payment received' }]"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-notificationList')
    await expect(component?.querySelectorAll('li').length).toBe(2)
    await expect(component?.querySelector('.d1-notificationList__readAll')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Шапка и «прочитать все»',
  render: () => ({
    components: { D1NotificationList },
    setup() {
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', unread: true, removable: true },
        { id: 2, headline: 'Payment received', description: 'Confirmed.', removable: true }
      ]

      return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list" header-hide/>
          <D1NotificationList :list="list" read-all-hide/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-notificationList')
    await expect(items[0]?.querySelector('.d1-notificationList__header')).not.toBeInTheDocument()
    await expect(items[1]?.querySelector('.d1-notificationList__readAll')).not.toBeInTheDocument()
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Автоскрытие',
  render: () => ({
    components: { D1NotificationList },
    setup() {
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', removable: true }
      ]

      return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list" autoHide/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('li [class*="__remove"]') as HTMLElement)
    await expect(canvasElement.querySelector('.d1-notificationList')).toHaveTextContent('No notifications')
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Событие: select',
  render: () => ({
    components: { D1NotificationList },
    setup() {
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', unread: true, removable: true },
        { id: 2, headline: 'Payment received', description: 'Confirmed.', removable: true }
      ]

      const result = ref('')
      const onSelect = (id: string | number) => {
        result.value = String(id)
      }

      return { list, result, onSelect }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list" @select="onSelect"/>
          <div class="wiki-storybook-card">Opened: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('li [class*="__area"]') as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Событие: remove',
  render: () => ({
    components: { D1NotificationList },
    setup() {
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', unread: true, removable: true },
        { id: 2, headline: 'Payment received', description: 'Confirmed.', removable: true }
      ]

      const result = ref('')
      const onRemove = (id: string | number) => {
        result.value = String(id)
      }

      return { list, result, onRemove }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list" @remove="onRemove"/>
          <div class="wiki-storybook-card">Dismissed: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('li [class*="__remove"]') as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('1')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Событие: readAll',
  render: () => ({
    components: { D1NotificationList },
    setup() {
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', unread: true, removable: true },
        { id: 2, headline: 'Payment received', description: 'Confirmed.', removable: true }
      ]

      const result = ref('')
      const onReadAll = () => {
        result.value = 'done'
      }

      return { list, result, onReadAll }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list" @read-all="onReadAll"/>
          <div class="wiki-storybook-card">Read all: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('.d1-notificationList__readAll') as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('done')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1NotificationList },
    setup() {
      const list = [
        { id: 1, headline: 'Order shipped', description: 'It is on its way.', unread: true, removable: true },
        { id: 2, headline: 'Payment received', description: 'Confirmed.', removable: true }
      ]

      return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="list">
            <template #actions>
              <span data-testid="actions">Open</span>
            </template>
            <span data-testid="after">All notifications</span>
          </D1NotificationList>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-testid="actions"]').length).toBe(2)
    await expect(canvasElement.querySelector('[data-testid="after"]')).toBeInTheDocument()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пустой список',
  render: () => ({
    components: { D1NotificationList },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationList :list="[]"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-notificationList')
    await expect(component).toHaveTextContent('No notifications')
    await expect(component?.querySelector('.d1-notificationList__readAll')).not.toBeInTheDocument()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{J as a,X as c,z as d,Y as i,$ as l,W as n,q as o,K as r,G as s,t,R as u};