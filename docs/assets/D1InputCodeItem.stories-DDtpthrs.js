import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{n as p,t as m}from"./D1Skeleton-F1XB6x8C.js";import{i as h,n as g,r as _,t as v}from"./D1InputCodeItem-Cr6pp34C.js";var y,b,x,S;function C(){return(C=e((()=>{f(),h(),y=[{name:`autocomplete`,type:`string`},{name:`blur`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`error`,type:`boolean`},{name:`hide`,type:`boolean`},{name:`index`,type:`NumberOrString`},{name:`inputMode`,type:`string`,option:[`none`,`text`,`decimal`,`numeric`,`tel`,`search`,`email`,`url`]},{name:`isSkeleton`,type:`boolean`},{name:`match`,type:`RegExp`},{name:`move`,type:`boolean`},{name:`name`,type:`string`},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`placeholder`,type:`string`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`,`display`]},{name:`success`,type:`boolean`},{name:`tabindex`,type:`string | number`},{name:`textSymbol`,type:`TextValue`}],b=[],x=[{name:`backspace`,description:`Event triggered on backspace / Событие, вызываемое при нажатии Backspace`,properties:[{name:`index`,type:`NumberOrString | undefined`}]},{name:`focus`,description:`Event triggered on focus / Событие, вызываемое при фокусе`,properties:[{name:`index`,type:`NumberOrString | undefined`}]},{name:`input`,description:`Event triggered on input / Событие, вызываемое при вводе`,properties:[{name:`index`,type:`NumberOrString | undefined`},{name:`value`,type:`string`}]},{name:`paste`,description:`Event triggered on paste / Событие, вызываемое при вставке`,properties:[{name:`index`,type:`NumberOrString | undefined`},{name:`value`,type:`string`}]}],S={component:`InputCodeItem`,props:y,slots:b,events:x,defaults:_,wikiDesign:l}})))()}var w;function T(){return(T=e((()=>{c(),u(),C(),w=new s(S.component,S.props,S.defaults,S.wikiDesign,d,o)})))()}var E=t({InputCodeItem:()=>N,InputCodeItemBasic:()=>P,InputCodeItemEvents:()=>F,InputCodeItemMethods:()=>I,InputCodeItemSkeleton:()=>L,InputCodeItemTestComposition:()=>z,InputCodeItemTestModes:()=>B,InputCodeItemTestPropsAndExpose:()=>R,__namedExportsOrder:()=>V,default:()=>M}),D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{i(),g(),T(),p(),r(),a(),{expect:D,within:O,userEvent:k,waitFor:A,fireEvent:j}=__STORYBOOK_MODULE_TEST__,M={title:`Ui/InputCodeItem`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},N={render:e=>({components:{D1InputCodeItem:v},setup:()=>({args:e}),template:`
      <D1InputCodeItem v-bind="args" :index="args.index ?? 0" :text-symbol="args.textSymbol || 'Digit [index]'"/>
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e).getByRole(`textbox`,{name:`Digit 1`});await D(n.tagName).toBe(`INPUT`),await D(n.parentElement?.tagName).toBe(`DIV`),await D(n.parentElement).toHaveClass(`d1-inputCodeItem`),await D(n).toHaveClass(`d1-inputCodeItem__input`),await D(n).toHaveAttribute(`maxlength`,`1`),await t(`Enter a digit including zero`,async()=>{await k.click(n),await k.keyboard(`0`),await D(n).toHaveValue(`0`)})}},P={name:`Ввод и состояния проверки`,render:()=>({components:{D1InputCodeItem:v},template:`
        <div class="wiki-storybook-flex">
          <D1InputCodeItem placeholder="0" :index="0" text-symbol="Digit [index]"/>
          <D1InputCodeItem hide placeholder="1" :index="1" text-symbol="Digit [index]"/>
          <D1InputCodeItem success placeholder="2" :index="2" text-symbol="Digit [index]"/>
          <D1InputCodeItem error placeholder="3" :index="3" text-symbol="Digit [index]"/>
          <D1InputCodeItem disabled placeholder="4" :index="4" text-symbol="Digit [index]"/>
        </div>
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=n.getAllByRole(`textbox`);await D(r).toHaveLength(5),await D(r[0]).toHaveAccessibleName(`Digit 1`),await D(r[0]).toHaveAttribute(`placeholder`,`0`),await D(r[1]?.parentElement).toHaveClass(`d1-inputCodeItem--hide`),await D(r[1]?.nextElementSibling?.tagName).toBe(`SPAN`),await D(r[1]?.nextElementSibling).toHaveClass(`d1-inputCodeItem__sub`),await D(r[2]?.parentElement).toHaveClass(`d1-inputCodeItem--success`),await D(r[3]?.parentElement).toHaveClass(`d1-inputCodeItem--error`),await D(r[3]).toHaveAttribute(`aria-invalid`,`true`),await D(r[4]).toBeDisabled(),await D(r[4]).toHaveAttribute(`aria-disabled`,`true`),await D(r[4]).not.toHaveAttribute(`placeholder`),await t(`Enter digits across the enabled cells`,async()=>{await k.click(n.getByRole(`textbox`,{name:`Digit 1`})),await k.keyboard(`0123`),await D(r.map(e=>e.value)).toEqual([`0`,`1`,`2`,`3`,``])})}},F={name:`Навигация и события`,render:()=>({components:{D1InputCodeItem:v},setup(){let e=n([]);return{events:e,onFocus:t=>{e.value.push(`focus `+t)},onInput:(t,n)=>{e.value.push(`input `+t+` `+(n||`empty`))},onBackspace:t=>{e.value.push(`backspace `+t)},onPaste:(t,n)=>{e.value.push(`paste `+t+` `+n)}}},template:`
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1InputCodeItem
              v-for="index in [0, 1, 2]"
              :key="index"
              :index="index"
              text-symbol="Letter [index]"
              :match="/[A-Z]/"
              input-mode="text"
              @focus="onFocus"
              @input="onInput"
              @backspace="onBackspace"
              @paste="onPaste"
            />
          </div>
          <output class="wiki-storybook-card" data-testid="events">{{ events.slice(-6).join(' / ') }}</output>
        </div>
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=n.getByRole(`textbox`,{name:`Letter 1`}),i=n.getByRole(`textbox`,{name:`Letter 2`}),a=n.getByRole(`textbox`,{name:`Letter 3`}),o=n.getByTestId(`events`);await t(`Reject digits and move between letters`,async()=>{await k.click(r),await D(o).toHaveTextContent(`focus 0`),await k.keyboard(`1AB`),await D(r).toHaveValue(`A`),await D(i).toHaveValue(`B`),await D(a).toHaveFocus(),await D(o).toHaveTextContent(`input 0 A / focus 1 / input 1 B / focus 2`),await k.keyboard(`{ArrowLeft}{ArrowRight}`),await D(a).toHaveFocus()}),await t(`Backspace clears only the selected letter`,async()=>{await k.keyboard(`{ArrowLeft}`),await D(i).toHaveFocus(),await k.keyboard(`{Backspace}`),await D(r).toHaveValue(`A`),await D(i).toHaveValue(``),await D(r).toHaveFocus(),await D(o).toHaveTextContent(`backspace 1 / input 1 empty / focus 0`),await k.keyboard(`{ArrowRight}{Backspace}`),await D(r).toHaveFocus(),await D(r).toHaveValue(`A`),await D(o).toHaveTextContent(`focus 0 / focus 1 / focus 0`)}),await t(`Forward the full clipboard text to the parent`,async()=>{await k.paste(`AB2`),await A(()=>D(o).toHaveTextContent(`paste 0 AB2`)),await D(r).toHaveValue(`A`)})}},I={name:`Чтение, запись и фокус`,render:()=>({components:{D1InputCodeItem:v},setup(){let e=n(),t=n(``);return{cell:e,result:t,read:()=>{t.value=String(e.value?.index)+` = `+(e.value?.getValue()||`empty`)}}},template:`
        <div class="wiki-storybook-flex-column">
          <D1InputCodeItem ref="cell" :index="0" text-symbol="Digit [index]" :move="false"/>
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="cell?.set('0')">Set 0</button>
            <button class="wiki-storybook-button" type="button" @click="read">Read</button>
            <button class="wiki-storybook-button" type="button" @click="cell?.reset()">Reset</button>
            <button class="wiki-storybook-button" type="button" @click="cell?.setTabindex(-1)">Skip</button>
            <button class="wiki-storybook-button" type="button" @click="cell?.setTabindex('0')">Include</button>
            <button class="wiki-storybook-button" type="button" @click="cell?.setTabindex(undefined)">Default</button>
            <button class="wiki-storybook-button" type="button" @click="cell?.focusInput()">Focus</button>
          </div>
          <output class="wiki-storybook-card">{{ result }}</output>
        </div>
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=n.getByRole(`textbox`),i=async e=>k.click(n.getByRole(`button`,{name:e}));await t(`Read the index and value before and after reset`,async()=>{await i(`Set 0`),await D(r).toHaveValue(`0`),await i(`Read`),await D(n.getByRole(`status`)).toHaveTextContent(`0 = 0`),await i(`Reset`),await D(r).toHaveValue(``),await i(`Read`),await D(n.getByRole(`status`)).toHaveTextContent(`0 = empty`)}),await t(`Override tab order and focus the native input`,async()=>{await i(`Skip`),await D(r).toHaveAttribute(`tabindex`,`-1`),await i(`Include`),await D(r).toHaveAttribute(`tabindex`,`0`),await i(`Default`),await D(r).not.toHaveAttribute(`tabindex`),await i(`Focus`),await D(r).toHaveFocus()})}},L={name:`Ячейка во время загрузки`,render:()=>({components:{D1InputCodeItem:v,D1Skeleton:m},setup(){return{loading:n(!0)}},template:`
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="loading">
            <D1InputCodeItem is-skeleton :disabled="loading" :index="0" text-symbol="Digit [index]"/>
          </D1Skeleton>
          <button type="button" class="wiki-storybook-button" @click="loading = !loading">Toggle loading</button>
        </div>
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=e.querySelector(`input`),i=n.getByRole(`button`);await t(`Keep the same field when loading ends`,async()=>{await D(r).toBeDisabled(),await D(r.parentElement?.className).toContain(`skeleton__background`),await k.click(i),await A(()=>D(r).toBeEnabled()),await k.click(r),await k.keyboard(`4`),await D(r).toHaveValue(`4`),await k.click(i),await D(r).toBeDisabled(),await D(r).toHaveValue(`4`)})}},R={name:`Тест: Атрибуты поля и форматы индекса`,render:()=>({components:{D1InputCodeItem:v},setup(){let e=n(``);return{lastInput:e,onInput:(t,n)=>{e.value=t+`/`+n}}},template:`
        <div class="wiki-storybook-flex">
          <D1InputCodeItem @input="onInput"/>
          <D1InputCodeItem
            index="A"
            name="otp"
            :text-symbol="() => 'Segment [index]'"
            autocomplete="off"
            placeholder="_"
            tabindex="-1"
            :move="false"
            :match="/[A-F]/g"
            input-mode="text"
            @input="onInput"
          />
          <D1InputCodeItem index="2" :tabindex="0" text-symbol="Digit [index]" placeholder=""/>
          <output>{{ lastInput }}</output>
        </div>
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=n.getAllByRole(`textbox`)[0],i=n.getByRole(`textbox`,{name:`Segment A`}),a=n.getByRole(`textbox`,{name:`Digit 3`});await D(r).toHaveAttribute(`name`,`item-code`),await D(r).toHaveAttribute(`autocomplete`,`one-time-code`),await D(r).toHaveAttribute(`inputmode`,`numeric`),await D(r).toHaveAttribute(`placeholder`,` `),await D(r).not.toHaveAttribute(`data-code`),await D(r).not.toHaveAttribute(`aria-label`),await D(i).toHaveAttribute(`data-code`,`A`),await D(i).toHaveAttribute(`name`,`otp__A`),await D(i).toHaveAttribute(`autocomplete`,`off`),await D(i).toHaveAttribute(`placeholder`,`_`),await D(i).toHaveAttribute(`tabindex`,`-1`),await D(a).toHaveAttribute(`tabindex`,`0`),await D(a).toHaveAttribute(`placeholder`,``),await t(`Use the fallback event index`,async()=>{await k.click(r),await k.keyboard(`0`),await D(n.getByRole(`status`)).toHaveTextContent(`none/0`)}),await t(`Keep focus while deleting and matching characters repeatedly`,async()=>{await k.click(i),await k.keyboard(`GA`),await D(i).toHaveValue(`A`),await D(n.getByRole(`status`)).toHaveTextContent(`A/A`),await k.keyboard(`{Backspace}`),await D(i).toHaveFocus(),await D(i).toHaveValue(``),await k.keyboard(`F{ArrowRight}`),await D(i).toHaveFocus(),await D(i).toHaveValue(`F`)})}},z={name:`Тест: Композиция, отмена и прямой ввод`,render:()=>({components:{D1InputCodeItem:v},setup(){let e=n([]),t=n(``);return{inputs:e,pasted:t,onInput:(t,n)=>{e.value.push(t+`/`+n)},onPaste:(e,n)=>{t.value=e+`/`+n}}},template:`
        <div class="wiki-storybook-flex-column">
          <D1InputCodeItem
            :index="0"
            :move="false"
            :match="/[a-zế]/"
            input-mode="text"
            text-symbol="Letter [index]"
            @input="onInput"
            @paste="onPaste"
          />
          <output data-testid="confirmed">{{ inputs.join(',') }}</output>
          <output data-testid="paste">{{ pasted }}</output>
        </div>
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=n.getByRole(`textbox`),i=n.getByTestId(`confirmed`);await t(`Wait for the committed Vietnamese letter`,async()=>{await k.click(r),await j.compositionStart(r),await j.input(r,{target:{value:`e`},isComposing:!0}),await j.keyDown(r,{key:`Backspace`,isComposing:!0}),await D(i).toBeEmptyDOMElement(),await j.compositionEnd(r,{data:`ế`}),await j.input(r,{target:{value:`ế`},inputType:`insertFromComposition`}),await D(r).toHaveValue(`ế`),await D(i).toHaveTextContent(/^0[/]ế$/)}),await t(`Restore the last character on cancellation or invalid direct input`,async()=>{await j.compositionStart(r),await j.input(r,{target:{value:`x`},isComposing:!0}),await j.compositionEnd(r,{data:``}),await D(r).toHaveValue(`ế`),await j.input(r,{target:{value:`9`}}),await D(r).toHaveValue(`ế`),await j.input(r,{target:{value:`ab`}}),await D(r).toHaveValue(`ế`),await D(n.getByTestId(`paste`)).toHaveTextContent(`0/ab`),await D(i).toHaveTextContent(/^0[/]ế$/)})}},B={name:`Тест: Режимы клавиатуры и сочетания состояний`,render:()=>({components:{D1InputCodeItem:v},template:`
        <div class="wiki-storybook-group">
          <D1InputCodeItem
            v-for="mode in ['none', 'text', 'decimal', 'numeric', 'tel', 'search', 'email', 'url']"
            :key="mode"
            :index="mode"
            :input-mode="mode"
            :move="false"
            text-symbol="Mode [index]"
          />
          <D1InputCodeItem :index="0" text-symbol="Locked [index]" disabled hide error placeholder="-"/>
          <D1InputCodeItem :index="1" text-symbol="Valid [index]" success hide :move="false"/>
        </div>
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e);await t(`The keyboard hint does not change the numeric filter`,async()=>{for(let e of[`none`,`text`,`decimal`,`numeric`,`tel`,`search`,`email`,`url`]){let t=n.getByRole(`textbox`,{name:`Mode `+e});await D(t).toHaveAttribute(`inputmode`,e),await k.click(t),await k.keyboard(`x0`),await D(t).toHaveValue(`0`)}}),await t(`Check disabled, invalid and masked states together`,async()=>{let e=n.getByRole(`textbox`,{name:`Locked 1`}),t=n.getByRole(`textbox`,{name:`Valid 2`});await D(e.parentElement).toHaveClass(`d1-inputCodeItem--disabled`,`d1-inputCodeItem--error`,`d1-inputCodeItem--hide`),await D(e).toBeDisabled(),await D(e).toHaveAttribute(`aria-invalid`,`true`),await D(e).not.toHaveAttribute(`placeholder`),await k.click(e),await D(e).not.toHaveFocus(),await D(t.parentElement).toHaveClass(`d1-inputCodeItem--success`,`d1-inputCodeItem--hide`),await k.click(t),await k.keyboard(`9`),await D(t).toHaveValue(`9`),await D(t.nextElementSibling).toBeVisible()})}},V=[`InputCodeItem`,`InputCodeItemBasic`,`InputCodeItemEvents`,`InputCodeItemMethods`,`InputCodeItemSkeleton`,`InputCodeItemTestPropsAndExpose`,`InputCodeItemTestComposition`,`InputCodeItemTestModes`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputCodeItem },
    setup: () => ({ args }),
    template: \`
      <D1InputCodeItem v-bind="args" :index="args.index ?? 0" :text-symbol="args.textSymbol || 'Digit [index]'"/>
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Digit 1' })
    await expect(input.tagName).toBe('INPUT')
    await expect(input.parentElement?.tagName).toBe('DIV')
    await expect(input.parentElement).toHaveClass('d1-inputCodeItem')
    await expect(input).toHaveClass('d1-inputCodeItem__input')
    await expect(input).toHaveAttribute('maxlength', '1')
    await step('Enter a digit including zero', async () => {
      await userEvent.click(input)
      await userEvent.keyboard('0')
      await expect(input).toHaveValue('0')
    })
  }
  // :story-main [!] System label / Системная метка
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Ввод и состояния проверки',
  render: () => ({
    components: { D1InputCodeItem },
    template: \`
        <div class="wiki-storybook-flex">
          <D1InputCodeItem placeholder="0" :index="0" text-symbol="Digit [index]"/>
          <D1InputCodeItem hide placeholder="1" :index="1" text-symbol="Digit [index]"/>
          <D1InputCodeItem success placeholder="2" :index="2" text-symbol="Digit [index]"/>
          <D1InputCodeItem error placeholder="3" :index="3" text-symbol="Digit [index]"/>
          <D1InputCodeItem disabled placeholder="4" :index="4" text-symbol="Digit [index]"/>
        </div>
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const inputs = canvas.getAllByRole('textbox')
    await expect(inputs).toHaveLength(5)
    await expect(inputs[0]).toHaveAccessibleName('Digit 1')
    await expect(inputs[0]).toHaveAttribute('placeholder', '0')
    await expect(inputs[1]?.parentElement).toHaveClass('d1-inputCodeItem--hide')
    await expect(inputs[1]?.nextElementSibling?.tagName).toBe('SPAN')
    await expect(inputs[1]?.nextElementSibling).toHaveClass('d1-inputCodeItem__sub')
    await expect(inputs[2]?.parentElement).toHaveClass('d1-inputCodeItem--success')
    await expect(inputs[3]?.parentElement).toHaveClass('d1-inputCodeItem--error')
    await expect(inputs[3]).toHaveAttribute('aria-invalid', 'true')
    await expect(inputs[4]).toBeDisabled()
    await expect(inputs[4]).toHaveAttribute('aria-disabled', 'true')
    await expect(inputs[4]).not.toHaveAttribute('placeholder')
    await step('Enter digits across the enabled cells', async () => {
      await userEvent.click(canvas.getByRole('textbox', { name: 'Digit 1' }))
      await userEvent.keyboard('0123')
      await expect(inputs.map(input => (input as HTMLInputElement).value)).toEqual(['0', '1', '2', '3', ''])
    })
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Навигация и события',
  render: () => ({
    components: { D1InputCodeItem },
    setup() {
      const events = ref<string[]>([])
      const onFocus = (index: InputCodeItemExpose['index']): void => {
        events.value.push('focus ' + index)
      }
      const onInput = (index: InputCodeItemExpose['index'], value: string): void => {
        events.value.push('input ' + index + ' ' + (value || 'empty'))
      }
      const onBackspace = (index: InputCodeItemExpose['index']): void => {
        events.value.push('backspace ' + index)
      }
      const onPaste = (index: InputCodeItemExpose['index'], value: string): void => {
        events.value.push('paste ' + index + ' ' + value)
      }
      return { events, onFocus, onInput, onBackspace, onPaste }
    },
    template: \`
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1InputCodeItem
              v-for="index in [0, 1, 2]"
              :key="index"
              :index="index"
              text-symbol="Letter [index]"
              :match="/[A-Z]/"
              input-mode="text"
              @focus="onFocus"
              @input="onInput"
              @backspace="onBackspace"
              @paste="onPaste"
            />
          </div>
          <output class="wiki-storybook-card" data-testid="events">{{ events.slice(-6).join(' / ') }}</output>
        </div>
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const first = canvas.getByRole('textbox', { name: 'Letter 1' })
    const second = canvas.getByRole('textbox', { name: 'Letter 2' })
    const third = canvas.getByRole('textbox', { name: 'Letter 3' })
    const events = canvas.getByTestId('events')
    await step('Reject digits and move between letters', async () => {
      await userEvent.click(first)
      await expect(events).toHaveTextContent('focus 0')
      await userEvent.keyboard('1AB')
      await expect(first).toHaveValue('A')
      await expect(second).toHaveValue('B')
      await expect(third).toHaveFocus()
      await expect(events).toHaveTextContent('input 0 A / focus 1 / input 1 B / focus 2')
      await userEvent.keyboard('{ArrowLeft}{ArrowRight}')
      await expect(third).toHaveFocus()
    })
    await step('Backspace clears only the selected letter', async () => {
      await userEvent.keyboard('{ArrowLeft}')
      await expect(second).toHaveFocus()
      await userEvent.keyboard('{Backspace}')
      await expect(first).toHaveValue('A')
      await expect(second).toHaveValue('')
      await expect(first).toHaveFocus()
      await expect(events).toHaveTextContent('backspace 1 / input 1 empty / focus 0')
      await userEvent.keyboard('{ArrowRight}{Backspace}')
      await expect(first).toHaveFocus()
      await expect(first).toHaveValue('A')
      await expect(events).toHaveTextContent('focus 0 / focus 1 / focus 0')
    })
    await step('Forward the full clipboard text to the parent', async () => {
      await userEvent.paste('AB2')
      await waitFor(() => expect(events).toHaveTextContent('paste 0 AB2'))
      await expect(first).toHaveValue('A')
    })
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Чтение, запись и фокус',
  render: () => ({
    components: { D1InputCodeItem },
    setup() {
      const cell = ref<InputCodeItemExpose>()
      const result = ref('')
      const read = (): void => {
        result.value = String(cell.value?.index) + ' = ' + (cell.value?.getValue() || 'empty')
      }
      return { cell, result, read }
    },
    template: \`
        <div class="wiki-storybook-flex-column">
          <D1InputCodeItem ref="cell" :index="0" text-symbol="Digit [index]" :move="false"/>
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="cell?.set('0')">Set 0</button>
            <button class="wiki-storybook-button" type="button" @click="read">Read</button>
            <button class="wiki-storybook-button" type="button" @click="cell?.reset()">Reset</button>
            <button class="wiki-storybook-button" type="button" @click="cell?.setTabindex(-1)">Skip</button>
            <button class="wiki-storybook-button" type="button" @click="cell?.setTabindex('0')">Include</button>
            <button class="wiki-storybook-button" type="button" @click="cell?.setTabindex(undefined)">Default</button>
            <button class="wiki-storybook-button" type="button" @click="cell?.focusInput()">Focus</button>
          </div>
          <output class="wiki-storybook-card">{{ result }}</output>
        </div>
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox')
    const click = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    await step('Read the index and value before and after reset', async () => {
      await click('Set 0')
      await expect(input).toHaveValue('0')
      await click('Read')
      await expect(canvas.getByRole('status')).toHaveTextContent('0 = 0')
      await click('Reset')
      await expect(input).toHaveValue('')
      await click('Read')
      await expect(canvas.getByRole('status')).toHaveTextContent('0 = empty')
    })
    await step('Override tab order and focus the native input', async () => {
      await click('Skip')
      await expect(input).toHaveAttribute('tabindex', '-1')
      await click('Include')
      await expect(input).toHaveAttribute('tabindex', '0')
      await click('Default')
      await expect(input).not.toHaveAttribute('tabindex')
      await click('Focus')
      await expect(input).toHaveFocus()
    })
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Ячейка во время загрузки',
  render: () => ({
    components: { D1InputCodeItem, D1Skeleton },
    setup() {
      const loading = ref(true)
      return { loading }
    },
    template: \`
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="loading">
            <D1InputCodeItem is-skeleton :disabled="loading" :index="0" text-symbol="Digit [index]"/>
          </D1Skeleton>
          <button type="button" class="wiki-storybook-button" @click="loading = !loading">Toggle loading</button>
        </div>
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const input = canvasElement.querySelector('input')!
    const toggle = canvas.getByRole('button')
    await step('Keep the same field when loading ends', async () => {
      await expect(input).toBeDisabled()
      await expect(input.parentElement?.className).toContain('skeleton__background')
      await userEvent.click(toggle)
      await waitFor(() => expect(input).toBeEnabled())
      await userEvent.click(input)
      await userEvent.keyboard('4')
      await expect(input).toHaveValue('4')
      await userEvent.click(toggle)
      await expect(input).toBeDisabled()
      await expect(input).toHaveValue('4')
    })
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Атрибуты поля и форматы индекса',
  render: () => ({
    components: { D1InputCodeItem },
    setup() {
      const lastInput = ref('')
      const onInput = (index: InputCodeItemExpose['index'], value: string): void => {
        lastInput.value = index + '/' + value
      }
      return { lastInput, onInput }
    },
    template: \`
        <div class="wiki-storybook-flex">
          <D1InputCodeItem @input="onInput"/>
          <D1InputCodeItem
            index="A"
            name="otp"
            :text-symbol="() => 'Segment [index]'"
            autocomplete="off"
            placeholder="_"
            tabindex="-1"
            :move="false"
            :match="/[A-F]/g"
            input-mode="text"
            @input="onInput"
          />
          <D1InputCodeItem index="2" :tabindex="0" text-symbol="Digit [index]" placeholder=""/>
          <output>{{ lastInput }}</output>
        </div>
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const first = canvas.getAllByRole('textbox')[0]!
    const letter = canvas.getByRole('textbox', { name: 'Segment A' })
    const digit = canvas.getByRole('textbox', { name: 'Digit 3' })
    await expect(first).toHaveAttribute('name', 'item-code')
    await expect(first).toHaveAttribute('autocomplete', 'one-time-code')
    await expect(first).toHaveAttribute('inputmode', 'numeric')
    await expect(first).toHaveAttribute('placeholder', ' ')
    await expect(first).not.toHaveAttribute('data-code')
    await expect(first).not.toHaveAttribute('aria-label')
    await expect(letter).toHaveAttribute('data-code', 'A')
    await expect(letter).toHaveAttribute('name', 'otp__A')
    await expect(letter).toHaveAttribute('autocomplete', 'off')
    await expect(letter).toHaveAttribute('placeholder', '_')
    await expect(letter).toHaveAttribute('tabindex', '-1')
    await expect(digit).toHaveAttribute('tabindex', '0')
    await expect(digit).toHaveAttribute('placeholder', '')
    await step('Use the fallback event index', async () => {
      await userEvent.click(first)
      await userEvent.keyboard('0')
      await expect(canvas.getByRole('status')).toHaveTextContent('none/0')
    })
    await step('Keep focus while deleting and matching characters repeatedly', async () => {
      await userEvent.click(letter)
      await userEvent.keyboard('GA')
      await expect(letter).toHaveValue('A')
      await expect(canvas.getByRole('status')).toHaveTextContent('A/A')
      await userEvent.keyboard('{Backspace}')
      await expect(letter).toHaveFocus()
      await expect(letter).toHaveValue('')
      await userEvent.keyboard('F{ArrowRight}')
      await expect(letter).toHaveFocus()
      await expect(letter).toHaveValue('F')
    })
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Композиция, отмена и прямой ввод',
  render: () => ({
    components: { D1InputCodeItem },
    setup() {
      const inputs = ref<string[]>([])
      const pasted = ref('')
      const onInput = (index: InputCodeItemExpose['index'], value: string): void => {
        inputs.value.push(index + '/' + value)
      }
      const onPaste = (index: InputCodeItemExpose['index'], value: string): void => {
        pasted.value = index + '/' + value
      }
      return { inputs, pasted, onInput, onPaste }
    },
    template: \`
        <div class="wiki-storybook-flex-column">
          <D1InputCodeItem
            :index="0"
            :move="false"
            :match="/[a-zế]/"
            input-mode="text"
            text-symbol="Letter [index]"
            @input="onInput"
            @paste="onPaste"
          />
          <output data-testid="confirmed">{{ inputs.join(',') }}</output>
          <output data-testid="paste">{{ pasted }}</output>
        </div>
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox')
    const confirmed = canvas.getByTestId('confirmed')
    await step('Wait for the committed Vietnamese letter', async () => {
      await userEvent.click(input)
      await fireEvent.compositionStart(input)
      await fireEvent.input(input, { target: { value: 'e' }, isComposing: true })
      await fireEvent.keyDown(input, { key: 'Backspace', isComposing: true })
      await expect(confirmed).toBeEmptyDOMElement()
      await fireEvent.compositionEnd(input, { data: 'ế' })
      await fireEvent.input(input, { target: { value: 'ế' }, inputType: 'insertFromComposition' })
      await expect(input).toHaveValue('ế')
      await expect(confirmed).toHaveTextContent(/^0[/]ế$/)
    })
    await step('Restore the last character on cancellation or invalid direct input', async () => {
      await fireEvent.compositionStart(input)
      await fireEvent.input(input, { target: { value: 'x' }, isComposing: true })
      await fireEvent.compositionEnd(input, { data: '' })
      await expect(input).toHaveValue('ế')
      await fireEvent.input(input, { target: { value: '9' } })
      await expect(input).toHaveValue('ế')
      await fireEvent.input(input, { target: { value: 'ab' } })
      await expect(input).toHaveValue('ế')
      await expect(canvas.getByTestId('paste')).toHaveTextContent('0/ab')
      await expect(confirmed).toHaveTextContent(/^0[/]ế$/)
    })
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Режимы клавиатуры и сочетания состояний',
  render: () => ({
    components: { D1InputCodeItem },
    template: \`
        <div class="wiki-storybook-group">
          <D1InputCodeItem
            v-for="mode in ['none', 'text', 'decimal', 'numeric', 'tel', 'search', 'email', 'url']"
            :key="mode"
            :index="mode"
            :input-mode="mode"
            :move="false"
            text-symbol="Mode [index]"
          />
          <D1InputCodeItem :index="0" text-symbol="Locked [index]" disabled hide error placeholder="-"/>
          <D1InputCodeItem :index="1" text-symbol="Valid [index]" success hide :move="false"/>
        </div>
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await step('The keyboard hint does not change the numeric filter', async () => {
      for (const mode of ['none', 'text', 'decimal', 'numeric', 'tel', 'search', 'email', 'url']) {
        const input = canvas.getByRole('textbox', { name: 'Mode ' + mode })
        await expect(input).toHaveAttribute('inputmode', mode)
        await userEvent.click(input)
        await userEvent.keyboard('x0')
        await expect(input).toHaveValue('0')
      }
    })
    await step('Check disabled, invalid and masked states together', async () => {
      const locked = canvas.getByRole('textbox', { name: 'Locked 1' })
      const valid = canvas.getByRole('textbox', { name: 'Valid 2' })
      await expect(locked.parentElement).toHaveClass('d1-inputCodeItem--disabled', 'd1-inputCodeItem--error', 'd1-inputCodeItem--hide')
      await expect(locked).toBeDisabled()
      await expect(locked).toHaveAttribute('aria-invalid', 'true')
      await expect(locked).not.toHaveAttribute('placeholder')
      await userEvent.click(locked)
      await expect(locked).not.toHaveFocus()
      await expect(valid.parentElement).toHaveClass('d1-inputCodeItem--success', 'd1-inputCodeItem--hide')
      await userEvent.click(valid)
      await userEvent.keyboard('9')
      await expect(valid).toHaveValue('9')
      await expect(valid.nextElementSibling).toBeVisible()
    })
  }
}`,...B.parameters?.docs?.source}}}})))()}export{I as a,w as c,F as i,T as l,N as n,L as o,P as r,H as s,E as t};