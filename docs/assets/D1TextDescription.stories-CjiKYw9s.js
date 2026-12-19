import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,Hn as i,Rn as a,Tn as o,f as s,gn as c,mn as l,s as u,vn as d,vr as f,y as p,yr as m}from"./iframe-DVSrIVEG.js";import{t as h}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as g,t as _}from"./DescriptionInclude-QkwIdXye-C_bXA2Pl.js";import{d as v,f as y,n as b,o as x,s as S,t as C}from"./wiki-DjMatuzr.js";var w,T,E;function D(){return(D=e((()=>{l(),s(),_(),w=class extends p{constructorItems={description:{item:g,canCreate:()=>g.is(this.props,this.slots),parameters:()=>[this.props,this.naming,this.slots,void 0,i(this.props,`tag`)]}}},T=class extends u{item;constructor(e,t,n,r=w){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initClasses(){return{main:{},description:this.naming.getSubClass(`description`)}}initExpose(){return{}}initRender(){return this.item.callInstance(`description`,e=>e.render(void 0,r(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value})),[])}initStyles(){return{}}},E={tag:`div`}})))()}var O,k;function A(){return(A=e((()=>{D(),O={size:[`xs`,`sm`,`md`]},k={...E,size:`md`}})))()}var j;function M(){return(M=e((()=>{l(),s(),D(),A(),j=d({name:`D1TextDescription`,inheritAttrs:!1,__name:`D1TextDescription`,props:o({description:{},descriptionId:{},tag:{},size:{}},k),setup(e,{expose:t,emit:r}){let i=r,a=e,o=c(()=>({main:{"d1-textDescription":!0,[`d1-textDescription--size--${a.size}`]:n(O.size,a.size)}})),s=c(()=>({})),l=new T(`d1.textDescription`,a,{emits:i,classes:o,styles:s}),u=l.render();return t(l.expose()),u}})})))()}var N;function P(){return(P=e((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=e((()=>{C(),A(),F=[{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`size`,type:`string`,option:[`xs`,`sm`,`md`]},{name:`tag`,type:`string`}],I=[{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],L=[],R={component:`TextDescription`,props:F,slots:I,events:L,defaults:k,wikiDesign:b}})))()}var B;function V(){return(V=e((()=>{y(),x(),z(),B=new v(R.component,R.props,R.defaults,R.wikiDesign,S,h)})))()}var H=t({TextDescription:()=>q,TextDescriptionSlot:()=>Y,TextDescriptionTags:()=>J,TextDescriptionTestAttrsAndExpose:()=>Z,TextDescriptionTestBoundariesAndIds:()=>X,__namedExportsOrder:()=>Q,default:()=>K}),U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),P(),V(),l(),m(),{expect:U,within:W,userEvent:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/TextDescription`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},q={render:e=>({components:{D1TextDescription:N},setup:()=>({args:e}),template:`
      <D1TextDescription v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-textDescription`);await U(t).toBeInTheDocument(),await U(t).toHaveClass(`d1-textDescription__description`)}},J={name:`Динамические HTML-теги`,render:()=>({components:{D1TextDescription:N},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1TextDescription description="Default div description" tag="div"/>
          <D1TextDescription description="Semantic paragraph description" tag="p"/>
          <D1TextDescription description="Inline span description" tag="span"/>
          <D1TextDescription description="Compact small footnote" tag="small"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-textDescription`);await U(t.length).toBe(4),await U(t[0]?.tagName).toBe(`DIV`),await U(t[1]?.tagName).toBe(`P`),await U(t[2]?.tagName).toBe(`SPAN`),await U(t[3]?.tagName).toBe(`SMALL`)}},Y={name:`Использование слота`,render:()=>({components:{D1TextDescription:N},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-textDescription`);await U(t.length).toBe(2),await U(t[0]).toHaveTextContent(`Rendered via description slot with rich markup.`),await U(t[0]?.querySelector(`strong`)).toBeInTheDocument(),await U(t[0]?.querySelector(`em`)).toBeInTheDocument(),await U(t[1]).toHaveTextContent(`Prefix text — combined slot content`)}},X={name:`Тест: Граничные значения, число 0, descriptionId и реактивное переключение`,render:()=>({components:{D1TextDescription:N},setup(){let e=a(`Initial description`),t=a(`div`),n=a(`custom-description-id`);return{activeDescription:e,activeTag:t,activeId:n,setZero:()=>{e.value=0},setEmpty:()=>{e.value=``},setParagraph:()=>{e.value=`Updated paragraph`,t.value=`p`,n.value=void 0}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=W(e);await U(n.getByTestId(`empty-container`).querySelectorAll(`.d1-textDescription`).length).toBe(0),await U(n.getByTestId(`static-zero`)).toHaveTextContent(`0`);let r=n.getByTestId(`dynamic-description`);await U(r.tagName).toBe(`DIV`),await U(r.id).toBe(`custom-description-id`),await t(`Switch to numeric 0`,async()=>{await G.click(n.getByRole(`button`,{name:`Set Zero`})),await U(n.getByTestId(`dynamic-description`)).toHaveTextContent(`0`)}),await t(`Switch to empty string and verify zero DOM output`,async()=>{await G.click(n.getByRole(`button`,{name:`Set Empty`})),await U(n.getByTestId(`dynamic-container`).querySelectorAll(`.d1-textDescription`).length).toBe(0)}),await t(`Restore with paragraph tag and auto-generated id`,async()=>{await G.click(n.getByRole(`button`,{name:`Set Paragraph`}));let e=n.getByTestId(`dynamic-description`);await U(e.tagName).toBe(`P`),await U(e.id).toBeTruthy(),await U(e.id).not.toBe(`custom-description-id`),await U(e).toHaveTextContent(`Updated paragraph`)})}},Z={name:`Тест: Слияние внешних атрибутов, событие клика и expose elementHtml`,render:()=>({components:{D1TextDescription:N},setup(){let e=a(null),t=a(0),n=a(``);return{descriptionRef:e,clickedCount:t,elementSummary:n,inspectElement:()=>{let t=e.value?.elementHtml;n.value=t?t.tagName+`#`+t.id:``}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=W(e),r=n.getByTestId(`description-target`);await U(r).toHaveClass(`d1-textDescription`),await U(r).toHaveClass(`d1-textDescription__description`),await U(r).toHaveClass(`extra-description-class`),await U(r).toHaveAttribute(`role`,`note`),await U(r).toHaveAttribute(`aria-live`,`polite`),await t(`Click target and inspect exposed elementHtml`,async()=>{await G.click(r),await U(n.getByTestId(`description-clicks`)).toHaveTextContent(`1`),await G.click(n.getByRole(`button`,{name:`Inspect`})),await U(n.getByTestId(`description-summary`)).toHaveTextContent(`DIV#interactive-desc-id`)})}},Q=[`TextDescription`,`TextDescriptionTags`,`TextDescriptionSlot`,`TextDescriptionTestBoundariesAndIds`,`TextDescriptionTestAttrsAndExpose`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,J as i,q as n,B as o,Y as r,V as s,H as t};