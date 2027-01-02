import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as s,Vn as c,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t}from"./wiki-_4Is9OVk.js";import{i,n as m,r as h,t as g}from"./D1NotificationItem-BgYmPYEV.js";var _,v,y,b;function x(){return(x=e((()=>{t(),i(),_=[{name:`autoHide`,type:`boolean`},{name:`avatar`,type:`string | ConstrBind<AvatarProps>`},{name:`avatarAttrs`,type:`ConstrBind<AvatarProps>`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`description`,type:`string`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`headline`,type:`string`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconRemove`,type:`IconValue<IconProps>`},{name:`iconTurn`,type:`boolean`},{name:`id`,type:`NotificationItemId`},{name:`index`,type:`string | number`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`removable`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`textClose`,type:`TextValue`},{name:`textUnread`,type:`TextValue`},{name:`time`,type:`string`},{name:`timeTitle`,type:`string`},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`unread`,type:`boolean`},{name:`value`,type:`EventClickValue['value']`}],v=[{name:`actions`,description:`Buttons of the notification, outside the clickable area / Кнопки уведомления вне кликабельной области`,properties:[{name:`props`,type:`(NotificationItemSlotData) | undefined`}]},{name:`default`,description:`Replaces the description / Заменяет текст уведомления`,properties:[{name:`props`,type:`(NotificationItemSlotData) | undefined`}]},{name:`icon`,description:`Custom icon or picture / Пользовательская иконка или картинка`,properties:[{name:`props`,type:`(NotificationItemSlotData) | undefined`}]}],y=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`remove`,description:`The dismiss button was pressed / Нажата кнопка скрытия`,properties:[{name:`id?`,type:`NotificationItemId | undefined`}]}],b={component:`NotificationItem`,props:_,slots:v,events:y,defaults:h,wikiDesign:u}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,n)})))()}var w=r({NotificationItem:()=>O,NotificationItemAutoHide:()=>A,NotificationItemEventRemove:()=>j,NotificationItemSlots:()=>M,NotificationItemTestClick:()=>P,NotificationItemTestStates:()=>N,NotificationItemUnread:()=>k,__namedExportsOrder:()=>F,default:()=>D}),T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{a(),m(),C(),c(),p(),{expect:T,userEvent:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/NotificationItem`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:e=>({components:{D1NotificationItem:g},setup:()=>({args:e}),template:`
      <D1NotificationItem v-bind="args" headline="Order shipped" description="Order #4821 is on its way." time="5 min ago"/>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-notificationItem`);await T(r).toHaveTextContent(`Order shipped`),await T(r?.querySelector(`.d1-notificationItem__area`)).toBeInTheDocument()}},k={name:`Не прочитано`,render:()=>({components:{D1NotificationItem:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem icon="mail" headline="New" description="Unread notification." unread/>
          <D1NotificationItem icon="mail" headline="Old" description="Read notification."/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-notificationItem`);await T(r[0]).toHaveClass(`d1-notificationItem--unread`),await T(r[1]).not.toHaveClass(`d1-notificationItem--unread`)}},A={name:`Автоскрытие`,render:()=>({components:{D1NotificationItem:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem headline="Dismiss me" removable autoHide/>
        </div>
      
    `}),play:async({canvasElement:e})=>{await E.click(e.querySelector(`.d1-notificationItem__remove`)),await T(e.querySelector(`.d1-notificationItem`)).not.toBeInTheDocument()}},j={name:`Событие: remove`,render:()=>({components:{D1NotificationItem:g},setup(){let e=s(``);return{result:e,onRemove:r=>{e.value=String(r)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem id="7" headline="Dismiss me" removable @remove="onRemove"/>
          <div class="wiki-storybook-card">Dismissed: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await E.click(e.querySelector(`.d1-notificationItem__remove`)),await T(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`7`)}},M={name:`Слоты`,render:()=>({components:{D1NotificationItem:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem headline="Invitation">
            <template #default>
              <span data-testid="description">Join the team</span>
            </template>
            <template #actions>
              <button type="button" class="wiki-storybook-button">Accept</button>
            </template>
          </D1NotificationItem>
        </div>
      
    `}),play:async({canvasElement:e})=>{await T(e.querySelector(`[data-testid="description"]`)).toBeInTheDocument(),await T(e.querySelector(`.d1-notificationItem__actions button`)).toHaveTextContent(`Accept`)}},N={name:`Тест: Отключённое и ссылка`,render:()=>({components:{D1NotificationItem:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem headline="Disabled" disabled removable/>
          <D1NotificationItem headline="Link" href="#notification"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-notificationItem`);await T(r[0]?.querySelector(`.d1-notificationItem__area`)).toBeDisabled(),await T(r[1]?.querySelector(`.d1-notificationItem__area`)?.tagName).toBe(`A`)}},P={name:`Тест: Клик`,render:()=>({components:{D1NotificationItem:g},setup(){let e=s(``);return{result:e,onClick:()=>{e.value=`clicked`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem headline="Open me" @click="onClick"/>
          <div class="wiki-storybook-card">Clicks: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await E.click(e.querySelector(`.d1-notificationItem__area`)),await T(e.querySelector(`[data-testid="result"]`)).toHaveTextContent(`clicked`)}},F=[`NotificationItem`,`NotificationItemUnread`,`NotificationItemAutoHide`,`NotificationItemEventRemove`,`NotificationItemSlots`,`NotificationItemTestStates`,`NotificationItemTestClick`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1NotificationItem },
    setup: () => ({ args }),
    template: \`
      <D1NotificationItem v-bind="args" headline="Order shipped" description="Order #4821 is on its way." time="5 min ago"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-notificationItem')
    await expect(component).toHaveTextContent('Order shipped')
    await expect(component?.querySelector('.d1-notificationItem__area')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Не прочитано',
  render: () => ({
    components: { D1NotificationItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem icon="mail" headline="New" description="Unread notification." unread/>
          <D1NotificationItem icon="mail" headline="Old" description="Read notification."/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-notificationItem')
    await expect(items[0]).toHaveClass('d1-notificationItem--unread')
    await expect(items[1]).not.toHaveClass('d1-notificationItem--unread')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Автоскрытие',
  render: () => ({
    components: { D1NotificationItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem headline="Dismiss me" removable autoHide/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('.d1-notificationItem__remove') as HTMLElement)
    await expect(canvasElement.querySelector('.d1-notificationItem')).not.toBeInTheDocument()
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Событие: remove',
  render: () => ({
    components: { D1NotificationItem },
    setup() {
      const result = ref('')
      const onRemove = (id: string | number) => {
        result.value = String(id)
      }

      return { result, onRemove }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem id="7" headline="Dismiss me" removable @remove="onRemove"/>
          <div class="wiki-storybook-card">Dismissed: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('.d1-notificationItem__remove') as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('7')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1NotificationItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem headline="Invitation">
            <template #default>
              <span data-testid="description">Join the team</span>
            </template>
            <template #actions>
              <button type="button" class="wiki-storybook-button">Accept</button>
            </template>
          </D1NotificationItem>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="description"]')).toBeInTheDocument()
    await expect(canvasElement.querySelector('.d1-notificationItem__actions button')).toHaveTextContent('Accept')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключённое и ссылка',
  render: () => ({
    components: { D1NotificationItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem headline="Disabled" disabled removable/>
          <D1NotificationItem headline="Link" href="#notification"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-notificationItem')
    await expect(items[0]?.querySelector('.d1-notificationItem__area')).toBeDisabled()
    await expect(items[1]?.querySelector('.d1-notificationItem__area')?.tagName).toBe('A')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Клик',
  render: () => ({
    components: { D1NotificationItem },
    setup() {
      const result = ref('')
      const onClick = () => {
        result.value = 'clicked'
      }

      return { result, onClick }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NotificationItem headline="Open me" @click="onClick"/>
          <div class="wiki-storybook-card">Clicks: <span data-testid="result">{{ result }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('.d1-notificationItem__area') as HTMLElement)
    await expect(canvasElement.querySelector('[data-testid="result"]')).toHaveTextContent('clicked')
  }
}`,...P.parameters?.docs?.source}}}})))()}export{M as a,S as c,j as i,C as l,O as n,k as o,A as r,I as s,w as t};