import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{En as n,Tn as r,bn as i,f as a,gn as o,mn as s,s as c,vn as l,vr as u,y as d,yr as f}from"./iframe-DVSrIVEG.js";import{t as p}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as m,f as h,n as g,o as _,s as v,t as y}from"./wiki-DjMatuzr.js";var b,x,S;function C(){return(C=e((()=>{a(),s(),b=class extends d{constructorItems={};get tag(){return this.props.tag?.trim()||`div`}},x=class extends c{item;constructor(e,t,n,r=b){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{}}initClasses(){return{main:{}}}initStyles(){return{}}initRender(){return i(this.item.tag,n(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),this.initSlot(`default`))}},S={tag:`div`}})))()}var w;function T(){return(T=e((()=>{C(),w={...S}})))()}var E;function D(){return(D=e((()=>{s(),C(),T(),E=l({name:`D1Bleed`,inheritAttrs:!1,__name:`D1Bleed`,props:r({tag:{}},w),setup(e,{expose:t,emit:n}){let r=n,i=e,a=o(()=>({main:{"d1-bleed":!0}})),s=o(()=>({})),c=new x(`d1.bleed`,i,{emits:r,classes:a,styles:s}),l=c.render();return t(c.expose()),l}})})))()}var O;function k(){return(k=e((()=>{D(),O=E})))()}var A,j,M,N;function P(){return(P=e((()=>{y(),T(),A=[{name:`tag`,type:`string`}],j=[{name:`default`,description:`Slot for default bleed content / Слот для основного содержимого Bleed`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],M=[],N={component:`Bleed`,props:A,slots:j,events:M,defaults:w,wikiDesign:g}})))()}var F;function I(){return(I=e((()=>{h(),_(),P(),F=new m(N.component,N.props,N.defaults,N.wikiDesign,v,p)})))()}var L=t({Bleed:()=>B,BleedTags:()=>V,BleedTestAttributes:()=>H,__namedExportsOrder:()=>U,default:()=>z}),R,z,B,V,H,U;function W(){return(W=e((()=>{u(),k(),I(),f(),{expect:R}=__STORYBOOK_MODULE_TEST__,z={title:`Ui/Bleed`,component:O,parameters:{design:`d1`,docs:{description:{component:F.getDescription()}}},argTypes:F.getWiki(),args:F.getValues()},B={render:e=>({components:{D1Bleed:O},setup:()=>({args:e}),template:`
      <D1Bleed v-bind="args">
        <p>Bleed allows content to expand beyond the horizontal boundaries of its parent container.</p>
        <p>This is useful for full-width images or decorative blocks in articles.</p>
      </D1Bleed>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-bleed`);await R(t).toBeInTheDocument(),await R(t?.tagName).toBe(`DIV`)}},V={name:`Семантические HTML-теги`,render:()=>({components:{D1Bleed:O},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Bleed tag="section">
            <p>Bleed rendered as a section element</p>
          </D1Bleed>
          <D1Bleed tag="article">
            <p>Bleed rendered as an article element</p>
          </D1Bleed>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-bleed`);await R(t.length).toBe(2),await R(t[0].tagName).toBe(`SECTION`),await R(t[1].tagName).toBe(`ARTICLE`)}},H={name:`Тест: Тег по умолчанию и слияние внешних атрибутов`,render:()=>({components:{D1Bleed:O},template:`
        
        <div class="wiki-storybook-group">
          <D1Bleed class="custom-bleed-class" data-testid="bleed-default">
            <span>Default Bleed Content</span>
          </D1Bleed>
          <D1Bleed tag="figure" data-testid="bleed-figure">
            <span>Figure Bleed Content</span>
          </D1Bleed>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="bleed-default"]`),n=e.querySelector(`[data-testid="bleed-figure"]`);await R(t?.tagName).toBe(`DIV`),await R(t).toHaveClass(`d1-bleed`),await R(t).toHaveClass(`custom-bleed-class`),await R(t).toHaveTextContent(`Default Bleed Content`),await R(n?.tagName).toBe(`FIGURE`),await R(n).toHaveClass(`d1-bleed`),await R(n).toHaveTextContent(`Figure Bleed Content`)}},U=[`Bleed`,`BleedTags`,`BleedTestAttributes`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Bleed },
    setup: () => ({ args }),
    template: \`
      <D1Bleed v-bind="args">
        <p>Bleed allows content to expand beyond the horizontal boundaries of its parent container.</p>
        <p>This is useful for full-width images or decorative blocks in articles.</p>
      </D1Bleed>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-bleed')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('DIV')
  }
  // :story-main [!] System label / Системная метка
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Семантические HTML-теги',
  render: () => ({
    components: { D1Bleed },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Bleed tag="section">
            <p>Bleed rendered as a section element</p>
          </D1Bleed>
          <D1Bleed tag="article">
            <p>Bleed rendered as an article element</p>
          </D1Bleed>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-bleed')
    await expect(items.length).toBe(2)
    await expect(items[0].tagName).toBe('SECTION')
    await expect(items[1].tagName).toBe('ARTICLE')
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Тег по умолчанию и слияние внешних атрибутов',
  render: () => ({
    components: { D1Bleed },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1Bleed class="custom-bleed-class" data-testid="bleed-default">
            <span>Default Bleed Content</span>
          </D1Bleed>
          <D1Bleed tag="figure" data-testid="bleed-figure">
            <span>Figure Bleed Content</span>
          </D1Bleed>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const defaultBleed = canvasElement.querySelector<HTMLElement>('[data-testid="bleed-default"]')
    const figureBleed = canvasElement.querySelector<HTMLElement>('[data-testid="bleed-figure"]')

    await expect(defaultBleed?.tagName).toBe('DIV')
    await expect(defaultBleed).toHaveClass('d1-bleed')
    await expect(defaultBleed).toHaveClass('custom-bleed-class')
    await expect(defaultBleed).toHaveTextContent('Default Bleed Content')

    await expect(figureBleed?.tagName).toBe('FIGURE')
    await expect(figureBleed).toHaveClass('d1-bleed')
    await expect(figureBleed).toHaveTextContent('Figure Bleed Content')
  }
}`,...H.parameters?.docs?.source}}}})))()}export{F as a,W as i,V as n,I as o,L as r,B as t};