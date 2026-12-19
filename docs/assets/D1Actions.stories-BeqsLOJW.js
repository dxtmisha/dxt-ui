import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{i as p,n as m,r as h,t as g}from"./D1Actions-7B9bCKCh.js";import{n as _,t as v}from"./D1Button-DbGFmBiT.js";var y,b,x,S;function C(){return(C=e((()=>{f(),p(),y=[{name:`align`,type:`string`,option:[`none`,`center`,`left`,`right`,`block`,`auto`]},{name:`area`,type:`string`},{name:`ariaLabel`,type:`string`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonSecondaryAttrs`,type:`ConstrBind<ButtonProps>`},{name:`flexible`,type:`string`,option:[`adaptiveSm`,`adaptiveMd`,`adaptiveLg`,`adaptiveXl`,`adaptive2xl`,`containerSm`,`containerMd`,`containerLg`,`containerXl`,`container2xl`]},{name:`list`,type:`ConstrBind<ButtonProps>[]`},{name:`listSecondary`,type:`ConstrBind<ButtonProps>[]`},{name:`padding`,type:`string`,option:[`none`,`sm`,`md`,`lg`,`ySm`,`yMd`,`yLg`]},{name:`paddingByIndent`,type:`boolean`},{name:`role`,type:`string`},{name:`textActions`,type:`TextValue`},{name:`wrap`,type:`boolean`}],b=[{name:`default`,description:`Slot for the main list of actions / Слот для основного списка действий`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`secondary`,description:`Slot for the secondary list of actions / Слот для вторичного списка действий`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]}],S={component:`Actions`,props:y,slots:b,events:x,defaults:h,wikiDesign:l}})))()}var w;function T(){return(T=e((()=>{c(),u(),C(),w=new s(S.component,S.props,S.defaults,S.wikiDesign,d,o)})))()}var E=t({Actions:()=>j,ActionsAlign:()=>N,ActionsButtonAttrs:()=>P,ActionsEventClick:()=>I,ActionsList:()=>M,ActionsSlots:()=>F,ActionsTestAccessibility:()=>V,ActionsTestAlignments:()=>L,ActionsTestButtonStates:()=>z,ActionsTestEmptyAndMixed:()=>B,ActionsTestWrapping:()=>R,__namedExportsOrder:()=>H,default:()=>A}),D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{i(),m(),T(),_(),r(),a(),{expect:D,within:O,userEvent:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/Actions`,component:g,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={render:e=>({components:{D1Actions:g},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen">
      <D1Actions v-bind="args"/>
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-actions`);await D(t).toBeInTheDocument()}},M={name:`Основной и вторичный списки`,render:()=>({components:{D1Actions:g},setup(){return{list:[{label:`Cancel`,value:`cancel`},{label:`Apply`,selected:!0,value:`apply`}],listSecondary:[{label:`Delete`,icon:`delete`,value:`delete`}]}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Primary + Secondary List</div>
            <D1Actions :list="list" :listSecondary="listSecondary"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Primary List Only</div>
            <D1Actions :list="list"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-actions`);await D(t.length).toBe(2);let n=t[0],r=n.querySelectorAll(`.d1-actions__item`);await D(r.length).toBe(3);let i=n.querySelector(`.d1-actions__spacer`);await D(i).toBeInTheDocument();let a=t[1].querySelectorAll(`.d1-actions__item`);await D(a.length).toBe(2)}},N={name:`Варианты выравнивания`,render:()=>({components:{D1Actions:g},setup(){return{list:[{label:`Cancel`,value:`cancel`},{label:`Apply`,selected:!0,value:`apply`}],listSecondary:[{label:`Delete`,icon:`delete`,value:`delete`}]}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: right (default)</div>
            <D1Actions :list="list" :listSecondary="listSecondary" align="right"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: left</div>
            <D1Actions :list="list" :listSecondary="listSecondary" align="left"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: center</div>
            <D1Actions :list="list" align="center"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: block</div>
            <D1Actions :list="list" align="block"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: auto</div>
            <D1Actions :list="list" align="auto"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-actions`);await D(t.length).toBe(5),await D(t[0]).toHaveClass(`d1-actions--align--right`),await D(t[1]).toHaveClass(`d1-actions--align--left`),await D(t[2]).toHaveClass(`d1-actions--align--center`),await D(t[3]).toHaveClass(`d1-actions--align--block`),await D(t[4]).toHaveClass(`d1-actions--align--auto`)}},P={name:`Общие атрибуты кнопок`,render:()=>({components:{D1Actions:g},setup(){return{list:[{label:`Draft`,value:`draft`},{label:`Publish`,value:`publish`}],listSecondary:[{label:`Discard`,value:`discard`}]}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Custom buttonAttrs & buttonSecondaryAttrs</div>
            <D1Actions
              :list="list"
              :listSecondary="listSecondary"
              :buttonAttrs="{ inverse: true }"
              :buttonSecondaryAttrs="{ iconTrailing: 'arrow_forward' }"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-actions`);await D(t).toBeInTheDocument();let n=t?.querySelectorAll(`.d1-actions__item`);await D(n?.length).toBe(3)}},F={name:`Кастомный контент через слоты`,render:()=>({components:{D1Actions:g,D1Button:v},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Slots: default & secondary</div>
            <D1Actions>
              <template #secondary>
                <D1Button label="Secondary Slot Action" icon="delete"/>
              </template>
              <template #default>
                <D1Button label="Cancel"/>
                <D1Button label="Confirm" selected/>
              </template>
            </D1Actions>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-actions`);await D(t).toBeInTheDocument();let n=t?.querySelector(`.d1-actions__spacer`);await D(n).toBeInTheDocument();let r=t?.querySelectorAll(`button`);await D(r?.length).toBe(3)}},I={name:`Обработка события клика`,render:()=>({components:{D1Actions:g},setup(){let e=n(`none`),t=n([]),r=e=>{t.value=[...t.value,e]};return{lastEvent:e,clickTrace:t,list:[{label:`Cancel`,value:`cancel`},{label:`Apply`,selected:!0,value:`apply`,onClick:()=>r(`item`)}],buttonAttrs:{onClick:()=>r(`buttonAttrs`)},onClick:(t,n)=>{r(`emit`),e.value=`click:`+String(n?.value??``)},onClickLite:t=>{e.value=e.value+`|clickLite:`+String(t?.value??``)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">Last Event: {{ lastEvent }} | Trace: {{ clickTrace.join(' + ') || 'none' }}</div>
          <D1Actions
            :list="list"
            :buttonAttrs="buttonAttrs"
            @click="onClick"
            @clickLite="onClickLite"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`.wiki-storybook-card`);await D(n).toBeInTheDocument(),await D(n?.textContent).toContain(`Last Event: none`);let r=O(e);await t(`Click Apply button and track click, clickLite, and composed handlers`,async()=>{let e=r.getByRole(`button`,{name:`Apply`});await k.click(e),await D(n?.textContent).toContain(`click:apply|clickLite:apply`),await D(n?.textContent).toContain(`emit + buttonAttrs + item`)}),await t(`Click Cancel button and track event payload`,async()=>{let e=r.getByRole(`button`,{name:`Cancel`});await k.click(e),await D(n?.textContent).toContain(`click:cancel|clickLite:cancel`)})}},L={name:`Тест: Все варианты выравнивания`,render:()=>({components:{D1Actions:g},setup(){return{list:[{label:`Item 1`,value:`1`},{label:`Item 2`,value:`2`}],listSecondary:[{label:`Secondary`,value:`sec`}]}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: none</div>
            <D1Actions :list="list" :listSecondary="listSecondary" align="none"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: left</div>
            <D1Actions :list="list" :listSecondary="listSecondary" align="left"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: right</div>
            <D1Actions :list="list" :listSecondary="listSecondary" align="right"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: center</div>
            <D1Actions :list="list" align="center"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: block</div>
            <D1Actions :list="list" align="block"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: auto</div>
            <D1Actions :list="list" align="auto"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-actions`);await D(t.length).toBe(6),await D(t[0]).toHaveClass(`d1-actions--align--none`),await D(t[1]).toHaveClass(`d1-actions--align--left`),await D(t[2]).toHaveClass(`d1-actions--align--right`),await D(t[3]).toHaveClass(`d1-actions--align--center`),await D(t[4]).toHaveClass(`d1-actions--align--block`),await D(t[5]).toHaveClass(`d1-actions--align--auto`)}},R={name:`Тест: Перенос строк (wrap и nowrap)`,render:()=>({components:{D1Actions:g},setup(){return{manyItems:[{label:`Action 1`,value:`1`},{label:`Action 2`,value:`2`},{label:`Action 3`,value:`3`},{label:`Action 4`,value:`4`},{label:`Action 5`,value:`5`},{label:`Action 6`,value:`6`}]}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">wrap: true</div>
            <D1Actions :list="manyItems" wrap/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">wrap: false</div>
            <D1Actions :list="manyItems" :wrap="false"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-actions`);await D(t.length).toBe(2),await D(t[0]).toHaveClass(`d1-actions--wrap`),await D(t[1]).not.toHaveClass(`d1-actions--wrap`)}},z={name:`Тест: Состояния кнопок и иконки`,render:()=>({components:{D1Actions:g},setup(){return{stateItems:[{label:`Disabled`,disabled:!0,value:`disabled`},{label:`Loading`,loading:!0,value:`loading`},{label:`With Icon`,icon:`download`,value:`icon`},{label:`Selected`,selected:!0,value:`selected`},{label:0,value:0}]}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Rich Button States</div>
            <D1Actions :list="stateItems"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-actions`);await D(t).toBeInTheDocument();let n=t?.querySelectorAll(`.d1-actions__item`);await D(n?.length).toBe(5),n&&n.length>=5&&(await D(n[0]).toBeDisabled(),await D(n[1]).toHaveAttribute(`aria-disabled`,`true`),await D(n[1].querySelector(`[class*="__loading"]`)).toBeTruthy(),await D(n[2]).toHaveAttribute(`data-value`,`icon`),await D(n[2].textContent).toContain(`With Icon`),await D(n[3]).toHaveAttribute(`data-value`,`selected`),await D(n[3].textContent).toContain(`Selected`),await D(n[4]).toHaveAttribute(`data-value`,`0`),await D(n[4].textContent).toContain(`0`))}},B={name:`Тест: Пустые списки, одиночные списки и смешанные слоты`,render:()=>({components:{D1Actions:g,D1Button:v},setup(){return{list:[{label:`Data Action`,value:`data`}],listSecondary:[{label:`Secondary Data`,value:`sec`}]}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Empty Layout (Spacer Only)</div>
            <D1Actions/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Secondary Only</div>
            <D1Actions :listSecondary="listSecondary"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">List + Slot Mixed</div>
            <D1Actions :list="list">
              <template #default>
                <D1Button label="Slotted Action"/>
              </template>
            </D1Actions>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-actions`);await D(t.length).toBe(3);let n=t[0].querySelector(`.d1-actions__spacer`);await D(n).toBeInTheDocument(),D(t[0].querySelectorAll(`.d1-actions__item`).length).toBe(0),D(t[1].querySelectorAll(`.d1-actions__item`).length).toBe(1);let r=t[2].querySelectorAll(`button`);await D(r.length).toBe(2)}},V={name:`Тест: ARIA role, ariaLabel, textActions и area`,render:()=>({components:{D1Actions:g},setup(){return{list:[{label:`Confirm`,selected:!0,value:`confirm`}]}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Default aria-label</div>
            <D1Actions :list="list" area="dialog-footer"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">role + ariaLabel</div>
            <D1Actions :list="list" role="toolbar" ariaLabel="Document Actions"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">textActions fallback</div>
            <D1Actions :list="list" textActions="Custom Landmark"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-actions`);await D(t.length).toBe(3),await D(t[0]).toHaveAttribute(`aria-label`,`Actions`),await D(t[1]).toHaveAttribute(`role`,`toolbar`),await D(t[1]).toHaveAttribute(`aria-label`,`Document Actions`),await D(t[2]).toHaveAttribute(`aria-label`,`Custom Landmark`)}},H=[`Actions`,`ActionsList`,`ActionsAlign`,`ActionsButtonAttrs`,`ActionsSlots`,`ActionsEventClick`,`ActionsTestAlignments`,`ActionsTestWrapping`,`ActionsTestButtonStates`,`ActionsTestEmptyAndMixed`,`ActionsTestAccessibility`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Actions },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen">
      <D1Actions v-bind="args"/>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-actions')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Основной и вторичный списки',
  render: () => ({
    components: { D1Actions },
    setup() {
      const list = [
        { label: 'Cancel', value: 'cancel' },
        { label: 'Apply', selected: true, value: 'apply' }
      ]
      const listSecondary = [
        { label: 'Delete', icon: 'delete', value: 'delete' }
      ]
      return { list, listSecondary }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Primary + Secondary List</div>
            <D1Actions :list="list" :listSecondary="listSecondary"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Primary List Only</div>
            <D1Actions :list="list"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-actions')
    await expect(items.length).toBe(2)

    const firstActions = items[0]
    const firstButtons = firstActions.querySelectorAll('.d1-actions__item')
    await expect(firstButtons.length).toBe(3)

    const spacer = firstActions.querySelector('.d1-actions__spacer')
    await expect(spacer).toBeInTheDocument()

    const secondActions = items[1]
    const secondButtons = secondActions.querySelectorAll('.d1-actions__item')
    await expect(secondButtons.length).toBe(2)
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Варианты выравнивания',
  render: () => ({
    components: { D1Actions },
    setup() {
      const list = [
        { label: 'Cancel', value: 'cancel' },
        { label: 'Apply', selected: true, value: 'apply' }
      ]
      const listSecondary = [
        { label: 'Delete', icon: 'delete', value: 'delete' }
      ]
      return { list, listSecondary }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: right (default)</div>
            <D1Actions :list="list" :listSecondary="listSecondary" align="right"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: left</div>
            <D1Actions :list="list" :listSecondary="listSecondary" align="left"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: center</div>
            <D1Actions :list="list" align="center"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: block</div>
            <D1Actions :list="list" align="block"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: auto</div>
            <D1Actions :list="list" align="auto"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-actions')
    await expect(items.length).toBe(5)

    await expect(items[0]).toHaveClass('d1-actions--align--right')
    await expect(items[1]).toHaveClass('d1-actions--align--left')
    await expect(items[2]).toHaveClass('d1-actions--align--center')
    await expect(items[3]).toHaveClass('d1-actions--align--block')
    await expect(items[4]).toHaveClass('d1-actions--align--auto')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Общие атрибуты кнопок',
  render: () => ({
    components: { D1Actions },
    setup() {
      const list = [
        { label: 'Draft', value: 'draft' },
        { label: 'Publish', value: 'publish' }
      ]
      const listSecondary = [
        { label: 'Discard', value: 'discard' }
      ]
      return { list, listSecondary }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Custom buttonAttrs & buttonSecondaryAttrs</div>
            <D1Actions
              :list="list"
              :listSecondary="listSecondary"
              :buttonAttrs="{ inverse: true }"
              :buttonSecondaryAttrs="{ iconTrailing: 'arrow_forward' }"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const actionsElement = canvasElement.querySelector('.d1-actions')
    await expect(actionsElement).toBeInTheDocument()

    const buttons = actionsElement?.querySelectorAll('.d1-actions__item')
    await expect(buttons?.length).toBe(3)
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Кастомный контент через слоты',
  render: () => ({
    components: { D1Actions, D1Button },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Slots: default & secondary</div>
            <D1Actions>
              <template #secondary>
                <D1Button label="Secondary Slot Action" icon="delete"/>
              </template>
              <template #default>
                <D1Button label="Cancel"/>
                <D1Button label="Confirm" selected/>
              </template>
            </D1Actions>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const actionsElement = canvasElement.querySelector('.d1-actions')
    await expect(actionsElement).toBeInTheDocument()

    const spacer = actionsElement?.querySelector('.d1-actions__spacer')
    await expect(spacer).toBeInTheDocument()

    const buttons = actionsElement?.querySelectorAll('button')
    await expect(buttons?.length).toBe(3)
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Обработка события клика',
  render: () => ({
    components: { D1Actions },
    setup() {
      const lastEvent = ref('none')
      const clickTrace = ref<string[]>([])
      const pushTrace = (source: string) => {
        clickTrace.value = [...clickTrace.value, source]
      }
      const list = [
        { label: 'Cancel', value: 'cancel' },
        { label: 'Apply', selected: true, value: 'apply', onClick: () => pushTrace('item') }
      ]
      const buttonAttrs = {
        onClick: () => pushTrace('buttonAttrs')
      }
      const onClick = (_event: MouseEvent, value: EventClickValue) => {
        pushTrace('emit')
        lastEvent.value = 'click:' + String(value?.value ?? '')
      }
      const onClickLite = (value: EventClickValue) => {
        lastEvent.value = lastEvent.value + '|clickLite:' + String(value?.value ?? '')
      }
      return { lastEvent, clickTrace, list, buttonAttrs, onClick, onClickLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">Last Event: {{ lastEvent }} | Trace: {{ clickTrace.join(' + ') || 'none' }}</div>
          <D1Actions
            :list="list"
            :buttonAttrs="buttonAttrs"
            @click="onClick"
            @clickLite="onClickLite"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const eventCard = canvasElement.querySelector('.wiki-storybook-card')
    await expect(eventCard).toBeInTheDocument()
    await expect(eventCard?.textContent).toContain('Last Event: none')

    const canvas = within(canvasElement)
    await step('Click Apply button and track click, clickLite, and composed handlers', async () => {
      const applyButton = canvas.getByRole('button', { name: 'Apply' })
      await userEvent.click(applyButton)
      await expect(eventCard?.textContent).toContain('click:apply|clickLite:apply')
      await expect(eventCard?.textContent).toContain('emit + buttonAttrs + item')
    })

    await step('Click Cancel button and track event payload', async () => {
      const cancelButton = canvas.getByRole('button', { name: 'Cancel' })
      await userEvent.click(cancelButton)
      await expect(eventCard?.textContent).toContain('click:cancel|clickLite:cancel')
    })
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Все варианты выравнивания',
  render: () => ({
    components: { D1Actions },
    setup() {
      const list = [{ label: 'Item 1', value: '1' }, { label: 'Item 2', value: '2' }]
      const listSecondary = [{ label: 'Secondary', value: 'sec' }]
      return { list, listSecondary }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: none</div>
            <D1Actions :list="list" :listSecondary="listSecondary" align="none"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: left</div>
            <D1Actions :list="list" :listSecondary="listSecondary" align="left"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: right</div>
            <D1Actions :list="list" :listSecondary="listSecondary" align="right"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: center</div>
            <D1Actions :list="list" align="center"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: block</div>
            <D1Actions :list="list" align="block"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">align: auto</div>
            <D1Actions :list="list" align="auto"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-actions')
    await expect(items.length).toBe(6)

    await expect(items[0]).toHaveClass('d1-actions--align--none')
    await expect(items[1]).toHaveClass('d1-actions--align--left')
    await expect(items[2]).toHaveClass('d1-actions--align--right')
    await expect(items[3]).toHaveClass('d1-actions--align--center')
    await expect(items[4]).toHaveClass('d1-actions--align--block')
    await expect(items[5]).toHaveClass('d1-actions--align--auto')
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Перенос строк (wrap и nowrap)',
  render: () => ({
    components: { D1Actions },
    setup() {
      const manyItems = [
        { label: 'Action 1', value: '1' },
        { label: 'Action 2', value: '2' },
        { label: 'Action 3', value: '3' },
        { label: 'Action 4', value: '4' },
        { label: 'Action 5', value: '5' },
        { label: 'Action 6', value: '6' }
      ]
      return { manyItems }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">wrap: true</div>
            <D1Actions :list="manyItems" wrap/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">wrap: false</div>
            <D1Actions :list="manyItems" :wrap="false"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-actions')
    await expect(items.length).toBe(2)

    await expect(items[0]).toHaveClass('d1-actions--wrap')
    await expect(items[1]).not.toHaveClass('d1-actions--wrap')
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния кнопок и иконки',
  render: () => ({
    components: { D1Actions },
    setup() {
      const stateItems = [
        { label: 'Disabled', disabled: true, value: 'disabled' },
        { label: 'Loading', loading: true, value: 'loading' },
        { label: 'With Icon', icon: 'download', value: 'icon' },
        { label: 'Selected', selected: true, value: 'selected' },
        { label: 0, value: 0 }
      ]
      return { stateItems }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Rich Button States</div>
            <D1Actions :list="stateItems"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const actionsElement = canvasElement.querySelector('.d1-actions')
    await expect(actionsElement).toBeInTheDocument()

    const buttons = actionsElement?.querySelectorAll('.d1-actions__item')
    await expect(buttons?.length).toBe(5)

    if (buttons && buttons.length >= 5) {
      await expect(buttons[0]).toBeDisabled()
      await expect(buttons[1]).toHaveAttribute('aria-disabled', 'true')
      await expect(buttons[1].querySelector('[class*="__loading"]')).toBeTruthy()
      await expect(buttons[2]).toHaveAttribute('data-value', 'icon')
      await expect(buttons[2].textContent).toContain('With Icon')
      await expect(buttons[3]).toHaveAttribute('data-value', 'selected')
      await expect(buttons[3].textContent).toContain('Selected')
      await expect(buttons[4]).toHaveAttribute('data-value', '0')
      await expect(buttons[4].textContent).toContain('0')
    }
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пустые списки, одиночные списки и смешанные слоты',
  render: () => ({
    components: { D1Actions, D1Button },
    setup() {
      const list = [{ label: 'Data Action', value: 'data' }]
      const listSecondary = [{ label: 'Secondary Data', value: 'sec' }]
      return { list, listSecondary }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Empty Layout (Spacer Only)</div>
            <D1Actions/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Secondary Only</div>
            <D1Actions :listSecondary="listSecondary"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">List + Slot Mixed</div>
            <D1Actions :list="list">
              <template #default>
                <D1Button label="Slotted Action"/>
              </template>
            </D1Actions>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-actions')
    await expect(items.length).toBe(3)

    // 1. Empty layout renders spacer
    const emptySpacer = items[0].querySelector('.d1-actions__spacer')
    await expect(emptySpacer).toBeInTheDocument()
    expect(items[0].querySelectorAll('.d1-actions__item').length).toBe(0)

    // 2. Secondary only
    expect(items[1].querySelectorAll('.d1-actions__item').length).toBe(1)

    // 3. Mixed data list + slotted button
    const mixedButtons = items[2].querySelectorAll('button')
    await expect(mixedButtons.length).toBe(2)
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Тест: ARIA role, ariaLabel, textActions и area',
  render: () => ({
    components: { D1Actions },
    setup() {
      const list = [{ label: 'Confirm', selected: true, value: 'confirm' }]
      return { list }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">Default aria-label</div>
            <D1Actions :list="list" area="dialog-footer"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">role + ariaLabel</div>
            <D1Actions :list="list" role="toolbar" ariaLabel="Document Actions"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label">textActions fallback</div>
            <D1Actions :list="list" textActions="Custom Landmark"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-actions')
    await expect(items.length).toBe(3)

    await expect(items[0]).toHaveAttribute('aria-label', 'Actions')
    await expect(items[1]).toHaveAttribute('role', 'toolbar')
    await expect(items[1]).toHaveAttribute('aria-label', 'Document Actions')
    await expect(items[2]).toHaveAttribute('aria-label', 'Custom Landmark')
  }
}`,...V.parameters?.docs?.source}}}})))()}export{M as a,U as c,I as i,w as l,N as n,F as o,P as r,E as s,j as t,T as u};