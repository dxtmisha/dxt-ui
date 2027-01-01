import{n as K,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B,O as r,V,Vn as C,W,Yn as s,b,dr as l,fr as u,h,i,or as p,rr as m,vi as d,yi as g,zt as _}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as y,t as c}from"./AriaStaticInclude-BETaxNx0-CjxR1IYm.js";import{n as x,t as S}from"./TextInclude-BohJ98qL-CAHKJYGy.js";import{n as ee,t as te}from"./SkeletonInclude-Dwxu1AHn-BwOaGxyF.js";import{d as ne,f as re,n as ie,o as ae,s as oe,t as se}from"./wiki-B-HQl-Q9.js";import{a,n as w,o,t as E}from"./ChartContextInclude-DS_8bLqc-C8dVQeJf.js";var D,O,k,A;function j(){return(j=K((()=>{b(),_(),a(),c(),E(),S(),ee(),C(),D=class e{props;static RANGE_OPACITIES=[`0.14`,`0.09`,`0.05`];constructor(e){this.props=e}items=h(()=>{let t=this.props.data;if(!t||t.length===0)return[];let r=t.filter(e=>W(e.value)&&Number.isFinite(e.value)&&e.value>=0);if(r.length===0)return[];let V=B.getInstance(),C=new Set;return r.map((t,B)=>{let r=W(t.target)&&Number.isFinite(t.target)&&t.target>=0?t.target:void 0,s=(t.ranges??[]).filter(e=>W(e)&&Number.isFinite(e)&&e>0).sort((e,t)=>e-t),b=s.length>0?s[s.length-1]:0,l=Math.max(t.value,r??0,b,1),u=W(t.max)&&Number.isFinite(t.max)&&t.max>0?t.max:l,h=Math.min(100,Math.max(0,Math.round(t.value/u*1e4)/100)),i=r===void 0?void 0:Math.min(100,Math.max(0,Math.round(r/u*1e4)/100)),p=r!==void 0&&r>0?r:u,m=p>0?Math.round(t.value/p*1e3)/10:0,d=r!==void 0&&t.value>=r,g=t.valueLabel??V.number(t.value),_=r===void 0?void 0:t.targetLabel??V.number(r),n=`${V.number(m)}%`,y=t.key??`${t.label||`bullet`}-${B}`,c=o.getUniqueKey(y,C),x=s.map((t,B)=>{let r=Math.min(100,Math.max(0,Math.round(t/u*1e4)/100));return{key:`${c}-range-${B}`,widthPercent:`${r}%`,opacity:e.RANGE_OPACITIES[B]??`0.05`}}).reverse();return{key:c,index:B,label:t.label,value:t.value,target:r,scaleMax:u,formattedValue:g,formattedTarget:_,completionPercent:m,completionLabel:n,barWidthPercent:`${h}%`,targetPositionPercent:i===void 0?void 0:`${i}%`,isAchieved:d,ranges:x,palette:t.palette}})},[])},O=class extends i{constructorItems={data:{item:D,parameters:()=>[this.props]},skeleton:te.getConstrItem(this.props,this.naming),text:x.getConstrItem(this.props)};constructor(e,t,B,r,V,C,W,s=!0){super(e,t,B,r,V,C,W,s)}get aria(){return{...y.role(`figure`),...y.label(this.props.ariaLabel??this.i(`text`).chart)}}get binds(){return{...this.aria}}get classes(){return{[this.naming.getStatusClass(`empty`)]:this.isRender()&&this.isEmpty()}}get emptyText(){return this.i(`text`).noData??`No data`}get styleSize(){return this.naming.getStyle(`size`)}get styleTarget(){return this.naming.getStyle(`target`)}get styleRangeWidth(){return this.naming.getStyle(`rangeWidth`)}get styleRangeOpacity(){return this.naming.getStyle(`rangeOpacity`)}isEmpty(){return this.i(`data`).items.value.length===0}isRender(){return!this.props.clientOnly||this.isMounted.value}getPaletteClasses(e){return w.getPaletteClasses(this.naming.getDesign(),e)}getSkeletonBackgroundClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classBackground,``)}getSkeletonNoneClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classNone,``)}getSkeletonTextClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classText,``)}getSkeletonTextVariantClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classTextVariant,``)}},k=class extends r{item;constructor(e,t,B,r=O){super(e,t,B),this.item=this.createLogic(r)}renderEmpty=()=>{let e=[];if(this.slots?.empty)return this.initSlot(`empty`,e),[p(`div`,{class:this.classes?.value.empty},e)];let t=this.item.getSkeletonBackgroundClass(),B=this.item.getSkeletonNoneClass();return[p(`div`,{class:this.classes?.value.empty},[p(`div`,{class:[this.classes?.value.emptyTrack,t],"aria-hidden":`true`},[p(`span`,{class:[this.classes?.value.emptyTarget,B]})]),p(`div`,{class:[this.classes?.value.emptyLabel,B]},this.item.emptyText)])]};renderItems=()=>{let e=this.item.i(`data`).items.value;if(e.length===0)return this.renderEmpty();let t=this.props.showTarget!==!1,B=this.props.showPercent!==!1,r=this.naming.getStatusClass(`achieved`),V=this.item.styleSize,C=this.item.styleTarget,W=this.item.styleRangeWidth,s=this.item.styleRangeOpacity,b=this.item.getSkeletonBackgroundClass(),l=this.item.getSkeletonNoneClass(),u=this.item.getSkeletonTextClass(),h=this.item.getSkeletonTextVariantClass();return e.map(e=>{let i=B?`${e.formattedValue} (${e.completionLabel})`:e.formattedValue;return p(`div`,{key:e.key,class:[this.classes?.value.item,this.item.getPaletteClasses(e.palette),e.isAchieved?r:void 0],style:{[V]:e.barWidthPercent,...e.targetPositionPercent?{[C]:e.targetPositionPercent}:{}}},[p(`div`,{class:this.classes?.value.header},[p(`span`,{class:[this.classes?.value.label,u]},e.label),p(`div`,{class:this.classes?.value.values},[p(`span`,{class:[this.classes?.value.value,u]},i),...t&&e.formattedTarget?[p(`span`,{class:[this.classes?.value.targetValue,h]},`/ ${e.formattedTarget}`)]:[]])]),p(`div`,{class:this.classes?.value.track,role:`meter`,"aria-label":e.label,"aria-valuemin":0,"aria-valuemax":e.scaleMax,"aria-valuenow":e.value},[...e.ranges.map(e=>p(`span`,{key:e.key,class:[this.classes?.value.range,l],"aria-hidden":`true`,style:{[W]:e.widthPercent,[s]:e.opacity}})),p(`span`,{class:[this.classes?.value.bar,b],"aria-hidden":`true`}),...t&&e.targetPositionPercent?[p(`span`,{class:[this.classes?.value.target,l],"aria-hidden":`true`})]:[]])])})};initClasses(){return{main:this.item.classes,item:this.naming.getSubClass(`item`),header:this.naming.getSubClass(`header`),label:this.naming.getSubClass(`label`),values:this.naming.getSubClass(`values`),value:this.naming.getSubClass(`value`),targetValue:this.naming.getSubClass(`targetValue`),track:this.naming.getSubClass(`track`),range:this.naming.getSubClass(`range`),bar:this.naming.getSubClass(`bar`),target:this.naming.getSubClass(`target`),empty:this.naming.getSubClass(`empty`),emptyTrack:this.naming.getSubClass(`emptyTrack`),emptyTarget:this.naming.getSubClass(`emptyTarget`),emptyLabel:this.naming.getSubClass(`emptyLabel`)}}initRender(){return p(`div`,u(this.getAttrs(),this.item.binds,this.getRootBindings()),this.item.isRender()?this.renderItems():[])}},A={showTarget:!0,showPercent:!0,size:`md`,adaptive:`full`}})))()}var M,N;function P(){return(P=K((()=>{j(),M={size:[`sm`,`md`,`lg`],adaptive:[`full`,`compactAlways`,`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`],container:[`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},N={...A,size:`md`,adaptive:`compactSm`}})))()}var F;function I(){return(I=K((()=>{C(),b(),j(),P(),F=m({name:`D1ChartBulletSimple`,inheritAttrs:!1,__name:`D1ChartBulletSimple`,props:l({clientOnly:{type:Boolean},isSkeleton:{type:Boolean},textChart:{type:[String,Function]},textNoData:{type:[String,Function]},data:{},showTarget:{type:Boolean},showPercent:{type:Boolean},ariaLabel:{},size:{},adaptive:{},container:{},palette:{}},N),setup(e,{expose:t,emit:B}){let r=e,C=s(()=>({main:{"d1-chartBulletSimple":!0,[`d1-chartBulletSimple--size--${r.size}`]:V(M.size,r.size),[`d1-chartBulletSimple--adaptive--${r.adaptive}`]:V(M.adaptive,r.adaptive),[`d1-chartBulletSimple--container--${r.container}`]:V(M.container,r.container),[`d1-palette d1-palette--${r.palette}`]:V(M.palette,r.palette)}})),W=s(()=>({})),b=new k(`d1.chartBulletSimple`,r,{emits:B,classes:C,styles:W}),l=b.render();return t(b.expose()),l}})})))()}var L;function R(){return(R=K((()=>{I(),L=F})))()}var z,v,f,H;function U(){return(U=K((()=>{se(),P(),z=[{name:`adaptive`,type:`string`,option:[`full`,`compactAlways`,`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`]},{name:`ariaLabel`,type:`string`},{name:`clientOnly`,type:`boolean`},{name:`container`,type:`string`,option:[`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`]},{name:`data`,type:`ChartBulletSimpleList`},{name:`isSkeleton`,type:`boolean`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`showPercent`,type:`boolean`},{name:`showTarget`,type:`boolean`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`textChart`,type:`TextValue`},{name:`textNoData`,type:`TextValue`}],v=[{name:`empty`,description:`Custom empty state slot rendered when data is empty / Пользовательский слот пустого состояния`,properties:[{name:`props`,type:`(() => any) | undefined`}]}],f=[],H={component:`ChartBulletSimple`,props:z,slots:v,events:f,defaults:N,wikiDesign:ie}})))()}var T;function G(){return(G=K((()=>{re(),ae(),U(),T=new ne(H.component,H.props,H.defaults,H.wikiDesign,oe,n)})))()}var t=e({ChartBulletSimple:()=>Y,ChartBulletSimpleSizesAndRanges:()=>X,ChartBulletSimpleTestEmptyAndOptions:()=>Z,__namedExportsOrder:()=>Q,default:()=>J}),q,J,Y,X,Z,Q;function $(){return($=K((()=>{d(),R(),G(),g(),{expect:q}=__STORYBOOK_MODULE_TEST__,J={title:`Ui/ChartBulletSimple`,component:L,parameters:{design:`d1`,docs:{description:{component:T.getDescription()}}},argTypes:T.getWiki(),args:T.getValues()},Y={render:e=>({components:{D1ChartBulletSimple:L},setup:()=>({args:e}),template:`
      <D1ChartBulletSimple
      v-bind="args"
      aria-label="Quarterly KPIs"
      :data="args.data ?? [{ label: 'Revenue', value: 92, target: 80, max: 100, ranges: [50, 80, 100] }, { label: 'Signups', value: 64, target: 85, max: 100, ranges: [40, 75, 100] }]"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-chartBulletSimple`);await q(t).toBeInTheDocument(),await q(t).toHaveAttribute(`role`,`figure`),await q(t?.querySelectorAll(`.d1-chartBulletSimple__item`).length).toBe(2),await q(t?.querySelectorAll(`.d1-chartBulletSimple__target`).length).toBe(2)}},X={name:`Размеры и фоновые зоны`,render:()=>({components:{D1ChartBulletSimple:L},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">sm</div>
            <D1ChartBulletSimple
              data-testid="bullet-sm"
              aria-label="Small bullet KPI"
              size="sm"
              :data="[{ label: 'SLA Uptime', value: 98, target: 95, max: 100 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">lg + ranges</div>
            <D1ChartBulletSimple
              data-testid="bullet-lg"
              aria-label="Large bullet KPI with ranges"
              size="lg"
              :data="[{ label: 'Budget', value: 72, target: 85, max: 100, ranges: [50, 80, 100] }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="bullet-sm"]`),B=e.querySelector(`[data-testid="bullet-lg"]`);await q(t).toHaveClass(`d1-chartBulletSimple--size--sm`),await q(t?.querySelector(`.d1-chartBulletSimple__item`)).toHaveClass(`d1-chartBulletSimple--achieved`),await q(B).toHaveClass(`d1-chartBulletSimple--size--lg`),await q(B?.querySelectorAll(`.d1-chartBulletSimple__range`).length).toBe(3)}},Z={name:`Тест: Пустое состояние, скрытая цель и классы скелетона`,render:()=>({components:{D1ChartBulletSimple:L},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty</div>
            <D1ChartBulletSimple
              data-testid="bullet-empty"
              aria-label="Empty bullet KPI"
              text-no-data="No KPI targets"
              is-skeleton
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">no target</div>
            <D1ChartBulletSimple
              data-testid="bullet-no-target"
              aria-label="Bullet without target"
              :show-target="false"
              :data="[{ label: 'Tasks', value: 60, target: 80, max: 100 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="bullet-empty"]`),B=e.querySelector(`[data-testid="bullet-no-target"]`);await q(t).toHaveClass(`d1-chartBulletSimple--empty`),await q(t?.querySelector(`.d1-chartBulletSimple__emptyLabel`)?.textContent).toBe(`No KPI targets`),await q(B?.querySelector(`.d1-chartBulletSimple__target`)).toBeNull()}},Q=[`ChartBulletSimple`,`ChartBulletSimpleSizesAndRanges`,`ChartBulletSimpleTestEmptyAndOptions`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartBulletSimple },
    setup: () => ({ args }),
    template: \`
      <D1ChartBulletSimple
      v-bind="args"
      aria-label="Quarterly KPIs"
      :data="args.data ?? [{ label: 'Revenue', value: 92, target: 80, max: 100, ranges: [50, 80, 100] }, { label: 'Signups', value: 64, target: 85, max: 100, ranges: [40, 75, 100] }]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartBulletSimple')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'figure')
    await expect(component?.querySelectorAll('.d1-chartBulletSimple__item').length).toBe(2)
    await expect(component?.querySelectorAll('.d1-chartBulletSimple__target').length).toBe(2)
  }
  // :story-main [!] System label / Системная метка
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Размеры и фоновые зоны',
  render: () => ({
    components: { D1ChartBulletSimple },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">sm</div>
            <D1ChartBulletSimple
              data-testid="bullet-sm"
              aria-label="Small bullet KPI"
              size="sm"
              :data="[{ label: 'SLA Uptime', value: 98, target: 95, max: 100 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">lg + ranges</div>
            <D1ChartBulletSimple
              data-testid="bullet-lg"
              aria-label="Large bullet KPI with ranges"
              size="lg"
              :data="[{ label: 'Budget', value: 72, target: 85, max: 100, ranges: [50, 80, 100] }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const smallElement = canvasElement.querySelector('[data-testid="bullet-sm"]')
    const largeElement = canvasElement.querySelector('[data-testid="bullet-lg"]')
    await expect(smallElement).toHaveClass('d1-chartBulletSimple--size--sm')
    await expect(smallElement?.querySelector('.d1-chartBulletSimple__item')).toHaveClass('d1-chartBulletSimple--achieved')
    await expect(largeElement).toHaveClass('d1-chartBulletSimple--size--lg')
    await expect(largeElement?.querySelectorAll('.d1-chartBulletSimple__range').length).toBe(3)
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пустое состояние, скрытая цель и классы скелетона',
  render: () => ({
    components: { D1ChartBulletSimple },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty</div>
            <D1ChartBulletSimple
              data-testid="bullet-empty"
              aria-label="Empty bullet KPI"
              text-no-data="No KPI targets"
              is-skeleton
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">no target</div>
            <D1ChartBulletSimple
              data-testid="bullet-no-target"
              aria-label="Bullet without target"
              :show-target="false"
              :data="[{ label: 'Tasks', value: 60, target: 80, max: 100 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const emptyElement = canvasElement.querySelector('[data-testid="bullet-empty"]')
    const noTargetElement = canvasElement.querySelector('[data-testid="bullet-no-target"]')
    await expect(emptyElement).toHaveClass('d1-chartBulletSimple--empty')
    await expect(emptyElement?.querySelector('.d1-chartBulletSimple__emptyLabel')?.textContent).toBe('No KPI targets')
    await expect(noTargetElement?.querySelector('.d1-chartBulletSimple__target')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{T as a,$ as i,X as n,G as o,t as r,Y as t};