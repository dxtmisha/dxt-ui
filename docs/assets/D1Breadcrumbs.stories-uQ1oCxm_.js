import{n as G,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Pr as r,Vn as i,Yn as x,b,bi as s,dr as ee,fr as c,i as te,or as l,rr as u,yi as d}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as p,t}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as ne,t as h}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{n as g,t as _}from"./SchemaStaticInclude-D-PV5YoS-LCA4cqMD.js";import{d as re,f,l as ie,n as ae,o as oe,t as se}from"./wiki-_4Is9OVk.js";import{n as y,t as C}from"./D1Skeleton-D8JGZ40E.js";import{a,n as S,o,t as w}from"./D1BreadcrumbItem-CTbhQKyw.js";var T,E,D,v;function k(){return(k=G((()=>{g(),o(),b(),t(),h(),i(),T=class e{props;static is(e){return!!(e.schema&&!e.isSkeleton&&a.is(e))}constructor(e){this.props=e}get binds(){return this.is()?_.scope(`BreadcrumbList`):{}}is(){return e.is(this.props)}},E=class extends te{constructorItems={breadcrumbItem:{item:a,canCreate:()=>a.is(this.props),parameters:()=>[this.props,this.naming,this.components,this.emits]},schema:{item:T,canCreate:()=>T.is(this.props),parameters:()=>[this.props]},text:ne.getConstrItem(this.props)};get aria(){return p.label(this.i(`text`).breadcrumb)}get binds(){return{...this.aria,...this.callInstance(`schema`,e=>e.binds,{})}}},D=class extends O{item;constructor(e,m,O,r=E){super(e,m,O),this.item=this.createLogic(r)}initClasses(){return{main:{},item:this.naming.getSubClass(`item`)}}initRender(){return l(`nav`,c(this.item.binds,this.getAttrs(),this.getRootBindings()),this.item.callInstance(`breadcrumbItem`,e=>e.render(),[]))}},v={}})))()}var A;function j(){return(j=G((()=>{S(),A=w})))()}var M;function N(){return(N=G((()=>{k(),M={...v}})))()}var P;function F(){return(F=G((()=>{i(),k(),j(),N(),P=u({name:`D1Breadcrumbs`,inheritAttrs:!1,__name:`D1Breadcrumbs`,props:ee({textBreadcrumb:{type:[String,Function]},schema:{type:Boolean},isSkeleton:{type:Boolean},list:{},itemAttrs:{}},M),emits:[`click`,`clickLite`,`clickTo`],setup(e,{expose:m,emit:O}){let r=x(()=>({main:{"d1-breadcrumbs":!0}})),i=x(()=>({})),b=new D(`d1.breadcrumbs`,e,{emits:O,classes:r,styles:i,components:{breadcrumbItem:A}}),s=b.render();return m(b.expose()),s}})})))()}var I;function L(){return(L=G((()=>{F(),I=P})))()}var R,z,B,V;function H(){return(H=G((()=>{se(),N(),R=[{name:`isSkeleton`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<BreadcrumbItemProps>`},{name:`list`,type:`readonly ConstrBind<BreadcrumbItemProps>[]`},{name:`schema`,type:`boolean`},{name:`textBreadcrumb`,type:`TextValue`}],z=[],B=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]}],V={component:`Breadcrumbs`,props:R,slots:z,events:B,defaults:M,wikiDesign:ae}})))()}var U;function W(){return(W=G((()=>{f(),oe(),H(),U=new re(V.component,V.props,V.defaults,V.wikiDesign,ie,n)})))()}var m=e({Breadcrumbs:()=>Y,BreadcrumbsSkeleton:()=>X,BreadcrumbsTestItemAttrsAndEvents:()=>Z,__namedExportsOrder:()=>Q,default:()=>J}),K,q,J,Y,X,Z,Q;function $(){return($=G((()=>{d(),L(),W(),y(),i(),s(),{expect:K,userEvent:q}=__STORYBOOK_MODULE_TEST__,J={title:`Ui/Breadcrumbs`,component:I,parameters:{design:`d1`,docs:{description:{component:U.getDescription()}}},argTypes:U.getWiki(),args:U.getValues()},Y={render:e=>({components:{D1Breadcrumbs:I},setup:()=>({args:e}),template:`
      <D1Breadcrumbs v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let m=e.querySelector(`.d1-breadcrumbs`);await K(m).toBeInTheDocument(),await K(m?.tagName).toBe(`NAV`)}},X={name:`Скелетон`,render:()=>({components:{D1Breadcrumbs:I,D1Skeleton:C},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let m=e.querySelector(`[data-testid="breadcrumbs-skeleton"]`);await K(m).toBeInTheDocument(),await K(m?.querySelectorAll(`.d1-breadcrumbs__item`).length).toBe(3)}},Z={name:`Тест: itemAttrs, интерактивный последний шаг, disabled, числовой ноль и события клика`,render:()=>({components:{D1Breadcrumbs:I},setup(){let e=r(``);return{lastClicked:e,onTrailClick:m=>{e.value=String(m.value??``)}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:m})=>{let O=e.querySelector(`[data-testid="breadcrumbs-test"]`)?.querySelectorAll(`.d1-breadcrumbs__item`)??[];await K(O.length).toBe(3),await K(O[1]).toHaveAttribute(`aria-disabled`,`true`),await K(O[2]?.tagName).toBe(`SPAN`),await K(O[2]).toHaveAttribute(`aria-current`,`page`),await K(O[2]).toHaveTextContent(`0`);let r=e.querySelector(`[data-testid="breadcrumbs-back"] .d1-breadcrumbs__item`);await K(r?.tagName).toBe(`A`),await m(`Click interactive first item and verify clickLite payload`,async()=>{let m=O[0];m&&await q.click(m),await K(e.querySelector(`[data-testid="breadcrumbs-test-clicked"]`)).toHaveTextContent(`root-step`)})}},Q=[`Breadcrumbs`,`BreadcrumbsSkeleton`,`BreadcrumbsTestItemAttrsAndEvents`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{U as a,$ as i,X as n,W as o,m as r,Y as t};