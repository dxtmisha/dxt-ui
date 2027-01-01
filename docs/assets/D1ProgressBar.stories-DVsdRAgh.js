import{n as H,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as _,J,O,Pr as a,V,Vn as l,Yn as c,b,dr as u,fr as d,i as ee,jn as te,or as f,rr as ne,tt as p,vi as m,yi as h,yn as g}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as v,t as y}from"./AriaStaticInclude-BETaxNx0-CjxR1IYm.js";import{n as re,t as ie}from"./SkeletonInclude-Dwxu1AHn-BwOaGxyF.js";import{d as ae,f as oe,n as se,o as ce,s,t as x}from"./wiki-B-HQl-Q9.js";import{n as S,t as C}from"./D1Skeleton-CPlE4ah8.js";var w,T,E;function D(){return(D=H((()=>{l(),b(),y(),re(),w=class extends ee{constructorItems={skeleton:ie.getConstrItem(this.props,this.naming)};item=c(()=>{let e=[],t=this.max,_=100;return this.standard.forEach(J=>{let O=this.getItem(J,t);e.push(O),_-=O.percent}),_>0&&e.push(this.getSpace(_)),e});get max(){return g(this.props.max)?J(this.props.max):this.value}get value(){let e=0;return this.standard.forEach(t=>{e+=J(t.value??0)}),e}getSkeletonBackgroundClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classBackground,``)}getSkeletonTextClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classText,``)}get standard(){let e=this.props.value;return te(e)?e:p(e)?[e]:typeof e==`number`?[{value:e}]:typeof e==`string`?[{value:J(e)}]:[]}getItem(e,t){let O=e.color?void 0:e.palette??this.props.palette,a=e.color||!O&&this.props.color||null,V=J(e.value??0),l=t>0?Math.max(0,100/t*V):0,c=this.getItemClassName();return{...e,percent:l,classes:{[`${c}--focus`]:_(this.props.focus)&&this.props.focus===e.index,[`${c}--palette`]:!!O,[`${c}--color`]:!!a,[`${this.naming.getDesign()}-palette--${O}`]:!!O},style:{[this.naming.getStyle(`percent`)]:`${l}%`,[this.naming.getStyle(`color`)]:a},aria:{...v.role(`progressbar`),...v.valueMinMax(Math.max(0,Math.min(V,t)),0,t),...v.label(e.label??`${Math.round(l)}%`)}}}getItemClassName(){return this.naming.getSubClass(`item`)}getSpace(e){return{value:0,percent:e,classes:{[`${this.getItemClassName()}--space`]:!0},style:{[this.naming.getStyle(`percent`)]:`${e}%`},aria:{...v.hidden()}}}},T={},E=class extends O{item;constructor(e,t,_,J=w){super(e,t,_),this.item=this.createLogic(J)}renderItem=(e,t)=>{let _=[];return e.label&&this.props.showLabel&&_.push(f(`div`,{class:{[this.classes?.value.itemLabel??``]:!0,[this.item.getSkeletonTextClass()]:!!this.props.isSkeleton}},e.label)),_.push(f(`div`,{class:{[this.classes?.value.itemProgress??``]:!0,[this.item.getSkeletonBackgroundClass()]:!!this.props.isSkeleton}})),f(`div`,{key:e.index??t,class:{[this.classes?.value.item??``]:!0,...e.classes},style:e.style,"data-index":e.index,...e.aria},_)};renderList=()=>this.item.item.value.map((e,t)=>this.renderItem(e,t));initClasses(){return{main:{},item:this.naming.getSubClass(`item`),itemLabel:this.naming.getSubClass(`item__label`),itemProgress:this.naming.getSubClass(`item__progress`)}}initRender(){return f(`div`,d(this.getAttrs(),this.getRootBindings()),this.renderList())}}})))()}var i,k;function A(){return(A=H((()=>{D(),i={palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},k={...T}})))()}var j;function M(){return(M=H((()=>{l(),b(),D(),A(),j=ne({name:`D1ProgressBar`,inheritAttrs:!1,__name:`D1ProgressBar`,props:u({isSkeleton:{type:Boolean},focus:{},value:{},max:{},color:{},palette:{},showLabel:{type:Boolean},overlay:{type:Boolean},blur:{type:Boolean}},k),setup(e,{expose:t,emit:_}){let J=e,O=c(()=>({main:{"d1-progressBar":!0,"d1-progressBar--overlay":J.overlay,"d1-progressBar--blur":J.blur,[`d1-palette d1-palette--${J.palette}`]:V(i.palette,J.palette)}})),a=c(()=>({})),l=new E(`d1.progressBar`,J,{emits:_,classes:O,styles:a}),b=l.render();return t(l.expose()),b}})})))()}var N;function P(){return(P=H((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=H((()=>{x(),A(),F=[{name:`blur`,type:`boolean`},{name:`color`,type:`string`},{name:`focus`,type:`string`},{name:`isSkeleton`,type:`boolean`},{name:`max`,type:`string | number`},{name:`overlay`,type:`boolean`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`showLabel`,type:`boolean`},{name:`value`,type:`string | number | ProgressBarItem | ProgressBarList`}],I=[],L=[],R={component:`ProgressBar`,props:F,slots:I,events:L,defaults:k,wikiDesign:se}})))()}var B;function o(){return(o=H((()=>{oe(),ce(),z(),B=new ae(R.component,R.props,R.defaults,R.wikiDesign,s,n)})))()}var t=e({ProgressBar:()=>r,ProgressBarSkeleton:()=>Y,ProgressBarTestPaletteFormatsAndClamp:()=>Z,ProgressBarTestValuesFocusAndBoundary:()=>X,__namedExportsOrder:()=>Q,default:()=>q}),U,W,G,K,q,r,Y,X,Z,Q;function $(){return($=H((()=>{m(),P(),o(),S(),l(),h(),{expect:U,within:W,userEvent:G,waitFor:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/ProgressBar`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},r={},Y={name:`Скелетон`,render:()=>({components:{D1ProgressBar:N,D1Skeleton:C},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1ProgressBar isSkeleton :value="50" />
            <D1ProgressBar isSkeleton showLabel :value="[
              { value: 30, label: '30%' },
              { value: 40, label: '40%' },
              { value: 30, label: '30%' }
            ]" />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-progressBar`);await U(t.length).toBe(2)}},X={name:`Тест: Реактивные значения, фокус, защита max=0 и ARIA`,render:()=>({components:{D1ProgressBar:N},setup(){let e=a(25),t=a(100),_=a(`seg-a`);return{current:e,max:t,focusId:_,setSeventyFive:()=>{e.value=75,_.value=`seg-b`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="setSeventyFive">Update Progress</button>
          </div>
          <D1ProgressBar
            data-testid="pb-reactive"
            :value="current"
            :max="max"
          />
          <D1ProgressBar
            data-testid="pb-focus"
            :focus="focusId"
            :value="[
              { index: 'seg-a', value: 40, label: 'Part A' },
              { index: 'seg-b', value: 60, label: 'Part B' }
            ]"
            show-label
          />
          <D1ProgressBar
            data-testid="pb-zero-max"
            :value="50"
            :max="0"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=W(e),_=e.querySelector(`[data-testid="pb-reactive"] [role="progressbar"]`);await U(_).toHaveAttribute(`aria-valuenow`,`25`),await U(_).toHaveAttribute(`aria-valuemax`,`100`),await U(e.querySelector(`[data-testid="pb-focus"] [data-index="seg-a"]`)).toHaveClass(`d1-progressBar__item--focus`),await U(e.querySelector(`[data-testid="pb-reactive"] .d1-progressBar__item--space`)).toHaveAttribute(`aria-hidden`,`true`),await G.click(t.getByRole(`button`,{name:`Update Progress`})),await K(()=>{U(e.querySelector(`[data-testid="pb-reactive"] [role="progressbar"]`)).toHaveAttribute(`aria-valuenow`,`75`),U(e.querySelector(`[data-testid="pb-focus"] [data-index="seg-b"]`)).toHaveClass(`d1-progressBar__item--focus`)});let J=e.querySelector(`[data-testid="pb-zero-max"] [role="progressbar"]`);await U(J).toHaveAttribute(`aria-label`,`0%`),await U(J?.getAttribute(`style`)??``).not.toContain(`NaN`)}},Z={name:`Тест: Приоритет palette/color, объектные/строковые значения и ограничение диапазона ARIA`,render:()=>({components:{D1ProgressBar:N},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ProgressBar
            data-testid="pb-precedence"
            palette="blue"
            :max="100"
            :value="[
              { value: 30, color: '#7c3aed' },
              { value: 30, palette: 'green' },
              { value: 20 }
            ]"
          />
          <D1ProgressBar data-testid="pb-object" :value="{ value: 40 }" :max="100" />
          <D1ProgressBar data-testid="pb-string" value="65" max="100" />
          <D1ProgressBar data-testid="pb-overflow" :value="150" :max="100" />
          <D1ProgressBar data-testid="pb-negative" :value="-20" :max="100" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[data-testid="pb-precedence"] .d1-progressBar__item:not(.d1-progressBar__item--space)`);await U(t.length).toBe(3),await U(t[0]).toHaveClass(`d1-progressBar__item--color`),await U(t[1]).toHaveClass(`d1-progressBar__item--palette`),await U(t[2]).toHaveClass(`d1-progressBar__item--palette`);let _=e.querySelector(`[data-testid="pb-object"] [role="progressbar"]`);await U(_).toHaveAttribute(`aria-valuenow`,`40`);let J=e.querySelector(`[data-testid="pb-string"] [role="progressbar"]`);await U(J).toHaveAttribute(`aria-valuenow`,`65`);let O=e.querySelector(`[data-testid="pb-overflow"] [role="progressbar"]`);await U(O).toHaveAttribute(`aria-valuenow`,`100`),await U(O).toHaveAttribute(`aria-valuemax`,`100`);let a=e.querySelector(`[data-testid="pb-negative"] [role="progressbar"]`);await U(a).toHaveAttribute(`aria-valuenow`,`0`),await U(a).toHaveAttribute(`aria-valuemin`,`0`)}},Q=[`ProgressBar`,`ProgressBarSkeleton`,`ProgressBarTestValuesFocusAndBoundary`,`ProgressBarTestPaletteFormatsAndClamp`],r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}`,...r.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1ProgressBar, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1ProgressBar isSkeleton :value="50" />
            <D1ProgressBar isSkeleton showLabel :value="[
              { value: 30, label: '30%' },
              { value: 40, label: '40%' },
              { value: 30, label: '30%' }
            ]" />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const bars = canvasElement.querySelectorAll('.d1-progressBar')
    await expect(bars.length).toBe(2)
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Реактивные значения, фокус, защита max=0 и ARIA',
  render: () => ({
    components: { D1ProgressBar },
    setup() {
      const current = ref(25)
      const max = ref(100)
      const focusId = ref<string | undefined>('seg-a')
      const setSeventyFive = () => {
        current.value = 75
        focusId.value = 'seg-b'
      }
      return { current, max, focusId, setSeventyFive }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="setSeventyFive">Update Progress</button>
          </div>
          <D1ProgressBar
            data-testid="pb-reactive"
            :value="current"
            :max="max"
          />
          <D1ProgressBar
            data-testid="pb-focus"
            :focus="focusId"
            :value="[
              { index: 'seg-a', value: 40, label: 'Part A' },
              { index: 'seg-b', value: 60, label: 'Part B' }
            ]"
            show-label
          />
          <D1ProgressBar
            data-testid="pb-zero-max"
            :value="50"
            :max="0"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const reactiveBar = canvasElement.querySelector('[data-testid="pb-reactive"] [role="progressbar"]')
    await expect(reactiveBar).toHaveAttribute('aria-valuenow', '25')
    await expect(reactiveBar).toHaveAttribute('aria-valuemax', '100')

    await expect(canvasElement.querySelector('[data-testid="pb-focus"] [data-index="seg-a"]')).toHaveClass('d1-progressBar__item--focus')
    await expect(canvasElement.querySelector('[data-testid="pb-reactive"] .d1-progressBar__item--space')).toHaveAttribute('aria-hidden', 'true')

    await userEvent.click(canvas.getByRole('button', { name: 'Update Progress' }))
    await waitFor(() => {
      expect(canvasElement.querySelector('[data-testid="pb-reactive"] [role="progressbar"]')).toHaveAttribute('aria-valuenow', '75')
      expect(canvasElement.querySelector('[data-testid="pb-focus"] [data-index="seg-b"]')).toHaveClass('d1-progressBar__item--focus')
    })

    const zeroMaxItem = canvasElement.querySelector('[data-testid="pb-zero-max"] [role="progressbar"]')
    await expect(zeroMaxItem).toHaveAttribute('aria-label', '0%')
    await expect(zeroMaxItem?.getAttribute('style') ?? '').not.toContain('NaN')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Приоритет palette/color, объектные/строковые значения и ограничение диапазона ARIA',
  render: () => ({
    components: { D1ProgressBar },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ProgressBar
            data-testid="pb-precedence"
            palette="blue"
            :max="100"
            :value="[
              { value: 30, color: '#7c3aed' },
              { value: 30, palette: 'green' },
              { value: 20 }
            ]"
          />
          <D1ProgressBar data-testid="pb-object" :value="{ value: 40 }" :max="100" />
          <D1ProgressBar data-testid="pb-string" value="65" max="100" />
          <D1ProgressBar data-testid="pb-overflow" :value="150" :max="100" />
          <D1ProgressBar data-testid="pb-negative" :value="-20" :max="100" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const precedenceSegments = canvasElement.querySelectorAll('[data-testid="pb-precedence"] .d1-progressBar__item:not(.d1-progressBar__item--space)')
    await expect(precedenceSegments.length).toBe(3)
    await expect(precedenceSegments[0]).toHaveClass('d1-progressBar__item--color')
    await expect(precedenceSegments[1]).toHaveClass('d1-progressBar__item--palette')
    await expect(precedenceSegments[2]).toHaveClass('d1-progressBar__item--palette')

    const objectItem = canvasElement.querySelector('[data-testid="pb-object"] [role="progressbar"]')
    await expect(objectItem).toHaveAttribute('aria-valuenow', '40')
    const stringItem = canvasElement.querySelector('[data-testid="pb-string"] [role="progressbar"]')
    await expect(stringItem).toHaveAttribute('aria-valuenow', '65')

    const overflowItem = canvasElement.querySelector('[data-testid="pb-overflow"] [role="progressbar"]')
    await expect(overflowItem).toHaveAttribute('aria-valuenow', '100')
    await expect(overflowItem).toHaveAttribute('aria-valuemax', '100')
    const negativeItem = canvasElement.querySelector('[data-testid="pb-negative"] [role="progressbar"]')
    await expect(negativeItem).toHaveAttribute('aria-valuenow', '0')
    await expect(negativeItem).toHaveAttribute('aria-valuemin', '0')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{B as a,$ as i,r as n,o,Y as r,t};