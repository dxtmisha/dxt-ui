import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Vn as p,Yn as c,b,dr as _,fr as v,i,or as l,rr as u,vi as m,yi as h}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as g,o,s,t as y}from"./wiki-DYkaeY2K.js";var a,x,S;function C(){return(C=n((()=>{b(),p(),a=class extends i{constructorItems={};get tag(){return this.props.tag?.trim()||`div`}},x=class extends O{item;constructor(n,r,O,p=a){super(n,r,O),this.item=this.createLogic(p)}initClasses(){return{main:{}}}initRender(){return l(this.item.tag,v(this.getAttrs(),this.getRootBindings()),this.initSlot(`default`))}},S={tag:`div`}})))()}var w;function T(){return(T=n((()=>{C(),w={...S}})))()}var E;function D(){return(D=n((()=>{p(),C(),T(),E=u({name:`D1Bleed`,inheritAttrs:!1,__name:`D1Bleed`,props:_({tag:{}},w),setup(n,{expose:r,emit:O}){let p=c(()=>({main:{"d1-bleed":!0}})),b=c(()=>({})),_=new x(`d1.bleed`,n,{emits:O,classes:p,styles:b}),v=_.render();return r(_.expose()),v}})})))()}var e;function k(){return(k=n((()=>{D(),e=E})))()}var A,j,M,N;function P(){return(P=n((()=>{y(),T(),A=[{name:`tag`,type:`string`}],j=[{name:`default`,description:`Slot for default bleed content / Слот для основного содержимого Bleed`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],M=[],N={component:`Bleed`,props:A,slots:j,events:M,defaults:w,wikiDesign:g}})))()}var F;function I(){return(I=n((()=>{f(),o(),P(),F=new d(N.component,N.props,N.defaults,N.wikiDesign,s,t)})))()}var L=r({Bleed:()=>B,BleedTags:()=>V,BleedTestAttributes:()=>H,__namedExportsOrder:()=>U,default:()=>z}),R,z,B,V,H,U;function W(){return(W=n((()=>{m(),k(),I(),h(),{expect:R}=__STORYBOOK_MODULE_TEST__,z={title:`Ui/Bleed`,component:e,parameters:{design:`d1`,docs:{description:{component:F.getDescription()}}},argTypes:F.getWiki(),args:F.getValues()},B={render:n=>({components:{D1Bleed:e},setup:()=>({args:n}),template:`
      <D1Bleed v-bind="args">
        <p>Bleed allows content to expand beyond the horizontal boundaries of its parent container.</p>
        <p>This is useful for full-width images or decorative blocks in articles.</p>
      </D1Bleed>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-bleed`);await R(r).toBeInTheDocument(),await R(r?.tagName).toBe(`DIV`)}},V={name:`Семантические HTML-теги`,render:()=>({components:{D1Bleed:e},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Bleed tag="section">
            <p>Bleed rendered as a section element</p>
          </D1Bleed>
          <D1Bleed tag="article">
            <p>Bleed rendered as an article element</p>
          </D1Bleed>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-bleed`);await R(r.length).toBe(2),await R(r[0].tagName).toBe(`SECTION`),await R(r[1].tagName).toBe(`ARTICLE`)}},H={name:`Тест: Тег по умолчанию и слияние внешних атрибутов`,render:()=>({components:{D1Bleed:e},template:`
        
        <div class="wiki-storybook-group">
          <D1Bleed class="custom-bleed-class" data-testid="bleed-default">
            <span>Default Bleed Content</span>
          </D1Bleed>
          <D1Bleed tag="figure" data-testid="bleed-figure">
            <span>Figure Bleed Content</span>
          </D1Bleed>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="bleed-default"]`),O=n.querySelector(`[data-testid="bleed-figure"]`);await R(r?.tagName).toBe(`DIV`),await R(r).toHaveClass(`d1-bleed`),await R(r).toHaveClass(`custom-bleed-class`),await R(r).toHaveTextContent(`Default Bleed Content`),await R(O?.tagName).toBe(`FIGURE`),await R(O).toHaveClass(`d1-bleed`),await R(O).toHaveTextContent(`Figure Bleed Content`)}},U=[`Bleed`,`BleedTags`,`BleedTestAttributes`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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