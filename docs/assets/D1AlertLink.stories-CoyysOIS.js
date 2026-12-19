import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{i as p,n as m,r as h,t as g}from"./D1AlertLink-CIaiPBlt.js";var _,v,y,b;function x(){return(x=e((()=>{f(),p(),_=[{name:`detail`,type:`Record<string, any>`},{name:`divider`,type:`boolean`},{name:`href`,type:`string`},{name:`index`,type:`string | number`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`value`,type:`EventClickValue['value']`}],v=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]}],y=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]}],b={component:`AlertLink`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{c(),u(),x(),S=new s(b.component,b.props,b.defaults,b.wikiDesign,d,o)})))()}var w=t({AlertLink:()=>k,AlertLinkBasic:()=>A,AlertLinkEventClick:()=>j,AlertLinkExposeMethods:()=>M,AlertLinkSlotDefault:()=>N,AlertLinkTestProps:()=>P,__namedExportsOrder:()=>F,default:()=>O}),T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{i(),m(),C(),r(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/AlertLink`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1AlertLink:g},setup:()=>({args:e}),template:`
      <D1AlertLink v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-alertLink`);await T(t).toBeInTheDocument()}},A={name:`Разделители и навигационные ссылки`,render:()=>({components:{D1AlertLink:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1AlertLink label="First link" href="#first"/>
            <D1AlertLink label="Second link" href="#second"/>
            <D1AlertLink label="Third link" href="#third"/>
          </div>
          <div class="wiki-storybook-flex">
            <D1AlertLink label="Link A" href="#a" :divider="false"/>
            <D1AlertLink label="Link B" href="#b" :divider="false"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-alertLink`);await T(t.length).toBe(5),await T(t[0]).toHaveClass(`d1-alertLink--divider`),await T(t[1]).toHaveClass(`d1-alertLink--divider`),await T(t[2]).toHaveClass(`d1-alertLink--divider`),await T(t[0]).toHaveAttribute(`href`,`#first`),await T(t[3]).not.toHaveClass(`d1-alertLink--divider`),await T(t[4]).not.toHaveClass(`d1-alertLink--divider`)}},j={name:`События click и clickLite`,render:()=>({components:{D1AlertLink:g},setup(){let e=n(`none`);return{lastEvent:e,onClick:(t,n)=>{e.value=`click:`+String(n.value)},onClickLite:t=>{e.value=`clickLite:`+String(t.value)+`:`+JSON.stringify(t.detail??{})}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=E(e),r=n.getByText(`Trigger action`);await t(`Click interactive AlertLink without href`,async()=>{await D.click(r),await T(n.getByTestId(`event-output`).textContent).toContain(`clickLite:retry-sync:{"attempt":1}`)})}},M={name:`Экспортируемые методы (getValue, getDetail)`,render:()=>({components:{D1AlertLink:g},setup(){let e=n(),t=n(`not-checked`);return{linkReference:e,inspectedResult:t,onInspect:()=>{let n=e.value?.getValue?.(),r=e.value?.getDetail?.();t.value=String(n)+`|`+JSON.stringify(r)}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=E(e),r=n.getByRole(`button`,{name:`Read Expose`});await t(`Call exposed getValue and getDetail`,async()=>{await D.click(r),await T(n.getByTestId(`expose-output`).textContent).toBe(`doc-guide|{"section":"api"}`)})}},N={name:`Настройка слота default`,render:()=>({components:{D1AlertLink:g},template:`
        
        <D1AlertLink>
          <strong data-testid="custom-slot">Custom slotted link</strong>
        </D1AlertLink>
      
    `}),play:async({canvasElement:e})=>{let t=E(e).getByTestId(`custom-slot`);await T(t).toBeInTheDocument(),await T(t.textContent).toBe(`Custom slotted link`)}},P={name:`Тест: Свойства конструктора, числовая метка 0, to, ARIA, Enter и fallback index`,render:()=>({components:{D1AlertLink:g},setup(){let e=n(`none`),t=n(0);return{lastIndexValue:e,onClickLite:n=>{t.value+=1,e.value=String(n.value)+`#`+String(t.value)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1AlertLink :label="0" labelId="alert-link-zero-id" index="zero-index" @click-lite="onClickLite"/>
            <D1AlertLink label="Native href link" href="#native" :divider="false"/>
            <D1AlertLink label="Router to link" to="/guide"/>
            <D1AlertLink/>
          </div>
          <div data-testid="index-output">{{ lastIndexValue }}</div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=E(e),r=e.querySelectorAll(`.d1-alertLink`);await T(r.length).toBe(4);let i=r[0],a=i.querySelector(`.d1-alertLink__label`);await T(a).toHaveAttribute(`id`,`alert-link-zero-id`),await T(a?.textContent).toBe(`0`),await T(i).toHaveAttribute(`tabindex`,`0`),await T(i).toHaveAttribute(`role`,`button`);let o=r[1];await T(o).toHaveAttribute(`href`,`#native`),await T(o).not.toHaveAttribute(`tabindex`),await T(o).not.toHaveAttribute(`role`),await T(o).not.toHaveClass(`d1-alertLink--divider`);let s=r[2];await T(s).not.toHaveAttribute(`tabindex`),await T(s).not.toHaveAttribute(`role`);let c=r[3];await T(c.querySelector(`.d1-alertLink__label`)).toBeNull(),await t(`Trigger index fallback click and Enter activation on numeric 0 link`,async()=>{await D.click(i),await T(n.getByTestId(`index-output`).textContent).toBe(`zero-index#1`),i.focus(),await D.keyboard(`{Enter}`),await T(n.getByTestId(`index-output`).textContent).toBe(`zero-index#2`)})}},F=[`AlertLink`,`AlertLinkBasic`,`AlertLinkEventClick`,`AlertLinkExposeMethods`,`AlertLinkSlotDefault`,`AlertLinkTestProps`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
  name: 'Разделители и навигационные ссылки',
  render: () => ({
    components: { D1AlertLink },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1AlertLink label="First link" href="#first"/>
            <D1AlertLink label="Second link" href="#second"/>
            <D1AlertLink label="Third link" href="#third"/>
          </div>
          <div class="wiki-storybook-flex">
            <D1AlertLink label="Link A" href="#a" :divider="false"/>
            <D1AlertLink label="Link B" href="#b" :divider="false"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const links = canvasElement.querySelectorAll('.d1-alertLink')
    await expect(links.length).toBe(5)

    await expect(links[0]).toHaveClass('d1-alertLink--divider')
    await expect(links[1]).toHaveClass('d1-alertLink--divider')
    await expect(links[2]).toHaveClass('d1-alertLink--divider')
    await expect(links[0]).toHaveAttribute('href', '#first')

    await expect(links[3]).not.toHaveClass('d1-alertLink--divider')
    await expect(links[4]).not.toHaveClass('d1-alertLink--divider')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}}})))()}export{N as a,S as c,M as i,C as l,A as n,w as o,j as r,I as s,k as t};