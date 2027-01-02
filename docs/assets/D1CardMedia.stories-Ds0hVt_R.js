import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{bi as e,yi as s}from"./iframe-DcaNqZNv.js";import{n as p}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{a,d,f,l,n as c,o,r as u,t}from"./wiki-_4Is9OVk.js";import{i,n as m,r as h,t as g}from"./D1CardMedia-C7f1LaQU.js";import{n as _,t as v}from"./D1Skeleton-D8JGZ40E.js";var y,b,x,S;function C(){return(C=n((()=>{t(),i(),y=[{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`actionsInert`,type:`boolean`},{name:`actionsList`,type:`ConstrBind<ButtonProps>[]`},{name:`actionsSecondary`,type:`ConstrBind<ButtonProps>[]`},{name:`autoplayOnHover`,type:`number | boolean`},{name:`badges`,type:`CardMediaBadge<BadgeProps>[]`},{name:`badgesDirection`,type:`string`,option:[`vertical`,`horizontal`]},{name:`carouselAttrs`,type:`ConstrBind<CarouselProps>`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`inheritRounded`,type:`boolean`},{name:`isSkeleton`,type:`boolean`}],b=[{name:`actions`,description:`Replaces the action buttons / Заменяет кнопки действий`,properties:[{name:`props`,type:`(CardMediaSlotData) | undefined`}]},{name:`badges`,description:`Replaces the badges / Заменяет бейджи`,properties:[{name:`props`,type:`(CardMediaSlotData) | undefined`}]},{name:`bottomActions`,description:`Buttons in the bottom corner / Кнопки в нижнем углу`,properties:[{name:`props`,type:`(CardMediaSlotData) | undefined`}]},{name:`default`,description:`Replaces the image or carousel / Заменяет изображение или карусель`,properties:[{name:`props`,type:`(CardMediaSlotData) | undefined`}]},{name:`overlay`,description:`Content over the bottom of the media / Содержимое поверх нижней части медиа`,properties:[{name:`props`,type:`(CardMediaSlotData) | undefined`}]}],x=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`actionsTo`,description:`Route navigation of an action/ Переход по маршруту из действия`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`load`,description:`Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты`,properties:[{name:`image`,type:`ImageEventData`}]}],S={component:`CardMedia`,props:y,slots:b,events:x,defaults:h,wikiDesign:c}})))()}var w;function T(){return(T=n((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,l,p)})))()}var E=r({CardMedia:()=>A,CardMediaSlots:()=>j,CardMediaTestCases:()=>M,CardMediaTestSkeleton:()=>N,__namedExportsOrder:()=>P,default:()=>k}),D,O,k,A,j,M,N,P;function F(){return(F=n((()=>{s(),m(),T(),_(),o(),e(),{expect:D,within:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/CardMedia`,component:g,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},A={render:n=>({components:{D1CardMedia:g},setup:()=>({args:n}),template:`
      <D1CardMedia v-bind="args" :image="image1" :badges="['New']" :actions-list="[{ icon: 'favorite', value: 'favorite' }]"/>
    `}),play:async({canvasElement:n})=>{await D(n.querySelector(`.d1-cardMedia__badges`)).toHaveTextContent(`New`),await D(n.querySelector(`.d1-cardMedia__actions`)).toBeInTheDocument()}},j={name:`Слоты`,render:()=>({components:{D1CardMedia:g},setup(){return{image1:a,image2:u}},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1CardMedia>
    <div>Own media</div>
    <template #overlay>Video 0:42</template>
  </D1CardMedia>
        </div>
      
    `}),play:async({canvasElement:n})=>{await D(n.querySelector(`.d1-cardMedia__body`)).toHaveTextContent(`Own media`),await D(n.querySelector(`.d1-cardMedia__overlay`)).toHaveTextContent(`Video 0:42`)}},M={name:`Тест: карусели и пустой области`,render:()=>({components:{D1CardMedia:g},setup(){return{image1:a,image2:u}},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1CardMedia :carousel-attrs="{ list: [{ value: 'one', image: image1 }, { value: 'two', image: image2 }], selected: 'one' }" data-testid="carousel"/>
  <D1CardMedia data-testid="empty"/>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=O(n);await D(r.getByTestId(`carousel`).querySelector(`.d1-cardMedia__body`)).toBeInTheDocument(),await D(r.getByTestId(`empty`).children).toHaveLength(0)}},N={name:`Тест: состояние скелетона`,render:()=>({components:{D1CardMedia:g,D1Skeleton:v},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1CardMedia :image="{ value: 'star' }" :badges="['New']" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1CardMedia :image="{ value: 'star' }" :badges="['New']"/></div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=O(n);await D(r.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await D(r.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},P=[`CardMedia`,`CardMediaSlots`,`CardMediaTestCases`,`CardMediaTestSkeleton`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CardMedia },
    setup: () => ({ args }),
    template: \`
      <D1CardMedia v-bind="args" :image="image1" :badges="['New']" :actions-list="[{ icon: 'favorite', value: 'favorite' }]"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-cardMedia__badges')).toHaveTextContent('New')
    await expect(canvasElement.querySelector('.d1-cardMedia__actions')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1CardMedia },
    setup() {
      return { image1, image2 }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1CardMedia>
    <div>Own media</div>
    <template #overlay>Video 0:42</template>
  </D1CardMedia>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-cardMedia__body')).toHaveTextContent('Own media')
    await expect(canvasElement.querySelector('.d1-cardMedia__overlay')).toHaveTextContent('Video 0:42')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: карусели и пустой области',
  render: () => ({
    components: { D1CardMedia },
    setup() {
      return { image1, image2 }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1CardMedia :carousel-attrs="{ list: [{ value: 'one', image: image1 }, { value: 'two', image: image2 }], selected: 'one' }" data-testid="carousel"/>
  <D1CardMedia data-testid="empty"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('carousel').querySelector('.d1-cardMedia__body')).toBeInTheDocument()
    await expect(canvas.getByTestId('empty').children).toHaveLength(0)
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1CardMedia, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1CardMedia :image="{ value: 'star' }" :badges="['New']" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1CardMedia :image="{ value: 'star' }" :badges="['New']"/></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...N.parameters?.docs?.source}}}})))()}export{w as a,F as i,j as n,T as o,E as r,A as t};