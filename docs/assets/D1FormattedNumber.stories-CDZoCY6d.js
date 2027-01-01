import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,vi as p,yi as a}from"./iframe-BzIxgMt0.js";import{n as u}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{i,n as m,r as h,t as g}from"./D1FormattedNumber-Cn6mX1kj.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`currency`,type:`string`},{name:`formatting`,type:`boolean`},{name:`language`,type:`string`},{name:`unit`,type:`string`},{name:`value`,type:`NumberOrString`},{name:`valueInvalid`,type:`string`}],v=[],y=[],b={component:`FormattedNumber`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=r({FormattedNumber:()=>k,FormattedNumberTestBoundariesAndLocales:()=>A,__namedExportsOrder:()=>j,default:()=>O}),T,E,D,O,k,A,j;function M(){return(M=n((()=>{p(),m(),C(),c(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/FormattedNumber`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:n=>({components:{D1FormattedNumber:g},setup:()=>({args:n}),template:`
      <D1FormattedNumber v-bind="args"/>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-formattedNumber`);await T(r).toBeInTheDocument(),await T(r?.tagName).toBe(`SPAN`)}},A={name:`Тест: Нулевые значения, приоритет валюты, локали, неконечные числа и реактивность`,render:()=>({components:{D1FormattedNumber:g},setup(){let n=e(0),r=e(`en-US`),c=e(!0);return{currentValue:n,currentLanguage:r,currentFormatting:c,switchLocale:()=>{r.value=`de-DE`},disableFormatting:()=>{c.value=!1}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <D1FormattedNumber :value="0" currency="USD" language="en-US" data-testid="zero-currency"/>
            <D1FormattedNumber :value="0" unit="kilogram" language="en-US" data-testid="zero-unit"/>
            <D1FormattedNumber value="0" :formatting="false" data-testid="zero-raw"/>
            <D1FormattedNumber :value="42" currency="USD" unit="kilogram" language="en-US" data-testid="currency-priority"/>
            <D1FormattedNumber :value="Number.NaN" currency="USD" language="en-US" data-testid="nan-value"/>
            <D1FormattedNumber :value="Number.POSITIVE_INFINITY" language="en-US" data-testid="infinity-value"/>
            <D1FormattedNumber :value="undefined" data-testid="undefined-value"/>
            <D1FormattedNumber value="N/A" value-invalid="no data" data-testid="custom-invalid"/>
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
      
    `}),play:async({canvasElement:n,step:r})=>{let e=E(n);await T(e.getByTestId(`zero-currency`)).toHaveTextContent(`$0.00`),await T(e.getByTestId(`zero-unit`)).toHaveTextContent(`0 kg`),await T(e.getByTestId(`zero-raw`)).toHaveTextContent(`0`),await T(e.getByTestId(`currency-priority`)).toHaveTextContent(`$42.00`),await T(e.getByTestId(`nan-value`)).toHaveTextContent(`--`),await T(e.getByTestId(`infinity-value`)).toHaveTextContent(`--`),await T(e.getByTestId(`undefined-value`)).toHaveTextContent(`--`),await T(e.getByTestId(`custom-invalid`)).toHaveTextContent(`no data`),await r(`Switch locale and toggle formatting off`,async()=>{await T(e.getByTestId(`reactive-number`)).toHaveTextContent(`$0.00`),await D.click(e.getByRole(`button`,{name:`Switch de-DE`})),await T(e.getByTestId(`reactive-number`)).toHaveTextContent(`0,00`),await D.click(e.getByRole(`button`,{name:`Raw Mode`})),await T(e.getByTestId(`reactive-number`)).toHaveTextContent(`0`)})}},j=[`FormattedNumber`,`FormattedNumberTestBoundariesAndLocales`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
            <D1FormattedNumber value="N/A" value-invalid="no data" data-testid="custom-invalid"/>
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
    await expect(canvas.getByTestId('nan-value')).toHaveTextContent('--')
    await expect(canvas.getByTestId('infinity-value')).toHaveTextContent('--')
    await expect(canvas.getByTestId('undefined-value')).toHaveTextContent('--')
    await expect(canvas.getByTestId('custom-invalid')).toHaveTextContent('no data')

    await step('Switch locale and toggle formatting off', async () => {
      await expect(canvas.getByTestId('reactive-number')).toHaveTextContent('$0.00')
      await userEvent.click(canvas.getByRole('button', { name: 'Switch de-DE' }))
      await expect(canvas.getByTestId('reactive-number')).toHaveTextContent('0,00')
      await userEvent.click(canvas.getByRole('button', { name: 'Raw Mode' }))
      await expect(canvas.getByTestId('reactive-number')).toHaveTextContent('0')
    })
  }
}`,...A.parameters?.docs?.source}}}})))()}export{C as a,S as i,k as n,M as r,w as t};