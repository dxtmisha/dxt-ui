import{n as G,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dt as n,Gt as r,O,Vn as p,Yn as o,b,dr as ee,fr as te,i as ne,or as c,rr as re,vi as ie,yi as ae}from"./iframe-BzIxgMt0.js";import{n as l}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d as oe,f as se,n as u,o as ce,s as le,t as d}from"./wiki-B-HQl-Q9.js";import{n as f,t as ue}from"./D1Skeleton-CPlE4ah8.js";import{a,n as m,o as de,t as h}from"./D1BulletItem-C7vZcvno.js";var g,_,v,y,s,x,S,C,w,T,E,D,i;function k(){return(k=G((()=>{b(),de(),p(),g=[`script`,`iframe`,`object`,`embed`,`applet`,`meta`,`link`,`base`,`form`,`style`,`noscript`,`svg`,`math`,`template`,`textarea`,`title`,`xmp`,`noembed`],_=/<([a-z][a-z0-9-]*)((?:[\s/](?:[^>"']|"[^"]*"|'[^']*')*)?)(\/?)>/gi,v=/[\s/]+on[a-z0-9_-]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/gi,y=/[\s/]+srcdoc\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/gi,s=/([\s/]+)(href|src|xlink:href|action|formaction|data|poster|background)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi,x=/^(?:javascript|vbscript|data\s*:\s*(?:text\/html|image\/svg\+xml))/i,S=/&#x([0-9a-f]+);?|&#([0-9]+);?|&(colon|tab|newline|amp);?/gi,C=/(^|[\s/])class\s*=\s*(?:"([^"]*)"|'([^']*)')/i,w=1114111,T=class{props;list;constructor(e,t){this.props=e,this.list=t}static is(e){return r(e.html)}get(){if(!r(this.props.html))return;let e=this.list()?.getClasses()??``,t=!!this.props.sanitizeHtml,n=t?this.stripForbiddenTags(this.transformOpenTags(this.props.html,``,!0)):this.props.html;return this.transformOpenTags(n,e,t)}getCleanAttributes(e){return e.replace(v,``).replace(y,``).replace(s,(e,t,n,r,O,p)=>{let o=function(e){let t=``,n=e.length;for(let r=0;r<n;r++){let n=e.charCodeAt(r);n>32&&n!==127&&(t+=e[r])}return t}((r??O??p??``).replace(S,(e,t,n,r)=>{if(t||n){let e=t?Number.parseInt(t,16):Number.parseInt(n??``,10);return Number.isInteger(e)&&e>=0&&e<=w?String.fromCodePoint(e):``}switch(r?.toLowerCase()){case`colon`:return`:`;case`tab`:return`	`;case`newline`:return`
`;case`amp`:return`&`;default:return``}}));return x.test(o)?``:e})}mergeClassAttribute(e,t){return C.test(e)?e.replace(C,(e,n,r,O)=>{let p=(r??O??``).trim();return p?`${n}class="${t} ${p}"`:`${n}class="${t}"`}):` class="${t}"${e}`}stripForbiddenTags(e){let t=e,r;do r=t,t=n(t,{tag:[],removeContent:g});while(t!==r);return n(t,{tag:g,removeContent:!1})}transformOpenTag(e,t,n,r,O){let p=O?this.getCleanAttributes(t):t;return`<${e}${e.toLowerCase()===`li`&&r?this.mergeClassAttribute(p,r):p}${n}>`}transformOpenTags(e,t,n){return e.replace(_,(e,r,O,p)=>this.transformOpenTag(r,O,p,t,n))}},E=class extends ne{constructorItems={html:{item:T,canCreate:()=>T.is(this.props),parameters:()=>[this.props,()=>this.callInstance(`list`,e=>e)]},list:{item:a,canCreate:()=>!!(a.is(this.props)||T.is(this.props)),parameters:()=>[this.props,this.naming,this.components]}};getHtml(){return this.callInstance(`html`,e=>e.get())}},D=class extends O{item;constructor(e,t,n,r=E){super(e,t,n),this.item=this.createLogic(r)}initClasses(){return{main:{},item:this.naming.getSubClass(`item`)}}initRender(){let e=this.item.getHtml(),t=te(this.getAttrs(),this.getRootBindings());if(e!==void 0)return c(`ul`,{...t,innerHTML:e});let n=[...this.item.callInstance(`list`,e=>e.render(),[])];return this.initSlot(`default`,n),c(`ul`,t,n)}},i={sanitizeHtml:!1}})))()}var A;function j(){return(j=G((()=>{m(),A=h})))()}var M;function N(){return(N=G((()=>{k(),M={...i}})))()}var P;function F(){return(F=G((()=>{p(),k(),j(),N(),P=re({name:`D1Bullet`,inheritAttrs:!1,__name:`D1Bullet`,props:ee({list:{},itemAttrs:{},isSkeleton:{type:Boolean},html:{},sanitizeHtml:{type:Boolean}},M),setup(e,{expose:t,emit:n}){let r=o(()=>({main:{"d1-bullet":!0}})),O=o(()=>({})),p=new D(`d1.bullet`,e,{emits:n,classes:r,styles:O,components:{bulletItem:A}}),b=p.render();return t(p.expose()),b}})})))()}var I;function L(){return(L=G((()=>{F(),I=P})))()}var R,z,B,V;function H(){return(H=G((()=>{d(),N(),R=[{name:`html`,type:`string`},{name:`isSkeleton`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<BulletItemProps>`},{name:`list`,type:`readonly NumberOrString[]`},{name:`sanitizeHtml`,type:`boolean`}],z=[{name:`default`,description:`Default slot for custom bullet items / Слот по умолчанию для произвольных элементов списка`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],B=[],V={component:`Bullet`,props:R,slots:z,events:B,defaults:M,wikiDesign:u}})))()}var U;function W(){return(W=G((()=>{se(),ce(),H(),U=new oe(V.component,V.props,V.defaults,V.wikiDesign,le,l)})))()}var t=e({Bullet:()=>J,BulletHtml:()=>Y,BulletSkeleton:()=>X,BulletTestAttrsAndSlot:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),K,q,J,Y,X,Z,Q;function $(){return($=G((()=>{ie(),L(),W(),f(),m(),ae(),{expect:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/Bullet`,component:I,parameters:{design:`d1`,docs:{description:{component:U.getDescription()}}},argTypes:U.getWiki(),args:U.getValues()},J={render:e=>({components:{D1Bullet:I},setup:()=>({args:e}),template:`
      <D1Bullet v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-bullet`);await K(t).toBeInTheDocument(),await K(t?.tagName).toBe(`UL`)}},Y={name:`Содержимое HTML`,render:()=>({components:{D1Bullet:I},template:`
        
        <D1Bullet
          data-testid="bullet-html"
          html="<li>First parsed item with <strong>emphasis</strong></li><li class='custom-li'>Second parsed item</li>"
        />
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="bullet-html"]`)?.querySelectorAll(`li`)??[];await K(t.length).toBe(2),await K(t[0]).toHaveTextContent(`First parsed item with emphasis`),await K(t[1]?.classList.contains(`custom-li`)).toBe(!0)}},X={name:`Скелетон`,render:()=>({components:{D1Bullet:I,D1Skeleton:ue},template:`
        
        <D1Skeleton :active="true">
          <D1Bullet
            data-testid="bullet-skeleton"
            isSkeleton
            :list="['Loading bullet item one', 'Loading bullet item two']"
          />
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="bullet-skeleton"]`)?.querySelectorAll(`li`)??[];await K(t.length).toBe(2)}},Z={name:`Тест: Числовой ноль, проброс itemAttrs и слот default`,render:()=>({components:{D1Bullet:I,D1BulletItem:h},template:`
        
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
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,t as i,Y as n,U as o,X as r,W as s,J as t};