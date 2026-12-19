import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{En as n,Rn as r,Tn as i,bn as a,f as o,gn as s,mn as c,s as l,vn as ee,vr as te,y as ne,yr as re}from"./iframe-DVSrIVEG.js";import{t as u}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as d,t as f}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as p,t as m}from"./TextInclude-HgYkUT2Z-CbQvfI5b.js";import{d as h,f as ie,n as g,o as _,s as v,t as y}from"./wiki-DjMatuzr.js";import{n as b,t as ae}from"./D1Skeleton-F1XB6x8C.js";import{a as x,n as S,o as C,t as w}from"./D1BreadcrumbItem-DhNoeu9x.js";var T,E,D;function O(){return(O=e((()=>{o(),f(),C(),p(),c(),T=class extends ne{constructorItems={breadcrumbItem:{item:x,canCreate:()=>x.is(this.props),parameters:()=>[this.props,this.naming,this.components,this.emits]},text:{item:m,parameters:()=>[this.props]}};get aria(){return d.label(this.i(`text`).breadcrumb)}get binds(){return{...this.aria}}},E=class extends l{item;constructor(e,t,n,r=T){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{}}initClasses(){return{main:{},item:this.naming.getSubClass(`item`)}}initStyles(){return{}}initRender(){return a(`nav`,n(this.item.binds,this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),this.item.callInstance(`breadcrumbItem`,e=>e.render(),[]))}},D={}})))()}var k;function A(){return(A=e((()=>{S(),k=w})))()}var j;function M(){return(M=e((()=>{O(),j={...D}})))()}var N;function P(){return(P=e((()=>{c(),O(),A(),M(),N=ee({name:`D1Breadcrumbs`,inheritAttrs:!1,__name:`D1Breadcrumbs`,props:i({textBreadcrumb:{type:[String,Function]},isSkeleton:{type:Boolean},list:{},itemAttrs:{}},j),emits:[`click`,`clickLite`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=s(()=>({main:{"d1-breadcrumbs":!0}})),o=s(()=>({})),c=new E(`d1.breadcrumbs`,i,{emits:r,classes:a,styles:o,components:{breadcrumbItem:k}}),l=c.render();return t(c.expose()),l}})})))()}var F;function I(){return(I=e((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=e((()=>{y(),M(),L=[{name:`isSkeleton`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<BreadcrumbItemProps>`},{name:`list`,type:`readonly ConstrBind<BreadcrumbItemProps>[]`},{name:`textBreadcrumb`,type:`TextValue`}],R=[],z=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]}],B={component:`Breadcrumbs`,props:L,slots:R,events:z,defaults:j,wikiDesign:g}})))()}var H;function U(){return(U=e((()=>{ie(),_(),V(),H=new h(B.component,B.props,B.defaults,B.wikiDesign,v,u)})))()}var W=t({Breadcrumbs:()=>J,BreadcrumbsBasic:()=>Y,BreadcrumbsSkeleton:()=>X,BreadcrumbsTestItemAttrsAndEvents:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{te(),I(),U(),b(),c(),re(),{expect:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/Breadcrumbs`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1Breadcrumbs:F},setup:()=>({args:e}),template:`
      <D1Breadcrumbs v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-breadcrumbs`);await G(t).toBeInTheDocument(),await G(t?.tagName).toBe(`NAV`)}},Y={name:`Базовая навигационная цепочка`,render:()=>({components:{D1Breadcrumbs:F},template:`
        
        <D1Breadcrumbs
          data-testid="breadcrumbs-basic"
          text-breadcrumb="Documentation Trail"
          :list="[
            { label: 'Home', icon: 'home', href: '#home' },
            { label: 'Components', href: '#components' },
            { label: 'Breadcrumbs' }
          ]"
        />
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="breadcrumbs-basic"]`);await G(t?.tagName).toBe(`NAV`),await G(t).toHaveAttribute(`aria-label`,`Documentation Trail`);let n=t?.querySelectorAll(`.d1-breadcrumbs__item`)??[];await G(n.length).toBe(3),await G(n[0]?.tagName).toBe(`A`),await G(n[2]?.tagName).toBe(`SPAN`),await G(n[2]).toHaveAttribute(`aria-current`,`page`)}},X={name:`Скелетон`,render:()=>({components:{D1Breadcrumbs:F,D1Skeleton:ae},template:`
        
        <D1Skeleton :active="true">
          <D1Breadcrumbs
            data-testid="breadcrumbs-skeleton"
            isSkeleton
            :list="[
              { label: 'Home', icon: 'home' },
              { label: 'Components' },
              { label: 'Breadcrumbs' }
            ]"
          />
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="breadcrumbs-skeleton"]`);await G(t).toBeInTheDocument(),await G(t?.querySelectorAll(`.d1-breadcrumbs__item`).length).toBe(3)}},Z={name:`Тест: itemAttrs, интерактивный последний шаг, disabled, числовой ноль и события клика`,render:()=>({components:{D1Breadcrumbs:F},setup(){let e=r(``);return{lastClicked:e,onTrailClick:t=>{e.value=String(t.value??``)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Breadcrumbs
            data-testid="breadcrumbs-test"
            :item-attrs="{ iconArrowRight: 'arrow_forward' }"
            :list="[
              { label: 'Root', value: 'root-step' },
              { label: 'Disabled', value: 'disabled-step', disabled: true },
              { label: 0, value: 0 }
            ]"
            @click-lite="onTrailClick"
          />
          <D1Breadcrumbs
            data-testid="breadcrumbs-back"
            :list="[{ label: 'Back to Catalog', href: '#catalog', back: true, readonly: false }]"
          />
          <div data-testid="breadcrumbs-test-clicked">{{ lastClicked }}</div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`[data-testid="breadcrumbs-test"]`)?.querySelectorAll(`.d1-breadcrumbs__item`)??[];await G(n.length).toBe(3),await G(n[1]).toHaveAttribute(`aria-disabled`,`true`),await G(n[2]?.tagName).toBe(`SPAN`),await G(n[2]).toHaveAttribute(`aria-current`,`page`),await G(n[2]).toHaveTextContent(`0`);let r=e.querySelector(`[data-testid="breadcrumbs-back"] .d1-breadcrumbs__item`);await G(r?.tagName).toBe(`A`),await t(`Click interactive first item and verify clickLite payload`,async()=>{let t=n[0];t&&await K.click(t),await G(e.querySelector(`[data-testid="breadcrumbs-test-clicked"]`)).toHaveTextContent(`root-step`)})}},Q=[`Breadcrumbs`,`BreadcrumbsBasic`,`BreadcrumbsSkeleton`,`BreadcrumbsTestItemAttrsAndEvents`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Breadcrumbs },
    setup: () => ({ args }),
    template: \`
      <D1Breadcrumbs v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-breadcrumbs')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('NAV')
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Базовая навигационная цепочка',
  render: () => ({
    components: { D1Breadcrumbs },
    template: \`
        
        <D1Breadcrumbs
          data-testid="breadcrumbs-basic"
          text-breadcrumb="Documentation Trail"
          :list="[
            { label: 'Home', icon: 'home', href: '#home' },
            { label: 'Components', href: '#components' },
            { label: 'Breadcrumbs' }
          ]"
        />
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const nav = canvasElement.querySelector('[data-testid="breadcrumbs-basic"]')
    await expect(nav?.tagName).toBe('NAV')
    await expect(nav).toHaveAttribute('aria-label', 'Documentation Trail')
    const items = nav?.querySelectorAll('.d1-breadcrumbs__item') ?? []
    await expect(items.length).toBe(3)
    await expect(items[0]?.tagName).toBe('A')
    await expect(items[2]?.tagName).toBe('SPAN')
    await expect(items[2]).toHaveAttribute('aria-current', 'page')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1Breadcrumbs, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <D1Breadcrumbs
            data-testid="breadcrumbs-skeleton"
            isSkeleton
            :list="[
              { label: 'Home', icon: 'home' },
              { label: 'Components' },
              { label: 'Breadcrumbs' }
            ]"
          />
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const nav = canvasElement.querySelector('[data-testid="breadcrumbs-skeleton"]')
    await expect(nav).toBeInTheDocument()
    await expect(nav?.querySelectorAll('.d1-breadcrumbs__item').length).toBe(3)
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: itemAttrs, интерактивный последний шаг, disabled, числовой ноль и события клика',
  render: () => ({
    components: { D1Breadcrumbs },
    setup() {
      const lastClicked = ref('')
      const onTrailClick = (payload: { value?: unknown }) => {
        lastClicked.value = String(payload.value ?? '')
      }
      return { lastClicked, onTrailClick }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Breadcrumbs
            data-testid="breadcrumbs-test"
            :item-attrs="{ iconArrowRight: 'arrow_forward' }"
            :list="[
              { label: 'Root', value: 'root-step' },
              { label: 'Disabled', value: 'disabled-step', disabled: true },
              { label: 0, value: 0 }
            ]"
            @click-lite="onTrailClick"
          />
          <D1Breadcrumbs
            data-testid="breadcrumbs-back"
            :list="[{ label: 'Back to Catalog', href: '#catalog', back: true, readonly: false }]"
          />
          <div data-testid="breadcrumbs-test-clicked">{{ lastClicked }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const nav = canvasElement.querySelector('[data-testid="breadcrumbs-test"]')
    const items = nav?.querySelectorAll('.d1-breadcrumbs__item') ?? []
    await expect(items.length).toBe(3)
    await expect(items[1]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[2]?.tagName).toBe('SPAN')
    await expect(items[2]).toHaveAttribute('aria-current', 'page')
    await expect(items[2]).toHaveTextContent('0')

    const backItem = canvasElement.querySelector('[data-testid="breadcrumbs-back"] .d1-breadcrumbs__item')
    await expect(backItem?.tagName).toBe('A')

    await step('Click interactive first item and verify clickLite payload', async () => {
      const firstItem = items[0]
      if (firstItem) {
        await userEvent.click(firstItem)
      }
      await expect(canvasElement.querySelector('[data-testid="breadcrumbs-test-clicked"]')).toHaveTextContent('root-step')
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,W as i,Y as n,H as o,X as r,U as s,J as t};