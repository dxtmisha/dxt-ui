import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{n as p,t as m}from"./D1Skeleton-F1XB6x8C.js";import{i as h,n as g,r as _,t as v}from"./D1TabItem-P2Ns0vvw.js";var y,b,x,S;function C(){return(C=e((()=>{f(),h(),y=[{name:`adaptive`,type:`string`,option:[`iconAlways`,`auto`,`iconSm`,`iconMd`,`iconLg`,`iconXl`,`icon2xl`,`fullSm`,`fullMd`,`fullLg`,`fullXl`,`full2xl`]},{name:`badge`,type:`string | number | ConstrBind<BadgeProps>`},{name:`badgeAttrs`,type:`ConstrBind<BadgeProps>`},{name:`badgeDot`,type:`boolean`},{name:`container`,type:`string`,option:[`iconSm`,`iconMd`,`iconLg`,`iconXl`,`icon2xl`,`fullSm`,`fullMd`,`fullLg`,`fullXl`,`full2xl`]},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`focus`,type:`boolean`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`open`,type:`boolean`},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`readonly`,type:`boolean`},{name:`role`,type:`string`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`,option:[`button`,`a`,`span`,`li`,`div`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`value`,type:`EventClickValue['value']`}],b=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]}],S={component:`TabItem`,props:y,slots:b,events:x,defaults:_,wikiDesign:l}})))()}var w;function T(){return(T=e((()=>{c(),u(),C(),w=new s(S.component,S.props,S.defaults,S.wikiDesign,d,o)})))()}var E=t({TabItem:()=>M,TabItemSkeleton:()=>N,TabItemTestLinksAndEvents:()=>F,TabItemTestStates:()=>P,__namedExportsOrder:()=>I,default:()=>j}),D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{i(),g(),T(),p(),r(),a(),{expect:D,within:O,userEvent:k,waitFor:A}=__STORYBOOK_MODULE_TEST__,j={title:`Ui/TabItem`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},M={render:e=>({components:{D1TabItem:v},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-flex">
      <D1TabItem v-bind="args"/>
      <D1TabItem v-bind="args"/>
      <D1TabItem v-bind="args"/>
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tabItem`);await D(t.length).toBe(3),await D(t[0]).toHaveAttribute(`role`,`tab`)}},N={name:`Скелетон`,render:()=>({components:{D1TabItem:v,D1Skeleton:m},template:`
        
        <D1Skeleton :active="true">
          <D1TabItem isSkeleton>Tab item</D1TabItem>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{await A(()=>{let t=e.querySelector(`.d1-tabItem`);D(t).toBeInTheDocument(),D(t).toHaveTextContent(`Tab item`)})}},P={name:`Тест: Состояния, ARIA-атрибуты и комбинированные модификаторы`,render:()=>({components:{D1TabItem:v},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">selected</div>
            <D1TabItem label="Selected Tab" selected/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">disabled + selected</div>
            <D1TabItem label="Disabled Selected" disabled selected/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">readonly + focus + open</div>
            <D1TabItem label="Readonly Focus Open" readonly focus open/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">adaptive iconAlways + icons + badge</div>
            <D1TabItem label="Adaptive" icon="home" iconTrailing="chevron_right" badge="3" adaptive="iconAlways"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await A(()=>{let t=e.querySelectorAll(`.d1-tabItem`);D(t.length).toBe(4),D(t[0]).toHaveClass(`d1-tabItem--selected`),D(t[0]).toHaveAttribute(`aria-selected`,`true`),D(t[0]).toHaveAttribute(`type`,`button`),D(t[1]).toHaveClass(`d1-tabItem--disabled`),D(t[1]).toHaveClass(`d1-tabItem--selected`),D(t[1]).toHaveAttribute(`aria-disabled`,`true`),D(t[2]).toHaveClass(`d1-tabItem--readonly`),D(t[2]).toHaveClass(`d1-tabItem--focus`),D(t[2]).toHaveClass(`d1-tabItem--open`),D(t[3]).toHaveClass(`d1-tabItem--adaptive--iconAlways`)})}},F={name:`Тест: Теги, ссылки, события клика и нулевая метка`,render:()=>({components:{D1TabItem:v},setup(){let e=n(``);return{lastClickedValue:e,onTabClick:(t,n)=>{e.value=String(n.value??``)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="tab-item-event-value">{{ lastClickedValue }}</div>
          <div class="wiki-storybook-flex">
            <D1TabItem label="Action Tab" value="tab-action" @click="onTabClick"/>
            <D1TabItem label="Blocked Tab" value="tab-blocked" disabled @click="onTabClick"/>
            <D1TabItem label="Link Tab" href="#tab-section"/>
            <D1TabItem :label="0" tag="span" role="menuitem"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=e.querySelectorAll(`.d1-tabItem`);await D(r.length).toBe(4),await D(r[2].tagName).toBe(`A`),await D(r[2]).toHaveAttribute(`href`,`#tab-section`),await D(r[3].tagName).toBe(`SPAN`),await D(r[3]).toHaveAttribute(`role`,`menuitem`),await D(r[3]).toHaveTextContent(`0`),await t(`Click enabled tab item emits click payload`,async()=>{await k.click(r[0]),await D(n.getByTestId(`tab-item-event-value`)).toHaveTextContent(`tab-action`)}),await t(`Click disabled tab item does not emit click`,async()=>{await k.click(r[1]),await D(n.getByTestId(`tab-item-event-value`)).toHaveTextContent(`tab-action`)})}},I=[`TabItem`,`TabItemSkeleton`,`TabItemTestStates`,`TabItemTestLinksAndEvents`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TabItem },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-flex">
      <D1TabItem v-bind="args"/>
      <D1TabItem v-bind="args"/>
      <D1TabItem v-bind="args"/>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-tabItem')
    await expect(items.length).toBe(3)
    await expect(items[0]).toHaveAttribute('role', 'tab')
  }
  // :story-main [!] System label / Системная метка
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1TabItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <D1TabItem isSkeleton>Tab item</D1TabItem>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const item = canvasElement.querySelector('.d1-tabItem')
      expect(item).toBeInTheDocument()
      expect(item).toHaveTextContent('Tab item')
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, ARIA-атрибуты и комбинированные модификаторы',
  render: () => ({
    components: { D1TabItem },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">selected</div>
            <D1TabItem label="Selected Tab" selected/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">disabled + selected</div>
            <D1TabItem label="Disabled Selected" disabled selected/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">readonly + focus + open</div>
            <D1TabItem label="Readonly Focus Open" readonly focus open/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">adaptive iconAlways + icons + badge</div>
            <D1TabItem label="Adaptive" icon="home" iconTrailing="chevron_right" badge="3" adaptive="iconAlways"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const items = canvasElement.querySelectorAll('.d1-tabItem')
      expect(items.length).toBe(4)

      expect(items[0]).toHaveClass('d1-tabItem--selected')
      expect(items[0]).toHaveAttribute('aria-selected', 'true')
      expect(items[0]).toHaveAttribute('type', 'button')

      expect(items[1]).toHaveClass('d1-tabItem--disabled')
      expect(items[1]).toHaveClass('d1-tabItem--selected')
      expect(items[1]).toHaveAttribute('aria-disabled', 'true')

      expect(items[2]).toHaveClass('d1-tabItem--readonly')
      expect(items[2]).toHaveClass('d1-tabItem--focus')
      expect(items[2]).toHaveClass('d1-tabItem--open')

      expect(items[3]).toHaveClass('d1-tabItem--adaptive--iconAlways')
    })
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Теги, ссылки, события клика и нулевая метка',
  render: () => ({
    components: { D1TabItem },
    setup() {
      const lastClickedValue = ref('')
      const onTabClick = (_event: MouseEvent, payload: EventClickValue) => {
        lastClickedValue.value = String(payload.value ?? '')
      }
      return { lastClickedValue, onTabClick }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="tab-item-event-value">{{ lastClickedValue }}</div>
          <div class="wiki-storybook-flex">
            <D1TabItem label="Action Tab" value="tab-action" @click="onTabClick"/>
            <D1TabItem label="Blocked Tab" value="tab-blocked" disabled @click="onTabClick"/>
            <D1TabItem label="Link Tab" href="#tab-section"/>
            <D1TabItem :label="0" tag="span" role="menuitem"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const items = canvasElement.querySelectorAll('.d1-tabItem')
    await expect(items.length).toBe(4)

    await expect(items[2].tagName).toBe('A')
    await expect(items[2]).toHaveAttribute('href', '#tab-section')
    await expect(items[3].tagName).toBe('SPAN')
    await expect(items[3]).toHaveAttribute('role', 'menuitem')
    await expect(items[3]).toHaveTextContent('0')

    await step('Click enabled tab item emits click payload', async () => {
      await userEvent.click(items[0])
      await expect(canvas.getByTestId('tab-item-event-value')).toHaveTextContent('tab-action')
    })

    await step('Click disabled tab item does not emit click', async () => {
      await userEvent.click(items[1])
      await expect(canvas.getByTestId('tab-item-event-value')).toHaveTextContent('tab-action')
    })
  }
}`,...F.parameters?.docs?.source}}}})))()}export{w as a,L as i,M as n,T as o,N as r,E as t};