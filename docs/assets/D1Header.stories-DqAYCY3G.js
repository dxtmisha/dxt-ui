import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,bn as r,mn as i,vn as a,vr as o,yr as s}from"./iframe-DVSrIVEG.js";import{t as c}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as l,f as u,n as d,o as f,s as p,t as m}from"./wiki-DjMatuzr.js";import{n as h,t as g}from"./getAreaValue-aJBNcsXQ-zyStAU5t.js";import{i as _,n as v,r as y,t as b}from"./D1Header-DU-jCmZe.js";var x,S,C,w;function T(){return(T=e((()=>{m(),_(),x=[{name:`area`,type:`string`},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`,option:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`]}],S=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for trailing content / Слот для правого контента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],C=[],w={component:`Header`,props:x,slots:S,events:C,defaults:y,wikiDesign:d}})))()}var E;function D(){return(D=e((()=>{u(),f(),T(),E=new l(w.component,w.props,w.defaults,w.wikiDesign,p,c)})))()}var O=t({Header:()=>P,HeaderBasic:()=>F,HeaderIcons:()=>I,HeaderSlots:()=>L,HeaderTestAreaAndAttributes:()=>z,HeaderTestPropsAndStates:()=>R,__namedExportsOrder:()=>B,default:()=>N}),k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{o(),v(),D(),i(),g(),s(),{expect:k,within:A,userEvent:j,waitFor:M}=__STORYBOOK_MODULE_TEST__,N={title:`Ui/Header`,component:b,parameters:{design:`d1`,docs:{description:{component:E.getDescription()}}},argTypes:E.getWiki(),args:E.getValues()},P={render:e=>({components:{D1Header:b},setup:()=>({args:e}),template:`
      <D1Header v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-header`);await k(t).toBeInTheDocument()}},F={name:`Уровни заголовков (h1 - h6)`,render:()=>({components:{D1Header:b},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Header label="Header Level 1" caption="h1" tag="h1"/>
          <D1Header label="Header Level 2" caption="h2" tag="h2"/>
          <D1Header label="Header Level 3" caption="h3" tag="h3"/>
          <D1Header label="Header Level 4" caption="h4" tag="h4"/>
          <D1Header label="Header Level 5" caption="h5" tag="h5"/>
          <D1Header label="Header Level 6" caption="h6" tag="h6"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-header__label`);await k(t.length).toBe(6),await k(t[0]?.tagName).toBe(`H1`),await k(t[1]?.tagName).toBe(`H2`),await k(t[2]?.tagName).toBe(`H3`),await k(t[3]?.tagName).toBe(`H4`),await k(t[4]?.tagName).toBe(`H5`),await k(t[5]?.tagName).toBe(`H6`)}},I={name:`Иконки и подписи`,render:()=>({components:{D1Header:b},setup(){let e=n(!1);return{turned:e,toggleTurn:()=>{e.value=!e.value}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="toggleTurn">Toggle Icon Turn</button>
          </div>
          <div class="wiki-storybook-card">
            <D1Header
              icon="expand_more"
              :icon-turn="turned"
              label="Expandable Section"
              caption="12 items"
            />
          </div>
          <div class="wiki-storybook-card">
            <D1Header
              icon="info"
              label="Decorative Caption Example"
              caption="(optional)"
              caption-decorative
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=A(e),r=e.querySelectorAll(`.d1-header`);await k(r.length).toBe(2);let i=r[0]?.querySelector(`.d1-header__caption`),a=r[1]?.querySelector(`.d1-header__caption`);await k(i).toHaveAttribute(`aria-live`,`polite`),await k(a).toHaveAttribute(`aria-hidden`,`true`),await t(`Toggle icon turn state`,async()=>{await j.click(n.getByRole(`button`,{name:`Toggle Icon Turn`})),await M(()=>{let e=r[0]?.querySelector(`.d1-header__icon`);k(e?.className).toContain(`--turn`)})})}},L={name:`Слоты`,render:()=>({components:{D1Header:b},template:`
        
        <div class="wiki-storybook-card">
          <D1Header>
            <template #default>Custom label slot</template>
            <template #caption>Custom caption slot</template>
            <template #trailing>
              <span data-testid="header-trailing-content">Trailing slot</span>
            </template>
          </D1Header>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-header`);await k(t?.querySelector(`.d1-header__label`)).toHaveTextContent(`Custom label slot`),await k(t?.querySelector(`.d1-header__caption`)).toHaveTextContent(`Custom caption slot`),await k(t?.querySelector(`.d1-header__space`)).toBeInTheDocument(),await k(t?.querySelector(`[data-testid="header-trailing-content"]`)).toHaveTextContent(`Trailing slot`)}},R={name:`Тест: Модификаторы иконки, labelId, числовой ноль и комбинированные состояния`,render:()=>({components:{D1Header:b},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">iconTurn + iconHide + iconDir + iconPalette + selected</div>
            <D1Header
              data-testid="header-coupled-icon"
              label="Coupled Icon Props"
              label-id="custom-header-label-id"
              :icon="{ icon: 'home', iconActive: 'star' }"
              selected
              icon-turn
              icon-hide
              icon-dir
              icon-palette
              :icon-attrs="{ 'data-custom-icon': 'verified' }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">numeric 0 label + caption</div>
            <D1Header
              data-testid="header-numeric-zero"
              :label="0"
              :caption="0"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await M(()=>{let t=e.querySelector(`[data-testid="header-coupled-icon"]`),n=t?.querySelector(`#custom-header-label-id`);k(n?.tagName).toBe(`H3`),k(n).toHaveTextContent(`Coupled Icon Props`);let r=t?.querySelector(`.d1-header__icon`);k(r).toBeInTheDocument(),k(r?.className).toContain(`--turn`),k(r?.className).toContain(`--hide`),k(r?.className).toContain(`--dir`),k(r?.className).toContain(`--asPalette`),k(r).toHaveAttribute(`data-custom-icon`,`verified`);let i=e.querySelector(`[data-testid="header-numeric-zero"]`);k(i?.querySelector(`.d1-header__label`)).toHaveTextContent(`0`),k(i?.querySelector(`.d1-header__caption`)).toHaveTextContent(`0`)})}},z={name:`Тест: Реактивный контекст area и слияние внешних атрибутов`,render:()=>({components:{D1Header:b},setup(){let e=n(`header`);return{areaName:e,switchArea:t=>{e.value=t},AreaProbe:a({setup(){return()=>r(`span`,{"data-testid":`header-area-probe`},h()??`none`)}})}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="switchArea('compact')">Set Compact Area</button>
          </div>
          <D1Header
            data-testid="header-area-host"
            class="custom-header-class"
            label="Area Host"
            :area="areaName"
          >
            <template #trailing>
              <component :is="AreaProbe"/>
            </template>
          </D1Header>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=A(e),r=e.querySelector(`[data-testid="header-area-host"]`);await k(r).toHaveClass(`d1-header`),await k(r).toHaveClass(`custom-header-class`),await k(e.querySelector(`[data-testid="header-area-probe"]`)).toHaveTextContent(`header`),await t(`Update area prop reactively`,async()=>{await j.click(n.getByRole(`button`,{name:`Set Compact Area`})),await k(e.querySelector(`[data-testid="header-area-probe"]`)).toHaveTextContent(`compact`)})}},B=[`Header`,`HeaderBasic`,`HeaderIcons`,`HeaderSlots`,`HeaderTestPropsAndStates`,`HeaderTestAreaAndAttributes`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Header },
    setup: () => ({ args }),
    template: \`
      <D1Header v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-header')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Уровни заголовков (h1 - h6)',
  render: () => ({
    components: { D1Header },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Header label="Header Level 1" caption="h1" tag="h1"/>
          <D1Header label="Header Level 2" caption="h2" tag="h2"/>
          <D1Header label="Header Level 3" caption="h3" tag="h3"/>
          <D1Header label="Header Level 4" caption="h4" tag="h4"/>
          <D1Header label="Header Level 5" caption="h5" tag="h5"/>
          <D1Header label="Header Level 6" caption="h6" tag="h6"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const labels = canvasElement.querySelectorAll('.d1-header__label')
    await expect(labels.length).toBe(6)
    await expect(labels[0]?.tagName).toBe('H1')
    await expect(labels[1]?.tagName).toBe('H2')
    await expect(labels[2]?.tagName).toBe('H3')
    await expect(labels[3]?.tagName).toBe('H4')
    await expect(labels[4]?.tagName).toBe('H5')
    await expect(labels[5]?.tagName).toBe('H6')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Иконки и подписи',
  render: () => ({
    components: { D1Header },
    setup() {
      const turned = ref(false)
      const toggleTurn = () => {
        turned.value = !turned.value
      }
      return { turned, toggleTurn }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="toggleTurn">Toggle Icon Turn</button>
          </div>
          <div class="wiki-storybook-card">
            <D1Header
              icon="expand_more"
              :icon-turn="turned"
              label="Expandable Section"
              caption="12 items"
            />
          </div>
          <div class="wiki-storybook-card">
            <D1Header
              icon="info"
              label="Decorative Caption Example"
              caption="(optional)"
              caption-decorative
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const components = canvasElement.querySelectorAll('.d1-header')
    await expect(components.length).toBe(2)

    const firstCaption = components[0]?.querySelector('.d1-header__caption')
    const secondCaption = components[1]?.querySelector('.d1-header__caption')
    await expect(firstCaption).toHaveAttribute('aria-live', 'polite')
    await expect(secondCaption).toHaveAttribute('aria-hidden', 'true')

    await step('Toggle icon turn state', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Toggle Icon Turn' }))
      await waitFor(() => {
        const iconElement = components[0]?.querySelector('.d1-header__icon')
        expect(iconElement?.className).toContain('--turn')
      })
    })
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1Header },
    template: \`
        
        <div class="wiki-storybook-card">
          <D1Header>
            <template #default>Custom label slot</template>
            <template #caption>Custom caption slot</template>
            <template #trailing>
              <span data-testid="header-trailing-content">Trailing slot</span>
            </template>
          </D1Header>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-header')
    await expect(component?.querySelector('.d1-header__label')).toHaveTextContent('Custom label slot')
    await expect(component?.querySelector('.d1-header__caption')).toHaveTextContent('Custom caption slot')
    await expect(component?.querySelector('.d1-header__space')).toBeInTheDocument()
    await expect(component?.querySelector('[data-testid="header-trailing-content"]')).toHaveTextContent('Trailing slot')
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Модификаторы иконки, labelId, числовой ноль и комбинированные состояния',
  render: () => ({
    components: { D1Header },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">iconTurn + iconHide + iconDir + iconPalette + selected</div>
            <D1Header
              data-testid="header-coupled-icon"
              label="Coupled Icon Props"
              label-id="custom-header-label-id"
              :icon="{ icon: 'home', iconActive: 'star' }"
              selected
              icon-turn
              icon-hide
              icon-dir
              icon-palette
              :icon-attrs="{ 'data-custom-icon': 'verified' }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">numeric 0 label + caption</div>
            <D1Header
              data-testid="header-numeric-zero"
              :label="0"
              :caption="0"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const coupled = canvasElement.querySelector('[data-testid="header-coupled-icon"]')
      const labelElement = coupled?.querySelector('#custom-header-label-id')
      expect(labelElement?.tagName).toBe('H3')
      expect(labelElement).toHaveTextContent('Coupled Icon Props')

      const iconElement = coupled?.querySelector('.d1-header__icon')
      expect(iconElement).toBeInTheDocument()
      expect(iconElement?.className).toContain('--turn')
      expect(iconElement?.className).toContain('--hide')
      expect(iconElement?.className).toContain('--dir')
      expect(iconElement?.className).toContain('--asPalette')
      expect(iconElement).toHaveAttribute('data-custom-icon', 'verified')

      const zeroHeader = canvasElement.querySelector('[data-testid="header-numeric-zero"]')
      expect(zeroHeader?.querySelector('.d1-header__label')).toHaveTextContent('0')
      expect(zeroHeader?.querySelector('.d1-header__caption')).toHaveTextContent('0')
    })
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Реактивный контекст area и слияние внешних атрибутов',
  render: () => ({
    components: { D1Header },
    setup() {
      const areaName = ref('header')
      const switchArea = (nextArea: string) => {
        areaName.value = nextArea
      }
      const AreaProbe = defineComponent({
        setup() {
          return () => h('span', { 'data-testid': 'header-area-probe' }, getAreaValue() ?? 'none')
        }
      })
      return { areaName, switchArea, AreaProbe }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="switchArea('compact')">Set Compact Area</button>
          </div>
          <D1Header
            data-testid="header-area-host"
            class="custom-header-class"
            label="Area Host"
            :area="areaName"
          >
            <template #trailing>
              <component :is="AreaProbe"/>
            </template>
          </D1Header>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const host = canvasElement.querySelector('[data-testid="header-area-host"]')
    await expect(host).toHaveClass('d1-header')
    await expect(host).toHaveClass('custom-header-class')
    await expect(canvasElement.querySelector('[data-testid="header-area-probe"]')).toHaveTextContent('header')

    await step('Update area prop reactively', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set Compact Area' }))
      await expect(canvasElement.querySelector('[data-testid="header-area-probe"]')).toHaveTextContent('compact')
    })
  }
}`,...z.parameters?.docs?.source}}}})))()}export{L as a,D as c,I as i,P as n,V as o,F as r,E as s,O as t};