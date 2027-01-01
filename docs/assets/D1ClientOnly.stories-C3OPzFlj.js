import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Pr as m,Vn as c,Yn as a,b,dr as _,i,rr as l,vi as u,yi as p}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n,o,s,t as v}from"./wiki-DYkaeY2K.js";var y,g,x;function S(){return(S=e((()=>{b(),y=class extends i{constructorItems={};isRender(){return!this.props.clientOnly||this.isMounted.value}},g=class extends O{item;constructor(e,r,O,m=y){super(e,r,O),this.item=this.createLogic(m)}initClasses(){return{main:{}}}initRender(){if(this.item.isRender())return this.initSlot(`default`)}},x={clientOnly:!0}})))()}var C;function w(){return(w=e((()=>{S(),C={...x}})))()}var T;function E(){return(E=e((()=>{c(),S(),w(),T=l({name:`D1ClientOnly`,inheritAttrs:!1,__name:`D1ClientOnly`,props:_({clientOnly:{type:Boolean}},C),setup(e,{expose:r,emit:O}){let m=a(()=>({main:{"d1-clientOnly":!0}})),c=a(()=>({})),b=new g(`d1.clientOnly`,e,{emits:O,classes:m,styles:c}),_=b.render();return r(b.expose()),_}})})))()}var D;function h(){return(h=e((()=>{E(),D=T})))()}var k,A,j,M;function N(){return(N=e((()=>{v(),w(),k=[{name:`clientOnly`,type:`boolean`}],A=[{name:`default`,description:`Default slot rendered on the client side / Слот по умолчанию, рендерящийся на стороне клиента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],j=[],M={component:`ClientOnly`,props:k,slots:A,events:j,defaults:C,wikiDesign:n}})))()}var P;function F(){return(F=e((()=>{f(),o(),N(),P=new d(M.component,M.props,M.defaults,M.wikiDesign,s,t)})))()}var I=r({ClientOnly:()=>V,ClientOnlyTestModes:()=>H,__namedExportsOrder:()=>U,default:()=>B}),L,R,z,B,V,H,U;function W(){return(W=e((()=>{u(),h(),F(),c(),p(),{expect:L,userEvent:R,waitFor:z}=__STORYBOOK_MODULE_TEST__,B={title:`Ui/ClientOnly`,component:D,parameters:{design:`d1`,docs:{description:{component:P.getDescription()}}},argTypes:P.getWiki(),args:P.getValues()},V={render:e=>({components:{D1ClientOnly:D},setup:()=>({args:e}),template:`
      <D1ClientOnly v-bind="args">
      <div data-testid="client-only-default">
        <h4>Client-Side Content</h4>
        <p>This block is only visible when the component is mounted in the browser.</p>
      </div>
    </D1ClientOnly>
    `}),play:async({canvasElement:e})=>{await z(()=>{let r=e.querySelector(`[data-testid="client-only-default"]`);L(r).toBeInTheDocument(),L(r).toHaveTextContent(`Client-Side Content`)})}},H={name:`Тест: переключение clientOnly true/false и пустой слот`,render:()=>({components:{D1ClientOnly:D},setup(){let e=m(!0);return{clientOnly:e,toggleMode:()=>{e.value=!e.value}}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{await z(()=>{L(e.querySelector(`[data-testid="co-content"]`)).toHaveTextContent(`Mode: true`),L(e.querySelector(`[data-testid="co-ssr"]`)).toHaveTextContent(`SSR enabled`)});let r=e.querySelector(`[data-testid="co-toggle"]`);r&&await R.click(r),await L(e.querySelector(`[data-testid="co-content"]`)).toHaveTextContent(`Mode: false`)}},U=[`ClientOnly`,`ClientOnlyTestModes`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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