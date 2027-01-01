import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{vi as e,yi as p}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as u}from"./wiki-DYkaeY2K.js";import{n as a,t as c}from"./D1Skeleton-Th4b0LdO.js";import{i,n as m,r as h,t as g}from"./D1Price-LNse8_p4.js";var _,v,y,b;function x(){return(x=n((()=>{u(),i(),_=[{name:`adaptive`,type:`string`,option:[`full`,`oldBelowAlways`,`oldBelowSm`,`oldBelowMd`,`oldBelowLg`,`oldBelowXl`,`oldBelow2xl`]},{name:`container`,type:`string`,option:[`oldBelowSm`,`oldBelowMd`,`oldBelowLg`,`oldBelowXl`,`oldBelow2xl`]},{name:`currency`,type:`string`},{name:`discountHide`,type:`boolean`},{name:`formattedNumberAttrs`,type:`ConstrBind<FormattedNumberPropsBasic>`},{name:`isSkeleton`,type:`boolean`},{name:`language`,type:`string`},{name:`prefix`,type:`string`},{name:`schema`,type:`boolean`},{name:`suffix`,type:`string`},{name:`textPriceOld`,type:`TextValue`},{name:`value`,type:`NumberOrString`},{name:`valueOld`,type:`NumberOrString`},{name:`valueOldAttrs`,type:`ConstrBind<FormattedNumberPropsBasic>`},{name:`vertical`,type:`boolean`}],v=[{name:`default`,description:`Additional content at the end / Дополнительное содержимое в конце`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]},{name:`discount`,description:`Replaces the discount / Заменяет скидку`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]},{name:`old`,description:`Replaces the old price / Заменяет старую цену`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]},{name:`prefix`,description:`Content before the price / Содержимое перед ценой`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]},{name:`suffix`,description:`Content after the price / Содержимое после цены`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]},{name:`value`,description:`Replaces the current price / Заменяет текущую цену`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]}],y=[],b={component:`Price`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,t)})))()}var w=r({Price:()=>O,PriceSlots:()=>k,PriceTestCases:()=>A,PriceTestSkeleton:()=>j,__namedExportsOrder:()=>M,default:()=>D}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{e(),m(),C(),a(),p(),{expect:T,within:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/Price`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:n=>({components:{D1Price:g},setup:()=>({args:n}),template:`
      <D1Price v-bind="args" :value="750" :value-old="1000" currency="USD" language="en-US"/>
    `}),play:async({canvasElement:n})=>{await T(n.querySelector(`.d1-price__value`)).toHaveTextContent(`$750.00`),await T(n.querySelector(`.d1-price__discount`)).toHaveTextContent(`-25%`)}},k={name:`Слоты`,render:()=>({components:{D1Price:g},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1Price :value="750" :value-old="1000" currency="USD" language="en-US">
    <template #discount="{ discount }">save {{ discount }}%</template>
  </D1Price>
        </div>
      
    `}),play:async({canvasElement:n})=>{await T(n.querySelector(`.d1-price__discount`)).toHaveTextContent(`save 25%`)}},A={name:`Тест: граничных значений цены`,render:()=>({components:{D1Price:g},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1Price :value="750" language="en-US" data-testid="plain"/>
  <D1Price :value="750" :value-old="500" language="en-US" data-testid="raised"/>
  <D1Price :value="750" :value-old="750" language="en-US" data-testid="equal"/>
  <D1Price :value="0" :value-old="100" currency="USD" language="en-US" data-testid="free"/>
  <D1Price :value="750" :value-old="1000" discount-hide language="en-US" data-testid="hidden"/>
  <D1Price :value="10" prefix="from" suffix="/ month" vertical language="en-US" data-testid="texts"/>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n),e=(n,e)=>r.getByTestId(n).querySelector(`.d1-price__`+e);await T(e(`plain`,`old`)).toBeNull(),await T(e(`raised`,`old`)).toBeNull(),await T(e(`raised`,`discount`)).toBeNull(),await T(e(`equal`,`old`)).toBeNull(),await T(e(`free`,`discount`)).toHaveTextContent(`-100%`),await T(e(`hidden`,`discount`)).toBeNull(),await T(e(`texts`,`prefix`)).toHaveTextContent(`from`),await T(e(`texts`,`suffix`)).toHaveTextContent(`/ month`)}},j={name:`Тест: состояние скелетона`,render:()=>({components:{D1Price:g,D1Skeleton:c},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1Price :value="750" :value-old="1000" currency="USD" language="en-US" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1Price :value="750" :value-old="1000" currency="USD" language="en-US"/></div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n);await T(r.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await T(r.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},M=[`Price`,`PriceSlots`,`PriceTestCases`,`PriceTestSkeleton`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Price },
    setup: () => ({ args }),
    template: \`
      <D1Price v-bind="args" :value="750" :value-old="1000" currency="USD" language="en-US"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-price__value')).toHaveTextContent('$750.00')
    await expect(canvasElement.querySelector('.d1-price__discount')).toHaveTextContent('-25%')
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1Price },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1Price :value="750" :value-old="1000" currency="USD" language="en-US">
    <template #discount="{ discount }">save {{ discount }}%</template>
  </D1Price>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-price__discount')).toHaveTextContent('save 25%')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Тест: граничных значений цены',
  render: () => ({
    components: { D1Price },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1Price :value="750" language="en-US" data-testid="plain"/>
  <D1Price :value="750" :value-old="500" language="en-US" data-testid="raised"/>
  <D1Price :value="750" :value-old="750" language="en-US" data-testid="equal"/>
  <D1Price :value="0" :value-old="100" currency="USD" language="en-US" data-testid="free"/>
  <D1Price :value="750" :value-old="1000" discount-hide language="en-US" data-testid="hidden"/>
  <D1Price :value="10" prefix="from" suffix="/ month" vertical language="en-US" data-testid="texts"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const part = (id: string, name: string) => canvas.getByTestId(id).querySelector('.d1-price__' + name)
    await expect(part('plain', 'old')).toBeNull()
    await expect(part('raised', 'old')).toBeNull()
    await expect(part('raised', 'discount')).toBeNull()
    await expect(part('equal', 'old')).toBeNull()
    await expect(part('free', 'discount')).toHaveTextContent('-100%')
    await expect(part('hidden', 'discount')).toBeNull()
    await expect(part('texts', 'prefix')).toHaveTextContent('from')
    await expect(part('texts', 'suffix')).toHaveTextContent('/ month')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Price, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1Price :value="750" :value-old="1000" currency="USD" language="en-US" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1Price :value="750" :value-old="1000" currency="USD" language="en-US"/></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...j.parameters?.docs?.source}}}})))()}export{S as a,N as i,O as n,C as o,k as r,w as t};