import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,bn as r,mn as i,vn as a,vr as o,yr as s}from"./iframe-DVSrIVEG.js";import{t as c}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as l,f as u,n as d,o as f,s as p,t as m}from"./wiki-DjMatuzr.js";import{n as h,r as g}from"./AreaInclude-UtPuWiAk-B9XOYdom.js";import{i as _,n as v,r as y,t as b}from"./D1Area-P6E07tOr.js";var x,S,C,w;function T(){return(T=e((()=>{m(),_(),x=[{name:`areaDefault`,type:`string`}],S=[],C=[],w={component:`Area`,props:x,slots:S,events:C,defaults:y,wikiDesign:d}})))()}var E;function D(){return(D=e((()=>{u(),f(),T(),E=new l(w.component,w.props,w.defaults,w.wikiDesign,p,c)})))()}var O=t({Area:()=>N,AreaDefaultFallback:()=>P,AreaDynamicContext:()=>F,AreaTestBoundaries:()=>I,__namedExportsOrder:()=>L,default:()=>M}),k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{o(),v(),D(),i(),g(),s(),{expect:k,within:A,userEvent:j}=__STORYBOOK_MODULE_TEST__,M={title:`Ui/Area`,component:b,parameters:{design:`d1`,docs:{description:{component:E.getDescription()}}},argTypes:E.getWiki(),args:E.getValues()},N={render:e=>({components:{D1Area:b},setup:()=>({args:e}),template:`
      <D1Area v-bind="args">
      <template #header>Header Content (from area-default)</template>
      <template #footer>Footer Content</template>
      <template #default>Default Content</template>
    </D1Area>
    `}),play:async({canvasElement:e})=>{let t=e.textContent?.trim();await k(t).toBeTruthy()}},P={name:`Выбор области по умолчанию (areaDefault)`,render:()=>({components:{D1Area:b},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <strong>areaDefault="header":</strong>
            <D1Area area-default="header">
              <template #header>
                <span>Header Slot Rendered</span>
              </template>
              <template #default>
                <span>Default Slot Rendered</span>
              </template>
            </D1Area>
          </div>
          <div class="wiki-storybook-flex-align-center">
            <strong>areaDefault="unknown":</strong>
            <D1Area area-default="unknown">
              <template #header>
                <span>Header Slot Rendered</span>
              </template>
              <template #default>
                <span>Default Slot Rendered</span>
              </template>
            </D1Area>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=A(e);await k(t.getByText(`Header Slot Rendered`)).toBeInTheDocument(),await k(t.getByText(`Default Slot Rendered`)).toBeInTheDocument()}},F={name:`Динамическое переключение внедрённой области`,render:()=>({components:{D1Area:b},setup(){let e=n(`header`);return h(e),{activeArea:e,selectArea:t=>{e.value=t}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="selectArea('header')">Header</button>
            <button class="wiki-storybook-button" @click="selectArea('sidebar')">Sidebar</button>
            <button class="wiki-storybook-button" @click="selectArea(undefined)">Fallback</button>
          </div>
          <div>
            <D1Area area-default="fallback">
              <template #header><span>Active Area: Header</span></template>
              <template #sidebar><span>Active Area: Sidebar</span></template>
              <template #fallback><span>Active Area: Fallback</span></template>
              <template #default><span>Active Area: Default</span></template>
            </D1Area>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=A(e);await k(n.getByText(`Active Area: Header`)).toBeInTheDocument(),await t(`Switch to sidebar area`,async()=>{await j.click(n.getByRole(`button`,{name:`Sidebar`})),await k(n.getByText(`Active Area: Sidebar`)).toBeInTheDocument()}),await t(`Switch to undefined areaDefault fallback`,async()=>{await j.click(n.getByRole(`button`,{name:`Fallback`})),await k(n.getByText(`Active Area: Fallback`)).toBeInTheDocument()})}},I={name:`Тест: Защита от ключей прототипа, пустая строка, вложенное наследование и пустой fallback`,render:()=>({components:{D1Area:b},setup(){return{AreaProvider:a({props:{value:{type:String,default:void 0}},setup(e,{slots:t}){return h(e.value),()=>r(`div`,t.default?.())}})}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="area-proto-tostring">
            <D1Area area-default="toString">
              <template #default>
                <span>Safe Prototype Fallback (toString)</span>
              </template>
            </D1Area>
          </div>
          <div data-testid="area-proto-constructor">
            <D1Area area-default="constructor">
              <template #default>
                <span>Safe Prototype Fallback (constructor)</span>
              </template>
            </D1Area>
          </div>
          <div data-testid="area-empty-string">
            <component :is="AreaProvider" value="">
              <D1Area area-default="fallback">
                <template #fallback>
                  <span>Unexpected AreaDefault</span>
                </template>
                <template #default>
                  <span>Empty String Default Fallback</span>
                </template>
              </D1Area>
            </component>
          </div>
          <div data-testid="area-nested">
            <component :is="AreaProvider" value="outer">
              <component :is="AreaProvider">
                <D1Area area-default="fallback">
                  <template #outer>
                    <span>Inherited Outer Slot</span>
                  </template>
                  <template #default>
                    <span>Default Fallback</span>
                  </template>
                </D1Area>
              </component>
            </component>
          </div>
          <div data-testid="area-empty">
            <D1Area area-default="missing"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=A(e);await k(t.getByText(`Safe Prototype Fallback (toString)`)).toBeInTheDocument(),await k(t.getByText(`Safe Prototype Fallback (constructor)`)).toBeInTheDocument(),await k(t.getByText(`Empty String Default Fallback`)).toBeInTheDocument(),await k(t.getByText(`Inherited Outer Slot`)).toBeInTheDocument();let n=e.querySelector(`[data-testid="area-empty"]`);await k(n).toBeInTheDocument(),await k(n?.textContent?.trim()).toBe(``)}},L=[`Area`,`AreaDefaultFallback`,`AreaDynamicContext`,`AreaTestBoundaries`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Area },
    setup: () => ({ args }),
    template: \`
      <D1Area v-bind="args">
      <template #header>Header Content (from area-default)</template>
      <template #footer>Footer Content</template>
      <template #default>Default Content</template>
    </D1Area>
    \`
  }),
  play: async ({ canvasElement }) => {
    const text = canvasElement.textContent?.trim()
    await expect(text).toBeTruthy()
  }
  // :story-main [!] System label / Системная метка
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Выбор области по умолчанию (areaDefault)',
  render: () => ({
    components: { D1Area },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <strong>areaDefault="header":</strong>
            <D1Area area-default="header">
              <template #header>
                <span>Header Slot Rendered</span>
              </template>
              <template #default>
                <span>Default Slot Rendered</span>
              </template>
            </D1Area>
          </div>
          <div class="wiki-storybook-flex-align-center">
            <strong>areaDefault="unknown":</strong>
            <D1Area area-default="unknown">
              <template #header>
                <span>Header Slot Rendered</span>
              </template>
              <template #default>
                <span>Default Slot Rendered</span>
              </template>
            </D1Area>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Header Slot Rendered')).toBeInTheDocument()
    await expect(canvas.getByText('Default Slot Rendered')).toBeInTheDocument()
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Динамическое переключение внедрённой области',
  render: () => ({
    components: { D1Area },
    setup() {
      const activeArea = ref<string | undefined>('header')
      setAreaValue(activeArea)
      const selectArea = (areaName: string | undefined) => {
        activeArea.value = areaName
      }
      return { activeArea, selectArea }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="selectArea('header')">Header</button>
            <button class="wiki-storybook-button" @click="selectArea('sidebar')">Sidebar</button>
            <button class="wiki-storybook-button" @click="selectArea(undefined)">Fallback</button>
          </div>
          <div>
            <D1Area area-default="fallback">
              <template #header><span>Active Area: Header</span></template>
              <template #sidebar><span>Active Area: Sidebar</span></template>
              <template #fallback><span>Active Area: Fallback</span></template>
              <template #default><span>Active Area: Default</span></template>
            </D1Area>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Active Area: Header')).toBeInTheDocument()

    await step('Switch to sidebar area', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Sidebar' }))
      await expect(canvas.getByText('Active Area: Sidebar')).toBeInTheDocument()
    })

    await step('Switch to undefined areaDefault fallback', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Fallback' }))
      await expect(canvas.getByText('Active Area: Fallback')).toBeInTheDocument()
    })
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Защита от ключей прототипа, пустая строка, вложенное наследование и пустой fallback',
  render: () => ({
    components: { D1Area },
    setup() {
      const AreaProvider = defineComponent({
        props: {
          value: {
            type: String,
            default: undefined
          }
        },
        setup(providerProps, { slots }) {
          setAreaValue(providerProps.value)
          return () => h('div', slots.default?.())
        }
      })
      return { AreaProvider }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="area-proto-tostring">
            <D1Area area-default="toString">
              <template #default>
                <span>Safe Prototype Fallback (toString)</span>
              </template>
            </D1Area>
          </div>
          <div data-testid="area-proto-constructor">
            <D1Area area-default="constructor">
              <template #default>
                <span>Safe Prototype Fallback (constructor)</span>
              </template>
            </D1Area>
          </div>
          <div data-testid="area-empty-string">
            <component :is="AreaProvider" value="">
              <D1Area area-default="fallback">
                <template #fallback>
                  <span>Unexpected AreaDefault</span>
                </template>
                <template #default>
                  <span>Empty String Default Fallback</span>
                </template>
              </D1Area>
            </component>
          </div>
          <div data-testid="area-nested">
            <component :is="AreaProvider" value="outer">
              <component :is="AreaProvider">
                <D1Area area-default="fallback">
                  <template #outer>
                    <span>Inherited Outer Slot</span>
                  </template>
                  <template #default>
                    <span>Default Fallback</span>
                  </template>
                </D1Area>
              </component>
            </component>
          </div>
          <div data-testid="area-empty">
            <D1Area area-default="missing"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Safe Prototype Fallback (toString)')).toBeInTheDocument()
    await expect(canvas.getByText('Safe Prototype Fallback (constructor)')).toBeInTheDocument()
    await expect(canvas.getByText('Empty String Default Fallback')).toBeInTheDocument()
    await expect(canvas.getByText('Inherited Outer Slot')).toBeInTheDocument()
    const emptyContainer = canvasElement.querySelector('[data-testid="area-empty"]')
    await expect(emptyContainer).toBeInTheDocument()
    await expect(emptyContainer?.textContent?.trim()).toBe('')
  }
}`,...I.parameters?.docs?.source}}}})))()}export{R as a,O as i,P as n,E as o,F as r,D as s,N as t};