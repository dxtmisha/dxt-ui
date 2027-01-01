import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as r,Yn as i,dr as a,rr as p,vi as m,yi as c}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as u,o,s,t as h}from"./wiki-B-HQl-Q9.js";import{n as g,t as _}from"./FormattedDesignAbstract-B9TdKrxc-DYxf4Big.js";import{n as v,t as y}from"./FormattedIntlAbstract-CbGUayII-CJVSFzx5.js";var b,x,S,C,w,T;function E(){return(E=e((()=>{v(),_(),b=/^(?:[a-z]{2,3}(?:[-_][a-z]{4})?[-_])?([a-z]{2}|\d{3})$/i,x=/^([a-z]{2,3})(?:[-_]([a-z]{4}))?(?:[-_](?:[a-z]{2}|\d{3}))?$/i,S=/^[a-z]{3}$/i,C=class extends y{constructorItems={};get item(){let e=this.props.value;if(this.props.formatting===!1)return e??``;let t=this.getCode();if(t){if(!this.isMounted.value)return e??``;let l=this.getDisplayType(),r=this.getIntl().display(t,{type:l,fallback:`none`});if(r!==t)return r}return this.props.valueInvalid??``}getDisplayType(){switch(this.props.type){case`currency`:return`currency`;case`language`:return`language`;default:return`region`}}getCode(){let e=this.props.value?.trim();if(e){if(this.props.type===`language`){let[,t,l]=x.exec(e)??[];return l?`${t}-${l}`:t}return this.props.type===`currency`?S.exec(e)?.[0].toUpperCase():b.exec(e)?.[1]?.toUpperCase()}}},w=class extends g{constructor(e,t,l,r=C){super(e,t,l,r)}initClasses(){return{main:{}}}},T={type:`country`,formatting:!0,valueInvalid:`--`}})))()}var D;function O(){return(O=e((()=>{E(),D={...T}})))()}var k;function A(){return(A=e((()=>{r(),E(),O(),k=p({name:`D1FormattedGeo`,inheritAttrs:!1,__name:`D1FormattedGeo`,props:a({value:{},type:{},formatting:{type:Boolean},valueInvalid:{},language:{}},D),setup(e,{expose:t,emit:l}){let r=i(()=>({main:{"d1-formattedGeo":!0}})),a=i(()=>({})),p=new w(`d1.formattedGeo`,e,{emits:l,classes:r,styles:a}),m=p.render();return t(p.expose()),m}})})))()}var j;function M(){return(M=e((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=e((()=>{h(),O(),N=[{name:`formatting`,type:`boolean`},{name:`language`,type:`string`},{name:`type`,type:`string`,option:[`country`,`language`,`currency`]},{name:`value`,type:`string`},{name:`valueInvalid`,type:`string`}],P=[],F=[],I={component:`FormattedGeo`,props:N,slots:P,events:F,defaults:D,wikiDesign:u}})))()}var R;function z(){return(z=e((()=>{f(),o(),L(),R=new d(I.component,I.props,I.defaults,I.wikiDesign,s,n)})))()}var B=t({FormattedGeo:()=>K,FormattedGeoTestCodes:()=>J,FormattedGeoTestReactive:()=>Y,FormattedGeoType:()=>q,__namedExportsOrder:()=>X,default:()=>G}),V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{m(),M(),z(),r(),c(),{expect:V,within:H,userEvent:U,waitFor:W}=__STORYBOOK_MODULE_TEST__,G={title:`Ui/FormattedGeo`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},K={render:e=>({components:{D1FormattedGeo:j},setup:()=>({args:e}),template:`
      <D1FormattedGeo v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-formattedGeo`);await V(t).toBeInTheDocument(),await V(t?.tagName).toBe(`SPAN`)}},q={name:`Страна или язык`,render:()=>({components:{D1FormattedGeo:j},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">country</div>
            <D1FormattedGeo value="vi-VN" language="en-US" data-testid="type-country"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">language</div>
            <D1FormattedGeo value="vi-VN" type="language" language="en-US" data-testid="type-language"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e);await V(t.getByTestId(`type-country`)).toHaveTextContent(`Vietnam`),await V(t.getByTestId(`type-language`)).toHaveTextContent(`Vietnamese`)}},J={name:`Тест: Форматы кодов, локали, неверные значения и сырой режим`,render:()=>({components:{D1FormattedGeo:j},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">country</div>
            <D1FormattedGeo value="vn" language="ru-RU" data-testid="lower-case"/>
            <D1FormattedGeo value="zh-Hant-TW" language="en-US" data-testid="script-locale"/>
            <D1FormattedGeo value="DE" language="vi-VN" data-testid="name-vi"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">language</div>
            <D1FormattedGeo value="ca" type="language" language="en-US" data-testid="catalan"/>
            <D1FormattedGeo value="zh-Hant" type="language" language="en-US" data-testid="traditional"/>
            <D1FormattedGeo value="usd" type="currency" language="en-US" data-testid="currency"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">invalid &amp; formatting=false</div>
            <D1FormattedGeo value="" language="en-US" data-testid="empty"/>
            <D1FormattedGeo value="QQ" language="en-US" data-testid="unknown"/>
            <D1FormattedGeo value="qq" type="language" value-invalid="no data" data-testid="custom-invalid"/>
            <D1FormattedGeo value="vi-VN" :formatting="false" data-testid="raw"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e);await V(t.getByTestId(`lower-case`)).toHaveTextContent(`Вьетнам`),await V(t.getByTestId(`script-locale`)).toHaveTextContent(`Taiwan`),await V(t.getByTestId(`name-vi`)).toHaveTextContent(`Đức`),await V(t.getByTestId(`catalan`)).toHaveTextContent(`Catalan`),await V(t.getByTestId(`traditional`)).toHaveTextContent(`Traditional Chinese`),await V(t.getByTestId(`currency`)).toHaveTextContent(`US Dollar`),await V(t.getByTestId(`empty`)).toHaveTextContent(`--`),await V(t.getByTestId(`unknown`)).toHaveTextContent(`--`),await V(t.getByTestId(`custom-invalid`)).toHaveTextContent(`no data`),await V(t.getByTestId(`raw`)).toHaveTextContent(`vi-VN`)}},Y={name:`Тест: Реактивное переключение`,render:()=>({components:{D1FormattedGeo:j},setup(){let e=l(`DE`),t=l(`country`),r=l(`en-US`);return{currentValue:e,currentType:t,currentLanguage:r,switchValue:()=>{e.value=`fr-FR`},switchType:()=>{t.value=`language`},switchLocale:()=>{r.value=`ru-RU`}}},template:`
        
        <div class="wiki-storybook-flex">
          <D1FormattedGeo
            :value="currentValue"
            :type="currentType"
            :language="currentLanguage"
            data-testid="reactive-geo"
          />
          <button class="wiki-storybook-button" type="button" @click="switchValue">Set fr-FR</button>
          <button class="wiki-storybook-button" type="button" @click="switchType">Switch language</button>
          <button class="wiki-storybook-button" type="button" @click="switchLocale">Switch ru-RU</button>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let l=H(e);await V(l.getByTestId(`reactive-geo`)).toHaveTextContent(`Germany`),await t(`Switch value`,async()=>{await U.click(l.getByRole(`button`,{name:`Set fr-FR`})),await W(async()=>{await V(l.getByTestId(`reactive-geo`)).toHaveTextContent(`France`)})}),await t(`Switch type to language`,async()=>{await U.click(l.getByRole(`button`,{name:`Switch language`})),await W(async()=>{await V(l.getByTestId(`reactive-geo`)).toHaveTextContent(`French`)})}),await t(`Switch locale to ru-RU`,async()=>{await U.click(l.getByRole(`button`,{name:`Switch ru-RU`})),await W(async()=>{await V(l.getByTestId(`reactive-geo`)).toHaveTextContent(`французский`)})})}},X=[`FormattedGeo`,`FormattedGeoType`,`FormattedGeoTestCodes`,`FormattedGeoTestReactive`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedGeo },
    setup: () => ({ args }),
    template: \`
      <D1FormattedGeo v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const formatted = canvasElement.querySelector('.d1-formattedGeo')
    await expect(formatted).toBeInTheDocument()
    await expect(formatted?.tagName).toBe('SPAN')
  }
  // :story-main [!] System label / Системная метка
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Страна или язык',
  render: () => ({
    components: { D1FormattedGeo },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">country</div>
            <D1FormattedGeo value="vi-VN" language="en-US" data-testid="type-country"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">language</div>
            <D1FormattedGeo value="vi-VN" type="language" language="en-US" data-testid="type-language"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('type-country')).toHaveTextContent('Vietnam')
    await expect(canvas.getByTestId('type-language')).toHaveTextContent('Vietnamese')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Форматы кодов, локали, неверные значения и сырой режим',
  render: () => ({
    components: { D1FormattedGeo },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">country</div>
            <D1FormattedGeo value="vn" language="ru-RU" data-testid="lower-case"/>
            <D1FormattedGeo value="zh-Hant-TW" language="en-US" data-testid="script-locale"/>
            <D1FormattedGeo value="DE" language="vi-VN" data-testid="name-vi"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">language</div>
            <D1FormattedGeo value="ca" type="language" language="en-US" data-testid="catalan"/>
            <D1FormattedGeo value="zh-Hant" type="language" language="en-US" data-testid="traditional"/>
            <D1FormattedGeo value="usd" type="currency" language="en-US" data-testid="currency"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">invalid &amp; formatting=false</div>
            <D1FormattedGeo value="" language="en-US" data-testid="empty"/>
            <D1FormattedGeo value="QQ" language="en-US" data-testid="unknown"/>
            <D1FormattedGeo value="qq" type="language" value-invalid="no data" data-testid="custom-invalid"/>
            <D1FormattedGeo value="vi-VN" :formatting="false" data-testid="raw"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('lower-case')).toHaveTextContent('Вьетнам')
    await expect(canvas.getByTestId('script-locale')).toHaveTextContent('Taiwan')
    await expect(canvas.getByTestId('name-vi')).toHaveTextContent('Đức')
    await expect(canvas.getByTestId('catalan')).toHaveTextContent('Catalan')
    await expect(canvas.getByTestId('traditional')).toHaveTextContent('Traditional Chinese')
    await expect(canvas.getByTestId('currency')).toHaveTextContent('US Dollar')
    await expect(canvas.getByTestId('empty')).toHaveTextContent('--')
    await expect(canvas.getByTestId('unknown')).toHaveTextContent('--')
    await expect(canvas.getByTestId('custom-invalid')).toHaveTextContent('no data')
    await expect(canvas.getByTestId('raw')).toHaveTextContent('vi-VN')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Реактивное переключение',
  render: () => ({
    components: { D1FormattedGeo },
    setup() {
      const currentValue = ref('DE')
      const currentType = ref<'country' | 'language' | 'currency'>('country')
      const currentLanguage = ref('en-US')

      const switchValue = () => {
        currentValue.value = 'fr-FR'
      }
      const switchType = () => {
        currentType.value = 'language'
      }
      const switchLocale = () => {
        currentLanguage.value = 'ru-RU'
      }

      return { currentValue, currentType, currentLanguage, switchValue, switchType, switchLocale }
    },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1FormattedGeo
            :value="currentValue"
            :type="currentType"
            :language="currentLanguage"
            data-testid="reactive-geo"
          />
          <button class="wiki-storybook-button" type="button" @click="switchValue">Set fr-FR</button>
          <button class="wiki-storybook-button" type="button" @click="switchType">Switch language</button>
          <button class="wiki-storybook-button" type="button" @click="switchLocale">Switch ru-RU</button>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('reactive-geo')).toHaveTextContent('Germany')

    await step('Switch value', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set fr-FR' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('reactive-geo')).toHaveTextContent('France')
      })
    })

    await step('Switch type to language', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Switch language' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('reactive-geo')).toHaveTextContent('French')
      })
    })

    await step('Switch locale to ru-RU', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Switch ru-RU' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('reactive-geo')).toHaveTextContent('французский')
      })
    })
  }
}`,...Y.parameters?.docs?.source}}}})))()}export{R as a,Z as i,K as n,z as o,q as r,B as t};