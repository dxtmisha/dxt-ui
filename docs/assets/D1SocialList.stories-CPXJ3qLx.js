import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Vn as h,Yn as c,b,dr as y,fr as S,i,or as l,rr as u,vi as g,yi as _}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as m,t}from"./AriaStaticInclude-BETaxNx0-CjxR1IYm.js";import{d,f,n as v,o,s,t as x}from"./wiki-B-HQl-Q9.js";import{a,n as C,o as w,t as T}from"./D1SocialItem-DYSwLoHw.js";var E,D,p;function k(){return(k=e((()=>{b(),t(),w(),h(),E=class extends i{constructorItems={list:{item:a,canCreate:()=>a.is(this.props),parameters:()=>[this.props,this.naming,this.components]}};get aria(){let{role:e,ariaLabel:r,ariaLabelledby:O}=this.props,h=!!(r||O);return{...m.role(h||e!==`group`?e:void 0),...m.label(r),...m.labelledby(O)}}},D={role:`group`},p=class extends O{item;constructor(e,r,O,h=E){super(e,r,O),this.item=this.createLogic(h)}initClasses(){return{main:{},item:this.naming.getSubClass(`item`)}}initRender(){let e=[...this.item.callInstance(`list`,e=>e.render(),[])];return this.initSlot(`default`,e),l(`div`,S(this.getAttrs(),this.item.aria,this.getRootBindings()),e)}}})))()}var A;function j(){return(j=e((()=>{C(),A=T})))()}var M;function N(){return(N=e((()=>{k(),M={...D}})))()}var P;function F(){return(F=e((()=>{h(),k(),j(),N(),P=u({name:`D1SocialList`,inheritAttrs:!1,__name:`D1SocialList`,props:y({list:{},itemAttrs:{},ariaLabel:{},ariaLabelledby:{},role:{},isSkeleton:{type:Boolean}},M),setup(e,{expose:r,emit:O}){let h=c(()=>({main:{"d1-socialList":!0}})),b=c(()=>({})),y=new p(`d1.socialList`,e,{emits:O,classes:h,styles:b,components:{socialItem:A}}),S=y.render();return r(y.expose()),S}})})))()}var I;function L(){return(L=e((()=>{F(),I=P})))()}var R,z,B,V;function H(){return(H=e((()=>{x(),N(),R=[{name:`ariaLabel`,type:`string`},{name:`ariaLabelledby`,type:`string`},{name:`isSkeleton`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<SocialItemProps>`},{name:`list`,type:`readonly SocialItemProps[]`},{name:`role`,type:`string`}],z=[{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],B=[],V={component:`SocialList`,props:R,slots:z,events:B,defaults:M,wikiDesign:v}})))()}var U;function W(){return(W=e((()=>{f(),o(),H(),U=new d(V.component,V.props,V.defaults,V.wikiDesign,s,n)})))()}var G=r({SocialList:()=>J,SocialListItemAttrs:()=>Y,SocialListSlotDefault:()=>X,SocialListTestAccessibility:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{g(),L(),W(),C(),_(),{expect:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/SocialList`,component:I,parameters:{design:`d1`,docs:{description:{component:U.getDescription()}}},argTypes:U.getWiki(),args:U.getValues()},J={render:e=>({components:{D1SocialList:I},setup:()=>({args:e}),template:`
      <D1SocialList v-bind="args" aria-label="Social networks"/>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-socialList`);await K(r).toHaveAttribute(`role`,`group`),await K(e.querySelectorAll(`.d1-socialList__item`).length).toBeGreaterThan(0)}},Y={name:`Общие атрибуты элементов`,render:()=>({components:{D1SocialList:I},template:`
        
        <D1SocialList
          :list="[{ type: 'github', value: 'dxtmisha' }, { type: 'telegram', value: 'dxtmisha' }]"
          :item-attrs="{ target: '_self' }"
        />
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-socialList__item`);await K(r.length).toBe(2),await K(r[0]).toHaveAttribute(`target`,`_self`),await K(r[1]).toHaveAttribute(`target`,`_self`)}},X={name:`Слот по умолчанию`,render:()=>({components:{D1SocialList:I,D1SocialItem:T},template:`
        
        <D1SocialList :list="[{ type: 'github', value: 'dxtmisha' }]">
          <D1SocialItem href="#rss" icon="rss_feed" aria-label="RSS"/>
        </D1SocialList>
      
    `}),play:async({canvasElement:e})=>{await K(e.querySelector(`[aria-label="RSS"]`)).toBeInTheDocument(),await K(e.querySelectorAll(`.d1-socialList__item`).length).toBe(1)}},Z={name:`Тест: Имя группы, своя роль и пустой список`,render:()=>({components:{D1SocialList:I},template:`
        
        <div>
          <D1SocialList aria-label="Profiles" role="navigation" :list="[]"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-socialList`);await K(r).toHaveAttribute(`role`,`navigation`),await K(r).toHaveAttribute(`aria-label`,`Profiles`),await K(r?.children.length).toBe(0)}},Q=[`SocialList`,`SocialListItemAttrs`,`SocialListSlotDefault`,`SocialListTestAccessibility`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1SocialList },
    setup: () => ({ args }),
    template: \`
      <D1SocialList v-bind="args" aria-label="Social networks"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector('.d1-socialList')
    await expect(group).toHaveAttribute('role', 'group')
    await expect(canvasElement.querySelectorAll('.d1-socialList__item').length).toBeGreaterThan(0)
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Общие атрибуты элементов',
  render: () => ({
    components: { D1SocialList },
    template: \`
        
        <D1SocialList
          :list="[{ type: 'github', value: 'dxtmisha' }, { type: 'telegram', value: 'dxtmisha' }]"
          :item-attrs="{ target: '_self' }"
        />
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-socialList__item')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveAttribute('target', '_self')
    await expect(items[1]).toHaveAttribute('target', '_self')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Слот по умолчанию',
  render: () => ({
    components: { D1SocialList, D1SocialItem },
    template: \`
        
        <D1SocialList :list="[{ type: 'github', value: 'dxtmisha' }]">
          <D1SocialItem href="#rss" icon="rss_feed" aria-label="RSS"/>
        </D1SocialList>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[aria-label="RSS"]')).toBeInTheDocument()
    await expect(canvasElement.querySelectorAll('.d1-socialList__item').length).toBe(1)
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Имя группы, своя роль и пустой список',
  render: () => ({
    components: { D1SocialList },
    template: \`
        
        <div>
          <D1SocialList aria-label="Profiles" role="navigation" :list="[]"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector('.d1-socialList')
    await expect(group).toHaveAttribute('role', 'navigation')
    await expect(group).toHaveAttribute('aria-label', 'Profiles')
    await expect(group?.children.length).toBe(0)
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,X as i,J as n,U as o,Y as r,W as s,G as t};