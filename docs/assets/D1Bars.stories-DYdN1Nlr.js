import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as h,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t as u}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r,t as g}from"./D1Bars-PGu0pacY.js";import{n as _,t as v}from"./D1Skeleton-Th4b0LdO.js";var y,b,x,S;function C(){return(C=e((()=>{c(),i(),y=[{name:`action`,type:`boolean`},{name:`actionBars`,type:`ConstrBind<ButtonProps>[]`},{name:`actionDescription`,type:`string | number`},{name:`actionLabel`,type:`NumberOrString`},{name:`backActionHide`,type:`boolean`},{name:`backButton`,type:`ConstrBind<ButtonProps>`},{name:`backHide`,type:`boolean`},{name:`bars`,type:`ConstrBind<ButtonProps>[]`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`iconBack`,type:`IconValue<IconProps>`},{name:`iconClose`,type:`IconValue<IconProps>`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`modelAction`,type:`boolean`},{name:`onUpdate:action`,type:`ModelUpdateHandler<boolean>`},{name:`onUpdate:modelAction`,type:`ModelUpdateHandler<boolean>`},{name:`padding`,type:`string`,option:[`sm`,`md`,`lg`,`ySm`,`yMd`,`yLg`,`none`]},{name:`paddingByIndent`,type:`boolean`},{name:`textClose`,type:`TextValue`}],b=[{name:`actionBars`,description:`Slot for displaying a list of buttons in action mode/ Слот для отображения списка кнопок в режиме действия`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`bars`,description:`Slot for displaying a list of buttons/ Слот для отображения списка кнопок`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:action`,description:`Event for updating the action mode status/ Событие обновления статуса режима действия`,properties:[{name:`value`,type:`boolean`}]},{name:`update:modelAction`,description:`Event for updating the action mode model status/ Событие обновления статуса модели режима действия`,properties:[{name:`value`,type:`boolean`}]}],S={component:`Bars`,props:y,slots:b,events:x,defaults:r,wikiDesign:l}})))()}var w;function T(){return(T=e((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,s,u)})))()}var E=t({Bars:()=>j,BarsBasic:()=>M,BarsSkeleton:()=>P,BarsSlots:()=>F,BarsTestBackAndButtons:()=>I,BarsTestModelActionAndEvents:()=>L,BarsTestNumericZero:()=>R,BarsVModel:()=>N,__namedExportsOrder:()=>z,default:()=>A}),D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{p(),m(),T(),_(),h(),a(),{expect:D,within:O,userEvent:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/Bars`,component:g,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={render:e=>({components:{D1Bars:g},setup:()=>({args:e}),template:`
      <D1Bars v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-bars`);await D(t).toBeInTheDocument()}},M={name:`Базовые`,render:()=>({components:{D1Bars:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Bars
            label="Page Title"
            description="A concise description for this page"
            :bars="[
              { icon: 'search', value: 'search' },
              { icon: 'refresh', value: 'refresh' },
              { icon: 'more_vert', value: 'more' }
            ]"
          />

          <D1Bars
            action
            action-label="2 selected"
            action-description="Choose an action to apply"
            :action-bars="[
              { icon: 'share', value: 'share' },
              { icon: 'edit', value: 'edit' },
              { icon: 'delete', value: 'delete' }
            ]"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-bars`);await D(t.length).toBe(2),await D(t[0]).not.toHaveClass(`d1-bars--action`),await D(t[0].querySelector(`.d1-bars__label`)).toHaveTextContent(`Page Title`),await D(t[0].querySelector(`.d1-bars__description`)).toHaveTextContent(`A concise description for this page`),await D(t[0].querySelector(`button[data-value="search"]`)).toBeInTheDocument(),await D(t[1]).toHaveClass(`d1-bars--action`),await D(t[1].querySelector(`.d1-bars__label`)).toHaveTextContent(`2 selected`),await D(t[1].querySelector(`.d1-bars__description`)).toHaveTextContent(`Choose an action to apply`),await D(t[1].querySelector(`button[data-value="delete"]`)).toBeInTheDocument()}},N={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Bars:g},setup(){return{isAction:n(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" data-testid="toggle-action" @click="isAction = !isAction">Toggle action ({{ isAction ? 'on' : 'off' }})</button>
          </div>
          <D1Bars
            v-model:action="isAction"
            label="Page Title"
            description="A concise description for this example"
            :bars="[
              { icon: 'search', value: 'search' },
              { icon: 'refresh', value: 'refresh' },
              { icon: 'more_vert', value: 'more' }
            ]"
            action-label="2 selected"
            action-description="Choose an action to apply"
            :action-bars="[
              { icon: 'share', value: 'share' },
              { icon: 'edit', value: 'edit' },
              { icon: 'delete', value: 'delete' }
            ]"
            style="margin-top: 8px;"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e).getByTestId(`toggle-action`),h=e.querySelector(`.d1-bars`);await D(h).not.toHaveClass(`d1-bars--action`),await D(h).toHaveAttribute(`aria-live`,`polite`),await t(`Activate action mode via toggle button`,async()=>{await k.click(n),await D(h).toHaveClass(`d1-bars--action`),await D(h?.querySelector(`.d1-bars__label`)).toHaveTextContent(`2 selected`)}),await t(`Exit action mode via back button`,async()=>{let e=h?.querySelector(`button[data-value="back"]`);await D(e).toBeInTheDocument(),e&&await k.click(e),await D(h).not.toHaveClass(`d1-bars--action`),await D(h?.querySelector(`.d1-bars__label`)).toHaveTextContent(`Page Title`)})}},P={name:`Загрузка скелетона`,render:()=>({components:{D1Bars:g,D1Skeleton:v},template:`
        
        <D1Skeleton :active="true">
          <D1Bars
            :isSkeleton="true"
            label="Page Title"
            description="A concise description for this header"
            :bars="[
              { icon: 'search', value: 'search' },
              { icon: 'refresh', value: 'refresh' },
              { icon: 'more_vert', value: 'more' }
            ]"
          />
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-bars__label`),n=e.querySelector(`.d1-bars__description`);await D(t).toBeInTheDocument(),await D(n).toBeInTheDocument(),await D(t?.className).toContain(`textVariant`),await D(n?.className).toContain(`textVariant`)}},F={name:`Использование слотов`,render:()=>({components:{D1Bars:g},setup(){return{isAction:n(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" data-testid="toggle-slots-action" @click="isAction = !isAction">Toggle action ({{ isAction ? 'on' : 'off' }})</button>
          </div>
          <D1Bars v-model:action="isAction">
            <template #default>Custom Label slot</template>
            <template #description>Custom Description slot</template>
            <template #bars>Custom Bars Slot</template>
            <template #actionBars>Custom ActionBars Slot</template>
          </D1Bars>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e).getByTestId(`toggle-slots-action`),n=e.querySelector(`.d1-bars`);await D(n).toHaveTextContent(`Custom Label slot`),await D(n).toHaveTextContent(`Custom Description slot`),await D(n).toHaveTextContent(`Custom Bars Slot`),await D(n).not.toHaveTextContent(`Custom ActionBars Slot`),await k.click(t),await D(n).toHaveClass(`d1-bars--action`),await D(n).toHaveTextContent(`Custom ActionBars Slot`),await D(n).not.toHaveTextContent(`Custom Bars Slot`)}},I={name:`Тест: Настройки кнопки «Назад», кастомные иконки и buttonAttrs`,render:()=>({components:{D1Bars:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Bars
            data-testid="bars-back-hide"
            label="Hidden Back"
            back-hide
            :bars="[{ label: 'Save', value: 'save' }]"
          />
          <D1Bars
            data-testid="bars-back-action-hide"
            action
            action-label="Hidden Action Back"
            back-action-hide
            :action-bars="[{ label: 'Confirm', value: 'confirm' }]"
          />
          <D1Bars
            data-testid="bars-custom-back"
            label="Custom Back"
            icon-back="chevron_left"
            icon-close="cancel"
            text-close="Close navigation"
            :back-button="{ label: 'Return' }"
            :button-attrs="{ disabled: true }"
            :bars="[{ icon: 'settings', value: 'settings' }]"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByTestId(`bars-back-hide`),h=t.getByTestId(`bars-back-action-hide`),p=t.getByTestId(`bars-custom-back`);await D(n.querySelector(`button[data-value="back"]`)).not.toBeInTheDocument();let a=n.querySelector(`button[data-value="save"]`);await D(a).toHaveTextContent(`Save`),await D(h.querySelector(`button[data-value="back"]`)).not.toBeInTheDocument(),await D(h.querySelector(`button[data-value="confirm"]`)).toHaveTextContent(`Confirm`);let u=p.querySelector(`button[data-value="back"]`);await D(u).toHaveTextContent(`Return`),await D(u).toHaveAttribute(`aria-label`,`Close navigation`),await D(u).toBeDisabled(),await D(p.querySelector(`button[data-value="settings"]`)).toBeDisabled()}},L={name:`Тест: modelAction, ID и события клика`,render:()=>({components:{D1Bars:g},setup(){let e=n(!1),t=n(``);return{isModelAction:e,lastEvent:t,onBarClick:(e,n)=>{t.value=`click:`+String(n?.value??``)},onBarClickLite:e=>{t.value=`clickLite:`+String(e?.value??``)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" data-testid="toggle-model-action" @click="isModelAction = !isModelAction">Toggle modelAction</button>
            <div class="wiki-storybook-card" data-testid="bars-event-output">{{ lastEvent }}</div>
          </div>
          <D1Bars
            data-testid="bars-model-action"
            v-model:model-action="isModelAction"
            label="Model Title"
            description="Model Description"
            label-id="custom-bars-label-id"
            description-id="custom-bars-desc-id"
            action-label="Model Action Active"
            :bars="[{ icon: 'thumb_up', value: 'like' }]"
            @click="onBarClick"
            @click-lite="onBarClickLite"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),h=n.getByTestId(`toggle-model-action`),p=n.getByTestId(`bars-model-action`),a=n.getByTestId(`bars-event-output`);await D(p.querySelector(`#custom-bars-label-id`)).toHaveTextContent(`Model Title`),await D(p.querySelector(`#custom-bars-desc-id`)).toHaveTextContent(`Model Description`),await t(`Toggle modelAction prop`,async()=>{await k.click(h),await D(p).toHaveClass(`d1-bars--action`),await D(p.querySelector(`#custom-bars-label-id`)).toHaveTextContent(`Model Action Active`)}),await t(`Click back button to reset modelAction and emit clickLite`,async()=>{let e=p.querySelector(`button[data-value="back"]`);e&&await k.click(e),await D(p).not.toHaveClass(`d1-bars--action`),await D(a).toHaveTextContent(`clickLite:back`)}),await t(`Click regular bar button to emit click/clickLite`,async()=>{let e=p.querySelector(`button[data-value="like"]`);e&&await k.click(e),await D(a).toHaveTextContent(`clickLite:like`)})}},R={name:`Тест: Числовое нулевое значение заголовка и описания`,render:()=>({components:{D1Bars:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Bars
            data-testid="bars-zero-normal"
            :label="0"
            :description="0"
            back-hide
          />
          <D1Bars
            data-testid="bars-zero-action"
            action
            :action-label="0"
            :action-description="0"
            back-action-hide
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByTestId(`bars-zero-normal`),h=t.getByTestId(`bars-zero-action`);await D(n.querySelector(`.d1-bars__label`)).toHaveTextContent(`0`),await D(n.querySelector(`.d1-bars__description`)).toHaveTextContent(`0`),await D(h).toHaveClass(`d1-bars--action`),await D(h).toHaveAttribute(`aria-live`,`polite`),await D(h.querySelector(`.d1-bars__label`)).toHaveTextContent(`0`),await D(h.querySelector(`.d1-bars__description`)).toHaveTextContent(`0`)}},z=[`Bars`,`BarsBasic`,`BarsVModel`,`BarsSkeleton`,`BarsSlots`,`BarsTestBackAndButtons`,`BarsTestModelActionAndEvents`,`BarsTestNumericZero`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Bars },
    setup: () => ({ args }),
    template: \`
      <D1Bars v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-bars')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Базовые',
  render: () => ({
    components: { D1Bars },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Bars
            label="Page Title"
            description="A concise description for this page"
            :bars="[
              { icon: 'search', value: 'search' },
              { icon: 'refresh', value: 'refresh' },
              { icon: 'more_vert', value: 'more' }
            ]"
          />

          <D1Bars
            action
            action-label="2 selected"
            action-description="Choose an action to apply"
            :action-bars="[
              { icon: 'share', value: 'share' },
              { icon: 'edit', value: 'edit' },
              { icon: 'delete', value: 'delete' }
            ]"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const barsList = canvasElement.querySelectorAll<HTMLElement>('.d1-bars')
    await expect(barsList.length).toBe(2)

    await expect(barsList[0]).not.toHaveClass('d1-bars--action')
    await expect(barsList[0].querySelector('.d1-bars__label')).toHaveTextContent('Page Title')
    await expect(barsList[0].querySelector('.d1-bars__description')).toHaveTextContent('A concise description for this page')
    await expect(barsList[0].querySelector('button[data-value="search"]')).toBeInTheDocument()

    await expect(barsList[1]).toHaveClass('d1-bars--action')
    await expect(barsList[1].querySelector('.d1-bars__label')).toHaveTextContent('2 selected')
    await expect(barsList[1].querySelector('.d1-bars__description')).toHaveTextContent('Choose an action to apply')
    await expect(barsList[1].querySelector('button[data-value="delete"]')).toBeInTheDocument()
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1Bars },
    setup() {
      return {
        isAction: ref(false)
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" data-testid="toggle-action" @click="isAction = !isAction">Toggle action ({{ isAction ? 'on' : 'off' }})</button>
          </div>
          <D1Bars
            v-model:action="isAction"
            label="Page Title"
            description="A concise description for this example"
            :bars="[
              { icon: 'search', value: 'search' },
              { icon: 'refresh', value: 'refresh' },
              { icon: 'more_vert', value: 'more' }
            ]"
            action-label="2 selected"
            action-description="Choose an action to apply"
            :action-bars="[
              { icon: 'share', value: 'share' },
              { icon: 'edit', value: 'edit' },
              { icon: 'delete', value: 'delete' }
            ]"
            style="margin-top: 8px;"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const toggleButton = canvas.getByTestId('toggle-action')
    const barsElement = canvasElement.querySelector<HTMLElement>('.d1-bars')

    await expect(barsElement).not.toHaveClass('d1-bars--action')
    await expect(barsElement).toHaveAttribute('aria-live', 'polite')

    await step('Activate action mode via toggle button', async () => {
      await userEvent.click(toggleButton)
      await expect(barsElement).toHaveClass('d1-bars--action')
      await expect(barsElement?.querySelector('.d1-bars__label')).toHaveTextContent('2 selected')
    })

    await step('Exit action mode via back button', async () => {
      const backButton = barsElement?.querySelector<HTMLButtonElement>('button[data-value="back"]')
      await expect(backButton).toBeInTheDocument()
      if (backButton) {
        await userEvent.click(backButton)
      }
      await expect(barsElement).not.toHaveClass('d1-bars--action')
      await expect(barsElement?.querySelector('.d1-bars__label')).toHaveTextContent('Page Title')
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка скелетона',
  render: () => ({
    components: { D1Bars, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <D1Bars
            :isSkeleton="true"
            label="Page Title"
            description="A concise description for this header"
            :bars="[
              { icon: 'search', value: 'search' },
              { icon: 'refresh', value: 'refresh' },
              { icon: 'more_vert', value: 'more' }
            ]"
          />
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const labelElement = canvasElement.querySelector<HTMLElement>('.d1-bars__label')
    const descriptionElement = canvasElement.querySelector<HTMLElement>('.d1-bars__description')

    await expect(labelElement).toBeInTheDocument()
    await expect(descriptionElement).toBeInTheDocument()
    await expect(labelElement?.className).toContain('textVariant')
    await expect(descriptionElement?.className).toContain('textVariant')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1Bars },
    setup() {
      return {
        isAction: ref(false)
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" data-testid="toggle-slots-action" @click="isAction = !isAction">Toggle action ({{ isAction ? 'on' : 'off' }})</button>
          </div>
          <D1Bars v-model:action="isAction">
            <template #default>Custom Label slot</template>
            <template #description>Custom Description slot</template>
            <template #bars>Custom Bars Slot</template>
            <template #actionBars>Custom ActionBars Slot</template>
          </D1Bars>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const toggleButton = canvas.getByTestId('toggle-slots-action')
    const barsElement = canvasElement.querySelector<HTMLElement>('.d1-bars')

    await expect(barsElement).toHaveTextContent('Custom Label slot')
    await expect(barsElement).toHaveTextContent('Custom Description slot')
    await expect(barsElement).toHaveTextContent('Custom Bars Slot')
    await expect(barsElement).not.toHaveTextContent('Custom ActionBars Slot')

    await userEvent.click(toggleButton)
    await expect(barsElement).toHaveClass('d1-bars--action')
    await expect(barsElement).toHaveTextContent('Custom ActionBars Slot')
    await expect(barsElement).not.toHaveTextContent('Custom Bars Slot')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Настройки кнопки «Назад», кастомные иконки и buttonAttrs',
  render: () => ({
    components: { D1Bars },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Bars
            data-testid="bars-back-hide"
            label="Hidden Back"
            back-hide
            :bars="[{ label: 'Save', value: 'save' }]"
          />
          <D1Bars
            data-testid="bars-back-action-hide"
            action
            action-label="Hidden Action Back"
            back-action-hide
            :action-bars="[{ label: 'Confirm', value: 'confirm' }]"
          />
          <D1Bars
            data-testid="bars-custom-back"
            label="Custom Back"
            icon-back="chevron_left"
            icon-close="cancel"
            text-close="Close navigation"
            :back-button="{ label: 'Return' }"
            :button-attrs="{ disabled: true }"
            :bars="[{ icon: 'settings', value: 'settings' }]"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const backHideBars = canvas.getByTestId('bars-back-hide')
    const backActionHideBars = canvas.getByTestId('bars-back-action-hide')
    const customBackBars = canvas.getByTestId('bars-custom-back')

    await expect(backHideBars.querySelector('button[data-value="back"]')).not.toBeInTheDocument()
    const saveButton = backHideBars.querySelector<HTMLButtonElement>('button[data-value="save"]')
    await expect(saveButton).toHaveTextContent('Save')

    await expect(backActionHideBars.querySelector('button[data-value="back"]')).not.toBeInTheDocument()
    await expect(backActionHideBars.querySelector('button[data-value="confirm"]')).toHaveTextContent('Confirm')

    const customBackButton = customBackBars.querySelector<HTMLButtonElement>('button[data-value="back"]')
    await expect(customBackButton).toHaveTextContent('Return')
    await expect(customBackButton).toHaveAttribute('aria-label', 'Close navigation')
    await expect(customBackButton).toBeDisabled()
    await expect(customBackBars.querySelector('button[data-value="settings"]')).toBeDisabled()
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: modelAction, ID и события клика',
  render: () => ({
    components: { D1Bars },
    setup() {
      const isModelAction = ref(false)
      const lastEvent = ref('')
      const onBarClick = (_event: MouseEvent, value?: EventClickValue) => {
        lastEvent.value = 'click:' + String(value?.value ?? '')
      }
      const onBarClickLite = (value?: EventClickValue) => {
        lastEvent.value = 'clickLite:' + String(value?.value ?? '')
      }
      return {
        isModelAction,
        lastEvent,
        onBarClick,
        onBarClickLite
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" data-testid="toggle-model-action" @click="isModelAction = !isModelAction">Toggle modelAction</button>
            <div class="wiki-storybook-card" data-testid="bars-event-output">{{ lastEvent }}</div>
          </div>
          <D1Bars
            data-testid="bars-model-action"
            v-model:model-action="isModelAction"
            label="Model Title"
            description="Model Description"
            label-id="custom-bars-label-id"
            description-id="custom-bars-desc-id"
            action-label="Model Action Active"
            :bars="[{ icon: 'thumb_up', value: 'like' }]"
            @click="onBarClick"
            @click-lite="onBarClickLite"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const toggleButton = canvas.getByTestId('toggle-model-action')
    const barsElement = canvas.getByTestId('bars-model-action')
    const eventOutput = canvas.getByTestId('bars-event-output')

    await expect(barsElement.querySelector('#custom-bars-label-id')).toHaveTextContent('Model Title')
    await expect(barsElement.querySelector('#custom-bars-desc-id')).toHaveTextContent('Model Description')

    await step('Toggle modelAction prop', async () => {
      await userEvent.click(toggleButton)
      await expect(barsElement).toHaveClass('d1-bars--action')
      await expect(barsElement.querySelector('#custom-bars-label-id')).toHaveTextContent('Model Action Active')
    })

    await step('Click back button to reset modelAction and emit clickLite', async () => {
      const backButton = barsElement.querySelector<HTMLButtonElement>('button[data-value="back"]')
      if (backButton) {
        await userEvent.click(backButton)
      }
      await expect(barsElement).not.toHaveClass('d1-bars--action')
      await expect(eventOutput).toHaveTextContent('clickLite:back')
    })

    await step('Click regular bar button to emit click/clickLite', async () => {
      const likeButton = barsElement.querySelector<HTMLButtonElement>('button[data-value="like"]')
      if (likeButton) {
        await userEvent.click(likeButton)
      }
      await expect(eventOutput).toHaveTextContent('clickLite:like')
    })
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Числовое нулевое значение заголовка и описания',
  render: () => ({
    components: { D1Bars },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Bars
            data-testid="bars-zero-normal"
            :label="0"
            :description="0"
            back-hide
          />
          <D1Bars
            data-testid="bars-zero-action"
            action
            :action-label="0"
            :action-description="0"
            back-action-hide
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const normalBars = canvas.getByTestId('bars-zero-normal')
    const actionBars = canvas.getByTestId('bars-zero-action')

    await expect(normalBars.querySelector('.d1-bars__label')).toHaveTextContent('0')
    await expect(normalBars.querySelector('.d1-bars__description')).toHaveTextContent('0')

    await expect(actionBars).toHaveClass('d1-bars--action')
    await expect(actionBars).toHaveAttribute('aria-live', 'polite')
    await expect(actionBars.querySelector('.d1-bars__label')).toHaveTextContent('0')
    await expect(actionBars.querySelector('.d1-bars__description')).toHaveTextContent('0')
  }
}`,...R.parameters?.docs?.source}}}})))()}export{N as a,w as c,F as i,T as l,M as n,E as o,P as r,B as s,j as t};