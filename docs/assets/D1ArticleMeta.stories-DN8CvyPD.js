import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{bi as e,yi as u}from"./iframe-DcaNqZNv.js";import{n as a}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as c,o,t}from"./wiki-_4Is9OVk.js";import{i,n as s,r as p,t as m}from"./D1ArticleMeta-CaQJipIV.js";import{n as h,t as g}from"./D1Skeleton-D8JGZ40E.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`author`,type:`string`},{name:`authorHref`,type:`string`},{name:`date`,type:`NumberOrStringOrDate`},{name:`formattedDateAttrs`,type:`ConstrBind<FormattedDateProps>`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`isSkeleton`,type:`boolean`},{name:`language`,type:`string`},{name:`readingTime`,type:`NumberOrString`},{name:`textReadingTime`,type:`TextValue`},{name:`textViewsCount`,type:`TextValue`},{name:`views`,type:`NumberOrString`}],v=[{name:`author`,description:`Replaces the author / Заменяет автора`,properties:[{name:`props`,type:`(ArticleMetaSlotData) | undefined`}]},{name:`default`,description:`Additional content at the end / Дополнительное содержимое в конце`,properties:[{name:`props`,type:`(ArticleMetaSlotData) | undefined`}]}],y=[],b={component:`ArticleMeta`,props:_,slots:v,events:y,defaults:p,wikiDesign:c}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,a)})))()}var w=r({ArticleMeta:()=>O,ArticleMetaSlots:()=>k,ArticleMetaTestSkeleton:()=>j,ArticleMetaTestValues:()=>A,__namedExportsOrder:()=>M,default:()=>D}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{u(),s(),C(),h(),e(),{expect:T,within:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/ArticleMeta`,component:m,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:n=>({components:{D1ArticleMeta:m},setup:()=>({args:n}),template:`
      <D1ArticleMeta v-bind="args" author="Anna Lee" author-href="#anna" date="2026-12-31" :reading-time="5" :views="1200" language="en-US"/>
    `}),play:async({canvasElement:n})=>{await T(n.querySelector(`.d1-articleMeta__author`)).toHaveAttribute(`href`,`#anna`),await T(n.querySelector(`.d1-articleMeta__readingTime`)).toHaveTextContent(`5 min read`),await T(n.querySelector(`.d1-articleMeta__views`)).toHaveTextContent(`Views: 1,200`)}},k={name:`Слоты`,render:()=>({components:{D1ArticleMeta:m},template:`
        
<div class="wiki-storybook-flex-column">
<D1ArticleMeta author="Anna Lee">
  <template #author>Editorial team</template>
  <template #default><span data-testid="extra">Updated</span></template>
</D1ArticleMeta>
</div>
      
    `}),play:async({canvasElement:n})=>{await T(n.querySelector(`.d1-articleMeta`)).toHaveTextContent(`Editorial team`),await T(E(n).getByTestId(`extra`)).toBeInTheDocument()}},A={name:`Тест: пустые и нулевые значения`,render:()=>({components:{D1ArticleMeta:m},template:`
        
<div class="wiki-storybook-flex-column">
<D1ArticleMeta data-testid="empty"/>
<D1ArticleMeta data-testid="zero" :views="0" author="Anna" author-href="javascript:void(0)"/>
</div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n);await T(r.getByTestId(`empty`)).toBeEmptyDOMElement(),await T(r.getByTestId(`zero`)).toHaveTextContent(`Views: 0`),await T(r.getByTestId(`zero`).querySelector(`a`)).toBeNull()}},j={name:`Тест: состояние скелетона`,render:()=>({components:{D1ArticleMeta:m,D1Skeleton:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1ArticleMeta author="Anna" :reading-time="5" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1ArticleMeta author="Anna" :reading-time="5"/></div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n);await T(r.getByTestId(`skeleton`).querySelector(`[class*="skeleton__"]`)).not.toBeNull(),await T(r.getByTestId(`ready`).querySelector(`[class*="skeleton__"]`)).toBeNull()}},M=[`ArticleMeta`,`ArticleMetaSlots`,`ArticleMetaTestValues`,`ArticleMetaTestSkeleton`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ArticleMeta },
    setup: () => ({ args }),
    template: \`
      <D1ArticleMeta v-bind="args" author="Anna Lee" author-href="#anna" date="2026-12-31" :reading-time="5" :views="1200" language="en-US"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-articleMeta__author')).toHaveAttribute('href', '#anna')
    await expect(canvasElement.querySelector('.d1-articleMeta__readingTime')).toHaveTextContent('5 min read')
    await expect(canvasElement.querySelector('.d1-articleMeta__views')).toHaveTextContent('Views: 1,200')
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1ArticleMeta },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1ArticleMeta author="Anna Lee">
  <template #author>Editorial team</template>
  <template #default><span data-testid="extra">Updated</span></template>
</D1ArticleMeta>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-articleMeta')).toHaveTextContent('Editorial team')
    await expect(within(canvasElement).getByTestId('extra')).toBeInTheDocument()
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Тест: пустые и нулевые значения',
  render: () => ({
    components: { D1ArticleMeta },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1ArticleMeta data-testid="empty"/>
<D1ArticleMeta data-testid="zero" :views="0" author="Anna" author-href="javascript:void(0)"/>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('empty')).toBeEmptyDOMElement()
    await expect(canvas.getByTestId('zero')).toHaveTextContent('Views: 0')
    await expect(canvas.getByTestId('zero').querySelector('a')).toBeNull()
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1ArticleMeta, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1ArticleMeta author="Anna" :reading-time="5" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1ArticleMeta author="Anna" :reading-time="5"/></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton__"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton__"]')).toBeNull()
  }
}`,...j.parameters?.docs?.source}}}})))()}export{S as a,N as i,k as n,C as o,w as r,O as t};