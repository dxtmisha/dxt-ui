import{n as G,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Vn as r,Yn as i,b,bi as _,dr as s,fr as c,i as ee,or as h,rr as u,yi as p}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as g,o,t}from"./wiki-_4Is9OVk.js";import{n as y,t as C}from"./D1Skeleton-D8JGZ40E.js";import{n as x,t as S}from"./BulletHtml-CbdkoqM4-0yG_w1G3.js";import{a,n as w,o as te,t as T}from"./D1BulletItem-DEf0IYQA.js";var E,D,m;function k(){return(k=G((()=>{b(),te(),S(),r(),E=class extends ee{constructorItems={html:{item:x,canCreate:()=>x.is(this.props),parameters:()=>[this.props,()=>this.callInstance(`list`,e=>e)]},list:{item:a,canCreate:()=>!!(a.is(this.props)||x.is(this.props)),parameters:()=>[this.props,this.naming,this.components]}};getHtml(){return this.callInstance(`html`,e=>e.get())}},D=class extends O{item;constructor(e,v,O,r=E){super(e,v,O),this.item=this.createLogic(r)}initClasses(){return{main:{},item:this.naming.getSubClass(`item`)}}initRender(){let e=this.item.getHtml(),v=c(this.getAttrs(),this.getRootBindings());if(e!==void 0)return h(`ul`,{...v,innerHTML:e});let O=[...this.item.callInstance(`list`,e=>e.render(),[])];return this.initSlot(`default`,O),h(`ul`,v,O)}},m={sanitizeHtml:!1}})))()}var A;function j(){return(j=G((()=>{w(),A=T})))()}var M;function N(){return(N=G((()=>{k(),M={...m}})))()}var P;function F(){return(F=G((()=>{r(),k(),j(),N(),P=u({name:`D1Bullet`,inheritAttrs:!1,__name:`D1Bullet`,props:s({list:{},itemAttrs:{},isSkeleton:{type:Boolean},html:{},sanitizeHtml:{type:Boolean}},M),setup(e,{expose:v,emit:O}){let r=i(()=>({main:{"d1-bullet":!0}})),b=i(()=>({})),_=new D(`d1.bullet`,e,{emits:O,classes:r,styles:b,components:{bulletItem:A}}),s=_.render();return v(_.expose()),s}})})))()}var I;function L(){return(L=G((()=>{F(),I=P})))()}var R,z,B,V;function H(){return(H=G((()=>{t(),N(),R=[{name:`html`,type:`string`},{name:`isSkeleton`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<BulletItemProps>`},{name:`list`,type:`readonly NumberOrString[]`},{name:`sanitizeHtml`,type:`boolean`}],z=[{name:`default`,description:`Default slot for custom bullet items / Слот по умолчанию для произвольных элементов списка`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],B=[],V={component:`Bullet`,props:R,slots:z,events:B,defaults:M,wikiDesign:g}})))()}var U;function W(){return(W=G((()=>{f(),o(),H(),U=new d(V.component,V.props,V.defaults,V.wikiDesign,l,n)})))()}var v=e({Bullet:()=>J,BulletHtml:()=>Y,BulletSkeleton:()=>X,BulletTestAttrsAndSlot:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),K,q,J,Y,X,Z,Q;function $(){return($=G((()=>{p(),L(),W(),y(),w(),_(),{expect:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/Bullet`,component:I,parameters:{design:`d1`,docs:{description:{component:U.getDescription()}}},argTypes:U.getWiki(),args:U.getValues()},J={render:e=>({components:{D1Bullet:I},setup:()=>({args:e}),template:`
      <D1Bullet v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let v=e.querySelector(`.d1-bullet`);await K(v).toBeInTheDocument(),await K(v?.tagName).toBe(`UL`)}},Y={name:`Содержимое HTML`,render:()=>({components:{D1Bullet:I},template:`
        
        <D1Bullet
          data-testid="bullet-html"
          html="<li>First parsed item with <strong>emphasis</strong></li><li class='custom-li'>Second parsed item</li>"
        />
      
    `}),play:async({canvasElement:e})=>{let v=e.querySelector(`[data-testid="bullet-html"]`)?.querySelectorAll(`li`)??[];await K(v.length).toBe(2),await K(v[0]).toHaveTextContent(`First parsed item with emphasis`),await K(v[1]?.classList.contains(`custom-li`)).toBe(!0)}},X={name:`Скелетон`,render:()=>({components:{D1Bullet:I,D1Skeleton:C},template:`
        
        <D1Skeleton :active="true">
          <D1Bullet
            data-testid="bullet-skeleton"
            isSkeleton
            :list="['Loading bullet item one', 'Loading bullet item two']"
          />
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let v=e.querySelector(`[data-testid="bullet-skeleton"]`)?.querySelectorAll(`li`)??[];await K(v.length).toBe(2)}},Z={name:`Тест: Числовой ноль, проброс itemAttrs и слот default`,render:()=>({components:{D1Bullet:I,D1BulletItem:T},template:`
        
        <D1Bullet
          data-testid="bullet-attrs-slot"
          :list="['Primary item', 0]"
          :item-attrs="{ 'data-shared': 'yes' }"
        >
          <D1BulletItem data-testid="bullet-slot-child" description="Appended slot item" />
        </D1Bullet>
      
    `}),play:async({canvasElement:e})=>{let v=e.querySelector(`[data-testid="bullet-attrs-slot"]`)?.querySelectorAll(`li`)??[];await K(v.length).toBe(3),await K(v[0]?.getAttribute(`data-shared`)).toBe(`yes`),await K(v[1]).toHaveTextContent(`0`),await K(e.querySelector(`[data-testid="bullet-slot-child"]`)).toHaveTextContent(`Appended slot item`)}},Q=[`Bullet`,`BulletHtml`,`BulletSkeleton`,`BulletTestAttrsAndSlot`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Bullet },
    setup: () => ({ args }),
    template: \`
      <D1Bullet v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-bullet')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('UL')
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Содержимое HTML',
  render: () => ({
    components: { D1Bullet },
    template: \`
        
        <D1Bullet
          data-testid="bullet-html"
          html="<li>First parsed item with <strong>emphasis</strong></li><li class='custom-li'>Second parsed item</li>"
        />
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const list = canvasElement.querySelector('[data-testid="bullet-html"]')
    const items = list?.querySelectorAll('li') ?? []
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveTextContent('First parsed item with emphasis')
    await expect(items[1]?.classList.contains('custom-li')).toBe(true)
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1Bullet, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <D1Bullet
            data-testid="bullet-skeleton"
            isSkeleton
            :list="['Loading bullet item one', 'Loading bullet item two']"
          />
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const list = canvasElement.querySelector('[data-testid="bullet-skeleton"]')
    const items = list?.querySelectorAll('li') ?? []
    await expect(items.length).toBe(2)
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Числовой ноль, проброс itemAttrs и слот default',
  render: () => ({
    components: { D1Bullet, D1BulletItem },
    template: \`
        
        <D1Bullet
          data-testid="bullet-attrs-slot"
          :list="['Primary item', 0]"
          :item-attrs="{ 'data-shared': 'yes' }"
        >
          <D1BulletItem data-testid="bullet-slot-child" description="Appended slot item" />
        </D1Bullet>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const list = canvasElement.querySelector('[data-testid="bullet-attrs-slot"]')
    const items = list?.querySelectorAll('li') ?? []
    await expect(items.length).toBe(3)
    await expect(items[0]?.getAttribute('data-shared')).toBe('yes')
    await expect(items[1]).toHaveTextContent('0')
    await expect(canvasElement.querySelector('[data-testid="bullet-slot-child"]')).toHaveTextContent('Appended slot item')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,v as i,Y as n,U as o,X as r,W as s,J as t};