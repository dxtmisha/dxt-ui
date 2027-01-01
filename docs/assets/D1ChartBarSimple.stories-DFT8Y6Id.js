import{n as W,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as n,J as r,O,Pr as a,Tn as o,Tr as s,V,Vn as l,Yn as u,b,dr as ee,fr as f,h,i as te,kt as m,or as p,rr as ne,vi as re,w as ie,yi as ae,zt as oe}from"./iframe-iCmjGDZ9.js";import{t as se}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n as g,t as _}from"./AriaStaticInclude-BETaxNx0-CArOb73m.js";import{n as v,t as y}from"./TextInclude-BohJ98qL-BY9XCQfV.js";import{n as d,t as x}from"./SkeletonInclude-Dwxu1AHn-D-M0vedI.js";import{n as S,t as ce}from"./ResizeObserverInstance-DG-IQPYA-DFDCohlW.js";import{d as le,f as ue,n as de,o as et,s as tt,t as nt}from"./wiki-DYkaeY2K.js";import{n as rt,t as it}from"./ChartContextInclude-DS_8bLqc-vWABHCxJ.js";import{n as C,t as at}from"./D1Skeleton-Th4b0LdO.js";var w,T,E,D,i;function k(){return(k=W((()=>{b(),oe(),l(),ce(),_(),it(),y(),d(),w=class{props;size;constructor(e,t){this.props=e,this.size=t}items=h(()=>{let e=new n,t=this.props.maxItems??999,O=Math.min(t,this.allowedCount),a=this.props.data??[];if(a.length===0)return[];let o=a.length-O>1||a.length>t&&a.length>1?Math.max(1,O-1):O,s=[],V=0,l=0;a.forEach((e,t)=>{t<o?s.push(e):(V+=r(e.value),l+=1)}),l>0&&s.push({label:`+${l}`,value:V,palette:`neutral`});let u=s.reduce((e,t)=>Math.max(e,r(t.value)),0),b=s.reduce((e,t)=>e+r(t.value),0);return s.map((t,n)=>{let O=r(t.value),a=l>0&&n===s.length-1,o=this.props.showPercent&&b>0?e.percentBy100(m(b,O),{minimumFractionDigits:2}):t.valueLabel??e.number(O),V=u>0?m(u,O):0;return{...t,key:a?`overflow`:`bar-${n}-${t.label??O}`,formattedValue:o,percent:`${Math.max(0,V)}%`,isOverflow:a}})},[]);get allowedCount(){let e=(this.props.data??[]).length;if(this.props.orientation===`horizontal`)return e;let t=this.size().width,n=this.props.minBarWidth??34,r=this.props.barGap??8;if(e===0||t<=0||n<=0)return e;let O=t-r*(e-1);return O/e<n?Math.max(1,Math.floor(O/n)):e}},T=class extends ie{props;element;measuredWidth=a(0);observedElements=new Set;pendingWidth=0;constructor(e,t){super(),this.props=e,this.element=t}get width(){return typeof this.props.width==`number`&&Number.isFinite(this.props.width)?Math.max(0,this.props.width):this.measuredWidth.value}onMounted=()=>{this.syncObserver(),this.updateWidth(),this.stopWatch(),this.registerWatch(s(()=>this.element.value,()=>{this.syncObserver(),this.updateWidth()}))};onUnmounted=()=>{S.getInstance().unobserveAll(this.observedElements,this)};measure(){let e=this.element.value;if(!e)return!1;let t=e.offsetWidth||e.getBoundingClientRect().width;return t!==this.measuredWidth.value&&(this.pendingWidth=t,!0)}apply(){this.measuredWidth.value=this.pendingWidth}syncObserver(){if(!o())return;let e=new Set;this.element.value&&e.add(this.element.value),S.getInstance().sync(this.observedElements,e,this)}updateWidth(){if(!o()||!this.element.value)return;let e=this.element.value.offsetWidth||this.element.value.getBoundingClientRect().width;e>0&&(this.measuredWidth.value=e)}},E=class extends te{static EMPTY_BAR_SIZES=[`38%`,`68%`,`52%`,`86%`,`44%`];constructorItems={data:{item:w,parameters:()=>[this.props,()=>this.i(`size`)]},size:{item:T,parameters:()=>[this.props,this.element]},skeleton:x.getConstrItem(this.props,this.naming),text:v.getConstrItem(this.props)};constructor(e,t,n,r,O,a,o,s=!0){super(e,t,n,r,O,a,o,s),this.i(`size`)}get aria(){return{...g.role(`figure`),...g.label(this.props.ariaLabel??this.i(`text`).chart)}}get binds(){return{...this.aria}}get classes(){return{[this.naming.getStatusClass(`empty`)]:this.isRender()&&this.isEmpty()}}get emptyText(){return this.i(`text`).noData??`No data`}get styleSize(){return this.naming.getStyle(`size`)}isEmpty(){return this.i(`data`).items.value.length===0}isRender(){return!this.props.clientOnly||this.isMounted.value}getPaletteClasses(e){return rt.getPaletteClasses(this.naming.getDesign(),e)}getSkeletonBackgroundClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classBackground,``)}getSkeletonNoneClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classNone,``)}getSkeletonTextClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classText,``)}getSkeletonTextVariantClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classTextVariant,``)}},D=class extends O{item;constructor(e,t,n,r=E){super(e,t,n),this.item=this.createLogic(r)}renderEmpty=()=>{let e=[];if(this.slots?.empty)return this.initSlot(`empty`,e),[p(`div`,{class:this.classes?.value.empty},e)];let t=this.item.styleSize,n=this.item.getSkeletonBackgroundClass(),r=this.item.getSkeletonNoneClass();return[p(`div`,{class:this.classes?.value.empty},[p(`div`,{class:this.classes?.value.emptyBars,"aria-hidden":`true`},E.EMPTY_BAR_SIZES.map((e,r)=>p(`div`,{key:`empty-bar-${r}`,class:[this.classes?.value.emptyBar,n],style:{[t]:e}}))),p(`div`,{class:[this.classes?.value.emptyLabel,r]},this.item.emptyText)])]};renderItems=()=>{let e=this.item.i(`data`).items.value;if(e.length===0)return this.renderEmpty();let t=this.item.styleSize,n=this.classes?.value.item,r=this.classes?.value.valueLabel,O=this.classes?.value.bar,a=this.classes?.value.label,o=this.item.getSkeletonBackgroundClass(),s=this.item.getSkeletonTextClass(),V=this.item.getSkeletonTextVariantClass();return e.map(e=>p(`div`,{key:e.key,class:[n,this.item.getPaletteClasses(e.palette)],style:{[t]:e.percent}},[p(`div`,{class:r},[p(`span`,{class:s},e.formattedValue)]),p(`div`,{class:[O,o],"aria-hidden":`true`}),p(`div`,{class:a},[p(`span`,{class:V},e.label??``)])]))};initClasses(){return{main:this.item.classes,item:this.naming.getSubClass(`item`),valueLabel:this.naming.getSubClass(`valueLabel`),bar:this.naming.getSubClass(`bar`),label:this.naming.getSubClass(`label`),empty:this.naming.getSubClass(`empty`),emptyBars:this.naming.getSubClass(`emptyBars`),emptyBar:this.naming.getSubClass(`emptyBar`),emptyLabel:this.naming.getSubClass(`emptyLabel`)}}initRender(){return p(`div`,f(this.getAttrs(),this.item.binds,this.getRootBindings()),this.item.isRender()?this.renderItems():[])}},i={minBarWidth:34,maxItems:999,barGap:8,orientation:`vertical`}})))()}var A,j;function M(){return(M=W((()=>{k(),A={orientation:[`vertical`,`horizontal`],adaptive:[`full`,`compactAlways`,`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`],container:[`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},j={...i,orientation:`vertical`,adaptive:`compactSm`}})))()}var N;function P(){return(P=W((()=>{l(),b(),k(),M(),N=ne({name:`D1ChartBarSimple`,inheritAttrs:!1,__name:`D1ChartBarSimple`,props:ee({clientOnly:{type:Boolean},isSkeleton:{type:Boolean},textChart:{type:[String,Function]},textNoData:{type:[String,Function]},data:{},showPercent:{type:Boolean},minBarWidth:{},maxItems:{},barGap:{},width:{},ariaLabel:{},orientation:{},adaptive:{},container:{},palette:{}},j),setup(e,{expose:t,emit:n}){let r=e,O=u(()=>({main:{"d1-chartBarSimple":!0,[`d1-chartBarSimple--orientation--${r.orientation}`]:V(A.orientation,r.orientation),[`d1-chartBarSimple--adaptive--${r.adaptive}`]:V(A.adaptive,r.adaptive),[`d1-chartBarSimple--container--${r.container}`]:V(A.container,r.container),[`d1-palette d1-palette--${r.palette}`]:V(A.palette,r.palette)}})),a=u(()=>({})),o=new D(`d1.chartBarSimple`,r,{emits:n,classes:O,styles:a}),s=o.render();return t(o.expose()),s}})})))()}var F;function I(){return(I=W((()=>{P(),F=N})))()}var L,R,z,B;function c(){return(c=W((()=>{nt(),M(),L=[{name:`adaptive`,type:`string`,option:[`full`,`compactAlways`,`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`]},{name:`ariaLabel`,type:`string`},{name:`barGap`,type:`number`},{name:`clientOnly`,type:`boolean`},{name:`container`,type:`string`,option:[`compactSm`,`compactMd`,`compactLg`,`compactXl`,`compact2xl`]},{name:`data`,type:`ChartBarSimpleList`},{name:`isSkeleton`,type:`boolean`},{name:`maxItems`,type:`number`},{name:`minBarWidth`,type:`number`},{name:`orientation`,type:`string`,option:[`vertical`,`horizontal`]},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`showPercent`,type:`boolean`},{name:`textChart`,type:`TextValue`},{name:`textNoData`,type:`TextValue`},{name:`width`,type:`number`}],R=[{name:`empty`,description:`Custom empty state slot rendered when data is empty / Пользовательский слот пустого состояния при отсутствии данных`,properties:[{name:`props`,type:`(() => any) | undefined`}]}],z=[],B={component:`ChartBarSimple`,props:L,slots:R,events:z,defaults:j,wikiDesign:de}})))()}var H;function U(){return(U=W((()=>{ue(),et(),c(),H=new le(B.component,B.props,B.defaults,B.wikiDesign,tt,se)})))()}var t=e({ChartBarSimple:()=>J,ChartBarSimpleEmptyAndSkeleton:()=>X,ChartBarSimpleOrientation:()=>Y,ChartBarSimpleTestOverflowAndStates:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=W((()=>{re(),I(),U(),C(),ae(),{expect:G,waitFor:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/ChartBarSimple`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1ChartBarSimple:F},setup:()=>({args:e}),template:`
      <D1ChartBarSimple
      v-bind="args"
      aria-label="Quarterly revenue"
      :data="args.data ?? [{ label: 'Q1', value: 420 }, { label: 'Q2', value: 680 }, { label: 'Q3', value: 540 }, { label: 'Q4', value: 890 }]"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-chartBarSimple`);await G(t).toBeInTheDocument(),await G(t).toHaveAttribute(`role`,`figure`),await G(t?.querySelectorAll(`.d1-chartBarSimple__item`).length).toBe(4)}},Y={name:`Ориентация и отображение процентов`,render:()=>({components:{D1ChartBarSimple:F},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">vertical</div>
            <D1ChartBarSimple
              data-testid="bar-simple-vertical"
              aria-label="Vertical bar chart"
              orientation="vertical"
              :data="[{ label: 'Mon', value: 40 }, { label: 'Tue', value: 75 }, { label: 'Wed', value: 55 }, { label: 'Thu', value: 90 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">horizontal + showPercent</div>
            <D1ChartBarSimple
              data-testid="bar-simple-horizontal"
              aria-label="Horizontal bar chart"
              orientation="horizontal"
              show-percent
              :data="[{ label: 'Direct', value: 50 }, { label: 'Search', value: 30 }, { label: 'Referral', value: 20 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="bar-simple-vertical"]`),n=e.querySelector(`[data-testid="bar-simple-horizontal"]`);await G(t).toHaveClass(`d1-chartBarSimple--orientation--vertical`),await G(t?.querySelectorAll(`.d1-chartBarSimple__item`).length).toBe(4),await G(n).toHaveClass(`d1-chartBarSimple--orientation--horizontal`),await G(n?.querySelectorAll(`.d1-chartBarSimple__item`).length).toBe(3),await G(n?.querySelector(`.d1-chartBarSimple__valueLabel`)?.textContent).toContain(`%`)}},X={name:`Пустое состояние и скелетон`,render:()=>({components:{D1ChartBarSimple:F,D1Skeleton:at},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Empty</div>
            <D1ChartBarSimple
              data-testid="bar-simple-empty"
              aria-label="Empty bar chart"
              text-no-data="No records"
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Skeleton</div>
            <D1Skeleton :active="true">
              <D1ChartBarSimple
                data-testid="bar-simple-skeleton"
                aria-label="Loading bar chart"
                is-skeleton
                :data="[{ label: 'A', value: 45 }, { label: 'B', value: 80 }, { label: 'C', value: 60 }]"
              />
            </D1Skeleton>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="bar-simple-empty"]`),n=e.querySelector(`[data-testid="bar-simple-skeleton"]`);await G(t).toHaveClass(`d1-chartBarSimple--empty`),await G(t?.querySelector(`.d1-chartBarSimple__emptyLabel`)?.textContent).toBe(`No records`),await G(t?.querySelectorAll(`.d1-chartBarSimple__emptyBar`).length).toBe(5),await G(n?.querySelectorAll(`.d1-chartBarSimple__item`).length).toBe(3)}},Z={name:`Тест: Сворачивание остатка, адаптивный компактный режим, слот empty и clientOnly`,render:()=>({components:{D1ChartBarSimple:F},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">maxItems: 3 + adaptive: compactAlways</div>
            <D1ChartBarSimple
              data-testid="bar-simple-overflow"
              text-chart="Overflow breakdown"
              adaptive="compactAlways"
              :max-items="3"
              :min-bar-width="32"
              :bar-gap="8"
              :width="320"
              :data="[{ label: 'A', value: 10 }, { label: 'B', value: 20 }, { label: 'C', value: 30 }, { label: 'D', value: 40 }, { label: 'E', value: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">custom #empty slot + clientOnly</div>
            <D1ChartBarSimple
              data-testid="bar-simple-slot"
              aria-label="Custom empty chart"
              client-only
              :data="[]"
            >
              <template #empty>
                <span data-testid="bar-simple-custom-empty">Custom empty placeholder</span>
              </template>
            </D1ChartBarSimple>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await K(async()=>{let t=e.querySelector(`[data-testid="bar-simple-overflow"]`),n=e.querySelector(`[data-testid="bar-simple-slot"]`);await G(t).toHaveAttribute(`aria-label`,`Overflow breakdown`),await G(t).toHaveClass(`d1-chartBarSimple--adaptive--compactAlways`);let r=t?.querySelectorAll(`.d1-chartBarSimple__item`);await G(r?.length).toBe(3),await G(r?.[2]?.querySelector(`.d1-chartBarSimple__label`)?.textContent).toBe(`+3`),await G(n).toHaveClass(`d1-chartBarSimple--empty`),await G(n?.querySelector(`[data-testid="bar-simple-custom-empty"]`)?.textContent).toBe(`Custom empty placeholder`)})}},Q=[`ChartBarSimple`,`ChartBarSimpleOrientation`,`ChartBarSimpleEmptyAndSkeleton`,`ChartBarSimpleTestOverflowAndStates`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartBarSimple },
    setup: () => ({ args }),
    template: \`
      <D1ChartBarSimple
      v-bind="args"
      aria-label="Quarterly revenue"
      :data="args.data ?? [{ label: 'Q1', value: 420 }, { label: 'Q2', value: 680 }, { label: 'Q3', value: 540 }, { label: 'Q4', value: 890 }]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartBarSimple')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'figure')
    await expect(component?.querySelectorAll('.d1-chartBarSimple__item').length).toBe(4)
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Ориентация и отображение процентов',
  render: () => ({
    components: { D1ChartBarSimple },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">vertical</div>
            <D1ChartBarSimple
              data-testid="bar-simple-vertical"
              aria-label="Vertical bar chart"
              orientation="vertical"
              :data="[{ label: 'Mon', value: 40 }, { label: 'Tue', value: 75 }, { label: 'Wed', value: 55 }, { label: 'Thu', value: 90 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">horizontal + showPercent</div>
            <D1ChartBarSimple
              data-testid="bar-simple-horizontal"
              aria-label="Horizontal bar chart"
              orientation="horizontal"
              show-percent
              :data="[{ label: 'Direct', value: 50 }, { label: 'Search', value: 30 }, { label: 'Referral', value: 20 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const verticalElement = canvasElement.querySelector('[data-testid="bar-simple-vertical"]')
    const horizontalElement = canvasElement.querySelector('[data-testid="bar-simple-horizontal"]')
    await expect(verticalElement).toHaveClass('d1-chartBarSimple--orientation--vertical')
    await expect(verticalElement?.querySelectorAll('.d1-chartBarSimple__item').length).toBe(4)
    await expect(horizontalElement).toHaveClass('d1-chartBarSimple--orientation--horizontal')
    await expect(horizontalElement?.querySelectorAll('.d1-chartBarSimple__item').length).toBe(3)
    await expect(horizontalElement?.querySelector('.d1-chartBarSimple__valueLabel')?.textContent).toContain('%')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Пустое состояние и скелетон',
  render: () => ({
    components: { D1ChartBarSimple, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Empty</div>
            <D1ChartBarSimple
              data-testid="bar-simple-empty"
              aria-label="Empty bar chart"
              text-no-data="No records"
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Skeleton</div>
            <D1Skeleton :active="true">
              <D1ChartBarSimple
                data-testid="bar-simple-skeleton"
                aria-label="Loading bar chart"
                is-skeleton
                :data="[{ label: 'A', value: 45 }, { label: 'B', value: 80 }, { label: 'C', value: 60 }]"
              />
            </D1Skeleton>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const emptyElement = canvasElement.querySelector('[data-testid="bar-simple-empty"]')
    const skeletonElement = canvasElement.querySelector('[data-testid="bar-simple-skeleton"]')
    await expect(emptyElement).toHaveClass('d1-chartBarSimple--empty')
    await expect(emptyElement?.querySelector('.d1-chartBarSimple__emptyLabel')?.textContent).toBe('No records')
    await expect(emptyElement?.querySelectorAll('.d1-chartBarSimple__emptyBar').length).toBe(5)
    await expect(skeletonElement?.querySelectorAll('.d1-chartBarSimple__item').length).toBe(3)
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Сворачивание остатка, адаптивный компактный режим, слот empty и clientOnly',
  render: () => ({
    components: { D1ChartBarSimple },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">maxItems: 3 + adaptive: compactAlways</div>
            <D1ChartBarSimple
              data-testid="bar-simple-overflow"
              text-chart="Overflow breakdown"
              adaptive="compactAlways"
              :max-items="3"
              :min-bar-width="32"
              :bar-gap="8"
              :width="320"
              :data="[{ label: 'A', value: 10 }, { label: 'B', value: 20 }, { label: 'C', value: 30 }, { label: 'D', value: 40 }, { label: 'E', value: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">custom #empty slot + clientOnly</div>
            <D1ChartBarSimple
              data-testid="bar-simple-slot"
              aria-label="Custom empty chart"
              client-only
              :data="[]"
            >
              <template #empty>
                <span data-testid="bar-simple-custom-empty">Custom empty placeholder</span>
              </template>
            </D1ChartBarSimple>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const overflowElement = canvasElement.querySelector('[data-testid="bar-simple-overflow"]')
      const slotElement = canvasElement.querySelector('[data-testid="bar-simple-slot"]')
      await expect(overflowElement).toHaveAttribute('aria-label', 'Overflow breakdown')
      await expect(overflowElement).toHaveClass('d1-chartBarSimple--adaptive--compactAlways')
      const items = overflowElement?.querySelectorAll('.d1-chartBarSimple__item')
      await expect(items?.length).toBe(3)
      await expect(items?.[2]?.querySelector('.d1-chartBarSimple__label')?.textContent).toBe('+3')
      await expect(slotElement).toHaveClass('d1-chartBarSimple--empty')
      await expect(slotElement?.querySelector('[data-testid="bar-simple-custom-empty"]')?.textContent).toBe('Custom empty placeholder')
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,t as i,X as n,H as o,Y as r,U as s,J as t};