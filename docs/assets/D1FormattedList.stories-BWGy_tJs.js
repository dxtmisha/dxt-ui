import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as e,Vn as g,Yn as i,b,dr as m,rr as h,vi as c,yi as l}from"./iframe-BzIxgMt0.js";import{n as u}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as p,o,s,t}from"./wiki-B-HQl-Q9.js";import{n as _,t as v}from"./FormattedDesignAbstract-B9TdKrxc-DYxf4Big.js";import{n as y,t as a}from"./FormattedIntlAbstract-CbGUayII-CJVSFzx5.js";var x,S,C;function w(){return(w=n((()=>{b(),y(),v(),x=class extends a{constructorItems={};get item(){let n=this.props.value?.filter(n=>e(n))??[],r=n.join(`, `);if(this.props.formatting===!1)return r;if(!n.length)return this.props.valueInvalid??``;if(!this.isMounted.value)return r;let{type:g,format:i}=this.props;return this.getIntl().list(n,{type:g,style:i})}},S=class extends _{constructor(n,r,e,g=x){super(n,r,e,g)}initClasses(){return{main:{}}}},C={type:`conjunction`,format:`long`,formatting:!0,valueInvalid:`--`}})))()}var T;function E(){return(E=n((()=>{w(),T={...C}})))()}var D;function O(){return(O=n((()=>{g(),w(),E(),D=h({name:`D1FormattedList`,inheritAttrs:!1,__name:`D1FormattedList`,props:m({value:{},type:{},format:{},formatting:{type:Boolean},valueInvalid:{},language:{}},T),setup(n,{expose:r,emit:e}){let g=i(()=>({main:{"d1-formattedList":!0}})),b=i(()=>({})),m=new S(`d1.formattedList`,n,{emits:e,classes:g,styles:b}),h=m.render();return r(m.expose()),h}})})))()}var k;function A(){return(A=n((()=>{O(),k=D})))()}var j,M,N,P;function F(){return(F=n((()=>{t(),E(),j=[{name:`format`,type:`string`,option:[`long`,`short`,`narrow`]},{name:`formatting`,type:`boolean`},{name:`language`,type:`string`},{name:`type`,type:`string`,option:[`conjunction`,`disjunction`,`unit`]},{name:`value`,type:`readonly string[]`},{name:`valueInvalid`,type:`string`}],M=[],N=[],P={component:`FormattedList`,props:j,slots:M,events:N,defaults:T,wikiDesign:p}})))()}var I;function L(){return(L=n((()=>{f(),o(),F(),I=new d(P.component,P.props,P.defaults,P.wikiDesign,s,u)})))()}var R=r({FormattedList:()=>H,FormattedListTestValues:()=>U,__namedExportsOrder:()=>W,default:()=>V}),z,B,V,H,U,W;function G(){return(G=n((()=>{c(),A(),L(),l(),{expect:z,within:B}=__STORYBOOK_MODULE_TEST__,V={title:`Ui/FormattedList`,component:k,parameters:{design:`d1`,docs:{description:{component:I.getDescription()}}},argTypes:I.getWiki(),args:I.getValues()},H={render:n=>({components:{D1FormattedList:k},setup:()=>({args:n}),template:`
      <D1FormattedList v-bind="args"/>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-formattedList`);await z(r).toBeInTheDocument(),await z(r?.tagName).toBe(`SPAN`)}},U={name:`Тест: Форматирование, неверные значения и сырой режим`,render:()=>({components:{D1FormattedList:k},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedList :value="['A', 'B', 'C']" language="en-US" data-testid="case-0"/>
            <D1FormattedList :value="['A', 'B']" type="disjunction" language="en-US" data-testid="case-1"/>
            <D1FormattedList :value="['Ханой', 'Хюэ']" language="ru-RU" data-testid="case-2"/>
            <D1FormattedList :value="[]" data-testid="case-3"/>
            <D1FormattedList :value="['A', 'B']" :formatting="false" data-testid="case-4"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=B(n);await z(r.getByTestId(`case-0`)).toHaveTextContent(`A, B, and C`),await z(r.getByTestId(`case-1`)).toHaveTextContent(`A or B`),await z(r.getByTestId(`case-2`)).toHaveTextContent(`Ханой и Хюэ`),await z(r.getByTestId(`case-3`)).toHaveTextContent(`--`),await z(r.getByTestId(`case-4`)).toHaveTextContent(`A, B`)}},W=[`FormattedList`,`FormattedListTestValues`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedList },
    setup: () => ({ args }),
    template: \`
      <D1FormattedList v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedList')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Форматирование, неверные значения и сырой режим',
  render: () => ({
    components: { D1FormattedList },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedList :value="['A', 'B', 'C']" language="en-US" data-testid="case-0"/>
            <D1FormattedList :value="['A', 'B']" type="disjunction" language="en-US" data-testid="case-1"/>
            <D1FormattedList :value="['Ханой', 'Хюэ']" language="ru-RU" data-testid="case-2"/>
            <D1FormattedList :value="[]" data-testid="case-3"/>
            <D1FormattedList :value="['A', 'B']" :formatting="false" data-testid="case-4"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('case-0')).toHaveTextContent('A, B, and C')
    await expect(canvas.getByTestId('case-1')).toHaveTextContent('A or B')
    await expect(canvas.getByTestId('case-2')).toHaveTextContent('Ханой и Хюэ')
    await expect(canvas.getByTestId('case-3')).toHaveTextContent('--')
    await expect(canvas.getByTestId('case-4')).toHaveTextContent('A, B')
  }
}`,...U.parameters?.docs?.source}}}})))()}export{L as a,I as i,H as n,G as r,R as t};