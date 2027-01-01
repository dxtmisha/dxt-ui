import{n as B,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Gt as r,K,Kt as a,O,Pr as s,St as c,Tr as ee,Vn as l,Yn as u,a as te,at,b,bt as re,dr as ie,i as ae,ln,mt as se,or as ce,rr as le,tt as f,vi as ue,w as de,yi as et}from"./iframe-BzIxgMt0.js";import{n as tt}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as p,t as nt}from"./AriaStaticInclude-BETaxNx0-CjxR1IYm.js";import{n as rt,t as it}from"./EventClickInclude-CZDKsV-9-Camu6pnA.js";import{n as ne,t as ot}from"./ComponentIncludeAbstract-CkGDcozH-BQmYrk5g.js";import{n as st,t as ct}from"./ModelInclude-DKfzDxuS-DD94kcyO.js";import{a as lt,i}from"./motionAxis-DxU1pKrz.js";import{d as ut,f as dt,n as en,o as tn,s as nn,t as rn}from"./wiki-B-HQl-Q9.js";import{n as an,t as on}from"./D1Skeleton-CPlE4ah8.js";import{n as h,t as sn}from"./MotionAxis-B-u-2SCR.js";import{n as cn,t as oe}from"./D1TabsNavigation-C0OIudQv.js";var g;function _(){return(_=B((()=>{b(),ot(),g=class extends ne{name=`tabsNavigation`;propsAttrsName=`tabsNavigationAttrs`;static is(e){return!!(e?.tabs||e?.tabsNavigationAttrs)}get ids(){return this.element.value?.ids()??{}}getExtra(){return te(this.getProps().tabs,super.getExtra(),`list`)}toBinds(){return{...super.toBinds(),...at({itemAttrs:this.getProps().tabItemAttrs})}}}})))()}var v,y,d,x,S,C;function w(){return(w=B((()=>{l(),b(),rt(),ct(),i(),_(),nt(),v=new Set([`__proto__`,`constructor`,`prototype`]),y=class extends de{props;model;item=s();constructor(e,t){super(),this.props=e,this.model=t,this.item.value=this.initSelected()}is(e){return a(e,this.item.value)}getString(){let e=this.item.value;if(!ln(e))return String(e)}set=e=>(this.item.value!==e&&(this.item.value=e,this.model().emit(e)),this);onMounted=()=>{this.stopWatch(),this.registerWatch(ee(()=>this.props.modelSelected??this.props.selected,this.update))};getFirstValue(){let e=this.props.tabs,t=this.props.tabsNavigationAttrs,K=f(e)&&c(e,`list`)?e:void 0,a=t?.list??(K?K.list:e),O=re(a);if(f(O)){let e=n(t?.keyValue)&&r(t.keyValue)?t.keyValue:void 0,a=K&&n(K.keyValue)&&r(K.keyValue)?K.keyValue:void 0,s=e??a??`value`;if(!v.has(s)&&c(O,s))return O[s]}}initSelected(){return this.props.modelSelected??this.props.selected??this.getFirstValue()}update=e=>{this.item.value!==e&&(this.item.value=e)}},d=class extends ae{constructorItems={event:{item:it,parameters:()=>[void 0,void 0,this.emits]},model:{item:st,parameters:()=>[`selected`,this.emits]},motionAxis:{item:lt,parameters:()=>[this.props,this.naming,this.components,void 0,void 0,this.emits,()=>this.i(`selected`).getString()]},selected:{item:y,parameters:()=>[this.props,()=>this.i(`model`)]},tabsNavigation:{item:g,canCreate:()=>g.is(this.props),parameters:()=>[this.props,this.naming,this.components,()=>({selected:this.i(`selected`).item.value,onClick:this.onClick,onClickTo:this.onClickTo,"onUpdate:selected":this.onUpdateSelected})]}};get expose(){return{getValue:()=>this.i(`event`).expose.getValue?.(),getDetail:()=>this.i(`event`).expose.getDetail?.()}}onClick=(e,t)=>{this.i(`event`).onClick(e,t)};onClickTo=e=>{this.i(`event`).onClickTo(e)};onUpdateSelected=e=>{this.i(`selected`).set(e)}},x=new Set([`__proto__`,`constructor`,`prototype`]),S=class extends O{item;constructor(e,t,n,r=d){super(e,t,n),this.item=this.createLogic(r)}renderSlides=()=>{if(this.slots){let e={};return K(this.slots,(t,n)=>{se(t)&&!x.has(n)&&(e[n]=()=>{let e=this.item.callInstance(`tabsNavigation`,e=>{let t=e.ids;return t&&c(t,n)?t[n]:void 0});return ce(`div`,{class:this.classes?.value.slide,...p.role(`tabpanel`),...p.labelledby(e)},this.initSlot(n))})}),e}};initClasses(){return{main:{},slide:this.naming.getSubClass(`slide`)}}initExpose(){return this.item.expose}initRender(){return[...this.item.callInstance(`tabsNavigation`,e=>e.render(),[]),...this.item.i(`motionAxis`).render(this.renderSlides())]}},C={modelSelected:void 0,selected:void 0}})))()}var T;function E(){return(E=B((()=>{cn(),T=oe})))()}var D;function o(){return(o=B((()=>{w(),D={...C}})))()}var k;function A(){return(A=B((()=>{l(),w(),E(),h(),o(),k=le({name:`D1Tabs`,inheritAttrs:!1,__name:`D1Tabs`,props:ie({tabs:{},tabItemAttrs:{},tabsNavigationAttrs:{},selected:{},motionAxisAttrs:{},modelSelected:{type:[Number,String,Boolean,Array]},"onUpdate:selected":{type:[Function,Array]},"onUpdate:modelSelected":{type:[Function,Array]}},D),emits:[`click`,`clickLite`,`clickTo`,`update:selected`,`update:modelSelected`,`motionAxis`],setup(e,{expose:t,emit:n}){let r=u(()=>({main:{"d1-tabs":!0}})),K=u(()=>({})),a=new S(`d1.tabs`,e,{emits:n,classes:r,styles:K,components:{tabsNavigation:T,motionAxis:sn}}),O=a.render();return t(a.expose()),O}})})))()}var j;function M(){return(M=B((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=B((()=>{rn(),o(),N=[{name:`modelSelected`,type:`ListSelectedList`},{name:`motionAxisAttrs`,type:`ConstrBind<MotionAxisProps>`},{name:`onUpdate:modelSelected`,type:`ModelUpdateHandler<ListSelectedList>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<ListSelectedList>`},{name:`selected`,type:`MotionAxisSelectedValue`},{name:`tabItemAttrs`,type:`ConstrBind<TabItemProps>`},{name:`tabs`,type:`ListRecord<TabItemProps> | ConstrBind<TabsNavigationProps>`},{name:`tabsNavigationAttrs`,type:`ConstrBind<TabsNavigationProps>`}],P=[],F=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`motionAxis`,description:`Event emission / Вызов события`,properties:[{name:`options`,type:`MotionAxisEmitOptions`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`ListSelectedList`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`ListSelectedList`}]}],I={component:`Tabs`,props:N,slots:P,events:F,defaults:D,wikiDesign:en}})))()}var R;function z(){return(z=B((()=>{dt(),tn(),L(),R=new ut(I.component,I.props,I.defaults,I.wikiDesign,nn,tt)})))()}var t=e({Tabs:()=>m,TabsSkeleton:()=>J,TabsTestConfigAndKeys:()=>Y,TabsTestControlledEventsAndExpose:()=>X,TabsTestStatesAndMotionAxis:()=>Z,TabsVModel:()=>q,__namedExportsOrder:()=>Q,default:()=>G}),V,H,U,W,G,m,q,J,Y,X,Z,Q;function $(){return($=B((()=>{ue(),M(),z(),an(),l(),et(),{expect:V,within:H,userEvent:U,waitFor:W}=__STORYBOOK_MODULE_TEST__,G={title:`Ui/Tabs`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},m={render:e=>({components:{D1Tabs:j},setup:()=>({args:e}),template:`
      <D1Tabs v-bind="args">
  <template #home>Welcome to your personal dashboard! Here you can see an overview of your activity.</template>
  <template #profile>Manage your personal information, security settings, and preferences.</template>
  <template #messages>You have 3 unread messages. Connect with your colleagues and friends.</template>
  <template #settings>Adjust your application settings to suit your needs.</template>
  <template #dashboard>View your analytics and performance metrics in real-time.</template>
  <template #notifications>Stay updated with the latest alerts and announcements.</template>
</D1Tabs>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[role="tablist"]`);await V(t).toBeInTheDocument(),await V(t).toHaveAttribute(`aria-orientation`,`horizontal`);let n=e.querySelectorAll(`[role="tab"]`);await V(n.length).toBeGreaterThan(0);let r=e.querySelector(`[role="tabpanel"]`);await V(r).toBeInTheDocument()}},q={name:`Двусторонняя привязка (v-model:selected)`,render:()=>({components:{D1Tabs:j},setup(){return{selected:s(`tab1`),tabList:[{label:`Tab 1`,value:`tab1`},{label:`Tab 2`,value:`tab2`},{label:`Tab 3`,value:`tab3`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="tabs-vmodel-value">Current value: {{ selected }}</span>
            <button class="wiki-storybook-button" @click="selected = 'tab1'">Select Tab 1</button>
            <button class="wiki-storybook-button" @click="selected = 'tab2'">Select Tab 2</button>
            <button class="wiki-storybook-button" @click="selected = 'tab3'">Select Tab 3</button>
          </div>

          <D1Tabs
            :tabs="tabList"
            v-model:selected="selected"
          >
            <template #tab1>Content 1</template>
            <template #tab2>Content 2</template>
            <template #tab3>Content 3</template>
          </D1Tabs>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=H(e);await V(n.getByTestId(`tabs-vmodel-value`)).toHaveTextContent(`tab1`),await t(`Switch to Tab 3 programmatically`,async()=>{await U.click(n.getByRole(`button`,{name:`Select Tab 3`})),await W(()=>{V(n.getByTestId(`tabs-vmodel-value`)).toHaveTextContent(`tab3`);let t=e.querySelectorAll(`[role="tabpanel"]`),r=Array.from(t).some(e=>e.textContent?.includes(`Content 3`));V(r).toBe(!0)})}),await t(`Switch to Tab 2 by clicking tab item`,async()=>{let t=e.querySelectorAll(`[role="tab"]`);await U.click(t[1]),await W(()=>{V(n.getByTestId(`tabs-vmodel-value`)).toHaveTextContent(`tab2`),V(t[1]).toHaveAttribute(`aria-selected`,`true`)})})}},J={name:`Состояние скелетона`,render:()=>({components:{D1Tabs:j,D1Skeleton:on},template:`
        
        <D1Skeleton :active="true">
          <D1Tabs
            :tabs="[
              { label: 'Overview', value: 'overview' },
              { label: 'Activity', value: 'activity' },
              { label: 'Reports', value: 'reports' }
            ]"
            :tab-item-attrs="{ isSkeleton: true }"
            selected="overview"
          >
            <template #overview>Loading overview...</template>
            <template #activity>Loading activity...</template>
            <template #reports>Loading reports...</template>
          </D1Tabs>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[role="tablist"]`);await V(t).toBeInTheDocument();let n=e.querySelectorAll(`[role="tab"]`);await V(n.length).toBe(3);let r=e.querySelector(`[role="tabpanel"]`);await V(r).toBeInTheDocument()}},Y={name:`Тест: Объект конфигурации, кастомные ключи (числовой 0), разделитель и tabsNavigationAttrs`,render:()=>({components:{D1Tabs:j},setup(){return{numericTabsConfig:{list:[{id:0,title:`Zero`},{id:1,title:`One`},{id:2,title:`Two`}],keyValue:`id`,keyLabel:`title`,divider:!0},customNavigationAttrs:{list:[{code:`alpha`,name:`Alpha`},{code:`beta`,name:`Beta`}],keyValue:`code`,keyLabel:`name`,divider:!0,tag:`span`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="tabs-numeric-block">
            <D1Tabs :tabs="numericTabsConfig">
              <template #0>Zero slide content</template>
              <template #1>One slide content</template>
              <template #2>Two slide content</template>
            </D1Tabs>
          </div>

          <div data-testid="tabs-navigation-attrs-block">
            <D1Tabs
              :tabs-navigation-attrs="customNavigationAttrs"
              :tab-item-attrs="{ 'data-tab-custom': 'true' }"
            >
              <template #alpha>Alpha slide content</template>
              <template #beta>Beta slide content</template>
            </D1Tabs>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=H(e),r=n.getByTestId(`tabs-numeric-block`),K=r.querySelectorAll(`[role="tab"]`);await V(K.length).toBe(3),await V(K[0]).toHaveAttribute(`aria-selected`,`true`),await V(K[0]).toHaveTextContent(`Zero`),await V(r.querySelector(`[role="tabpanel"]`)).toHaveTextContent(`Zero slide content`),await t(`Switch from numeric 0 to numeric 1 tab`,async()=>{await U.click(K[1]),await W(()=>{V(K[1]).toHaveAttribute(`aria-selected`,`true`);let e=r.querySelectorAll(`[role="tabpanel"]`),t=Array.from(e).some(e=>e.textContent?.includes(`One slide content`));V(t).toBe(!0)})});let a=n.getByTestId(`tabs-navigation-attrs-block`),O=a.querySelectorAll(`[data-tab-custom="true"]`);await V(O.length).toBe(2),await V(O[0].tagName).toBe(`SPAN`),await V(O[0]).toHaveAttribute(`aria-selected`,`true`),await V(a.querySelector(`[role="tabpanel"]`)).toHaveTextContent(`Alpha slide content`),await t(`Switch custom tabsNavigationAttrs tab to Beta`,async()=>{await U.click(O[1]),await W(()=>{V(O[1]).toHaveAttribute(`aria-selected`,`true`);let e=a.querySelectorAll(`[role="tabpanel"]`),t=Array.from(e).some(e=>e.textContent?.includes(`Beta slide content`));V(t).toBe(!0)})})}},X={name:`Тест: Управляемый selected, события и expose API`,render:()=>({components:{D1Tabs:j},setup(){let e=s(null),t=s(`first`),n=s(`none`),r=s(`none`),K=s(0),a=s(`none`);return{tabsReference:e,currentTab:t,lastClickSummary:n,lastClickLiteSummary:r,motionAxisCount:K,exposeSummary:a,tabItems:[{label:`First`,value:`first`,detail:{section:`intro`}},{label:`Second`,value:`second`,detail:{section:`details`}},{label:`Third`,value:`third`,detail:{section:`summary`}}],onUpdateSelected:e=>{t.value=e},onTabClick:(e,t)=>{n.value=String(t.value)+`:`+String(t.detail?.section??``)},onTabClickLite:e=>{r.value=String(e.value)},onMotionAxis:e=>{K.value+=1},inspectExpose:()=>{let t=typeof e.value?.getValue==`function`,n=typeof e.value?.getDetail==`function`;e.value?.getValue?.(),e.value?.getDetail?.(),a.value=String(t)+`|`+String(n)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="inspectExpose">Inspect expose</button>
            <span data-testid="tabs-controlled-selected">{{ currentTab }}</span>
            <span data-testid="tabs-click-output">{{ lastClickSummary }}</span>
            <span data-testid="tabs-click-lite-output">{{ lastClickLiteSummary }}</span>
            <span data-testid="tabs-motion-count">{{ motionAxisCount }}</span>
            <span data-testid="tabs-expose-output">{{ exposeSummary }}</span>
          </div>

          <D1Tabs
            ref="tabsReference"
            :tabs="tabItems"
            :selected="currentTab"
            @update:selected="onUpdateSelected"
            @click="onTabClick"
            @click-lite="onTabClickLite"
            @motion-axis="onMotionAxis"
          >
            <template #first>First panel content</template>
            <template #second>Second panel content</template>
            <template #third>Third panel content</template>
          </D1Tabs>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=H(e);await V(n.getByTestId(`tabs-controlled-selected`)).toHaveTextContent(`first`),await t(`Click second tab and verify controlled update and click events`,async()=>{let t=e.querySelectorAll(`[role="tab"]`);await U.click(t[1]),await W(()=>{V(n.getByTestId(`tabs-controlled-selected`)).toHaveTextContent(`second`),V(n.getByTestId(`tabs-click-output`)).toHaveTextContent(`second:details`),V(n.getByTestId(`tabs-click-lite-output`)).toHaveTextContent(`second`);let t=e.querySelectorAll(`[role="tabpanel"]`),r=Array.from(t).some(e=>e.textContent?.includes(`Second panel content`));V(r).toBe(!0)})}),await t(`Verify exposed getValue() and getDetail() methods`,async()=>{await U.click(n.getByRole(`button`,{name:`Inspect expose`})),await V(n.getByTestId(`tabs-expose-output`)).toHaveTextContent(`true|true`)})}},Z={name:`Тест: Отключенные, загружаемые вкладки, ARIA-связь и motionAxisAttrs`,render:()=>({components:{D1Tabs:j},setup(){return{selected:s(`active`),stateTabs:[{label:`Active`,value:`active`},{label:`Disabled`,value:`disabled`,disabled:!0},{label:`Loading`,value:`loading`,loading:!0},{label:`Available`,value:`available`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <span data-testid="tabs-state-selected">{{ selected }}</span>
          <D1Tabs
            :tabs="stateTabs"
            v-model:selected="selected"
            :motion-axis-attrs="{ axis: 'y', inDom: true, animationHeight: true }"
          >
            <template #active>Active panel</template>
            <template #disabled>Disabled panel</template>
            <template #loading>Loading panel</template>
            <template #available>Available panel</template>
          </D1Tabs>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=H(e),r=e.querySelectorAll(`[role="tab"]`);await V(r.length).toBe(4);let K=e.querySelectorAll(`[role="tabpanel"]`);await V(K.length).toBe(4);let a=r[0].getAttribute(`id`);await V(a).toBeTruthy(),await V(K[0]).toHaveAttribute(`aria-labelledby`,a),await t(`Clicking disabled tab keeps current selection and verifies motionAxisAttrs`,async()=>{await V(r[1]).toHaveAttribute(`aria-disabled`,`true`),await U.click(r[1]),await V(n.getByTestId(`tabs-state-selected`)).toHaveTextContent(`active`),await V(r[0]).toHaveAttribute(`aria-selected`,`true`);let t=e.querySelector(`[class*="motionAxis"]`);await V(t?.className).toContain(`--axis--y`)}),await t(`Clicking available tab switches selection`,async()=>{await U.click(r[3]),await W(()=>{V(n.getByTestId(`tabs-state-selected`)).toHaveTextContent(`available`),V(r[3]).toHaveAttribute(`aria-selected`,`true`)})})}},Q=[`Tabs`,`TabsVModel`,`TabsSkeleton`,`TabsTestConfigAndKeys`,`TabsTestControlledEventsAndExpose`,`TabsTestStatesAndMotionAxis`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Tabs },
    setup: () => ({ args }),
    template: \`
      <D1Tabs v-bind="args">
  <template #home>Welcome to your personal dashboard! Here you can see an overview of your activity.</template>
  <template #profile>Manage your personal information, security settings, and preferences.</template>
  <template #messages>You have 3 unread messages. Connect with your colleagues and friends.</template>
  <template #settings>Adjust your application settings to suit your needs.</template>
  <template #dashboard>View your analytics and performance metrics in real-time.</template>
  <template #notifications>Stay updated with the latest alerts and announcements.</template>
</D1Tabs>
    \`
  }),
  play: async ({ canvasElement }) => {
    const tablist = canvasElement.querySelector<HTMLElement>('[role="tablist"]')
    await expect(tablist).toBeInTheDocument()
    await expect(tablist).toHaveAttribute('aria-orientation', 'horizontal')

    const tabs = canvasElement.querySelectorAll<HTMLElement>('[role="tab"]')
    await expect(tabs.length).toBeGreaterThan(0)

    const tabpanel = canvasElement.querySelector<HTMLElement>('[role="tabpanel"]')
    await expect(tabpanel).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...m.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model:selected)',
  render: () => ({
    components: { D1Tabs },
    setup() {
      const selected = ref('tab1')
      const tabList = [
        { label: 'Tab 1', value: 'tab1' },
        { label: 'Tab 2', value: 'tab2' },
        { label: 'Tab 3', value: 'tab3' }
      ]
      return {
        selected,
        tabList
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="tabs-vmodel-value">Current value: {{ selected }}</span>
            <button class="wiki-storybook-button" @click="selected = 'tab1'">Select Tab 1</button>
            <button class="wiki-storybook-button" @click="selected = 'tab2'">Select Tab 2</button>
            <button class="wiki-storybook-button" @click="selected = 'tab3'">Select Tab 3</button>
          </div>

          <D1Tabs
            :tabs="tabList"
            v-model:selected="selected"
          >
            <template #tab1>Content 1</template>
            <template #tab2>Content 2</template>
            <template #tab3>Content 3</template>
          </D1Tabs>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('tabs-vmodel-value')).toHaveTextContent('tab1')

    await step('Switch to Tab 3 programmatically', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Select Tab 3' }))
      await waitFor(() => {
        expect(canvas.getByTestId('tabs-vmodel-value')).toHaveTextContent('tab3')
        const panels = canvasElement.querySelectorAll<HTMLElement>('[role="tabpanel"]')
        const hasContent3 = Array.from(panels).some(panel => panel.textContent?.includes('Content 3'))
        expect(hasContent3).toBe(true)
      })
    })

    await step('Switch to Tab 2 by clicking tab item', async () => {
      const tabs = canvasElement.querySelectorAll<HTMLElement>('[role="tab"]')
      await userEvent.click(tabs[1])
      await waitFor(() => {
        expect(canvas.getByTestId('tabs-vmodel-value')).toHaveTextContent('tab2')
        expect(tabs[1]).toHaveAttribute('aria-selected', 'true')
      })
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Состояние скелетона',
  render: () => ({
    components: { D1Tabs, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <D1Tabs
            :tabs="[
              { label: 'Overview', value: 'overview' },
              { label: 'Activity', value: 'activity' },
              { label: 'Reports', value: 'reports' }
            ]"
            :tab-item-attrs="{ isSkeleton: true }"
            selected="overview"
          >
            <template #overview>Loading overview...</template>
            <template #activity>Loading activity...</template>
            <template #reports>Loading reports...</template>
          </D1Tabs>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const tablist = canvasElement.querySelector<HTMLElement>('[role="tablist"]')
    await expect(tablist).toBeInTheDocument()
    const tabs = canvasElement.querySelectorAll<HTMLElement>('[role="tab"]')
    await expect(tabs.length).toBe(3)
    const tabpanel = canvasElement.querySelector<HTMLElement>('[role="tabpanel"]')
    await expect(tabpanel).toBeInTheDocument()
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Объект конфигурации, кастомные ключи (числовой 0), разделитель и tabsNavigationAttrs',
  render: () => ({
    components: { D1Tabs },
    setup() {
      const numericTabsConfig = {
        list: [
          { id: 0, title: 'Zero' },
          { id: 1, title: 'One' },
          { id: 2, title: 'Two' }
        ],
        keyValue: 'id',
        keyLabel: 'title',
        divider: true
      }

      const customNavigationAttrs = {
        list: [
          { code: 'alpha', name: 'Alpha' },
          { code: 'beta', name: 'Beta' }
        ],
        keyValue: 'code',
        keyLabel: 'name',
        divider: true,
        tag: 'span'
      }

      return {
        numericTabsConfig,
        customNavigationAttrs
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="tabs-numeric-block">
            <D1Tabs :tabs="numericTabsConfig">
              <template #0>Zero slide content</template>
              <template #1>One slide content</template>
              <template #2>Two slide content</template>
            </D1Tabs>
          </div>

          <div data-testid="tabs-navigation-attrs-block">
            <D1Tabs
              :tabs-navigation-attrs="customNavigationAttrs"
              :tab-item-attrs="{ 'data-tab-custom': 'true' }"
            >
              <template #alpha>Alpha slide content</template>
              <template #beta>Beta slide content</template>
            </D1Tabs>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    const numericBlock = canvas.getByTestId('tabs-numeric-block')
    const numericTabs = numericBlock.querySelectorAll<HTMLElement>('[role="tab"]')
    await expect(numericTabs.length).toBe(3)
    await expect(numericTabs[0]).toHaveAttribute('aria-selected', 'true')
    await expect(numericTabs[0]).toHaveTextContent('Zero')
    await expect(numericBlock.querySelector('[role="tabpanel"]')).toHaveTextContent('Zero slide content')

    await step('Switch from numeric 0 to numeric 1 tab', async () => {
      await userEvent.click(numericTabs[1])
      await waitFor(() => {
        expect(numericTabs[1]).toHaveAttribute('aria-selected', 'true')
        const panels = numericBlock.querySelectorAll<HTMLElement>('[role="tabpanel"]')
        const hasOnePanel = Array.from(panels).some(panel => panel.textContent?.includes('One slide content'))
        expect(hasOnePanel).toBe(true)
      })
    })

    const navigationBlock = canvas.getByTestId('tabs-navigation-attrs-block')
    const customTabs = navigationBlock.querySelectorAll<HTMLElement>('[data-tab-custom="true"]')
    await expect(customTabs.length).toBe(2)
    await expect(customTabs[0].tagName).toBe('SPAN')
    await expect(customTabs[0]).toHaveAttribute('aria-selected', 'true')
    await expect(navigationBlock.querySelector('[role="tabpanel"]')).toHaveTextContent('Alpha slide content')

    await step('Switch custom tabsNavigationAttrs tab to Beta', async () => {
      await userEvent.click(customTabs[1])
      await waitFor(() => {
        expect(customTabs[1]).toHaveAttribute('aria-selected', 'true')
        const panels = navigationBlock.querySelectorAll<HTMLElement>('[role="tabpanel"]')
        const hasBetaPanel = Array.from(panels).some(panel => panel.textContent?.includes('Beta slide content'))
        expect(hasBetaPanel).toBe(true)
      })
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Управляемый selected, события и expose API',
  render: () => ({
    components: { D1Tabs },
    setup() {
      const tabsReference = ref<TabsExpose | null>(null)
      const currentTab = ref<ListSelectedList>('first')
      const lastClickSummary = ref('none')
      const lastClickLiteSummary = ref('none')
      const motionAxisCount = ref(0)
      const exposeSummary = ref('none')

      const tabItems = [
        { label: 'First', value: 'first', detail: { section: 'intro' } },
        { label: 'Second', value: 'second', detail: { section: 'details' } },
        { label: 'Third', value: 'third', detail: { section: 'summary' } }
      ]

      const onUpdateSelected = (nextSelected: ListSelectedList) => {
        currentTab.value = nextSelected
      }

      const onTabClick = (_event: MouseEvent, options: EventClickValue) => {
        lastClickSummary.value = String(options.value) + ':' + String(options.detail?.section ?? '')
      }

      const onTabClickLite = (options: EventClickValue) => {
        lastClickLiteSummary.value = String(options.value)
      }

      const onMotionAxis = (_options: MotionAxisEmitOptions) => {
        motionAxisCount.value += 1
      }

      const inspectExpose = () => {
        const hasGetValue = typeof tabsReference.value?.getValue === 'function'
        const hasGetDetail = typeof tabsReference.value?.getDetail === 'function'
        tabsReference.value?.getValue?.()
        tabsReference.value?.getDetail?.()
        exposeSummary.value = String(hasGetValue) + '|' + String(hasGetDetail)
      }

      return {
        tabsReference,
        currentTab,
        lastClickSummary,
        lastClickLiteSummary,
        motionAxisCount,
        exposeSummary,
        tabItems,
        onUpdateSelected,
        onTabClick,
        onTabClickLite,
        onMotionAxis,
        inspectExpose
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="inspectExpose">Inspect expose</button>
            <span data-testid="tabs-controlled-selected">{{ currentTab }}</span>
            <span data-testid="tabs-click-output">{{ lastClickSummary }}</span>
            <span data-testid="tabs-click-lite-output">{{ lastClickLiteSummary }}</span>
            <span data-testid="tabs-motion-count">{{ motionAxisCount }}</span>
            <span data-testid="tabs-expose-output">{{ exposeSummary }}</span>
          </div>

          <D1Tabs
            ref="tabsReference"
            :tabs="tabItems"
            :selected="currentTab"
            @update:selected="onUpdateSelected"
            @click="onTabClick"
            @click-lite="onTabClickLite"
            @motion-axis="onMotionAxis"
          >
            <template #first>First panel content</template>
            <template #second>Second panel content</template>
            <template #third>Third panel content</template>
          </D1Tabs>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('tabs-controlled-selected')).toHaveTextContent('first')

    await step('Click second tab and verify controlled update and click events', async () => {
      const tabs = canvasElement.querySelectorAll<HTMLElement>('[role="tab"]')
      await userEvent.click(tabs[1])
      await waitFor(() => {
        expect(canvas.getByTestId('tabs-controlled-selected')).toHaveTextContent('second')
        expect(canvas.getByTestId('tabs-click-output')).toHaveTextContent('second:details')
        expect(canvas.getByTestId('tabs-click-lite-output')).toHaveTextContent('second')
        const panels = canvasElement.querySelectorAll<HTMLElement>('[role="tabpanel"]')
        const hasSecondPanel = Array.from(panels).some(panel => panel.textContent?.includes('Second panel content'))
        expect(hasSecondPanel).toBe(true)
      })
    })

    await step('Verify exposed getValue() and getDetail() methods', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Inspect expose' }))
      await expect(canvas.getByTestId('tabs-expose-output')).toHaveTextContent('true|true')
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключенные, загружаемые вкладки, ARIA-связь и motionAxisAttrs',
  render: () => ({
    components: { D1Tabs },
    setup() {
      const selected = ref('active')
      const stateTabs = [
        { label: 'Active', value: 'active' },
        { label: 'Disabled', value: 'disabled', disabled: true },
        { label: 'Loading', value: 'loading', loading: true },
        { label: 'Available', value: 'available' }
      ]
      return {
        selected,
        stateTabs
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <span data-testid="tabs-state-selected">{{ selected }}</span>
          <D1Tabs
            :tabs="stateTabs"
            v-model:selected="selected"
            :motion-axis-attrs="{ axis: 'y', inDom: true, animationHeight: true }"
          >
            <template #active>Active panel</template>
            <template #disabled>Disabled panel</template>
            <template #loading>Loading panel</template>
            <template #available>Available panel</template>
          </D1Tabs>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const tabs = canvasElement.querySelectorAll<HTMLElement>('[role="tab"]')
    await expect(tabs.length).toBe(4)

    const panels = canvasElement.querySelectorAll<HTMLElement>('[role="tabpanel"]')
    await expect(panels.length).toBe(4)

    const firstTabId = tabs[0].getAttribute('id')
    await expect(firstTabId).toBeTruthy()
    await expect(panels[0]).toHaveAttribute('aria-labelledby', firstTabId!)

    await step('Clicking disabled tab keeps current selection and verifies motionAxisAttrs', async () => {
      await expect(tabs[1]).toHaveAttribute('aria-disabled', 'true')
      await userEvent.click(tabs[1])
      await expect(canvas.getByTestId('tabs-state-selected')).toHaveTextContent('active')
      await expect(tabs[0]).toHaveAttribute('aria-selected', 'true')
      const motionAxisElement = canvasElement.querySelector<HTMLElement>('[class*="motionAxis"]')
      await expect(motionAxisElement?.className).toContain('--axis--y')
    })

    await step('Clicking available tab switches selection', async () => {
      await userEvent.click(tabs[3])
      await waitFor(() => {
        expect(canvas.getByTestId('tabs-state-selected')).toHaveTextContent('available')
        expect(tabs[3]).toHaveAttribute('aria-selected', 'true')
      })
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,q as i,m as n,R as o,J as r,z as s,t};