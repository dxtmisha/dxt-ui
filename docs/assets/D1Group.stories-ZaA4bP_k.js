import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,bn as r,mn as i,vn as a,vr as o,yr as s}from"./iframe-DVSrIVEG.js";import{t as c}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as l,f as u,n as d,o as f,s as p,t as m}from"./wiki-DjMatuzr.js";import{n as h,t as g}from"./getAreaValue-aJBNcsXQ-zyStAU5t.js";import{i as _,n as v,r as y,t as b}from"./D1Group-CgNyKLOG.js";var x,S,C,w;function T(){return(T=e((()=>{m(),_(),x=[{name:`area`,type:`string`},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`headerAttrs`,type:`ConstrBind<HeaderProps>`},{name:`headline`,type:`NumberOrString`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`},{name:`tagHeader`,type:`string`}],S=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`headline`,description:`Slot for headline / Слот для заголовка`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for trailing content / Слот для правого контента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],C=[],w={component:`Group`,props:x,slots:S,events:C,defaults:y,wikiDesign:d}})))()}var E;function D(){return(D=e((()=>{u(),f(),T(),E=new l(w.component,w.props,w.defaults,w.wikiDesign,p,c)})))()}var O=t({Group:()=>P,GroupBasic:()=>F,GroupSlots:()=>I,GroupTestAreaContext:()=>R,GroupTestSemanticsAndHeaderProps:()=>L,__namedExportsOrder:()=>z,default:()=>N}),k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{o(),v(),D(),i(),g(),s(),{expect:k,within:A,userEvent:j,waitFor:M}=__STORYBOOK_MODULE_TEST__,N={title:`Ui/Group`,component:b,parameters:{design:`d1`,docs:{description:{component:E.getDescription()}}},argTypes:E.getWiki(),args:E.getValues()},P={render:e=>({components:{D1Group:b},setup:()=>({args:e}),template:`
      <D1Group v-bind="args">
        <p>
          The Group component serves as a container for grouping thematic content within a page or another component.
          It defaults to using the <code>&lt;div&gt;</code> HTML tag and <code>&lt;h4&gt;</code> for headlines.
        </p>
        <p>
          It inherits all the features of the Block component, providing a consistent way to handle headers, descriptions, and icons.
        </p>
      </D1Group>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-group`);await k(t).toBeInTheDocument(),await k(t?.tagName).toBe(`DIV`)}},F={name:`Базовая структура`,render:()=>({components:{D1Group:b},template:`
        
        <D1Group
          headline="Notifications"
          label="Settings"
          caption="Updated"
          icon="notifications"
          description="Configure how you receive notifications and manage your alert settings for a better user experience."
        >
          <p>
            Control how and when you receive updates from the system. You can choose to be notified about
            important account activities, new features, and marketing updates.
          </p>
          <p>
            Tailor your preferences to stay informed without being overwhelmed by unnecessary messages.
            Changes are saved automatically and applied within a few minutes.
          </p>
        </D1Group>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-group`);await k(t).toBeInTheDocument(),await k(t?.tagName).toBe(`DIV`),await k(t?.querySelector(`.d1-group__headline`)).toHaveTextContent(`Notifications`),await k(t?.querySelector(`.d1-group__description`)).toHaveTextContent(`Configure how you receive notifications`);let n=t?.querySelector(`h4`);await k(n).toHaveTextContent(`Settings`),await k(t).toHaveAttribute(`aria-labelledby`,n?.id??``),await k(t).toHaveAttribute(`aria-describedby`)}},I={name:`Использование слотов`,render:()=>({components:{D1Group:b},template:`
        
        <D1Group>
          <template #default>Default slot</template>
          <template #headline>Headline slot</template>
          <template #label>Label slot</template>
          <template #description>Description slot</template>
          <template #caption>Caption slot</template>
          <template #trailing>
            <span data-testid="group-trailing-slot">Trailing slot</span>
          </template>
        </D1Group>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-group`);await k(t).toBeInTheDocument(),await k(t?.querySelector(`.d1-group__headline`)).toHaveTextContent(`Headline slot`),await k(t?.querySelector(`.d1-group__description`)).toHaveTextContent(`Description slot`),await k(t?.querySelector(`[data-testid="group-trailing-slot"]`)).toHaveTextContent(`Trailing slot`),await k(t).toHaveTextContent(`Label slot`),await k(t).toHaveTextContent(`Caption slot`),await k(t).toHaveTextContent(`Default slot`)}},L={name:`Тест: Семантические теги, свойства шапки/иконки, явные ARIA ID и числовой ноль`,render:()=>({components:{D1Group:b},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + h2 + explicit ARIA IDs + headerAttrs</div>
            <D1Group
              data-testid="group-semantic"
              tag="section"
              tag-header="h2"
              headline="SECTION"
              label="Explicit IDs"
              label-id="wiki-group-label-id"
              caption="(decorative)"
              caption-decorative
              description="Explicit description ID"
              description-id="wiki-group-description-id"
              :icon="{ icon: 'folder', iconActive: 'star' }"
              selected
              icon-turn
              icon-hide
              icon-dir
              icon-palette
              :icon-attrs="{ 'data-group-icon': 'ok' }"
              :header-attrs="{ class: 'wiki-custom-group-header' }"
            >
              <span>Body text</span>
            </D1Group>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">body-only + numeric 0</div>
            <D1Group data-testid="group-minimal" class="wiki-custom-group">
              <span>Only default content</span>
            </D1Group>
            <D1Group
              data-testid="group-zero"
              :headline="0"
              :label="0"
              :caption="0"
              :description="0"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await M(()=>{let t=e.querySelector(`[data-testid="group-semantic"]`);k(t?.tagName).toBe(`SECTION`),k(t).toHaveAttribute(`aria-labelledby`,`wiki-group-label-id`),k(t).toHaveAttribute(`aria-describedby`,`wiki-group-description-id`),k(t?.querySelector(`#wiki-group-label-id`)?.tagName).toBe(`H2`),k(t?.querySelector(`#wiki-group-description-id`)).toHaveTextContent(`Explicit description ID`),k(t?.querySelector(`.d1-group__header`)).toHaveClass(`wiki-custom-group-header`),k(t?.querySelector(`[data-group-icon="ok"]`)).toBeInTheDocument();let n=e.querySelector(`[data-testid="group-minimal"]`);k(n?.tagName).toBe(`DIV`),k(n).toHaveClass(`wiki-custom-group`),k(n?.querySelector(`.d1-group__body`)).toBeNull(),k(n).not.toHaveAttribute(`aria-labelledby`),k(n).not.toHaveAttribute(`aria-describedby`);let r=e.querySelector(`[data-testid="group-zero"]`);k(r?.querySelector(`.d1-group__headline`)).toHaveTextContent(`0`),k(r?.querySelector(`h4`)).toHaveTextContent(`0`),k(r?.querySelector(`.d1-group__description`)).toHaveTextContent(`0`)})}},R={name:`Тест: Каскадный контекст area между телом Group и встроенным Header`,render:()=>({components:{D1Group:b},setup(){let e=n(`group`);return{areaMode:e,setCompact:()=>{e.value=`compact`},AreaProbe:a({props:{probeId:{type:String,required:!0}},setup(e){return()=>r(`span`,{"data-testid":e.probeId},h()??`none`)}})}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="setCompact">Switch Area</button>
          </div>
          <D1Group label="Cascading Area" :area="areaMode">
            <template #trailing>
              <component :is="AreaProbe" probe-id="probe-trailing"/>
            </template>
            <component :is="AreaProbe" probe-id="probe-body"/>
          </D1Group>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=A(e);await k(e.querySelector(`[data-testid="probe-trailing"]`)).toHaveTextContent(`header`),await k(e.querySelector(`[data-testid="probe-body"]`)).toHaveTextContent(`group`),await t(`Switch group area to compact`,async()=>{await j.click(n.getByRole(`button`,{name:`Switch Area`})),await k(e.querySelector(`[data-testid="probe-trailing"]`)).toHaveTextContent(`header`),await k(e.querySelector(`[data-testid="probe-body"]`)).toHaveTextContent(`compact`)})}},z=[`Group`,`GroupBasic`,`GroupSlots`,`GroupTestSemanticsAndHeaderProps`,`GroupTestAreaContext`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Group },
    setup: () => ({ args }),
    template: \`
      <D1Group v-bind="args">
        <p>
          The Group component serves as a container for grouping thematic content within a page or another component.
          It defaults to using the <code>&lt;div&gt;</code> HTML tag and <code>&lt;h4&gt;</code> for headlines.
        </p>
        <p>
          It inherits all the features of the Block component, providing a consistent way to handle headers, descriptions, and icons.
        </p>
      </D1Group>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-group')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('DIV')
  }
  // :story-main [!] System label / Системная метка
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Базовая структура',
  render: () => ({
    components: { D1Group },
    template: \`
        
        <D1Group
          headline="Notifications"
          label="Settings"
          caption="Updated"
          icon="notifications"
          description="Configure how you receive notifications and manage your alert settings for a better user experience."
        >
          <p>
            Control how and when you receive updates from the system. You can choose to be notified about
            important account activities, new features, and marketing updates.
          </p>
          <p>
            Tailor your preferences to stay informed without being overwhelmed by unnecessary messages.
            Changes are saved automatically and applied within a few minutes.
          </p>
        </D1Group>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-group')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('DIV')
    await expect(component?.querySelector('.d1-group__headline')).toHaveTextContent('Notifications')
    await expect(component?.querySelector('.d1-group__description')).toHaveTextContent('Configure how you receive notifications')
    const headingElement = component?.querySelector('h4')
    await expect(headingElement).toHaveTextContent('Settings')
    await expect(component).toHaveAttribute('aria-labelledby', headingElement?.id ?? '')
    await expect(component).toHaveAttribute('aria-describedby')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1Group },
    template: \`
        
        <D1Group>
          <template #default>Default slot</template>
          <template #headline>Headline slot</template>
          <template #label>Label slot</template>
          <template #description>Description slot</template>
          <template #caption>Caption slot</template>
          <template #trailing>
            <span data-testid="group-trailing-slot">Trailing slot</span>
          </template>
        </D1Group>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-group')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('.d1-group__headline')).toHaveTextContent('Headline slot')
    await expect(component?.querySelector('.d1-group__description')).toHaveTextContent('Description slot')
    await expect(component?.querySelector('[data-testid="group-trailing-slot"]')).toHaveTextContent('Trailing slot')
    await expect(component).toHaveTextContent('Label slot')
    await expect(component).toHaveTextContent('Caption slot')
    await expect(component).toHaveTextContent('Default slot')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Семантические теги, свойства шапки/иконки, явные ARIA ID и числовой ноль',
  render: () => ({
    components: { D1Group },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + h2 + explicit ARIA IDs + headerAttrs</div>
            <D1Group
              data-testid="group-semantic"
              tag="section"
              tag-header="h2"
              headline="SECTION"
              label="Explicit IDs"
              label-id="wiki-group-label-id"
              caption="(decorative)"
              caption-decorative
              description="Explicit description ID"
              description-id="wiki-group-description-id"
              :icon="{ icon: 'folder', iconActive: 'star' }"
              selected
              icon-turn
              icon-hide
              icon-dir
              icon-palette
              :icon-attrs="{ 'data-group-icon': 'ok' }"
              :header-attrs="{ class: 'wiki-custom-group-header' }"
            >
              <span>Body text</span>
            </D1Group>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">body-only + numeric 0</div>
            <D1Group data-testid="group-minimal" class="wiki-custom-group">
              <span>Only default content</span>
            </D1Group>
            <D1Group
              data-testid="group-zero"
              :headline="0"
              :label="0"
              :caption="0"
              :description="0"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const semantic = canvasElement.querySelector('[data-testid="group-semantic"]')
      expect(semantic?.tagName).toBe('SECTION')
      expect(semantic).toHaveAttribute('aria-labelledby', 'wiki-group-label-id')
      expect(semantic).toHaveAttribute('aria-describedby', 'wiki-group-description-id')
      expect(semantic?.querySelector('#wiki-group-label-id')?.tagName).toBe('H2')
      expect(semantic?.querySelector('#wiki-group-description-id')).toHaveTextContent('Explicit description ID')
      expect(semantic?.querySelector('.d1-group__header')).toHaveClass('wiki-custom-group-header')
      expect(semantic?.querySelector('[data-group-icon="ok"]')).toBeInTheDocument()

      const minimal = canvasElement.querySelector('[data-testid="group-minimal"]')
      expect(minimal?.tagName).toBe('DIV')
      expect(minimal).toHaveClass('wiki-custom-group')
      expect(minimal?.querySelector('.d1-group__body')).toBeNull()
      expect(minimal).not.toHaveAttribute('aria-labelledby')
      expect(minimal).not.toHaveAttribute('aria-describedby')

      const zeroGroup = canvasElement.querySelector('[data-testid="group-zero"]')
      expect(zeroGroup?.querySelector('.d1-group__headline')).toHaveTextContent('0')
      expect(zeroGroup?.querySelector('h4')).toHaveTextContent('0')
      expect(zeroGroup?.querySelector('.d1-group__description')).toHaveTextContent('0')
    })
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Каскадный контекст area между телом Group и встроенным Header',
  render: () => ({
    components: { D1Group },
    setup() {
      const areaMode = ref('group')
      const setCompact = (): void => {
        areaMode.value = 'compact'
      }
      const AreaProbe = defineComponent({
        props: {
          probeId: {
            type: String,
            required: true
          }
        },
        setup(probeProps: { probeId: string }) {
          return () => h('span', { 'data-testid': probeProps.probeId }, getAreaValue() ?? 'none')
        }
      })
      return { areaMode, setCompact, AreaProbe }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="setCompact">Switch Area</button>
          </div>
          <D1Group label="Cascading Area" :area="areaMode">
            <template #trailing>
              <component :is="AreaProbe" probe-id="probe-trailing"/>
            </template>
            <component :is="AreaProbe" probe-id="probe-body"/>
          </D1Group>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvasElement.querySelector('[data-testid="probe-trailing"]')).toHaveTextContent('header')
    await expect(canvasElement.querySelector('[data-testid="probe-body"]')).toHaveTextContent('group')

    await step('Switch group area to compact', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Switch Area' }))
      await expect(canvasElement.querySelector('[data-testid="probe-trailing"]')).toHaveTextContent('header')
      await expect(canvasElement.querySelector('[data-testid="probe-body"]')).toHaveTextContent('compact')
    })
  }
}`,...R.parameters?.docs?.source}}}})))()}export{B as a,I as i,P as n,E as o,F as r,D as s,O as t};