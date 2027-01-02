import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as e,Vn as g,Yn as i,b,bi as h,dr as s,rr as c,yi as p}from"./iframe-DcaNqZNv.js";import{n as u}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as m,o,t}from"./wiki-_4Is9OVk.js";import{n as _,t as v}from"./FormattedDesignAbstract-B9TdKrxc-CY4Xy2jJ.js";import{n as y,t as a}from"./FormattedIntlAbstract-CbGUayII-DN9OPc_a.js";var x,S,C;function w(){return(w=n((()=>{b(),y(),v(),x=class extends a{constructorItems={};get item(){let{first:n,last:r,surname:g}=this.props,i=[n,g,r].filter(n=>e(n)).join(` `);return this.props.formatting===!1?i:i.trim()?this.isMounted.value?this.getIntl().fullName(r?.trim()??``,n?.trim()??``,g?.trim(),this.props.short).replace(/\s+/g,` `).trim():i:this.props.valueInvalid??``}},S=class extends _{constructor(n,r,e,g=x){super(n,r,e,g)}initClasses(){return{main:{}}}},C={formatting:!0,valueInvalid:`--`}})))()}var T;function E(){return(E=n((()=>{w(),T={...C}})))()}var D;function O(){return(O=n((()=>{g(),w(),E(),D=c({name:`D1FormattedName`,inheritAttrs:!1,__name:`D1FormattedName`,props:s({last:{},first:{},surname:{},short:{type:Boolean},formatting:{type:Boolean},valueInvalid:{},language:{}},T),setup(n,{expose:r,emit:e}){let g=i(()=>({main:{"d1-formattedName":!0}})),b=i(()=>({})),h=new S(`d1.formattedName`,n,{emits:e,classes:g,styles:b}),s=h.render();return r(h.expose()),s}})})))()}var k;function A(){return(A=n((()=>{O(),k=D})))()}var j,M,N,P;function F(){return(F=n((()=>{t(),E(),j=[{name:`first`,type:`string`},{name:`formatting`,type:`boolean`},{name:`language`,type:`string`},{name:`last`,type:`string`},{name:`short`,type:`boolean`},{name:`surname`,type:`string`},{name:`valueInvalid`,type:`string`}],M=[],N=[],P={component:`FormattedName`,props:j,slots:M,events:N,defaults:T,wikiDesign:m}})))()}var I;function L(){return(L=n((()=>{f(),o(),F(),I=new d(P.component,P.props,P.defaults,P.wikiDesign,l,u)})))()}var R=r({FormattedName:()=>H,FormattedNameTestValues:()=>U,__namedExportsOrder:()=>W,default:()=>V}),z,B,V,H,U,W;function G(){return(G=n((()=>{p(),A(),L(),h(),{expect:z,within:B}=__STORYBOOK_MODULE_TEST__,V={title:`Ui/FormattedName`,component:k,parameters:{design:`d1`,docs:{description:{component:I.getDescription()}}},argTypes:I.getWiki(),args:I.getValues()},H={render:n=>({components:{D1FormattedName:k},setup:()=>({args:n}),template:`
      <D1FormattedName v-bind="args"/>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-formattedName`);await z(r).toBeInTheDocument(),await z(r?.tagName).toBe(`SPAN`)}},U={name:`Тест: Форматирование, неверные значения и сырой режим`,render:()=>({components:{D1FormattedName:k},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedName first="John" last="Doe" language="en-US" data-testid="case-0"/>
            <D1FormattedName first="Иван" surname="Сергеевич" last="Петров" language="ru-RU" data-testid="case-1"/>
            <D1FormattedName first="John" last="Smith" short language="en-US" data-testid="case-2"/>
            <D1FormattedName last="Doe" language="en-US" data-testid="case-3"/>
            <D1FormattedName language="en-US" data-testid="case-4"/>
            <D1FormattedName first="John" last="Doe" :formatting="false" data-testid="case-5"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=B(n);await z(r.getByTestId(`case-0`)).toHaveTextContent(`John Doe`),await z(r.getByTestId(`case-1`)).toHaveTextContent(`Петров Сергеевич Иван`),await z(r.getByTestId(`case-2`)).toHaveTextContent(`J. Smith`),await z(r.getByTestId(`case-3`)).toHaveTextContent(`Doe`),await z(r.getByTestId(`case-4`)).toHaveTextContent(`--`),await z(r.getByTestId(`case-5`)).toHaveTextContent(`John Doe`)}},W=[`FormattedName`,`FormattedNameTestValues`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedName },
    setup: () => ({ args }),
    template: \`
      <D1FormattedName v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedName')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Форматирование, неверные значения и сырой режим',
  render: () => ({
    components: { D1FormattedName },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedName first="John" last="Doe" language="en-US" data-testid="case-0"/>
            <D1FormattedName first="Иван" surname="Сергеевич" last="Петров" language="ru-RU" data-testid="case-1"/>
            <D1FormattedName first="John" last="Smith" short language="en-US" data-testid="case-2"/>
            <D1FormattedName last="Doe" language="en-US" data-testid="case-3"/>
            <D1FormattedName language="en-US" data-testid="case-4"/>
            <D1FormattedName first="John" last="Doe" :formatting="false" data-testid="case-5"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('case-0')).toHaveTextContent('John Doe')
    await expect(canvas.getByTestId('case-1')).toHaveTextContent('Петров Сергеевич Иван')
    await expect(canvas.getByTestId('case-2')).toHaveTextContent('J. Smith')
    await expect(canvas.getByTestId('case-3')).toHaveTextContent('Doe')
    await expect(canvas.getByTestId('case-4')).toHaveTextContent('--')
    await expect(canvas.getByTestId('case-5')).toHaveTextContent('John Doe')
  }
}`,...U.parameters?.docs?.source}}}})))()}export{L as a,I as i,H as n,G as r,R as t};