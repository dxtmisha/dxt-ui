import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as u,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r as h,t as g}from"./D1AlertLink-BIGo1Tgi.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`detail`,type:`Record<string, any>`},{name:`divider`,type:`boolean`},{name:`href`,type:`string`},{name:`index`,type:`string | number`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`value`,type:`EventClickValue['value']`}],v=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]}],y=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]}],b={component:`AlertLink`,props:_,slots:v,events:y,defaults:h,wikiDesign:n}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,t)})))()}var w=r({AlertLink:()=>k,AlertLinkEventClick:()=>A,AlertLinkExposeMethods:()=>j,AlertLinkSlotDefault:()=>M,AlertLinkTestProps:()=>N,__namedExportsOrder:()=>P,default:()=>O}),T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{p(),m(),C(),u(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/AlertLink`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1AlertLink:g},setup:()=>({args:e}),template:`
      <D1AlertLink v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-alertLink`);await T(r).toBeInTheDocument()}},A={name:`События click и clickLite`,render:()=>({components:{D1AlertLink:g},setup(){let e=l(`none`);return{lastEvent:e,onClick:(r,l)=>{e.value=`click:`+String(l.value)},onClickLite:r=>{e.value=`clickLite:`+String(r.value)+`:`+JSON.stringify(r.detail??{})}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1AlertLink
              label="Trigger action"
              value="retry-sync"
              :detail="{ attempt: 1 }"
              @click="onClick"
              @click-lite="onClickLite"
            />
          </div>
          <div data-testid="event-output">{{ lastEvent }}</div>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let l=E(e),u=l.getByText(`Trigger action`);await r(`Click interactive AlertLink without href`,async()=>{await D.click(u),await T(l.getByTestId(`event-output`).textContent).toContain(`clickLite:retry-sync:{"attempt":1}`)})}},j={name:`Экспортируемые методы (getValue, getDetail)`,render:()=>({components:{D1AlertLink:g},setup(){let e=l(),r=l(`not-checked`);return{linkReference:e,inspectedResult:r,onInspect:()=>{let l=e.value?.getValue?.(),u=e.value?.getDetail?.();r.value=String(l)+`|`+JSON.stringify(u)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <D1AlertLink
              ref="linkReference"
              label="Inspected link"
              value="doc-guide"
              :detail="{ section: 'api' }"
            />
            <button type="button" class="wiki-storybook-button" @click="onInspect">Read Expose</button>
          </div>
          <div data-testid="expose-output">{{ inspectedResult }}</div>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let l=E(e),u=l.getByRole(`button`,{name:`Read Expose`});await r(`Call exposed getValue and getDetail`,async()=>{await D.click(u),await T(l.getByTestId(`expose-output`).textContent).toBe(`doc-guide|{"section":"api"}`)})}},M={name:`Настройка слота default`,render:()=>({components:{D1AlertLink:g},template:`
        
        <D1AlertLink>
          <strong data-testid="custom-slot">Custom slotted link</strong>
        </D1AlertLink>
      
    `}),play:async({canvasElement:e})=>{let r=E(e).getByTestId(`custom-slot`);await T(r).toBeInTheDocument(),await T(r.textContent).toBe(`Custom slotted link`)}},N={name:`Тест: Свойства конструктора, числовая метка 0, to, ARIA, Enter и fallback index`,render:()=>({components:{D1AlertLink:g},setup(){let e=l(`none`),r=l(0);return{lastIndexValue:e,onClickLite:l=>{r.value+=1,e.value=String(l.value)+`#`+String(r.value)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1AlertLink :label="0" labelId="alert-link-zero-id" index="zero-index" @click-lite="onClickLite"/>
            <D1AlertLink label="Native href link" href="#native" :divider="false"/>
            <D1AlertLink label="Router to link" to="/guide"/>
            <D1AlertLink/>
          </div>
          <div data-testid="index-output">{{ lastIndexValue }}</div>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let l=E(e),u=e.querySelectorAll(`.d1-alertLink`);await T(u.length).toBe(4);let p=u[0],a=p.querySelector(`.d1-alertLink__label`);await T(a).toHaveAttribute(`id`,`alert-link-zero-id`),await T(a?.textContent).toBe(`0`),await T(p).toHaveAttribute(`tabindex`,`0`),await T(p).toHaveAttribute(`role`,`button`);let t=u[1];await T(t).toHaveAttribute(`href`,`#native`),await T(t).not.toHaveAttribute(`tabindex`),await T(t).not.toHaveAttribute(`role`),await T(t).not.toHaveClass(`d1-alertLink--divider`);let d=u[2];await T(d).not.toHaveAttribute(`tabindex`),await T(d).not.toHaveAttribute(`role`);let f=u[3];await T(f.querySelector(`.d1-alertLink__label`)).toBeNull(),await r(`Trigger index fallback click and Enter activation on numeric 0 link`,async()=>{await D.click(p),await T(l.getByTestId(`index-output`).textContent).toBe(`zero-index#1`),p.focus(),await D.keyboard(`{Enter}`),await T(l.getByTestId(`index-output`).textContent).toBe(`zero-index#2`)})}},P=[`AlertLink`,`AlertLinkEventClick`,`AlertLinkExposeMethods`,`AlertLinkSlotDefault`,`AlertLinkTestProps`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1AlertLink },
    setup: () => ({ args }),
    template: \`
      <D1AlertLink v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-alertLink')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'События click и clickLite',
  render: () => ({
    components: { D1AlertLink },
    setup() {
      const lastEvent = ref('none')
      const onClick = (_event: MouseEvent, payload: EventClickValue) => {
        lastEvent.value = 'click:' + String(payload.value)
      }
      const onClickLite = (payload: EventClickValue) => {
        lastEvent.value = 'clickLite:' + String(payload.value) + ':' + JSON.stringify(payload.detail ?? {})
      }
      return { lastEvent, onClick, onClickLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1AlertLink
              label="Trigger action"
              value="retry-sync"
              :detail="{ attempt: 1 }"
              @click="onClick"
              @click-lite="onClickLite"
            />
          </div>
          <div data-testid="event-output">{{ lastEvent }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const triggerLink = canvas.getByText('Trigger action')

    await step('Click interactive AlertLink without href', async () => {
      await userEvent.click(triggerLink)
      await expect(canvas.getByTestId('event-output').textContent).toContain('clickLite:retry-sync:{"attempt":1}')
    })
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Экспортируемые методы (getValue, getDetail)',
  render: () => ({
    components: { D1AlertLink },
    setup() {
      const linkReference = ref<AlertLinkExpose>()
      const inspectedResult = ref('not-checked')
      const onInspect = () => {
        const value = linkReference.value?.getValue?.()
        const detail = linkReference.value?.getDetail?.()
        inspectedResult.value = String(value) + '|' + JSON.stringify(detail)
      }
      return { linkReference, inspectedResult, onInspect }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <D1AlertLink
              ref="linkReference"
              label="Inspected link"
              value="doc-guide"
              :detail="{ section: 'api' }"
            />
            <button type="button" class="wiki-storybook-button" @click="onInspect">Read Expose</button>
          </div>
          <div data-testid="expose-output">{{ inspectedResult }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const inspectButton = canvas.getByRole('button', { name: 'Read Expose' })

    await step('Call exposed getValue and getDetail', async () => {
      await userEvent.click(inspectButton)
      await expect(canvas.getByTestId('expose-output').textContent).toBe('doc-guide|{"section":"api"}')
    })
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Настройка слота default',
  render: () => ({
    components: { D1AlertLink },
    template: \`
        
        <D1AlertLink>
          <strong data-testid="custom-slot">Custom slotted link</strong>
        </D1AlertLink>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const slotElement = canvas.getByTestId('custom-slot')
    await expect(slotElement).toBeInTheDocument()
    await expect(slotElement.textContent).toBe('Custom slotted link')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Свойства конструктора, числовая метка 0, to, ARIA, Enter и fallback index',
  render: () => ({
    components: { D1AlertLink },
    setup() {
      const lastIndexValue = ref('none')
      const triggerCount = ref(0)
      const onClickLite = (payload: EventClickValue) => {
        triggerCount.value += 1
        lastIndexValue.value = String(payload.value) + '#' + String(triggerCount.value)
      }
      return { lastIndexValue, onClickLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1AlertLink :label="0" labelId="alert-link-zero-id" index="zero-index" @click-lite="onClickLite"/>
            <D1AlertLink label="Native href link" href="#native" :divider="false"/>
            <D1AlertLink label="Router to link" to="/guide"/>
            <D1AlertLink/>
          </div>
          <div data-testid="index-output">{{ lastIndexValue }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const links = canvasElement.querySelectorAll('.d1-alertLink')
    await expect(links.length).toBe(4)

    const zeroLink = links[0] as HTMLElement
    const zeroLabel = zeroLink.querySelector('.d1-alertLink__label')
    await expect(zeroLabel).toHaveAttribute('id', 'alert-link-zero-id')
    await expect(zeroLabel?.textContent).toBe('0')
    await expect(zeroLink).toHaveAttribute('tabindex', '0')
    await expect(zeroLink).toHaveAttribute('role', 'button')

    const hrefLink = links[1] as HTMLElement
    await expect(hrefLink).toHaveAttribute('href', '#native')
    await expect(hrefLink).not.toHaveAttribute('tabindex')
    await expect(hrefLink).not.toHaveAttribute('role')
    await expect(hrefLink).not.toHaveClass('d1-alertLink--divider')

    const routerLink = links[2] as HTMLElement
    await expect(routerLink).not.toHaveAttribute('tabindex')
    await expect(routerLink).not.toHaveAttribute('role')

    const emptyLink = links[3] as HTMLElement
    await expect(emptyLink.querySelector('.d1-alertLink__label')).toBeNull()

    await step('Trigger index fallback click and Enter activation on numeric 0 link', async () => {
      await userEvent.click(zeroLink)
      await expect(canvas.getByTestId('index-output').textContent).toBe('zero-index#1')

      zeroLink.focus()
      await userEvent.keyboard('{Enter}')
      await expect(canvas.getByTestId('index-output').textContent).toBe('zero-index#2')
    })
  }
}`,...N.parameters?.docs?.source}}}})))()}export{w as a,C as c,M as i,A as n,F as o,j as r,S as s,k as t};