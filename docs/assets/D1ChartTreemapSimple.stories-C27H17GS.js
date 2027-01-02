import{n as q,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,O as r,Pr as i,V as a,Vn as w,W,Yn as c,b,bi as u,dr as d,fr as f,h,i as m,or as p,rr as g,yi as _,zt as v}from"./iframe-DcaNqZNv.js";import{n as y}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as l,t as x}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as ee,t as te}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{n as S,t as ne}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{d as re,f as ie,l as ae,n as C,o,t as T}from"./wiki-_4Is9OVk.js";import{n as E,t as D}from"./ChartContextInclude-DS_8bLqc-C-Swv6yF.js";var O,k,A,j;function M(){return(M=q((()=>{b(),v(),w(),x(),D(),te(),S(),O=class e{props;static FALLBACK_OPACITIES=[`1`,`0.86`,`0.72`,`0.6`,`0.48`,`0.38`];constructor(e){this.props=e}tiles=h(()=>{let t=(this.props.data??[]).map((e,t)=>({item:e,originalIndex:t})).filter(({item:e})=>W(e.value)&&Number.isFinite(e.value)&&e.value>0);if(t.length===0)return[];let r=t.reduce((e,t)=>e+t.item.value,0);if(r<=0)return[];let i=t.slice().sort((e,t)=>t.item.value-e.item.value).map(({item:e,originalIndex:t})=>({item:e,area:e.value/r*1e4,originalIndex:t})),a=this.squarify(i,0,0,100,100),w=this.props.palettes,c=new n;return a.map((t,n)=>{let{item:i}=t.node,a=Math.round(i.value/r*1e3)/10,W=i.unit??this.props.unit??``,b=`${c.number(i.value)}${W}`,u=`${c.number(a)}%`,d=this.round(t.x),f=this.round(t.y),h=this.round(t.width),m=this.round(t.height),p=i.palette??(w&&w.length>0?w[n%w.length]:void 0),g=p?void 0:e.FALLBACK_OPACITIES[n%e.FALLBACK_OPACITIES.length];return{key:i.key??`treemap-tile-${t.node.originalIndex}`,index:n,label:i.label,group:i.group,value:i.value,percent:a,formattedValue:b,percentLabel:u,xPercent:`${d}%`,yPercent:`${f}%`,widthPercent:`${h}%`,heightPercent:`${m}%`,isCompactTile:h<16||m<26,isMinimalTile:h<10||m<15,palette:p,opacityFallback:g,raw:i}})},[]);squarify(e,t,n,r,i){let a=[],w=t,W=n,c=r,b=i,u=0;for(;u<e.length;){let t=Math.min(c,b);if(t<=0)break;let n=[e[u]],r=e[u].area;for(u++;u<e.length;){let i=e[u],a=this.worstAspectRatio(n,r,t);if(this.worstAspectRatio([...n,i],r+i.area,t)<=a)n.push(i),r+=i.area,u++;else break}if(c>=b){let e=b>0?Math.min(c,r/b):0,t=W;for(let r of n){let n=e>0?r.area/e:0;a.push({node:r,x:w,y:t,width:e,height:n}),t+=n}w+=e,c=Math.max(0,c-e)}else{let e=c>0?Math.min(b,r/c):0,t=w;for(let r of n){let n=e>0?r.area/e:0;a.push({node:r,x:t,y:W,width:n,height:e}),t+=n}W+=e,b=Math.max(0,b-e)}}return a}worstAspectRatio(e,t,n){if(e.length===0||t<=0||n<=0)return 1/0;let r=n*n,i=t*t,a=e[0].area,w=e[0].area;for(let t=1;t<e.length;t++)e[t].area>a&&(a=e[t].area),e[t].area<w&&(w=e[t].area);return Math.max(r*a/i,i/(r*w))}round(e){return Math.round(e*1e4)/1e4}},k=class extends m{activeIndexInternal=i(void 0);constructorItems={data:{item:O,parameters:()=>[this.props]},skeleton:ne.getConstrItem(this.props,this.naming),text:ee.getConstrItem(this.props)};constructor(e,t,n,r,i,a,w,W=!0){super(e,t,n,r,i,a,w,W)}get activeIndex(){return this.props.activeIndex===void 0?this.activeIndexInternal.value:this.props.activeIndex}get aria(){return{...l.role(`figure`),...l.label(this.props.ariaLabel??this.i(`text`).chart)}}get binds(){return{...this.aria}}get classes(){return{[this.naming.getStatusClass(`empty`)]:this.isRender()&&this.isEmpty()}}get emptyText(){return this.i(`text`).noData??`No data`}get expose(){return{setActiveIndex:e=>this.setActiveIndex(e),getActiveIndex:()=>this.activeIndex}}get styleX(){return this.naming.getStyle(`x`)}get styleY(){return this.naming.getStyle(`y`)}get styleWidth(){return this.naming.getStyle(`width`)}get styleHeight(){return this.naming.getStyle(`height`)}get styleOpacity(){return this.naming.getStyle(`opacity`)}isEmpty(){return this.i(`data`).tiles.value.length===0}isInteractive(){return this.props.interactive!==!1}isRender(){return!this.props.clientOnly||this.isMounted.value}getPaletteClasses(e){return E.getPaletteClasses(this.naming.getDesign(),e)}getSkeletonBackgroundClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classBackground,``)}getSkeletonNoneClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classNone,``)}setActiveIndex(e){this.activeIndexInternal.value=e}onTileEnter(e){this.isInteractive()&&(this.activeIndexInternal.value=e)}onTileLeave(){this.isInteractive()&&(this.activeIndexInternal.value=void 0)}onTileSelect(e){if(!this.isInteractive())return;let t=this.i(`data`).tiles.value[e];t&&(this.activeIndexInternal.value=e,this.emits?.(`select`,t))}onTileKeydown(e,t){if(!this.isInteractive())return;let n=this.i(`data`).tiles.value.length;n!==0&&(e.key===`ArrowRight`||e.key===`ArrowDown`?(e.preventDefault(),this.activeIndexInternal.value=(t+1)%n):e.key===`ArrowLeft`||e.key===`ArrowUp`?(e.preventDefault(),this.activeIndexInternal.value=(t-1+n)%n):e.key===`Escape`&&(this.activeIndexInternal.value=void 0))}},A=class extends r{item;constructor(e,t,n,r=k){super(e,t,n),this.item=this.createLogic(r)}renderEmpty=()=>{let e=[];if(this.slots?.empty)return this.initSlot(`empty`,e,{}),[p(`div`,{class:this.classes?.value.empty},e)];let t=this.item.getSkeletonBackgroundClass(),n=this.item.getSkeletonNoneClass();return[p(`div`,{class:this.classes?.value.empty,role:`status`},[p(`div`,{class:[this.classes?.value.emptyGrid,t],"aria-hidden":`true`}),p(`div`,{class:[this.classes?.value.emptyLabel,n]},this.item.emptyText)])]};renderCanvas=()=>{let e=this.item.i(`data`).tiles.value,t=this.item.activeIndex,n=this.item.isInteractive(),r=this.props.showValue!==!1,i=this.props.showPercent!==!1,a=this.classes?.value.tile,w=this.classes?.value.tileLabel,W=this.classes?.value.tileValue,c=this.item.styleX,b=this.item.styleY,u=this.item.styleWidth,d=this.item.styleHeight,f=this.item.styleOpacity,h=this.item.getSkeletonBackgroundClass(),m=this.item.getSkeletonNoneClass();return[p(`div`,{class:this.classes?.value.canvas},e.map(e=>{let g=t===e.index,_=t!==void 0&&!g,v=[];if(this.slots?.tile)this.initSlot(`tile`,v,{tile:e,isActive:g});else if(!e.isMinimalTile&&(v.push(p(`span`,{class:[w,m]},e.label)),!e.isCompactTile&&(r||i))){let t=[];r&&t.push(e.formattedValue),i&&t.push(r?`(${e.percentLabel})`:e.percentLabel),v.push(p(`span`,{class:[W,m]},t.join(` `)))}return p(n?`button`:`div`,{key:e.key,type:n?`button`:void 0,class:[a?{[a]:!0,[`${a}--active`]:g,[`${a}--muted`]:_,[`${a}--compact`]:e.isCompactTile}:void 0,this.item.getPaletteClasses(e.palette),h],style:{[c]:e.xPercent,[b]:e.yPercent,[u]:e.widthPercent,[d]:e.heightPercent,...e.opacityFallback?{[f]:e.opacityFallback}:{}},"aria-label":`${e.label}: ${e.formattedValue} (${e.percentLabel})`,"aria-pressed":n?String(g):void 0,onMouseenter:n?()=>this.item.onTileEnter(e.index):void 0,onMouseleave:n?()=>this.item.onTileLeave():void 0,onFocus:n?()=>this.item.onTileEnter(e.index):void 0,onBlur:n?()=>this.item.onTileLeave():void 0,onClick:n?()=>this.item.onTileSelect(e.index):void 0,onKeydown:n?t=>this.item.onTileKeydown(t,e.index):void 0},v)}))]};renderContent=()=>this.item.isEmpty()?this.renderEmpty():this.renderCanvas();initExpose(){return this.item.expose}initClasses(){return{main:this.item.classes,canvas:this.naming.getSubClass(`canvas`),tile:this.naming.getSubClass(`tile`),tileLabel:this.naming.getSubClass(`tileLabel`),tileValue:this.naming.getSubClass(`tileValue`),empty:this.naming.getSubClass(`empty`),emptyGrid:this.naming.getSubClass(`emptyGrid`),emptyLabel:this.naming.getSubClass(`emptyLabel`)}}initRender(){return p(`div`,f(this.getAttrs(),this.item.binds,this.getRootBindings()),this.item.isRender()?this.renderContent():[])}},j={showValue:!0,showPercent:!0,interactive:!0,adaptive:`full`}})))()}var N,P;function F(){return(F=q((()=>{M(),N={adaptive:[`full`,`compactAlways`,`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`],container:[`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},P={...j,adaptive:`compactSm`}})))()}var I;function L(){return(L=q((()=>{w(),b(),M(),F(),I=g({name:`D1ChartTreemapSimple`,inheritAttrs:!1,__name:`D1ChartTreemapSimple`,props:d({clientOnly:{type:Boolean},isSkeleton:{type:Boolean},textChart:{type:[String,Function]},textNoData:{type:[String,Function]},data:{},palettes:{},unit:{},showValue:{type:Boolean},showPercent:{type:Boolean},activeIndex:{},interactive:{type:Boolean},ariaLabel:{},adaptive:{},container:{},palette:{}},P),emits:[`select`],setup(e,{expose:t,emit:n}){let r=e,i=c(()=>({main:{"d1-chartTreemapSimple":!0,[`d1-chartTreemapSimple--adaptive--${r.adaptive}`]:a(N.adaptive,r.adaptive),[`d1-chartTreemapSimple--container--${r.container}`]:a(N.container,r.container),[`d1-palette d1-palette--${r.palette}`]:a(N.palette,r.palette)}})),w=c(()=>({})),W=new A(`d1.chartTreemapSimple`,r,{emits:n,classes:i,styles:w}),b=W.render();return t(W.expose()),b}})})))()}var R;function z(){return(z=q((()=>{L(),R=I})))()}var B,V,H,U;function s(){return(s=q((()=>{T(),F(),B=[{name:`activeIndex`,type:`number`},{name:`adaptive`,type:`string`,option:[`full`,`compactAlways`,`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`]},{name:`ariaLabel`,type:`string`},{name:`clientOnly`,type:`boolean`},{name:`container`,type:`string`,option:[`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`]},{name:`data`,type:`ChartTreemapSimpleList`},{name:`interactive`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`palettes`,type:`readonly string[]`},{name:`showPercent`,type:`boolean`},{name:`showValue`,type:`boolean`},{name:`textChart`,type:`TextValue`},{name:`textNoData`,type:`TextValue`},{name:`unit`,type:`string`}],V=[{name:`empty`,description:`Custom empty state slot / Пользовательский слот пустого состояния`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]},{name:`tile`,description:`Custom tile content slot / Пользовательский слот содержимого плитки`,properties:[{name:`props`,type:`(ChartTreemapSimpleTileSlotProps) | undefined`}]}],H=[{name:`select`,description:`Fired when a treemap tile is clicked or activated via keyboard / Вызывается при выборе прямоугольника treemap`,properties:[{name:`tile`,type:`ChartTreemapSimpleTile`}]}],U={component:`ChartTreemapSimple`,props:B,slots:V,events:H,defaults:P,wikiDesign:C}})))()}var G;function K(){return(K=q((()=>{ie(),o(),s(),G=new re(U.component,U.props,U.defaults,U.wikiDesign,ae,y)})))()}var t=e({ChartTreemapSimple:()=>X,ChartTreemapSimpleTestEmpty:()=>Z,__namedExportsOrder:()=>Q,default:()=>Y}),J,Y,X,Z,Q;function $(){return($=q((()=>{_(),z(),K(),u(),{expect:J}=__STORYBOOK_MODULE_TEST__,Y={title:`Ui/ChartTreemapSimple`,component:R,parameters:{design:`d1`,docs:{description:{component:G.getDescription()}}},argTypes:G.getWiki(),args:G.getValues()},X={render:e=>({components:{D1ChartTreemapSimple:R},setup:()=>({args:e}),template:`
      <D1ChartTreemapSimple
      v-bind="args"
      :data="args.data ?? [{ label: 'Compute', value: 420 }, { label: 'Storage', value: 240 }, { label: 'Network', value: 130 }, { label: 'Observability', value: 85 }, { label: 'Security', value: 65 }]"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-chartTreemapSimple`);await J(t).toBeInTheDocument(),await J(t?.querySelectorAll(`.d1-chartTreemapSimple__tile`).length).toBe(5)}},Z={name:`Тест: Пустое состояние и выбор`,render:()=>({components:{D1ChartTreemapSimple:R},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle">
            <div class="wiki-storybook-item__label">active tile</div>
            <D1ChartTreemapSimple
              data-testid="treemap-active"
              :active-index="0"
              :data="[{ label: 'Core', value: 60 }, { label: 'Edge', value: 40 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle">
            <div class="wiki-storybook-item__label">empty</div>
            <D1ChartTreemapSimple
              data-testid="treemap-empty"
              :data="[]"
              text-no-data="No tiles"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="treemap-active"]`),n=e.querySelector(`[data-testid="treemap-empty"]`),r=t?.querySelectorAll(`.d1-chartTreemapSimple__tile`);await J(r?.length).toBe(2),await J(r?.[0]).toHaveClass(`d1-chartTreemapSimple__tile--active`),await J(n?.querySelector(`.d1-chartTreemapSimple__emptyLabel`)).toHaveTextContent(`No tiles`)}},Q=[`ChartTreemapSimple`,`ChartTreemapSimpleTestEmpty`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartTreemapSimple },
    setup: () => ({ args }),
    template: \`
      <D1ChartTreemapSimple
      v-bind="args"
      :data="args.data ?? [{ label: 'Compute', value: 420 }, { label: 'Storage', value: 240 }, { label: 'Network', value: 130 }, { label: 'Observability', value: 85 }, { label: 'Security', value: 65 }]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartTreemapSimple')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelectorAll('.d1-chartTreemapSimple__tile').length).toBe(5)
  }
  // :story-main [!] System label / Системная метка
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пустое состояние и выбор',
  render: () => ({
    components: { D1ChartTreemapSimple },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle">
            <div class="wiki-storybook-item__label">active tile</div>
            <D1ChartTreemapSimple
              data-testid="treemap-active"
              :active-index="0"
              :data="[{ label: 'Core', value: 60 }, { label: 'Edge', value: 40 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle">
            <div class="wiki-storybook-item__label">empty</div>
            <D1ChartTreemapSimple
              data-testid="treemap-empty"
              :data="[]"
              text-no-data="No tiles"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const active = canvasElement.querySelector('[data-testid="treemap-active"]')
    const empty = canvasElement.querySelector('[data-testid="treemap-empty"]')
    const tiles = active?.querySelectorAll('.d1-chartTreemapSimple__tile')
    await expect(tiles?.length).toBe(2)
    await expect(tiles?.[0]).toHaveClass('d1-chartTreemapSimple__tile--active')
    await expect(empty?.querySelector('.d1-chartTreemapSimple__emptyLabel')).toHaveTextContent('No tiles')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{K as a,G as i,t as n,$ as r,X as t};