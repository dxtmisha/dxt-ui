import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as r,bi as h,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t as c}from"./wiki-_4Is9OVk.js";import{n as p,t as m}from"./D1Skeleton-D8JGZ40E.js";import{i,n as g,r as _,t as v}from"./D1Quantity-Ch1bxpoE.js";var y,b,x,S;function C(){return(C=e((()=>{c(),i(),y=[{name:`alwaysOpen`,type:`boolean`},{name:`ariaLabel`,type:`string`},{name:`block`,type:`boolean`},{name:`buttonAddAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonDecrementAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonIncrementAttrs`,type:`ConstrBind<ButtonProps>`},{name:`disabled`,type:`boolean`},{name:`editable`,type:`boolean`},{name:`formattedNumberAttrs`,type:`ConstrBind<FormattedNumberPropsBasic>`},{name:`iconAdd`,type:`IconValue<IconProps>`},{name:`iconDecrement`,type:`IconValue<IconProps>`},{name:`iconDelete`,type:`IconValue<IconProps>`},{name:`iconIncrement`,type:`IconValue<IconProps>`},{name:`inputAttrs`,type:`ConstrBind`},{name:`inputMode`,type:`string`,option:[`none`,`text`,`tel`,`url`,`email`,`numeric`,`decimal`,`search`]},{name:`isSkeleton`,type:`boolean`},{name:`labelHide`,type:`boolean`},{name:`language`,type:`string`},{name:`maskAttrs`,type:`ConstrBind<MaskProps>`},{name:`max`,type:`NumberOrString`},{name:`min`,type:`NumberOrString`},{name:`modelValue`,type:`NumberOrString`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<number>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<number>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`prefix`,type:`string`},{name:`readonly`,type:`boolean`},{name:`removable`,type:`boolean`},{name:`roundedFull`,type:`boolean`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`step`,type:`NumberOrString`},{name:`suffix`,type:`string`},{name:`textAddToCart`,type:`TextValue`},{name:`textDecrement`,type:`TextValue`},{name:`textDelete`,type:`TextValue`},{name:`textIncrement`,type:`TextValue`},{name:`textQuantity`,type:`TextValue`},{name:`unit`,type:`string`},{name:`value`,type:`NumberOrString`}],b=[{name:`add`,description:`Replaces the collapsed add-to-cart button / Заменяет свёрнутую кнопку добавления в корзину`,properties:[{name:`props`,type:`(QuantitySlotData) | undefined`}]},{name:`decrement`,description:`Replaces the decrement/delete button / Заменяет кнопку уменьшения/удаления`,properties:[{name:`props`,type:`(QuantitySlotData) | undefined`}]},{name:`default`,description:`Additional content appended to the root / Дополнительное содержимое в корневом элементе`,properties:[{name:`props`,type:`(QuantitySlotData) | undefined`}]},{name:`increment`,description:`Replaces the increment button / Заменяет кнопку увеличения`,properties:[{name:`props`,type:`(QuantitySlotData) | undefined`}]},{name:`prefix`,description:`Replaces the prefix element / Заменяет префикс`,properties:[{name:`props`,type:`(QuantitySlotData) | undefined`}]},{name:`suffix`,description:`Replaces the suffix element / Заменяет суффикс`,properties:[{name:`props`,type:`(QuantitySlotData) | undefined`}]},{name:`value`,description:`Replaces the non-editable value display / Заменяет отображение значения в нередактируемом режиме`,properties:[{name:`props`,type:`(QuantitySlotData) | undefined`}]}],x=[{name:`add`,description:`Emitted when the quantity transitions from zero to positive / Испускается при переходе количества из нуля в положительное`,properties:[{name:`value`,type:`number`},{name:`data`,type:`QuantityEventData`}]},{name:`change`,description:`Emitted on any committed quantity change / Испускается при любом изменении количества`,properties:[{name:`value`,type:`number`},{name:`data`,type:`QuantityEventData`}]},{name:`decrement`,description:`Emitted when the quantity is decremented / Испускается при уменьшении количества`,properties:[{name:`value`,type:`number`},{name:`data`,type:`QuantityEventData`}]},{name:`increment`,description:`Emitted when the quantity is incremented / Испускается при увеличении количества`,properties:[{name:`value`,type:`number`},{name:`data`,type:`QuantityEventData`}]},{name:`remove`,description:`Emitted when the quantity drops to zero / Испускается при сбросе количества в ноль`,properties:[{name:`value`,type:`number`},{name:`data`,type:`QuantityEventData`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`number`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`number`}]}],S={component:`Quantity`,props:y,slots:b,events:x,defaults:_,wikiDesign:u}})))()}var w;function T(){return(T=e((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,l,s)})))()}var E=t({Quantity:()=>M,QuantityAlwaysOpen:()=>P,QuantityDecimal:()=>N,QuantityEditable:()=>F,QuantityEvents:()=>L,QuantityMethods:()=>R,QuantitySlots:()=>I,QuantityTestSkeleton:()=>B,QuantityTestStates:()=>z,__namedExportsOrder:()=>V,default:()=>j}),D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{a(),g(),T(),p(),r(),h(),{expect:D,within:O,userEvent:k,waitFor:A}=__STORYBOOK_MODULE_TEST__,j={title:`Ui/Quantity`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},M={render:e=>({components:{D1Quantity:v},setup:()=>({args:e}),template:`
      <D1Quantity v-bind="args" language="en-US"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-quantity`);await D(t).toBeInTheDocument();let n=e.querySelector(`.d1-quantity__add`);await D(n).not.toBeNull(),await k.click(n),await A(async()=>{await D(e.querySelector(`.d1-quantity__value`)).toHaveTextContent(`1`),await D(e.querySelector(`.d1-quantity--remove`)).not.toBeNull()});let r=e.querySelector(`.d1-quantity__increment`);await k.click(r),await A(async()=>{await D(e.querySelector(`.d1-quantity__value`)).toHaveTextContent(`2`)});let h=e.querySelector(`.d1-quantity__decrement`);await k.click(h),await A(async()=>{await D(e.querySelector(`.d1-quantity__value`)).toHaveTextContent(`1`)}),await k.click(e.querySelector(`.d1-quantity__decrement`)),await A(async()=>{await D(e.querySelector(`.d1-quantity__add`)).not.toBeNull()})}},N={name:`Весовые и дробные шаги`,render:()=>({components:{D1Quantity:v},setup(){return{weight:n(0)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Quantity
            v-model="weight"
            :min="0.5"
            :step="0.1"
            :max="1"
            prefix="~"
            suffix="kg"
            language="en-US"
            data-testid="decimal"
          />
          <div class="wiki-storybook-card" data-testid="decimal-output">{{ weight }}</div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=n.getByTestId(`decimal`),h=n.getByTestId(`decimal-output`);await t(`Add initial minimum weight 0.5 kg`,async()=>{let e=r.querySelector(`.d1-quantity__add`);await k.click(e),await A(async()=>{await D(h).toHaveTextContent(`0.5`),await D(r.querySelector(`.d1-quantity__prefix`)).toHaveTextContent(`~`),await D(r.querySelector(`.d1-quantity__suffix`)).toHaveTextContent(`kg`)})}),await t(`Increment with decimal precision without floating-point drift`,async()=>{let e=r.querySelector(`.d1-quantity__increment`);await k.click(e),await A(async()=>{await D(h).toHaveTextContent(`0.6`)})}),await t(`Decrement back to 0.5 and then remove to 0`,async()=>{let e=r.querySelector(`.d1-quantity__decrement`);await k.click(e),await A(async()=>{await D(h).toHaveTextContent(`0.5`)}),await k.click(e),await A(async()=>{await D(h).toHaveTextContent(`0`),await D(r.querySelector(`.d1-quantity__add`)).not.toBeNull()})})}},P={name:`Постоянно открытый и неудаляемый режимы`,render:()=>({components:{D1Quantity:v},setup(){return{cartQuantity:n(0),lockedMinimum:n(1)}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">always-open</div>
            <D1Quantity v-model="cartQuantity" always-open language="en-US" data-testid="always-open"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">removable=false, min=1</div>
            <D1Quantity v-model="lockedMinimum" always-open :min="1" :removable="false" language="en-US" data-testid="non-removable"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByTestId(`always-open`),r=t.getByTestId(`non-removable`);await D(n.querySelector(`.d1-quantity__add`)).toBeNull(),await D(n.querySelector(`.d1-quantity__decrement`)).toBeDisabled(),await k.click(n.querySelector(`.d1-quantity__increment`)),await A(async()=>{await D(n.querySelector(`.d1-quantity__value`)).toHaveTextContent(`1`)}),await D(r.querySelector(`.d1-quantity__decrement`)).toBeDisabled(),await D(r).not.toHaveClass(`d1-quantity--remove`)}},F={name:`Ручной ввод с клавиатуры`,render:()=>({components:{D1Quantity:v},setup(){return{amount:n(1),count:n(2)}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">Decimal mask (step=0.5, inputmode="decimal")</div>
            <div class="wiki-storybook-flex-column">
              <D1Quantity
                v-model="amount"
                editable
                :step="0.5"
                :max="10"
                suffix="kg"
                language="en-US"
                data-testid="editable"
              />
              <div class="wiki-storybook-card" data-testid="editable-output">{{ amount }}</div>
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">Integer mask (step=1, inputmode="numeric")</div>
            <div class="wiki-storybook-flex-column">
              <D1Quantity
                v-model="count"
                editable
                :step="1"
                :max="99"
                suffix="pcs"
                language="en-US"
                data-testid="editable-integer"
              />
              <div class="wiki-storybook-card" data-testid="editable-integer-output">{{ count }}</div>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=n.getByTestId(`editable`),h=n.getByTestId(`editable-output`),a=r.querySelector(`input[role="spinbutton"]`);await D(a).toHaveAttribute(`role`,`spinbutton`),await D(a).toHaveAttribute(`inputmode`,`decimal`),await D(a).not.toHaveAttribute(`pattern`),await D(a).toHaveAttribute(`enterkeyhint`,`done`),await t(`Mask filters invalid characters and commits decimal value on Enter`,async()=>{await k.click(a),await k.keyboard(`{Backspace}abc2.5{Enter}`),await A(async()=>{await D(h).toHaveTextContent(`2.5`)})}),await t(`Step up with ArrowUp key`,async()=>{await k.keyboard(`{ArrowUp}`),await A(async()=>{await D(h).toHaveTextContent(`3`)})});let s=n.getByTestId(`editable-integer`),d=n.getByTestId(`editable-integer-output`),f=s.querySelector(`input[role="spinbutton"]`);await D(f).toHaveAttribute(`inputmode`,`numeric`),await D(f).toHaveAttribute(`pattern`,`[0-9]*`),await D(f).toHaveAttribute(`enterkeyhint`,`done`),await t(`Integer mask ignores letters and decimal separator`,async()=>{await k.click(f),await k.keyboard(`{Backspace}1.5xyz{Enter}`),await A(async()=>{await D(d).toHaveTextContent(`15`)})})}},I={name:`Слоты`,render:()=>({components:{D1Quantity:v},setup(){return{value:n(2)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Quantity v-model="value" language="en-US" data-testid="slots">
            <template #prefix>Qty:</template>
            <template #value="{ value: current }">{{ current }}</template>
            <template #suffix>pcs</template>
          </D1Quantity>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e).getByTestId(`slots`);await D(t.querySelector(`.d1-quantity__prefix`)).toHaveTextContent(`Qty:`),await D(t.querySelector(`.d1-quantity__value`)).toHaveTextContent(`2`),await D(t.querySelector(`.d1-quantity__suffix`)).toHaveTextContent(`pcs`)}},L={name:`События`,render:()=>({components:{D1Quantity:v},setup(){let e=n(0),t=n(`none`);return{count:e,lastEvent:t,onAdd:(e,n)=>{t.value=`add:`+e+`:`+n.source},onIncrement:(e,n)=>{t.value=`increment:`+e+`:`+n.source},onDecrement:(e,n)=>{t.value=`decrement:`+e+`:`+n.source},onRemove:(e,n)=>{t.value=`remove:`+e+`:`+n.source}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Quantity
            v-model="count"
            language="en-US"
            data-testid="events"
            @add="onAdd"
            @increment="onIncrement"
            @decrement="onDecrement"
            @remove="onRemove"
          />
          <div class="wiki-storybook-card" data-testid="events-output">{{ lastEvent }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByTestId(`events`),r=t.getByTestId(`events-output`);await k.click(n.querySelector(`.d1-quantity__add`)),await A(async()=>{await D(r).toHaveTextContent(`add:1:add`)}),await k.click(n.querySelector(`.d1-quantity__increment`)),await A(async()=>{await D(r).toHaveTextContent(`increment:2:increment`)}),await k.click(n.querySelector(`.d1-quantity__decrement`)),await A(async()=>{await D(r).toHaveTextContent(`decrement:1:decrement`)}),await k.click(n.querySelector(`.d1-quantity__decrement`)),await A(async()=>{await D(r).toHaveTextContent(`remove:0:remove`)})}},R={name:`Методы expose`,render:()=>({components:{D1Quantity:v},setup(){let e=n(),t=n(0),r=()=>{t.value=e.value?.getValue()??0};return{quantityRef:e,currentValue:t,runAdd:()=>{e.value?.add(),r()},runSetFive:()=>{e.value?.setValue(5),r()},runRemove:()=>{e.value?.remove(),r()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="expose-add" @click="runAdd">add()</button>
            <button type="button" class="wiki-storybook-button" data-testid="expose-set" @click="runSetFive">setValue(5)</button>
            <button type="button" class="wiki-storybook-button" data-testid="expose-remove" @click="runRemove">remove()</button>
          </div>
          <D1Quantity ref="quantityRef" :value="0" :max="10" language="en-US" data-testid="expose-target"/>
          <div class="wiki-storybook-card" data-testid="expose-output">{{ currentValue }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByTestId(`expose-output`);await k.click(t.getByTestId(`expose-add`)),await A(async()=>{await D(n).toHaveTextContent(`1`)}),await k.click(t.getByTestId(`expose-set`)),await A(async()=>{await D(n).toHaveTextContent(`5`)}),await k.click(t.getByTestId(`expose-remove`)),await A(async()=>{await D(n).toHaveTextContent(`0`)})}},z={name:`Тест: отключённое, readonly, block и пользовательские тексты/атрибуты`,render:()=>({components:{D1Quantity:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Quantity :value="2" disabled language="en-US" data-testid="state-disabled"/>
          <D1Quantity :value="2" readonly language="en-US" data-testid="state-readonly"/>
          <D1Quantity :value="0" block text-add-to-cart="Buy" aria-label="Milk count" language="en-US" data-testid="state-block"/>
          <D1Quantity :value="0" label-hide icon-add="add" text-add-to-cart="Add item" language="en-US" data-testid="state-label-hide"/>
          <D1Quantity :value="0" :max="0" language="en-US" data-testid="state-zero-max"/>
          <D1Quantity :value="1.5" unit="kilogram" language="en-US" data-testid="state-unit"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByTestId(`state-disabled`),r=t.getByTestId(`state-readonly`),h=t.getByTestId(`state-block`),a=t.getByTestId(`state-label-hide`),s=t.getByTestId(`state-zero-max`),d=t.getByTestId(`state-unit`);await D(n).toHaveClass(`d1-quantity--disabled`),await D(n.querySelector(`.d1-quantity__decrement`)).toBeDisabled(),await D(n.querySelector(`.d1-quantity__increment`)).toBeDisabled(),await D(r).toHaveClass(`d1-quantity--readonly`),await D(r.querySelector(`.d1-quantity__decrement`)).toBeDisabled(),await D(r.querySelector(`.d1-quantity__increment`)).toBeDisabled(),await D(h).toHaveClass(`d1-quantity--block`),await D(h).toHaveAttribute(`aria-label`,`Milk count`),await D(h.querySelector(`.d1-quantity__add`)).toHaveTextContent(`Buy`);let f=a.querySelector(`.d1-quantity__add`);await D(f).not.toHaveTextContent(`Add item`),await D(f).toHaveAttribute(`aria-label`,`Add item`),await D(s.querySelector(`.d1-quantity__add`)).toBeDisabled(),await D(d.querySelector(`.d1-quantity__value`)).toHaveTextContent(`1.5`)}},B={name:`Тест: состояние скелетона`,render:()=>({components:{D1Quantity:v,D1Skeleton:m},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1Quantity :value="0" is-skeleton language="en-US"/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1Quantity :value="1" language="en-US"/></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e);await D(t.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await D(t.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},V=[`Quantity`,`QuantityDecimal`,`QuantityAlwaysOpen`,`QuantityEditable`,`QuantitySlots`,`QuantityEvents`,`QuantityMethods`,`QuantityTestStates`,`QuantityTestSkeleton`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Quantity },
    setup: () => ({ args }),
    template: \`
      <D1Quantity v-bind="args" language="en-US"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-quantity')
    await expect(root).toBeInTheDocument()
    const addButton = canvasElement.querySelector('.d1-quantity__add') as HTMLButtonElement | null
    await expect(addButton).not.toBeNull()
    await userEvent.click(addButton!)
    await waitFor(async () => {
      await expect(canvasElement.querySelector('.d1-quantity__value')).toHaveTextContent('1')
      await expect(canvasElement.querySelector('.d1-quantity--remove')).not.toBeNull()
    })
    const incrementButton = canvasElement.querySelector('.d1-quantity__increment') as HTMLButtonElement | null
    await userEvent.click(incrementButton!)
    await waitFor(async () => {
      await expect(canvasElement.querySelector('.d1-quantity__value')).toHaveTextContent('2')
    })
    const decrementButton = canvasElement.querySelector('.d1-quantity__decrement') as HTMLButtonElement | null
    await userEvent.click(decrementButton!)
    await waitFor(async () => {
      await expect(canvasElement.querySelector('.d1-quantity__value')).toHaveTextContent('1')
    })
    await userEvent.click(canvasElement.querySelector('.d1-quantity__decrement') as HTMLButtonElement)
    await waitFor(async () => {
      await expect(canvasElement.querySelector('.d1-quantity__add')).not.toBeNull()
    })
  }
  // :story-main [!] System label / Системная метка
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Весовые и дробные шаги',
  render: () => ({
    components: { D1Quantity },
    setup() {
      const weight = ref(0)
      return { weight }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Quantity
            v-model="weight"
            :min="0.5"
            :step="0.1"
            :max="1"
            prefix="~"
            suffix="kg"
            language="en-US"
            data-testid="decimal"
          />
          <div class="wiki-storybook-card" data-testid="decimal-output">{{ weight }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const container = canvas.getByTestId('decimal')
    const output = canvas.getByTestId('decimal-output')

    await step('Add initial minimum weight 0.5 kg', async () => {
      const addButton = container.querySelector('.d1-quantity__add') as HTMLButtonElement
      await userEvent.click(addButton)
      await waitFor(async () => {
        await expect(output).toHaveTextContent('0.5')
        await expect(container.querySelector('.d1-quantity__prefix')).toHaveTextContent('~')
        await expect(container.querySelector('.d1-quantity__suffix')).toHaveTextContent('kg')
      })
    })

    await step('Increment with decimal precision without floating-point drift', async () => {
      const incrementButton = container.querySelector('.d1-quantity__increment') as HTMLButtonElement
      await userEvent.click(incrementButton)
      await waitFor(async () => {
        await expect(output).toHaveTextContent('0.6')
      })
    })

    await step('Decrement back to 0.5 and then remove to 0', async () => {
      const decrementButton = container.querySelector('.d1-quantity__decrement') as HTMLButtonElement
      await userEvent.click(decrementButton)
      await waitFor(async () => {
        await expect(output).toHaveTextContent('0.5')
      })
      await userEvent.click(decrementButton)
      await waitFor(async () => {
        await expect(output).toHaveTextContent('0')
        await expect(container.querySelector('.d1-quantity__add')).not.toBeNull()
      })
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Постоянно открытый и неудаляемый режимы',
  render: () => ({
    components: { D1Quantity },
    setup() {
      const cartQuantity = ref(0)
      const lockedMinimum = ref(1)
      return { cartQuantity, lockedMinimum }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">always-open</div>
            <D1Quantity v-model="cartQuantity" always-open language="en-US" data-testid="always-open"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">removable=false, min=1</div>
            <D1Quantity v-model="lockedMinimum" always-open :min="1" :removable="false" language="en-US" data-testid="non-removable"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const alwaysOpen = canvas.getByTestId('always-open')
    const nonRemovable = canvas.getByTestId('non-removable')

    await expect(alwaysOpen.querySelector('.d1-quantity__add')).toBeNull()
    await expect(alwaysOpen.querySelector('.d1-quantity__decrement')).toBeDisabled()

    await userEvent.click(alwaysOpen.querySelector('.d1-quantity__increment') as HTMLButtonElement)
    await waitFor(async () => {
      await expect(alwaysOpen.querySelector('.d1-quantity__value')).toHaveTextContent('1')
    })

    await expect(nonRemovable.querySelector('.d1-quantity__decrement')).toBeDisabled()
    await expect(nonRemovable).not.toHaveClass('d1-quantity--remove')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Ручной ввод с клавиатуры',
  render: () => ({
    components: { D1Quantity },
    setup() {
      const amount = ref(1)
      const count = ref(2)
      return { amount, count }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">Decimal mask (step=0.5, inputmode="decimal")</div>
            <div class="wiki-storybook-flex-column">
              <D1Quantity
                v-model="amount"
                editable
                :step="0.5"
                :max="10"
                suffix="kg"
                language="en-US"
                data-testid="editable"
              />
              <div class="wiki-storybook-card" data-testid="editable-output">{{ amount }}</div>
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">Integer mask (step=1, inputmode="numeric")</div>
            <div class="wiki-storybook-flex-column">
              <D1Quantity
                v-model="count"
                editable
                :step="1"
                :max="99"
                suffix="pcs"
                language="en-US"
                data-testid="editable-integer"
              />
              <div class="wiki-storybook-card" data-testid="editable-integer-output">{{ count }}</div>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const container = canvas.getByTestId('editable')
    const output = canvas.getByTestId('editable-output')
    const input = container.querySelector('input[role="spinbutton"]') as HTMLInputElement

    await expect(input).toHaveAttribute('role', 'spinbutton')
    await expect(input).toHaveAttribute('inputmode', 'decimal')
    await expect(input).not.toHaveAttribute('pattern')
    await expect(input).toHaveAttribute('enterkeyhint', 'done')

    await step('Mask filters invalid characters and commits decimal value on Enter', async () => {
      await userEvent.click(input)
      await userEvent.keyboard('{Backspace}abc2.5{Enter}')
      await waitFor(async () => {
        await expect(output).toHaveTextContent('2.5')
      })
    })

    await step('Step up with ArrowUp key', async () => {
      await userEvent.keyboard('{ArrowUp}')
      await waitFor(async () => {
        await expect(output).toHaveTextContent('3')
      })
    })

    const integerContainer = canvas.getByTestId('editable-integer')
    const integerOutput = canvas.getByTestId('editable-integer-output')
    const integerInput = integerContainer.querySelector('input[role="spinbutton"]') as HTMLInputElement

    await expect(integerInput).toHaveAttribute('inputmode', 'numeric')
    await expect(integerInput).toHaveAttribute('pattern', '[0-9]*')
    await expect(integerInput).toHaveAttribute('enterkeyhint', 'done')

    await step('Integer mask ignores letters and decimal separator', async () => {
      await userEvent.click(integerInput)
      await userEvent.keyboard('{Backspace}1.5xyz{Enter}')
      await waitFor(async () => {
        await expect(integerOutput).toHaveTextContent('15')
      })
    })
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1Quantity },
    setup() {
      const value = ref(2)
      return { value }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Quantity v-model="value" language="en-US" data-testid="slots">
            <template #prefix>Qty:</template>
            <template #value="{ value: current }">{{ current }}</template>
            <template #suffix>pcs</template>
          </D1Quantity>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const container = canvas.getByTestId('slots')
    await expect(container.querySelector('.d1-quantity__prefix')).toHaveTextContent('Qty:')
    await expect(container.querySelector('.d1-quantity__value')).toHaveTextContent('2')
    await expect(container.querySelector('.d1-quantity__suffix')).toHaveTextContent('pcs')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'События',
  render: () => ({
    components: { D1Quantity },
    setup() {
      const count = ref(0)
      const lastEvent = ref('none')
      const onAdd = (value: number, data: QuantityEventData) => {
        lastEvent.value = 'add:' + value + ':' + data.source
      }
      const onIncrement = (value: number, data: QuantityEventData) => {
        lastEvent.value = 'increment:' + value + ':' + data.source
      }
      const onDecrement = (value: number, data: QuantityEventData) => {
        lastEvent.value = 'decrement:' + value + ':' + data.source
      }
      const onRemove = (value: number, data: QuantityEventData) => {
        lastEvent.value = 'remove:' + value + ':' + data.source
      }
      return { count, lastEvent, onAdd, onIncrement, onDecrement, onRemove }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Quantity
            v-model="count"
            language="en-US"
            data-testid="events"
            @add="onAdd"
            @increment="onIncrement"
            @decrement="onDecrement"
            @remove="onRemove"
          />
          <div class="wiki-storybook-card" data-testid="events-output">{{ lastEvent }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const container = canvas.getByTestId('events')
    const output = canvas.getByTestId('events-output')

    await userEvent.click(container.querySelector('.d1-quantity__add') as HTMLButtonElement)
    await waitFor(async () => {
      await expect(output).toHaveTextContent('add:1:add')
    })

    await userEvent.click(container.querySelector('.d1-quantity__increment') as HTMLButtonElement)
    await waitFor(async () => {
      await expect(output).toHaveTextContent('increment:2:increment')
    })

    await userEvent.click(container.querySelector('.d1-quantity__decrement') as HTMLButtonElement)
    await waitFor(async () => {
      await expect(output).toHaveTextContent('decrement:1:decrement')
    })

    await userEvent.click(container.querySelector('.d1-quantity__decrement') as HTMLButtonElement)
    await waitFor(async () => {
      await expect(output).toHaveTextContent('remove:0:remove')
    })
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Методы expose',
  render: () => ({
    components: { D1Quantity },
    setup() {
      const quantityRef = ref<QuantityExpose>()
      const currentValue = ref(0)
      const sync = () => {
        currentValue.value = quantityRef.value?.getValue() ?? 0
      }
      const runAdd = () => {
        quantityRef.value?.add()
        sync()
      }
      const runSetFive = () => {
        quantityRef.value?.setValue(5)
        sync()
      }
      const runRemove = () => {
        quantityRef.value?.remove()
        sync()
      }
      return { quantityRef, currentValue, runAdd, runSetFive, runRemove }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="expose-add" @click="runAdd">add()</button>
            <button type="button" class="wiki-storybook-button" data-testid="expose-set" @click="runSetFive">setValue(5)</button>
            <button type="button" class="wiki-storybook-button" data-testid="expose-remove" @click="runRemove">remove()</button>
          </div>
          <D1Quantity ref="quantityRef" :value="0" :max="10" language="en-US" data-testid="expose-target"/>
          <div class="wiki-storybook-card" data-testid="expose-output">{{ currentValue }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const output = canvas.getByTestId('expose-output')

    await userEvent.click(canvas.getByTestId('expose-add'))
    await waitFor(async () => {
      await expect(output).toHaveTextContent('1')
    })

    await userEvent.click(canvas.getByTestId('expose-set'))
    await waitFor(async () => {
      await expect(output).toHaveTextContent('5')
    })

    await userEvent.click(canvas.getByTestId('expose-remove'))
    await waitFor(async () => {
      await expect(output).toHaveTextContent('0')
    })
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: отключённое, readonly, block и пользовательские тексты/атрибуты',
  render: () => ({
    components: { D1Quantity },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Quantity :value="2" disabled language="en-US" data-testid="state-disabled"/>
          <D1Quantity :value="2" readonly language="en-US" data-testid="state-readonly"/>
          <D1Quantity :value="0" block text-add-to-cart="Buy" aria-label="Milk count" language="en-US" data-testid="state-block"/>
          <D1Quantity :value="0" label-hide icon-add="add" text-add-to-cart="Add item" language="en-US" data-testid="state-label-hide"/>
          <D1Quantity :value="0" :max="0" language="en-US" data-testid="state-zero-max"/>
          <D1Quantity :value="1.5" unit="kilogram" language="en-US" data-testid="state-unit"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const disabledNode = canvas.getByTestId('state-disabled')
    const readonlyNode = canvas.getByTestId('state-readonly')
    const blockNode = canvas.getByTestId('state-block')
    const labelHideNode = canvas.getByTestId('state-label-hide')
    const zeroMaxNode = canvas.getByTestId('state-zero-max')
    const unitNode = canvas.getByTestId('state-unit')

    await expect(disabledNode).toHaveClass('d1-quantity--disabled')
    await expect(disabledNode.querySelector('.d1-quantity__decrement')).toBeDisabled()
    await expect(disabledNode.querySelector('.d1-quantity__increment')).toBeDisabled()

    await expect(readonlyNode).toHaveClass('d1-quantity--readonly')
    await expect(readonlyNode.querySelector('.d1-quantity__decrement')).toBeDisabled()
    await expect(readonlyNode.querySelector('.d1-quantity__increment')).toBeDisabled()

    await expect(blockNode).toHaveClass('d1-quantity--block')
    await expect(blockNode).toHaveAttribute('aria-label', 'Milk count')
    await expect(blockNode.querySelector('.d1-quantity__add')).toHaveTextContent('Buy')

    const iconOnlyAdd = labelHideNode.querySelector('.d1-quantity__add') as HTMLButtonElement
    await expect(iconOnlyAdd).not.toHaveTextContent('Add item')
    await expect(iconOnlyAdd).toHaveAttribute('aria-label', 'Add item')

    await expect(zeroMaxNode.querySelector('.d1-quantity__add')).toBeDisabled()
    await expect(unitNode.querySelector('.d1-quantity__value')).toHaveTextContent('1.5')
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Quantity, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1Quantity :value="0" is-skeleton language="en-US"/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1Quantity :value="1" language="en-US"/></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...B.parameters?.docs?.source}}}})))()}export{F as a,I as c,T as d,N as i,H as l,M as n,L as o,P as r,R as s,E as t,w as u};