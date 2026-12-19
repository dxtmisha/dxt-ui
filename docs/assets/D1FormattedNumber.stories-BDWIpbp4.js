import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{En as n,Rn as r,Rt as i,Tn as a,at as o,bn as s,ct as c,f as l,gn as u,mn as d,r as f,s as p,vn as m,vr as h,y as g,yr as _,yt as v,z as y}from"./iframe-DVSrIVEG.js";import{t as b}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as x,f as S,n as C,o as w,s as T,t as E}from"./wiki-DjMatuzr.js";var D,O,k;function A(){return(A=e((()=>{l(),v(),d(),D=class extends g{constructorItems={};get item(){let e=this.props.value;if(o(e))return``;if(c(e,this.props.formatting)){let t=this.getIntl();return i(this.props.currency)?t.currency(e,this.props.currency):i(this.props.unit)?t.unit(e,this.props.unit):t.number(e)}return e.toString()}getIntl(){return y.getInstance(i(this.props.language)?this.props.language:f.getLocation().value)}},O=class extends p{item;constructor(e,t,n,r=D){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{}}initClasses(){return{main:{}}}initStyles(){return{}}initRender(){return s(`span`,n(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),this.item.item)}},k={formatting:!0}})))()}var j;function M(){return(M=e((()=>{A(),j={...k}})))()}var N;function P(){return(P=e((()=>{d(),A(),M(),N=m({name:`D1FormattedNumber`,inheritAttrs:!1,__name:`D1FormattedNumber`,props:a({value:{},currency:{},unit:{},formatting:{type:Boolean},language:{}},j),setup(e,{expose:t,emit:n}){let r=n,i=e,a=u(()=>({main:{"d1-formattedNumber":!0}})),o=u(()=>({})),s=new O(`d1.formattedNumber`,i,{emits:r,classes:a,styles:o}),c=s.render();return t(s.expose()),c}})})))()}var F;function I(){return(I=e((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=e((()=>{E(),M(),L=[{name:`currency`,type:`string`},{name:`formatting`,type:`boolean`},{name:`language`,type:`string`},{name:`unit`,type:`string`},{name:`value`,type:`NumberOrString`}],R=[],z=[],B={component:`FormattedNumber`,props:L,slots:R,events:z,defaults:j,wikiDesign:C}})))()}var H;function U(){return(U=e((()=>{S(),w(),V(),H=new x(B.component,B.props,B.defaults,B.wikiDesign,T,b)})))()}var W=t({FormattedNumber:()=>Y,FormattedNumberBasic:()=>X,FormattedNumberTestBoundariesAndLocales:()=>Z,__namedExportsOrder:()=>Q,default:()=>J}),G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{h(),I(),U(),d(),_(),{expect:G,within:K,userEvent:q}=__STORYBOOK_MODULE_TEST__,J={title:`Ui/FormattedNumber`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},Y={render:e=>({components:{D1FormattedNumber:F},setup:()=>({args:e}),template:`
      <D1FormattedNumber v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-formattedNumber`);await G(t).toBeInTheDocument(),await G(t?.tagName).toBe(`SPAN`)}},X={name:`Базовые`,render:()=>({components:{D1FormattedNumber:F},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1FormattedNumber :value="1234567.89" language="en-US"/>
          <D1FormattedNumber :value="1234567.89" currency="USD" language="en-US"/>
          <D1FormattedNumber :value="1234567.89" unit="kilogram" language="en-US"/>
          <D1FormattedNumber :value="1234567.89" :formatting="false"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-formattedNumber`);await G(t.length).toBe(4),await G(t[0]).toHaveTextContent(`1,234,567.89`),await G(t[1]).toHaveTextContent(`$1,234,567.89`),await G(t[2]).toHaveTextContent(`1,234,567.89 kg`),await G(t[3]).toHaveTextContent(`1234567.89`)}},Z={name:`Тест: Нулевые значения, приоритет валюты, локали, неконечные числа и реактивность`,render:()=>({components:{D1FormattedNumber:F},setup(){let e=r(0),t=r(`en-US`),n=r(!0);return{currentValue:e,currentLanguage:t,currentFormatting:n,switchLocale:()=>{t.value=`de-DE`},disableFormatting:()=>{n.value=!1}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <D1FormattedNumber :value="0" currency="USD" language="en-US" data-testid="zero-currency"/>
            <D1FormattedNumber :value="0" unit="kilogram" language="en-US" data-testid="zero-unit"/>
            <D1FormattedNumber value="0" :formatting="false" data-testid="zero-raw"/>
            <D1FormattedNumber :value="42" currency="USD" unit="kilogram" language="en-US" data-testid="currency-priority"/>
            <D1FormattedNumber :value="Number.NaN" currency="USD" language="en-US" data-testid="nan-value"/>
            <D1FormattedNumber :value="Number.POSITIVE_INFINITY" language="en-US" data-testid="infinity-value"/>
            <D1FormattedNumber :value="undefined" data-testid="undefined-value"/>
          </div>
          <div class="wiki-storybook-flex">
            <D1FormattedNumber
              :value="currentValue"
              currency="USD"
              :language="currentLanguage"
              :formatting="currentFormatting"
              data-testid="reactive-number"
            />
            <button class="wiki-storybook-button" type="button" @click="switchLocale">Switch de-DE</button>
            <button class="wiki-storybook-button" type="button" @click="disableFormatting">Raw Mode</button>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=K(e);await G(n.getByTestId(`zero-currency`)).toHaveTextContent(`$0.00`),await G(n.getByTestId(`zero-unit`)).toHaveTextContent(`0 kg`),await G(n.getByTestId(`zero-raw`)).toHaveTextContent(`0`),await G(n.getByTestId(`currency-priority`)).toHaveTextContent(`$42.00`),await G(n.getByTestId(`nan-value`)).toHaveTextContent(`NaN`),await G(n.getByTestId(`infinity-value`)).toHaveTextContent(`Infinity`),await G(n.getByTestId(`undefined-value`)).toHaveTextContent(``),await t(`Switch locale and toggle formatting off`,async()=>{await G(n.getByTestId(`reactive-number`)).toHaveTextContent(`$0.00`),await q.click(n.getByRole(`button`,{name:`Switch de-DE`})),await G(n.getByTestId(`reactive-number`)).toHaveTextContent(`0,00`),await q.click(n.getByRole(`button`,{name:`Raw Mode`})),await G(n.getByTestId(`reactive-number`)).toHaveTextContent(`0`)})}},Q=[`FormattedNumber`,`FormattedNumberBasic`,`FormattedNumberTestBoundariesAndLocales`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedNumber },
    setup: () => ({ args }),
    template: \`
      <D1FormattedNumber v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedNumber')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Базовые',
  render: () => ({
    components: { D1FormattedNumber },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1FormattedNumber :value="1234567.89" language="en-US"/>
          <D1FormattedNumber :value="1234567.89" currency="USD" language="en-US"/>
          <D1FormattedNumber :value="1234567.89" unit="kilogram" language="en-US"/>
          <D1FormattedNumber :value="1234567.89" :formatting="false"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-formattedNumber')
    await expect(items.length).toBe(4)
    await expect(items[0]).toHaveTextContent('1,234,567.89')
    await expect(items[1]).toHaveTextContent('$1,234,567.89')
    await expect(items[2]).toHaveTextContent('1,234,567.89 kg')
    await expect(items[3]).toHaveTextContent('1234567.89')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Нулевые значения, приоритет валюты, локали, неконечные числа и реактивность',
  render: () => ({
    components: { D1FormattedNumber },
    setup() {
      const currentValue = ref<number | string>(0)
      const currentLanguage = ref('en-US')
      const currentFormatting = ref(true)
      const switchLocale = () => {
        currentLanguage.value = 'de-DE'
      }
      const disableFormatting = () => {
        currentFormatting.value = false
      }
      return {
        currentValue,
        currentLanguage,
        currentFormatting,
        switchLocale,
        disableFormatting
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <D1FormattedNumber :value="0" currency="USD" language="en-US" data-testid="zero-currency"/>
            <D1FormattedNumber :value="0" unit="kilogram" language="en-US" data-testid="zero-unit"/>
            <D1FormattedNumber value="0" :formatting="false" data-testid="zero-raw"/>
            <D1FormattedNumber :value="42" currency="USD" unit="kilogram" language="en-US" data-testid="currency-priority"/>
            <D1FormattedNumber :value="Number.NaN" currency="USD" language="en-US" data-testid="nan-value"/>
            <D1FormattedNumber :value="Number.POSITIVE_INFINITY" language="en-US" data-testid="infinity-value"/>
            <D1FormattedNumber :value="undefined" data-testid="undefined-value"/>
          </div>
          <div class="wiki-storybook-flex">
            <D1FormattedNumber
              :value="currentValue"
              currency="USD"
              :language="currentLanguage"
              :formatting="currentFormatting"
              data-testid="reactive-number"
            />
            <button class="wiki-storybook-button" type="button" @click="switchLocale">Switch de-DE</button>
            <button class="wiki-storybook-button" type="button" @click="disableFormatting">Raw Mode</button>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('zero-currency')).toHaveTextContent('$0.00')
    await expect(canvas.getByTestId('zero-unit')).toHaveTextContent('0 kg')
    await expect(canvas.getByTestId('zero-raw')).toHaveTextContent('0')
    await expect(canvas.getByTestId('currency-priority')).toHaveTextContent('$42.00')
    await expect(canvas.getByTestId('nan-value')).toHaveTextContent('NaN')
    await expect(canvas.getByTestId('infinity-value')).toHaveTextContent('Infinity')
    await expect(canvas.getByTestId('undefined-value')).toHaveTextContent('')

    await step('Switch locale and toggle formatting off', async () => {
      await expect(canvas.getByTestId('reactive-number')).toHaveTextContent('$0.00')
      await userEvent.click(canvas.getByRole('button', { name: 'Switch de-DE' }))
      await expect(canvas.getByTestId('reactive-number')).toHaveTextContent('0,00')
      await userEvent.click(canvas.getByRole('button', { name: 'Raw Mode' }))
      await expect(canvas.getByTestId('reactive-number')).toHaveTextContent('0')
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{H as a,$ as i,Y as n,U as o,X as r,W as t};