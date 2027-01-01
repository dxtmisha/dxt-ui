import{n as G,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,O as r,Pr as p,V,Vn as C,W,Yn as c,b,dr as u,fr as l,h,i,or as m,rr as x,vi as g,yi as _,zt as v}from"./iframe-BzIxgMt0.js";import{n as ee}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as y,t as te}from"./AriaStaticInclude-BETaxNx0-CjxR1IYm.js";import{n as ne,t as re}from"./TextInclude-BohJ98qL-CAHKJYGy.js";import{n as ie,t as ae}from"./SkeletonInclude-Dwxu1AHn-BwOaGxyF.js";import{d,f,n as S,o,s,t as T}from"./wiki-B-HQl-Q9.js";import{a as oe,n as se,o as ce,t as le}from"./ChartContextInclude-DS_8bLqc-C8dVQeJf.js";var E,D,O,k;function A(){return(A=G((()=>{b(),v(),oe(),C(),te(),le(),re(),ie(),E=class e{props;static FALLBACK_OPACITIES=[`1`,`0.78`,`0.58`,`0.42`,`0.28`];constructor(e){this.props=e}segments=h(()=>{let t=this.props.data;if(!t||t.length===0)return[];let r=t.filter(e=>W(e.value)&&Number.isFinite(e.value)&&e.value>0);if(r.length===0)return[];let p=r.reduce((e,t)=>e+t.value,0);if(p<=0)return[];let V=n.getInstance(),C=this.props.palettes,c=new Set;return r.map((t,n)=>{let r=t.value/p*100,W=Math.round(r*10)/10,b=Math.round(r*100)/100,u=t.valueLabel??V.number(t.value),l=`${V.number(W)}%`,h=t.palette??(C&&C.length>0?C[n%C.length]:void 0),i=t.key??`${t.label||`segment`}-${n}`;return{key:ce.getUniqueKey(i,c),index:n,label:t.label,value:t.value,formattedValue:u,percent:W,widthPercent:`${b}%`,percentLabel:l,palette:h,opacityFallback:h?void 0:e.FALLBACK_OPACITIES[n%e.FALLBACK_OPACITIES.length]}})},[])},D=class extends i{activeIndexInternal=p(void 0);constructorItems={data:{item:E,parameters:()=>[this.props]},skeleton:ae.getConstrItem(this.props,this.naming),text:ne.getConstrItem(this.props)};constructor(e,t,n,r,p,V,C,W=!0){super(e,t,n,r,p,V,C,W)}get activeIndex(){return this.props.activeIndex===void 0?this.activeIndexInternal.value:this.props.activeIndex}get aria(){return{...y.role(`figure`),...y.label(this.props.ariaLabel??this.i(`text`).chart)}}get binds(){return{...this.aria}}get classes(){return{[this.naming.getStatusClass(`empty`)]:this.isRender()&&this.isEmpty()}}get emptyText(){return this.i(`text`).noData??`No data`}get expose(){return{setActiveIndex:e=>this.setActiveIndex(e),getActiveIndex:()=>this.activeIndex}}get styleSize(){return this.naming.getStyle(`size`)}get styleOpacity(){return this.naming.getStyle(`opacity`)}isEmpty(){return this.i(`data`).segments.value.length===0}isInteractive(){return this.props.interactive!==!1}isRender(){return!this.props.clientOnly||this.isMounted.value}getPaletteClasses(e){return se.getPaletteClasses(this.naming.getDesign(),e)}getSkeletonBackgroundClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classBackground,``)}getSkeletonNoneClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classNone,``)}getSkeletonTextClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classText,``)}getSkeletonTextVariantClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classTextVariant,``)}setActiveIndex(e){this.activeIndexInternal.value=e}onSegmentEnter(e){this.isInteractive()&&(this.activeIndexInternal.value=e)}onSegmentLeave(){this.isInteractive()&&(this.activeIndexInternal.value=void 0)}onSegmentSelect(e){if(!this.isInteractive())return;let t=this.i(`data`).segments.value[e];t&&(this.activeIndexInternal.value=e,this.emits?.(`select`,t))}onSegmentKeydown(e,t){if(!this.isInteractive())return;let n=this.i(`data`).segments.value.length;n!==0&&(e.key===`ArrowRight`||e.key===`ArrowDown`?(e.preventDefault(),this.activeIndexInternal.value=(t+1)%n):e.key===`ArrowLeft`||e.key===`ArrowUp`?(e.preventDefault(),this.activeIndexInternal.value=(t-1+n)%n):e.key===`Escape`&&(this.activeIndexInternal.value=void 0))}},O=class extends r{item;constructor(e,t,n,r=D){super(e,t,n),this.item=this.createLogic(r)}renderEmpty=()=>{let e=[];if(this.slots?.empty)return this.initSlot(`empty`,e),[m(`div`,{class:this.classes?.value.empty},e)];let t=this.item.getSkeletonBackgroundClass(),n=this.item.getSkeletonNoneClass();return[m(`div`,{class:this.classes?.value.empty,role:`status`},[m(`div`,{class:[this.classes?.value.emptyTrack,t],"aria-hidden":`true`}),m(`div`,{class:[this.classes?.value.emptyLabel,n]},this.item.emptyText)])]};renderTrack=()=>{let e=this.item.i(`data`).segments.value,t=this.item.activeIndex,n=this.item.isInteractive(),r=this.classes?.value.segment,p=this.naming.getStatusClass(`active`),V=this.naming.getStatusClass(`muted`),C=this.item.styleSize,W=this.item.styleOpacity,c=this.item.getSkeletonBackgroundClass();return[m(`div`,{class:this.classes?.value.track},e.map(e=>{let b=t===e.index,u=t!==void 0&&!b;return m(n?`button`:`div`,{key:e.key,type:n?`button`:void 0,class:[r,this.item.getPaletteClasses(e.palette),b?p:void 0,u?V:void 0,c],style:{[C]:e.widthPercent,...e.opacityFallback?{[W]:e.opacityFallback}:{}},"aria-label":`${e.label}: ${e.formattedValue} (${e.percentLabel})`,"aria-pressed":n?String(b):void 0,onMouseenter:n?()=>this.item.onSegmentEnter(e.index):void 0,onMouseleave:n?()=>this.item.onSegmentLeave():void 0,onFocus:n?()=>this.item.onSegmentEnter(e.index):void 0,onBlur:n?()=>this.item.onSegmentLeave():void 0,onClick:n?()=>this.item.onSegmentSelect(e.index):void 0,onKeydown:n?t=>this.item.onSegmentKeydown(t,e.index):void 0})}))]};renderLegend=()=>{let e=this.item.i(`data`).segments.value;if(this.slots?.legend){let t=[];return this.initSlot(`legend`,t,{segments:e,activeIndex:this.item.activeIndex,selectSegment:e=>this.item.onSegmentSelect(e)}),t}if(this.props.showLegend===!1)return[];let t=this.item.activeIndex,n=this.item.isInteractive(),r=this.props.showPercent!==!1,p=this.props.showValues!==!1,V=this.naming.getStatusClass(`active`),C=this.naming.getStatusClass(`muted`),W=this.item.styleOpacity,c=this.item.getSkeletonBackgroundClass(),b=this.item.getSkeletonTextClass(),u=this.item.getSkeletonTextVariantClass();return[m(`ul`,{class:this.classes?.value.legend},e.map(e=>{let l=t===e.index,h=t!==void 0&&!l,i=``;return p&&r?i=`${e.formattedValue} (${e.percentLabel})`:r?i=e.percentLabel:p&&(i=e.formattedValue),m(`li`,{key:`${e.key}-legend`},[m(n?`button`:`div`,{type:n?`button`:void 0,class:[this.classes?.value.legendItem,this.item.getPaletteClasses(e.palette),l?V:void 0,h?C:void 0],style:e.opacityFallback?{[W]:e.opacityFallback}:void 0,"aria-pressed":n?String(l):void 0,onMouseenter:n?()=>this.item.onSegmentEnter(e.index):void 0,onMouseleave:n?()=>this.item.onSegmentLeave():void 0,onFocus:n?()=>this.item.onSegmentEnter(e.index):void 0,onBlur:n?()=>this.item.onSegmentLeave():void 0,onClick:n?()=>this.item.onSegmentSelect(e.index):void 0},[m(`span`,{class:[this.classes?.value.legendMarker,c],"aria-hidden":`true`}),m(`span`,{class:[this.classes?.value.legendLabel,b]},e.label),...i?[m(`span`,{class:[this.classes?.value.legendValue,u]},i)]:[]])])}))]};renderContent=()=>this.item.isEmpty()?this.renderEmpty():[...this.renderTrack(),...this.renderLegend()];initExpose(){return this.item.expose}initClasses(){return{main:this.item.classes,track:this.naming.getSubClass(`track`),segment:this.naming.getSubClass(`segment`),legend:this.naming.getSubClass(`legend`),legendItem:this.naming.getSubClass(`legendItem`),legendMarker:this.naming.getSubClass(`legendMarker`),legendLabel:this.naming.getSubClass(`legendLabel`),legendValue:this.naming.getSubClass(`legendValue`),empty:this.naming.getSubClass(`empty`),emptyTrack:this.naming.getSubClass(`emptyTrack`),emptyLabel:this.naming.getSubClass(`emptyLabel`)}}initRender(){return m(`div`,l(this.getAttrs(),this.item.binds,this.getRootBindings()),this.item.isRender()?this.renderContent():[])}},k={showLegend:!0,showPercent:!0,showValues:!0,interactive:!0,size:`md`,adaptive:`full`}})))()}var j,M;function N(){return(N=G((()=>{A(),j={size:[`sm`,`md`,`lg`],adaptive:[`full`,`compactAlways`,`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`],container:[`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},M={...k,size:`md`,adaptive:`compactSm`}})))()}var P;function F(){return(F=G((()=>{C(),b(),A(),N(),P=x({name:`D1ChartStackedSimple`,inheritAttrs:!1,__name:`D1ChartStackedSimple`,props:u({clientOnly:{type:Boolean},isSkeleton:{type:Boolean},textChart:{type:[String,Function]},textNoData:{type:[String,Function]},data:{},palettes:{},showLegend:{type:Boolean},showPercent:{type:Boolean},showValues:{type:Boolean},interactive:{type:Boolean},activeIndex:{},ariaLabel:{},size:{},adaptive:{},container:{},palette:{}},M),emits:[`select`],setup(e,{expose:t,emit:n}){let r=e,p=c(()=>({main:{"d1-chartStackedSimple":!0,[`d1-chartStackedSimple--size--${r.size}`]:V(j.size,r.size),[`d1-chartStackedSimple--adaptive--${r.adaptive}`]:V(j.adaptive,r.adaptive),[`d1-chartStackedSimple--container--${r.container}`]:V(j.container,r.container),[`d1-palette d1-palette--${r.palette}`]:V(j.palette,r.palette)}})),C=c(()=>({})),W=new O(`d1.chartStackedSimple`,r,{emits:n,classes:p,styles:C}),b=W.render();return t(W.expose()),b}})})))()}var I;function L(){return(L=G((()=>{F(),I=P})))()}var R,z,B,a;function H(){return(H=G((()=>{T(),N(),R=[{name:`activeIndex`,type:`number`},{name:`adaptive`,type:`string`,option:[`full`,`compactAlways`,`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`]},{name:`ariaLabel`,type:`string`},{name:`clientOnly`,type:`boolean`},{name:`container`,type:`string`,option:[`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`]},{name:`data`,type:`ChartStackedSimpleList`},{name:`interactive`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`palettes`,type:`readonly string[]`},{name:`showLegend`,type:`boolean`},{name:`showPercent`,type:`boolean`},{name:`showValues`,type:`boolean`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`textChart`,type:`TextValue`},{name:`textNoData`,type:`TextValue`}],z=[{name:`empty`,description:`Custom empty state slot rendered when data is empty / Пользовательский слот пустого состояния`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`legend`,description:`Custom legend slot replacing the built-in legend / Пользовательский слот легенды`,properties:[{name:`props`,type:`(ChartStackedSimpleLegendSlotProps) | undefined`}]}],B=[{name:`select`,description:`Fired when a segment or legend entry is selected / Вызывается при выборе сегмента или пункта легенды`,properties:[{name:`segment`,type:`ChartStackedSimpleSegment`}]}],a={component:`ChartStackedSimple`,props:R,slots:z,events:B,defaults:M,wikiDesign:S}})))()}var U;function w(){return(w=G((()=>{f(),o(),H(),U=new d(a.component,a.props,a.defaults,a.wikiDesign,s,ee)})))()}var t=e({ChartStackedSimple:()=>Y,ChartStackedSimpleSizesAndOptions:()=>X,ChartStackedSimpleTestInteractionAndEmpty:()=>Z,__namedExportsOrder:()=>Q,default:()=>J}),K,q,J,Y,X,Z,Q;function $(){return($=G((()=>{g(),L(),w(),_(),{expect:K,userEvent:q}=__STORYBOOK_MODULE_TEST__,J={title:`Ui/ChartStackedSimple`,component:I,parameters:{design:`d1`,docs:{description:{component:U.getDescription()}}},argTypes:U.getWiki(),args:U.getValues()},Y={render:e=>({components:{D1ChartStackedSimple:I},setup:()=>({args:e}),template:`
      <D1ChartStackedSimple
      v-bind="args"
      aria-label="Storage breakdown"
      :data="args.data ?? [{ label: 'Media', value: 54 }, { label: 'Docs', value: 28 }, { label: 'Other', value: 18 }]"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-chartStackedSimple`);await K(t).toBeInTheDocument(),await K(t).toHaveAttribute(`role`,`figure`),await K(t?.querySelectorAll(`.d1-chartStackedSimple__segment`).length).toBe(3)}},X={name:`Размеры и настройки отображения`,render:()=>({components:{D1ChartStackedSimple:I},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">sm + percent only</div>
            <D1ChartStackedSimple
              data-testid="stacked-sm"
              aria-label="Small stacked bar"
              size="sm"
              :show-values="false"
              :data="[{ label: 'TypeScript', value: 68 }, { label: 'SCSS', value: 22 }, { label: 'JSON', value: 10 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">lg</div>
            <D1ChartStackedSimple
              data-testid="stacked-lg"
              aria-label="Large stacked bar"
              size="lg"
              :data="[{ label: 'Done', value: 50 }, { label: 'In Progress', value: 30 }, { label: 'Todo', value: 20 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="stacked-sm"]`),n=e.querySelector(`[data-testid="stacked-lg"]`);await K(t).toHaveClass(`d1-chartStackedSimple--size--sm`),await K(n).toHaveClass(`d1-chartStackedSimple--size--lg`)}},Z={name:`Тест: Выбор сегмента, пустое состояние и классы скелетона`,render:()=>({components:{D1ChartStackedSimple:I},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">interactive</div>
            <D1ChartStackedSimple
              data-testid="stacked-interactive"
              aria-label="Interactive stacked bar"
              :data="[{ label: 'One', value: 60 }, { label: 'Two', value: 40 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty</div>
            <D1ChartStackedSimple
              data-testid="stacked-empty"
              aria-label="Empty stacked bar"
              text-no-data="Empty breakdown"
              is-skeleton
              :data="[]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="stacked-interactive"]`),n=e.querySelector(`[data-testid="stacked-empty"]`),r=t?.querySelectorAll(`.d1-chartStackedSimple__segment`)?.[1];r&&(await q.click(r),await K(t?.querySelectorAll(`.d1-chartStackedSimple__segment`)?.[0]).toHaveClass(`d1-chartStackedSimple--muted`)),await K(n).toHaveClass(`d1-chartStackedSimple--empty`),await K(n?.querySelector(`.d1-chartStackedSimple__emptyLabel`)?.textContent).toBe(`Empty breakdown`)}},Q=[`ChartStackedSimple`,`ChartStackedSimpleSizesAndOptions`,`ChartStackedSimpleTestInteractionAndEmpty`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartStackedSimple },
    setup: () => ({ args }),
    template: \`
      <D1ChartStackedSimple
      v-bind="args"
      aria-label="Storage breakdown"
      :data="args.data ?? [{ label: 'Media', value: 54 }, { label: 'Docs', value: 28 }, { label: 'Other', value: 18 }]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartStackedSimple')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'figure')
    await expect(component?.querySelectorAll('.d1-chartStackedSimple__segment').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Размеры и настройки отображения',
  render: () => ({
    components: { D1ChartStackedSimple },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">sm + percent only</div>
            <D1ChartStackedSimple
              data-testid="stacked-sm"
              aria-label="Small stacked bar"
              size="sm"
              :show-values="false"
              :data="[{ label: 'TypeScript', value: 68 }, { label: 'SCSS', value: 22 }, { label: 'JSON', value: 10 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">lg</div>
            <D1ChartStackedSimple
              data-testid="stacked-lg"
              aria-label="Large stacked bar"
              size="lg"
              :data="[{ label: 'Done', value: 50 }, { label: 'In Progress', value: 30 }, { label: 'Todo', value: 20 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const smallElement = canvasElement.querySelector('[data-testid="stacked-sm"]')
    const largeElement = canvasElement.querySelector('[data-testid="stacked-lg"]')
    await expect(smallElement).toHaveClass('d1-chartStackedSimple--size--sm')
    await expect(largeElement).toHaveClass('d1-chartStackedSimple--size--lg')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Выбор сегмента, пустое состояние и классы скелетона',
  render: () => ({
    components: { D1ChartStackedSimple },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">interactive</div>
            <D1ChartStackedSimple
              data-testid="stacked-interactive"
              aria-label="Interactive stacked bar"
              :data="[{ label: 'One', value: 60 }, { label: 'Two', value: 40 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty</div>
            <D1ChartStackedSimple
              data-testid="stacked-empty"
              aria-label="Empty stacked bar"
              text-no-data="Empty breakdown"
              is-skeleton
              :data="[]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const interactiveElement = canvasElement.querySelector('[data-testid="stacked-interactive"]')
    const emptyElement = canvasElement.querySelector('[data-testid="stacked-empty"]')
    const secondSegment = interactiveElement?.querySelectorAll<HTMLButtonElement>('.d1-chartStackedSimple__segment')?.[1]
    if (secondSegment) {
      await userEvent.click(secondSegment)
      await expect(interactiveElement?.querySelectorAll('.d1-chartStackedSimple__segment')?.[0]).toHaveClass('d1-chartStackedSimple--muted')
    }
    await expect(emptyElement).toHaveClass('d1-chartStackedSimple--empty')
    await expect(emptyElement?.querySelector('.d1-chartStackedSimple__emptyLabel')?.textContent).toBe('Empty breakdown')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{U as a,$ as i,X as n,w as o,t as r,Y as t};