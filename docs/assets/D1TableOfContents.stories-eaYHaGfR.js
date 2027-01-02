import{n as V,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as n,O,Pr as i,Tn as a,Tr as y,Vn as s,Yn as c,Yt as ee,b as te,bi as ne,dr as l,fr as re,i as ie,or as u,rr as ae,w,yi as f}from"./iframe-DcaNqZNv.js";import{n as p}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as m,t as oe}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as se,t as ce}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{n as le,t as ue}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{n as h,t as g}from"./SlotStaticInclude-WjMXWcpu-D-j-G99U.js";import{d,f as de,l as et,n as v,o,t as b}from"./wiki-_4Is9OVk.js";import{n as x,t as S}from"./D1Skeleton-D8JGZ40E.js";var C,_,T,E;function D(){return(D=V((()=>{s(),te(),oe(),ce(),le(),h(),C=class extends w{props;onChange;frame;constructor(e,t){super(),this.props=e,this.onChange=t}onMounted=()=>{a()&&(window.addEventListener(`scroll`,this.schedule,{capture:!0,passive:!0}),window.addEventListener(`resize`,this.schedule,{passive:!0}),this.schedule(),this.registerWatch(y(()=>this.props.list,this.schedule,{flush:`post`})))};onUnmounted=()=>{a()&&(window.removeEventListener(`scroll`,this.schedule,{capture:!0}),window.removeEventListener(`resize`,this.schedule),this.stopAll(),this.frame!==void 0&&(cancelAnimationFrame(this.frame),this.frame=void 0))};schedule=()=>{this.frame??=requestAnimationFrame(()=>{this.frame=void 0,this.update()})};update(){let e=this.props.offset??0,t=[];for(let e of this.props.list??[]){let n=document.getElementById(e.id);n&&t.push(n)}let n=t[0];if(!n)return;let O=this.getScrollContainer(n),i=O??document.documentElement,a=e+(O?Math.max(0,O.getBoundingClientRect().top):0),y=i.scrollTop>0&&i.scrollTop+i.clientHeight>=i.scrollHeight-1,s=n;for(let e of t)(y||e.getBoundingClientRect().top<=a)&&(s=e);this.onChange(s.id)}getScrollContainer(e){let t=e.parentElement;for(;t&&t!==document.body&&t!==document.documentElement;){if(t.scrollHeight>t.clientHeight&&/auto|scroll/.test(getComputedStyle(t).overflowY))return t;t=t.parentElement}}},_=class extends ie{titleId=ee();current=i();constructorItems={scroll:{item:C,conditions:()=>!this.props.observeHide,parameters:()=>[this.props,e=>{this.props.observeHide||this.setSelected(e)}]},skeleton:ue.getConstrItem(this.props,this.naming,[`classText`]),text:se.getConstrItem(this.props)};get binds(){return n(this.props.label)||this.slots?.label?m.labelledby(this.titleId):m.label(this.i(`text`).tableOfContents)}getSelected(){return this.props.selected??this.current.value}setSelected(e){this.current.value!==e&&(this.current.value=e,this.emits?.(`update:selected`,e))}onClick(e,t){this.current.value===t.id&&this.getSelected()!==t.id?this.emits?.(`update:selected`,t.id):this.setSelected(t.id),this.emits?.(`click`,e,t)}},T={offset:96},E=class extends O{item;constructor(e,t,n,O=_){super(e,t,n),this.item=this.createLogic(O)}renderTitle=()=>{let e=this.slots?.label,t=e?[e({})]:this.props.label?[this.props.label]:[];return g.hasContent(t)?[u(`div`,{...this.getKeyClass(`title`),id:this.item.titleId},t)]:[]};renderList=()=>{let e=this.item.getSelected(),t=this.slots?.item;return u(`ol`,this.getKeyClass(`list`),(this.props.list??[]).map(n=>u(`li`,{key:n.id,class:this.classes?.value.item,"data-level":n.level??1,style:{"--sys-level":Math.max(0,(n.level??1)-1)}},[u(`a`,{class:[this.classes?.value.link,this.getSkeletonClasses()],href:`#${n.id}`,"aria-current":e===n.id?`location`:void 0,onClick:e=>this.item.onClick(e,n)},t?[t(n)]:[n.label])])))};getSkeletonClasses(){return this.item.callInstance(`skeleton`,e=>e.classes,{})}initClasses(){return{main:{},title:this.naming.getSubClass(`title`),list:this.naming.getSubClass(`list`),item:this.naming.getSubClass(`item`),link:this.naming.getSubClass(`link`)}}initRender(){return u(`nav`,re(this.getAttrs(),this.item.binds,this.getRootBindings()),[...this.renderTitle(),this.renderList()])}}})))()}var r;function k(){return(k=V((()=>{D(),r={...T}})))()}var A;function j(){return(j=V((()=>{s(),D(),k(),A=ae({name:`D1TableOfContents`,inheritAttrs:!1,__name:`D1TableOfContents`,props:l({isSkeleton:{type:Boolean},textTableOfContents:{type:[String,Function]},list:{},selected:{},label:{},offset:{},observeHide:{type:Boolean}},r),emits:[`update:selected`,`click`],setup(e,{expose:t,emit:n}){let O=c(()=>({main:{"d1-tableOfContents":!0}})),i=c(()=>({})),a=new E(`d1.tableOfContents`,e,{emits:n,classes:O,styles:i}),y=a.render();return t(a.expose()),y}})})))()}var M;function N(){return(N=V((()=>{j(),M=A})))()}var P,F,I,L;function R(){return(R=V((()=>{b(),k(),P=[{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`string`},{name:`list`,type:`readonly TableOfContentsItem[]`},{name:`observeHide`,type:`boolean`},{name:`offset`,type:`number`},{name:`selected`,type:`string`},{name:`textTableOfContents`,type:`TextValue`}],F=[{name:`item`,description:`Replaces the text of an item / Заменяет текст пункта`,properties:[{name:`props`,type:`(TableOfContentsItem) | undefined`}]},{name:`label`,description:`Replaces the title / Заменяет заголовок`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]}],I=[{name:`click`,description:`An item of the list is clicked / Нажат пункт списка`,properties:[{name:`event`,type:`MouseEvent`},{name:`item`,type:`TableOfContentsItem`}]},{name:`update:selected`,description:`The current heading changed / Изменился текущий заголовок`,properties:[{name:`id`,type:`string`}]}],L={component:`TableOfContents`,props:P,slots:F,events:I,defaults:r,wikiDesign:v}})))()}var z;function B(){return(B=V((()=>{de(),o(),R(),z=new d(L.component,L.props,L.defaults,L.wikiDesign,et,p)})))()}var t=e({TableOfContents:()=>q,TableOfContentsEventSelected:()=>Y,TableOfContentsSlots:()=>J,TableOfContentsTestSelected:()=>X,TableOfContentsTestSkeleton:()=>Z,__namedExportsOrder:()=>Q,default:()=>K}),H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=V((()=>{f(),N(),B(),x(),s(),ne(),{expect:H,within:U,userEvent:W,waitFor:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/TableOfContents`,component:M,parameters:{design:`d1`,docs:{description:{component:z.getDescription()}}},argTypes:z.getWiki(),args:z.getValues()},q={render:e=>({components:{D1TableOfContents:M},setup:()=>({args:e}),template:`
      <D1TableOfContents v-bind="args" label="Contents" :list="[{ id: 'start', label: 'How it began' }, { id: 'cost', label: 'What it cost', level: 2 }]"/>
    `}),play:async({canvasElement:e})=>{await H(e.querySelector(`nav`)).toBeInTheDocument(),await H(e.querySelectorAll(`.d1-tableOfContents a`)).toHaveLength(2)}},J={name:`Слоты`,render:()=>({components:{D1TableOfContents:M},template:`
        
<div class="wiki-storybook-flex-column">
<D1TableOfContents :list="[{ id: 'one', label: 'One' }]" observe-hide>
  <template #label>In this article</template>
  <template #item="{ label }">→ {{ label }}</template>
</D1TableOfContents>
</div>
      
    `}),play:async({canvasElement:e})=>{await H(e.querySelector(`.d1-tableOfContents__title`)).toHaveTextContent(`In this article`),await H(e.querySelector(`.d1-tableOfContents a`)).toHaveTextContent(`→ One`)}},Y={name:`Событие update:selected`,render:()=>({components:{D1TableOfContents:M},setup(){let e=i(``);return{selected:e,onSelected:t=>{e.value=t}}},template:`
        
<div class="wiki-storybook-flex-column">
<D1TableOfContents :list="[{ id: 'one', label: 'One' }, { id: 'two', label: 'Two' }]" observe-hide @update:selected="onSelected"/>
<div class="wiki-storybook-card" data-testid="result">{{ selected }}</div>
</div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e),n=t.getByRole(`link`,{name:`Two`});n.addEventListener(`click`,e=>e.preventDefault()),await W.click(n),await G(()=>H(t.getByTestId(`result`)).toHaveTextContent(`two`)),await H(n).toHaveAttribute(`aria-current`,`location`)}},X={name:`Тест: управляемый заголовок и названия`,render:()=>({components:{D1TableOfContents:M},template:`
        
<div class="wiki-storybook-flex-column">
<D1TableOfContents :list="[{ id: 'one', label: 'One' }]" selected="one" observe-hide/>
</div>
      
    `}),play:async({canvasElement:e})=>{await H(e.querySelector(`nav`)).toHaveAttribute(`aria-label`,`Table of contents`),await H(e.querySelector(`.d1-tableOfContents a`)).toHaveAttribute(`aria-current`,`location`)}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1TableOfContents:M,D1Skeleton:S},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1TableOfContents :list="[{ id: 'one', label: 'One' }]" observe-hide is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1TableOfContents :list="[{ id: 'one', label: 'One' }]" observe-hide/></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e);await H(t.getByTestId(`skeleton`).querySelector(`[class*="skeleton__"]`)).not.toBeNull(),await H(t.getByTestId(`ready`).querySelector(`[class*="skeleton__"]`)).toBeNull()}},Q=[`TableOfContents`,`TableOfContentsSlots`,`TableOfContentsEventSelected`,`TableOfContentsTestSelected`,`TableOfContentsTestSkeleton`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TableOfContents },
    setup: () => ({ args }),
    template: \`
      <D1TableOfContents v-bind="args" label="Contents" :list="[{ id: 'start', label: 'How it began' }, { id: 'cost', label: 'What it cost', level: 2 }]"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('nav')).toBeInTheDocument()
    await expect(canvasElement.querySelectorAll('.d1-tableOfContents a')).toHaveLength(2)
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1TableOfContents },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1TableOfContents :list="[{ id: 'one', label: 'One' }]" observe-hide>
  <template #label>In this article</template>
  <template #item="{ label }">→ {{ label }}</template>
</D1TableOfContents>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-tableOfContents__title')).toHaveTextContent('In this article')
    await expect(canvasElement.querySelector('.d1-tableOfContents a')).toHaveTextContent('→ One')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Событие update:selected',
  render: () => ({
    components: { D1TableOfContents },
    setup() {
      const selected = ref('')
      const onSelected = (id: string) => {
        selected.value = id
      }
      return { selected, onSelected }
    },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1TableOfContents :list="[{ id: 'one', label: 'One' }, { id: 'two', label: 'Two' }]" observe-hide @update:selected="onSelected"/>
<div class="wiki-storybook-card" data-testid="result">{{ selected }}</div>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const link = canvas.getByRole('link', { name: 'Two' })
    link.addEventListener('click', event => event.preventDefault())
    await userEvent.click(link)
    await waitFor(() => expect(canvas.getByTestId('result')).toHaveTextContent('two'))
    await expect(link).toHaveAttribute('aria-current', 'location')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: управляемый заголовок и названия',
  render: () => ({
    components: { D1TableOfContents },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1TableOfContents :list="[{ id: 'one', label: 'One' }]" selected="one" observe-hide/>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('nav')).toHaveAttribute('aria-label', 'Table of contents')
    await expect(canvasElement.querySelector('.d1-tableOfContents a')).toHaveAttribute('aria-current', 'location')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1TableOfContents, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1TableOfContents :list="[{ id: 'one', label: 'One' }]" observe-hide is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1TableOfContents :list="[{ id: 'one', label: 'One' }]" observe-hide/></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton__"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton__"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,J as i,q as n,z as o,Y as r,B as s,t};