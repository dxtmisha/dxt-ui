import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as m,Yn as i,dr as a,rr as g,vi as _,yi as c}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as u,r as p,t}from"./pageMain-DmZz68Wu.js";import{d,f,n as h,o,s,t as v}from"./wiki-B-HQl-Q9.js";import{n as y,t as b}from"./D1Area-CSJomJer.js";var x;function S(){return(S=e((()=>{u(),x={...t}})))()}var C;function w(){return(w=e((()=>{m(),u(),S(),C=g({name:`D1PageMain`,inheritAttrs:!1,__name:`D1PageMain`,props:a({area:{},tag:{}},x),setup(e,{expose:r,emit:l}){let m=i(()=>({main:{"d1-pageMain":!0}})),a=i(()=>({})),g=new p(`d1.pageMain`,e,{emits:l,classes:m,styles:a}),_=g.render();return r(g.expose()),_}})})))()}var T;function E(){return(E=e((()=>{w(),T=C})))()}var D,O,k,A;function j(){return(j=e((()=>{v(),S(),D=[{name:`area`,type:`string`},{name:`tag`,type:`string`}],O=[{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],k=[],A={component:`PageMain`,props:D,slots:O,events:k,defaults:x,wikiDesign:h}})))()}var M;function N(){return(N=e((()=>{f(),o(),j(),M=new d(A.component,A.props,A.defaults,A.wikiDesign,s,n)})))()}var P=r({PageMain:()=>B,PageMainTestTagAreaAndExpose:()=>V,__namedExportsOrder:()=>H,default:()=>z}),F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{_(),E(),N(),y(),m(),c(),{expect:F,within:I,userEvent:L,waitFor:R}=__STORYBOOK_MODULE_TEST__,z={title:`Ui/PageMain`,component:T,parameters:{design:`d1`,docs:{description:{component:M.getDescription()}}},argTypes:M.getWiki(),args:M.getValues()},B={render:e=>({components:{D1PageMain:T},setup:()=>({args:e}),template:`
      <D1PageMain v-bind="args">
      <p>
        PageMain wraps primary page content inside a semantic main landmark with consistent global paddings and vertical gap.
      </p>
      <p>
        Use it when you need clean layout spacing without Page header or block chrome.
      </p>
    </D1PageMain>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-pageMain`);await F(r).toBeInTheDocument(),await F(r?.tagName).toBe(`MAIN`),await F(r).toHaveTextContent(`PageMain wraps primary page content`)}},V={name:`Тест: Пользовательский тег, контекст area, сквозные атрибуты и expose elementHtml`,render:()=>({components:{D1PageMain:T,D1Area:b},setup(){let e=l(null),r=l(`main`),m=l(`page`),i=l(`uninspected`);return{pageMainReference:e,currentTag:r,currentArea:m,tagReport:i,switchToSection:()=>{r.value=`section`,m.value=`content`},inspectHost:()=>{let r=e.value?.elementHtml;i.value=r?r.tagName.toLowerCase():`undefined`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1PageMain
            ref="pageMainReference"
            :tag="currentTag"
            :area="currentArea"
            class="custom-page-main-class"
            style="--custom-page-main-marker: 1;"
            aria-label="Primary Page Main"
            data-testid="page-main-primary"
          >
            <D1Area>
              <template #page>
                <span data-testid="page-main-area-value">page</span>
              </template>
              <template #content>
                <span data-testid="page-main-area-value">content</span>
              </template>
            </D1Area>
          </D1PageMain>
          <D1PageMain
            tag="div"
            area="secondary"
            data-testid="page-main-secondary"
          >
            <D1Area>
              <template #secondary>
                <span data-testid="page-main-secondary-area">secondary</span>
              </template>
            </D1Area>
          </D1PageMain>
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="switchToSection">Switch Tag and Area</button>
            <button type="button" class="wiki-storybook-button" @click="inspectHost">Inspect Host</button>
            <span data-testid="page-main-tag-report">{{ tagReport }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let l=I(e),m=e.querySelector(`[data-testid="page-main-primary"]`),i=e.querySelector(`[data-testid="page-main-secondary"]`);await F(m).toHaveClass(`d1-pageMain`),await F(m).toHaveClass(`custom-page-main-class`),await F(m).toHaveAttribute(`aria-label`,`Primary Page Main`),await F(m?.tagName).toBe(`MAIN`),await F(m?.style.getPropertyValue(`--custom-page-main-marker`).trim()).toBe(`1`),await F(e.querySelector(`[data-testid="page-main-area-value"]`)).toHaveTextContent(`page`),await F(i?.tagName).toBe(`DIV`),await F(e.querySelector(`[data-testid="page-main-secondary-area"]`)).toHaveTextContent(`secondary`),await r(`Inspect initial expose().elementHtml`,async()=>{await L.click(l.getByRole(`button`,{name:`Inspect Host`})),await F(e.querySelector(`[data-testid="page-main-tag-report"]`)).toHaveTextContent(`main`)}),await r(`Switch tag and area reactively`,async()=>{await L.click(l.getByRole(`button`,{name:`Switch Tag and Area`})),await R(async()=>{let r=e.querySelector(`[data-testid="page-main-primary"]`);await F(r?.tagName).toBe(`SECTION`),await F(e.querySelector(`[data-testid="page-main-area-value"]`)).toHaveTextContent(`content`)}),await L.click(l.getByRole(`button`,{name:`Inspect Host`})),await F(e.querySelector(`[data-testid="page-main-tag-report"]`)).toHaveTextContent(`section`)})}},H=[`PageMain`,`PageMainTestTagAreaAndExpose`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1PageMain },
    setup: () => ({ args }),
    template: \`
      <D1PageMain v-bind="args">
      <p>
        PageMain wraps primary page content inside a semantic main landmark with consistent global paddings and vertical gap.
      </p>
      <p>
        Use it when you need clean layout spacing without Page header or block chrome.
      </p>
    </D1PageMain>
    \`
  }),
  play: async ({ canvasElement }) => {
    const pageMainElement = canvasElement.querySelector<HTMLElement>('.d1-pageMain')
    await expect(pageMainElement).toBeInTheDocument()
    await expect(pageMainElement?.tagName).toBe('MAIN')
    await expect(pageMainElement).toHaveTextContent('PageMain wraps primary page content')
  }
  // :story-main [!] System label / Системная метка
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пользовательский тег, контекст area, сквозные атрибуты и expose elementHtml',
  render: () => ({
    components: { D1PageMain, D1Area },
    setup() {
      const pageMainReference = ref<{ elementHtml?: HTMLElement } | null>(null)
      const currentTag = ref<string>('main')
      const currentArea = ref<string>('page')
      const tagReport = ref<string>('uninspected')

      const switchToSection = () => {
        currentTag.value = 'section'
        currentArea.value = 'content'
      }

      const inspectHost = () => {
        const hostElement = pageMainReference.value?.elementHtml
        tagReport.value = hostElement ? hostElement.tagName.toLowerCase() : 'undefined'
      }

      return {
        pageMainReference,
        currentTag,
        currentArea,
        tagReport,
        switchToSection,
        inspectHost
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1PageMain
            ref="pageMainReference"
            :tag="currentTag"
            :area="currentArea"
            class="custom-page-main-class"
            style="--custom-page-main-marker: 1;"
            aria-label="Primary Page Main"
            data-testid="page-main-primary"
          >
            <D1Area>
              <template #page>
                <span data-testid="page-main-area-value">page</span>
              </template>
              <template #content>
                <span data-testid="page-main-area-value">content</span>
              </template>
            </D1Area>
          </D1PageMain>
          <D1PageMain
            tag="div"
            area="secondary"
            data-testid="page-main-secondary"
          >
            <D1Area>
              <template #secondary>
                <span data-testid="page-main-secondary-area">secondary</span>
              </template>
            </D1Area>
          </D1PageMain>
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="switchToSection">Switch Tag and Area</button>
            <button type="button" class="wiki-storybook-button" @click="inspectHost">Inspect Host</button>
            <span data-testid="page-main-tag-report">{{ tagReport }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const primaryElement = canvasElement.querySelector<HTMLElement>('[data-testid="page-main-primary"]')
    const secondaryElement = canvasElement.querySelector<HTMLElement>('[data-testid="page-main-secondary"]')

    await expect(primaryElement).toHaveClass('d1-pageMain')
    await expect(primaryElement).toHaveClass('custom-page-main-class')
    await expect(primaryElement).toHaveAttribute('aria-label', 'Primary Page Main')
    await expect(primaryElement?.tagName).toBe('MAIN')
    await expect(primaryElement?.style.getPropertyValue('--custom-page-main-marker').trim()).toBe('1')
    await expect(canvasElement.querySelector('[data-testid="page-main-area-value"]')).toHaveTextContent('page')

    await expect(secondaryElement?.tagName).toBe('DIV')
    await expect(canvasElement.querySelector('[data-testid="page-main-secondary-area"]')).toHaveTextContent('secondary')

    await step('Inspect initial expose().elementHtml', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Inspect Host' }))
      await expect(canvasElement.querySelector('[data-testid="page-main-tag-report"]')).toHaveTextContent('main')
    })

    await step('Switch tag and area reactively', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Switch Tag and Area' }))
      await waitFor(async () => {
        const updatedElement = canvasElement.querySelector<HTMLElement>('[data-testid="page-main-primary"]')
        await expect(updatedElement?.tagName).toBe('SECTION')
        await expect(canvasElement.querySelector('[data-testid="page-main-area-value"]')).toHaveTextContent('content')
      })
      await userEvent.click(canvas.getByRole('button', { name: 'Inspect Host' }))
      await expect(canvasElement.querySelector('[data-testid="page-main-tag-report"]')).toHaveTextContent('section')
    })
  }
}`,...V.parameters?.docs?.source}}}})))()}export{N as a,M as i,B as n,U as r,P as t};