import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Et as n,L as r,Pt as i,Rn as a,S as o,Tn as s,U as c,X as ee,an as te,at as ne,bn as l,f as u,ft as re,gn as d,gt as f,jn as ie,mn as p,s as ae,u as oe,vn as se,vr as m,y as ce,yr as le}from"./iframe-DVSrIVEG.js";import{t as ue}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as h,t as de}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as et,t as tt}from"./EventClickInclude-BsREgudw-DqHsrNYl.js";import{n as nt,t as rt}from"./ModelInclude-DKfzDxuS-DHVMNB59.js";import{n as it,t as at}from"./ComponentIncludeAbstract-CkGDcozH-BA-NetB5.js";import{d as ot,f as st,n as ct,o as lt,s as ut,t as dt}from"./wiki-DjMatuzr.js";import{n as en,t as tn}from"./D1Skeleton-F1XB6x8C.js";import{a as nn,n as rn,o as an,t as on}from"./D1MotionAxis-fnAaxzMJ.js";import{n as sn,t as cn}from"./D1TabsNavigation-B4zRNNAK.js";var g;function _(){return(_=e((()=>{u(),at(),g=class extends it{name=`tabsNavigation`;propsAttrsName=`tabsNavigationAttrs`;static is(e){return!!(e?.tabs||e?.tabsNavigationAttrs)}get ids(){return this.element.value?.ids()??{}}getExtra(){return o(this.getProps().tabs,super.getExtra(),`list`)}toBinds(){return{...super.toBinds(),...i({itemAttrs:this.getProps().tabItemAttrs})}}}})))()}var v,y,b,x;function S(){return(S=e((()=>{p(),u(),et(),rt(),nn(),_(),de(),v=class extends oe{props;model;constructor(e,t){super(),this.props=e,this.model=t,this.item.value=this.initSelected()}item=a();is(e){return c(e,this.item.value)}getString(){let e=this.item.value;if(!ne(e))return String(e)}set=e=>(this.item.value!==e&&(this.item.value=e,this.model().emit(e)),this);onMounted=()=>{this.stopWatch(),this.registerWatch(ie(()=>this.props.modelSelected??this.props.selected,this.update))};getFirstValue(){let e=this.props.tabs,t=f(e)&&ee(e,`list`)?e:void 0,r=t?t.list:e??this.props.tabsNavigationAttrs?.list,i=n(r);if(f(i))return i[(t&&re(t.keyValue)?t.keyValue:void 0)??this.props.tabsNavigationAttrs?.keyValue??`value`]}initSelected(){return this.props.modelSelected??this.props.selected??this.getFirstValue()}update=e=>{this.item.value!==e&&(this.item.value=e)}},y=class extends ce{constructorItems={event:{item:tt,parameters:()=>[void 0,void 0,this.emits]},model:{item:nt,parameters:()=>[`selected`,this.emits]},motionAxis:{item:an,parameters:()=>[this.props,this.naming,this.components,void 0,void 0,this.emits,()=>this.i(`selected`).getString()]},selected:{item:v,parameters:()=>[this.props,()=>this.i(`model`)]},tabsNavigation:{item:g,canCreate:()=>g.is(this.props),parameters:()=>[this.props,this.naming,this.components,()=>({selected:this.i(`selected`).item.value,onClick:this.onClick,"onUpdate:selected":this.onUpdateSelected})]}};get expose(){return{getValue:()=>this.i(`event`).expose.getValue?.(),getDetail:()=>this.i(`event`).expose.getDetail?.()}}onClick=(e,t)=>{this.i(`event`).onClick(e,t)};onUpdateSelected=e=>{this.i(`selected`).set(e)}},b={modelSelected:void 0,selected:void 0},x=class extends ae{item;constructor(e,t,n,r=y){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return this.item.expose}initClasses(){return{main:{},slide:this.naming.getSubClass(`slide`)}}initStyles(){return{}}initRender(){return[...this.item.callInstance(`tabsNavigation`,e=>e.render(),[]),...this.item.i(`motionAxis`).render(this.renderSlides())]}renderSlides=()=>{if(this.slots){let e={};return r(this.slots,(t,n)=>{te(t)&&(e[n]=()=>{let e=this.item.callInstance(`tabsNavigation`,e=>e.ids?.[n]);return l(`div`,{class:this.classes?.value.slide,...h.role(`tabpanel`),...h.labelledby(e)},this.initSlot(n))})}),e}}}})))()}var C;function w(){return(w=e((()=>{sn(),C=cn})))()}var T;function E(){return(E=e((()=>{rn(),T=on})))()}var D;function O(){return(O=e((()=>{S(),D={...b}})))()}var k;function A(){return(A=e((()=>{p(),S(),w(),E(),O(),k=se({name:`D1Tabs`,inheritAttrs:!1,__name:`D1Tabs`,props:s({tabs:{},tabItemAttrs:{},tabsNavigationAttrs:{},selected:{},motionAxisAttrs:{},modelSelected:{type:[Number,String,Boolean,Array]},"onUpdate:selected":{type:Function},"onUpdate:modelSelected":{type:Function}},D),emits:[`click`,`clickLite`,`update:selected`,`update:modelSelected`,`motionAxis`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=d(()=>({main:{"d1-tabs":!0}})),o=d(()=>({})),s=new x(`d1.tabs`,i,{emits:r,classes:a,styles:o,components:{tabsNavigation:C,motionAxis:T}}),c=s.render();return t(s.expose()),c}})})))()}var j;function M(){return(M=e((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=e((()=>{dt(),O(),N=[{name:`modelSelected`,type:`ListSelectedList`},{name:`motionAxisAttrs`,type:`ConstrBind<MotionAxisProps>`},{name:`onUpdate:modelSelected`,type:`((value: ListSelectedList) => void)`},{name:`onUpdate:selected`,type:`((value: ListSelectedList) => void)`},{name:`selected`,type:`MotionAxisSelectedValue`},{name:`tabItemAttrs`,type:`ConstrBind<TabItemProps>`},{name:`tabs`,type:`ListRecord<TabItemProps> | ConstrBind<TabsNavigationProps>`},{name:`tabsNavigationAttrs`,type:`ConstrBind<TabsNavigationProps>`}],P=[],F=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`motionAxis`,description:`Event emission / Вызов события`,properties:[{name:`options`,type:`MotionAxisEmitOptions`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`ListSelectedList`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`ListSelectedList`}]}],I={component:`Tabs`,props:N,slots:P,events:F,defaults:D,wikiDesign:ct}})))()}var R;function z(){return(z=e((()=>{st(),lt(),L(),R=new ot(I.component,I.props,I.defaults,I.wikiDesign,ut,ue)})))()}var ln=t({Tabs:()=>G,TabsBasic:()=>K,TabsSkeleton:()=>J,TabsTestConfigAndKeys:()=>Y,TabsTestControlledEventsAndExpose:()=>X,TabsTestStatesAndMotionAxis:()=>Z,TabsVModel:()=>q,__namedExportsOrder:()=>Q,default:()=>W}),B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{m(),M(),z(),en(),p(),le(),{expect:B,within:V,userEvent:H,waitFor:U}=__STORYBOOK_MODULE_TEST__,W={title:`Ui/Tabs`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},G={render:e=>({components:{D1Tabs:j},setup:()=>({args:e}),template:`
      <D1Tabs v-bind="args">
  <template #home>Welcome to your personal dashboard! Here you can see an overview of your activity.</template>
  <template #profile>Manage your personal information, security settings, and preferences.</template>
  <template #messages>You have 3 unread messages. Connect with your colleagues and friends.</template>
  <template #settings>Adjust your application settings to suit your needs.</template>
  <template #dashboard>View your analytics and performance metrics in real-time.</template>
  <template #notifications>Stay updated with the latest alerts and announcements.</template>
</D1Tabs>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[role="tablist"]`);await B(t).toBeInTheDocument(),await B(t).toHaveAttribute(`aria-orientation`,`horizontal`);let n=e.querySelectorAll(`[role="tab"]`);await B(n.length).toBeGreaterThan(0);let r=e.querySelector(`[role="tabpanel"]`);await B(r).toBeInTheDocument()}},K={name:`Базовое использование`,render:()=>({components:{D1Tabs:j},template:`
        
        <D1Tabs
          :tabs="[
            { label: 'Home', value: 'home' },
            { label: 'Profile', value: 'profile' },
            { label: 'Settings', value: 'settings' }
          ]"
          selected="home"
        >
          <template #home>Home section content</template>
          <template #profile>Profile section content</template>
          <template #settings>Settings section content</template>
        </D1Tabs>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`[role="tablist"]`);await B(n).toBeInTheDocument(),await B(n).toHaveAttribute(`aria-orientation`,`horizontal`);let r=e.querySelectorAll(`[role="tab"]`);await B(r.length).toBe(3),await B(r[0]).toHaveAttribute(`aria-selected`,`true`),await B(r[1]).toHaveAttribute(`aria-selected`,`false`);let i=e.querySelector(`[role="tabpanel"]`);await B(i).toBeInTheDocument(),await B(i).toHaveTextContent(`Home section content`),await t(`Switch to Profile tab by click`,async()=>{await H.click(r[1]),await U(()=>{B(r[1]).toHaveAttribute(`aria-selected`,`true`);let t=e.querySelectorAll(`[role="tabpanel"]`),n=Array.from(t).some(e=>e.textContent?.includes(`Profile section content`));B(n).toBe(!0)})})}},q={name:`Двусторонняя привязка (v-model:selected)`,render:()=>({components:{D1Tabs:j},setup(){return{selected:a(`tab1`),tabList:[{label:`Tab 1`,value:`tab1`},{label:`Tab 2`,value:`tab2`},{label:`Tab 3`,value:`tab3`}]}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=V(e);await B(n.getByTestId(`tabs-vmodel-value`)).toHaveTextContent(`tab1`),await t(`Switch to Tab 3 programmatically`,async()=>{await H.click(n.getByRole(`button`,{name:`Select Tab 3`})),await U(()=>{B(n.getByTestId(`tabs-vmodel-value`)).toHaveTextContent(`tab3`);let t=e.querySelectorAll(`[role="tabpanel"]`),r=Array.from(t).some(e=>e.textContent?.includes(`Content 3`));B(r).toBe(!0)})}),await t(`Switch to Tab 2 by clicking tab item`,async()=>{let t=e.querySelectorAll(`[role="tab"]`);await H.click(t[1]),await U(()=>{B(n.getByTestId(`tabs-vmodel-value`)).toHaveTextContent(`tab2`),B(t[1]).toHaveAttribute(`aria-selected`,`true`)})})}},J={name:`Состояние скелетона`,render:()=>({components:{D1Tabs:j,D1Skeleton:tn},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[role="tablist"]`);await B(t).toBeInTheDocument();let n=e.querySelectorAll(`[role="tab"]`);await B(n.length).toBe(3);let r=e.querySelector(`[role="tabpanel"]`);await B(r).toBeInTheDocument()}},Y={name:`Тест: Объект конфигурации, кастомные ключи (числовой 0), разделитель и tabsNavigationAttrs`,render:()=>({components:{D1Tabs:j},setup(){return{numericTabsConfig:{list:[{id:0,title:`Zero`},{id:1,title:`One`},{id:2,title:`Two`}],keyValue:`id`,keyLabel:`title`,divider:!0},customNavigationAttrs:{list:[{code:`alpha`,name:`Alpha`},{code:`beta`,name:`Beta`}],keyValue:`code`,keyLabel:`name`,divider:!0,tag:`span`}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=V(e),r=n.getByTestId(`tabs-numeric-block`),i=r.querySelectorAll(`[role="tab"]`);await B(i.length).toBe(3),await B(i[0]).toHaveAttribute(`aria-selected`,`true`),await B(i[0]).toHaveTextContent(`Zero`),await B(r.querySelector(`[role="tabpanel"]`)).toHaveTextContent(`Zero slide content`),await t(`Switch from numeric 0 to numeric 1 tab`,async()=>{await H.click(i[1]),await U(()=>{B(i[1]).toHaveAttribute(`aria-selected`,`true`);let e=r.querySelectorAll(`[role="tabpanel"]`),t=Array.from(e).some(e=>e.textContent?.includes(`One slide content`));B(t).toBe(!0)})});let a=n.getByTestId(`tabs-navigation-attrs-block`),o=a.querySelectorAll(`[data-tab-custom="true"]`);await B(o.length).toBe(2),await B(o[0].tagName).toBe(`SPAN`),await B(o[0]).toHaveAttribute(`aria-selected`,`true`),await B(a.querySelector(`[role="tabpanel"]`)).toHaveTextContent(`Alpha slide content`),await t(`Switch custom tabsNavigationAttrs tab to Beta`,async()=>{await H.click(o[1]),await U(()=>{B(o[1]).toHaveAttribute(`aria-selected`,`true`);let e=a.querySelectorAll(`[role="tabpanel"]`),t=Array.from(e).some(e=>e.textContent?.includes(`Beta slide content`));B(t).toBe(!0)})})}},X={name:`Тест: Управляемый selected, события и expose API`,render:()=>({components:{D1Tabs:j},setup(){let e=a(null),t=a(`first`),n=a(`none`),r=a(`none`),i=a(0),o=a(`none`);return{tabsReference:e,currentTab:t,lastClickSummary:n,lastClickLiteSummary:r,motionAxisCount:i,exposeSummary:o,tabItems:[{label:`First`,value:`first`,detail:{section:`intro`}},{label:`Second`,value:`second`,detail:{section:`details`}},{label:`Third`,value:`third`,detail:{section:`summary`}}],onUpdateSelected:e=>{t.value=e},onTabClick:(e,t)=>{n.value=String(t.value)+`:`+String(t.detail?.section??``)},onTabClickLite:e=>{r.value=String(e.value)},onMotionAxis:e=>{i.value+=1},inspectExpose:()=>{let t=typeof e.value?.getValue==`function`,n=typeof e.value?.getDetail==`function`;e.value?.getValue?.(),e.value?.getDetail?.(),o.value=String(t)+`|`+String(n)}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=V(e);await B(n.getByTestId(`tabs-controlled-selected`)).toHaveTextContent(`first`),await t(`Click second tab and verify controlled update and click events`,async()=>{let t=e.querySelectorAll(`[role="tab"]`);await H.click(t[1]),await U(()=>{B(n.getByTestId(`tabs-controlled-selected`)).toHaveTextContent(`second`),B(n.getByTestId(`tabs-click-output`)).toHaveTextContent(`second:details`),B(n.getByTestId(`tabs-click-lite-output`)).toHaveTextContent(`second`);let t=e.querySelectorAll(`[role="tabpanel"]`),r=Array.from(t).some(e=>e.textContent?.includes(`Second panel content`));B(r).toBe(!0)})}),await t(`Verify exposed getValue() and getDetail() methods`,async()=>{await H.click(n.getByRole(`button`,{name:`Inspect expose`})),await B(n.getByTestId(`tabs-expose-output`)).toHaveTextContent(`true|true`)})}},Z={name:`Тест: Отключенные, загружаемые вкладки, ARIA-связь и motionAxisAttrs`,render:()=>({components:{D1Tabs:j},setup(){return{selected:a(`active`),stateTabs:[{label:`Active`,value:`active`},{label:`Disabled`,value:`disabled`,disabled:!0},{label:`Loading`,value:`loading`,loading:!0},{label:`Available`,value:`available`}]}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=V(e),r=e.querySelectorAll(`[role="tab"]`);await B(r.length).toBe(4);let i=e.querySelectorAll(`[role="tabpanel"]`);await B(i.length).toBe(4);let a=r[0].getAttribute(`id`);await B(a).toBeTruthy(),await B(i[0]).toHaveAttribute(`aria-labelledby`,a),await t(`Clicking disabled tab keeps current selection and verifies motionAxisAttrs`,async()=>{await B(r[1]).toHaveAttribute(`aria-disabled`,`true`),await H.click(r[1]),await B(n.getByTestId(`tabs-state-selected`)).toHaveTextContent(`active`),await B(r[0]).toHaveAttribute(`aria-selected`,`true`);let t=e.querySelector(`.d1-motionAxis`);await B(t?.className).toContain(`--axis--y`)}),await t(`Clicking available tab switches selection`,async()=>{await H.click(r[3]),await U(()=>{B(n.getByTestId(`tabs-state-selected`)).toHaveTextContent(`available`),B(r[3]).toHaveAttribute(`aria-selected`,`true`)})})}},Q=[`Tabs`,`TabsBasic`,`TabsVModel`,`TabsSkeleton`,`TabsTestConfigAndKeys`,`TabsTestControlledEventsAndExpose`,`TabsTestStatesAndMotionAxis`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Базовое использование',
  render: () => ({
    components: { D1Tabs },
    template: \`
        
        <D1Tabs
          :tabs="[
            { label: 'Home', value: 'home' },
            { label: 'Profile', value: 'profile' },
            { label: 'Settings', value: 'settings' }
          ]"
          selected="home"
        >
          <template #home>Home section content</template>
          <template #profile>Profile section content</template>
          <template #settings>Settings section content</template>
        </D1Tabs>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const tablist = canvasElement.querySelector<HTMLElement>('[role="tablist"]')
    await expect(tablist).toBeInTheDocument()
    await expect(tablist).toHaveAttribute('aria-orientation', 'horizontal')

    const tabs = canvasElement.querySelectorAll<HTMLElement>('[role="tab"]')
    await expect(tabs.length).toBe(3)
    await expect(tabs[0]).toHaveAttribute('aria-selected', 'true')
    await expect(tabs[1]).toHaveAttribute('aria-selected', 'false')

    const initialPanel = canvasElement.querySelector<HTMLElement>('[role="tabpanel"]')
    await expect(initialPanel).toBeInTheDocument()
    await expect(initialPanel).toHaveTextContent('Home section content')

    await step('Switch to Profile tab by click', async () => {
      await userEvent.click(tabs[1])
      await waitFor(() => {
        expect(tabs[1]).toHaveAttribute('aria-selected', 'true')
        const panels = canvasElement.querySelectorAll<HTMLElement>('[role="tabpanel"]')
        const hasProfilePanel = Array.from(panels).some(panel => panel.textContent?.includes('Profile section content'))
        expect(hasProfilePanel).toBe(true)
      })
    })
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
      const motionAxisElement = canvasElement.querySelector<HTMLElement>('.d1-motionAxis')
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
}`,...Z.parameters?.docs?.source}}}})))()}export{q as a,z as c,J as i,G as n,$ as o,K as r,R as s,ln as t};