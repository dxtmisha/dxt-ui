import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,Rn as i,Tn as a,f as o,gn as s,mn as c,s as l,vn as u,vr as d,y as f,yr as p}from"./iframe-DVSrIVEG.js";import{t as m}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as h,t as g}from"./LabelInclude-BRtY_5wC-CwoejsAw.js";import{d as _,f as v,n as y,o as b,s as x,t as S}from"./wiki-DjMatuzr.js";var C,w,T;function E(){return(E=e((()=>{o(),h(),c(),C=class extends f{constructorItems={label:{item:g,canCreate:()=>g.is(this.props,this.slots),parameters:()=>[this.props,this.naming,void 0,this.slots,void 0,void 0,void 0,void 0,()=>this.props.tag]}}},w=class extends l{item;constructor(e,t,n,r=C){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initClasses(){return{main:{},label:this.naming.getSubClass(`label`)}}initExpose(){return{}}initRender(){return this.item.callInstance(`label`,e=>e.render(void 0,r(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value})),[])}initStyles(){return{}}},T={tag:`div`}})))()}var D,O;function k(){return(k=e((()=>{E(),D={size:[`xs`,`sm`,`md`,`lg`]},O={...T,size:`md`}})))()}var A;function j(){return(j=e((()=>{c(),o(),E(),k(),A=u({name:`D1TextLabel`,inheritAttrs:!1,__name:`D1TextLabel`,props:a({label:{},labelId:{},tag:{},size:{}},O),setup(e,{expose:t,emit:r}){let i=r,a=e,o=s(()=>({main:{"d1-textLabel":!0,[`d1-textLabel--size--${a.size}`]:n(D.size,a.size)}})),c=s(()=>({})),l=new w(`d1.textLabel`,a,{emits:i,classes:o,styles:c}),u=l.render();return t(l.expose()),u}})})))()}var M;function N(){return(N=e((()=>{j(),M=A})))()}var P,F,I,L;function R(){return(R=e((()=>{S(),k(),P=[{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`size`,type:`string`,option:[`xs`,`sm`,`md`,`lg`]},{name:`tag`,type:`string`}],F=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]}],I=[],L={component:`TextLabel`,props:P,slots:F,events:I,defaults:O,wikiDesign:y}})))()}var z;function B(){return(B=e((()=>{v(),b(),R(),z=new _(L.component,L.props,L.defaults,L.wikiDesign,x,m)})))()}var V=t({TextLabel:()=>K,TextLabelSlot:()=>J,TextLabelTags:()=>q,TextLabelTestAttrsAndExpose:()=>X,TextLabelTestBoundariesAndIds:()=>Y,__namedExportsOrder:()=>Z,default:()=>G}),H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{d(),N(),B(),c(),p(),{expect:H,within:U,userEvent:W}=__STORYBOOK_MODULE_TEST__,G={title:`Ui/TextLabel`,component:M,parameters:{design:`d1`,docs:{description:{component:z.getDescription()}}},argTypes:z.getWiki(),args:z.getValues()},K={render:e=>({components:{D1TextLabel:M},setup:()=>({args:e}),template:`
      <D1TextLabel v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-textLabel`);await H(t).toBeInTheDocument(),await H(t).toHaveClass(`d1-textLabel__label`)}},q={name:`Динамические HTML-теги`,render:()=>({components:{D1TextLabel:M},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1TextLabel label="Default div label" tag="div"/>
          <D1TextLabel label="Inline span label" tag="span"/>
          <D1TextLabel label="Section heading h2" tag="h2"/>
          <D1TextLabel label="Subheading h3" tag="h3"/>
          <D1TextLabel label="Semantic form label" tag="label" for="sample-input"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-textLabel`);await H(t.length).toBe(5),await H(t[0]?.tagName).toBe(`DIV`),await H(t[1]?.tagName).toBe(`SPAN`),await H(t[2]?.tagName).toBe(`H2`),await H(t[3]?.tagName).toBe(`H3`),await H(t[4]?.tagName).toBe(`LABEL`),await H(t[4]).toHaveAttribute(`for`,`sample-input`)}},J={name:`Использование слота`,render:()=>({components:{D1TextLabel:M},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1TextLabel>
            Rendered via <strong>default</strong> slot with <em>rich markup</em>.
          </D1TextLabel>
          <D1TextLabel label="Prefix label — ">
            <strong>combined slot content</strong>
          </D1TextLabel>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-textLabel`);await H(t.length).toBe(2),await H(t[0]).toHaveTextContent(`Rendered via default slot with rich markup.`),await H(t[0]?.querySelector(`strong`)).toBeInTheDocument(),await H(t[0]?.querySelector(`em`)).toBeInTheDocument(),await H(t[1]).toHaveTextContent(`Prefix label — combined slot content`)}},Y={name:`Тест: Граничные значения, число 0, labelId и реактивное переключение`,render:()=>({components:{D1TextLabel:M},setup(){let e=i(`Initial label`),t=i(`div`),n=i(`custom-label-id`);return{activeLabel:e,activeTag:t,activeId:n,setZero:()=>{e.value=0},setEmpty:()=>{e.value=``},setHeading:()=>{e.value=`Updated heading`,t.value=`h3`,n.value=void 0}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="empty-container">
            <D1TextLabel label=""/>
            <D1TextLabel label="   "/>
          </div>
          <D1TextLabel :label="0" data-testid="static-zero"/>
          <div data-testid="dynamic-container">
            <D1TextLabel
              :label="activeLabel"
              :label-id="activeId"
              :tag="activeTag"
              data-testid="dynamic-label"
            />
          </div>
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="setZero">Set Zero</button>
            <button class="wiki-storybook-button" type="button" @click="setEmpty">Set Empty</button>
            <button class="wiki-storybook-button" type="button" @click="setHeading">Set Heading</button>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=U(e);await H(n.getByTestId(`empty-container`).querySelectorAll(`.d1-textLabel`).length).toBe(0),await H(n.getByTestId(`static-zero`)).toHaveTextContent(`0`);let r=n.getByTestId(`dynamic-label`);await H(r.tagName).toBe(`DIV`),await H(r.id).toBe(`custom-label-id`),await t(`Switch to numeric 0`,async()=>{await W.click(n.getByRole(`button`,{name:`Set Zero`})),await H(n.getByTestId(`dynamic-label`)).toHaveTextContent(`0`)}),await t(`Switch to empty string and verify zero DOM output`,async()=>{await W.click(n.getByRole(`button`,{name:`Set Empty`})),await H(n.getByTestId(`dynamic-container`).querySelectorAll(`.d1-textLabel`).length).toBe(0)}),await t(`Restore with h3 tag and auto-generated id`,async()=>{await W.click(n.getByRole(`button`,{name:`Set Heading`}));let e=n.getByTestId(`dynamic-label`);await H(e.tagName).toBe(`H3`),await H(e.id).toBeTruthy(),await H(e.id).not.toBe(`custom-label-id`),await H(e).toHaveTextContent(`Updated heading`)})}},X={name:`Тест: Слияние внешних атрибутов, событие клика и expose elementHtml`,render:()=>({components:{D1TextLabel:M},setup(){let e=i(null),t=i(0),n=i(``);return{labelRef:e,clickedCount:t,elementSummary:n,inspectElement:()=>{let t=e.value?.elementHtml;n.value=t?t.tagName+`#`+t.id:``}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1TextLabel
            ref="labelRef"
            label="Interactive label"
            label-id="interactive-label-id"
            class="extra-label-class"
            aria-label="Custom interactive label"
            data-testid="label-target"
            @click="clickedCount++"
          />
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="inspectElement">Inspect</button>
            <span data-testid="label-clicks">{{ clickedCount }}</span>
            <span data-testid="label-summary">{{ elementSummary }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=U(e),r=n.getByTestId(`label-target`);await H(r).toHaveClass(`d1-textLabel`),await H(r).toHaveClass(`d1-textLabel__label`),await H(r).toHaveClass(`extra-label-class`),await H(r).toHaveAttribute(`aria-label`,`Custom interactive label`),await t(`Click target and inspect exposed elementHtml`,async()=>{await W.click(r),await H(n.getByTestId(`label-clicks`)).toHaveTextContent(`1`),await W.click(n.getByRole(`button`,{name:`Inspect`})),await H(n.getByTestId(`label-summary`)).toHaveTextContent(`DIV#interactive-label-id`)})}},Z=[`TextLabel`,`TextLabelTags`,`TextLabelSlot`,`TextLabelTestBoundariesAndIds`,`TextLabelTestAttrsAndExpose`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TextLabel },
    setup: () => ({ args }),
    template: \`
      <D1TextLabel v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-textLabel')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveClass('d1-textLabel__label')
  }
  // :story-main [!] System label / Системная метка
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Динамические HTML-теги',
  render: () => ({
    components: { D1TextLabel },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1TextLabel label="Default div label" tag="div"/>
          <D1TextLabel label="Inline span label" tag="span"/>
          <D1TextLabel label="Section heading h2" tag="h2"/>
          <D1TextLabel label="Subheading h3" tag="h3"/>
          <D1TextLabel label="Semantic form label" tag="label" for="sample-input"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-textLabel')
    await expect(items.length).toBe(5)
    await expect(items[0]?.tagName).toBe('DIV')
    await expect(items[1]?.tagName).toBe('SPAN')
    await expect(items[2]?.tagName).toBe('H2')
    await expect(items[3]?.tagName).toBe('H3')
    await expect(items[4]?.tagName).toBe('LABEL')
    await expect(items[4]).toHaveAttribute('for', 'sample-input')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Использование слота',
  render: () => ({
    components: { D1TextLabel },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1TextLabel>
            Rendered via <strong>default</strong> slot with <em>rich markup</em>.
          </D1TextLabel>
          <D1TextLabel label="Prefix label — ">
            <strong>combined slot content</strong>
          </D1TextLabel>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-textLabel')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveTextContent('Rendered via default slot with rich markup.')
    await expect(items[0]?.querySelector('strong')).toBeInTheDocument()
    await expect(items[0]?.querySelector('em')).toBeInTheDocument()
    await expect(items[1]).toHaveTextContent('Prefix label — combined slot content')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Граничные значения, число 0, labelId и реактивное переключение',
  render: () => ({
    components: { D1TextLabel },
    setup() {
      const activeLabel = ref<string | number>('Initial label')
      const activeTag = ref('div')
      const activeId = ref<string | undefined>('custom-label-id')
      const setZero = () => {
        activeLabel.value = 0
      }
      const setEmpty = () => {
        activeLabel.value = ''
      }
      const setHeading = () => {
        activeLabel.value = 'Updated heading'
        activeTag.value = 'h3'
        activeId.value = undefined
      }
      return { activeLabel, activeTag, activeId, setZero, setEmpty, setHeading }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="empty-container">
            <D1TextLabel label=""/>
            <D1TextLabel label="   "/>
          </div>
          <D1TextLabel :label="0" data-testid="static-zero"/>
          <div data-testid="dynamic-container">
            <D1TextLabel
              :label="activeLabel"
              :label-id="activeId"
              :tag="activeTag"
              data-testid="dynamic-label"
            />
          </div>
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="setZero">Set Zero</button>
            <button class="wiki-storybook-button" type="button" @click="setEmpty">Set Empty</button>
            <button class="wiki-storybook-button" type="button" @click="setHeading">Set Heading</button>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('empty-container').querySelectorAll('.d1-textLabel').length).toBe(0)
    await expect(canvas.getByTestId('static-zero')).toHaveTextContent('0')

    const dynamicElement = canvas.getByTestId('dynamic-label')
    await expect(dynamicElement.tagName).toBe('DIV')
    await expect(dynamicElement.id).toBe('custom-label-id')

    await step('Switch to numeric 0', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set Zero' }))
      await expect(canvas.getByTestId('dynamic-label')).toHaveTextContent('0')
    })

    await step('Switch to empty string and verify zero DOM output', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set Empty' }))
      await expect(canvas.getByTestId('dynamic-container').querySelectorAll('.d1-textLabel').length).toBe(0)
    })

    await step('Restore with h3 tag and auto-generated id', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set Heading' }))
      const restored = canvas.getByTestId('dynamic-label')
      await expect(restored.tagName).toBe('H3')
      await expect(restored.id).toBeTruthy()
      await expect(restored.id).not.toBe('custom-label-id')
      await expect(restored).toHaveTextContent('Updated heading')
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Слияние внешних атрибутов, событие клика и expose elementHtml',
  render: () => ({
    components: { D1TextLabel },
    setup() {
      const labelRef = ref<{ elementHtml?: HTMLElement } | null>(null)
      const clickedCount = ref(0)
      const elementSummary = ref('')
      const inspectElement = () => {
        const element = labelRef.value?.elementHtml
        elementSummary.value = element ? element.tagName + '#' + element.id : ''
      }
      return { labelRef, clickedCount, elementSummary, inspectElement }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1TextLabel
            ref="labelRef"
            label="Interactive label"
            label-id="interactive-label-id"
            class="extra-label-class"
            aria-label="Custom interactive label"
            data-testid="label-target"
            @click="clickedCount++"
          />
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="inspectElement">Inspect</button>
            <span data-testid="label-clicks">{{ clickedCount }}</span>
            <span data-testid="label-summary">{{ elementSummary }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const target = canvas.getByTestId('label-target')
    await expect(target).toHaveClass('d1-textLabel')
    await expect(target).toHaveClass('d1-textLabel__label')
    await expect(target).toHaveClass('extra-label-class')
    await expect(target).toHaveAttribute('aria-label', 'Custom interactive label')

    await step('Click target and inspect exposed elementHtml', async () => {
      await userEvent.click(target)
      await expect(canvas.getByTestId('label-clicks')).toHaveTextContent('1')
      await userEvent.click(canvas.getByRole('button', { name: 'Inspect' }))
      await expect(canvas.getByTestId('label-summary')).toHaveTextContent('DIV#interactive-label-id')
    })
  }
}`,...X.parameters?.docs?.source}}}})))()}export{Q as a,q as i,K as n,z as o,J as r,B as s,V as t};