import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Pr as x,V,Vn as a,Yn as y,b,dr as c,fr as l,i,or as g,rr as _,vi as p,yi as m}from"./iframe-BzIxgMt0.js";import{n as h}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as v,o,s,t}from"./wiki-B-HQl-Q9.js";var S,C,w;function T(){return(T=n((()=>{b(),a(),S=class extends i{constructorItems={}},C=class extends O{item;constructor(n,r,O,x=S){super(n,r,O),this.item=this.createLogic(x)}initClasses(){return{main:{}}}initRender(){return g(`div`,l(this.getAttrs(),this.getRootBindings()),this.initSlot(`default`))}},w={}})))()}var E,D;function e(){return(e=n((()=>{T(),E={size:[`x`,`xs`,`sm`,`md`,`lg`,`xl`,`2xl`,`3xl`,`4xl`,`5xl`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},D={...w,size:`md`}})))()}var k;function A(){return(A=n((()=>{a(),b(),T(),e(),k=_({name:`D1Dummy`,inheritAttrs:!1,__name:`D1Dummy`,props:c({size:{},palette:{}},D),setup(n,{expose:r,emit:O}){let x=n,a=y(()=>({main:{"d1-dummy":!0,[`d1-dummy--size--${x.size}`]:V(E.size,x.size),[`d1-palette d1-palette--${x.palette}`]:V(E.palette,x.palette)}})),b=y(()=>({})),c=new C(`d1.dummy`,x,{emits:O,classes:a,styles:b}),l=c.render();return r(c.expose()),l}})})))()}var j;function M(){return(M=n((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=n((()=>{t(),e(),N=[{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`size`,type:`string`,option:[`x`,`xs`,`sm`,`md`,`lg`,`xl`,`2xl`,`3xl`,`4xl`,`5xl`]}],P=[{name:`default`,description:`Default slot for the component / Слот по умолчанию для компонента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],F=[],I={component:`Dummy`,props:N,slots:P,events:F,defaults:D,wikiDesign:v}})))()}var R;function z(){return(z=n((()=>{f(),o(),L(),R=new d(I.component,I.props,I.defaults,I.wikiDesign,s,h)})))()}var B=r({Dummy:()=>G,DummySlot:()=>K,DummyTestAttrsAndExpose:()=>q,__namedExportsOrder:()=>J,default:()=>W}),u,H,U,W,G,K,q,J;function Y(){return(Y=n((()=>{p(),M(),z(),a(),m(),{expect:u,within:H,userEvent:U}=__STORYBOOK_MODULE_TEST__,W={title:`Ui/Dummy`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},G={render:n=>({components:{D1Dummy:j},setup:()=>({args:n}),template:`
      <D1Dummy v-bind="args">Placeholder</D1Dummy>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-dummy`);await u(r).toBeInTheDocument(),await u(r?.tagName).toBe(`DIV`),await u(r).toHaveTextContent(`Placeholder`)}},K={name:`Использование слота`,render:()=>({components:{D1Dummy:j},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Dummy>
            <span>Custom placeholder slot content</span>
          </D1Dummy>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=H(n),O=n.querySelector(`.d1-dummy`);await u(O).toBeInTheDocument(),await u(r.getByText(`Custom placeholder slot content`)).toBeInTheDocument()}},q={name:`Тест: Слияние внешних атрибутов, событие клика и expose elementHtml`,render:()=>({components:{D1Dummy:j},setup(){let n=x(null),r=x(0),O=x(``);return{dummyRef:n,clickedCount:r,tagName:O,inspectElement:()=>{O.value=n.value?.elementHtml?.tagName??``}}},template:`
        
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
      
    `}),play:async({canvasElement:n,step:r})=>{let O=H(n),x=O.getByTestId(`dummy-target`);await u(x).toHaveClass(`d1-dummy`),await u(x).toHaveClass(`extra-dummy-class`),await r(`Click dummy and inspect exposed elementHtml`,async()=>{await U.click(x),await u(O.getByTestId(`dummy-clicks`)).toHaveTextContent(`1`),await U.click(O.getByRole(`button`,{name:`Inspect`})),await u(O.getByTestId(`dummy-tag`)).toHaveTextContent(`DIV`)})}},J=[`Dummy`,`DummySlot`,`DummyTestAttrsAndExpose`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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