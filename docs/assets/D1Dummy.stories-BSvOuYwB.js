import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,Rn as i,Tn as a,bn as o,f as s,gn as c,mn as l,s as u,vn as d,vr as f,y as p,yr as m}from"./iframe-DVSrIVEG.js";import{t as h}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as g,f as _,n as v,o as y,s as b,t as x}from"./wiki-DjMatuzr.js";var S,C,w;function T(){return(T=e((()=>{s(),l(),S=class extends p{constructorItems={}},C=class extends u{item;constructor(e,t,n,r=S){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initClasses(){return{main:{}}}initExpose(){return{}}initRender(){return o(`div`,r(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),this.initSlot(`default`))}initStyles(){return{}}},w={}})))()}var E,D;function O(){return(O=e((()=>{T(),E={size:[`x`,`xs`,`sm`,`md`,`lg`,`xl`,`2xl`,`3xl`,`4xl`,`5xl`],palette:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},D={...w,size:`md`}})))()}var k;function A(){return(A=e((()=>{l(),s(),T(),O(),k=d({name:`D1Dummy`,inheritAttrs:!1,__name:`D1Dummy`,props:a({size:{},palette:{}},D),setup(e,{expose:t,emit:r}){let i=r,a=e,o=c(()=>({main:{"d1-dummy":!0,[`d1-dummy--size--${a.size}`]:n(E.size,a.size),[`d1-palette d1-palette--${a.palette}`]:n(E.palette,a.palette)}})),s=c(()=>({})),l=new C(`d1.dummy`,a,{emits:i,classes:o,styles:s}),u=l.render();return t(l.expose()),u}})})))()}var j;function M(){return(M=e((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=e((()=>{x(),O(),N=[{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`size`,type:`string`,option:[`x`,`xs`,`sm`,`md`,`lg`,`xl`,`2xl`,`3xl`,`4xl`,`5xl`]}],P=[{name:`default`,description:`Default slot for the component / Слот по умолчанию для компонента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],F=[],I={component:`Dummy`,props:N,slots:P,events:F,defaults:D,wikiDesign:v}})))()}var R;function z(){return(z=e((()=>{_(),y(),L(),R=new g(I.component,I.props,I.defaults,I.wikiDesign,b,h)})))()}var B=t({Dummy:()=>G,DummySlot:()=>K,DummyTestAttrsAndExpose:()=>q,__namedExportsOrder:()=>J,default:()=>W}),V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{f(),M(),z(),l(),m(),{expect:V,within:H,userEvent:U}=__STORYBOOK_MODULE_TEST__,W={title:`Ui/Dummy`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},G={render:e=>({components:{D1Dummy:j},setup:()=>({args:e}),template:`
      <D1Dummy v-bind="args">Placeholder</D1Dummy>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-dummy`);await V(t).toBeInTheDocument(),await V(t?.tagName).toBe(`DIV`),await V(t).toHaveTextContent(`Placeholder`)}},K={name:`Использование слота`,render:()=>({components:{D1Dummy:j},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Dummy>
            <span>Custom placeholder slot content</span>
          </D1Dummy>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e),n=e.querySelector(`.d1-dummy`);await V(n).toBeInTheDocument(),await V(t.getByText(`Custom placeholder slot content`)).toBeInTheDocument()}},q={name:`Тест: Слияние внешних атрибутов, событие клика и expose elementHtml`,render:()=>({components:{D1Dummy:j},setup(){let e=i(null),t=i(0),n=i(``);return{dummyRef:e,clickedCount:t,tagName:n,inspectElement:()=>{n.value=e.value?.elementHtml?.tagName??``}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Dummy
            ref="dummyRef"
            class="extra-dummy-class"
            data-testid="dummy-target"
            @click="clickedCount++"
          >
            Interactive dummy
          </D1Dummy>
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="inspectElement">Inspect</button>
            <span data-testid="dummy-clicks">{{ clickedCount }}</span>
            <span data-testid="dummy-tag">{{ tagName }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=H(e),r=n.getByTestId(`dummy-target`);await V(r).toHaveClass(`d1-dummy`),await V(r).toHaveClass(`extra-dummy-class`),await t(`Click dummy and inspect exposed elementHtml`,async()=>{await U.click(r),await V(n.getByTestId(`dummy-clicks`)).toHaveTextContent(`1`),await U.click(n.getByRole(`button`,{name:`Inspect`})),await V(n.getByTestId(`dummy-tag`)).toHaveTextContent(`DIV`)})}},J=[`Dummy`,`DummySlot`,`DummyTestAttrsAndExpose`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Dummy },
    setup: () => ({ args }),
    template: \`
      <D1Dummy v-bind="args">Placeholder</D1Dummy>
    \`
  }),
  play: async ({ canvasElement }) => {
    const dummy = canvasElement.querySelector('.d1-dummy')
    await expect(dummy).toBeInTheDocument()
    await expect(dummy?.tagName).toBe('DIV')
    await expect(dummy).toHaveTextContent('Placeholder')
  }
  // :story-main [!] System label / Системная метка
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Использование слота',
  render: () => ({
    components: { D1Dummy },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Dummy>
            <span>Custom placeholder slot content</span>
          </D1Dummy>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dummy = canvasElement.querySelector('.d1-dummy')
    await expect(dummy).toBeInTheDocument()
    await expect(canvas.getByText('Custom placeholder slot content')).toBeInTheDocument()
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Слияние внешних атрибутов, событие клика и expose elementHtml',
  render: () => ({
    components: { D1Dummy },
    setup() {
      const dummyRef = ref<{ elementHtml?: HTMLElement } | null>(null)
      const clickedCount = ref(0)
      const tagName = ref('')
      const inspectElement = () => {
        tagName.value = dummyRef.value?.elementHtml?.tagName ?? ''
      }
      return { dummyRef, clickedCount, tagName, inspectElement }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Dummy
            ref="dummyRef"
            class="extra-dummy-class"
            data-testid="dummy-target"
            @click="clickedCount++"
          >
            Interactive dummy
          </D1Dummy>
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="inspectElement">Inspect</button>
            <span data-testid="dummy-clicks">{{ clickedCount }}</span>
            <span data-testid="dummy-tag">{{ tagName }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const dummy = canvas.getByTestId('dummy-target')
    await expect(dummy).toHaveClass('d1-dummy')
    await expect(dummy).toHaveClass('extra-dummy-class')

    await step('Click dummy and inspect exposed elementHtml', async () => {
      await userEvent.click(dummy)
      await expect(canvas.getByTestId('dummy-clicks')).toHaveTextContent('1')
      await userEvent.click(canvas.getByRole('button', { name: 'Inspect' }))
      await expect(canvas.getByTestId('dummy-tag')).toHaveTextContent('DIV')
    })
  }
}`,...q.parameters?.docs?.source}}}})))()}export{R as a,Y as i,G as n,z as o,K as r,B as t};