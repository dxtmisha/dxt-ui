import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Vn as e,Yn as m,b,dr as a,i,jt as _,ln as c,rr as l,vi as u,yi as p}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as h,o,s,t as v}from"./wiki-DYkaeY2K.js";import{n as y,t as g}from"./FormattedDesignAbstract-B9TdKrxc-DRbey7vp.js";var x,S,C;function w(){return(w=n((()=>{b(),g(),x=class extends i{constructorItems={};get item(){let n=this.props.value,r=c(n)?``:n.toString();return this.props.formatting===!1?r:_.cleanPhone(r)?this.isMounted.value?_.getByPhoneFull(r).format:r:this.props.valueInvalid??``}},S=class extends y{constructor(n,r,e,m=x){super(n,r,e,m)}initClasses(){return{main:{}}}},C={formatting:!0,valueInvalid:`--`}})))()}var T;function E(){return(E=n((()=>{w(),T={...C}})))()}var D;function O(){return(O=n((()=>{e(),w(),E(),D=l({name:`D1FormattedPhone`,inheritAttrs:!1,__name:`D1FormattedPhone`,props:a({value:{},formatting:{type:Boolean},valueInvalid:{}},T),setup(n,{expose:r,emit:e}){let b=m(()=>({main:{"d1-formattedPhone":!0}})),a=m(()=>({})),i=new S(`d1.formattedPhone`,n,{emits:e,classes:b,styles:a}),_=i.render();return r(i.expose()),_}})})))()}var k;function A(){return(A=n((()=>{O(),k=D})))()}var j,M,N,P;function F(){return(F=n((()=>{v(),E(),j=[{name:`formatting`,type:`boolean`},{name:`value`,type:`NumberOrString`},{name:`valueInvalid`,type:`string`}],M=[],N=[],P={component:`FormattedPhone`,props:j,slots:M,events:N,defaults:T,wikiDesign:h}})))()}var I;function L(){return(L=n((()=>{f(),o(),F(),I=new d(P.component,P.props,P.defaults,P.wikiDesign,s,t)})))()}var R=r({FormattedPhone:()=>H,FormattedPhoneTestValues:()=>U,__namedExportsOrder:()=>W,default:()=>V}),z,B,V,H,U,W;function G(){return(G=n((()=>{u(),A(),L(),p(),{expect:z,within:B}=__STORYBOOK_MODULE_TEST__,V={title:`Ui/FormattedPhone`,component:k,parameters:{design:`d1`,docs:{description:{component:I.getDescription()}}},argTypes:I.getWiki(),args:I.getValues()},H={render:n=>({components:{D1FormattedPhone:k},setup:()=>({args:n}),template:`
      <D1FormattedPhone v-bind="args"/>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-formattedPhone`);await z(r).toBeInTheDocument(),await z(r?.tagName).toBe(`SPAN`)}},U={name:`Тест: Форматирование, неверные значения и сырой режим`,render:()=>({components:{D1FormattedPhone:k},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedPhone value="84912345678" data-testid="case-0"/>
            <D1FormattedPhone value="79991234567" data-testid="case-1"/>
            <D1FormattedPhone value="abc" data-testid="case-2"/>
            <D1FormattedPhone value="" data-testid="case-3"/>
            <D1FormattedPhone value="84912345678" :formatting="false" data-testid="case-4"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=B(n);await z(r.getByTestId(`case-0`)).toHaveTextContent(`+84`),await z(r.getByTestId(`case-1`)).toHaveTextContent(`+7`),await z(r.getByTestId(`case-2`)).toHaveTextContent(`--`),await z(r.getByTestId(`case-3`)).toHaveTextContent(`--`),await z(r.getByTestId(`case-4`)).toHaveTextContent(`84912345678`)}},W=[`FormattedPhone`,`FormattedPhoneTestValues`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedPhone },
    setup: () => ({ args }),
    template: \`
      <D1FormattedPhone v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedPhone')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Форматирование, неверные значения и сырой режим',
  render: () => ({
    components: { D1FormattedPhone },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedPhone value="84912345678" data-testid="case-0"/>
            <D1FormattedPhone value="79991234567" data-testid="case-1"/>
            <D1FormattedPhone value="abc" data-testid="case-2"/>
            <D1FormattedPhone value="" data-testid="case-3"/>
            <D1FormattedPhone value="84912345678" :formatting="false" data-testid="case-4"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('case-0')).toHaveTextContent('+84')
    await expect(canvas.getByTestId('case-1')).toHaveTextContent('+7')
    await expect(canvas.getByTestId('case-2')).toHaveTextContent('--')
    await expect(canvas.getByTestId('case-3')).toHaveTextContent('--')
    await expect(canvas.getByTestId('case-4')).toHaveTextContent('84912345678')
  }
}`,...U.parameters?.docs?.source}}}})))()}export{L as a,I as i,H as n,G as r,R as t};