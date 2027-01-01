import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as c,or as _,rr as a,vi as u,yi as p}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n,o,s,t as m}from"./wiki-DYkaeY2K.js";import{n as h,t as g}from"./getAreaValue-aJBNcsXQ-CN0-q7LH.js";import{i,n as v,r as y,t as b}from"./D1Header-BVcMhi_p.js";var x,S,C,w;function T(){return(T=e((()=>{m(),i(),x=[{name:`area`,type:`string`},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`,option:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`]}],S=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for trailing content / Слот для правого контента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],C=[],w={component:`Header`,props:x,slots:S,events:C,defaults:y,wikiDesign:n}})))()}var E;function D(){return(D=e((()=>{f(),o(),T(),E=new d(w.component,w.props,w.defaults,w.wikiDesign,s,t)})))()}var O=r({Header:()=>P,HeaderIcons:()=>F,HeaderSlots:()=>I,HeaderTestAreaAndAttributes:()=>R,HeaderTestPropsAndStates:()=>L,__namedExportsOrder:()=>z,default:()=>N}),k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{u(),v(),D(),c(),g(),p(),{expect:k,within:A,userEvent:j,waitFor:M}=__STORYBOOK_MODULE_TEST__,N={title:`Ui/Header`,component:b,parameters:{design:`d1`,docs:{description:{component:E.getDescription()}}},argTypes:E.getWiki(),args:E.getValues()},P={render:e=>({components:{D1Header:b},setup:()=>({args:e}),template:`
      <D1Header v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-header`);await k(r).toBeInTheDocument()}},F={name:`Иконки и подписи`,render:()=>({components:{D1Header:b},setup(){let e=l(!1);return{turned:e,toggleTurn:()=>{e.value=!e.value}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:r})=>{let l=A(e),c=e.querySelectorAll(`.d1-header`);await k(c.length).toBe(2);let _=c[0]?.querySelector(`.d1-header__caption`),a=c[1]?.querySelector(`.d1-header__caption`);await k(_).toHaveAttribute(`aria-live`,`polite`),await k(a).toHaveAttribute(`aria-hidden`,`true`),await r(`Toggle icon turn state`,async()=>{await j.click(l.getByRole(`button`,{name:`Toggle Icon Turn`})),await M(()=>{let e=c[0]?.querySelector(`.d1-header__icon`);k(e?.className).toContain(`--turn`)})})}},I={name:`Слоты`,render:()=>({components:{D1Header:b},template:`
        
        <div class="wiki-storybook-card">
          <D1Header>
            <template #default>Custom label slot</template>
            <template #caption>Custom caption slot</template>
            <template #trailing>
              <span data-testid="header-trailing-content">Trailing slot</span>
            </template>
          </D1Header>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-header`);await k(r?.querySelector(`.d1-header__label`)).toHaveTextContent(`Custom label slot`),await k(r?.querySelector(`.d1-header__caption`)).toHaveTextContent(`Custom caption slot`),await k(r?.querySelector(`.d1-header__space`)).toBeInTheDocument(),await k(r?.querySelector(`[data-testid="header-trailing-content"]`)).toHaveTextContent(`Trailing slot`)}},L={name:`Тест: Модификаторы иконки, labelId, числовой ноль и комбинированные состояния`,render:()=>({components:{D1Header:b},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{await M(()=>{let r=e.querySelector(`[data-testid="header-coupled-icon"]`),l=r?.querySelector(`#custom-header-label-id`);k(l?.tagName).toBe(`H3`),k(l).toHaveTextContent(`Coupled Icon Props`);let c=r?.querySelector(`.d1-header__icon`);k(c).toBeInTheDocument(),k(c?.className).toContain(`--turn`),k(c?.className).toContain(`--hide`),k(c?.className).toContain(`--dir`),k(c?.className).toContain(`--asPalette`),k(c).toHaveAttribute(`data-custom-icon`,`verified`);let _=e.querySelector(`[data-testid="header-numeric-zero"]`);k(_?.querySelector(`.d1-header__label`)).toHaveTextContent(`0`),k(_?.querySelector(`.d1-header__caption`)).toHaveTextContent(`0`)})}},R={name:`Тест: Реактивный контекст area и слияние внешних атрибутов`,render:()=>({components:{D1Header:b},setup(){let e=l(`header`);return{areaName:e,switchArea:r=>{e.value=r},AreaProbe:a({setup(){return()=>_(`span`,{"data-testid":`header-area-probe`},h()??`none`)}})}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:r})=>{let l=A(e),c=e.querySelector(`[data-testid="header-area-host"]`);await k(c).toHaveClass(`d1-header`),await k(c).toHaveClass(`custom-header-class`),await k(e.querySelector(`[data-testid="header-area-probe"]`)).toHaveTextContent(`header`),await r(`Update area prop reactively`,async()=>{await j.click(l.getByRole(`button`,{name:`Set Compact Area`})),await k(e.querySelector(`[data-testid="header-area-probe"]`)).toHaveTextContent(`compact`)})}},z=[`Header`,`HeaderIcons`,`HeaderSlots`,`HeaderTestPropsAndStates`,`HeaderTestAreaAndAttributes`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}}})))()}export{B as a,I as i,P as n,E as o,F as r,D as s,O as t};