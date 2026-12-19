import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{En as n,It as r,Rt as i,Tn as a,bn as o,f as s,gn as c,mn as l,s as u,vn as d,vr as ee,y as te,yr as f}from"./iframe-DVSrIVEG.js";import{t as p}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as m,f as h,n as g,o as ne,s as re,t as ie}from"./wiki-DjMatuzr.js";import{n as ae,t as oe}from"./D1Skeleton-F1XB6x8C.js";import{a as _,n as v,o as y,t as b}from"./D1BulletItem-DTRX6KRX.js";var x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{s(),y(),l(),x=[`script`,`iframe`,`object`,`embed`,`applet`,`meta`,`link`,`base`,`form`,`style`,`noscript`],S=/<([a-z][a-z0-9-]*)((?:\s(?:[^>"']|"[^"]*"|'[^']*')*)?)(\/?)>/gi,C=/\s+on[a-z0-9_-]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/gi,w=/\s+(?:href|src|xlink:href|action|formaction)\s*=\s*(?:"\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^"]*"|'\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^']*'|\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^\s"'=<>`]*)/gi,T=/\bclass\s*=\s*(?:"([^"]*)"|'([^']*)')/i,E=class extends te{constructorItems={list:{item:_,canCreate:()=>!!(_.is(this.props)||i(this.props.html)),parameters:()=>[this.props,this.naming,this.components]}};getHtml(){if(!i(this.props.html))return;let e=this.callInstance(`list`,e=>e.getClasses(),``);return r(this.props.html,{tag:x,removeContent:!0}).replace(S,(t,n,r,i)=>{let a=r.replace(C,``).replace(w,``);return n.toLowerCase()===`li`&&e?T.test(a)?`<${n}${a.replace(T,(t,n,r)=>{let i=(n??r??``).trim();return i?`class="${e} ${i}"`:`class="${e}"`})}${i}>`:`<${n} class="${e}"${a}${i}>`:`<${n}${a}${i}>`})}},D=class extends u{item;constructor(e,t,n,r=E){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{}}initClasses(){return{main:{},item:this.naming.getSubClass(`item`)}}initStyles(){return{}}initRender(){let e=this.item.getHtml(),t=n(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value});if(e!==void 0)return o(`ul`,{...t,innerHTML:e});let r=[...this.item.callInstance(`list`,e=>e.render(),[])];return this.initSlot(`default`,r),o(`ul`,t,r)}},O={}})))()}var A;function j(){return(j=e((()=>{v(),A=b})))()}var M;function N(){return(N=e((()=>{k(),M={...O}})))()}var P;function F(){return(F=e((()=>{l(),k(),j(),N(),P=d({name:`D1Bullet`,inheritAttrs:!1,__name:`D1Bullet`,props:a({list:{},itemAttrs:{},isSkeleton:{type:Boolean},html:{}},M),setup(e,{expose:t,emit:n}){let r=n,i=e,a=c(()=>({main:{"d1-bullet":!0}})),o=c(()=>({})),s=new D(`d1.bullet`,i,{emits:r,classes:a,styles:o,components:{bulletItem:A}}),l=s.render();return t(s.expose()),l}})})))()}var I;function L(){return(L=e((()=>{F(),I=P})))()}var R,z,B,V;function H(){return(H=e((()=>{ie(),N(),R=[{name:`html`,type:`string`},{name:`isSkeleton`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<BulletItemProps>`},{name:`list`,type:`readonly NumberOrString[]`}],z=[{name:`default`,description:`Default slot for custom bullet items / Слот по умолчанию для произвольных элементов списка`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],B=[],V={component:`Bullet`,props:R,slots:z,events:B,defaults:M,wikiDesign:g}})))()}var U;function W(){return(W=e((()=>{h(),ne(),H(),U=new m(V.component,V.props,V.defaults,V.wikiDesign,re,p)})))()}var G=t({Bullet:()=>J,BulletHtml:()=>Y,BulletSkeleton:()=>X,BulletTestAttrsAndSlot:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ee(),L(),W(),ae(),v(),f(),{expect:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/Bullet`,component:I,parameters:{design:`d1`,docs:{description:{component:U.getDescription()}}},argTypes:U.getWiki(),args:U.getValues()},J={render:e=>({components:{D1Bullet:I},setup:()=>({args:e}),template:`
      <D1Bullet v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-bullet`);await K(t).toBeInTheDocument(),await K(t?.tagName).toBe(`UL`)}},Y={name:`Содержимое HTML`,render:()=>({components:{D1Bullet:I},template:`
        
        <D1Bullet
          data-testid="bullet-html"
          html="<li>First parsed item with <strong>emphasis</strong></li><li class='custom-li'>Second parsed item</li>"
        />
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="bullet-html"]`)?.querySelectorAll(`li`)??[];await K(t.length).toBe(2),await K(t[0]).toHaveTextContent(`First parsed item with emphasis`),await K(t[1]?.classList.contains(`custom-li`)).toBe(!0)}},X={name:`Скелетон`,render:()=>({components:{D1Bullet:I,D1Skeleton:oe},template:`
        
        <D1Skeleton :active="true">
          <D1Bullet
            data-testid="bullet-skeleton"
            isSkeleton
            :list="['Loading bullet item one', 'Loading bullet item two']"
          />
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="bullet-skeleton"]`)?.querySelectorAll(`li`)??[];await K(t.length).toBe(2)}},Z={name:`Тест: Числовой ноль, проброс itemAttrs и слот default`,render:()=>({components:{D1Bullet:I,D1BulletItem:b},template:`
        
        <D1Bullet
          data-testid="bullet-attrs-slot"
          :list="['Primary item', 0]"
          :item-attrs="{ 'data-shared': 'yes' }"
        >
          <D1BulletItem data-testid="bullet-slot-child" description="Appended slot item" />
        </D1Bullet>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="bullet-attrs-slot"]`)?.querySelectorAll(`li`)??[];await K(t.length).toBe(3),await K(t[0]?.getAttribute(`data-shared`)).toBe(`yes`),await K(t[1]).toHaveTextContent(`0`),await K(e.querySelector(`[data-testid="bullet-slot-child"]`)).toHaveTextContent(`Appended slot item`)}},Q=[`Bullet`,`BulletHtml`,`BulletSkeleton`,`BulletTestAttrsAndSlot`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,G as i,Y as n,U as o,X as r,W as s,J as t};