import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Vn as e,bi as u,or as g,rr as a,yi as m}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as c,t}from"./AreaInclude-BNP5c6tu-BUHzQHwg.js";import{d,f,l,n as p,o,t as h}from"./wiki-_4Is9OVk.js";import{i,n as _,r as v,t as y}from"./D1Area-_v0q362_.js";var b,x,S,C;function w(){return(w=n((()=>{h(),i(),b=[{name:`areaDefault`,type:`string`}],x=[],S=[],C={component:`Area`,props:b,slots:x,events:S,defaults:v,wikiDesign:p}})))()}var T;function E(){return(E=n((()=>{f(),o(),w(),T=new d(C.component,C.props,C.defaults,C.wikiDesign,l,s)})))()}var D=r({Area:()=>j,AreaDefaultFallback:()=>M,AreaTestBoundaries:()=>N,__namedExportsOrder:()=>P,default:()=>A}),O,k,A,j,M,N,P;function F(){return(F=n((()=>{m(),_(),E(),e(),c(),u(),{expect:O,within:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/Area`,component:y,parameters:{design:`d1`,docs:{description:{component:T.getDescription()}}},argTypes:T.getWiki(),args:T.getValues()},j={render:n=>({components:{D1Area:y},setup:()=>({args:n}),template:`
      <D1Area v-bind="args">
      <template #header>Header Content (from area-default)</template>
      <template #footer>Footer Content</template>
      <template #default>Default Content</template>
    </D1Area>
    `}),play:async({canvasElement:n})=>{let r=n.textContent?.trim();await O(r).toBeTruthy()}},M={name:`Выбор области по умолчанию (areaDefault)`,render:()=>({components:{D1Area:y},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{let r=k(n);await O(r.getByText(`Header Slot Rendered`)).toBeInTheDocument(),await O(r.getByText(`Default Slot Rendered`)).toBeInTheDocument()}},N={name:`Тест: Защита от ключей прототипа, пустая строка, вложенное наследование и пустой fallback`,render:()=>({components:{D1Area:y},setup(){return{AreaProvider:a({props:{value:{type:String,default:void 0}},setup(n,{slots:r}){return t(n.value),()=>g(`div`,r.default?.())}})}},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{let r=k(n);await O(r.getByText(`Safe Prototype Fallback (toString)`)).toBeInTheDocument(),await O(r.getByText(`Safe Prototype Fallback (constructor)`)).toBeInTheDocument(),await O(r.getByText(`Empty String Default Fallback`)).toBeInTheDocument(),await O(r.getByText(`Inherited Outer Slot`)).toBeInTheDocument();let e=n.querySelector(`[data-testid="area-empty"]`);await O(e).toBeInTheDocument(),await O(e?.textContent?.trim()).toBe(``)}},P=[`Area`,`AreaDefaultFallback`,`AreaTestBoundaries`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}}})))()}export{T as a,F as i,M as n,E as o,D as r,j as t};