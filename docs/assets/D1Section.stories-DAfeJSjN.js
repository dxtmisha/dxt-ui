import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,bn as r,mn as i,vn as a,vr as o,yr as s}from"./iframe-DVSrIVEG.js";import{t as c}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as l,f as u,n as d,o as f,s as p,t as m}from"./wiki-DjMatuzr.js";import{n as h,t as g}from"./getAreaValue-aJBNcsXQ-zyStAU5t.js";import{i as _,n as v,r as y,t as b}from"./D1Section-BnfOhYtE.js";var x,S,C,w;function T(){return(T=e((()=>{m(),_(),x=[{name:`area`,type:`string`},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`headerAttrs`,type:`ConstrBind<HeaderProps>`},{name:`headline`,type:`NumberOrString`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`},{name:`tagHeader`,type:`string`}],S=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`headline`,description:`Slot for headline / Слот для заголовка`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for trailing content / Слот для правого контента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],C=[],w={component:`Section`,props:x,slots:S,events:C,defaults:y,wikiDesign:d}})))()}var E;function D(){return(D=e((()=>{u(),f(),T(),E=new l(w.component,w.props,w.defaults,w.wikiDesign,p,c)})))()}var O=t({Section:()=>P,SectionBasic:()=>F,SectionSlots:()=>I,SectionTestAreaContext:()=>R,SectionTestSemanticsAndTags:()=>L,__namedExportsOrder:()=>z,default:()=>N}),k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{o(),v(),D(),i(),g(),s(),{expect:k,within:A,userEvent:j,waitFor:M}=__STORYBOOK_MODULE_TEST__,N={title:`Ui/Section`,component:b,parameters:{design:`d1`,docs:{description:{component:E.getDescription()}}},argTypes:E.getWiki(),args:E.getValues()},P={render:e=>({components:{D1Section:b},setup:()=>({args:e}),template:`
      <D1Section v-bind="args">
        <p>
          The Section component is a fundamental building block for structuring web pages.
          It defaults to using the <code>&lt;section&gt;</code> HTML tag, making it semantically appropriate for grouping thematic content.
        </p>
        <p>
          It provides a rich set of features for content presentation, including headlines, labels, descriptions, and icons.
          The default tag for the headline is set to <code>&lt;h2&gt;</code>, which fits the typical document outline structure.
        </p>
        <p>
          Use Section to divide your page into distinct thematic areas, improving both the visual structure and the accessibility of your application.
        </p>
      </D1Section>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-section`);await k(t).toBeInTheDocument(),await k(t?.tagName).toBe(`SECTION`)}},F={name:`Базовые`,render:()=>({components:{D1Section:b},template:`
        
        <D1Section
          headline="User Profile Settings"
          label="Personalization"
          description="Customize your experience and notification preferences."
        >
          <p>This section allows you to manage your personal display settings, theme selection, and language preferences. Changes are saved automatically as you update them.</p>
        </D1Section>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-section`);await k(t).toBeInTheDocument(),await k(t?.tagName).toBe(`SECTION`),await k(t?.querySelector(`.d1-section__headline`)).toHaveTextContent(`User Profile Settings`),await k(t?.querySelector(`.d1-section__description`)).toHaveTextContent(`Customize your experience`),await k(t).toHaveAttribute(`aria-labelledby`),await k(t).toHaveAttribute(`aria-describedby`)}},I={name:`Использование слотов`,render:()=>({components:{D1Section:b},template:`
        
        <D1Section>
          <template #default>Default slot</template>
          <template #headline>Headline slot</template>
          <template #label>Label slot</template>
          <template #description>Description slot</template>
          <template #caption>Caption slot</template>
          <template #trailing>
            <span data-testid="section-trailing-slot">Trailing slot</span>
          </template>
        </D1Section>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-section`);await k(t?.querySelector(`.d1-section__headline`)).toHaveTextContent(`Headline slot`),await k(t?.querySelector(`.d1-section__description`)).toHaveTextContent(`Description slot`),await k(t?.querySelector(`[data-testid="section-trailing-slot"]`)).toHaveTextContent(`Trailing slot`),await k(t).toHaveTextContent(`Label slot`),await k(t).toHaveTextContent(`Caption slot`),await k(t).toHaveTextContent(`Default slot`)}},L={name:`Тест: Семантика, кастомные теги, ARIA ID и числовой ноль`,render:()=>({components:{D1Section:b},setup(){let e=n(`section`),t=n(`h2`);return{tag:e,tagHeader:t,switchToArticle:()=>{e.value=`article`,t.value=`h3`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="switchToArticle">Switch to article/h3</button>
          </div>
          <D1Section
            data-testid="section-semantic"
            :tag="tag"
            :tag-header="tagHeader"
            headline="Account"
            label="Security"
            label-id="wiki-section-lbl-id"
            description="Two-factor verification"
            description-id="wiki-section-desc-id"
            caption="Active"
          >
            <p>Body copy</p>
          </D1Section>
          <D1Section
            data-testid="section-zero"
            :headline="0"
            :label="0"
            :description="0"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=A(e),n=e.querySelector(`[data-testid="section-semantic"]`);await k(n?.tagName).toBe(`SECTION`),await k(n?.querySelector(`#wiki-section-lbl-id`)?.tagName).toBe(`H2`),await k(n).toHaveAttribute(`aria-labelledby`,`wiki-section-lbl-id`),await k(n).toHaveAttribute(`aria-describedby`,`wiki-section-desc-id`),await j.click(t.getByRole(`button`,{name:`Switch to article/h3`})),await M(()=>{let t=e.querySelector(`[data-testid="section-semantic"]`);k(t?.tagName).toBe(`ARTICLE`),k(t?.querySelector(`#wiki-section-lbl-id`)?.tagName).toBe(`H3`)});let r=e.querySelector(`[data-testid="section-zero"]`);await k(r?.querySelector(`.d1-section__headline`)).toHaveTextContent(`0`),await k(r?.querySelector(`.d1-section__description`)).toHaveTextContent(`0`)}},R={name:`Тест: Каскадный контекст area в теле Section и заголовке`,render:()=>({components:{D1Section:b},setup(){let e=n(`section`);return{areaMode:e,setCompact:()=>{e.value=`compact`},AreaProbe:a({props:{probeId:{type:String,required:!0}},setup(e){return()=>r(`span`,{"data-testid":e.probeId},h()??`none`)}})}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="setCompact">Switch Area</button>
          </div>
          <D1Section label="Section Area" :area="areaMode">
            <template #trailing>
              <component :is="AreaProbe" probe-id="section-probe-trailing"/>
            </template>
            <component :is="AreaProbe" probe-id="section-probe-body"/>
          </D1Section>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=A(e);await k(e.querySelector(`[data-testid="section-probe-trailing"]`)).toHaveTextContent(`header`),await k(e.querySelector(`[data-testid="section-probe-body"]`)).toHaveTextContent(`section`),await j.click(t.getByRole(`button`,{name:`Switch Area`})),await M(()=>{k(e.querySelector(`[data-testid="section-probe-trailing"]`)).toHaveTextContent(`header`),k(e.querySelector(`[data-testid="section-probe-body"]`)).toHaveTextContent(`compact`)})}},z=[`Section`,`SectionBasic`,`SectionSlots`,`SectionTestSemanticsAndTags`,`SectionTestAreaContext`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Section },
    setup: () => ({ args }),
    template: \`
      <D1Section v-bind="args">
        <p>
          The Section component is a fundamental building block for structuring web pages.
          It defaults to using the <code>&lt;section&gt;</code> HTML tag, making it semantically appropriate for grouping thematic content.
        </p>
        <p>
          It provides a rich set of features for content presentation, including headlines, labels, descriptions, and icons.
          The default tag for the headline is set to <code>&lt;h2&gt;</code>, which fits the typical document outline structure.
        </p>
        <p>
          Use Section to divide your page into distinct thematic areas, improving both the visual structure and the accessibility of your application.
        </p>
      </D1Section>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-section')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('SECTION')
  }
  // :story-main [!] System label / Системная метка
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Базовые',
  render: () => ({
    components: { D1Section },
    template: \`
        
        <D1Section
          headline="User Profile Settings"
          label="Personalization"
          description="Customize your experience and notification preferences."
        >
          <p>This section allows you to manage your personal display settings, theme selection, and language preferences. Changes are saved automatically as you update them.</p>
        </D1Section>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-section')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('SECTION')
    await expect(component?.querySelector('.d1-section__headline')).toHaveTextContent('User Profile Settings')
    await expect(component?.querySelector('.d1-section__description')).toHaveTextContent('Customize your experience')
    await expect(component).toHaveAttribute('aria-labelledby')
    await expect(component).toHaveAttribute('aria-describedby')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1Section },
    template: \`
        
        <D1Section>
          <template #default>Default slot</template>
          <template #headline>Headline slot</template>
          <template #label>Label slot</template>
          <template #description>Description slot</template>
          <template #caption>Caption slot</template>
          <template #trailing>
            <span data-testid="section-trailing-slot">Trailing slot</span>
          </template>
        </D1Section>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-section')
    await expect(component?.querySelector('.d1-section__headline')).toHaveTextContent('Headline slot')
    await expect(component?.querySelector('.d1-section__description')).toHaveTextContent('Description slot')
    await expect(component?.querySelector('[data-testid="section-trailing-slot"]')).toHaveTextContent('Trailing slot')
    await expect(component).toHaveTextContent('Label slot')
    await expect(component).toHaveTextContent('Caption slot')
    await expect(component).toHaveTextContent('Default slot')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Семантика, кастомные теги, ARIA ID и числовой ноль',
  render: () => ({
    components: { D1Section },
    setup() {
      const tag = ref('section')
      const tagHeader = ref('h2')
      const switchToArticle = () => {
        tag.value = 'article'
        tagHeader.value = 'h3'
      }
      return { tag, tagHeader, switchToArticle }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="switchToArticle">Switch to article/h3</button>
          </div>
          <D1Section
            data-testid="section-semantic"
            :tag="tag"
            :tag-header="tagHeader"
            headline="Account"
            label="Security"
            label-id="wiki-section-lbl-id"
            description="Two-factor verification"
            description-id="wiki-section-desc-id"
            caption="Active"
          >
            <p>Body copy</p>
          </D1Section>
          <D1Section
            data-testid="section-zero"
            :headline="0"
            :label="0"
            :description="0"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const semantic = canvasElement.querySelector('[data-testid="section-semantic"]')
    await expect(semantic?.tagName).toBe('SECTION')
    await expect(semantic?.querySelector('#wiki-section-lbl-id')?.tagName).toBe('H2')
    await expect(semantic).toHaveAttribute('aria-labelledby', 'wiki-section-lbl-id')
    await expect(semantic).toHaveAttribute('aria-describedby', 'wiki-section-desc-id')

    await userEvent.click(canvas.getByRole('button', { name: 'Switch to article/h3' }))
    await waitFor(() => {
      const updated = canvasElement.querySelector('[data-testid="section-semantic"]')
      expect(updated?.tagName).toBe('ARTICLE')
      expect(updated?.querySelector('#wiki-section-lbl-id')?.tagName).toBe('H3')
    })

    const zeroSection = canvasElement.querySelector('[data-testid="section-zero"]')
    await expect(zeroSection?.querySelector('.d1-section__headline')).toHaveTextContent('0')
    await expect(zeroSection?.querySelector('.d1-section__description')).toHaveTextContent('0')
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Каскадный контекст area в теле Section и заголовке',
  render: () => ({
    components: { D1Section },
    setup() {
      const areaMode = ref('section')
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
        setup(props: { probeId: string }) {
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
          <D1Section label="Section Area" :area="areaMode">
            <template #trailing>
              <component :is="AreaProbe" probe-id="section-probe-trailing"/>
            </template>
            <component :is="AreaProbe" probe-id="section-probe-body"/>
          </D1Section>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvasElement.querySelector('[data-testid="section-probe-trailing"]')).toHaveTextContent('header')
    await expect(canvasElement.querySelector('[data-testid="section-probe-body"]')).toHaveTextContent('section')

    await userEvent.click(canvas.getByRole('button', { name: 'Switch Area' }))
    await waitFor(() => {
      expect(canvasElement.querySelector('[data-testid="section-probe-trailing"]')).toHaveTextContent('header')
      expect(canvasElement.querySelector('[data-testid="section-probe-body"]')).toHaveTextContent('compact')
    })
  }
}`,...R.parameters?.docs?.source}}}})))()}export{B as a,I as i,P as n,E as o,F as r,D as s,O as t};