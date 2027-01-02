import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as m,O,Vn as u,Yn as a,b,bi as s,dr as c,fr as y,i,or as _,rr as v,yi as p}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as h,t}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{d,f,l,n as x,o,t as S}from"./wiki-_4Is9OVk.js";import{n as C,t as w}from"./D1Skeleton-D8JGZ40E.js";import{n as T,t as E}from"./BulletHtml-CbdkoqM4-0yG_w1G3.js";var D,g,k;function A(){return(A=e((()=>{b(),E(),h(),u(),D=class extends i{constructorItems={skeleton:t.getConstrItem(this.props,this.naming,[`classTextVariant`])};getHtml(){let e=this.props.html;if(m(e))return this.props.sanitizer?this.props.sanitizer(e):this.props.sanitizeHtml?new T({html:e,sanitizeHtml:!0},()=>void 0).get():e}},g={sanitizeHtml:!0,tag:`div`},k=class extends O{item;constructor(e,r,m,O=D){super(e,r,m),this.item=this.createLogic(O)}initClasses(){return{main:{}}}initRender(){let e=this.item.getHtml(),r=this.slots?.default;return _(this.props.tag??`div`,y(this.getAttrs(),this.getRootBindings(),{class:this.item.callInstance(`skeleton`,e=>e.classes,{})},e===void 0?{}:{innerHTML:e}),e===void 0&&r?[r({})]:void 0)}}})))()}var j;function M(){return(M=e((()=>{A(),j={...g}})))()}var N;function P(){return(P=e((()=>{u(),A(),M(),N=v({name:`D1ArticleContent`,inheritAttrs:!1,__name:`D1ArticleContent`,props:c({isSkeleton:{type:Boolean},html:{},sanitizeHtml:{type:Boolean},sanitizer:{type:Function},tag:{}},j),setup(e,{expose:r,emit:m}){let O=a(()=>({main:{"d1-articleContent":!0}})),u=a(()=>({})),b=new k(`d1.articleContent`,e,{emits:m,classes:O,styles:u}),s=b.render();return r(b.expose()),s}})})))()}var F;function I(){return(I=e((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=e((()=>{S(),M(),L=[{name:`html`,type:`string`},{name:`isSkeleton`,type:`boolean`},{name:`sanitizeHtml`,type:`boolean`},{name:`sanitizer`,type:`((html: string) => string)`},{name:`tag`,type:`string`}],R=[{name:`default`,description:`Content shown when html is empty / Содержимое, когда html пуст`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]}],z=[],B={component:`ArticleContent`,props:L,slots:R,events:z,defaults:j,wikiDesign:x}})))()}var H;function U(){return(U=e((()=>{f(),o(),V(),H=new d(B.component,B.props,B.defaults,B.wikiDesign,l,n)})))()}var W=r({ArticleContent:()=>J,ArticleContentSanitize:()=>X,ArticleContentSlots:()=>Y,ArticleContentTestSkeleton:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{p(),I(),U(),C(),s(),{expect:G,within:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/ArticleContent`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1ArticleContent:F},setup:()=>({args:e}),template:`
      <D1ArticleContent v-bind="args" html="<h2>Why it matters</h2><p>It shortens the way to the centre.</p>"/>
    `}),play:async({canvasElement:e})=>{await G(e.querySelector(`.d1-articleContent h2`)).toHaveTextContent(`Why it matters`)}},Y={name:`Содержимое слота`,render:()=>({components:{D1ArticleContent:F},template:`
        
<div class="wiki-storybook-flex-column">
<D1ArticleContent tag="section"><h2>Slot title</h2><p>Text of the slot.</p></D1ArticleContent>
</div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-articleContent`);await G(r?.tagName).toBe(`SECTION`),await G(r).toHaveTextContent(`Text of the slot.`)}},X={name:`Очистка опасной разметки`,render:()=>({components:{D1ArticleContent:F},setup(){return{html:`<p>Safe text</p><a href="javascript:void(0)" onclick="void 0">link</a>`}},template:`
        
<div class="wiki-storybook-flex-column">
<D1ArticleContent :html="html"/>
</div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-articleContent a`);await G(r).not.toHaveAttribute(`href`),await G(r).not.toHaveAttribute(`onclick`)}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1ArticleContent:F,D1Skeleton:w},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1ArticleContent html="<p>Text of the article.</p>" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1ArticleContent html="<p>Text of the article.</p>"/></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=K(e);await G(r.getByTestId(`skeleton`).querySelector(`[class*="skeleton__"]`)).not.toBeNull(),await G(r.getByTestId(`ready`).querySelector(`[class*="skeleton__"]`)).toBeNull()}},Q=[`ArticleContent`,`ArticleContentSlots`,`ArticleContentSanitize`,`ArticleContentTestSkeleton`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ArticleContent },
    setup: () => ({ args }),
    template: \`
      <D1ArticleContent v-bind="args" html="<h2>Why it matters</h2><p>It shortens the way to the centre.</p>"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-articleContent h2')).toHaveTextContent('Why it matters')
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Содержимое слота',
  render: () => ({
    components: { D1ArticleContent },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1ArticleContent tag="section"><h2>Slot title</h2><p>Text of the slot.</p></D1ArticleContent>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-articleContent')
    await expect(component?.tagName).toBe('SECTION')
    await expect(component).toHaveTextContent('Text of the slot.')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Очистка опасной разметки',
  render: () => ({
    components: { D1ArticleContent },
    setup() {
      const html = '<p>Safe text</p><a href="javascript:void(0)" onclick="void 0">link</a>'
      return { html }
    },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1ArticleContent :html="html"/>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const link = canvasElement.querySelector('.d1-articleContent a')
    await expect(link).not.toHaveAttribute('href')
    await expect(link).not.toHaveAttribute('onclick')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1ArticleContent, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1ArticleContent html="<p>Text of the article.</p>" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1ArticleContent html="<p>Text of the article.</p>"/></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton__"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton__"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,W as i,X as n,H as o,Y as r,U as s,J as t};