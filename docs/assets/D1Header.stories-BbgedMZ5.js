import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as c,Vn as m,or as _,rr as a,vi as u,yi as p}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{n as h,t as g}from"./getAreaValue-aJBNcsXQ-CGjVktuB.js";import{i,n as v,r as y,t as b}from"./D1Header-Cx-_6RLS.js";var x,S,C,w;function T(){return(T=e((()=>{t(),i(),x=[{name:`area`,type:`string`},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`,option:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`]}],S=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for trailing content / Слот для правого контента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],C=[],w={component:`Header`,props:x,slots:S,events:C,defaults:y,wikiDesign:l}})))()}var E;function D(){return(D=e((()=>{f(),o(),T(),E=new d(w.component,w.props,w.defaults,w.wikiDesign,s,n)})))()}var O=r({Header:()=>P,HeaderIcons:()=>F,HeaderSlots:()=>I,HeaderTestAreaAndAttributes:()=>R,HeaderTestPropsAndStates:()=>L,__namedExportsOrder:()=>z,default:()=>N}),k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{u(),v(),D(),m(),g(),p(),{expect:k,within:A,userEvent:j,waitFor:M}=__STORYBOOK_MODULE_TEST__,N={title:`Ui/Header`,component:b,parameters:{design:`d1`,docs:{description:{component:E.getDescription()}}},argTypes:E.getWiki(),args:E.getValues()},P={render:e=>({components:{D1Header:b},setup:()=>({args:e}),template:`
      <D1Header v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-header`);await k(r).toBeInTheDocument()}},F={name:`Иконки и подписи`,render:()=>({components:{D1Header:b},setup(){let e=c(!1);return{turned:e,toggleTurn:()=>{e.value=!e.value}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:r})=>{let c=A(e),m=e.querySelectorAll(`.d1-header`);await k(m.length).toBe(2);let _=m[0]?.querySelector(`.d1-header__caption`),a=m[1]?.querySelector(`.d1-header__caption`);await k(_).toHaveAttribute(`aria-live`,`polite`),await k(a).toHaveAttribute(`aria-hidden`,`true`),await r(`Toggle icon turn state`,async()=>{await j.click(c.getByRole(`button`,{name:`Toggle Icon Turn`})),await M(()=>{let e=m[0]?.querySelector(`.d1-header__icon`);k(e?.className).toContain(`--turn`)})})}},I={name:`Слоты`,render:()=>({components:{D1Header:b},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{await M(()=>{let r=e.querySelector(`[data-testid="header-coupled-icon"]`),c=r?.querySelector(`#custom-header-label-id`);k(c?.tagName).toBe(`H3`),k(c).toHaveTextContent(`Coupled Icon Props`);let m=r?.querySelector(`.d1-header__icon`);k(m).toBeInTheDocument(),k(m?.className).toContain(`--turn`),k(m?.className).toContain(`--hide`),k(m?.className).toContain(`--dir`),k(m?.className).toContain(`--asPalette`),k(m).toHaveAttribute(`data-custom-icon`,`verified`);let _=e.querySelector(`[data-testid="header-numeric-zero"]`);k(_?.querySelector(`.d1-header__label`)).toHaveTextContent(`0`),k(_?.querySelector(`.d1-header__caption`)).toHaveTextContent(`0`)})}},R={name:`Тест: Реактивный контекст area и слияние внешних атрибутов`,render:()=>({components:{D1Header:b},setup(){let e=c(`header`);return{areaName:e,switchArea:r=>{e.value=r},AreaProbe:a({setup(){return()=>_(`span`,{"data-testid":`header-area-probe`},h()??`none`)}})}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:r})=>{let c=A(e),m=e.querySelector(`[data-testid="header-area-host"]`);await k(m).toHaveClass(`d1-header`),await k(m).toHaveClass(`custom-header-class`),await k(e.querySelector(`[data-testid="header-area-probe"]`)).toHaveTextContent(`header`),await r(`Update area prop reactively`,async()=>{await j.click(c.getByRole(`button`,{name:`Set Compact Area`})),await k(e.querySelector(`[data-testid="header-area-probe"]`)).toHaveTextContent(`compact`)})}},z=[`Header`,`HeaderIcons`,`HeaderSlots`,`HeaderTestPropsAndStates`,`HeaderTestAreaAndAttributes`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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