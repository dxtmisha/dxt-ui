import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Vn as x,Yn as c,b,dr as y,fr as a,i,or as l,rr as u,vi as g,yi as _}from"./iframe-BzIxgMt0.js";import{n as p}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as m,r as h}from"./AreaInclude-BNP5c6tu-BUpL7yaD.js";import{d,f,n as v,o,s,t}from"./wiki-B-HQl-Q9.js";import{n as S,t as C}from"./D1Area-CSJomJer.js";var w,T,E;function D(){return(D=n((()=>{b(),m(),x(),w=class extends i{constructorItems={area:{item:h,parameters:()=>[this.props]}};constructor(n,r,O,x,c,b,y){super(n,r,O,x,c,b,y),this.i(`area`)}get tag(){return this.props.tag?.trim()||`footer`}},T={area:`footer`,tag:`footer`},E=class extends O{item;constructor(n,r,O,x=w){super(n,r,O),this.item=this.createLogic(x)}initClasses(){return{main:{}}}initRender(){return l(this.item.tag,a(this.getAttrs(),this.getRootBindings()),this.initSlot(`default`))}}})))()}var e;function k(){return(k=n((()=>{D(),e={...T}})))()}var A;function j(){return(j=n((()=>{x(),D(),k(),A=u({name:`D1Footer`,inheritAttrs:!1,__name:`D1Footer`,props:y({area:{},tag:{},divider:{type:Boolean}},e),setup(n,{expose:r,emit:O}){let x=n,b=c(()=>({main:{"d1-footer":!0,"d1-footer--divider":x.divider}})),y=c(()=>({})),a=new E(`d1.footer`,x,{emits:O,classes:b,styles:y}),i=a.render();return r(a.expose()),i}})})))()}var M;function N(){return(N=n((()=>{j(),M=A})))()}var P,F,I,L;function R(){return(R=n((()=>{t(),k(),P=[{name:`area`,type:`string`},{name:`divider`,type:`boolean`},{name:`tag`,type:`string`}],F=[{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],I=[],L={component:`Footer`,props:P,slots:F,events:I,defaults:e,wikiDesign:v}})))()}var z;function B(){return(B=n((()=>{f(),o(),R(),z=new d(L.component,L.props,L.defaults,L.wikiDesign,s,p)})))()}var V=r({Footer:()=>W,FooterDivider:()=>G,FooterTestTagAndArea:()=>K,__namedExportsOrder:()=>q,default:()=>U}),H,U,W,G,K,q;function J(){return(J=n((()=>{g(),N(),B(),S(),_(),{expect:H}=__STORYBOOK_MODULE_TEST__,U={title:`Ui/Footer`,component:M,parameters:{design:`d1`,docs:{description:{component:z.getDescription()}}},argTypes:z.getWiki(),args:z.getValues()},W={render:n=>({components:{D1Footer:M},setup:()=>({args:n}),template:`
      <D1Footer v-bind="args">
      <div>© Company</div>
    </D1Footer>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-footer`);await H(r?.tagName).toBe(`FOOTER`),await H(r).toHaveTextContent(`Company`)}},G={name:`Разделитель`,render:()=>({components:{D1Footer:M},template:`
        
        <D1Footer divider>
          <div>© Company</div>
        </D1Footer>
      
    `}),play:async({canvasElement:n})=>{await H(n.querySelector(`.d1-footer`)).toHaveClass(`d1-footer--divider`)}},K={name:`Тест: Пользовательский тег и контекст области`,render:()=>({components:{D1Footer:M,D1Area:C},template:`
        
        <D1Footer tag="div">
          <D1Area>
            <template #footer>
              <span>Footer area</span>
            </template>
          </D1Area>
        </D1Footer>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-footer`);await H(r?.tagName).toBe(`DIV`),await H(r).not.toHaveClass(`d1-footer--divider`),await H(r).toHaveTextContent(`Footer area`)}},q=[`Footer`,`FooterDivider`,`FooterTestTagAndArea`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Footer },
    setup: () => ({ args }),
    template: \`
      <D1Footer v-bind="args">
      <div>© Company</div>
    </D1Footer>
    \`
  }),
  play: async ({ canvasElement }) => {
    const footer = canvasElement.querySelector('.d1-footer')
    await expect(footer?.tagName).toBe('FOOTER')
    await expect(footer).toHaveTextContent('Company')
  }
  // :story-main [!] System label / Системная метка
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Разделитель',
  render: () => ({
    components: { D1Footer },
    template: \`
        
        <D1Footer divider>
          <div>© Company</div>
        </D1Footer>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-footer')).toHaveClass('d1-footer--divider')
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пользовательский тег и контекст области',
  render: () => ({
    components: { D1Footer, D1Area },
    template: \`
        
        <D1Footer tag="div">
          <D1Area>
            <template #footer>
              <span>Footer area</span>
            </template>
          </D1Area>
        </D1Footer>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const footer = canvasElement.querySelector('.d1-footer')
    await expect(footer?.tagName).toBe('DIV')
    await expect(footer).not.toHaveClass('d1-footer--divider')
    await expect(footer).toHaveTextContent('Footer area')
  }
}`,...K.parameters?.docs?.source}}}})))()}export{z as a,J as i,W as n,B as o,G as r,V as t};