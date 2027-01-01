import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Vn as m,Yn as i,b,dr as g,ln as _,rr as c,vi as l,yi as u,zt as p}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as h,o,s,t as v}from"./wiki-DYkaeY2K.js";import{n as y,t as a}from"./FormattedDesignAbstract-B9TdKrxc-DRbey7vp.js";import{n as x,t as S}from"./FormattedIntlAbstract-CbGUayII-BdWg7Pm4.js";var C,w,T;function E(){return(E=n((()=>{b(),p(),x(),a(),C=class extends S{constructorItems={};get item(){let n=this.props.value,r=_(n)?``:n.toString();return this.props.formatting===!1?r:_(n)||e(n)===void 0?this.props.valueInvalid??``:this.isMounted.value?this.getIntl().plural(n,this.props.words??``):r}},w=class extends y{constructor(n,r,e,m=C){super(n,r,e,m)}initClasses(){return{main:{}}}},T={formatting:!0,valueInvalid:`--`}})))()}var D;function O(){return(O=n((()=>{E(),D={...T}})))()}var k;function A(){return(A=n((()=>{m(),E(),O(),k=c({name:`D1FormattedPlural`,inheritAttrs:!1,__name:`D1FormattedPlural`,props:g({value:{},words:{},formatting:{type:Boolean},valueInvalid:{},language:{}},D),setup(n,{expose:r,emit:e}){let m=i(()=>({main:{"d1-formattedPlural":!0}})),b=i(()=>({})),g=new w(`d1.formattedPlural`,n,{emits:e,classes:m,styles:b}),_=g.render();return r(g.expose()),_}})})))()}var j;function M(){return(M=n((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=n((()=>{v(),O(),N=[{name:`formatting`,type:`boolean`},{name:`language`,type:`string`},{name:`value`,type:`NumberOrString`},{name:`valueInvalid`,type:`string`},{name:`words`,type:`string`}],P=[],F=[],I={component:`FormattedPlural`,props:N,slots:P,events:F,defaults:D,wikiDesign:h}})))()}var R;function z(){return(z=n((()=>{f(),o(),L(),R=new d(I.component,I.props,I.defaults,I.wikiDesign,s,t)})))()}var B=r({FormattedPlural:()=>W,FormattedPluralTestValues:()=>G,__namedExportsOrder:()=>K,default:()=>U}),V,H,U,W,G,K;function q(){return(q=n((()=>{l(),M(),z(),u(),{expect:V,within:H}=__STORYBOOK_MODULE_TEST__,U={title:`Ui/FormattedPlural`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},W={render:n=>({components:{D1FormattedPlural:j},setup:()=>({args:n}),template:`
      <D1FormattedPlural v-bind="args"/>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-formattedPlural`);await V(r).toBeInTheDocument(),await V(r?.tagName).toBe(`SPAN`)}},G={name:`Тест: Форматирование, неверные значения и сырой режим`,render:()=>({components:{D1FormattedPlural:j},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedPlural :value="1" words="file|files" language="en-US" data-testid="case-0"/>
            <D1FormattedPlural :value="5" words="file|files" language="en-US" data-testid="case-1"/>
            <D1FormattedPlural :value="2" words="файл|файла|файлов" language="ru-RU" data-testid="case-2"/>
            <D1FormattedPlural :value="11" words="файл|файла|файлов" language="ru-RU" data-testid="case-3"/>
            <D1FormattedPlural value="abc" words="file|files" data-testid="case-4"/>
            <D1FormattedPlural :value="5" words="file|files" :formatting="false" data-testid="case-5"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=H(n);await V(r.getByTestId(`case-0`)).toHaveTextContent(`1 file`),await V(r.getByTestId(`case-1`)).toHaveTextContent(`5 files`),await V(r.getByTestId(`case-2`)).toHaveTextContent(`2 файла`),await V(r.getByTestId(`case-3`)).toHaveTextContent(`11 файлов`),await V(r.getByTestId(`case-4`)).toHaveTextContent(`--`),await V(r.getByTestId(`case-5`)).toHaveTextContent(`5`)}},K=[`FormattedPlural`,`FormattedPluralTestValues`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedPlural },
    setup: () => ({ args }),
    template: \`
      <D1FormattedPlural v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedPlural')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Форматирование, неверные значения и сырой режим',
  render: () => ({
    components: { D1FormattedPlural },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <D1FormattedPlural :value="1" words="file|files" language="en-US" data-testid="case-0"/>
            <D1FormattedPlural :value="5" words="file|files" language="en-US" data-testid="case-1"/>
            <D1FormattedPlural :value="2" words="файл|файла|файлов" language="ru-RU" data-testid="case-2"/>
            <D1FormattedPlural :value="11" words="файл|файла|файлов" language="ru-RU" data-testid="case-3"/>
            <D1FormattedPlural value="abc" words="file|files" data-testid="case-4"/>
            <D1FormattedPlural :value="5" words="file|files" :formatting="false" data-testid="case-5"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('case-0')).toHaveTextContent('1 file')
    await expect(canvas.getByTestId('case-1')).toHaveTextContent('5 files')
    await expect(canvas.getByTestId('case-2')).toHaveTextContent('2 файла')
    await expect(canvas.getByTestId('case-3')).toHaveTextContent('11 файлов')
    await expect(canvas.getByTestId('case-4')).toHaveTextContent('--')
    await expect(canvas.getByTestId('case-5')).toHaveTextContent('5')
  }
}`,...G.parameters?.docs?.source}}}})))()}export{z as a,R as i,W as n,q as r,B as t};