import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,Tn as r,f as i,gn as a,mn as o,s,vn as c,vr as l,y as u,yr as d}from"./iframe-DVSrIVEG.js";import{t as f}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as p,f as m,n as h,o as g,s as _,t as v}from"./wiki-DjMatuzr.js";var y,b,x;function S(){return(S=e((()=>{i(),y=class extends u{constructorItems={};isRender(){return!this.props.clientOnly||this.isMounted.value}},b=class extends s{item;constructor(e,t,n,r=y){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{}}initClasses(){return{main:{}}}initStyles(){return{}}initRender(){if(this.item.isRender())return this.initSlot(`default`)}},x={clientOnly:!0}})))()}var C;function w(){return(w=e((()=>{S(),C={...x}})))()}var T;function E(){return(E=e((()=>{o(),S(),w(),T=c({name:`D1ClientOnly`,inheritAttrs:!1,__name:`D1ClientOnly`,props:r({clientOnly:{type:Boolean}},C),setup(e,{expose:t,emit:n}){let r=n,i=e,o=a(()=>({main:{"d1-clientOnly":!0}})),s=a(()=>({})),c=new b(`d1.clientOnly`,i,{emits:r,classes:o,styles:s}),l=c.render();return t(c.expose()),l}})})))()}var D;function O(){return(O=e((()=>{E(),D=T})))()}var k,A,j,M;function N(){return(N=e((()=>{v(),w(),k=[{name:`clientOnly`,type:`boolean`}],A=[{name:`default`,description:`Default slot rendered on the client side / Слот по умолчанию, рендерящийся на стороне клиента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],j=[],M={component:`ClientOnly`,props:k,slots:A,events:j,defaults:C,wikiDesign:h}})))()}var P;function F(){return(F=e((()=>{m(),g(),N(),P=new p(M.component,M.props,M.defaults,M.wikiDesign,_,f)})))()}var I=t({ClientOnly:()=>V,ClientOnlyTestModes:()=>H,__namedExportsOrder:()=>U,default:()=>B}),L,R,z,B,V,H,U;function W(){return(W=e((()=>{l(),O(),F(),o(),d(),{expect:L,userEvent:R,waitFor:z}=__STORYBOOK_MODULE_TEST__,B={title:`Ui/ClientOnly`,component:D,parameters:{design:`d1`,docs:{description:{component:P.getDescription()}}},argTypes:P.getWiki(),args:P.getValues()},V={render:e=>({components:{D1ClientOnly:D},setup:()=>({args:e}),template:`
      <D1ClientOnly v-bind="args">
      <div data-testid="client-only-default">
        <h4>Client-Side Content</h4>
        <p>This block is only visible when the component is mounted in the browser.</p>
      </div>
    </D1ClientOnly>
    `}),play:async({canvasElement:e})=>{await z(()=>{let t=e.querySelector(`[data-testid="client-only-default"]`);L(t).toBeInTheDocument(),L(t).toHaveTextContent(`Client-Side Content`)})}},H={name:`Тест: переключение clientOnly true/false и пустой слот`,render:()=>({components:{D1ClientOnly:D},setup(){let e=n(!0);return{clientOnly:e,toggleMode:()=>{e.value=!e.value}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <button data-testid="co-toggle" class="wiki-storybook-button" @click="toggleMode">Toggle mode</button>
          <D1ClientOnly :client-only="clientOnly">
            <div data-testid="co-content">Mode: {{ clientOnly }}</div>
          </D1ClientOnly>
          <D1ClientOnly :client-only="false">
            <div data-testid="co-ssr">SSR enabled</div>
          </D1ClientOnly>
          <D1ClientOnly />
        </div>
      
    `}),play:async({canvasElement:e})=>{await z(()=>{L(e.querySelector(`[data-testid="co-content"]`)).toHaveTextContent(`Mode: true`),L(e.querySelector(`[data-testid="co-ssr"]`)).toHaveTextContent(`SSR enabled`)});let t=e.querySelector(`[data-testid="co-toggle"]`);t&&await R.click(t),await L(e.querySelector(`[data-testid="co-content"]`)).toHaveTextContent(`Mode: false`)}},U=[`ClientOnly`,`ClientOnlyTestModes`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ClientOnly },
    setup: () => ({ args }),
    template: \`
      <D1ClientOnly v-bind="args">
      <div data-testid="client-only-default">
        <h4>Client-Side Content</h4>
        <p>This block is only visible when the component is mounted in the browser.</p>
      </div>
    </D1ClientOnly>
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const content = canvasElement.querySelector('[data-testid="client-only-default"]')
      expect(content).toBeInTheDocument()
      expect(content).toHaveTextContent('Client-Side Content')
    })
  }
  // :story-main [!] System label / Системная метка
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Тест: переключение clientOnly true/false и пустой слот',
  render: () => ({
    components: { D1ClientOnly },
    setup() {
      const clientOnly = ref(true)
      const toggleMode = () => {
        clientOnly.value = !clientOnly.value
      }
      return { clientOnly, toggleMode }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <button data-testid="co-toggle" class="wiki-storybook-button" @click="toggleMode">Toggle mode</button>
          <D1ClientOnly :client-only="clientOnly">
            <div data-testid="co-content">Mode: {{ clientOnly }}</div>
          </D1ClientOnly>
          <D1ClientOnly :client-only="false">
            <div data-testid="co-ssr">SSR enabled</div>
          </D1ClientOnly>
          <D1ClientOnly />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      expect(canvasElement.querySelector('[data-testid="co-content"]')).toHaveTextContent('Mode: true')
      expect(canvasElement.querySelector('[data-testid="co-ssr"]')).toHaveTextContent('SSR enabled')
    })
    const toggleButton = canvasElement.querySelector('[data-testid="co-toggle"]')
    if (toggleButton) {
      await userEvent.click(toggleButton)
    }
    await expect(canvasElement.querySelector('[data-testid="co-content"]')).toHaveTextContent('Mode: false')
  }
}`,...H.parameters?.docs?.source}}}})))()}export{F as a,P as i,I as n,W as r,V as t};