import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{vi as e,yi as p}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as u}from"./wiki-DYkaeY2K.js";import{n as a,t as c}from"./D1Skeleton-Th4b0LdO.js";import{i,n as m,r as h,t as g}from"./D1SkeletonItem-CP9BhQeA.js";var _,v,y,b;function x(){return(x=n((()=>{u(),i(),_=[{name:`background`,type:`boolean`},{name:`backgroundVariant`,type:`boolean`},{name:`border`,type:`boolean`},{name:`borderVariant`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind`},{name:`label`,type:`string | number`},{name:`length`,type:`string | number | readonly [number, number]`},{name:`tag`,type:`string | Component`},{name:`text`,type:`boolean`},{name:`textVariant`,type:`boolean`}],v=[{name:`default`,description:`Default slot for the skeleton item / Слот по умолчанию для элемента скелетона`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],y=[],b={component:`SkeletonItem`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,t)})))()}var w=r({SkeletonItem:()=>O,SkeletonItemSkeleton:()=>k,SkeletonItemTestPropsAndSecurity:()=>A,__namedExportsOrder:()=>j,default:()=>D}),T,E,D,O,k,A,j;function M(){return(M=n((()=>{e(),m(),C(),a(),p(),{expect:T,within:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/SkeletonItem`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:n=>({components:{D1SkeletonItem:g},setup:()=>({args:n}),template:`
      <D1SkeletonItem v-bind="args"/>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-skeletonItem`);await T(r).toBeInTheDocument()}},k={name:`Скелетон`,render:()=>({components:{D1SkeletonItem:g,D1Skeleton:c},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-skeletonItem`);await T(r.length).toBe(6),await T(r[0]).toHaveTextContent(`Lorem ipsum dolor sit amet...`)}},A={name:`Тест: Теги, форматы length, метка 0, itemAttrs, ARIA и защита от XSS`,render:()=>({components:{D1SkeletonItem:g,D1Skeleton:c},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{let r=E(n),e=r.getByTestId(`skeleton-zero`);await T(e.tagName).toBe(`H4`),await T(e).toHaveTextContent(`0`),await T(e).not.toHaveAttribute(`aria-hidden`);let p=r.getByTestId(`skeleton-decorative`);await T(p.tagName).toBe(`SPAN`),await T(p).toHaveAttribute(`aria-hidden`,`true`);let t=r.getByTestId(`skeleton-aria`);await T(t).toHaveAttribute(`aria-label`,`Loading summary`),await T(t).not.toHaveAttribute(`aria-hidden`);let d=r.getByTestId(`skeleton-attrs`);await T(d).toHaveAttribute(`data-custom`,`yes`),await T(d).toHaveTextContent(`Custom length string`);let f=r.getByTestId(`skeleton-xss`);await T(f.querySelector(`img`)).toBeNull(),await T(f).toHaveTextContent(`<img src=x onerror=alert(1)>`);let l=r.getByTestId(`skeleton-slot`);await T(l).toHaveTextContent(`Custom Slot`)}},j=[`SkeletonItem`,`SkeletonItemSkeleton`,`SkeletonItemTestPropsAndSecurity`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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