import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{V,Vn as p,Yn as i,b,bi as v,dr as s,rr as c,yi as g}from"./iframe-DcaNqZNv.js";import{n as u}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as m,r as h,t}from"./footer-DeQBxQsi.js";import{d,f,l,n as _,o,t as y}from"./wiki-_4Is9OVk.js";import{n as a,t as x}from"./D1Area-_v0q362_.js";var S,C;function w(){return(w=n((()=>{t(),S={align:[`stretch`,`start`,`center`,`end`]},C={...m,align:`stretch`}})))()}var T;function E(){return(E=n((()=>{p(),b(),t(),w(),T=c({name:`D1Footer`,inheritAttrs:!1,__name:`D1Footer`,props:s({area:{},tag:{},align:{},divider:{type:Boolean}},C),setup(n,{expose:r,emit:p}){let b=n,v=i(()=>({main:{"d1-footer":!0,[`d1-footer--align--${b.align}`]:V(S.align,b.align),"d1-footer--divider":b.divider}})),s=i(()=>({})),c=new h(`d1.footer`,b,{emits:p,classes:v,styles:s}),g=c.render();return r(c.expose()),g}})})))()}var D;function O(){return(O=n((()=>{E(),D=T})))()}var k,A,j,M;function N(){return(N=n((()=>{y(),w(),k=[{name:`align`,type:`string`,option:[`stretch`,`start`,`center`,`end`]},{name:`area`,type:`string`},{name:`divider`,type:`boolean`},{name:`tag`,type:`string`}],A=[{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],j=[],M={component:`Footer`,props:k,slots:A,events:j,defaults:C,wikiDesign:_}})))()}var P;function F(){return(F=n((()=>{f(),o(),N(),P=new d(M.component,M.props,M.defaults,M.wikiDesign,l,u)})))()}var I=r({Footer:()=>z,FooterAlign:()=>B,FooterDivider:()=>e,FooterTestTagAndArea:()=>H,__namedExportsOrder:()=>U,default:()=>R}),L,R,z,B,e,H,U;function W(){return(W=n((()=>{g(),O(),F(),a(),v(),{expect:L}=__STORYBOOK_MODULE_TEST__,R={title:`Ui/Footer`,component:D,parameters:{design:`d1`,docs:{description:{component:P.getDescription()}}},argTypes:P.getWiki(),args:P.getValues()},z={render:n=>({components:{D1Footer:D},setup:()=>({args:n}),template:`
      <D1Footer v-bind="args">
      <div>© Company</div>
    </D1Footer>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-footer`);await L(r?.tagName).toBe(`FOOTER`),await L(r).toHaveTextContent(`Company`)}},B={name:`Выравнивание`,render:()=>({components:{D1Footer:D},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Footer align="stretch">
            <div>stretch</div>
          </D1Footer>
          <D1Footer align="start">
            <div>start</div>
          </D1Footer>
          <D1Footer align="center">
            <div>center</div>
          </D1Footer>
          <D1Footer align="end">
            <div>end</div>
          </D1Footer>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-footer`);await L(r.length).toBe(4),await L(r[0]).toHaveClass(`d1-footer--align--stretch`),await L(r[1]).toHaveClass(`d1-footer--align--start`),await L(r[2]).toHaveClass(`d1-footer--align--center`),await L(r[3]).toHaveClass(`d1-footer--align--end`)}},e={name:`Разделитель`,render:()=>({components:{D1Footer:D},template:`
        
        <D1Footer divider>
          <div>© Company</div>
        </D1Footer>
      
    `}),play:async({canvasElement:n})=>{await L(n.querySelector(`.d1-footer`)).toHaveClass(`d1-footer--divider`)}},H={name:`Тест: Пользовательский тег и контекст области`,render:()=>({components:{D1Footer:D,D1Area:x},template:`
        
        <D1Footer tag="div">
          <D1Area>
            <template #footer>
              <span>Footer area</span>
            </template>
          </D1Area>
        </D1Footer>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-footer`);await L(r?.tagName).toBe(`DIV`),await L(r).not.toHaveClass(`d1-footer--divider`),await L(r).toHaveTextContent(`Footer area`)}},U=[`Footer`,`FooterAlign`,`FooterDivider`,`FooterTestTagAndArea`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Выравнивание',
  render: () => ({
    components: { D1Footer },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Footer align="stretch">
            <div>stretch</div>
          </D1Footer>
          <D1Footer align="start">
            <div>start</div>
          </D1Footer>
          <D1Footer align="center">
            <div>center</div>
          </D1Footer>
          <D1Footer align="end">
            <div>end</div>
          </D1Footer>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const footers = canvasElement.querySelectorAll('.d1-footer')
    await expect(footers.length).toBe(4)
    await expect(footers[0]).toHaveClass('d1-footer--align--stretch')
    await expect(footers[1]).toHaveClass('d1-footer--align--start')
    await expect(footers[2]).toHaveClass('d1-footer--align--center')
    await expect(footers[3]).toHaveClass('d1-footer--align--end')
  }
}`,...B.parameters?.docs?.source}}},e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...e.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}}})))()}export{W as a,e as i,z as n,P as o,B as r,F as s,I as t};