import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as c,or as _,rr as a,vi as u,yi as p}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n,o,s,t as m}from"./wiki-DYkaeY2K.js";import{n as h,t as g}from"./getAreaValue-aJBNcsXQ-CN0-q7LH.js";import{i,n as v,r as y,t as b}from"./D1Group-DNNArKef.js";var x,S,C,w;function T(){return(T=e((()=>{m(),i(),x=[{name:`area`,type:`string`},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`headerAttrs`,type:`ConstrBind<HeaderProps>`},{name:`headline`,type:`NumberOrString`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`},{name:`tagHeader`,type:`string`}],S=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`headline`,description:`Slot for headline / Слот для заголовка`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for trailing content / Слот для правого контента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],C=[],w={component:`Group`,props:x,slots:S,events:C,defaults:y,wikiDesign:n}})))()}var E;function D(){return(D=e((()=>{f(),o(),T(),E=new d(w.component,w.props,w.defaults,w.wikiDesign,s,t)})))()}var O=r({Group:()=>P,GroupSlots:()=>F,GroupTestAreaContext:()=>L,GroupTestSemanticsAndHeaderProps:()=>I,__namedExportsOrder:()=>R,default:()=>N}),k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{u(),v(),D(),c(),g(),p(),{expect:k,within:A,userEvent:j,waitFor:M}=__STORYBOOK_MODULE_TEST__,N={title:`Ui/Group`,component:b,parameters:{design:`d1`,docs:{description:{component:E.getDescription()}}},argTypes:E.getWiki(),args:E.getValues()},P={render:e=>({components:{D1Group:b},setup:()=>({args:e}),template:`
      <D1Group v-bind="args">
        <p>
          The Group component serves as a container for grouping thematic content within a page or another component.
          It defaults to using the <code>&lt;div&gt;</code> HTML tag and <code>&lt;h4&gt;</code> for headlines.
        </p>
        <p>
          It inherits all the features of the Block component, providing a consistent way to handle headers, descriptions, and icons.
        </p>
      </D1Group>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-group`);await k(r).toBeInTheDocument(),await k(r?.tagName).toBe(`DIV`)}},F={name:`Использование слотов`,render:()=>({components:{D1Group:b},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-group`);await k(r).toBeInTheDocument(),await k(r?.querySelector(`.d1-group__headline`)).toHaveTextContent(`Headline slot`),await k(r?.querySelector(`.d1-group__description`)).toHaveTextContent(`Description slot`),await k(r?.querySelector(`[data-testid="group-trailing-slot"]`)).toHaveTextContent(`Trailing slot`),await k(r).toHaveTextContent(`Label slot`),await k(r).toHaveTextContent(`Caption slot`),await k(r).toHaveTextContent(`Default slot`)}},I={name:`Тест: Семантические теги, свойства шапки/иконки, явные ARIA ID и числовой ноль`,render:()=>({components:{D1Group:b},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{await M(()=>{let r=e.querySelector(`[data-testid="group-semantic"]`);k(r?.tagName).toBe(`SECTION`),k(r).toHaveAttribute(`aria-labelledby`,`wiki-group-label-id`),k(r).toHaveAttribute(`aria-describedby`,`wiki-group-description-id`),k(r?.querySelector(`#wiki-group-label-id`)?.tagName).toBe(`H2`),k(r?.querySelector(`#wiki-group-description-id`)).toHaveTextContent(`Explicit description ID`),k(r?.querySelector(`.d1-group__header`)).toHaveClass(`wiki-custom-group-header`),k(r?.querySelector(`[data-group-icon="ok"]`)).toBeInTheDocument();let l=e.querySelector(`[data-testid="group-minimal"]`);k(l?.tagName).toBe(`DIV`),k(l).toHaveClass(`wiki-custom-group`),k(l?.querySelector(`.d1-group__body`)).toBeNull(),k(l).not.toHaveAttribute(`aria-labelledby`),k(l).not.toHaveAttribute(`aria-describedby`);let c=e.querySelector(`[data-testid="group-zero"]`);k(c?.querySelector(`.d1-group__headline`)).toHaveTextContent(`0`),k(c?.querySelector(`h4`)).toHaveTextContent(`0`),k(c?.querySelector(`.d1-group__description`)).toHaveTextContent(`0`)})}},L={name:`Тест: Каскадный контекст area между телом Group и встроенным Header`,render:()=>({components:{D1Group:b},setup(){let e=l(`group`);return{areaMode:e,setCompact:()=>{e.value=`compact`},AreaProbe:a({props:{probeId:{type:String,required:!0}},setup(e){return()=>_(`span`,{"data-testid":e.probeId},h()??`none`)}})}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:r})=>{let l=A(e);await k(e.querySelector(`[data-testid="probe-trailing"]`)).toHaveTextContent(`header`),await k(e.querySelector(`[data-testid="probe-body"]`)).toHaveTextContent(`group`),await r(`Switch group area to compact`,async()=>{await j.click(l.getByRole(`button`,{name:`Switch Area`})),await k(e.querySelector(`[data-testid="probe-trailing"]`)).toHaveTextContent(`header`),await k(e.querySelector(`[data-testid="probe-body"]`)).toHaveTextContent(`compact`)})}},R=[`Group`,`GroupSlots`,`GroupTestSemanticsAndHeaderProps`,`GroupTestAreaContext`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}}})))()}export{E as a,z as i,P as n,D as o,F as r,O as t};