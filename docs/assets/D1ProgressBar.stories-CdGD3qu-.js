import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,E as r,En as i,Qt as a,Rn as o,Rt as s,Tn as c,bn as l,f as u,gn as d,gt as f,lt as p,mn as m,s as ee,vn as te,vr as ne,y as re,yr as ie}from"./iframe-DVSrIVEG.js";import{t as h}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as g,t as _}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as v,t as y}from"./SkeletonInclude-CZnE6LyT-CzNBgJUs.js";import{d as b,f as x,n as S,o as ae,s as oe,t as se}from"./wiki-DjMatuzr.js";import{n as ce,t as le}from"./D1Skeleton-F1XB6x8C.js";var C,w,T;function E(){return(E=e((()=>{m(),u(),_(),v(),C=class extends re{constructorItems={skeleton:{item:y,canCreate:()=>y.is(this.props),parameters:()=>[this.props,this.naming]}};item=d(()=>{let e=[],t=this.max,n=100;return this.standard.forEach(r=>{let i=this.getItem(r,t);e.push(i),n-=i.percent}),n>0&&e.push(this.getSpace(n)),e});get max(){return p(this.props.max)?r(this.props.max):this.value}get value(){let e=0;return this.standard.forEach(t=>{e+=r(t.value??0)}),e}getSkeletonBackgroundClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classBackground,``)}getSkeletonTextClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classText,``)}get standard(){let e=this.props.value;return a(e)?e:f(e)?[e]:typeof e==`number`?[{value:e}]:typeof e==`string`?[{value:r(e)}]:[]}getItem(e,t){let n=e.color?void 0:e.palette??this.props.palette,i=e.color||!n&&this.props.color||null,a=r(e.value??0),o=t>0?Math.max(0,100/t*a):0,c=this.getItemClassName();return{...e,percent:o,classes:{[`${c}--focus`]:s(this.props.focus)&&this.props.focus===e.index,[`${c}--palette`]:!!n,[`${c}--color`]:!!i,[`${this.naming.getDesign()}-palette--${n}`]:!!n},style:{[this.naming.getStyle(`percent`)]:`${o}%`,[this.naming.getStyle(`color`)]:i},aria:{...g.role(`progressbar`),...g.valueMinMax(Math.max(0,Math.min(a,t)),0,t),...g.label(e.label??`${Math.round(o)}%`)}}}getItemClassName(){return this.naming.getSubClass(`item`)}getSpace(e){return{value:0,percent:e,classes:{[`${this.getItemClassName()}--space`]:!0},style:{[this.naming.getStyle(`percent`)]:`${e}%`},aria:{...g.hidden()}}}},w={},T=class extends ee{item;constructor(e,t,n,r=C){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderItem=(e,t)=>{let n=[];return e.label&&this.props.showLabel&&n.push(l(`div`,{class:{[this.classes?.value.itemLabel??``]:!0,[this.item.getSkeletonTextClass()]:!!this.props.isSkeleton}},e.label)),n.push(l(`div`,{class:{[this.classes?.value.itemProgress??``]:!0,[this.item.getSkeletonBackgroundClass()]:!!this.props.isSkeleton}})),l(`div`,{key:e.index??t,class:{[this.classes?.value.item??``]:!0,...e.classes},style:e.style,"data-index":e.index,...e.aria},n)};renderList=()=>this.item.item.value.map((e,t)=>this.renderItem(e,t));initExpose(){return{}}initClasses(){return{main:{},item:this.naming.getSubClass(`item`),itemLabel:this.naming.getSubClass(`item__label`),itemProgress:this.naming.getSubClass(`item__progress`)}}initStyles(){return{}}initRender(){return l(`div`,i(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),this.renderList())}}})))()}var D,O;function k(){return(k=e((()=>{E(),D={palette:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},O={...w}})))()}var A;function j(){return(j=e((()=>{m(),u(),E(),k(),A=te({name:`D1ProgressBar`,inheritAttrs:!1,__name:`D1ProgressBar`,props:c({isSkeleton:{type:Boolean},focus:{},value:{},max:{},color:{},palette:{},showLabel:{type:Boolean},overlay:{type:Boolean}},O),setup(e,{expose:t,emit:r}){let i=r,a=e,o=d(()=>({main:{"d1-progressBar":!0,"d1-progressBar--overlay":a.overlay,[`d1-palette d1-palette--${a.palette}`]:n(D.palette,a.palette)}})),s=d(()=>({})),c=new T(`d1.progressBar`,a,{emits:i,classes:o,styles:s}),l=c.render();return t(c.expose()),l}})})))()}var M;function N(){return(N=e((()=>{j(),M=A})))()}var P,F,I,L;function R(){return(R=e((()=>{se(),k(),P=[{name:`color`,type:`string`},{name:`focus`,type:`string`},{name:`isSkeleton`,type:`boolean`},{name:`max`,type:`string | number`},{name:`overlay`,type:`boolean`},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`showLabel`,type:`boolean`},{name:`value`,type:`string | number | ProgressBarItem | ProgressBarList`}],F=[],I=[],L={component:`ProgressBar`,props:P,slots:F,events:I,defaults:O,wikiDesign:S}})))()}var z;function B(){return(B=e((()=>{x(),ae(),R(),z=new b(L.component,L.props,L.defaults,L.wikiDesign,oe,h)})))()}var V=t({ProgressBar:()=>q,ProgressBarBasic:()=>J,ProgressBarSkeleton:()=>Y,ProgressBarTestPaletteFormatsAndClamp:()=>Z,ProgressBarTestValuesFocusAndBoundary:()=>X,__namedExportsOrder:()=>Q,default:()=>K}),H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ne(),N(),B(),ce(),m(),ie(),{expect:H,within:U,userEvent:W,waitFor:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/ProgressBar`,component:M,parameters:{design:`d1`,docs:{description:{component:z.getDescription()}}},argTypes:z.getWiki(),args:z.getValues()},q={},J={name:`Базовый`,render:()=>({components:{D1ProgressBar:M},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ProgressBar :value="50" />
          <D1ProgressBar :value="[
            { value: 25, color: '#ff4d4f' },
            { value: 35, color: '#52c41a' },
            { value: 20, color: '#1890ff' }
          ]" />
          <D1ProgressBar overlay :value="[
            { value: 15, color: '#faad14' },
            { value: 45, color: '#52c41a' },
            { value: 30, color: '#13c2c2' }
          ]" />
          <D1ProgressBar showLabel :value="[
            { value: 30, label: '30%', color: '#2f54eb' },
            { value: 40, label: '40%', color: '#722ed1' },
            { value: 30, label: '30%', color: '#eb2f96' }
          ]" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-progressBar`);await H(t.length).toBe(4),await H(t[2]).toHaveClass(`d1-progressBar--overlay`),await H(t[3]).toHaveTextContent(`30%`),await H(e.querySelectorAll(`[role="progressbar"]`).length).toBeGreaterThanOrEqual(4)}},Y={name:`Скелетон`,render:()=>({components:{D1ProgressBar:M,D1Skeleton:le},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-progressBar`);await H(t.length).toBe(2)}},X={name:`Тест: Реактивные значения, фокус, защита max=0 и ARIA`,render:()=>({components:{D1ProgressBar:M},setup(){let e=o(25),t=o(100),n=o(`seg-a`);return{current:e,max:t,focusId:n,setSeventyFive:()=>{e.value=75,n.value=`seg-b`}}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=U(e),n=e.querySelector(`[data-testid="pb-reactive"] [role="progressbar"]`);await H(n).toHaveAttribute(`aria-valuenow`,`25`),await H(n).toHaveAttribute(`aria-valuemax`,`100`),await H(e.querySelector(`[data-testid="pb-focus"] [data-index="seg-a"]`)).toHaveClass(`d1-progressBar__item--focus`),await H(e.querySelector(`[data-testid="pb-reactive"] .d1-progressBar__item--space`)).toHaveAttribute(`aria-hidden`,`true`),await W.click(t.getByRole(`button`,{name:`Update Progress`})),await G(()=>{H(e.querySelector(`[data-testid="pb-reactive"] [role="progressbar"]`)).toHaveAttribute(`aria-valuenow`,`75`),H(e.querySelector(`[data-testid="pb-focus"] [data-index="seg-b"]`)).toHaveClass(`d1-progressBar__item--focus`)});let r=e.querySelector(`[data-testid="pb-zero-max"] [role="progressbar"]`);await H(r).toHaveAttribute(`aria-label`,`0%`),await H(r?.getAttribute(`style`)??``).not.toContain(`NaN`)}},Z={name:`Тест: Приоритет palette/color, объектные/строковые значения и ограничение диапазона ARIA`,render:()=>({components:{D1ProgressBar:M},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[data-testid="pb-precedence"] .d1-progressBar__item:not(.d1-progressBar__item--space)`);await H(t.length).toBe(3),await H(t[0]).toHaveClass(`d1-progressBar__item--color`),await H(t[1]).toHaveClass(`d1-progressBar__item--palette`),await H(t[2]).toHaveClass(`d1-progressBar__item--palette`);let n=e.querySelector(`[data-testid="pb-object"] [role="progressbar"]`);await H(n).toHaveAttribute(`aria-valuenow`,`40`);let r=e.querySelector(`[data-testid="pb-string"] [role="progressbar"]`);await H(r).toHaveAttribute(`aria-valuenow`,`65`);let i=e.querySelector(`[data-testid="pb-overflow"] [role="progressbar"]`);await H(i).toHaveAttribute(`aria-valuenow`,`100`),await H(i).toHaveAttribute(`aria-valuemax`,`100`);let a=e.querySelector(`[data-testid="pb-negative"] [role="progressbar"]`);await H(a).toHaveAttribute(`aria-valuenow`,`0`),await H(a).toHaveAttribute(`aria-valuemin`,`0`)}},Q=[`ProgressBar`,`ProgressBarBasic`,`ProgressBarSkeleton`,`ProgressBarTestValuesFocusAndBoundary`,`ProgressBarTestPaletteFormatsAndClamp`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Базовый',
  render: () => ({
    components: { D1ProgressBar },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ProgressBar :value="50" />
          <D1ProgressBar :value="[
            { value: 25, color: '#ff4d4f' },
            { value: 35, color: '#52c41a' },
            { value: 20, color: '#1890ff' }
          ]" />
          <D1ProgressBar overlay :value="[
            { value: 15, color: '#faad14' },
            { value: 45, color: '#52c41a' },
            { value: 30, color: '#13c2c2' }
          ]" />
          <D1ProgressBar showLabel :value="[
            { value: 30, label: '30%', color: '#2f54eb' },
            { value: 40, label: '40%', color: '#722ed1' },
            { value: 30, label: '30%', color: '#eb2f96' }
          ]" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const bars = canvasElement.querySelectorAll('.d1-progressBar')
    await expect(bars.length).toBe(4)
    await expect(bars[2]).toHaveClass('d1-progressBar--overlay')
    await expect(bars[3]).toHaveTextContent('30%')
    await expect(canvasElement.querySelectorAll('[role="progressbar"]').length).toBeGreaterThanOrEqual(4)
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,Y as i,q as n,z as o,J as r,B as s,V as t};