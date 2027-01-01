import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as c,Vn as m,or as _,rr as a,vi as u,yi as p}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{n as h,t as g}from"./getAreaValue-aJBNcsXQ-CGjVktuB.js";import{i,n as v,r as y,t as b}from"./D1Block-BPvf0wMj.js";var x,S,C,w;function T(){return(T=e((()=>{t(),i(),x=[{name:`area`,type:`string`},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`headerAttrs`,type:`ConstrBind<HeaderProps>`},{name:`headline`,type:`NumberOrString`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`},{name:`tagHeader`,type:`string`}],S=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`headline`,description:`Slot for headline / Слот для заголовка`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for trailing content / Слот для правого контента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],C=[],w={component:`Block`,props:x,slots:S,events:C,defaults:y,wikiDesign:l}})))()}var E;function D(){return(D=e((()=>{f(),o(),T(),E=new d(w.component,w.props,w.defaults,w.wikiDesign,s,n)})))()}var O=r({Block:()=>N,BlockSlots:()=>P,BlockTestAreaContext:()=>I,BlockTestSemanticsAndHeaderProps:()=>F,__namedExportsOrder:()=>L,default:()=>M}),k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{u(),v(),D(),m(),g(),p(),{expect:k,within:A,userEvent:j}=__STORYBOOK_MODULE_TEST__,M={title:`Ui/Block`,component:b,parameters:{design:`d1`,docs:{description:{component:E.getDescription()}}},argTypes:E.getWiki(),args:E.getValues()},N={render:e=>({components:{D1Block:b},setup:()=>({args:e}),template:`
      <D1Block v-bind="args">
        <p>
          The Block component serves as a fundamental building unit for constructing structured user interfaces.
        </p>
      </D1Block>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-block`);await k(r).toBeInTheDocument()}},P={name:`Использование слотов`,render:()=>({components:{D1Block:b},template:`
        
        <D1Block>
          <template #default>Default slot</template>
          <template #headline>Headline slot</template>
          <template #label>Label slot</template>
          <template #description>Description slot</template>
          <template #caption>Caption slot</template>
          <template #trailing>
            <span data-testid="block-trailing-slot">Trailing slot</span>
          </template>
        </D1Block>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-block`);await k(r?.querySelector(`.d1-block__headline`)).toHaveTextContent(`Headline slot`),await k(r?.querySelector(`.d1-block__description`)).toHaveTextContent(`Description slot`),await k(r?.querySelector(`[data-testid="block-trailing-slot"]`)).toHaveTextContent(`Trailing slot`),await k(r).toHaveTextContent(`Label slot`),await k(r).toHaveTextContent(`Caption slot`),await k(r).toHaveTextContent(`Default slot`)}},F={name:`Тест: Семантические теги, свойства шапки/иконки, явные ARIA ID и числовой ноль`,render:()=>({components:{D1Block:b},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + h2 + explicit ARIA IDs + headerAttrs</div>
            <D1Block
              data-testid="block-semantic"
              tag="section"
              tag-header="h2"
              headline="SECTION"
              label="Explicit IDs"
              label-id="wiki-block-lbl-id"
              caption="(decorative)"
              caption-decorative
              description="Explicit description ID"
              description-id="wiki-block-desc-id"
              :icon="{ icon: 'folder', iconActive: 'star' }"
              selected
              icon-turn
              icon-hide
              icon-dir
              icon-palette
              :icon-attrs="{ 'data-blk-icon': 'ok' }"
              :header-attrs="{ class: 'wiki-custom-block-header' }"
            >
              <span>Body text</span>
            </D1Block>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">body-only + numeric 0</div>
            <D1Block data-testid="block-minimal" class="wiki-custom-block">
              <span>Only default content</span>
            </D1Block>
            <D1Block
              data-testid="block-zero"
              :headline="0"
              :label="0"
              :caption="0"
              :description="0"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`[data-testid="block-semantic"]`);await k(r?.tagName).toBe(`SECTION`),await k(r).toHaveAttribute(`aria-labelledby`,`wiki-block-lbl-id`),await k(r).toHaveAttribute(`aria-describedby`,`wiki-block-desc-id`),await k(r?.querySelector(`#wiki-block-lbl-id`)?.tagName).toBe(`H2`),await k(r?.querySelector(`#wiki-block-desc-id`)).toHaveTextContent(`Explicit description ID`),await k(r?.querySelector(`.d1-block__header`)).toHaveClass(`wiki-custom-block-header`),await k(r?.querySelector(`[data-blk-icon="ok"]`)).toBeInTheDocument();let c=e.querySelector(`[data-testid="block-minimal"]`);await k(c).toHaveClass(`wiki-custom-block`),await k(c?.querySelector(`.d1-block__body`)).toBeNull(),await k(c).not.toHaveAttribute(`aria-labelledby`);let m=e.querySelector(`[data-testid="block-zero"]`);await k(m?.querySelector(`.d1-block__headline`)).toHaveTextContent(`0`),await k(m?.querySelector(`.d1-block__description`)).toHaveTextContent(`0`)}},I={name:`Тест: Каскадный контекст area между телом Block и встроенным Header`,render:()=>({components:{D1Block:b},setup(){let e=c(`block`);return{areaMode:e,setCompact:()=>{e.value=`compact`},AreaProbe:a({props:{probeId:{type:String,required:!0}},setup(e){return()=>_(`span`,{"data-testid":e.probeId},h()??`none`)}})}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="setCompact">Switch Area</button>
          </div>
          <D1Block label="Cascading Area" :area="areaMode">
            <template #trailing>
              <component :is="AreaProbe" probe-id="probe-trailing"/>
            </template>
            <component :is="AreaProbe" probe-id="probe-body"/>
          </D1Block>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let c=A(e);await k(e.querySelector(`[data-testid="probe-trailing"]`)).toHaveTextContent(`header`),await k(e.querySelector(`[data-testid="probe-body"]`)).toHaveTextContent(`block`),await r(`Switch block area to compact`,async()=>{await j.click(c.getByRole(`button`,{name:`Switch Area`})),await k(e.querySelector(`[data-testid="probe-trailing"]`)).toHaveTextContent(`header`),await k(e.querySelector(`[data-testid="probe-body"]`)).toHaveTextContent(`compact`)})}},L=[`Block`,`BlockSlots`,`BlockTestSemanticsAndHeaderProps`,`BlockTestAreaContext`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Block },
    setup: () => ({ args }),
    template: \`
      <D1Block v-bind="args">
        <p>
          The Block component serves as a fundamental building unit for constructing structured user interfaces.
        </p>
      </D1Block>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-block')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1Block },
    template: \`
        
        <D1Block>
          <template #default>Default slot</template>
          <template #headline>Headline slot</template>
          <template #label>Label slot</template>
          <template #description>Description slot</template>
          <template #caption>Caption slot</template>
          <template #trailing>
            <span data-testid="block-trailing-slot">Trailing slot</span>
          </template>
        </D1Block>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-block')
    await expect(component?.querySelector('.d1-block__headline')).toHaveTextContent('Headline slot')
    await expect(component?.querySelector('.d1-block__description')).toHaveTextContent('Description slot')
    await expect(component?.querySelector('[data-testid="block-trailing-slot"]')).toHaveTextContent('Trailing slot')
    await expect(component).toHaveTextContent('Label slot')
    await expect(component).toHaveTextContent('Caption slot')
    await expect(component).toHaveTextContent('Default slot')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Семантические теги, свойства шапки/иконки, явные ARIA ID и числовой ноль',
  render: () => ({
    components: { D1Block },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + h2 + explicit ARIA IDs + headerAttrs</div>
            <D1Block
              data-testid="block-semantic"
              tag="section"
              tag-header="h2"
              headline="SECTION"
              label="Explicit IDs"
              label-id="wiki-block-lbl-id"
              caption="(decorative)"
              caption-decorative
              description="Explicit description ID"
              description-id="wiki-block-desc-id"
              :icon="{ icon: 'folder', iconActive: 'star' }"
              selected
              icon-turn
              icon-hide
              icon-dir
              icon-palette
              :icon-attrs="{ 'data-blk-icon': 'ok' }"
              :header-attrs="{ class: 'wiki-custom-block-header' }"
            >
              <span>Body text</span>
            </D1Block>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">body-only + numeric 0</div>
            <D1Block data-testid="block-minimal" class="wiki-custom-block">
              <span>Only default content</span>
            </D1Block>
            <D1Block
              data-testid="block-zero"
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
    const semantic = canvasElement.querySelector('[data-testid="block-semantic"]')
    await expect(semantic?.tagName).toBe('SECTION')
    await expect(semantic).toHaveAttribute('aria-labelledby', 'wiki-block-lbl-id')
    await expect(semantic).toHaveAttribute('aria-describedby', 'wiki-block-desc-id')
    await expect(semantic?.querySelector('#wiki-block-lbl-id')?.tagName).toBe('H2')
    await expect(semantic?.querySelector('#wiki-block-desc-id')).toHaveTextContent('Explicit description ID')
    await expect(semantic?.querySelector('.d1-block__header')).toHaveClass('wiki-custom-block-header')
    await expect(semantic?.querySelector('[data-blk-icon="ok"]')).toBeInTheDocument()

    const minimal = canvasElement.querySelector('[data-testid="block-minimal"]')
    await expect(minimal).toHaveClass('wiki-custom-block')
    await expect(minimal?.querySelector('.d1-block__body')).toBeNull()
    await expect(minimal).not.toHaveAttribute('aria-labelledby')

    const zeroBlock = canvasElement.querySelector('[data-testid="block-zero"]')
    await expect(zeroBlock?.querySelector('.d1-block__headline')).toHaveTextContent('0')
    await expect(zeroBlock?.querySelector('.d1-block__description')).toHaveTextContent('0')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Каскадный контекст area между телом Block и встроенным Header',
  render: () => ({
    components: { D1Block },
    setup() {
      const areaMode = ref('block')
      const setCompact = () => {
        areaMode.value = 'compact'
      }
      const AreaProbe = defineComponent({
        props: {
          probeId: {
            type: String,
            required: true
          }
        },
        setup(props) {
          return () => h('span', { 'data-testid': props.probeId }, getAreaValue() ?? 'none')
        }
      })
      return { areaMode, setCompact, AreaProbe }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="setCompact">Switch Area</button>
          </div>
          <D1Block label="Cascading Area" :area="areaMode">
            <template #trailing>
              <component :is="AreaProbe" probe-id="probe-trailing"/>
            </template>
            <component :is="AreaProbe" probe-id="probe-body"/>
          </D1Block>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvasElement.querySelector('[data-testid="probe-trailing"]')).toHaveTextContent('header')
    await expect(canvasElement.querySelector('[data-testid="probe-body"]')).toHaveTextContent('block')

    await step('Switch block area to compact', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Switch Area' }))
      await expect(canvasElement.querySelector('[data-testid="probe-trailing"]')).toHaveTextContent('header')
      await expect(canvasElement.querySelector('[data-testid="probe-body"]')).toHaveTextContent('compact')
    })
  }
}`,...I.parameters?.docs?.source}}}})))()}export{E as a,R as i,P as n,D as o,O as r,N as t};