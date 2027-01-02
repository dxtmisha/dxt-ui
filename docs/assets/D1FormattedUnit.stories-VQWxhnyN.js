import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{An as n,Gt as r,Pr as v,Vn as a,Yn as S,b,bi as c,dr as s,hn as u,i,ln as y,n as p,rr as m,yi as h,zt as g}from"./iframe-DcaNqZNv.js";import{n as _}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as x,o,t as C}from"./wiki-_4Is9OVk.js";import{n as w,t as T}from"./FormattedDesignAbstract-B9TdKrxc-CY4Xy2jJ.js";var E,D,O;function k(){return(k=e((()=>{b(),g(),T(),E=class extends i{constructorItems={};get item(){let e=this.props.value;if(this.props.formatting===!1)return y(e)?``:e.toString();if(y(e)||n(e)===void 0)return this.props.valueInvalid??``;let t=this.props.unit;return r(t)?this.getUnit().format(e,t):e.toString()}getUnit(){return u.getInstance(r(this.props.language)?this.props.language:p.getLocation().value)}},D=class extends w{constructor(e,t,n,r=E){super(e,t,n,r)}initClasses(){return{main:{}}}},O={formatting:!0,valueInvalid:`--`}})))()}var A;function j(){return(j=e((()=>{k(),A={...O}})))()}var M;function N(){return(N=e((()=>{a(),k(),j(),M=m({name:`D1FormattedUnit`,inheritAttrs:!1,__name:`D1FormattedUnit`,props:s({value:{},unit:{},formatting:{type:Boolean},valueInvalid:{},language:{}},A),setup(e,{expose:t,emit:n}){let r=S(()=>({main:{"d1-formattedUnit":!0}})),v=S(()=>({})),a=new D(`d1.formattedUnit`,e,{emits:n,classes:r,styles:v}),b=a.render();return t(a.expose()),b}})})))()}var P;function F(){return(F=e((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=e((()=>{C(),j(),I=[{name:`formatting`,type:`boolean`},{name:`language`,type:`string`},{name:`unit`,type:`string`},{name:`value`,type:`NumberOrString`},{name:`valueInvalid`,type:`string`}],L=[],R=[],z={component:`FormattedUnit`,props:I,slots:L,events:R,defaults:A,wikiDesign:x}})))()}var V;function H(){return(H=e((()=>{f(),o(),B(),V=new d(z.component,z.props,z.defaults,z.wikiDesign,l,_)})))()}var U=t({FormattedUnit:()=>Y,FormattedUnitTestBoundariesAndReactive:()=>Z,FormattedUnitTestUnitsAndLocales:()=>X,__namedExportsOrder:()=>Q,default:()=>J}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{h(),F(),H(),a(),c(),{expect:W,within:G,userEvent:K,waitFor:q}=__STORYBOOK_MODULE_TEST__,J={title:`Ui/FormattedUnit`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},Y={render:e=>({components:{D1FormattedUnit:P},setup:()=>({args:e}),template:`
      <D1FormattedUnit v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-formattedUnit`);await W(t).toBeInTheDocument(),await W(t?.tagName).toBe(`SPAN`)}},X={name:`Тест: Поддерживаемые единицы, локали, числовые форматы и сырой режим`,render:()=>({components:{D1FormattedUnit:P},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">kilometer (en-US / de-DE / ru-RU)</div>
            <D1FormattedUnit :value="10" unit="kilometer" language="en-US" data-testid="km-en"/>
            <D1FormattedUnit :value="10" unit="kilometer" language="de-DE" data-testid="km-de"/>
            <D1FormattedUnit :value="10" unit="kilometer" language="ru-RU" data-testid="km-ru"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">gram numeric string &amp; liter &amp; square-meter</div>
            <D1FormattedUnit value="250" unit="gram" language="en-US" data-testid="gram-string-en"/>
            <D1FormattedUnit :value="5" unit="liter" language="en-US" data-testid="liter-en"/>
            <D1FormattedUnit :value="5" unit="liter" language="de-DE" data-testid="liter-de"/>
            <D1FormattedUnit :value="10" unit="square-meter" language="en-US" data-testid="sqm-en"/>
            <D1FormattedUnit :value="10" unit="square-meter" language="de-DE" data-testid="sqm-de"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">negative, decimal &amp; formatting=false</div>
            <D1FormattedUnit :value="-40" unit="celsius" language="en-US" data-testid="neg-celsius-en"/>
            <D1FormattedUnit :value="12.345" unit="celsius" language="ru-RU" data-testid="dec-celsius-ru"/>
            <D1FormattedUnit :value="12.345" unit="celsius" language="de-DE" data-testid="dec-celsius-de"/>
            <D1FormattedUnit :value="12.345" unit="celsius" language="en-US" :formatting="false" data-testid="raw-decimal"/>
            <D1FormattedUnit value="250" unit="gram" language="en-US" :formatting="false" data-testid="raw-string"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=G(e);await W(t.getByTestId(`km-en`)).toHaveTextContent(`6.214 mi`),await W(t.getByTestId(`km-de`)).toHaveTextContent(`10 km`),await W(t.getByTestId(`km-ru`)).toHaveTextContent(`10 км`),await W(t.getByTestId(`gram-string-en`)).toHaveTextContent(`8.818 oz`),await W(t.getByTestId(`liter-en`)).toHaveTextContent(`1.321 gal`),await W(t.getByTestId(`liter-de`)).toHaveTextContent(`5 l`),await W(t.getByTestId(`sqm-en`)).toHaveTextContent(`107.639 sq ft`),await W(t.getByTestId(`sqm-de`)).toHaveTextContent(`10 m²`),await W(t.getByTestId(`neg-celsius-en`)).toHaveTextContent(`-40°F`),await W(t.getByTestId(`dec-celsius-ru`)).toHaveTextContent(`12,345 °C`),await W(t.getByTestId(`dec-celsius-de`)).toHaveTextContent(`12,345 °C`),await W(t.getByTestId(`raw-decimal`)).toHaveTextContent(`12.345`),await W(t.getByTestId(`raw-string`)).toHaveTextContent(`250`)}},Z={name:`Тест: Граничные значения, неизвестные единицы и реактивное переключение`,render:()=>({components:{D1FormattedUnit:P},setup(){let e=v(100),t=v(`celsius`),n=v(`en-US`),r=v(!0);return{currentValue:e,currentUnit:t,currentLanguage:n,currentFormatting:r,switchValue:()=>{e.value=`25`},switchUnit:()=>{t.value=`kilometer`},switchLocale:()=>{n.value=`ru-RU`},toggleFormatting:()=>{r.value=!r.value}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <D1FormattedUnit :value="0" unit="celsius" language="en-US" data-testid="zero-number"/>
            <D1FormattedUnit value="0" unit="celsius" language="ru-RU" data-testid="zero-string"/>
            <D1FormattedUnit :value="0" unit="gram" :formatting="false" data-testid="zero-raw"/>
            <D1FormattedUnit value="" unit="celsius" language="en-US" data-testid="empty-string"/>
            <D1FormattedUnit :value="undefined" unit="celsius" language="en-US" data-testid="undefined-value"/>
            <D1FormattedUnit :value="100" unit="unknown-unit" language="en-US" data-testid="unknown-unit"/>
            <D1FormattedUnit :value="100" language="en-US" data-testid="missing-unit"/>
            <D1FormattedUnit :value="Number.NaN" unit="meter" data-testid="nan-value"/>
            <D1FormattedUnit value="N/A" value-invalid="no data" unit="meter" data-testid="custom-invalid"/>
          </div>
          <div class="wiki-storybook-flex">
            <D1FormattedUnit
              :value="currentValue"
              :unit="currentUnit"
              :language="currentLanguage"
              :formatting="currentFormatting"
              data-testid="reactive-unit"
            />
            <button class="wiki-storybook-button" type="button" @click="switchValue">Set 25</button>
            <button class="wiki-storybook-button" type="button" @click="switchUnit">Switch Kilometer</button>
            <button class="wiki-storybook-button" type="button" @click="switchLocale">Switch ru-RU</button>
            <button class="wiki-storybook-button" type="button" @click="toggleFormatting">Toggle Formatting</button>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=G(e);await W(n.getByTestId(`zero-number`)).toHaveTextContent(`32°F`),await W(n.getByTestId(`zero-string`)).toHaveTextContent(`0 °C`),await W(n.getByTestId(`zero-raw`)).toHaveTextContent(`0`),await W(n.getByTestId(`empty-string`)).toHaveTextContent(`--`),await W(n.getByTestId(`undefined-value`)).toHaveTextContent(`--`),await W(n.getByTestId(`unknown-unit`)).toHaveTextContent(`100`),await W(n.getByTestId(`missing-unit`)).toHaveTextContent(`100`),await W(n.getByTestId(`nan-value`)).toHaveTextContent(`--`),await W(n.getByTestId(`custom-invalid`)).toHaveTextContent(`no data`),await W(n.getByTestId(`reactive-unit`)).toHaveTextContent(`212°F`),await t(`Switch reactive value to string 25`,async()=>{await K.click(n.getByRole(`button`,{name:`Set 25`})),await q(async()=>{await W(n.getByTestId(`reactive-unit`)).toHaveTextContent(`77°F`)})}),await t(`Switch unit to kilometer`,async()=>{await K.click(n.getByRole(`button`,{name:`Switch Kilometer`})),await q(async()=>{await W(n.getByTestId(`reactive-unit`)).toHaveTextContent(`15.534 mi`)})}),await t(`Switch locale to ru-RU`,async()=>{await K.click(n.getByRole(`button`,{name:`Switch ru-RU`})),await q(async()=>{await W(n.getByTestId(`reactive-unit`)).toHaveTextContent(`25 км`)})}),await t(`Toggle formatting off and back on`,async()=>{await K.click(n.getByRole(`button`,{name:`Toggle Formatting`})),await q(async()=>{await W(n.getByTestId(`reactive-unit`)).toHaveTextContent(`25`)}),await K.click(n.getByRole(`button`,{name:`Toggle Formatting`})),await q(async()=>{await W(n.getByTestId(`reactive-unit`)).toHaveTextContent(`25 км`)})})}},Q=[`FormattedUnit`,`FormattedUnitTestUnitsAndLocales`,`FormattedUnitTestBoundariesAndReactive`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedUnit },
    setup: () => ({ args }),
    template: \`
      <D1FormattedUnit v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedUnit')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Поддерживаемые единицы, локали, числовые форматы и сырой режим',
  render: () => ({
    components: { D1FormattedUnit },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">kilometer (en-US / de-DE / ru-RU)</div>
            <D1FormattedUnit :value="10" unit="kilometer" language="en-US" data-testid="km-en"/>
            <D1FormattedUnit :value="10" unit="kilometer" language="de-DE" data-testid="km-de"/>
            <D1FormattedUnit :value="10" unit="kilometer" language="ru-RU" data-testid="km-ru"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">gram numeric string &amp; liter &amp; square-meter</div>
            <D1FormattedUnit value="250" unit="gram" language="en-US" data-testid="gram-string-en"/>
            <D1FormattedUnit :value="5" unit="liter" language="en-US" data-testid="liter-en"/>
            <D1FormattedUnit :value="5" unit="liter" language="de-DE" data-testid="liter-de"/>
            <D1FormattedUnit :value="10" unit="square-meter" language="en-US" data-testid="sqm-en"/>
            <D1FormattedUnit :value="10" unit="square-meter" language="de-DE" data-testid="sqm-de"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">negative, decimal &amp; formatting=false</div>
            <D1FormattedUnit :value="-40" unit="celsius" language="en-US" data-testid="neg-celsius-en"/>
            <D1FormattedUnit :value="12.345" unit="celsius" language="ru-RU" data-testid="dec-celsius-ru"/>
            <D1FormattedUnit :value="12.345" unit="celsius" language="de-DE" data-testid="dec-celsius-de"/>
            <D1FormattedUnit :value="12.345" unit="celsius" language="en-US" :formatting="false" data-testid="raw-decimal"/>
            <D1FormattedUnit value="250" unit="gram" language="en-US" :formatting="false" data-testid="raw-string"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('km-en')).toHaveTextContent('6.214 mi')
    await expect(canvas.getByTestId('km-de')).toHaveTextContent('10 km')
    await expect(canvas.getByTestId('km-ru')).toHaveTextContent('10 км')

    await expect(canvas.getByTestId('gram-string-en')).toHaveTextContent('8.818 oz')
    await expect(canvas.getByTestId('liter-en')).toHaveTextContent('1.321 gal')
    await expect(canvas.getByTestId('liter-de')).toHaveTextContent('5 l')
    await expect(canvas.getByTestId('sqm-en')).toHaveTextContent('107.639 sq ft')
    await expect(canvas.getByTestId('sqm-de')).toHaveTextContent('10 m²')

    await expect(canvas.getByTestId('neg-celsius-en')).toHaveTextContent('-40°F')
    await expect(canvas.getByTestId('dec-celsius-ru')).toHaveTextContent('12,345 °C')
    await expect(canvas.getByTestId('dec-celsius-de')).toHaveTextContent('12,345 °C')
    await expect(canvas.getByTestId('raw-decimal')).toHaveTextContent('12.345')
    await expect(canvas.getByTestId('raw-string')).toHaveTextContent('250')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Граничные значения, неизвестные единицы и реактивное переключение',
  render: () => ({
    components: { D1FormattedUnit },
    setup() {
      const currentValue = ref<number | string>(100)
      const currentUnit = ref('celsius')
      const currentLanguage = ref('en-US')
      const currentFormatting = ref(true)

      const switchValue = () => {
        currentValue.value = '25'
      }
      const switchUnit = () => {
        currentUnit.value = 'kilometer'
      }
      const switchLocale = () => {
        currentLanguage.value = 'ru-RU'
      }
      const toggleFormatting = () => {
        currentFormatting.value = !currentFormatting.value
      }

      return {
        currentValue,
        currentUnit,
        currentLanguage,
        currentFormatting,
        switchValue,
        switchUnit,
        switchLocale,
        toggleFormatting
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <D1FormattedUnit :value="0" unit="celsius" language="en-US" data-testid="zero-number"/>
            <D1FormattedUnit value="0" unit="celsius" language="ru-RU" data-testid="zero-string"/>
            <D1FormattedUnit :value="0" unit="gram" :formatting="false" data-testid="zero-raw"/>
            <D1FormattedUnit value="" unit="celsius" language="en-US" data-testid="empty-string"/>
            <D1FormattedUnit :value="undefined" unit="celsius" language="en-US" data-testid="undefined-value"/>
            <D1FormattedUnit :value="100" unit="unknown-unit" language="en-US" data-testid="unknown-unit"/>
            <D1FormattedUnit :value="100" language="en-US" data-testid="missing-unit"/>
            <D1FormattedUnit :value="Number.NaN" unit="meter" data-testid="nan-value"/>
            <D1FormattedUnit value="N/A" value-invalid="no data" unit="meter" data-testid="custom-invalid"/>
          </div>
          <div class="wiki-storybook-flex">
            <D1FormattedUnit
              :value="currentValue"
              :unit="currentUnit"
              :language="currentLanguage"
              :formatting="currentFormatting"
              data-testid="reactive-unit"
            />
            <button class="wiki-storybook-button" type="button" @click="switchValue">Set 25</button>
            <button class="wiki-storybook-button" type="button" @click="switchUnit">Switch Kilometer</button>
            <button class="wiki-storybook-button" type="button" @click="switchLocale">Switch ru-RU</button>
            <button class="wiki-storybook-button" type="button" @click="toggleFormatting">Toggle Formatting</button>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('zero-number')).toHaveTextContent('32°F')
    await expect(canvas.getByTestId('zero-string')).toHaveTextContent('0 °C')
    await expect(canvas.getByTestId('zero-raw')).toHaveTextContent('0')
    await expect(canvas.getByTestId('empty-string')).toHaveTextContent('--')
    await expect(canvas.getByTestId('undefined-value')).toHaveTextContent('--')
    await expect(canvas.getByTestId('unknown-unit')).toHaveTextContent('100')
    await expect(canvas.getByTestId('missing-unit')).toHaveTextContent('100')
    await expect(canvas.getByTestId('nan-value')).toHaveTextContent('--')
    await expect(canvas.getByTestId('custom-invalid')).toHaveTextContent('no data')

    await expect(canvas.getByTestId('reactive-unit')).toHaveTextContent('212°F')

    await step('Switch reactive value to string 25', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set 25' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('reactive-unit')).toHaveTextContent('77°F')
      })
    })

    await step('Switch unit to kilometer', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Switch Kilometer' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('reactive-unit')).toHaveTextContent('15.534 mi')
      })
    })

    await step('Switch locale to ru-RU', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Switch ru-RU' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('reactive-unit')).toHaveTextContent('25 км')
      })
    })

    await step('Toggle formatting off and back on', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Toggle Formatting' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('reactive-unit')).toHaveTextContent('25')
      })
      await userEvent.click(canvas.getByRole('button', { name: 'Toggle Formatting' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('reactive-unit')).toHaveTextContent('25 км')
      })
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{H as a,V as i,Y as n,$ as r,U as t};