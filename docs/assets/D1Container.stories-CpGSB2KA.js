import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,Rn as i,Tn as a,bn as o,f as s,gn as c,mn as l,s as u,vn as d,vr as f,y as p,yr as m}from"./iframe-DVSrIVEG.js";import{t as h}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as g,f as _,n as v,o as y,s as b,t as x}from"./wiki-DjMatuzr.js";import{r as S,t as C}from"./AreaInclude-UtPuWiAk-B9XOYdom.js";import{n as w,t as T}from"./D1Area-P6E07tOr.js";var E,D,O;function k(){return(k=e((()=>{s(),S(),l(),E=class extends p{constructorItems={area:{item:C,parameters:()=>[this.props]}};constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o),this.i(`area`)}},D=class extends u{item;constructor(e,t,n,r=E){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{}}initClasses(){return{main:{}}}initStyles(){return{}}initRender(){let e=[];return this.initSlot(`default`,e),o(`div`,r(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),e)}},O={area:`container`,align:`center`}})))()}var A,j;function M(){return(M=e((()=>{k(),A={align:[`left`,`center`,`right`]},j={...O,align:`center`}})))()}var N;function P(){return(P=e((()=>{l(),s(),k(),M(),N=d({name:`D1Container`,inheritAttrs:!1,__name:`D1Container`,props:a({area:{},align:{}},j),setup(e,{expose:t,emit:r}){let i=r,a=e,o=c(()=>({main:{"d1-container":!0,[`d1-container--align--${a.align}`]:n(A.align,a.align)}})),s=c(()=>({})),l=new D(`d1.container`,a,{emits:i,classes:o,styles:s}),u=l.render();return t(l.expose()),u}})})))()}var F;function I(){return(I=e((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=e((()=>{x(),M(),L=[{name:`align`,type:`string`,option:[`left`,`center`,`right`]},{name:`area`,type:`string`}],R=[{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],z=[],B={component:`Container`,props:L,slots:R,events:z,defaults:j,wikiDesign:v}})))()}var H;function U(){return(U=e((()=>{_(),y(),V(),H=new g(B.component,B.props,B.defaults,B.wikiDesign,b,h)})))()}var W=t({Container:()=>Y,ContainerTestAttrsAndExpose:()=>X,__namedExportsOrder:()=>Z,default:()=>J}),G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{f(),I(),U(),w(),l(),m(),{expect:G,within:K,userEvent:q}=__STORYBOOK_MODULE_TEST__,J={title:`Ui/Container`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},Y={render:e=>({components:{D1Container:F},setup:()=>({args:e}),template:`
      <D1Container v-bind="args">
      <p>
        Container helps keep content readable by limiting line length and controlling side spacing.
      </p>
      <p>
        Use it as a base layout wrapper for page sections, forms, and content blocks.
      </p>
    </D1Container>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-container`);await G(t).toBeInTheDocument(),await G(t).toHaveTextContent(`Container helps keep content readable`)}},X={name:`Тест: Сквозные атрибуты, вложенные контейнеры и expose elementHtml`,render:()=>({components:{D1Container:F,D1Area:T},setup(){let e=i(null),t=i(`uninspected`);return{containerReference:e,tagReport:t,inspectHost:()=>{let n=e.value?.elementHtml;t.value=n?n.tagName.toLowerCase():`undefined`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Container
            ref="containerReference"
            area="outer"
            align="left"
            class="custom-container-class"
            style="--custom-container-marker: 1;"
            aria-label="Primary Container"
            data-testid="container-outer"
          >
            <D1Area>
              <template #outer>
                <span data-testid="outer-area-value">outer</span>
              </template>
            </D1Area>
            <D1Container area="inner" align="right" data-testid="container-inner">
              <D1Area>
                <template #inner>
                  <span data-testid="inner-area-value">inner</span>
                </template>
              </D1Area>
            </D1Container>
          </D1Container>
          <D1Container align="center" data-testid="container-center">
            Center container
          </D1Container>
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="inspectHost">Inspect Host</button>
            <span data-testid="container-tag-report">{{ tagReport }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=K(e),r=e.querySelector(`[data-testid="container-outer"]`),i=e.querySelector(`[data-testid="container-inner"]`),a=e.querySelector(`[data-testid="container-center"]`);await G(r).toHaveClass(`d1-container`),await G(r).toHaveClass(`d1-container--align--left`),await G(r).toHaveClass(`custom-container-class`),await G(r).toHaveAttribute(`aria-label`,`Primary Container`),G(r?.style.getPropertyValue(`--custom-container-marker`).trim()).toBe(`1`),await G(i).toHaveClass(`d1-container--align--right`),await G(a).toHaveClass(`d1-container--align--center`),await G(e.querySelector(`[data-testid="outer-area-value"]`)).toHaveTextContent(`outer`),await G(e.querySelector(`[data-testid="inner-area-value"]`)).toHaveTextContent(`inner`),await t(`Inspect expose().elementHtml`,async()=>{await q.click(n.getByRole(`button`,{name:`Inspect Host`})),await G(e.querySelector(`[data-testid="container-tag-report"]`)).toHaveTextContent(`div`)})}},Z=[`Container`,`ContainerTestAttrsAndExpose`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Container },
    setup: () => ({ args }),
    template: \`
      <D1Container v-bind="args">
      <p>
        Container helps keep content readable by limiting line length and controlling side spacing.
      </p>
      <p>
        Use it as a base layout wrapper for page sections, forms, and content blocks.
      </p>
    </D1Container>
    \`
  }),
  play: async ({ canvasElement }) => {
    const containerElement = canvasElement.querySelector<HTMLElement>('.d1-container')
    await expect(containerElement).toBeInTheDocument()
    await expect(containerElement).toHaveTextContent('Container helps keep content readable')
  }
  // :story-main [!] System label / Системная метка
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Сквозные атрибуты, вложенные контейнеры и expose elementHtml',
  render: () => ({
    components: { D1Container, D1Area },
    setup() {
      const containerReference = ref<{ elementHtml?: HTMLElement } | null>(null)
      const tagReport = ref<string>('uninspected')

      const inspectHost = () => {
        const hostElement = containerReference.value?.elementHtml
        tagReport.value = hostElement ? hostElement.tagName.toLowerCase() : 'undefined'
      }

      return {
        containerReference,
        tagReport,
        inspectHost
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Container
            ref="containerReference"
            area="outer"
            align="left"
            class="custom-container-class"
            style="--custom-container-marker: 1;"
            aria-label="Primary Container"
            data-testid="container-outer"
          >
            <D1Area>
              <template #outer>
                <span data-testid="outer-area-value">outer</span>
              </template>
            </D1Area>
            <D1Container area="inner" align="right" data-testid="container-inner">
              <D1Area>
                <template #inner>
                  <span data-testid="inner-area-value">inner</span>
                </template>
              </D1Area>
            </D1Container>
          </D1Container>
          <D1Container align="center" data-testid="container-center">
            Center container
          </D1Container>
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="inspectHost">Inspect Host</button>
            <span data-testid="container-tag-report">{{ tagReport }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const outerElement = canvasElement.querySelector<HTMLElement>('[data-testid="container-outer"]')
    const innerElement = canvasElement.querySelector<HTMLElement>('[data-testid="container-inner"]')
    const centerElement = canvasElement.querySelector<HTMLElement>('[data-testid="container-center"]')

    await expect(outerElement).toHaveClass('d1-container')
    await expect(outerElement).toHaveClass('d1-container--align--left')
    await expect(outerElement).toHaveClass('custom-container-class')
    await expect(outerElement).toHaveAttribute('aria-label', 'Primary Container')
    expect(outerElement?.style.getPropertyValue('--custom-container-marker').trim()).toBe('1')

    await expect(innerElement).toHaveClass('d1-container--align--right')
    await expect(centerElement).toHaveClass('d1-container--align--center')
    await expect(canvasElement.querySelector('[data-testid="outer-area-value"]')).toHaveTextContent('outer')
    await expect(canvasElement.querySelector('[data-testid="inner-area-value"]')).toHaveTextContent('inner')

    await step('Inspect expose().elementHtml', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Inspect Host' }))
      await expect(canvasElement.querySelector('[data-testid="container-tag-report"]')).toHaveTextContent('div')
    })
  }
}`,...X.parameters?.docs?.source}}}})))()}export{U as a,H as i,W as n,Q as r,Y as t};