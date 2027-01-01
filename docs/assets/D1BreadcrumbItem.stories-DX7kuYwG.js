import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,vi as h,yi as a}from"./iframe-BzIxgMt0.js";import{n as u}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{n as p,t as m}from"./D1Skeleton-CPlE4ah8.js";import{i,n as g,r as _,t as v}from"./D1BreadcrumbItem-ldkhxkIB.js";var y,b,x,S;function C(){return(C=n((()=>{t(),i(),y=[{name:`back`,type:`boolean`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconArrowLeft`,type:`string`},{name:`iconArrowRight`,type:`string`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`readonly`,type:`boolean`},{name:`schema`,type:`boolean`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`value`,type:`EventClickValue['value']`}],b=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]}],S={component:`BreadcrumbItem`,props:y,slots:b,events:x,defaults:_,wikiDesign:l}})))()}var w;function T(){return(T=n((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,s,u)})))()}var E=r({BreadcrumbItem:()=>A,BreadcrumbItemSkeleton:()=>j,BreadcrumbItemTestPropsAndEvents:()=>M,__namedExportsOrder:()=>N,default:()=>k}),D,O,k,A,j,M,N;function P(){return(P=n((()=>{h(),g(),T(),p(),c(),a(),{expect:D,userEvent:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/BreadcrumbItem`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},A={render:n=>({components:{D1BreadcrumbItem:v},setup:()=>({args:n}),template:`
      <D1BreadcrumbItem v-bind="args"/>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-breadcrumbItem`);await D(r).toBeInTheDocument()}},j={name:`Скелетон`,render:()=>({components:{D1BreadcrumbItem:v,D1Skeleton:m},template:`
        
        <D1Skeleton :active="true">
          <D1BreadcrumbItem data-testid="crumb-skeleton" isSkeleton icon="home" label="Breadcrumb item" />
        </D1Skeleton>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="crumb-skeleton"]`);await D(r).toBeInTheDocument(),await D(r?.querySelector(`.d1-breadcrumbItem__label`)).toBeInTheDocument()}},M={name:`Тест: Пользовательские стрелки, labelId, слот, числовой ноль, события и expose`,render:()=>({components:{D1BreadcrumbItem:v},setup(){let n=e(0),r=e(``),c=e(``),h=e(null);return{clicks:n,lastValue:r,exposedValue:c,itemRef:h,onAction:(e,a)=>{n.value+=1,r.value=String(a.value),c.value=String(h.value?.getValue?.()??``)}}},template:`
        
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
      
    `}),play:async({canvasElement:n,step:r})=>{let e=n.querySelector(`[data-testid="crumb-test-action"]`);await D(e).toHaveAttribute(`role`,`link`),await D(e).toHaveAttribute(`tabindex`,`0`),await D(e).toHaveAttribute(`data-value`,`catalog-val`),await D(e?.querySelector(`#wiki-crumb-lbl-id`)).toHaveTextContent(`Catalog`),await D(e?.querySelector(`.d1-breadcrumbItem__iconArrow`)).toHaveAttribute(`aria-hidden`,`true`),await D(n.querySelector(`[data-testid="crumb-test-slot"]`)).toHaveTextContent(`Slot Crumb`),await D(n.querySelector(`[data-testid="crumb-test-zero"]`)).toHaveTextContent(`0`),await r(`Click interactive breadcrumb item and verify payload + expose`,async()=>{e&&await O.click(e),await D(n.querySelector(`[data-testid="crumb-test-state"]`)).toHaveTextContent(`1|catalog-val|catalog-val`)})}},N=[`BreadcrumbItem`,`BreadcrumbItemSkeleton`,`BreadcrumbItemTestPropsAndEvents`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}}})))()}export{w as a,P as i,j as n,T as o,E as r,A as t};