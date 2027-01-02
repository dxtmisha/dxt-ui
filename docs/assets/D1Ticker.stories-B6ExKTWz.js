import{n as V,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Fn as d,Gt as h,O,Pn as a,Pr as y,Tr as s,Vn as c,Yn as _,b as ee,bi as te,dr as ne,fr as re,i as ie,or as u,rr as ae,yi as oe}from"./iframe-DcaNqZNv.js";import{n as se}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n,t as ce}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as f,t as p}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{n as m,t as le}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{i as ue,r}from"./button-B8or4IEw.js";import{n as g,t as de}from"./SlotStaticInclude-WjMXWcpu-D-j-G99U.js";import{d as et,f as tt,l,n as v,o,t as b}from"./wiki-_4Is9OVk.js";import{n as x,t as S}from"./Button-vVoLmbHD.js";import{n as nt,t as rt}from"./D1Skeleton-D8JGZ40E.js";var C,w,T,E;function D(){return(D=V((()=>{c(),d(),ee(),ce(),p(),r(),m(),g(),C=8,w=class extends ie{paused=y(!1);constructorItems={button:{item:ue,canCreate:()=>!this.props.controlHide,parameters:()=>[this.props,this.naming,this.components,()=>({type:`button`,icon:this.paused.value?this.props.iconPlay:this.props.iconPause,onClick:this.toggle,...n.label(this.paused.value?this.i(`text`).play:this.i(`text`).pause)})]},skeleton:le.getConstrItem(this.props,this.naming,[`classText`]),text:f.getConstrItem(this.props)};constructor(...e){super(...e),s(()=>this.props.paused,e=>{this.paused.value=!!e},{immediate:!0})}get binds(){return{...n.role(`region`),...n.label(this.i(`text`).ticker)}}get classes(){return{[this.naming.getStatusClass(`paused`)]:this.paused.value}}get styles(){return{"--sys-duration":`${this.props.duration??Math.max(1,this.props.list?.length??0)*C}s`}}getHref(e){return h(e.href)&&!a(e.href)?e.href:void 0}toggle=()=>{this.paused.value=!this.paused.value,this.emits?.(`update:paused`,this.paused.value)}},T={iconPause:`pause`,iconPlay:`play_arrow`},E=class extends O{item;constructor(e,t,d,h=w){super(e,t,d),this.item=this.createLogic(h)}renderLabel=()=>{let e=this.slots?.label,t=e?[e({})]:this.props.label?[this.props.label]:[];return de.hasContent(t)?[u(`div`,this.getKeyClass(`label`),t)]:[]};renderList=e=>{let t=this.slots?.item;return u(`ul`,{key:e?`copy`:`list`,class:this.classes?.value.list,"aria-hidden":e?`true`:void 0},(this.props.list??[]).map((d,h)=>{let O=this.item.getHref(d);return u(`li`,{key:d.id??h,class:this.classes?.value.item},[u(O?`a`:`span`,{class:[this.classes?.value.link,this.item.callInstance(`skeleton`,e=>e.classes,{})],href:O,tabindex:e&&O?-1:void 0,onClick:e=>this.emits?.(`click`,e,d)},t?[t(d)]:[d.label])])}))};onFocusout=e=>{let t=e.currentTarget;t.contains(e.relatedTarget)||(t.scrollLeft=0)};initClasses(){return{main:this.item.classes,label:this.naming.getSubClass(`label`),viewport:this.naming.getSubClass(`viewport`),track:this.naming.getSubClass(`track`),list:this.naming.getSubClass(`list`),item:this.naming.getSubClass(`item`),link:this.naming.getSubClass(`link`),button:this.naming.getSubClass(`button`)}}initStyles(){return{...this.item.styles}}initRender(){return u(`div`,re(this.getAttrs(),this.item.binds,this.getRootBindings()),[...this.renderLabel(),u(`div`,{...this.getKeyClass(`viewport`),onFocusout:this.onFocusout},[u(`div`,this.getKeyClass(`track`),[this.renderList(!1),this.renderList(!0)])]),...this.item.callInstanceArray(`button`,e=>e.render(void 0,void 0,()=>!0))])}}})))()}var i;function k(){return(k=V((()=>{D(),i={...T}})))()}var A;function j(){return(j=V((()=>{c(),D(),x(),k(),A=ae({name:`D1Ticker`,inheritAttrs:!1,__name:`D1Ticker`,props:ne({buttonAttrs:{},isSkeleton:{type:Boolean},textPause:{type:[String,Function]},textPlay:{type:[String,Function]},textTicker:{type:[String,Function]},list:{},label:{},duration:{},paused:{type:Boolean},controlHide:{type:Boolean},iconPause:{},iconPlay:{}},i),emits:[`click`,`update:paused`],setup(e,{expose:t,emit:d}){let h=_(()=>({main:{"d1-ticker":!0}})),O=_(()=>({})),a=_(()=>({text:!0,roundedFull:!0,size:`xs`,palette:`neutral`})),y=new E(`d1.ticker`,e,{emits:d,classes:h,styles:O,components:{button:S},compMod:{button:a}}),s=y.render();return t(y.expose()),s}})})))()}var M;function N(){return(N=V((()=>{j(),M=A})))()}var P,F,I,L;function R(){return(R=V((()=>{b(),k(),P=[{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`controlHide`,type:`boolean`},{name:`duration`,type:`number`},{name:`iconPause`,type:`IconValue`},{name:`iconPlay`,type:`IconValue`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`string`},{name:`list`,type:`readonly TickerItem[]`},{name:`paused`,type:`boolean`},{name:`textPause`,type:`TextValue`},{name:`textPlay`,type:`TextValue`},{name:`textTicker`,type:`TextValue`}],F=[{name:`item`,description:`Replaces the text of a news item / Заменяет текст новости`,properties:[{name:`props`,type:`(TickerItem) | undefined`}]},{name:`label`,description:`Replaces the label / Заменяет метку`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]}],I=[{name:`click`,description:`A news item is clicked / Нажата новость`,properties:[{name:`event`,type:`MouseEvent`},{name:`item`,type:`TickerItem`}]},{name:`update:paused`,description:`The movement is stopped or resumed / Движение остановлено или продолжено`,properties:[{name:`paused`,type:`boolean`}]}],L={component:`Ticker`,props:P,slots:F,events:I,defaults:i,wikiDesign:v}})))()}var z;function B(){return(B=V((()=>{tt(),o(),R(),z=new et(L.component,L.props,L.defaults,L.wikiDesign,l,se)})))()}var t=e({Ticker:()=>q,TickerEventPaused:()=>Y,TickerSlots:()=>J,TickerTestOptions:()=>X,TickerTestSkeleton:()=>Z,__namedExportsOrder:()=>Q,default:()=>K}),H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=V((()=>{oe(),N(),B(),nt(),c(),te(),{expect:H,within:U,userEvent:W,waitFor:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/Ticker`,component:M,parameters:{design:`d1`,docs:{description:{component:z.getDescription()}}},argTypes:z.getWiki(),args:z.getValues()},q={render:e=>({components:{D1Ticker:M},setup:()=>({args:e}),template:`
      <D1Ticker v-bind="args" label="Breaking" :list="[{ label: 'Bridge is open', href: '#bridge' }, { label: 'Rate is unchanged' }]"/>
    `}),play:async({canvasElement:e})=>{await H(e.querySelector(`.d1-ticker`)).toHaveAttribute(`role`,`region`),await H(e.querySelectorAll(`.d1-ticker__list`)).toHaveLength(2),await H(e.querySelector(`.d1-ticker__list[aria-hidden="true"]`)).toHaveAttribute(`aria-hidden`)}},J={name:`Слоты`,render:()=>({components:{D1Ticker:M},template:`
        
<div class="wiki-storybook-flex-column">
<D1Ticker :list="[{ label: 'News' }]">
  <template #label>Live</template>
  <template #item="{ label }">● {{ label }}</template>
</D1Ticker>
</div>
      
    `}),play:async({canvasElement:e})=>{await H(e.querySelector(`.d1-ticker__label`)).toHaveTextContent(`Live`),await H(e.querySelector(`.d1-ticker__item`)).toHaveTextContent(`● News`)}},Y={name:`Событие update:paused`,render:()=>({components:{D1Ticker:M},setup(){let e=y(`false`);return{paused:e,onPaused:t=>{e.value=String(t)}}},template:`
        
<div class="wiki-storybook-flex-column">
<D1Ticker :list="[{ label: 'News' }]" @update:paused="onPaused"/>
<div class="wiki-storybook-card" data-testid="result">{{ paused }}</div>
</div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e);await W.click(t.getByRole(`button`,{name:`Pause`})),await G(()=>H(t.getByTestId(`result`)).toHaveTextContent(`true`)),await H(e.querySelector(`.d1-ticker`)).toHaveClass(`d1-ticker--paused`),await H(t.getByRole(`button`,{name:`Play`})).toBeInTheDocument()}},X={name:`Тест: длительность, скрытая кнопка и опасный адрес`,render:()=>({components:{D1Ticker:M},template:`
        
<div class="wiki-storybook-flex-column">
<D1Ticker :list="[{ label: 'News', href: 'javascript:void(0)' }]" :duration="5" control-hide/>
</div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-ticker`);await H(t.style.getPropertyValue(`--sys-duration`)).toBe(`5s`),await H(t.querySelector(`button`)).toBeNull(),await H(t.querySelector(`a`)).toBeNull()}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1Ticker:M,D1Skeleton:rt},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1Ticker :list="[{ label: 'News' }]" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1Ticker :list="[{ label: 'News' }]"/></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e);await H(t.getByTestId(`skeleton`).querySelector(`[class*="skeleton__"]`)).not.toBeNull(),await H(t.getByTestId(`ready`).querySelector(`[class*="skeleton__"]`)).toBeNull()}},Q=[`Ticker`,`TickerSlots`,`TickerEventPaused`,`TickerTestOptions`,`TickerTestSkeleton`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Ticker },
    setup: () => ({ args }),
    template: \`
      <D1Ticker v-bind="args" label="Breaking" :list="[{ label: 'Bridge is open', href: '#bridge' }, { label: 'Rate is unchanged' }]"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-ticker')).toHaveAttribute('role', 'region')
    await expect(canvasElement.querySelectorAll('.d1-ticker__list')).toHaveLength(2)
    await expect(canvasElement.querySelector('.d1-ticker__list[aria-hidden="true"]')).toHaveAttribute('aria-hidden')
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1Ticker },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1Ticker :list="[{ label: 'News' }]">
  <template #label>Live</template>
  <template #item="{ label }">● {{ label }}</template>
</D1Ticker>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-ticker__label')).toHaveTextContent('Live')
    await expect(canvasElement.querySelector('.d1-ticker__item')).toHaveTextContent('● News')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Событие update:paused',
  render: () => ({
    components: { D1Ticker },
    setup() {
      const paused = ref('false')
      const onPaused = (value: boolean) => {
        paused.value = String(value)
      }
      return { paused, onPaused }
    },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1Ticker :list="[{ label: 'News' }]" @update:paused="onPaused"/>
<div class="wiki-storybook-card" data-testid="result">{{ paused }}</div>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Pause' }))
    await waitFor(() => expect(canvas.getByTestId('result')).toHaveTextContent('true'))
    await expect(canvasElement.querySelector('.d1-ticker')).toHaveClass('d1-ticker--paused')
    await expect(canvas.getByRole('button', { name: 'Play' })).toBeInTheDocument()
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: длительность, скрытая кнопка и опасный адрес',
  render: () => ({
    components: { D1Ticker },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1Ticker :list="[{ label: 'News', href: 'javascript:void(0)' }]" :duration="5" control-hide/>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-ticker') as HTMLElement
    await expect(component.style.getPropertyValue('--sys-duration')).toBe('5s')
    await expect(component.querySelector('button')).toBeNull()
    await expect(component.querySelector('a')).toBeNull()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Ticker, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1Ticker :list="[{ label: 'News' }]" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1Ticker :list="[{ label: 'News' }]"/></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton__"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton__"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,J as i,q as n,z as o,Y as r,B as s,t};