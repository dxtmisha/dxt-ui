import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as c,or as _,rr as a,vi as u,yi as p}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n,o,s,t as m}from"./wiki-DYkaeY2K.js";import{n as h,t as g}from"./getAreaValue-aJBNcsXQ-CN0-q7LH.js";import{i,n as v,r as y,t as b}from"./D1Page-YI7eNgSf.js";var x,S,C,w;function T(){return(T=e((()=>{m(),i(),x=[{name:`area`,type:`string`},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`headerAttrs`,type:`ConstrBind<HeaderProps>`},{name:`headline`,type:`NumberOrString`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`},{name:`tagHeader`,type:`string`}],S=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`headline`,description:`Slot for headline / Слот для заголовка`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for trailing content / Слот для правого контента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],C=[],w={component:`Page`,props:x,slots:S,events:C,defaults:y,wikiDesign:n}})))()}var E;function D(){return(D=e((()=>{f(),o(),T(),E=new d(w.component,w.props,w.defaults,w.wikiDesign,s,t)})))()}var O=r({Page:()=>P,PageSlots:()=>F,PageTestAreaContext:()=>L,PageTestSemanticsAndHeaderProps:()=>I,__namedExportsOrder:()=>R,default:()=>N}),k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{u(),v(),D(),c(),g(),p(),{expect:k,within:A,userEvent:j,waitFor:M}=__STORYBOOK_MODULE_TEST__,N={title:`Ui/Page`,component:b,parameters:{design:`d1`,docs:{description:{component:E.getDescription()}}},argTypes:E.getWiki(),args:E.getValues()},P={render:e=>({components:{D1Page:b},setup:()=>({args:e}),template:`
      <D1Page v-bind="args">
        <p>
          The Page component is designed to wrap the unique content of a document.
          It defaults to using the <code>&lt;main&gt;</code> HTML tag, ensuring that the primary content is correctly identified by assistive technologies and search engines.
        </p>
        <p>
          It provides a comprehensive set of features for page-level content presentation, including headlines, labels, descriptions, and icons.
          The default tag for the header label is set to <code>&lt;h1&gt;</code>, establishing the top-level heading for the page.
        </p>
        <p>
          Use Page to encapsulate the core content of your view, separating it from repeated elements like navigation bars or footers.
        </p>
      </D1Page>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-page`);await k(r).toBeInTheDocument(),await k(r?.tagName).toBe(`MAIN`)}},F={name:`Использование слотов`,render:()=>({components:{D1Page:b},template:`
        
        <D1Page>
          <template #default>Default slot</template>
          <template #headline>Headline slot</template>
          <template #label>Label slot</template>
          <template #description>Description slot</template>
          <template #caption>Caption slot</template>
          <template #trailing>
            <span data-testid="page-trailing-slot">Trailing slot</span>
          </template>
        </D1Page>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-page`);await k(r).toBeInTheDocument(),await k(r?.querySelector(`.d1-page__headline`)).toHaveTextContent(`Headline slot`),await k(r?.querySelector(`.d1-page__description`)).toHaveTextContent(`Description slot`),await k(r?.querySelector(`[data-testid="page-trailing-slot"]`)).toHaveTextContent(`Trailing slot`),await k(r).toHaveTextContent(`Label slot`),await k(r).toHaveTextContent(`Caption slot`),await k(r).toHaveTextContent(`Default slot`)}},I={name:`Тест: Семантические теги, свойства шапки/иконки, явные ARIA ID и числовой ноль`,render:()=>({components:{D1Page:b},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + h2 + explicit ARIA IDs + headerAttrs</div>
            <D1Page
              data-testid="page-semantic"
              tag="section"
              tag-header="h2"
              headline="SECTION"
              label="Explicit IDs"
              label-id="wiki-page-label-id"
              caption="(decorative)"
              caption-decorative
              description="Explicit description ID"
              description-id="wiki-page-description-id"
              :icon="{ icon: 'folder', iconActive: 'star' }"
              selected
              icon-turn
              icon-hide
              icon-dir
              icon-palette
              :icon-attrs="{ 'data-page-icon': 'ok' }"
              :header-attrs="{ class: 'wiki-custom-page-header' }"
            >
              <span>Body text</span>
            </D1Page>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">body-only + numeric 0</div>
            <D1Page data-testid="page-minimal" class="wiki-custom-page">
              <span>Only default content</span>
            </D1Page>
            <D1Page
              data-testid="page-zero"
              :headline="0"
              :label="0"
              :caption="0"
              :description="0"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await M(()=>{let r=e.querySelector(`[data-testid="page-semantic"]`);k(r?.tagName).toBe(`SECTION`),k(r).toHaveAttribute(`aria-labelledby`,`wiki-page-label-id`),k(r).toHaveAttribute(`aria-describedby`,`wiki-page-description-id`),k(r?.querySelector(`#wiki-page-label-id`)?.tagName).toBe(`H2`),k(r?.querySelector(`#wiki-page-description-id`)).toHaveTextContent(`Explicit description ID`),k(r?.querySelector(`[data-event-type="caption"]`)).toHaveAttribute(`aria-hidden`,`true`),k(r?.querySelector(`.d1-page__header`)).toHaveClass(`wiki-custom-page-header`),k(r?.querySelector(`[data-page-icon="ok"]`)).toBeInTheDocument();let l=e.querySelector(`[data-testid="page-minimal"]`);k(l?.tagName).toBe(`MAIN`),k(l).toHaveClass(`wiki-custom-page`),k(l?.querySelector(`.d1-page__body`)).toBeNull(),k(l).not.toHaveAttribute(`aria-labelledby`),k(l).not.toHaveAttribute(`aria-describedby`);let c=e.querySelector(`[data-testid="page-zero"]`);k(c?.querySelector(`.d1-page__headline`)).toHaveTextContent(`0`),k(c?.querySelector(`h1`)).toHaveTextContent(`0`),k(c?.querySelector(`[data-event-type="caption"]`)).toHaveTextContent(`0`),k(c?.querySelector(`[data-event-type="caption"]`)).toHaveAttribute(`aria-live`,`polite`),k(c?.querySelector(`.d1-page__description`)).toHaveTextContent(`0`)})}},L={name:`Тест: Каскадный контекст area между телом Page и встроенным Header`,render:()=>({components:{D1Page:b},setup(){let e=l(`page`);return{areaMode:e,setCompact:()=>{e.value=`compact`},AreaProbe:a({props:{probeId:{type:String,required:!0}},setup(e){return()=>_(`span`,{"data-testid":e.probeId},h()??`none`)}})}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="setCompact">Switch Area</button>
          </div>
          <D1Page label="Cascading Area" :area="areaMode">
            <template #trailing>
              <component :is="AreaProbe" probe-id="probe-trailing"/>
            </template>
            <component :is="AreaProbe" probe-id="probe-body"/>
          </D1Page>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let l=A(e);await k(e.querySelector(`[data-testid="probe-trailing"]`)).toHaveTextContent(`header`),await k(e.querySelector(`[data-testid="probe-body"]`)).toHaveTextContent(`page`),await r(`Switch page area to compact`,async()=>{await j.click(l.getByRole(`button`,{name:`Switch Area`})),await k(e.querySelector(`[data-testid="probe-trailing"]`)).toHaveTextContent(`header`),await k(e.querySelector(`[data-testid="probe-body"]`)).toHaveTextContent(`compact`)})}},R=[`Page`,`PageSlots`,`PageTestSemanticsAndHeaderProps`,`PageTestAreaContext`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Page },
    setup: () => ({ args }),
    template: \`
      <D1Page v-bind="args">
        <p>
          The Page component is designed to wrap the unique content of a document.
          It defaults to using the <code>&lt;main&gt;</code> HTML tag, ensuring that the primary content is correctly identified by assistive technologies and search engines.
        </p>
        <p>
          It provides a comprehensive set of features for page-level content presentation, including headlines, labels, descriptions, and icons.
          The default tag for the header label is set to <code>&lt;h1&gt;</code>, establishing the top-level heading for the page.
        </p>
        <p>
          Use Page to encapsulate the core content of your view, separating it from repeated elements like navigation bars or footers.
        </p>
      </D1Page>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-page')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('MAIN')
  }
  // :story-main [!] System label / Системная метка
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1Page },
    template: \`
        
        <D1Page>
          <template #default>Default slot</template>
          <template #headline>Headline slot</template>
          <template #label>Label slot</template>
          <template #description>Description slot</template>
          <template #caption>Caption slot</template>
          <template #trailing>
            <span data-testid="page-trailing-slot">Trailing slot</span>
          </template>
        </D1Page>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-page')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('.d1-page__headline')).toHaveTextContent('Headline slot')
    await expect(component?.querySelector('.d1-page__description')).toHaveTextContent('Description slot')
    await expect(component?.querySelector('[data-testid="page-trailing-slot"]')).toHaveTextContent('Trailing slot')
    await expect(component).toHaveTextContent('Label slot')
    await expect(component).toHaveTextContent('Caption slot')
    await expect(component).toHaveTextContent('Default slot')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Семантические теги, свойства шапки/иконки, явные ARIA ID и числовой ноль',
  render: () => ({
    components: { D1Page },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + h2 + explicit ARIA IDs + headerAttrs</div>
            <D1Page
              data-testid="page-semantic"
              tag="section"
              tag-header="h2"
              headline="SECTION"
              label="Explicit IDs"
              label-id="wiki-page-label-id"
              caption="(decorative)"
              caption-decorative
              description="Explicit description ID"
              description-id="wiki-page-description-id"
              :icon="{ icon: 'folder', iconActive: 'star' }"
              selected
              icon-turn
              icon-hide
              icon-dir
              icon-palette
              :icon-attrs="{ 'data-page-icon': 'ok' }"
              :header-attrs="{ class: 'wiki-custom-page-header' }"
            >
              <span>Body text</span>
            </D1Page>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">body-only + numeric 0</div>
            <D1Page data-testid="page-minimal" class="wiki-custom-page">
              <span>Only default content</span>
            </D1Page>
            <D1Page
              data-testid="page-zero"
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
      const semanticPage = canvasElement.querySelector('[data-testid="page-semantic"]')
      expect(semanticPage?.tagName).toBe('SECTION')
      expect(semanticPage).toHaveAttribute('aria-labelledby', 'wiki-page-label-id')
      expect(semanticPage).toHaveAttribute('aria-describedby', 'wiki-page-description-id')
      expect(semanticPage?.querySelector('#wiki-page-label-id')?.tagName).toBe('H2')
      expect(semanticPage?.querySelector('#wiki-page-description-id')).toHaveTextContent('Explicit description ID')
      expect(semanticPage?.querySelector('[data-event-type="caption"]')).toHaveAttribute('aria-hidden', 'true')
      expect(semanticPage?.querySelector('.d1-page__header')).toHaveClass('wiki-custom-page-header')
      expect(semanticPage?.querySelector('[data-page-icon="ok"]')).toBeInTheDocument()

      const minimalPage = canvasElement.querySelector('[data-testid="page-minimal"]')
      expect(minimalPage?.tagName).toBe('MAIN')
      expect(minimalPage).toHaveClass('wiki-custom-page')
      expect(minimalPage?.querySelector('.d1-page__body')).toBeNull()
      expect(minimalPage).not.toHaveAttribute('aria-labelledby')
      expect(minimalPage).not.toHaveAttribute('aria-describedby')

      const zeroPage = canvasElement.querySelector('[data-testid="page-zero"]')
      expect(zeroPage?.querySelector('.d1-page__headline')).toHaveTextContent('0')
      expect(zeroPage?.querySelector('h1')).toHaveTextContent('0')
      expect(zeroPage?.querySelector('[data-event-type="caption"]')).toHaveTextContent('0')
      expect(zeroPage?.querySelector('[data-event-type="caption"]')).toHaveAttribute('aria-live', 'polite')
      expect(zeroPage?.querySelector('.d1-page__description')).toHaveTextContent('0')
    })
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Каскадный контекст area между телом Page и встроенным Header',
  render: () => ({
    components: { D1Page },
    setup() {
      const areaMode = ref('page')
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
          <D1Page label="Cascading Area" :area="areaMode">
            <template #trailing>
              <component :is="AreaProbe" probe-id="probe-trailing"/>
            </template>
            <component :is="AreaProbe" probe-id="probe-body"/>
          </D1Page>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvasElement.querySelector('[data-testid="probe-trailing"]')).toHaveTextContent('header')
    await expect(canvasElement.querySelector('[data-testid="probe-body"]')).toHaveTextContent('page')

    await step('Switch page area to compact', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Switch Area' }))
      await expect(canvasElement.querySelector('[data-testid="probe-trailing"]')).toHaveTextContent('header')
      await expect(canvasElement.querySelector('[data-testid="probe-body"]')).toHaveTextContent('compact')
    })
  }
}`,...L.parameters?.docs?.source}}}})))()}export{E as a,z as i,P as n,D as o,F as r,O as t};