import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as m,Vn as v,Yn as i,b,bi as _,dr as s,ln as c,rr as h,yi as u,zt as p}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as g,o,t}from"./wiki-_4Is9OVk.js";import{n as y,t as a}from"./FormattedDesignAbstract-B9TdKrxc-CY4Xy2jJ.js";import{n as x,t as S}from"./FormattedIntlAbstract-CbGUayII-DN9OPc_a.js";var C,w,T,E;function D(){return(D=e((()=>{b(),p(),x(),a(),C=20,w=class extends S{constructorItems={};get item(){let e=this.props.value,r=c(e)?``:e.toString();return this.props.formatting===!1?r:c(e)||m(e)===void 0?this.props.valueInvalid??``:this.isMounted.value?this.props.ratio?this.getIntl().percent(e,this.getOptions()):this.getIntl().percentBy100(e,this.getOptions()):r}getOptions(){let e=m(this.props.fractionDigits);return{maximumFractionDigits:e===void 0?void 0:Math.min(Math.max(Math.trunc(e),0),C)}}},T=class extends y{constructor(e,r,m,v=w){super(e,r,m,v)}initClasses(){return{main:{}}}},E={fractionDigits:2,formatting:!0,valueInvalid:`--`}})))()}var O;function k(){return(k=e((()=>{D(),O={...E}})))()}var A;function j(){return(j=e((()=>{v(),D(),k(),A=h({name:`D1FormattedPercent`,inheritAttrs:!1,__name:`D1FormattedPercent`,props:s({value:{},ratio:{type:Boolean},fractionDigits:{},formatting:{type:Boolean},valueInvalid:{},language:{}},O),setup(e,{expose:r,emit:m}){let v=i(()=>({main:{"d1-formattedPercent":!0}})),b=i(()=>({})),_=new T(`d1.formattedPercent`,e,{emits:m,classes:v,styles:b}),s=_.render();return r(_.expose()),s}})})))()}var M;function N(){return(N=e((()=>{j(),M=A})))()}var P,F,I,L;function R(){return(R=e((()=>{t(),k(),P=[{name:`formatting`,type:`boolean`},{name:`fractionDigits`,type:`number`},{name:`language`,type:`string`},{name:`ratio`,type:`boolean`},{name:`value`,type:`NumberOrString`},{name:`valueInvalid`,type:`string`}],F=[],I=[],L={component:`FormattedPercent`,props:P,slots:F,events:I,defaults:O,wikiDesign:g}})))()}var z;function B(){return(B=e((()=>{f(),o(),R(),z=new d(L.component,L.props,L.defaults,L.wikiDesign,l,n)})))()}var V=r({FormattedPercent:()=>G,FormattedPercentTestValues:()=>K,__namedExportsOrder:()=>q,default:()=>W}),H,U,W,G,K,q;function J(){return(J=e((()=>{u(),N(),B(),_(),{expect:H,within:U}=__STORYBOOK_MODULE_TEST__,W={title:`Ui/FormattedPercent`,component:M,parameters:{design:`d1`,docs:{description:{component:z.getDescription()}}},argTypes:z.getWiki(),args:z.getValues()},G={render:e=>({components:{D1FormattedPercent:M},setup:()=>({args:e}),template:`
      <D1FormattedPercent v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-formattedPercent`);await H(r).toBeInTheDocument(),await H(r?.tagName).toBe(`SPAN`)}},K={name:`Тест: Форматирование, неверные значения и сырой режим`,render:()=>({components:{D1FormattedPercent:M},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedPercent :value="25" language="en-US" data-testid="case-0"/>
            <D1FormattedPercent :value="12.5" language="en-US" data-testid="case-1"/>
            <D1FormattedPercent :value="0.25" ratio language="en-US" data-testid="case-2"/>
            <D1FormattedPercent :value="33.3333" :fraction-digits="0" language="en-US" data-testid="case-3"/>
            <D1FormattedPercent value="abc" data-testid="case-4"/>
            <D1FormattedPercent :value="25" :formatting="false" data-testid="case-5"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=U(e);await H(r.getByTestId(`case-0`)).toHaveTextContent(`25%`),await H(r.getByTestId(`case-1`)).toHaveTextContent(`12.5%`),await H(r.getByTestId(`case-2`)).toHaveTextContent(`25%`),await H(r.getByTestId(`case-3`)).toHaveTextContent(`33%`),await H(r.getByTestId(`case-4`)).toHaveTextContent(`--`),await H(r.getByTestId(`case-5`)).toHaveTextContent(`25`)}},q=[`FormattedPercent`,`FormattedPercentTestValues`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedPercent },
    setup: () => ({ args }),
    template: \`
      <D1FormattedPercent v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedPercent')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Форматирование, неверные значения и сырой режим',
  render: () => ({
    components: { D1FormattedPercent },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedPercent :value="25" language="en-US" data-testid="case-0"/>
            <D1FormattedPercent :value="12.5" language="en-US" data-testid="case-1"/>
            <D1FormattedPercent :value="0.25" ratio language="en-US" data-testid="case-2"/>
            <D1FormattedPercent :value="33.3333" :fraction-digits="0" language="en-US" data-testid="case-3"/>
            <D1FormattedPercent value="abc" data-testid="case-4"/>
            <D1FormattedPercent :value="25" :formatting="false" data-testid="case-5"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('case-0')).toHaveTextContent('25%')
    await expect(canvas.getByTestId('case-1')).toHaveTextContent('12.5%')
    await expect(canvas.getByTestId('case-2')).toHaveTextContent('25%')
    await expect(canvas.getByTestId('case-3')).toHaveTextContent('33%')
    await expect(canvas.getByTestId('case-4')).toHaveTextContent('--')
    await expect(canvas.getByTestId('case-5')).toHaveTextContent('25')
  }
}`,...K.parameters?.docs?.source}}}})))()}export{B as a,z as i,G as n,J as r,V as t};