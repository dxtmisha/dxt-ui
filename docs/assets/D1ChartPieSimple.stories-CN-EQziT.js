import{n as s,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,O as r,Pr as i,V as a,Vn as C,W,Yn as c,b,bi as u,dr as d,fr as f,h,i as m,or as p,rr as g,yi as _,zt as v}from"./iframe-DcaNqZNv.js";import{n as y}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as l,t as x}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as ee,t as S}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{n as te,t as ne}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{d as re,f as ie,l as ae,n as oe,o,t as se}from"./wiki-_4Is9OVk.js";import{a as w,n as ce,o as le,t as ue}from"./ChartContextInclude-DS_8bLqc-C-Swv6yF.js";import{n as de,t as et}from"./D1Skeleton-D8JGZ40E.js";var T,E,D,O;function k(){return(k=s((()=>{b(),v(),w(),C(),x(),ue(),S(),te(),T=class e{props;static VIEWBOX_SIZE=200;static CENTER=100;static OUTER_RADIUS=86;static FALLBACK_OPACITIES=[`1`,`0.8`,`0.62`,`0.46`,`0.34`,`0.24`];constructor(e){this.props=e}slices=h(()=>{let t=this.props.data;if(!t||t.length===0)return[];let r=t.filter(e=>W(e.value)&&Number.isFinite(e.value)&&e.value>0);if(r.length===0)return[];let i=r.reduce((e,t)=>e+t.value,0);if(i<=0)return[];let a=n.getInstance(),C=e.OUTER_RADIUS,c=this.getInnerRadius(),b=this.getStartAngle(),u=r.length>1?this.getPadAngle():0,d=this.props.palettes,f=new Set,h=b;return r.map((t,n)=>{let r=t.value/i,W=r*360,b=Math.min(u,W*.4),m=h+b/2,p=h+W-b/2,g=(h+W/2)*Math.PI/180;h+=W;let _=Math.round(r*1e3)/10,v=t.valueLabel??a.number(t.value),y=`${a.number(_)}%`,l=t.palette??(d&&d.length>0?d[n%d.length]:void 0),x=t.key??`${t.label||`slice`}-${n}`;return{key:le.getUniqueKey(x,f),index:n,label:t.label,value:t.value,formattedValue:v,percent:_,percentLabel:y,palette:l,path:e.buildSlicePath(m,p,C,c),offsetX:Math.round(Math.cos(g)*1e3)/1e3,offsetY:Math.round(Math.sin(g)*1e3)/1e3,opacityFallback:l?void 0:e.FALLBACK_OPACITIES[n%e.FALLBACK_OPACITIES.length]}})},[]);formattedTotal=h(()=>n.getInstance().number(this.total),`0`);get total(){return this.slices.value.reduce((e,t)=>e+t.value,0)}getInnerRadius(){if(!this.props.donut)return 0;let t=W(this.props.innerRadius)&&Number.isFinite(this.props.innerRadius)?Math.min(.85,Math.max(.2,this.props.innerRadius)):.62;return Math.round(e.OUTER_RADIUS*t*100)/100}getStartAngle(){return W(this.props.startAngle)&&Number.isFinite(this.props.startAngle)?this.props.startAngle:-90}getPadAngle(){return W(this.props.padAngle)&&Number.isFinite(this.props.padAngle)&&this.props.padAngle>=0?Math.min(12,this.props.padAngle):1.5}static buildSlicePath(t,n,r,i){let a=e.CENTER,C=n-t;if(C>=359.99){let e=a-r,t=a+r;if(i<=0)return[`M ${a} ${e}`,`A ${r} ${r} 0 1 1 ${a} ${t}`,`A ${r} ${r} 0 1 1 ${a} ${e}`,`Z`].join(` `);let n=a-i,C=a+i;return[`M ${a} ${e}`,`A ${r} ${r} 0 1 1 ${a} ${t}`,`A ${r} ${r} 0 1 1 ${a} ${e}`,`M ${a} ${n}`,`A ${i} ${i} 0 1 0 ${a} ${C}`,`A ${i} ${i} 0 1 0 ${a} ${n}`,`Z`].join(` `)}let W=t*Math.PI/180,c=n*Math.PI/180,b=+(C>180),u=e.roundCoord(a+r*Math.cos(W)),d=e.roundCoord(a+r*Math.sin(W)),f=e.roundCoord(a+r*Math.cos(c)),h=e.roundCoord(a+r*Math.sin(c));if(i<=0)return[`M ${a} ${a}`,`L ${u} ${d}`,`A ${r} ${r} 0 ${b} 1 ${f} ${h}`,`Z`].join(` `);let m=e.roundCoord(a+i*Math.cos(c)),p=e.roundCoord(a+i*Math.sin(c)),g=e.roundCoord(a+i*Math.cos(W)),_=e.roundCoord(a+i*Math.sin(W));return[`M ${u} ${d}`,`A ${r} ${r} 0 ${b} 1 ${f} ${h}`,`L ${m} ${p}`,`A ${i} ${i} 0 ${b} 0 ${g} ${_}`,`Z`].join(` `)}static roundCoord(e){return Math.round(e*100)/100}},E=class extends m{activeIndexInternal=i(void 0);constructorItems={data:{item:T,parameters:()=>[this.props]},skeleton:ne.getConstrItem(this.props,this.naming),text:ee.getConstrItem(this.props)};constructor(e,t,n,r,i,a,C,W=!0){super(e,t,n,r,i,a,C,W)}get activeIndex(){return this.props.activeIndex===void 0?this.activeIndexInternal.value:this.props.activeIndex}get activeSlice(){let e=this.activeIndex;if(e!==void 0)return this.i(`data`).slices.value[e]}get aria(){return{...l.role(`figure`),...l.label(this.props.ariaLabel??this.i(`text`).chart)}}get binds(){return{...this.aria}}get centerDisplayValue(){let e=this.activeSlice;return e?this.props.showPercent?e.percentLabel:e.formattedValue:this.props.centerValue!==void 0&&this.props.centerValue!==``?String(this.props.centerValue):this.i(`data`).formattedTotal.value}get centerDisplayLabel(){let e=this.activeSlice;return e?e.label:this.props.centerLabel}get classes(){return{[this.naming.getStatusClass(`empty`)]:this.isRender()&&this.isEmpty()}}get emptyText(){return this.i(`text`).noData??`No data`}get expose(){return{setActiveIndex:e=>this.setActiveIndex(e),getActiveIndex:()=>this.activeIndex}}get styleOffsetX(){return this.naming.getStyle(`offsetX`)}get styleOffsetY(){return this.naming.getStyle(`offsetY`)}get styleOpacity(){return this.naming.getStyle(`opacity`)}isDonut(){return!!this.props.donut}isEmpty(){return this.i(`data`).slices.value.length===0}isInteractive(){return this.props.interactive!==!1}isRender(){return!this.props.clientOnly||this.isMounted.value}getPaletteClasses(e){return ce.getPaletteClasses(this.naming.getDesign(),e)}getSkeletonBackgroundClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classBackground,``)}getSkeletonNoneClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classNone,``)}getSkeletonTextClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classText,``)}getSkeletonTextVariantClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classTextVariant,``)}setActiveIndex(e){this.activeIndexInternal.value=e}onSliceEnter(e){this.isInteractive()&&(this.activeIndexInternal.value=e)}onSliceLeave(){this.isInteractive()&&(this.activeIndexInternal.value=void 0)}onSliceSelect(e){if(!this.isInteractive())return;let t=this.i(`data`).slices.value[e];t&&(this.activeIndexInternal.value=e,this.emits?.(`select`,t))}onSliceKeydown(e,t){if(!this.isInteractive())return;let n=this.i(`data`).slices.value.length;n!==0&&(e.key===`Enter`||e.key===` `?(e.preventDefault(),this.onSliceSelect(t)):e.key===`ArrowRight`||e.key===`ArrowDown`?(e.preventDefault(),this.activeIndexInternal.value=(t+1)%n):e.key===`ArrowLeft`||e.key===`ArrowUp`?(e.preventDefault(),this.activeIndexInternal.value=(t-1+n)%n):e.key===`Escape`&&(this.activeIndexInternal.value=void 0))}},D=class extends r{item;constructor(e,t,n,r=E){super(e,t,n),this.item=this.createLogic(r)}renderEmpty=()=>{let e=[];if(this.slots?.empty)return this.initSlot(`empty`,e),[p(`div`,{class:this.classes?.value.empty},e)];let t=this.item.getSkeletonBackgroundClass(),n=this.item.getSkeletonNoneClass();return[p(`div`,{class:this.classes?.value.empty,role:`status`},[p(`div`,{class:[this.classes?.value.emptyRing,t],"aria-hidden":`true`}),p(`div`,{class:[this.classes?.value.emptyLabel,n]},this.item.emptyText)])]};renderCenter=()=>{let e=!!this.slots?.center;if(!this.item.isDonut()&&!e)return[];let t=this.item.i(`data`),n=[];if(e)this.initSlot(`center`,n,{activeSlice:this.item.activeSlice,total:t.total,formattedTotal:t.formattedTotal.value});else{let e=this.item.getSkeletonTextClass(),t=this.item.getSkeletonTextVariantClass();n.push(p(`span`,{class:[this.classes?.value.centerValue,e]},this.item.centerDisplayValue)),this.item.centerDisplayLabel&&n.push(p(`span`,{class:[this.classes?.value.centerLabel,t]},this.item.centerDisplayLabel))}return[p(`div`,{class:this.classes?.value.center},n)]};renderVisual=()=>{let e=this.item.i(`data`).slices.value,t=this.item.activeIndex,n=this.item.isInteractive(),r=this.classes?.value.slice,i=this.naming.getStatusClass(`active`),a=this.naming.getStatusClass(`muted`),C=this.item.styleOffsetX,W=this.item.styleOffsetY,c=this.item.styleOpacity,b=this.item.getSkeletonBackgroundClass(),u=T.VIEWBOX_SIZE;return[p(`div`,{class:[this.classes?.value.visual,b]},[p(`svg`,{class:this.classes?.value.svg,viewBox:`0 0 ${u} ${u}`,focusable:`false`},e.map(e=>{let b=t===e.index,u=t!==void 0&&!b;return p(`path`,{key:e.key,class:[r,this.item.getPaletteClasses(e.palette),b?i:void 0,u?a:void 0],d:e.path,style:{[C]:String(e.offsetX),[W]:String(e.offsetY),...e.opacityFallback?{[c]:e.opacityFallback}:{}},role:n?`button`:`img`,tabindex:n?0:void 0,"aria-label":`${e.label}: ${e.formattedValue} (${e.percentLabel})`,"aria-pressed":n?String(b):void 0,onMouseenter:n?()=>this.item.onSliceEnter(e.index):void 0,onMouseleave:n?()=>this.item.onSliceLeave():void 0,onFocus:n?()=>this.item.onSliceEnter(e.index):void 0,onBlur:n?()=>this.item.onSliceLeave():void 0,onClick:n?()=>this.item.onSliceSelect(e.index):void 0,onKeydown:n?t=>this.item.onSliceKeydown(t,e.index):void 0})})),...this.renderCenter()])]};renderLegend=()=>{let e=this.item.i(`data`).slices.value;if(this.slots?.legend){let t=[];return this.initSlot(`legend`,t,{slices:e,activeIndex:this.item.activeIndex,selectSlice:e=>this.item.onSliceSelect(e)}),t}if(this.props.showLegend===!1)return[];let t=this.item.activeIndex,n=this.item.isInteractive(),r=this.props.showPercent!==!1,i=this.naming.getStatusClass(`active`),a=this.naming.getStatusClass(`muted`),C=this.item.styleOpacity,W=this.item.getSkeletonBackgroundClass(),c=this.item.getSkeletonTextClass(),b=this.item.getSkeletonTextVariantClass();return[p(`ul`,{class:this.classes?.value.legend},e.map(e=>{let u=t===e.index,d=t!==void 0&&!u,f=r?`${e.formattedValue} (${e.percentLabel})`:e.formattedValue;return p(`li`,{key:`${e.key}-legend`},[p(n?`button`:`div`,{type:n?`button`:void 0,class:[this.classes?.value.legendItem,this.item.getPaletteClasses(e.palette),u?i:void 0,d?a:void 0],style:e.opacityFallback?{[C]:e.opacityFallback}:void 0,"aria-pressed":n?String(u):void 0,onMouseenter:n?()=>this.item.onSliceEnter(e.index):void 0,onMouseleave:n?()=>this.item.onSliceLeave():void 0,onFocus:n?()=>this.item.onSliceEnter(e.index):void 0,onBlur:n?()=>this.item.onSliceLeave():void 0,onClick:n?()=>this.item.onSliceSelect(e.index):void 0},[p(`span`,{class:[this.classes?.value.legendMarker,W],"aria-hidden":`true`}),p(`span`,{class:[this.classes?.value.legendLabel,c]},e.label),p(`span`,{class:[this.classes?.value.legendValue,b]},f)])])}))]};renderContent=()=>this.item.isEmpty()?this.renderEmpty():[...this.renderVisual(),...this.renderLegend()];initExpose(){return this.item.expose}initClasses(){return{main:this.item.classes,visual:this.naming.getSubClass(`visual`),svg:this.naming.getSubClass(`svg`),slice:this.naming.getSubClass(`slice`),center:this.naming.getSubClass(`center`),centerValue:this.naming.getSubClass(`centerValue`),centerLabel:this.naming.getSubClass(`centerLabel`),legend:this.naming.getSubClass(`legend`),legendItem:this.naming.getSubClass(`legendItem`),legendMarker:this.naming.getSubClass(`legendMarker`),legendLabel:this.naming.getSubClass(`legendLabel`),legendValue:this.naming.getSubClass(`legendValue`),empty:this.naming.getSubClass(`empty`),emptyRing:this.naming.getSubClass(`emptyRing`),emptyLabel:this.naming.getSubClass(`emptyLabel`)}}initRender(){return p(`div`,f(this.getAttrs(),this.item.binds,this.getRootBindings()),this.item.isRender()?this.renderContent():[])}},O={innerRadius:.62,padAngle:1.5,startAngle:-90,showLegend:!0,showPercent:!0,interactive:!0,legendPosition:`right`,adaptive:`full`}})))()}var A,j;function M(){return(M=s((()=>{k(),A={legendPosition:[`bottom`,`right`],adaptive:[`full`,`compactAlways`,`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`],container:[`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},j={...O,legendPosition:`right`,adaptive:`compactSm`}})))()}var N;function P(){return(P=s((()=>{C(),b(),k(),M(),N=g({name:`D1ChartPieSimple`,inheritAttrs:!1,__name:`D1ChartPieSimple`,props:d({clientOnly:{type:Boolean},isSkeleton:{type:Boolean},textChart:{type:[String,Function]},textNoData:{type:[String,Function]},data:{},palettes:{},innerRadius:{},padAngle:{},startAngle:{},showLegend:{type:Boolean},showPercent:{type:Boolean},centerLabel:{},centerValue:{},activeIndex:{},interactive:{type:Boolean},ariaLabel:{},donut:{type:Boolean},legendPosition:{},adaptive:{},container:{},palette:{}},j),emits:[`select`],setup(e,{expose:t,emit:n}){let r=e,i=c(()=>({main:{"d1-chartPieSimple":!0,"d1-chartPieSimple--donut":r.donut,[`d1-chartPieSimple--legendPosition--${r.legendPosition}`]:a(A.legendPosition,r.legendPosition),[`d1-chartPieSimple--adaptive--${r.adaptive}`]:a(A.adaptive,r.adaptive),[`d1-chartPieSimple--container--${r.container}`]:a(A.container,r.container),[`d1-palette d1-palette--${r.palette}`]:a(A.palette,r.palette)}})),C=c(()=>({})),W=new D(`d1.chartPieSimple`,r,{emits:n,classes:i,styles:C}),b=W.render();return t(W.expose()),b}})})))()}var F;function I(){return(I=s((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=s((()=>{se(),M(),L=[{name:`activeIndex`,type:`number`},{name:`adaptive`,type:`string`,option:[`full`,`compactAlways`,`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`]},{name:`ariaLabel`,type:`string`},{name:`centerLabel`,type:`string`},{name:`centerValue`,type:`string | number`},{name:`clientOnly`,type:`boolean`},{name:`container`,type:`string`,option:[`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`]},{name:`data`,type:`ChartPieSimpleList`},{name:`donut`,type:`boolean`},{name:`innerRadius`,type:`number`},{name:`interactive`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`legendPosition`,type:`string`,option:[`bottom`,`right`]},{name:`padAngle`,type:`number`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`palettes`,type:`readonly string[]`},{name:`showLegend`,type:`boolean`},{name:`showPercent`,type:`boolean`},{name:`startAngle`,type:`number`},{name:`textChart`,type:`TextValue`},{name:`textNoData`,type:`TextValue`}],R=[{name:`center`,description:`Custom content rendered in the center of a donut chart / Пользовательский контент в центре кольцевой диаграммы`,properties:[{name:`props`,type:`(ChartPieSimpleCenterSlotProps) | undefined`}]},{name:`empty`,description:`Custom empty state slot rendered when data is empty / Пользовательский слот пустого состояния при отсутствии данных`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`legend`,description:`Custom legend slot replacing the built-in legend / Пользовательский слот легенды`,properties:[{name:`props`,type:`(ChartPieSimpleLegendSlotProps) | undefined`}]}],z=[{name:`select`,description:`Fired when a slice or its legend entry is selected / Вызывается при выборе сегмента или пункта легенды`,properties:[{name:`slice`,type:`ChartPieSimpleSlice`}]}],B={component:`ChartPieSimple`,props:L,slots:R,events:z,defaults:j,wikiDesign:oe}})))()}var H;function U(){return(U=s((()=>{ie(),o(),V(),H=new re(B.component,B.props,B.defaults,B.wikiDesign,ae,y)})))()}var t=e({ChartPieSimple:()=>J,ChartPieSimpleEmptyAndSkeleton:()=>X,ChartPieSimpleModes:()=>Y,ChartPieSimpleTestInteractionAndSingleSlice:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=s((()=>{_(),I(),U(),de(),u(),{expect:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/ChartPieSimple`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1ChartPieSimple:F},setup:()=>({args:e}),template:`
      <D1ChartPieSimple
      v-bind="args"
      aria-label="Channel share"
      donut
      center-label="Total"
      :data="args.data ?? [{ label: 'Organic', value: 520 }, { label: 'Paid', value: 310 }, { label: 'Direct', value: 170 }]"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-chartPieSimple`);await G(t).toBeInTheDocument(),await G(t).toHaveAttribute(`role`,`figure`),await G(t?.querySelectorAll(`.d1-chartPieSimple__slice`).length).toBe(3),await G(t?.querySelectorAll(`.d1-chartPieSimple__legendItem`).length).toBe(3)}},Y={name:`Круговой и кольцевой режимы`,render:()=>({components:{D1ChartPieSimple:F},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Pie</div>
            <D1ChartPieSimple
              data-testid="pie-solid"
              aria-label="Solid pie chart"
              legend-position="bottom"
              :data="[{ label: 'Alpha', value: 50 }, { label: 'Beta', value: 30 }, { label: 'Gamma', value: 20 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Donut</div>
            <D1ChartPieSimple
              data-testid="pie-donut"
              aria-label="Donut chart"
              donut
              center-label="Orders"
              legend-position="right"
              :data="[{ label: 'Alpha', value: 50 }, { label: 'Beta', value: 30 }, { label: 'Gamma', value: 20 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="pie-solid"]`),n=e.querySelector(`[data-testid="pie-donut"]`);await G(t).toHaveClass(`d1-chartPieSimple--legendPosition--bottom`),await G(t?.querySelector(`.d1-chartPieSimple__center`)).toBeNull(),await G(n).toHaveClass(`d1-chartPieSimple--donut`),await G(n?.querySelector(`.d1-chartPieSimple__centerLabel`)?.textContent).toBe(`Orders`)}},X={name:`Пустое состояние и скелетон`,render:()=>({components:{D1ChartPieSimple:F,D1Skeleton:et},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Empty</div>
            <D1ChartPieSimple
              data-testid="pie-empty"
              aria-label="Empty pie chart"
              text-no-data="No records"
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Skeleton</div>
            <D1Skeleton :active="true">
              <D1ChartPieSimple
                data-testid="pie-skeleton"
                aria-label="Loading pie chart"
                donut
                is-skeleton
                center-label="Loading"
                :data="[{ label: 'Alpha', value: 50 }, { label: 'Beta', value: 50 }]"
              />
            </D1Skeleton>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="pie-empty"]`),n=e.querySelector(`[data-testid="pie-skeleton"]`);await G(t).toHaveClass(`d1-chartPieSimple--empty`),await G(t?.querySelector(`.d1-chartPieSimple__emptyLabel`)?.textContent).toBe(`No records`),await G(n?.querySelector(`.d1-chartPieSimple__visual`)).toBeInTheDocument()}},Z={name:`Тест: Выбор в легенде, один сегмент 100% и неинтерактивный режим`,render:()=>({components:{D1ChartPieSimple:F},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">interactive donut</div>
            <D1ChartPieSimple
              data-testid="pie-interactive"
              aria-label="Interactive donut"
              donut
              center-label="All"
              :inner-radius="0.65"
              :pad-angle="2"
              :start-angle="-90"
              :data="[{ label: 'First', value: 70 }, { label: 'Second', value: 30 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">single slice, no legend</div>
            <D1ChartPieSimple
              data-testid="pie-single"
              aria-label="Single slice pie"
              :show-legend="false"
              :interactive="false"
              :data="[{ label: 'Only', value: 100 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="pie-interactive"]`),n=e.querySelector(`[data-testid="pie-single"]`),r=t?.querySelectorAll(`.d1-chartPieSimple__legendItem`)?.[1];await G(r).toBeInTheDocument(),r&&(await K.click(r),await G(t?.querySelector(`.d1-chartPieSimple__centerLabel`)?.textContent).toBe(`Second`)),await G(n?.querySelectorAll(`.d1-chartPieSimple__slice`).length).toBe(1),await G(n?.querySelector(`.d1-chartPieSimple__legend`)).toBeNull()}},Q=[`ChartPieSimple`,`ChartPieSimpleModes`,`ChartPieSimpleEmptyAndSkeleton`,`ChartPieSimpleTestInteractionAndSingleSlice`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartPieSimple },
    setup: () => ({ args }),
    template: \`
      <D1ChartPieSimple
      v-bind="args"
      aria-label="Channel share"
      donut
      center-label="Total"
      :data="args.data ?? [{ label: 'Organic', value: 520 }, { label: 'Paid', value: 310 }, { label: 'Direct', value: 170 }]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartPieSimple')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'figure')
    await expect(component?.querySelectorAll('.d1-chartPieSimple__slice').length).toBe(3)
    await expect(component?.querySelectorAll('.d1-chartPieSimple__legendItem').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Круговой и кольцевой режимы',
  render: () => ({
    components: { D1ChartPieSimple },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Pie</div>
            <D1ChartPieSimple
              data-testid="pie-solid"
              aria-label="Solid pie chart"
              legend-position="bottom"
              :data="[{ label: 'Alpha', value: 50 }, { label: 'Beta', value: 30 }, { label: 'Gamma', value: 20 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Donut</div>
            <D1ChartPieSimple
              data-testid="pie-donut"
              aria-label="Donut chart"
              donut
              center-label="Orders"
              legend-position="right"
              :data="[{ label: 'Alpha', value: 50 }, { label: 'Beta', value: 30 }, { label: 'Gamma', value: 20 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const solidElement = canvasElement.querySelector('[data-testid="pie-solid"]')
    const donutElement = canvasElement.querySelector('[data-testid="pie-donut"]')
    await expect(solidElement).toHaveClass('d1-chartPieSimple--legendPosition--bottom')
    await expect(solidElement?.querySelector('.d1-chartPieSimple__center')).toBeNull()
    await expect(donutElement).toHaveClass('d1-chartPieSimple--donut')
    await expect(donutElement?.querySelector('.d1-chartPieSimple__centerLabel')?.textContent).toBe('Orders')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Пустое состояние и скелетон',
  render: () => ({
    components: { D1ChartPieSimple, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Empty</div>
            <D1ChartPieSimple
              data-testid="pie-empty"
              aria-label="Empty pie chart"
              text-no-data="No records"
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Skeleton</div>
            <D1Skeleton :active="true">
              <D1ChartPieSimple
                data-testid="pie-skeleton"
                aria-label="Loading pie chart"
                donut
                is-skeleton
                center-label="Loading"
                :data="[{ label: 'Alpha', value: 50 }, { label: 'Beta', value: 50 }]"
              />
            </D1Skeleton>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const emptyElement = canvasElement.querySelector('[data-testid="pie-empty"]')
    const skeletonElement = canvasElement.querySelector('[data-testid="pie-skeleton"]')
    await expect(emptyElement).toHaveClass('d1-chartPieSimple--empty')
    await expect(emptyElement?.querySelector('.d1-chartPieSimple__emptyLabel')?.textContent).toBe('No records')
    await expect(skeletonElement?.querySelector('.d1-chartPieSimple__visual')).toBeInTheDocument()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Выбор в легенде, один сегмент 100% и неинтерактивный режим',
  render: () => ({
    components: { D1ChartPieSimple },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">interactive donut</div>
            <D1ChartPieSimple
              data-testid="pie-interactive"
              aria-label="Interactive donut"
              donut
              center-label="All"
              :inner-radius="0.65"
              :pad-angle="2"
              :start-angle="-90"
              :data="[{ label: 'First', value: 70 }, { label: 'Second', value: 30 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">single slice, no legend</div>
            <D1ChartPieSimple
              data-testid="pie-single"
              aria-label="Single slice pie"
              :show-legend="false"
              :interactive="false"
              :data="[{ label: 'Only', value: 100 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const interactiveElement = canvasElement.querySelector('[data-testid="pie-interactive"]')
    const singleElement = canvasElement.querySelector('[data-testid="pie-single"]')
    const secondLegend = interactiveElement?.querySelectorAll<HTMLButtonElement>('.d1-chartPieSimple__legendItem')?.[1]
    await expect(secondLegend).toBeInTheDocument()
    if (secondLegend) {
      await userEvent.click(secondLegend)
      await expect(interactiveElement?.querySelector('.d1-chartPieSimple__centerLabel')?.textContent).toBe('Second')
    }
    await expect(singleElement?.querySelectorAll('.d1-chartPieSimple__slice').length).toBe(1)
    await expect(singleElement?.querySelector('.d1-chartPieSimple__legend')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,t as i,X as n,H as o,Y as r,U as s,J as t};