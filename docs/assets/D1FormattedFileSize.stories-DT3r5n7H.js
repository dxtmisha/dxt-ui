import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Vn as v,Yn as i,b,bi as _,dr as s,ln as c,rr as h,yi as u,zt as p}from"./iframe-DcaNqZNv.js";import{n as m}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as g,o,t}from"./wiki-_4Is9OVk.js";import{n as y,t as a}from"./FormattedDesignAbstract-B9TdKrxc-CY4Xy2jJ.js";import{n as x,t as S}from"./FormattedIntlAbstract-CbGUayII-DN9OPc_a.js";var C,w,T;function E(){return(E=n((()=>{b(),p(),x(),a(),C=class extends S{constructorItems={};get item(){let n=this.props.value,r=c(n)?``:n.toString();if(this.props.formatting===!1)return r;let v=e(n);return v===void 0?this.props.valueInvalid??``:this.isMounted.value?this.getIntl().sizeFile(v,this.props.unit):r}},w=class extends y{constructor(n,r,e,v=C){super(n,r,e,v)}initClasses(){return{main:{}}}},T={unit:`byte`,formatting:!0,valueInvalid:`--`}})))()}var D;function O(){return(O=n((()=>{E(),D={...T}})))()}var k;function A(){return(A=n((()=>{v(),E(),O(),k=h({name:`D1FormattedFileSize`,inheritAttrs:!1,__name:`D1FormattedFileSize`,props:s({value:{},unit:{},formatting:{type:Boolean},valueInvalid:{},language:{}},D),setup(n,{expose:r,emit:e}){let v=i(()=>({main:{"d1-formattedFileSize":!0}})),b=i(()=>({})),_=new w(`d1.formattedFileSize`,n,{emits:e,classes:v,styles:b}),s=_.render();return r(_.expose()),s}})})))()}var j;function M(){return(M=n((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=n((()=>{t(),O(),N=[{name:`formatting`,type:`boolean`},{name:`language`,type:`string`},{name:`unit`,type:`string`,option:[`byte`,`kilobyte`,`megabyte`,`gigabyte`,`terabyte`,`petabyte`]},{name:`value`,type:`NumberOrString`},{name:`valueInvalid`,type:`string`}],P=[],F=[],I={component:`FormattedFileSize`,props:N,slots:P,events:F,defaults:D,wikiDesign:g}})))()}var R;function z(){return(z=n((()=>{f(),o(),L(),R=new d(I.component,I.props,I.defaults,I.wikiDesign,l,m)})))()}var B=r({FormattedFileSize:()=>W,FormattedFileSizeTestValues:()=>G,__namedExportsOrder:()=>K,default:()=>U}),V,H,U,W,G,K;function q(){return(q=n((()=>{u(),M(),z(),_(),{expect:V,within:H}=__STORYBOOK_MODULE_TEST__,U={title:`Ui/FormattedFileSize`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},W={render:n=>({components:{D1FormattedFileSize:j},setup:()=>({args:n}),template:`
      <D1FormattedFileSize v-bind="args"/>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-formattedFileSize`);await V(r).toBeInTheDocument(),await V(r?.tagName).toBe(`SPAN`)}},G={name:`Тест: Форматирование, неверные значения и сырой режим`,render:()=>({components:{D1FormattedFileSize:j},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedFileSize :value="512" language="en-US" data-testid="case-0"/>
            <D1FormattedFileSize :value="1536" language="en-US" data-testid="case-1"/>
            <D1FormattedFileSize :value="3" unit="gigabyte" language="en-US" data-testid="case-2"/>
            <D1FormattedFileSize value="abc" data-testid="case-3"/>
            <D1FormattedFileSize :value="1536" :formatting="false" data-testid="case-4"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=H(n);await V(r.getByTestId(`case-0`)).toHaveTextContent(`512 byte`),await V(r.getByTestId(`case-1`)).toHaveTextContent(`1.5 kB`),await V(r.getByTestId(`case-2`)).toHaveTextContent(`3 GB`),await V(r.getByTestId(`case-3`)).toHaveTextContent(`--`),await V(r.getByTestId(`case-4`)).toHaveTextContent(`1536`)}},K=[`FormattedFileSize`,`FormattedFileSizeTestValues`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedFileSize },
    setup: () => ({ args }),
    template: \`
      <D1FormattedFileSize v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedFileSize')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Форматирование, неверные значения и сырой режим',
  render: () => ({
    components: { D1FormattedFileSize },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedFileSize :value="512" language="en-US" data-testid="case-0"/>
            <D1FormattedFileSize :value="1536" language="en-US" data-testid="case-1"/>
            <D1FormattedFileSize :value="3" unit="gigabyte" language="en-US" data-testid="case-2"/>
            <D1FormattedFileSize value="abc" data-testid="case-3"/>
            <D1FormattedFileSize :value="1536" :formatting="false" data-testid="case-4"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('case-0')).toHaveTextContent('512 byte')
    await expect(canvas.getByTestId('case-1')).toHaveTextContent('1.5 kB')
    await expect(canvas.getByTestId('case-2')).toHaveTextContent('3 GB')
    await expect(canvas.getByTestId('case-3')).toHaveTextContent('--')
    await expect(canvas.getByTestId('case-4')).toHaveTextContent('1536')
  }
}`,...G.parameters?.docs?.source}}}})))()}export{z as a,R as i,W as n,q as r,B as t};