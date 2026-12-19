import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{n as p,t as m}from"./D1Skeleton-F1XB6x8C.js";import{i as h,n as g,r as _,t as v}from"./D1BreadcrumbItem-DhNoeu9x.js";var y,b,x,S;function C(){return(C=e((()=>{f(),h(),y=[{name:`back`,type:`boolean`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconArrowLeft`,type:`string`},{name:`iconArrowRight`,type:`string`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`readonly`,type:`boolean`},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`value`,type:`EventClickValue['value']`}],b=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]}],S={component:`BreadcrumbItem`,props:y,slots:b,events:x,defaults:_,wikiDesign:l}})))()}var w;function T(){return(T=e((()=>{c(),u(),C(),w=new s(S.component,S.props,S.defaults,S.wikiDesign,d,o)})))()}var E=t({BreadcrumbItem:()=>A,BreadcrumbItemBasic:()=>j,BreadcrumbItemSkeleton:()=>M,BreadcrumbItemTestPropsAndEvents:()=>N,__namedExportsOrder:()=>P,default:()=>k}),D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{i(),g(),T(),p(),r(),a(),{expect:D,userEvent:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/BreadcrumbItem`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},A={render:e=>({components:{D1BreadcrumbItem:v},setup:()=>({args:e}),template:`
      <D1BreadcrumbItem v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-breadcrumbItem`);await D(t).toBeInTheDocument()}},j={name:`Состояния шага (ссылка, блокировка, текущая страница и возврат)`,render:()=>({components:{D1BreadcrumbItem:v},template:`
        
        <div class="wiki-storybook-flex">
          <D1BreadcrumbItem data-testid="crumb-basic-link" label="Home" icon="home" href="#home" />
          <D1BreadcrumbItem data-testid="crumb-basic-disabled" label="Archived" disabled />
          <D1BreadcrumbItem data-testid="crumb-basic-readonly" label="Current Page" readonly />
          <D1BreadcrumbItem data-testid="crumb-basic-back" label="Back to Parent" back href="#parent" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="crumb-basic-link"]`),n=e.querySelector(`[data-testid="crumb-basic-disabled"]`),r=e.querySelector(`[data-testid="crumb-basic-readonly"]`),i=e.querySelector(`[data-testid="crumb-basic-back"]`);await D(t?.tagName).toBe(`A`),await D(t).toHaveAttribute(`href`,`#home`),await D(n).toHaveAttribute(`aria-disabled`,`true`),await D(r?.tagName).toBe(`SPAN`),await D(r).toHaveAttribute(`aria-current`,`page`),await D(r?.querySelector(`.d1-breadcrumbItem__iconArrow`)).toBeNull(),await D(i).toHaveClass(`d1-breadcrumbItem--back`)}},M={name:`Скелетон`,render:()=>({components:{D1BreadcrumbItem:v,D1Skeleton:m},template:`
        
        <D1Skeleton :active="true">
          <D1BreadcrumbItem data-testid="crumb-skeleton" isSkeleton icon="home" label="Breadcrumb item" />
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="crumb-skeleton"]`);await D(t).toBeInTheDocument(),await D(t?.querySelector(`.d1-breadcrumbItem__label`)).toBeInTheDocument()}},N={name:`Тест: Пользовательские стрелки, labelId, слот, числовой ноль, события и expose`,render:()=>({components:{D1BreadcrumbItem:v},setup(){let e=n(0),t=n(``),r=n(``),i=n(null);return{clicks:e,lastValue:t,exposedValue:r,itemRef:i,onAction:(n,a)=>{e.value+=1,t.value=String(a.value),r.value=String(i.value?.getValue?.()??``)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1BreadcrumbItem
              ref="itemRef"
              data-testid="crumb-test-action"
              label="Catalog"
              label-id="wiki-crumb-lbl-id"
              icon="folder"
              icon-arrow-right="arrow_forward"
              icon-arrow-left="arrow_back"
              value="catalog-val"
              :detail="{ depth: 1 }"
              :index="1"
              @click="onAction"
            />
            <D1BreadcrumbItem
              data-testid="crumb-test-slot"
              :to="{ path: '/docs' }"
              icon-arrow-right="arrow_forward"
            >
              <span>Slot Crumb</span>
            </D1BreadcrumbItem>
            <D1BreadcrumbItem
              data-testid="crumb-test-zero"
              :label="0"
              :value="0"
              readonly
            />
          </div>
          <div data-testid="crumb-test-state">{{ clicks }}|{{ lastValue }}|{{ exposedValue }}</div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`[data-testid="crumb-test-action"]`);await D(n).toHaveAttribute(`role`,`link`),await D(n).toHaveAttribute(`tabindex`,`0`),await D(n).toHaveAttribute(`data-value`,`catalog-val`),await D(n?.querySelector(`#wiki-crumb-lbl-id`)).toHaveTextContent(`Catalog`),await D(n?.querySelector(`.d1-breadcrumbItem__iconArrow`)).toHaveAttribute(`aria-hidden`,`true`),await D(e.querySelector(`[data-testid="crumb-test-slot"]`)).toHaveTextContent(`Slot Crumb`),await D(e.querySelector(`[data-testid="crumb-test-zero"]`)).toHaveTextContent(`0`),await t(`Click interactive breadcrumb item and verify payload + expose`,async()=>{n&&await O.click(n),await D(e.querySelector(`[data-testid="crumb-test-state"]`)).toHaveTextContent(`1|catalog-val|catalog-val`)})}},P=[`BreadcrumbItem`,`BreadcrumbItemBasic`,`BreadcrumbItemSkeleton`,`BreadcrumbItemTestPropsAndEvents`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1BreadcrumbItem },
    setup: () => ({ args }),
    template: \`
      <D1BreadcrumbItem v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-breadcrumbItem')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Состояния шага (ссылка, блокировка, текущая страница и возврат)',
  render: () => ({
    components: { D1BreadcrumbItem },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1BreadcrumbItem data-testid="crumb-basic-link" label="Home" icon="home" href="#home" />
          <D1BreadcrumbItem data-testid="crumb-basic-disabled" label="Archived" disabled />
          <D1BreadcrumbItem data-testid="crumb-basic-readonly" label="Current Page" readonly />
          <D1BreadcrumbItem data-testid="crumb-basic-back" label="Back to Parent" back href="#parent" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const link = canvasElement.querySelector('[data-testid="crumb-basic-link"]')
    const disabled = canvasElement.querySelector('[data-testid="crumb-basic-disabled"]')
    const readonlyItem = canvasElement.querySelector('[data-testid="crumb-basic-readonly"]')
    const backItem = canvasElement.querySelector('[data-testid="crumb-basic-back"]')

    await expect(link?.tagName).toBe('A')
    await expect(link).toHaveAttribute('href', '#home')
    await expect(disabled).toHaveAttribute('aria-disabled', 'true')
    await expect(readonlyItem?.tagName).toBe('SPAN')
    await expect(readonlyItem).toHaveAttribute('aria-current', 'page')
    await expect(readonlyItem?.querySelector('.d1-breadcrumbItem__iconArrow')).toBeNull()
    await expect(backItem).toHaveClass('d1-breadcrumbItem--back')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1BreadcrumbItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <D1BreadcrumbItem data-testid="crumb-skeleton" isSkeleton icon="home" label="Breadcrumb item" />
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const item = canvasElement.querySelector('[data-testid="crumb-skeleton"]')
    await expect(item).toBeInTheDocument()
    await expect(item?.querySelector('.d1-breadcrumbItem__label')).toBeInTheDocument()
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пользовательские стрелки, labelId, слот, числовой ноль, события и expose',
  render: () => ({
    components: { D1BreadcrumbItem },
    setup() {
      const clicks = ref(0)
      const lastValue = ref('')
      const exposedValue = ref('')
      const itemRef = ref<{ getValue?: () => unknown } | null>(null)
      const onAction = (_event: MouseEvent, payload: { value?: unknown }) => {
        clicks.value += 1
        lastValue.value = String(payload.value)
        exposedValue.value = String(itemRef.value?.getValue?.() ?? '')
      }
      return { clicks, lastValue, exposedValue, itemRef, onAction }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1BreadcrumbItem
              ref="itemRef"
              data-testid="crumb-test-action"
              label="Catalog"
              label-id="wiki-crumb-lbl-id"
              icon="folder"
              icon-arrow-right="arrow_forward"
              icon-arrow-left="arrow_back"
              value="catalog-val"
              :detail="{ depth: 1 }"
              :index="1"
              @click="onAction"
            />
            <D1BreadcrumbItem
              data-testid="crumb-test-slot"
              :to="{ path: '/docs' }"
              icon-arrow-right="arrow_forward"
            >
              <span>Slot Crumb</span>
            </D1BreadcrumbItem>
            <D1BreadcrumbItem
              data-testid="crumb-test-zero"
              :label="0"
              :value="0"
              readonly
            />
          </div>
          <div data-testid="crumb-test-state">{{ clicks }}|{{ lastValue }}|{{ exposedValue }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const action = canvasElement.querySelector('[data-testid="crumb-test-action"]')
    await expect(action).toHaveAttribute('role', 'link')
    await expect(action).toHaveAttribute('tabindex', '0')
    await expect(action).toHaveAttribute('data-value', 'catalog-val')
    await expect(action?.querySelector('#wiki-crumb-lbl-id')).toHaveTextContent('Catalog')
    await expect(action?.querySelector('.d1-breadcrumbItem__iconArrow')).toHaveAttribute('aria-hidden', 'true')

    await expect(canvasElement.querySelector('[data-testid="crumb-test-slot"]')).toHaveTextContent('Slot Crumb')
    await expect(canvasElement.querySelector('[data-testid="crumb-test-zero"]')).toHaveTextContent('0')

    await step('Click interactive breadcrumb item and verify payload + expose', async () => {
      if (action) {
        await userEvent.click(action)
      }
      await expect(canvasElement.querySelector('[data-testid="crumb-test-state"]')).toHaveTextContent('1|catalog-val|catalog-val')
    })
  }
}`,...N.parameters?.docs?.source}}}})))()}export{F as a,E as i,j as n,w as o,M as r,T as s,A as t};