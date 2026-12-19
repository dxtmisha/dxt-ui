import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{vr as n,yr as r}from"./iframe-DVSrIVEG.js";import{t as i}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as a,f as o,n as s,o as c,s as l,t as u}from"./wiki-DjMatuzr.js";import{n as d,t as f}from"./D1Skeleton-F1XB6x8C.js";import{i as p,n as m,r as h,t as g}from"./D1SkeletonItem-B0P6485Y.js";var _,v,y,b;function x(){return(x=e((()=>{u(),p(),_=[{name:`background`,type:`boolean`},{name:`backgroundVariant`,type:`boolean`},{name:`border`,type:`boolean`},{name:`borderVariant`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind`},{name:`label`,type:`string | number`},{name:`length`,type:`string | number | readonly [number, number]`},{name:`tag`,type:`string | Component`},{name:`text`,type:`boolean`},{name:`textVariant`,type:`boolean`}],v=[{name:`default`,description:`Default slot for the skeleton item / Слот по умолчанию для элемента скелетона`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],y=[],b={component:`SkeletonItem`,props:_,slots:v,events:y,defaults:h,wikiDesign:s}})))()}var S;function C(){return(C=e((()=>{o(),c(),x(),S=new a(b.component,b.props,b.defaults,b.wikiDesign,l,i)})))()}var w=t({SkeletonItem:()=>O,SkeletonItemSkeleton:()=>k,SkeletonItemTestPropsAndSecurity:()=>A,__namedExportsOrder:()=>j,default:()=>D}),T,E,D,O,k,A,j;function M(){return(M=e((()=>{n(),m(),C(),d(),r(),{expect:T,within:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/SkeletonItem`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:e=>({components:{D1SkeletonItem:g},setup:()=>({args:e}),template:`
      <D1SkeletonItem v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-skeletonItem`);await T(t).toBeInTheDocument()}},k={name:`Скелетон`,render:()=>({components:{D1SkeletonItem:g,D1Skeleton:f},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1SkeletonItem label="Lorem ipsum dolor sit amet..." text/>
            <D1SkeletonItem label="Lorem ipsum dolor sit amet..." textVariant/>
            <D1SkeletonItem label="Lorem ipsum dolor sit amet..." background/>
            <D1SkeletonItem label="Lorem ipsum dolor sit amet..." backgroundVariant/>
            <D1SkeletonItem label="Lorem ipsum dolor sit amet..." border/>
            <D1SkeletonItem label="Lorem ipsum dolor sit amet..." borderVariant/>
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-skeletonItem`);await T(t.length).toBe(6),await T(t[0]).toHaveTextContent(`Lorem ipsum dolor sit amet...`)}},A={name:`Тест: Теги, форматы length, метка 0, itemAttrs, ARIA и защита от XSS`,render:()=>({components:{D1SkeletonItem:g,D1Skeleton:f},template:`
        
        <D1Skeleton :active="false">
          <div class="wiki-storybook-flex-column">
            <D1SkeletonItem tag="h4" text :label="0" data-testid="skeleton-zero"/>
            <D1SkeletonItem tag="span" textVariant :length="4" data-testid="skeleton-decorative"/>
            <D1SkeletonItem tag="p" text :length="[2, 5]" aria-label="Loading summary" data-testid="skeleton-aria"/>
            <D1SkeletonItem text length="Custom length string" :itemAttrs="{ 'data-custom': 'yes' }" data-testid="skeleton-attrs"/>
            <D1SkeletonItem text label="<img src=x onerror=alert(1)>" data-testid="skeleton-xss"/>
            <D1SkeletonItem background data-testid="skeleton-slot"><span>Custom Slot</span></D1SkeletonItem>
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=E(e),n=t.getByTestId(`skeleton-zero`);await T(n.tagName).toBe(`H4`),await T(n).toHaveTextContent(`0`),await T(n).not.toHaveAttribute(`aria-hidden`);let r=t.getByTestId(`skeleton-decorative`);await T(r.tagName).toBe(`SPAN`),await T(r).toHaveAttribute(`aria-hidden`,`true`);let i=t.getByTestId(`skeleton-aria`);await T(i).toHaveAttribute(`aria-label`,`Loading summary`),await T(i).not.toHaveAttribute(`aria-hidden`);let a=t.getByTestId(`skeleton-attrs`);await T(a).toHaveAttribute(`data-custom`,`yes`),await T(a).toHaveTextContent(`Custom length string`);let o=t.getByTestId(`skeleton-xss`);await T(o.querySelector(`img`)).toBeNull(),await T(o).toHaveTextContent(`<img src=x onerror=alert(1)>`);let s=t.getByTestId(`skeleton-slot`);await T(s).toHaveTextContent(`Custom Slot`)}},j=[`SkeletonItem`,`SkeletonItemSkeleton`,`SkeletonItemTestPropsAndSecurity`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1SkeletonItem },
    setup: () => ({ args }),
    template: \`
      <D1SkeletonItem v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const item = canvasElement.querySelector('.d1-skeletonItem')
    await expect(item).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1SkeletonItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1SkeletonItem label="Lorem ipsum dolor sit amet..." text/>
            <D1SkeletonItem label="Lorem ipsum dolor sit amet..." textVariant/>
            <D1SkeletonItem label="Lorem ipsum dolor sit amet..." background/>
            <D1SkeletonItem label="Lorem ipsum dolor sit amet..." backgroundVariant/>
            <D1SkeletonItem label="Lorem ipsum dolor sit amet..." border/>
            <D1SkeletonItem label="Lorem ipsum dolor sit amet..." borderVariant/>
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-skeletonItem')
    await expect(items.length).toBe(6)
    await expect(items[0]).toHaveTextContent('Lorem ipsum dolor sit amet...')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Теги, форматы length, метка 0, itemAttrs, ARIA и защита от XSS',
  render: () => ({
    components: { D1SkeletonItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="false">
          <div class="wiki-storybook-flex-column">
            <D1SkeletonItem tag="h4" text :label="0" data-testid="skeleton-zero"/>
            <D1SkeletonItem tag="span" textVariant :length="4" data-testid="skeleton-decorative"/>
            <D1SkeletonItem tag="p" text :length="[2, 5]" aria-label="Loading summary" data-testid="skeleton-aria"/>
            <D1SkeletonItem text length="Custom length string" :itemAttrs="{ 'data-custom': 'yes' }" data-testid="skeleton-attrs"/>
            <D1SkeletonItem text label="<img src=x onerror=alert(1)>" data-testid="skeleton-xss"/>
            <D1SkeletonItem background data-testid="skeleton-slot"><span>Custom Slot</span></D1SkeletonItem>
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    const zeroItem = canvas.getByTestId('skeleton-zero')
    await expect(zeroItem.tagName).toBe('H4')
    await expect(zeroItem).toHaveTextContent('0')
    await expect(zeroItem).not.toHaveAttribute('aria-hidden')

    const decorativeItem = canvas.getByTestId('skeleton-decorative')
    await expect(decorativeItem.tagName).toBe('SPAN')
    await expect(decorativeItem).toHaveAttribute('aria-hidden', 'true')

    const ariaItem = canvas.getByTestId('skeleton-aria')
    await expect(ariaItem).toHaveAttribute('aria-label', 'Loading summary')
    await expect(ariaItem).not.toHaveAttribute('aria-hidden')

    const attrsItem = canvas.getByTestId('skeleton-attrs')
    await expect(attrsItem).toHaveAttribute('data-custom', 'yes')
    await expect(attrsItem).toHaveTextContent('Custom length string')

    const xssItem = canvas.getByTestId('skeleton-xss')
    await expect(xssItem.querySelector('img')).toBeNull()
    await expect(xssItem).toHaveTextContent('<img src=x onerror=alert(1)>')

    const slotItem = canvas.getByTestId('skeleton-slot')
    await expect(slotItem).toHaveTextContent('Custom Slot')
  }
}`,...A.parameters?.docs?.source}}}})))()}export{S as a,M as i,O as n,C as o,k as r,w as t};