import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{vi as e,yi as p}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as u}from"./wiki-DYkaeY2K.js";import{n as a,t as c}from"./D1Skeleton-Th4b0LdO.js";import{i,n as m,r as h,t as g}from"./D1Rating-Bcp0RFWu.js";var _,v,y,b;function x(){return(x=n((()=>{u(),i(),_=[{name:`count`,type:`NumberOrString`},{name:`iconStar`,type:`IconValue<IconProps>`},{name:`iconStarEmpty`,type:`IconValue<IconProps>`},{name:`iconStarHalf`,type:`IconValue<IconProps>`},{name:`isSkeleton`,type:`boolean`},{name:`max`,type:`number`},{name:`schema`,type:`boolean`},{name:`textRating`,type:`TextValue`},{name:`value`,type:`NumberOrString`},{name:`valueHide`,type:`boolean`}],v=[{name:`count`,description:`Replaces the number of reviews / Заменяет количество отзывов`,properties:[{name:`props`,type:`(RatingSlotData) | undefined`}]},{name:`default`,description:`Additional content at the end / Дополнительное содержимое в конце`,properties:[{name:`props`,type:`(RatingSlotData) | undefined`}]},{name:`item`,description:`Replaces one star / Заменяет одну звезду`,properties:[{name:`props`,type:`(RatingStar) | undefined`}]},{name:`prefix`,description:`Content before the stars / Содержимое перед звёздами`,properties:[{name:`props`,type:`(RatingSlotData) | undefined`}]},{name:`value`,description:`Replaces the numeric value / Заменяет числовое значение`,properties:[{name:`props`,type:`(RatingSlotData) | undefined`}]}],y=[],b={component:`Rating`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,t)})))()}var w=r({Rating:()=>O,RatingSlots:()=>k,RatingTestCases:()=>A,RatingTestSkeleton:()=>j,__namedExportsOrder:()=>M,default:()=>D}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{e(),m(),C(),a(),p(),{expect:T,within:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/Rating`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:n=>({components:{D1Rating:g},setup:()=>({args:n}),template:`
      <D1Rating v-bind="args" :value="4.3" :count="128"/>
    `}),play:async({canvasElement:n})=>{await T(n.querySelectorAll(`.d1-rating__item`)).toHaveLength(5),await T(n.querySelector(`.d1-rating__list`)).toHaveAttribute(`aria-label`,`Rating 4.3 out of 5`)}},k={name:`Слоты`,render:()=>({components:{D1Rating:g},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1Rating :value="3" :count="12">
    <template #item="{ state }">{{ state === 'full' ? '●' : '○' }}</template>
    <template #count="{ count }">({{ count }} reviews)</template>
  </D1Rating>
        </div>
      
    `}),play:async({canvasElement:n})=>{await T(n.querySelector(`.d1-rating__count`)).toHaveTextContent(`(12 reviews)`),await T(n.querySelector(`.d1-rating__list`)).toHaveTextContent(`●●●○○`)}},A={name:`Тест: граничных значений`,render:()=>({components:{D1Rating:g},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1Rating :value="9" data-testid="over"/>
  <D1Rating :value="-1" data-testid="under"/>
  <D1Rating data-testid="empty"/>
  <D1Rating :value="7" :max="10" data-testid="ten"/>
  <D1Rating :value="4" value-hide data-testid="hidden"/>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n),e=(n,e)=>r.getByTestId(n).querySelector(`.d1-rating__`+e);await T(e(`over`,`value`)).toHaveTextContent(`5`),await T(e(`under`,`value`)).toHaveTextContent(`0`),await T(e(`empty`,`value`)).toHaveTextContent(`0`),await T(r.getByTestId(`ten`).querySelectorAll(`.d1-rating__item`)).toHaveLength(10),await T(e(`hidden`,`value`)).toBeNull()}},j={name:`Тест: состояние скелетона`,render:()=>({components:{D1Rating:g,D1Skeleton:c},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1Rating :value="4.5" :count="10" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1Rating :value="4.5" :count="10"/></div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n);await T(r.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await T(r.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},M=[`Rating`,`RatingSlots`,`RatingTestCases`,`RatingTestSkeleton`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Rating },
    setup: () => ({ args }),
    template: \`
      <D1Rating v-bind="args" :value="4.3" :count="128"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.d1-rating__item')).toHaveLength(5)
    await expect(canvasElement.querySelector('.d1-rating__list')).toHaveAttribute('aria-label', 'Rating 4.3 out of 5')
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1Rating },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1Rating :value="3" :count="12">
    <template #item="{ state }">{{ state === 'full' ? '●' : '○' }}</template>
    <template #count="{ count }">({{ count }} reviews)</template>
  </D1Rating>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-rating__count')).toHaveTextContent('(12 reviews)')
    await expect(canvasElement.querySelector('.d1-rating__list')).toHaveTextContent('●●●○○')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Тест: граничных значений',
  render: () => ({
    components: { D1Rating },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1Rating :value="9" data-testid="over"/>
  <D1Rating :value="-1" data-testid="under"/>
  <D1Rating data-testid="empty"/>
  <D1Rating :value="7" :max="10" data-testid="ten"/>
  <D1Rating :value="4" value-hide data-testid="hidden"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const part = (id: string, name: string) => canvas.getByTestId(id).querySelector('.d1-rating__' + name)
    await expect(part('over', 'value')).toHaveTextContent('5')
    await expect(part('under', 'value')).toHaveTextContent('0')
    await expect(part('empty', 'value')).toHaveTextContent('0')
    await expect(canvas.getByTestId('ten').querySelectorAll('.d1-rating__item')).toHaveLength(10)
    await expect(part('hidden', 'value')).toBeNull()
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Rating, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1Rating :value="4.5" :count="10" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1Rating :value="4.5" :count="10"/></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...j.parameters?.docs?.source}}}})))()}export{S as a,N as i,O as n,C as o,k as r,w as t};