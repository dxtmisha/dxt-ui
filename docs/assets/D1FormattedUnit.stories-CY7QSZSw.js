import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{En as n,Q as r,Rn as i,Rt as a,Tn as o,at as s,bn as c,ct as l,f as u,gn as d,mn as f,r as p,s as m,vn as h,vr as g,y as _,yr as v,yt as y}from"./iframe-DVSrIVEG.js";import{t as b}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as x,f as ee,n as te,o as S,s as C,t as w}from"./wiki-DjMatuzr.js";var T,E,D;function O(){return(O=e((()=>{u(),y(),f(),T=class extends _{constructorItems={};get item(){let e=this.props.value;if(s(e))return``;let t=this.props.unit;return l(e,this.props.formatting)&&a(t)?this.getUnit().format(e,t):e.toString()}getUnit(){return r.getInstance(a(this.props.language)?this.props.language:p.getLocation().value)}},E=class extends m{item;constructor(e,t,n,r=T){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{}}initClasses(){return{main:{}}}initStyles(){return{}}initRender(){return c(`span`,n(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),this.item.item)}},D={formatting:!0}})))()}var k;function A(){return(A=e((()=>{O(),k={...D}})))()}var j;function M(){return(M=e((()=>{f(),O(),A(),j=h({name:`D1FormattedUnit`,inheritAttrs:!1,__name:`D1FormattedUnit`,props:o({value:{},unit:{},formatting:{type:Boolean},language:{}},k),setup(e,{expose:t,emit:n}){let r=n,i=e,a=d(()=>({main:{"d1-formattedUnit":!0}})),o=d(()=>({})),s=new E(`d1.formattedUnit`,i,{emits:r,classes:a,styles:o}),c=s.render();return t(s.expose()),c}})})))()}var N;function P(){return(P=e((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=e((()=>{w(),A(),F=[{name:`formatting`,type:`boolean`},{name:`language`,type:`string`},{name:`unit`,type:`string`},{name:`value`,type:`NumberOrString`}],I=[],L=[],R={component:`FormattedUnit`,props:F,slots:I,events:L,defaults:k,wikiDesign:te}})))()}var B;function V(){return(V=e((()=>{ee(),S(),z(),B=new x(R.component,R.props,R.defaults,R.wikiDesign,C,b)})))()}var H=t({FormattedUnit:()=>J,FormattedUnitBasic:()=>Y,FormattedUnitTestBoundariesAndReactive:()=>Z,FormattedUnitTestUnitsAndLocales:()=>X,__namedExportsOrder:()=>Q,default:()=>q}),U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{g(),P(),V(),f(),v(),{expect:U,within:W,userEvent:G,waitFor:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/FormattedUnit`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},J={render:e=>({components:{D1FormattedUnit:N},setup:()=>({args:e}),template:`
      <D1FormattedUnit v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-formattedUnit`);await U(t).toBeInTheDocument(),await U(t?.tagName).toBe(`SPAN`)}},Y={name:`Базовые`,render:()=>({components:{D1FormattedUnit:N},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-row-gap">
            <D1FormattedUnit :value="100" unit="celsius" language="ru-RU"/> →
            <D1FormattedUnit :value="100" unit="celsius" language="en-US"/>
          </div>
          <div class="wiki-storybook-row-gap">
            <D1FormattedUnit :value="1000" unit="gram" language="ru-RU"/> →
            <D1FormattedUnit :value="1000" unit="gram" language="en-US"/>
          </div>
          <div class="wiki-storybook-row-gap">
            <D1FormattedUnit :value="100" unit="kilometer-per-hour" language="en-US"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-formattedUnit`);await U(t.length).toBe(5),await U(t[0]).toHaveTextContent(`100 °C`),await U(t[1]).toHaveTextContent(`212°F`),await U(t[2]).toHaveTextContent(`1 000 г`),await U(t[3]).toHaveTextContent(`35.274 oz`),await U(t[4]).toHaveTextContent(`62.137 mph`)}},X={name:`Тест: Поддерживаемые единицы, локали, числовые форматы и сырой режим`,render:()=>({components:{D1FormattedUnit:N},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=W(e);await U(t.getByTestId(`km-en`)).toHaveTextContent(`6.214 mi`),await U(t.getByTestId(`km-de`)).toHaveTextContent(`10 km`),await U(t.getByTestId(`km-ru`)).toHaveTextContent(`10 км`),await U(t.getByTestId(`gram-string-en`)).toHaveTextContent(`8.818 oz`),await U(t.getByTestId(`liter-en`)).toHaveTextContent(`1.321 gal`),await U(t.getByTestId(`liter-de`)).toHaveTextContent(`5 l`),await U(t.getByTestId(`sqm-en`)).toHaveTextContent(`107.639 sq ft`),await U(t.getByTestId(`sqm-de`)).toHaveTextContent(`10 m²`),await U(t.getByTestId(`neg-celsius-en`)).toHaveTextContent(`-40°F`),await U(t.getByTestId(`dec-celsius-ru`)).toHaveTextContent(`12,345 °C`),await U(t.getByTestId(`dec-celsius-de`)).toHaveTextContent(`12,345 °C`),await U(t.getByTestId(`raw-decimal`)).toHaveTextContent(`12.345`),await U(t.getByTestId(`raw-string`)).toHaveTextContent(`250`)}},Z={name:`Тест: Граничные значения, неизвестные единицы и реактивное переключение`,render:()=>({components:{D1FormattedUnit:N},setup(){let e=i(100),t=i(`celsius`),n=i(`en-US`),r=i(!0);return{currentValue:e,currentUnit:t,currentLanguage:n,currentFormatting:r,switchValue:()=>{e.value=`25`},switchUnit:()=>{t.value=`kilometer`},switchLocale:()=>{n.value=`ru-RU`},toggleFormatting:()=>{r.value=!r.value}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <D1FormattedUnit :value="0" unit="celsius" language="en-US" data-testid="zero-number"/>
            <D1FormattedUnit value="0" unit="celsius" language="ru-RU" data-testid="zero-string"/>
            <D1FormattedUnit :value="0" unit="gram" :formatting="false" data-testid="zero-raw"/>
            <D1FormattedUnit value="" unit="celsius" language="en-US" data-testid="empty-string"/>
            <D1FormattedUnit :value="undefined" unit="celsius" language="en-US" data-testid="undefined-value"/>
            <D1FormattedUnit :value="100" unit="unknown-unit" language="en-US" data-testid="unknown-unit"/>
            <D1FormattedUnit :value="100" language="en-US" data-testid="missing-unit"/>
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=W(e);await U(n.getByTestId(`zero-number`)).toHaveTextContent(`32°F`),await U(n.getByTestId(`zero-string`)).toHaveTextContent(`0 °C`),await U(n.getByTestId(`zero-raw`)).toHaveTextContent(`0`),await U(n.getByTestId(`empty-string`)).toHaveTextContent(``),await U(n.getByTestId(`undefined-value`)).toHaveTextContent(``),await U(n.getByTestId(`unknown-unit`)).toHaveTextContent(`100`),await U(n.getByTestId(`missing-unit`)).toHaveTextContent(`100`),await U(n.getByTestId(`reactive-unit`)).toHaveTextContent(`212°F`),await t(`Switch reactive value to string 25`,async()=>{await G.click(n.getByRole(`button`,{name:`Set 25`})),await K(async()=>{await U(n.getByTestId(`reactive-unit`)).toHaveTextContent(`77°F`)})}),await t(`Switch unit to kilometer`,async()=>{await G.click(n.getByRole(`button`,{name:`Switch Kilometer`})),await K(async()=>{await U(n.getByTestId(`reactive-unit`)).toHaveTextContent(`15.534 mi`)})}),await t(`Switch locale to ru-RU`,async()=>{await G.click(n.getByRole(`button`,{name:`Switch ru-RU`})),await K(async()=>{await U(n.getByTestId(`reactive-unit`)).toHaveTextContent(`25 км`)})}),await t(`Toggle formatting off and back on`,async()=>{await G.click(n.getByRole(`button`,{name:`Toggle Formatting`})),await K(async()=>{await U(n.getByTestId(`reactive-unit`)).toHaveTextContent(`25`)}),await G.click(n.getByRole(`button`,{name:`Toggle Formatting`})),await K(async()=>{await U(n.getByTestId(`reactive-unit`)).toHaveTextContent(`25 км`)})})}},Q=[`FormattedUnit`,`FormattedUnitBasic`,`FormattedUnitTestUnitsAndLocales`,`FormattedUnitTestBoundariesAndReactive`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Базовые',
  render: () => ({
    components: { D1FormattedUnit },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-row-gap">
            <D1FormattedUnit :value="100" unit="celsius" language="ru-RU"/> →
            <D1FormattedUnit :value="100" unit="celsius" language="en-US"/>
          </div>
          <div class="wiki-storybook-row-gap">
            <D1FormattedUnit :value="1000" unit="gram" language="ru-RU"/> →
            <D1FormattedUnit :value="1000" unit="gram" language="en-US"/>
          </div>
          <div class="wiki-storybook-row-gap">
            <D1FormattedUnit :value="100" unit="kilometer-per-hour" language="en-US"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-formattedUnit')
    await expect(items.length).toBe(5)
    await expect(items[0]).toHaveTextContent('100 °C')
    await expect(items[1]).toHaveTextContent('212°F')
    await expect(items[2]).toHaveTextContent('1 000 г')
    await expect(items[3]).toHaveTextContent('35.274 oz')
    await expect(items[4]).toHaveTextContent('62.137 mph')
  }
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
    await expect(canvas.getByTestId('empty-string')).toHaveTextContent('')
    await expect(canvas.getByTestId('undefined-value')).toHaveTextContent('')
    await expect(canvas.getByTestId('unknown-unit')).toHaveTextContent('100')
    await expect(canvas.getByTestId('missing-unit')).toHaveTextContent('100')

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
}`,...Z.parameters?.docs?.source}}}})))()}export{B as a,$ as i,J as n,V as o,Y as r,H as t};