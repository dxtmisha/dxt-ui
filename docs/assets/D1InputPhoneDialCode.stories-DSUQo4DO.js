import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{i as p,n as m,r as h,t as g}from"./D1InputPhoneDialCode-DCS4NNJQ.js";var _,v,y,b;function x(){return(x=e((()=>{f(),p(),_=[{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`countryList`,type:`string[]`},{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`filterMode`,type:`boolean`},{name:`highlightLengthStart`,type:`number`},{name:`iconArrowDown`,type:`IconValue<IconProps>`},{name:`labelType`,type:`string`,option:[`name`,`none`,`code`]},{name:`menuCountryAttrs`,type:`ConstrBind<MenuCountryProps>`},{name:`modelSelected`,type:`ListSelectedList`},{name:`onUpdate:modelSelected`,type:`((value: ListSelectedList) => void)`},{name:`onUpdate:selected`,type:`((value: ListSelectedList) => void)`},{name:`readonly`,type:`boolean`},{name:`showSearch`,type:`boolean`},{name:`value`,type:`string`}],v=[],y=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`string`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`string`}]},{name:`updateValue`,description:`Event for updating the value / Событие обновления значения`,properties:[{name:`value?`,type:`NumberOrStringOrBoolean | undefined`}]},{name:`window`,description:`Window event triggered on state change/ Событие окна при изменении состояния`,properties:[{name:`options`,type:`WindowEmitOptions`}]}],b={component:`InputPhoneDialCode`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{c(),u(),x(),S=new s(b.component,b.props,b.defaults,b.wikiDesign,d,o)})))()}var w=t({InputPhoneDialCode:()=>k,InputPhoneDialCodeLabelTypes:()=>j,InputPhoneDialCodeTestEvents:()=>P,InputPhoneDialCodeTestSearchAndGroups:()=>N,InputPhoneDialCodeTestStates:()=>M,InputPhoneDialCodeVModel:()=>A,__namedExportsOrder:()=>F,default:()=>O}),T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{i(),m(),C(),r(),a(),{expect:T,userEvent:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/InputPhoneDialCode`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1InputPhoneDialCode:g},setup:()=>({args:e}),template:`
      <D1InputPhoneDialCode v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-inputPhoneDialCode__button`);await T(t).toBeInTheDocument(),await T(t).toHaveAttribute(`aria-haspopup`,`listbox`)}},A={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1InputPhoneDialCode:g},setup(){return{selectedCountry:n(`US`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button
              class="wiki-storybook-button"
              type="button"
              data-testid="select-us-button"
              @click="selectedCountry = 'US'"
            >
              Select US
            </button>
            <button
              class="wiki-storybook-button"
              type="button"
              data-testid="select-vn-button"
              @click="selectedCountry = 'VN'"
            >
              Select VN
            </button>
            <button
              class="wiki-storybook-button wiki-storybook-button-warning"
              type="button"
              data-testid="clear-country-button"
              @click="selectedCountry = undefined"
            >
              Clear
            </button>
          </div>
          <D1InputPhoneDialCode
            v-model:model-selected="selectedCountry"
            label-type="code"
            :menu-country-attrs="{ list: ['US', 'VN'] }"
          />
          <div class="wiki-storybook-card" data-testid="selected-country-value">
            Selected: {{ selectedCountry ?? '—' }}
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-inputPhoneDialCode__button`),n=e.querySelector(`[data-testid="selected-country-value"]`),r=e.querySelector(`[data-testid="select-vn-button"]`),i=e.querySelector(`[data-testid="select-us-button"]`);await T(t).toBeInTheDocument(),await T(n).toHaveTextContent(`Selected: US`),await E.click(r),await D(async()=>{await T(n).toHaveTextContent(`Selected: VN`),await T(t).toHaveTextContent(`+84`)}),await E.click(i),await D(async()=>{await T(n).toHaveTextContent(`Selected: US`),await T(t).toHaveTextContent(`+1`)})}},j={name:`Режимы отображения метки (labelType)`,render:()=>({components:{D1InputPhoneDialCode:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">none</div>
            <D1InputPhoneDialCode value="US" label-type="none" :menu-country-attrs="{ list: ['US', 'VN'] }"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">code</div>
            <D1InputPhoneDialCode value="US" label-type="code" :menu-country-attrs="{ list: ['US', 'VN'] }"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">name</div>
            <D1InputPhoneDialCode value="VN" label-type="name" :menu-country-attrs="{ list: ['US', 'VN'], language: 'en' }"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-inputPhoneDialCode__button`);await T(t.length).toBe(3),await D(async()=>{await T(t[0]).not.toHaveTextContent(`+1`),await T(t[1]).toHaveTextContent(`+1`),await T(t[2]).toHaveTextContent(`Vietnam`)})}},M={name:`Тест: Отключённое состояние, readonly, одна страна, многокодовый список, стрелка и атрибуты`,render:()=>({components:{D1InputPhoneDialCode:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1InputPhoneDialCode value="US" label-type="code" disabled :country-list="['US', 'VN']"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">readonly</div>
            <D1InputPhoneDialCode value="RU" label-type="code" readonly icon-arrow-down="expand_more" :country-list="['US', 'RU']"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">single country auto-lock</div>
            <D1InputPhoneDialCode value="RU" label-type="code" icon-arrow-down="expand_more" :country-list="['RU']"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">single multi-code interactive</div>
            <D1InputPhoneDialCode value="DO" label-type="code" icon-arrow-down="expand_more" :country-list="['DO']"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">custom arrow & buttonAttrs</div>
            <D1InputPhoneDialCode
              value="VN"
              label-type="code"
              icon-arrow-down="expand_more"
              :button-attrs="{ 'data-custom': 'button-prop' }"
              :menu-country-attrs="{ list: ['US', 'VN'] }"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-inputPhoneDialCode__button`);await T(t.length).toBe(5),await T(t[0]).toBeDisabled(),await T(t[1]).toHaveTextContent(`+7`),await T(t[1]).not.toHaveTextContent(`expand_more`),await E.click(t[1]),await T(t[1]).toHaveAttribute(`aria-expanded`,`false`),await T(t[2]).toHaveTextContent(`+7`),await T(t[2]).not.toHaveTextContent(`expand_more`),await E.click(t[2]),await T(t[2]).toHaveAttribute(`aria-expanded`,`false`),await T(t[3]).not.toBeDisabled(),await T(t[3]).toHaveTextContent(`+1-809`),await T(t[3]).toHaveTextContent(`expand_more`),await T(t[4]).not.toBeDisabled(),await T(t[4]).toHaveAttribute(`data-custom`,`button-prop`),await T(t[4]).toHaveTextContent(`expand_more`)}},N={name:`Тест: Прямые свойства поиска, группы альтернативных кодов и disableFocusReturn`,render:()=>({components:{D1InputPhoneDialCode:g},setup(){return{selectedAlternative:n(`DO`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1InputPhoneDialCode
              v-model:model-selected="selectedAlternative"
              label-type="code"
              :country-list="['DO', 'US', 'VN']"
              :show-search="true"
              :filter-mode="true"
              :highlight-length-start="1"
              :disable-focus-return="false"
            />
            <D1InputPhoneDialCode
              value="US"
              label-type="code"
              :country-list="['US', 'VN']"
              :show-search="false"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="alternative-output">
            {{ selectedAlternative }}
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-inputPhoneDialCode__button`),n=e.querySelector(`[data-testid="alternative-output"]`);await T(t.length).toBe(2),await T(n).toHaveTextContent(`DO`),await E.click(t[0]),await D(async()=>{await T(document.querySelector(`[role="option"][data-value="DO-1-829"]`)).not.toBeNull()});let r=document.querySelector(`[role="option"][data-value="DO-1-829"]`);await E.click(r),await D(async()=>{await T(n).toHaveTextContent(`DO-1-829`),await T(t[0]).toHaveTextContent(`+1-829`)})}},P={name:`Тест: События и выбор из меню`,render:()=>({components:{D1InputPhoneDialCode:g},setup(){let e=n(`none`),t=n(!1),r=n(`US`);return{lastEvent:e,windowOpenState:t,selectedValue:r,onClick:(t,n)=>{e.value=`click:`+String(n?.value??``)},onUpdateSelected:e=>{r.value=String(e)},onWindow:e=>{t.value=e.open}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhoneDialCode
            :value="selectedValue"
            label-type="code"
            :menu-country-attrs="{ list: ['US', 'VN'] }"
            @click="onClick"
            @update:selected="onUpdateSelected"
            @window="onWindow"
          />
          <div class="wiki-storybook-card" data-testid="events-output">
            {{ selectedValue }} | {{ lastEvent }} | {{ windowOpenState }}
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-inputPhoneDialCode__button`),n=e.querySelector(`[data-testid="events-output"]`);await T(t).toBeInTheDocument(),await E.click(t),await D(async()=>{await T(n).toHaveTextContent(`true`),await T(document.querySelector(`[role="option"][data-value="VN"]`)).not.toBeNull()});let r=document.querySelector(`[role="option"][data-value="VN"]`);await E.click(r),await D(async()=>{await T(n).toHaveTextContent(`VN | click:VN | true`),await T(t).toHaveTextContent(`+84`)})}},F=[`InputPhoneDialCode`,`InputPhoneDialCodeVModel`,`InputPhoneDialCodeLabelTypes`,`InputPhoneDialCodeTestStates`,`InputPhoneDialCodeTestSearchAndGroups`,`InputPhoneDialCodeTestEvents`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputPhoneDialCode },
    setup: () => ({ args }),
    template: \`
      <D1InputPhoneDialCode v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>('.d1-inputPhoneDialCode__button')
    await expect(trigger).toBeInTheDocument()
    await expect(trigger).toHaveAttribute('aria-haspopup', 'listbox')
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1InputPhoneDialCode },
    setup() {
      return {
        selectedCountry: ref<ListSelectedList | undefined>('US')
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button
              class="wiki-storybook-button"
              type="button"
              data-testid="select-us-button"
              @click="selectedCountry = 'US'"
            >
              Select US
            </button>
            <button
              class="wiki-storybook-button"
              type="button"
              data-testid="select-vn-button"
              @click="selectedCountry = 'VN'"
            >
              Select VN
            </button>
            <button
              class="wiki-storybook-button wiki-storybook-button-warning"
              type="button"
              data-testid="clear-country-button"
              @click="selectedCountry = undefined"
            >
              Clear
            </button>
          </div>
          <D1InputPhoneDialCode
            v-model:model-selected="selectedCountry"
            label-type="code"
            :menu-country-attrs="{ list: ['US', 'VN'] }"
          />
          <div class="wiki-storybook-card" data-testid="selected-country-value">
            Selected: {{ selectedCountry ?? '—' }}
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>('.d1-inputPhoneDialCode__button')
    const valueDisplay = canvasElement.querySelector<HTMLElement>('[data-testid="selected-country-value"]')
    const selectVietnamButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="select-vn-button"]')
    const selectUsButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="select-us-button"]')

    await expect(trigger).toBeInTheDocument()
    await expect(valueDisplay).toHaveTextContent('Selected: US')

    await userEvent.click(selectVietnamButton!)
    await waitFor(async () => {
      await expect(valueDisplay).toHaveTextContent('Selected: VN')
      await expect(trigger).toHaveTextContent('+84')
    })

    await userEvent.click(selectUsButton!)
    await waitFor(async () => {
      await expect(valueDisplay).toHaveTextContent('Selected: US')
      await expect(trigger).toHaveTextContent('+1')
    })
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Режимы отображения метки (labelType)',
  render: () => ({
    components: { D1InputPhoneDialCode },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">none</div>
            <D1InputPhoneDialCode value="US" label-type="none" :menu-country-attrs="{ list: ['US', 'VN'] }"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">code</div>
            <D1InputPhoneDialCode value="US" label-type="code" :menu-country-attrs="{ list: ['US', 'VN'] }"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">name</div>
            <D1InputPhoneDialCode value="VN" label-type="name" :menu-country-attrs="{ list: ['US', 'VN'], language: 'en' }"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggers = canvasElement.querySelectorAll<HTMLButtonElement>('.d1-inputPhoneDialCode__button')
    await expect(triggers.length).toBe(3)
    await waitFor(async () => {
      await expect(triggers[0]).not.toHaveTextContent('+1')
      await expect(triggers[1]).toHaveTextContent('+1')
      await expect(triggers[2]).toHaveTextContent('Vietnam')
    })
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключённое состояние, readonly, одна страна, многокодовый список, стрелка и атрибуты',
  render: () => ({
    components: { D1InputPhoneDialCode },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1InputPhoneDialCode value="US" label-type="code" disabled :country-list="['US', 'VN']"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">readonly</div>
            <D1InputPhoneDialCode value="RU" label-type="code" readonly icon-arrow-down="expand_more" :country-list="['US', 'RU']"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">single country auto-lock</div>
            <D1InputPhoneDialCode value="RU" label-type="code" icon-arrow-down="expand_more" :country-list="['RU']"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">single multi-code interactive</div>
            <D1InputPhoneDialCode value="DO" label-type="code" icon-arrow-down="expand_more" :country-list="['DO']"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">custom arrow & buttonAttrs</div>
            <D1InputPhoneDialCode
              value="VN"
              label-type="code"
              icon-arrow-down="expand_more"
              :button-attrs="{ 'data-custom': 'button-prop' }"
              :menu-country-attrs="{ list: ['US', 'VN'] }"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggers = canvasElement.querySelectorAll<HTMLButtonElement>('.d1-inputPhoneDialCode__button')
    await expect(triggers.length).toBe(5)

    await expect(triggers[0]).toBeDisabled()
    await expect(triggers[1]).toHaveTextContent('+7')
    await expect(triggers[1]).not.toHaveTextContent('expand_more')
    await userEvent.click(triggers[1]!)
    await expect(triggers[1]).toHaveAttribute('aria-expanded', 'false')
    await expect(triggers[2]).toHaveTextContent('+7')
    await expect(triggers[2]).not.toHaveTextContent('expand_more')
    await userEvent.click(triggers[2]!)
    await expect(triggers[2]).toHaveAttribute('aria-expanded', 'false')
    await expect(triggers[3]).not.toBeDisabled()
    await expect(triggers[3]).toHaveTextContent('+1-809')
    await expect(triggers[3]).toHaveTextContent('expand_more')
    await expect(triggers[4]).not.toBeDisabled()
    await expect(triggers[4]).toHaveAttribute('data-custom', 'button-prop')
    await expect(triggers[4]).toHaveTextContent('expand_more')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Прямые свойства поиска, группы альтернативных кодов и disableFocusReturn',
  render: () => ({
    components: { D1InputPhoneDialCode },
    setup() {
      const selectedAlternative = ref<ListSelectedList | undefined>('DO')
      return { selectedAlternative }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1InputPhoneDialCode
              v-model:model-selected="selectedAlternative"
              label-type="code"
              :country-list="['DO', 'US', 'VN']"
              :show-search="true"
              :filter-mode="true"
              :highlight-length-start="1"
              :disable-focus-return="false"
            />
            <D1InputPhoneDialCode
              value="US"
              label-type="code"
              :country-list="['US', 'VN']"
              :show-search="false"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="alternative-output">
            {{ selectedAlternative }}
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggers = canvasElement.querySelectorAll<HTMLButtonElement>('.d1-inputPhoneDialCode__button')
    const output = canvasElement.querySelector<HTMLElement>('[data-testid="alternative-output"]')

    await expect(triggers.length).toBe(2)
    await expect(output).toHaveTextContent('DO')

    await userEvent.click(triggers[0]!)
    await waitFor(async () => {
      await expect(document.querySelector('[role="option"][data-value="DO-1-829"]')).not.toBeNull()
    })

    const alternativeOption = document.querySelector<HTMLElement>('[role="option"][data-value="DO-1-829"]')
    await userEvent.click(alternativeOption!)

    await waitFor(async () => {
      await expect(output).toHaveTextContent('DO-1-829')
      await expect(triggers[0]).toHaveTextContent('+1-829')
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События и выбор из меню',
  render: () => ({
    components: { D1InputPhoneDialCode },
    setup() {
      const lastEvent = ref<string>('none')
      const windowOpenState = ref<boolean>(false)
      const selectedValue = ref<string>('US')

      const onClick = (_event: MouseEvent, options?: EventClickValue) => {
        lastEvent.value = 'click:' + String(options?.value ?? '')
      }
      const onUpdateSelected = (value: ListSelectedList) => {
        selectedValue.value = String(value)
      }
      const onWindow = (options: WindowEmitOptions) => {
        windowOpenState.value = options.open
      }

      return {
        lastEvent,
        windowOpenState,
        selectedValue,
        onClick,
        onUpdateSelected,
        onWindow
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputPhoneDialCode
            :value="selectedValue"
            label-type="code"
            :menu-country-attrs="{ list: ['US', 'VN'] }"
            @click="onClick"
            @update:selected="onUpdateSelected"
            @window="onWindow"
          />
          <div class="wiki-storybook-card" data-testid="events-output">
            {{ selectedValue }} | {{ lastEvent }} | {{ windowOpenState }}
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>('.d1-inputPhoneDialCode__button')
    const output = canvasElement.querySelector<HTMLElement>('[data-testid="events-output"]')

    await expect(trigger).toBeInTheDocument()
    await userEvent.click(trigger!)

    await waitFor(async () => {
      await expect(output).toHaveTextContent('true')
      await expect(document.querySelector('[role="option"][data-value="VN"]')).not.toBeNull()
    })

    const vietnamOption = document.querySelector<HTMLElement>('[role="option"][data-value="VN"]')
    await userEvent.click(vietnamOption!)

    await waitFor(async () => {
      await expect(output).toHaveTextContent('VN | click:VN | true')
      await expect(trigger).toHaveTextContent('+84')
    })
  }
}`,...P.parameters?.docs?.source}}}})))()}export{I as a,A as i,k as n,S as o,j as r,C as s,w as t};