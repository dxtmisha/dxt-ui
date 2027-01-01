import{n as K,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B,O as r,V,Vn as C,W,Yn as s,b,dr as l,fr as u,h,i,or as p,rr as m,vi as d,yi as g,zt as _}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as y,t as c}from"./AriaStaticInclude-BETaxNx0-CjxR1IYm.js";import{n as x,t as ee}from"./TextInclude-BohJ98qL-CAHKJYGy.js";import{n as te,t as ne}from"./SkeletonInclude-Dwxu1AHn-BwOaGxyF.js";import{d as re,f as ie,n as ae,o as oe,s as se,t as S}from"./wiki-B-HQl-Q9.js";import{a,n as w,o,t as E}from"./ChartContextInclude-DS_8bLqc-C8dVQeJf.js";var D,O,k,A;function j(){return(j=K((()=>{b(),_(),a(),c(),E(),ee(),te(),C(),D=class e{props;static FALLBACK_OPACITIES=[`1`,`0.84`,`0.68`,`0.52`,`0.38`,`0.28`];constructor(e){this.props=e}stages=h(()=>{let t=this.props.data;if(!t||t.length===0)return[];let r=t.filter(e=>W(e.value)&&Number.isFinite(e.value)&&e.value>=0);if(r.length===0)return[];let V=r.reduce((e,t)=>Math.max(e,t.value),0),C=r[0].value,s=B.getInstance(),b=this.props.palettes,l=new Set;return r.map((t,B)=>{let W=V>0?Math.round(t.value/V*1e4)/100:0,u=C>0?Math.round(t.value/C*1e3)/10:0,h=B>0?r[B-1].value:void 0,i=h!==void 0&&h>0?Math.round(t.value/h*1e3)/10:void 0,p=t.valueLabel??s.number(t.value),m=`${s.number(u)}%`,d=i===void 0?void 0:`${s.number(i)}%`,g=t.palette??(b&&b.length>0?b[B%b.length]:void 0),_=t.key??`${t.label||`stage`}-${B}`;return{key:o.getUniqueKey(_,l),index:B,label:t.label,value:t.value,formattedValue:p,widthPercent:`${W}%`,totalPercent:u,totalPercentLabel:m,conversionPercent:i,conversionLabel:d,palette:g,opacityFallback:g?void 0:e.FALLBACK_OPACITIES[B%e.FALLBACK_OPACITIES.length]}})},[])},O=class extends i{static EMPTY_BAR_SIZES=[`100%`,`74%`,`48%`,`28%`];constructorItems={data:{item:D,parameters:()=>[this.props]},skeleton:ne.getConstrItem(this.props,this.naming),text:x.getConstrItem(this.props)};constructor(e,t,B,r,V,C,W,s=!0){super(e,t,B,r,V,C,W,s)}get aria(){return{...y.role(`figure`),...y.label(this.props.ariaLabel??this.i(`text`).chart)}}get binds(){return{...this.aria}}get classes(){return{[this.naming.getStatusClass(`empty`)]:this.isRender()&&this.isEmpty()}}get emptyText(){return this.i(`text`).noData??`No data`}get styleSize(){return this.naming.getStyle(`size`)}get styleOpacity(){return this.naming.getStyle(`opacity`)}isEmpty(){return this.i(`data`).stages.value.length===0}isRender(){return!this.props.clientOnly||this.isMounted.value}getPaletteClasses(e){return w.getPaletteClasses(this.naming.getDesign(),e)}getSkeletonBackgroundClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classBackground,``)}getSkeletonNoneClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classNone,``)}getSkeletonTextClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classText,``)}getSkeletonTextVariantClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classTextVariant,``)}},k=class extends r{item;constructor(e,t,B,r=O){super(e,t,B),this.item=this.createLogic(r)}renderEmpty=()=>{let e=[];if(this.slots?.empty)return this.initSlot(`empty`,e),[p(`div`,{class:this.classes?.value.empty},e)];let t=this.item.styleSize,B=this.item.getSkeletonBackgroundClass(),r=this.item.getSkeletonNoneClass();return[p(`div`,{class:this.classes?.value.empty},[p(`div`,{class:this.classes?.value.emptyBars,"aria-hidden":`true`},O.EMPTY_BAR_SIZES.map((e,r)=>p(`div`,{key:`empty-funnel-${r}`,class:[this.classes?.value.emptyBar,B],style:{[t]:e}}))),p(`div`,{class:[this.classes?.value.emptyLabel,r]},this.item.emptyText)])]};renderStages=()=>{let e=this.item.i(`data`).stages.value;if(e.length===0)return this.renderEmpty();let t=this.props.showConversion!==!1,B=this.props.showPercent!==!1,r=this.item.styleSize,V=this.item.styleOpacity,C=this.item.getSkeletonBackgroundClass(),W=this.item.getSkeletonTextClass(),s=this.item.getSkeletonTextVariantClass(),b=this.item.getSkeletonNoneClass();return e.map(e=>{let l=B?`${e.formattedValue} (${e.totalPercentLabel})`:e.formattedValue;return p(`div`,{key:e.key,class:[this.classes?.value.item,this.item.getPaletteClasses(e.palette)],style:{[r]:e.widthPercent,...e.opacityFallback?{[V]:e.opacityFallback}:{}}},[p(`div`,{class:this.classes?.value.header},[p(`span`,{class:[this.classes?.value.label,W]},e.label),p(`div`,{class:this.classes?.value.meta},[...t&&e.conversionLabel?[p(`span`,{class:[this.classes?.value.conversion,b]},`→ ${e.conversionLabel}`)]:[],p(`span`,{class:[this.classes?.value.value,s]},l)])]),p(`div`,{class:this.classes?.value.track,"aria-hidden":`true`},[p(`div`,{class:[this.classes?.value.bar,C]})])])})};initClasses(){return{main:this.item.classes,item:this.naming.getSubClass(`item`),header:this.naming.getSubClass(`header`),label:this.naming.getSubClass(`label`),meta:this.naming.getSubClass(`meta`),value:this.naming.getSubClass(`value`),conversion:this.naming.getSubClass(`conversion`),track:this.naming.getSubClass(`track`),bar:this.naming.getSubClass(`bar`),empty:this.naming.getSubClass(`empty`),emptyBars:this.naming.getSubClass(`emptyBars`),emptyBar:this.naming.getSubClass(`emptyBar`),emptyLabel:this.naming.getSubClass(`emptyLabel`)}}initRender(){return p(`div`,u(this.getAttrs(),this.item.binds,this.getRootBindings()),this.item.isRender()?this.renderStages():[])}},A={showConversion:!0,showPercent:!0,align:`center`,adaptive:`full`}})))()}var M,N;function P(){return(P=K((()=>{j(),M={align:[`start`,`center`],adaptive:[`full`,`compactAlways`,`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`],container:[`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},N={...A,align:`center`,adaptive:`compactSm`}})))()}var F;function I(){return(I=K((()=>{C(),b(),j(),P(),F=m({name:`D1ChartFunnelSimple`,inheritAttrs:!1,__name:`D1ChartFunnelSimple`,props:l({clientOnly:{type:Boolean},isSkeleton:{type:Boolean},textChart:{type:[String,Function]},textNoData:{type:[String,Function]},data:{},palettes:{},showConversion:{type:Boolean},showPercent:{type:Boolean},ariaLabel:{},align:{},adaptive:{},container:{},palette:{}},N),setup(e,{expose:t,emit:B}){let r=e,C=s(()=>({main:{"d1-chartFunnelSimple":!0,[`d1-chartFunnelSimple--align--${r.align}`]:V(M.align,r.align),[`d1-chartFunnelSimple--adaptive--${r.adaptive}`]:V(M.adaptive,r.adaptive),[`d1-chartFunnelSimple--container--${r.container}`]:V(M.container,r.container),[`d1-palette d1-palette--${r.palette}`]:V(M.palette,r.palette)}})),W=s(()=>({})),b=new k(`d1.chartFunnelSimple`,r,{emits:B,classes:C,styles:W}),l=b.render();return t(b.expose()),l}})})))()}var L;function R(){return(R=K((()=>{I(),L=F})))()}var z,v,f,H;function U(){return(U=K((()=>{S(),P(),z=[{name:`adaptive`,type:`string`,option:[`full`,`compactAlways`,`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`]},{name:`align`,type:`string`,option:[`start`,`center`]},{name:`ariaLabel`,type:`string`},{name:`clientOnly`,type:`boolean`},{name:`container`,type:`string`,option:[`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`]},{name:`data`,type:`ChartFunnelSimpleList`},{name:`isSkeleton`,type:`boolean`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`palettes`,type:`readonly string[]`},{name:`showConversion`,type:`boolean`},{name:`showPercent`,type:`boolean`},{name:`textChart`,type:`TextValue`},{name:`textNoData`,type:`TextValue`}],v=[{name:`empty`,description:`Custom empty state slot rendered when data is empty / Пользовательский слот пустого состояния`,properties:[{name:`props`,type:`(() => any) | undefined`}]}],f=[],H={component:`ChartFunnelSimple`,props:z,slots:v,events:f,defaults:N,wikiDesign:ae}})))()}var T;function G(){return(G=K((()=>{ie(),oe(),U(),T=new re(H.component,H.props,H.defaults,H.wikiDesign,se,n)})))()}var t=e({ChartFunnelSimple:()=>Y,ChartFunnelSimpleAlignment:()=>X,ChartFunnelSimpleTestEmptyAndAdaptive:()=>Z,__namedExportsOrder:()=>Q,default:()=>J}),q,J,Y,X,Z,Q;function $(){return($=K((()=>{d(),R(),G(),g(),{expect:q}=__STORYBOOK_MODULE_TEST__,J={title:`Ui/ChartFunnelSimple`,component:L,parameters:{design:`d1`,docs:{description:{component:T.getDescription()}}},argTypes:T.getWiki(),args:T.getValues()},Y={render:e=>({components:{D1ChartFunnelSimple:L},setup:()=>({args:e}),template:`
      <D1ChartFunnelSimple
      v-bind="args"
      aria-label="Checkout funnel"
      :data="args.data ?? [{ label: 'Visits', value: 1000 }, { label: 'Cart', value: 520 }, { label: 'Checkout', value: 260 }, { label: 'Paid', value: 130 }]"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-chartFunnelSimple`);await q(t).toBeInTheDocument(),await q(t).toHaveAttribute(`role`,`figure`),await q(t?.querySelectorAll(`.d1-chartFunnelSimple__item`).length).toBe(4),await q(t?.querySelectorAll(`.d1-chartFunnelSimple__conversion`).length).toBe(3)}},X={name:`Выравнивание и отображение конверсии`,render:()=>({components:{D1ChartFunnelSimple:L},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">center</div>
            <D1ChartFunnelSimple
              data-testid="funnel-center"
              aria-label="Centered funnel"
              align="center"
              :data="[{ label: 'Leads', value: 500 }, { label: 'Trials', value: 250 }, { label: 'Customers', value: 100 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">start + no conversion</div>
            <D1ChartFunnelSimple
              data-testid="funnel-start"
              aria-label="Start-aligned funnel"
              align="start"
              :show-conversion="false"
              :data="[{ label: 'Leads', value: 500 }, { label: 'Trials', value: 250 }, { label: 'Customers', value: 100 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="funnel-center"]`),B=e.querySelector(`[data-testid="funnel-start"]`);await q(t).toHaveClass(`d1-chartFunnelSimple--align--center`),await q(t?.querySelectorAll(`.d1-chartFunnelSimple__conversion`).length).toBe(2),await q(B).toHaveClass(`d1-chartFunnelSimple--align--start`),await q(B?.querySelectorAll(`.d1-chartFunnelSimple__conversion`).length).toBe(0)}},Z={name:`Тест: Пустое состояние, textNoData, компактный режим и скелетон`,render:()=>({components:{D1ChartFunnelSimple:L},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty</div>
            <D1ChartFunnelSimple
              data-testid="funnel-empty"
              aria-label="Empty funnel"
              text-no-data="No stages"
              is-skeleton
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">compactAlways</div>
            <D1ChartFunnelSimple
              data-testid="funnel-compact"
              aria-label="Compact funnel"
              adaptive="compactAlways"
              :data="[{ label: 'A', value: 100 }, { label: 'B', value: 40 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="funnel-empty"]`),B=e.querySelector(`[data-testid="funnel-compact"]`);await q(t).toHaveClass(`d1-chartFunnelSimple--empty`),await q(t?.querySelectorAll(`.d1-chartFunnelSimple__emptyBar`).length).toBe(4),await q(t?.querySelector(`.d1-chartFunnelSimple__emptyLabel`)?.textContent).toBe(`No stages`),await q(B).toHaveClass(`d1-chartFunnelSimple--adaptive--compactAlways`)}},Q=[`ChartFunnelSimple`,`ChartFunnelSimpleAlignment`,`ChartFunnelSimpleTestEmptyAndAdaptive`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartFunnelSimple },
    setup: () => ({ args }),
    template: \`
      <D1ChartFunnelSimple
      v-bind="args"
      aria-label="Checkout funnel"
      :data="args.data ?? [{ label: 'Visits', value: 1000 }, { label: 'Cart', value: 520 }, { label: 'Checkout', value: 260 }, { label: 'Paid', value: 130 }]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartFunnelSimple')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'figure')
    await expect(component?.querySelectorAll('.d1-chartFunnelSimple__item').length).toBe(4)
    await expect(component?.querySelectorAll('.d1-chartFunnelSimple__conversion').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Выравнивание и отображение конверсии',
  render: () => ({
    components: { D1ChartFunnelSimple },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">center</div>
            <D1ChartFunnelSimple
              data-testid="funnel-center"
              aria-label="Centered funnel"
              align="center"
              :data="[{ label: 'Leads', value: 500 }, { label: 'Trials', value: 250 }, { label: 'Customers', value: 100 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">start + no conversion</div>
            <D1ChartFunnelSimple
              data-testid="funnel-start"
              aria-label="Start-aligned funnel"
              align="start"
              :show-conversion="false"
              :data="[{ label: 'Leads', value: 500 }, { label: 'Trials', value: 250 }, { label: 'Customers', value: 100 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const centerElement = canvasElement.querySelector('[data-testid="funnel-center"]')
    const startElement = canvasElement.querySelector('[data-testid="funnel-start"]')
    await expect(centerElement).toHaveClass('d1-chartFunnelSimple--align--center')
    await expect(centerElement?.querySelectorAll('.d1-chartFunnelSimple__conversion').length).toBe(2)
    await expect(startElement).toHaveClass('d1-chartFunnelSimple--align--start')
    await expect(startElement?.querySelectorAll('.d1-chartFunnelSimple__conversion').length).toBe(0)
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пустое состояние, textNoData, компактный режим и скелетон',
  render: () => ({
    components: { D1ChartFunnelSimple },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">empty</div>
            <D1ChartFunnelSimple
              data-testid="funnel-empty"
              aria-label="Empty funnel"
              text-no-data="No stages"
              is-skeleton
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">compactAlways</div>
            <D1ChartFunnelSimple
              data-testid="funnel-compact"
              aria-label="Compact funnel"
              adaptive="compactAlways"
              :data="[{ label: 'A', value: 100 }, { label: 'B', value: 40 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const emptyElement = canvasElement.querySelector('[data-testid="funnel-empty"]')
    const compactElement = canvasElement.querySelector('[data-testid="funnel-compact"]')
    await expect(emptyElement).toHaveClass('d1-chartFunnelSimple--empty')
    await expect(emptyElement?.querySelectorAll('.d1-chartFunnelSimple__emptyBar').length).toBe(4)
    await expect(emptyElement?.querySelector('.d1-chartFunnelSimple__emptyLabel')?.textContent).toBe('No stages')
    await expect(compactElement).toHaveClass('d1-chartFunnelSimple--adaptive--compactAlways')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{T as a,$ as i,X as n,G as o,t as r,Y as t};