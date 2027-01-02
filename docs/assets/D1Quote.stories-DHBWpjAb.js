import{n as W,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Fn as f,Gt as r,O,Pn as m,Vn as C,Yn as s,b,bi as ee,dr as x,fr as te,i as ne,or as u,rr as re,yi as c}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as ie,t}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{a,i}from"./image-AM05rasv.js";import{n as g,t as _}from"./SlotStaticInclude-WjMXWcpu-D-j-G99U.js";import{n as v,t as y}from"./Image-CFohzWCQ.js";import{d,f as ae,l,n as S,o,t as w}from"./wiki-_4Is9OVk.js";import{n as T,t as E}from"./D1Skeleton-D8JGZ40E.js";var D,h,k;function A(){return(A=W((()=>{f(),b(),i(),ie(),C(),g(),D=class extends ne{constructorItems={image:{item:a,canCreate:()=>a.is(this.props),parameters:()=>[this.props,this.naming,this.components,void 0,()=>this.props.isSkeleton?{isSkeleton:!0}:{}]},skeleton:t.getConstrItem(this.props,this.naming,[`classText`])};getCite(){let e=this.props.cite;return r(e)&&!m(e)?e:void 0}},h={},k=class extends O{item;constructor(e,p,f,r=D){super(e,p,f),this.item=this.createLogic(r)}renderQuote=()=>{let e=this.slots?.default,p=e?[e({})]:this.props.text?[this.props.text]:[];return _.hasContent(p)?[u(`blockquote`,{...this.getKeyClass(`text`),class:[this.classes?.value.text,this.getSkeletonClasses()],cite:this.item.getCite()},p)]:[]};renderFooter=()=>{let e=this.slots?.author,p=[...this.item.callInstanceArray(`image`,e=>e.render())];return e?p.push(e({})):p.push(...this.renderText(`author`,this.props.author),...this.renderText(`role`,this.props.role)),_.hasContent(p)?[u(`figcaption`,this.getKeyClass(`footer`),p)]:[]};renderText=(e,p)=>p?[u(`span`,{...this.getKeyClass(e),class:[this.classes?.value[e],this.getSkeletonClasses()]},p)]:[];getSkeletonClasses(){return this.item.callInstance(`skeleton`,e=>e.classes,{})}initClasses(){return{main:{},text:this.naming.getSubClass(`text`),footer:this.naming.getSubClass(`footer`),image:this.naming.getSubClass(`image`),author:this.naming.getSubClass(`author`),role:this.naming.getSubClass(`role`)}}initRender(){return u(`figure`,te(this.getAttrs(),this.getRootBindings()),[...this.renderQuote(),...this.renderFooter()])}}})))()}var j;function M(){return(M=W((()=>{A(),j={...h}})))()}var N;function P(){return(P=W((()=>{C(),A(),v(),M(),N=re({name:`D1Quote`,inheritAttrs:!1,__name:`D1Quote`,props:x({image:{},imageAttrs:{},isSkeleton:{type:Boolean},text:{},author:{},role:{},cite:{}},j),setup(e,{expose:p,emit:f}){let r=s(()=>({main:{"d1-quote":!0}})),O=s(()=>({})),m=new k(`d1.quote`,e,{emits:f,classes:r,styles:O,components:{image:y}}),C=m.render();return p(m.expose()),C}})})))()}var F;function I(){return(I=W((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=W((()=>{w(),M(),L=[{name:`author`,type:`string`},{name:`cite`,type:`string`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`isSkeleton`,type:`boolean`},{name:`role`,type:`string`},{name:`text`,type:`string`}],R=[{name:`author`,description:`Replaces the author and role / Заменяет автора и роль`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]},{name:`default`,description:`Replaces the text of the quote / Заменяет текст цитаты`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]}],z=[],B={component:`Quote`,props:L,slots:R,events:z,defaults:j,wikiDesign:S}})))()}var H;function U(){return(U=W((()=>{ae(),o(),V(),H=new d(B.component,B.props,B.defaults,B.wikiDesign,l,n)})))()}var p=e({Quote:()=>J,QuoteSlots:()=>Y,QuoteTestEmpty:()=>X,QuoteTestSkeleton:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=W((()=>{c(),I(),U(),T(),ee(),{expect:G,within:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/Quote`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1Quote:F},setup:()=>({args:e}),template:`
      <D1Quote v-bind="args" text="We waited for this bridge for ten years." author="Anna Lee" role="Resident" cite="#interview"/>
    `}),play:async({canvasElement:e})=>{await G(e.querySelector(`blockquote`)).toHaveAttribute(`cite`,`#interview`),await G(e.querySelector(`figcaption`)).toHaveTextContent(`Anna Lee`)}},Y={name:`Слоты`,render:()=>({components:{D1Quote:F},template:`
        
<div class="wiki-storybook-flex-column">
<D1Quote>
  <template #default><p>Quote from the slot.</p></template>
  <template #author>Press service</template>
</D1Quote>
</div>
      
    `}),play:async({canvasElement:e})=>{await G(e.querySelector(`blockquote`)).toHaveTextContent(`Quote from the slot.`),await G(e.querySelector(`figcaption`)).toHaveTextContent(`Press service`)}},X={name:`Тест: без автора`,render:()=>({components:{D1Quote:F},template:`
        
<div class="wiki-storybook-flex-column">
<D1Quote text="Words" cite="javascript:void(0)"/>
</div>
      
    `}),play:async({canvasElement:e})=>{await G(e.querySelector(`figcaption`)).toBeNull(),await G(e.querySelector(`blockquote`)).not.toHaveAttribute(`cite`)}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1Quote:F,D1Skeleton:E},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1Quote text="Words" author="Anna" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1Quote text="Words" author="Anna"/></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let p=K(e);await G(p.getByTestId(`skeleton`).querySelector(`[class*="skeleton__"]`)).not.toBeNull(),await G(p.getByTestId(`ready`).querySelector(`[class*="skeleton__"]`)).toBeNull()}},Q=[`Quote`,`QuoteSlots`,`QuoteTestEmpty`,`QuoteTestSkeleton`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Quote },
    setup: () => ({ args }),
    template: \`
      <D1Quote v-bind="args" text="We waited for this bridge for ten years." author="Anna Lee" role="Resident" cite="#interview"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('blockquote')).toHaveAttribute('cite', '#interview')
    await expect(canvasElement.querySelector('figcaption')).toHaveTextContent('Anna Lee')
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1Quote },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1Quote>
  <template #default><p>Quote from the slot.</p></template>
  <template #author>Press service</template>
</D1Quote>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('blockquote')).toHaveTextContent('Quote from the slot.')
    await expect(canvasElement.querySelector('figcaption')).toHaveTextContent('Press service')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: без автора',
  render: () => ({
    components: { D1Quote },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1Quote text="Words" cite="javascript:void(0)"/>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('figcaption')).toBeNull()
    await expect(canvasElement.querySelector('blockquote')).not.toHaveAttribute('cite')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Quote, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1Quote text="Words" author="Anna" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1Quote text="Words" author="Anna"/></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton__"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton__"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{H as a,$ as i,J as n,U as o,Y as r,p as t};