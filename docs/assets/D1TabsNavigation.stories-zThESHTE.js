import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{i as p,n as m,r as h,t as g}from"./D1TabsNavigation-B4zRNNAK.js";var _,v,y,b;function x(){return(x=e((()=>{f(),p(),_=[{name:`divider`,type:`boolean`},{name:`horizontalScrollAlign`,type:`string`,option:[`block`,`left`]},{name:`horizontalScrollAttrs`,type:`ConstrBind<HorizontalScrollProps>`},{name:`horizontalScrollBleed`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<TabItemProps>`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`list`,type:`ListRecord<TabItemProps>`},{name:`modelSelected`,type:`ListSelectedList`},{name:`onUpdate:modelSelected`,type:`((value: ListSelectedList) => void)`},{name:`onUpdate:selected`,type:`((value: ListSelectedList) => void)`},{name:`selected`,type:`ListSelectedList`},{name:`tag`,type:`string`}],v=[{name:`leading`,description:`Slot for content before the tabs / Слот для содержимого перед вкладками`,properties:[{name:`props`,type:`((props: ConstrItem) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`trailing`,description:`Slot for content after the tabs / Слот для содержимого после вкладок`,properties:[{name:`props`,type:`((props: ConstrItem) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],y=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`ListSelectedList`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`ListSelectedList`}]}],b={component:`TabsNavigation`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{c(),u(),x(),S=new s(b.component,b.props,b.defaults,b.wikiDesign,d,o)})))()}var w=t({TabsNavigation:()=>k,TabsNavigationBasic:()=>A,TabsNavigationTestSlotsKeysAndExpose:()=>M,TabsNavigationVModel:()=>j,__namedExportsOrder:()=>N,default:()=>O}),T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{i(),m(),C(),r(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/TabsNavigation`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1TabsNavigation:g},setup:()=>({args:e}),template:`
      <D1TabsNavigation v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[role="tablist"]`);await T(t).toBeInTheDocument(),await T(t).toHaveAttribute(`aria-orientation`,`horizontal`)}},A={name:`Базовое использование`,render:()=>({components:{D1TabsNavigation:g},setup(){return{list:[{label:`Tab 1`,value:`1`},{label:`Tab 2`,value:`2`},{label:`Tab 3`,value:`3`}],selected:n(`2`)}},template:`
        
        <D1TabsNavigation :list="list" v-model:selected="selected"/>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[role="tab"]`);await T(t.length).toBe(3),await T(t[1]).toHaveAttribute(`aria-selected`,`true`)}},j={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1TabsNavigation:g},setup(){return{list:[{label:`Tab 1`,value:`1`},{label:`Tab 2`,value:`2`},{label:`Tab 3`,value:`3`}],selected:n(`1`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="tabs-nav-value">Current value: {{ selected }}</span>
            <button class="wiki-storybook-button" @click="selected = '1'">Select Tab 1</button>
            <button class="wiki-storybook-button" @click="selected = '2'">Select Tab 2</button>
            <button class="wiki-storybook-button" @click="selected = '3'">Select Tab 3</button>
          </div>

          <D1TabsNavigation :list="list" v-model:selected="selected"/>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=E(e);await T(n.getByTestId(`tabs-nav-value`)).toHaveTextContent(`1`),await t(`Select Tab 3 programmatically`,async()=>{await D.click(n.getByRole(`button`,{name:`Select Tab 3`})),await T(n.getByTestId(`tabs-nav-value`)).toHaveTextContent(`3`)})}},M={name:`Тест: Слоты, кастомные ключи, разделитель, itemAttrs и expose ids()`,render:()=>({components:{D1TabsNavigation:g},setup(){let e=n(null),t=n(0),r=n(0);return{navigationReference:e,selectedKey:t,idsCount:r,customList:[{id:0,title:`Zero`},{id:1,title:`One`},{id:2,title:`Two`}],readIds:()=>{r.value=Object.keys(e.value?.ids()??{}).length}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="readIds">Read IDs</button>
            <span data-testid="tabs-nav-ids-count">{{ idsCount }}</span>
          </div>
          <D1TabsNavigation
            ref="navigationReference"
            v-model:selected="selectedKey"
            :list="customList"
            :divider="false"
            keyValue="id"
            keyLabel="title"
            tag="span"
            :itemAttrs="{ 'data-tab-custom': 'true' }"
          >
            <template #leading><span data-testid="tabs-leading">Lead</span></template>
            <template #trailing><span data-testid="tabs-trailing">Trail</span></template>
          </D1TabsNavigation>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=E(e);await T(n.getByTestId(`tabs-leading`)).toHaveTextContent(`Lead`),await T(n.getByTestId(`tabs-trailing`)).toHaveTextContent(`Trail`);let r=e.querySelectorAll(`[data-tab-custom="true"]`);await T(r.length).toBe(3),await T(r[0].tagName).toBe(`SPAN`),await T(r[0]).toHaveAttribute(`aria-selected`,`true`),await t(`Read expose ids() count`,async()=>{await D.click(n.getByRole(`button`,{name:`Read IDs`})),await T(n.getByTestId(`tabs-nav-ids-count`)).toHaveTextContent(`3`)})}},N=[`TabsNavigation`,`TabsNavigationBasic`,`TabsNavigationVModel`,`TabsNavigationTestSlotsKeysAndExpose`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TabsNavigation },
    setup: () => ({ args }),
    template: \`
      <D1TabsNavigation v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const tablist = canvasElement.querySelector('[role="tablist"]')
    await expect(tablist).toBeInTheDocument()
    await expect(tablist).toHaveAttribute('aria-orientation', 'horizontal')
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Базовое использование',
  render: () => ({
    components: { D1TabsNavigation },
    setup() {
      const list = [
        { label: 'Tab 1', value: '1' },
        { label: 'Tab 2', value: '2' },
        { label: 'Tab 3', value: '3' }
      ]
      const selected = ref('2')
      return { list, selected }
    },
    template: \`
        
        <D1TabsNavigation :list="list" v-model:selected="selected"/>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const tabs = canvasElement.querySelectorAll('[role="tab"]')
    await expect(tabs.length).toBe(3)
    await expect(tabs[1]).toHaveAttribute('aria-selected', 'true')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1TabsNavigation },
    setup() {
      const list = [
        { label: 'Tab 1', value: '1' },
        { label: 'Tab 2', value: '2' },
        { label: 'Tab 3', value: '3' }
      ]
      const selected = ref('1')
      return { list, selected }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="tabs-nav-value">Current value: {{ selected }}</span>
            <button class="wiki-storybook-button" @click="selected = '1'">Select Tab 1</button>
            <button class="wiki-storybook-button" @click="selected = '2'">Select Tab 2</button>
            <button class="wiki-storybook-button" @click="selected = '3'">Select Tab 3</button>
          </div>

          <D1TabsNavigation :list="list" v-model:selected="selected"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('tabs-nav-value')).toHaveTextContent('1')
    await step('Select Tab 3 programmatically', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Select Tab 3' }))
      await expect(canvas.getByTestId('tabs-nav-value')).toHaveTextContent('3')
    })
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Слоты, кастомные ключи, разделитель, itemAttrs и expose ids()',
  render: () => ({
    components: { D1TabsNavigation },
    setup() {
      const navigationReference = ref<TabsNavigationExpose | null>(null)
      const selectedKey = ref<number>(0)
      const idsCount = ref<number>(0)
      const customList = [
        { id: 0, title: 'Zero' },
        { id: 1, title: 'One' },
        { id: 2, title: 'Two' }
      ]
      const readIds = () => {
        idsCount.value = Object.keys(navigationReference.value?.ids() ?? {}).length
      }
      return { navigationReference, selectedKey, idsCount, customList, readIds }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="readIds">Read IDs</button>
            <span data-testid="tabs-nav-ids-count">{{ idsCount }}</span>
          </div>
          <D1TabsNavigation
            ref="navigationReference"
            v-model:selected="selectedKey"
            :list="customList"
            :divider="false"
            keyValue="id"
            keyLabel="title"
            tag="span"
            :itemAttrs="{ 'data-tab-custom': 'true' }"
          >
            <template #leading><span data-testid="tabs-leading">Lead</span></template>
            <template #trailing><span data-testid="tabs-trailing">Trail</span></template>
          </D1TabsNavigation>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('tabs-leading')).toHaveTextContent('Lead')
    await expect(canvas.getByTestId('tabs-trailing')).toHaveTextContent('Trail')
    const customTabs = canvasElement.querySelectorAll('[data-tab-custom="true"]')
    await expect(customTabs.length).toBe(3)
    await expect(customTabs[0].tagName).toBe('SPAN')
    await expect(customTabs[0]).toHaveAttribute('aria-selected', 'true')

    await step('Read expose ids() count', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Read IDs' }))
      await expect(canvas.getByTestId('tabs-nav-ids-count')).toHaveTextContent('3')
    })
  }
}`,...M.parameters?.docs?.source}}}})))()}export{P as a,j as i,k as n,S as o,A as r,C as s,w as t};