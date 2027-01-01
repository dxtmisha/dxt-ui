import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as h,V,Vn as i,Yn as a,b,dr as y,rr as c,vi as l,yi as u}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as g,r,t as m}from"./textDescription-CqOUokat.js";import{d,f,n as _,o,s,t as v}from"./wiki-B-HQl-Q9.js";var x,S;function C(){return(C=e((()=>{m(),x={size:[`xs`,`sm`,`md`]},S={...r,size:`md`}})))()}var w;function T(){return(T=e((()=>{i(),b(),m(),C(),w=c({name:`D1TextDescription`,inheritAttrs:!1,__name:`D1TextDescription`,props:y({description:{},descriptionId:{},tag:{},size:{}},S),setup(e,{expose:t,emit:h}){let i=e,b=a(()=>({main:{"d1-textDescription":!0,[`d1-textDescription--size--${i.size}`]:V(x.size,i.size)}})),y=a(()=>({})),c=new g(`d1.textDescription`,i,{emits:h,classes:b,styles:y}),l=c.render();return t(c.expose()),l}})})))()}var E;function D(){return(D=e((()=>{T(),E=w})))()}var O,k,A,j;function M(){return(M=e((()=>{v(),C(),O=[{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`size`,type:`string`,option:[`xs`,`sm`,`md`]},{name:`tag`,type:`string`}],k=[{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],A=[],j={component:`TextDescription`,props:O,slots:k,events:A,defaults:S,wikiDesign:_}})))()}var N;function P(){return(P=e((()=>{f(),o(),M(),N=new d(j.component,j.props,j.defaults,j.wikiDesign,s,n)})))()}var F=t({TextDescription:()=>B,TextDescriptionSlot:()=>H,TextDescriptionTags:()=>p,TextDescriptionTestAttrsAndExpose:()=>W,TextDescriptionTestBoundariesAndIds:()=>U,__namedExportsOrder:()=>G,default:()=>z}),I,L,R,z,B,p,H,U,W,G;function K(){return(K=e((()=>{l(),D(),P(),i(),u(),{expect:I,within:L,userEvent:R}=__STORYBOOK_MODULE_TEST__,z={title:`Ui/TextDescription`,component:E,parameters:{design:`d1`,docs:{description:{component:N.getDescription()}}},argTypes:N.getWiki(),args:N.getValues()},B={render:e=>({components:{D1TextDescription:E},setup:()=>({args:e}),template:`
      <D1TextDescription v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-textDescription`);await I(t).toBeInTheDocument(),await I(t).toHaveClass(`d1-textDescription__description`)}},p={name:`Динамические HTML-теги`,render:()=>({components:{D1TextDescription:E},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1TextDescription description="Default div description" tag="div"/>
          <D1TextDescription description="Semantic paragraph description" tag="p"/>
          <D1TextDescription description="Inline span description" tag="span"/>
          <D1TextDescription description="Compact small footnote" tag="small"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-textDescription`);await I(t.length).toBe(4),await I(t[0]?.tagName).toBe(`DIV`),await I(t[1]?.tagName).toBe(`P`),await I(t[2]?.tagName).toBe(`SPAN`),await I(t[3]?.tagName).toBe(`SMALL`)}},H={name:`Использование слота`,render:()=>({components:{D1TextDescription:E},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1TextDescription>
            <template #description>
              Rendered via <strong>description</strong> slot with <em>rich markup</em>.
            </template>
          </D1TextDescription>
          <D1TextDescription description="Prefix text — ">
            <template #description>
              <strong>combined slot content</strong>
            </template>
          </D1TextDescription>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-textDescription`);await I(t.length).toBe(2),await I(t[0]).toHaveTextContent(`Rendered via description slot with rich markup.`),await I(t[0]?.querySelector(`strong`)).toBeInTheDocument(),await I(t[0]?.querySelector(`em`)).toBeInTheDocument(),await I(t[1]).toHaveTextContent(`Prefix text — combined slot content`)}},U={name:`Тест: Граничные значения, число 0, descriptionId и реактивное переключение`,render:()=>({components:{D1TextDescription:E},setup(){let e=h(`Initial description`),t=h(`div`),V=h(`custom-description-id`);return{activeDescription:e,activeTag:t,activeId:V,setZero:()=>{e.value=0},setEmpty:()=>{e.value=``},setParagraph:()=>{e.value=`Updated paragraph`,t.value=`p`,V.value=void 0}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="empty-container">
            <D1TextDescription description=""/>
            <D1TextDescription description="   "/>
          </div>
          <D1TextDescription :description="0" data-testid="static-zero"/>
          <div data-testid="dynamic-container">
            <D1TextDescription
              :description="activeDescription"
              :description-id="activeId"
              :tag="activeTag"
              data-testid="dynamic-description"
            />
          </div>
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="setZero">Set Zero</button>
            <button class="wiki-storybook-button" type="button" @click="setEmpty">Set Empty</button>
            <button class="wiki-storybook-button" type="button" @click="setParagraph">Set Paragraph</button>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let h=L(e);await I(h.getByTestId(`empty-container`).querySelectorAll(`.d1-textDescription`).length).toBe(0),await I(h.getByTestId(`static-zero`)).toHaveTextContent(`0`);let V=h.getByTestId(`dynamic-description`);await I(V.tagName).toBe(`DIV`),await I(V.id).toBe(`custom-description-id`),await t(`Switch to numeric 0`,async()=>{await R.click(h.getByRole(`button`,{name:`Set Zero`})),await I(h.getByTestId(`dynamic-description`)).toHaveTextContent(`0`)}),await t(`Switch to empty string and verify zero DOM output`,async()=>{await R.click(h.getByRole(`button`,{name:`Set Empty`})),await I(h.getByTestId(`dynamic-container`).querySelectorAll(`.d1-textDescription`).length).toBe(0)}),await t(`Restore with paragraph tag and auto-generated id`,async()=>{await R.click(h.getByRole(`button`,{name:`Set Paragraph`}));let e=h.getByTestId(`dynamic-description`);await I(e.tagName).toBe(`P`),await I(e.id).toBeTruthy(),await I(e.id).not.toBe(`custom-description-id`),await I(e).toHaveTextContent(`Updated paragraph`)})}},W={name:`Тест: Слияние внешних атрибутов, событие клика и expose elementHtml`,render:()=>({components:{D1TextDescription:E},setup(){let e=h(null),t=h(0),V=h(``);return{descriptionRef:e,clickedCount:t,elementSummary:V,inspectElement:()=>{let t=e.value?.elementHtml;V.value=t?t.tagName+`#`+t.id:``}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1TextDescription
            ref="descriptionRef"
            description="Interactive description"
            description-id="interactive-desc-id"
            class="extra-description-class"
            role="note"
            aria-live="polite"
            data-testid="description-target"
            @click="clickedCount++"
          />
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="inspectElement">Inspect</button>
            <span data-testid="description-clicks">{{ clickedCount }}</span>
            <span data-testid="description-summary">{{ elementSummary }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let h=L(e),V=h.getByTestId(`description-target`);await I(V).toHaveClass(`d1-textDescription`),await I(V).toHaveClass(`d1-textDescription__description`),await I(V).toHaveClass(`extra-description-class`),await I(V).toHaveAttribute(`role`,`note`),await I(V).toHaveAttribute(`aria-live`,`polite`),await t(`Click target and inspect exposed elementHtml`,async()=>{await R.click(V),await I(h.getByTestId(`description-clicks`)).toHaveTextContent(`1`),await R.click(h.getByRole(`button`,{name:`Inspect`})),await I(h.getByTestId(`description-summary`)).toHaveTextContent(`DIV#interactive-desc-id`)})}},G=[`TextDescription`,`TextDescriptionTags`,`TextDescriptionSlot`,`TextDescriptionTestBoundariesAndIds`,`TextDescriptionTestAttrsAndExpose`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TextDescription },
    setup: () => ({ args }),
    template: \`
      <D1TextDescription v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-textDescription')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveClass('d1-textDescription__description')
  }
  // :story-main [!] System label / Системная метка
}`,...B.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Динамические HTML-теги',
  render: () => ({
    components: { D1TextDescription },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1TextDescription description="Default div description" tag="div"/>
          <D1TextDescription description="Semantic paragraph description" tag="p"/>
          <D1TextDescription description="Inline span description" tag="span"/>
          <D1TextDescription description="Compact small footnote" tag="small"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-textDescription')
    await expect(items.length).toBe(4)
    await expect(items[0]?.tagName).toBe('DIV')
    await expect(items[1]?.tagName).toBe('P')
    await expect(items[2]?.tagName).toBe('SPAN')
    await expect(items[3]?.tagName).toBe('SMALL')
  }
}`,...p.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Использование слота',
  render: () => ({
    components: { D1TextDescription },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1TextDescription>
            <template #description>
              Rendered via <strong>description</strong> slot with <em>rich markup</em>.
            </template>
          </D1TextDescription>
          <D1TextDescription description="Prefix text — ">
            <template #description>
              <strong>combined slot content</strong>
            </template>
          </D1TextDescription>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-textDescription')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveTextContent('Rendered via description slot with rich markup.')
    await expect(items[0]?.querySelector('strong')).toBeInTheDocument()
    await expect(items[0]?.querySelector('em')).toBeInTheDocument()
    await expect(items[1]).toHaveTextContent('Prefix text — combined slot content')
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Граничные значения, число 0, descriptionId и реактивное переключение',
  render: () => ({
    components: { D1TextDescription },
    setup() {
      const activeDescription = ref<string | number>('Initial description')
      const activeTag = ref('div')
      const activeId = ref<string | undefined>('custom-description-id')
      const setZero = () => {
        activeDescription.value = 0
      }
      const setEmpty = () => {
        activeDescription.value = ''
      }
      const setParagraph = () => {
        activeDescription.value = 'Updated paragraph'
        activeTag.value = 'p'
        activeId.value = undefined
      }
      return { activeDescription, activeTag, activeId, setZero, setEmpty, setParagraph }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="empty-container">
            <D1TextDescription description=""/>
            <D1TextDescription description="   "/>
          </div>
          <D1TextDescription :description="0" data-testid="static-zero"/>
          <div data-testid="dynamic-container">
            <D1TextDescription
              :description="activeDescription"
              :description-id="activeId"
              :tag="activeTag"
              data-testid="dynamic-description"
            />
          </div>
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="setZero">Set Zero</button>
            <button class="wiki-storybook-button" type="button" @click="setEmpty">Set Empty</button>
            <button class="wiki-storybook-button" type="button" @click="setParagraph">Set Paragraph</button>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('empty-container').querySelectorAll('.d1-textDescription').length).toBe(0)
    await expect(canvas.getByTestId('static-zero')).toHaveTextContent('0')

    const dynamicElement = canvas.getByTestId('dynamic-description')
    await expect(dynamicElement.tagName).toBe('DIV')
    await expect(dynamicElement.id).toBe('custom-description-id')

    await step('Switch to numeric 0', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set Zero' }))
      await expect(canvas.getByTestId('dynamic-description')).toHaveTextContent('0')
    })

    await step('Switch to empty string and verify zero DOM output', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set Empty' }))
      await expect(canvas.getByTestId('dynamic-container').querySelectorAll('.d1-textDescription').length).toBe(0)
    })

    await step('Restore with paragraph tag and auto-generated id', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set Paragraph' }))
      const restored = canvas.getByTestId('dynamic-description')
      await expect(restored.tagName).toBe('P')
      await expect(restored.id).toBeTruthy()
      await expect(restored.id).not.toBe('custom-description-id')
      await expect(restored).toHaveTextContent('Updated paragraph')
    })
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Слияние внешних атрибутов, событие клика и expose elementHtml',
  render: () => ({
    components: { D1TextDescription },
    setup() {
      const descriptionRef = ref<{ elementHtml?: HTMLElement } | null>(null)
      const clickedCount = ref(0)
      const elementSummary = ref('')
      const inspectElement = () => {
        const element = descriptionRef.value?.elementHtml
        elementSummary.value = element ? element.tagName + '#' + element.id : ''
      }
      return { descriptionRef, clickedCount, elementSummary, inspectElement }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1TextDescription
            ref="descriptionRef"
            description="Interactive description"
            description-id="interactive-desc-id"
            class="extra-description-class"
            role="note"
            aria-live="polite"
            data-testid="description-target"
            @click="clickedCount++"
          />
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="inspectElement">Inspect</button>
            <span data-testid="description-clicks">{{ clickedCount }}</span>
            <span data-testid="description-summary">{{ elementSummary }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const target = canvas.getByTestId('description-target')
    await expect(target).toHaveClass('d1-textDescription')
    await expect(target).toHaveClass('d1-textDescription__description')
    await expect(target).toHaveClass('extra-description-class')
    await expect(target).toHaveAttribute('role', 'note')
    await expect(target).toHaveAttribute('aria-live', 'polite')

    await step('Click target and inspect exposed elementHtml', async () => {
      await userEvent.click(target)
      await expect(canvas.getByTestId('description-clicks')).toHaveTextContent('1')
      await userEvent.click(canvas.getByRole('button', { name: 'Inspect' }))
      await expect(canvas.getByTestId('description-summary')).toHaveTextContent('DIV#interactive-desc-id')
    })
  }
}`,...W.parameters?.docs?.source}}}})))()}export{K as a,p as i,B as n,N as o,H as r,P as s,F as t};