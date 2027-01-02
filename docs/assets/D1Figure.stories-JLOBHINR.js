import{n as W,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Fn as h,Gt as r,O,Pn as _,Vn as C,Yn as s,b as ee,bi as c,dr as x,fr as u,i,or as f,rr as p,yi as m}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as te,t as ne}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{n as g,t as re}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{a,i as ie}from"./image-AM05rasv.js";import{n as v,t}from"./SlotStaticInclude-WjMXWcpu-D-j-G99U.js";import{n as b,t as ae}from"./Image-CFohzWCQ.js";import{d as oe,f as se,l,n as S,o,t as w}from"./wiki-_4Is9OVk.js";import{n as T,t as E}from"./D1Skeleton-D8JGZ40E.js";var D,d,k;function A(){return(A=W((()=>{h(),ee(),ne(),ie(),g(),C(),v(),D=class extends i{constructorItems={image:{item:a,canCreate:()=>a.is(this.props),parameters:()=>[this.props,this.naming,this.components,void 0,()=>({tagImg:!0,alt:this.props.caption??``,...this.props.isSkeleton?{isSkeleton:!0}:{}})]},skeleton:re.getConstrItem(this.props,this.naming,[`classText`,`classBackground`]),text:te.getConstrItem(this.props)};getSourceHref(){let e=this.props.sourceHref;return r(e)&&!_(e)?e:void 0}},d={},k=class extends O{item;constructor(e,y,h,r=D){super(e,y,h),this.item=this.createLogic(r)}renderMedia=()=>{let e=this.slots?.default,y=e?[e({})]:this.item.callInstanceArray(`image`,e=>e.render());return t.hasContent(y)?[f(`div`,{...this.getKeyClass(`media`),class:[this.classes?.value.media,this.item.callInstance(`skeleton`,e=>e.classesSkeleton.classBackground)]},y)]:[]};renderCaption=()=>{let e=this.slots?.caption,y=e?[e({})]:this.props.caption?[this.props.caption]:[],h=[];if(t.hasContent(y)&&h.push(f(`span`,this.getKeyClass(`text`),y)),this.props.source){let e=this.item.getSourceHref();h.push(f(`span`,this.getKeyClass(`source`),[`${this.item.i(`text`).source}: `,e?f(`a`,{href:e,target:`_blank`,rel:`noopener noreferrer`},this.props.source):this.props.source]))}return h.length>0?[f(`figcaption`,{...this.getKeyClass(`caption`),class:[this.classes?.value.caption,this.getSkeletonClasses()]},h)]:[]};getSkeletonClasses(){return this.item.callInstance(`skeleton`,e=>e.classes,{})}initClasses(){return{main:{},media:this.naming.getSubClass(`media`),image:this.naming.getSubClass(`image`),caption:this.naming.getSubClass(`caption`),text:this.naming.getSubClass(`text`),source:this.naming.getSubClass(`source`)}}initRender(){let e=[...this.renderMedia(),...this.renderCaption()];return f(`figure`,u(this.getAttrs(),this.getRootBindings()),e)}}})))()}var j;function M(){return(M=W((()=>{A(),j={...d}})))()}var N;function P(){return(P=W((()=>{C(),A(),b(),M(),N=p({name:`D1Figure`,inheritAttrs:!1,__name:`D1Figure`,props:x({image:{},imageAttrs:{},isSkeleton:{type:Boolean},textSource:{type:[String,Function]},caption:{},source:{},sourceHref:{}},j),setup(e,{expose:y,emit:h}){let r=s(()=>({main:{"d1-figure":!0}})),O=s(()=>({})),_=new k(`d1.figure`,e,{emits:h,classes:r,styles:O,components:{image:ae}}),C=_.render();return y(_.expose()),C}})})))()}var F;function I(){return(I=W((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=W((()=>{w(),M(),L=[{name:`caption`,type:`string`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`isSkeleton`,type:`boolean`},{name:`source`,type:`string`},{name:`sourceHref`,type:`string`},{name:`textSource`,type:`TextValue`}],R=[{name:`caption`,description:`Replaces the caption / Заменяет подпись`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]},{name:`default`,description:`Replaces the image: video, chart or another content / Заменяет изображение: видео, график или другое содержимое`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]}],z=[],B={component:`Figure`,props:L,slots:R,events:z,defaults:j,wikiDesign:S}})))()}var H;function U(){return(U=W((()=>{se(),o(),V(),H=new oe(B.component,B.props,B.defaults,B.wikiDesign,l,n)})))()}var y=e({Figure:()=>J,FigureSlots:()=>Y,FigureTestEmpty:()=>X,FigureTestSkeleton:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=W((()=>{m(),I(),U(),T(),c(),{expect:G,within:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/Figure`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1Figure:F},setup:()=>({args:e}),template:`
      <D1Figure v-bind="args" image="https://picsum.photos/id/15/800/500" caption="The new bridge" source="Reuters" source-href="#source"/>
    `}),play:async({canvasElement:e})=>{await G(e.querySelector(`figcaption`)).toHaveTextContent(`Source: Reuters`),await G(e.querySelector(`.d1-figure__source a`)).toHaveAttribute(`href`,`#source`)}},Y={name:`Слоты`,render:()=>({components:{D1Figure:F},template:`
        
<div class="wiki-storybook-flex-column">
<D1Figure>
  <template #default><div data-testid="media">Chart</div></template>
  <template #caption>Own caption</template>
</D1Figure>
</div>
      
    `}),play:async({canvasElement:e})=>{await G(K(e).getByTestId(`media`)).toBeInTheDocument(),await G(e.querySelector(`figcaption`)).toHaveTextContent(`Own caption`)}},X={name:`Тест: без подписи и с опасным адресом`,render:()=>({components:{D1Figure:F},template:`
        
<div class="wiki-storybook-flex-column">
<D1Figure data-testid="empty"/>
<D1Figure data-testid="source" source="Agency" source-href="javascript:void(0)"/>
</div>
      
    `}),play:async({canvasElement:e})=>{let y=K(e);await G(y.getByTestId(`empty`).querySelector(`figcaption`)).toBeNull(),await G(y.getByTestId(`source`).querySelector(`a`)).toBeNull()}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1Figure:F,D1Skeleton:E},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1Figure caption="Caption" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1Figure caption="Caption"/></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let y=K(e);await G(y.getByTestId(`skeleton`).querySelector(`[class*="skeleton__"]`)).not.toBeNull(),await G(y.getByTestId(`ready`).querySelector(`[class*="skeleton__"]`)).toBeNull()}},Q=[`Figure`,`FigureSlots`,`FigureTestEmpty`,`FigureTestSkeleton`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Figure },
    setup: () => ({ args }),
    template: \`
      <D1Figure v-bind="args" image="https://picsum.photos/id/15/800/500" caption="The new bridge" source="Reuters" source-href="#source"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('figcaption')).toHaveTextContent('Source: Reuters')
    await expect(canvasElement.querySelector('.d1-figure__source a')).toHaveAttribute('href', '#source')
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1Figure },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1Figure>
  <template #default><div data-testid="media">Chart</div></template>
  <template #caption>Own caption</template>
</D1Figure>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId('media')).toBeInTheDocument()
    await expect(canvasElement.querySelector('figcaption')).toHaveTextContent('Own caption')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: без подписи и с опасным адресом',
  render: () => ({
    components: { D1Figure },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1Figure data-testid="empty"/>
<D1Figure data-testid="source" source="Agency" source-href="javascript:void(0)"/>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('empty').querySelector('figcaption')).toBeNull()
    await expect(canvas.getByTestId('source').querySelector('a')).toBeNull()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Figure, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1Figure caption="Caption" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1Figure caption="Caption"/></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton__"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton__"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{H as a,$ as i,J as n,U as o,Y as r,y as t};