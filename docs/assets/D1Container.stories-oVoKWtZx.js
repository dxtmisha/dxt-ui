import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Pr as h,V,Vn as a,Yn as x,b,dr as c,fr as l,i,or as v,rr as y,vi as p,yi as m}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n,r as _}from"./AreaInclude-BNP5c6tu-UBPrmDSV.js";import{d,f,n as S,o,s,t as C}from"./wiki-DYkaeY2K.js";import{n as w,t as T}from"./D1Area-CYbLM8Mp.js";var E,D,g;function k(){return(k=e((()=>{b(),n(),a(),E=class extends i{constructorItems={area:{item:_,parameters:()=>[this.props]}};constructor(e,r,O,h,V,a,x){super(e,r,O,h,V,a,x),this.i(`area`)}},D=class extends O{item;constructor(e,r,O,h=E){super(e,r,O),this.item=this.createLogic(h)}initClasses(){return{main:{}}}initRender(){let e=[];return this.initSlot(`default`,e),v(`div`,l(this.getAttrs(),this.getRootBindings()),e)}},g={area:`container`,align:`center`}})))()}var A,j;function M(){return(M=e((()=>{k(),A={align:[`left`,`center`,`right`]},j={...g,align:`center`}})))()}var N;function P(){return(P=e((()=>{a(),b(),k(),M(),N=y({name:`D1Container`,inheritAttrs:!1,__name:`D1Container`,props:c({area:{},align:{}},j),setup(e,{expose:r,emit:O}){let h=e,a=x(()=>({main:{"d1-container":!0,[`d1-container--align--${h.align}`]:V(A.align,h.align)}})),b=x(()=>({})),c=new D(`d1.container`,h,{emits:O,classes:a,styles:b}),l=c.render();return r(c.expose()),l}})})))()}var F;function I(){return(I=e((()=>{P(),F=N})))()}var L,R,z,B;function u(){return(u=e((()=>{C(),M(),L=[{name:`align`,type:`string`,option:[`left`,`center`,`right`]},{name:`area`,type:`string`}],R=[{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],z=[],B={component:`Container`,props:L,slots:R,events:z,defaults:j,wikiDesign:S}})))()}var H;function U(){return(U=e((()=>{f(),o(),u(),H=new d(B.component,B.props,B.defaults,B.wikiDesign,s,t)})))()}var W=r({Container:()=>Y,ContainerTestAttrsAndExpose:()=>X,__namedExportsOrder:()=>Z,default:()=>J}),G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{p(),I(),U(),w(),a(),m(),{expect:G,within:K,userEvent:q}=__STORYBOOK_MODULE_TEST__,J={title:`Ui/Container`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},Y={render:e=>({components:{D1Container:F},setup:()=>({args:e}),template:`
      <D1Container v-bind="args">
      <p>
        Container helps keep content readable by limiting line length and controlling side spacing.
      </p>
      <p>
        Use it as a base layout wrapper for page sections, forms, and content blocks.
      </p>
    </D1Container>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-container`);await G(r).toBeInTheDocument(),await G(r).toHaveTextContent(`Container helps keep content readable`)}},X={name:`Тест: Сквозные атрибуты, вложенные контейнеры и expose elementHtml`,render:()=>({components:{D1Container:F,D1Area:T},setup(){let e=h(null),r=h(`uninspected`);return{containerReference:e,tagReport:r,inspectHost:()=>{let O=e.value?.elementHtml;r.value=O?O.tagName.toLowerCase():`undefined`}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:r})=>{let O=K(e),h=e.querySelector(`[data-testid="container-outer"]`),V=e.querySelector(`[data-testid="container-inner"]`),a=e.querySelector(`[data-testid="container-center"]`);await G(h).toHaveClass(`d1-container`),await G(h).toHaveClass(`d1-container--align--left`),await G(h).toHaveClass(`custom-container-class`),await G(h).toHaveAttribute(`aria-label`,`Primary Container`),G(h?.style.getPropertyValue(`--custom-container-marker`).trim()).toBe(`1`),await G(V).toHaveClass(`d1-container--align--right`),await G(a).toHaveClass(`d1-container--align--center`),await G(e.querySelector(`[data-testid="outer-area-value"]`)).toHaveTextContent(`outer`),await G(e.querySelector(`[data-testid="inner-area-value"]`)).toHaveTextContent(`inner`),await r(`Inspect expose().elementHtml`,async()=>{await q.click(O.getByRole(`button`,{name:`Inspect Host`})),await G(e.querySelector(`[data-testid="container-tag-report"]`)).toHaveTextContent(`div`)})}},Z=[`Container`,`ContainerTestAttrsAndExpose`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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