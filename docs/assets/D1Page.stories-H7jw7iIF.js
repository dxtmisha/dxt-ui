import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,bn as r,mn as i,vn as a,vr as o,yr as s}from"./iframe-DVSrIVEG.js";import{t as c}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as l,f as u,n as d,o as f,s as p,t as m}from"./wiki-DjMatuzr.js";import{n as h,t as g}from"./getAreaValue-aJBNcsXQ-zyStAU5t.js";import{i as _,n as v,r as y,t as b}from"./D1Page-VHOkfJIj.js";var x,S,C,w;function T(){return(T=e((()=>{m(),_(),x=[{name:`area`,type:`string`},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`headerAttrs`,type:`ConstrBind<HeaderProps>`},{name:`headline`,type:`NumberOrString`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`},{name:`tagHeader`,type:`string`}],S=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`headline`,description:`Slot for headline / Слот для заголовка`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for trailing content / Слот для правого контента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],C=[],w={component:`Page`,props:x,slots:S,events:C,defaults:y,wikiDesign:d}})))()}var E;function D(){return(D=e((()=>{u(),f(),T(),E=new l(w.component,w.props,w.defaults,w.wikiDesign,p,c)})))()}var O=t({Page:()=>P,PageBasic:()=>F,PageSlots:()=>I,PageTestAreaContext:()=>R,PageTestSemanticsAndHeaderProps:()=>L,__namedExportsOrder:()=>z,default:()=>N}),k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{o(),v(),D(),i(),g(),s(),{expect:k,within:A,userEvent:j,waitFor:M}=__STORYBOOK_MODULE_TEST__,N={title:`Ui/Page`,component:b,parameters:{design:`d1`,docs:{description:{component:E.getDescription()}}},argTypes:E.getWiki(),args:E.getValues()},P={render:e=>({components:{D1Page:b},setup:()=>({args:e}),template:`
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
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-page`);await k(t).toBeInTheDocument(),await k(t?.tagName).toBe(`MAIN`)}},F={name:`Базовая структура`,render:()=>({components:{D1Page:b},template:`
        
        <D1Page
          headline="User Dashboard"
          label="Overview"
          caption="Updated"
          icon="dashboard"
          description="View your account analytics and recent activity."
        >
          <p>Welcome to your dashboard. Here you can find a summary of your performance and manage your account settings.</p>
        </D1Page>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-page`);await k(t).toBeInTheDocument(),await k(t?.tagName).toBe(`MAIN`),await k(t?.querySelector(`.d1-page__headline`)).toHaveTextContent(`User Dashboard`),await k(t?.querySelector(`.d1-page__description`)).toHaveTextContent(`View your account analytics`);let n=t?.querySelector(`h1`);await k(n).toHaveTextContent(`Overview`),await k(t).toHaveAttribute(`aria-labelledby`,n?.id??``),await k(t).toHaveAttribute(`aria-describedby`)}},I={name:`Использование слотов`,render:()=>({components:{D1Page:b},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-page`);await k(t).toBeInTheDocument(),await k(t?.querySelector(`.d1-page__headline`)).toHaveTextContent(`Headline slot`),await k(t?.querySelector(`.d1-page__description`)).toHaveTextContent(`Description slot`),await k(t?.querySelector(`[data-testid="page-trailing-slot"]`)).toHaveTextContent(`Trailing slot`),await k(t).toHaveTextContent(`Label slot`),await k(t).toHaveTextContent(`Caption slot`),await k(t).toHaveTextContent(`Default slot`)}},L={name:`Тест: Семантические теги, свойства шапки/иконки, явные ARIA ID и числовой ноль`,render:()=>({components:{D1Page:b},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{await M(()=>{let t=e.querySelector(`[data-testid="page-semantic"]`);k(t?.tagName).toBe(`SECTION`),k(t).toHaveAttribute(`aria-labelledby`,`wiki-page-label-id`),k(t).toHaveAttribute(`aria-describedby`,`wiki-page-description-id`),k(t?.querySelector(`#wiki-page-label-id`)?.tagName).toBe(`H2`),k(t?.querySelector(`#wiki-page-description-id`)).toHaveTextContent(`Explicit description ID`),k(t?.querySelector(`[data-event-type="caption"]`)).toHaveAttribute(`aria-hidden`,`true`),k(t?.querySelector(`.d1-page__header`)).toHaveClass(`wiki-custom-page-header`),k(t?.querySelector(`[data-page-icon="ok"]`)).toBeInTheDocument();let n=e.querySelector(`[data-testid="page-minimal"]`);k(n?.tagName).toBe(`MAIN`),k(n).toHaveClass(`wiki-custom-page`),k(n?.querySelector(`.d1-page__body`)).toBeNull(),k(n).not.toHaveAttribute(`aria-labelledby`),k(n).not.toHaveAttribute(`aria-describedby`);let r=e.querySelector(`[data-testid="page-zero"]`);k(r?.querySelector(`.d1-page__headline`)).toHaveTextContent(`0`),k(r?.querySelector(`h1`)).toHaveTextContent(`0`),k(r?.querySelector(`[data-event-type="caption"]`)).toHaveTextContent(`0`),k(r?.querySelector(`[data-event-type="caption"]`)).toHaveAttribute(`aria-live`,`polite`),k(r?.querySelector(`.d1-page__description`)).toHaveTextContent(`0`)})}},R={name:`Тест: Каскадный контекст area между телом Page и встроенным Header`,render:()=>({components:{D1Page:b},setup(){let e=n(`page`);return{areaMode:e,setCompact:()=>{e.value=`compact`},AreaProbe:a({props:{probeId:{type:String,required:!0}},setup(e){return()=>r(`span`,{"data-testid":e.probeId},h()??`none`)}})}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=A(e);await k(e.querySelector(`[data-testid="probe-trailing"]`)).toHaveTextContent(`header`),await k(e.querySelector(`[data-testid="probe-body"]`)).toHaveTextContent(`page`),await t(`Switch page area to compact`,async()=>{await j.click(n.getByRole(`button`,{name:`Switch Area`})),await k(e.querySelector(`[data-testid="probe-trailing"]`)).toHaveTextContent(`header`),await k(e.querySelector(`[data-testid="probe-body"]`)).toHaveTextContent(`compact`)})}},z=[`Page`,`PageBasic`,`PageSlots`,`PageTestSemanticsAndHeaderProps`,`PageTestAreaContext`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
  name: 'Базовая структура',
  render: () => ({
    components: { D1Page },
    template: \`
        
        <D1Page
          headline="User Dashboard"
          label="Overview"
          caption="Updated"
          icon="dashboard"
          description="View your account analytics and recent activity."
        >
          <p>Welcome to your dashboard. Here you can find a summary of your performance and manage your account settings.</p>
        </D1Page>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-page')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('MAIN')
    await expect(component?.querySelector('.d1-page__headline')).toHaveTextContent('User Dashboard')
    await expect(component?.querySelector('.d1-page__description')).toHaveTextContent('View your account analytics')
    const headingElement = component?.querySelector('h1')
    await expect(headingElement).toHaveTextContent('Overview')
    await expect(component).toHaveAttribute('aria-labelledby', headingElement?.id ?? '')
    await expect(component).toHaveAttribute('aria-describedby')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}}})))()}export{B as a,I as i,P as n,E as o,F as r,D as s,O as t};