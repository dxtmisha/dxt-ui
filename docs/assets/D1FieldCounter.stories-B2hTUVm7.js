import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as u,Vn as h,vi as p,yi as a}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t as c}from"./wiki-B-HQl-Q9.js";import{i,n as m,r,t as g}from"./D1FieldCounter-BvmZkfFU.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`counter`,type:`string | number`},{name:`dir`,type:`boolean`},{name:`id`,type:`string`},{name:`maxlength`,type:`string | number`},{name:`maxlengthOnce`,type:`string | number`},{name:`template`,type:`string`},{name:`textCharacterLimit`,type:`TextValue`},{name:`textCharacterRemaining`,type:`TextValue`},{name:`textCharacterWords`,type:`TextValue`}],v=[],y=[],b={component:`FieldCounter`,props:_,slots:v,events:y,defaults:r,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,n)})))()}var w=t({FieldCounter:()=>k,FieldCounterAccessibility:()=>j,FieldCounterTemplate:()=>A,FieldCounterTestBoundaries:()=>N,FieldCounterTestReactivity:()=>M,__namedExportsOrder:()=>P,default:()=>O}),T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{p(),m(),C(),h(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/FieldCounter`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1FieldCounter:g},setup:()=>({args:e}),template:`
      <D1FieldCounter v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-fieldCounter`);await T(t).toBeInTheDocument(),await T(t?.tagName).toBe(`SPAN`),await T(t?.textContent?.trim().length).toBeGreaterThan(0)}},A={name:`Пользовательский шаблон`,render:()=>({components:{D1FieldCounter:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Default template</div>
            <D1FieldCounter :counter="75" :maxlength="150"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Word separator: "[c] of [m]"</div>
            <D1FieldCounter :counter="75" :maxlength="150" template="Characters: [c] of [m]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Compact: "[c]/[m]"</div>
            <D1FieldCounter :counter="42" :maxlength="100" template="[c]/[m]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">HTML template</div>
            <D1FieldCounter :counter="75" :maxlength="150" template="<b>[c]</b> / <i>[m]</i> chars"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Counter only template</div>
            <D1FieldCounter :counter="42" template="Entered: [c] chars"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-fieldCounter`);await T(t.length).toBe(5),await T(t[0].textContent?.trim()).toBe(`75 / 150`),await T(t[1].textContent?.trim()).toBe(`Characters: 75 of 150`),await T(t[2].textContent?.trim()).toBe(`42/100`),await T(t[3].textContent?.trim()).toBe(`75 / 150 chars`),await T(t[3].querySelector(`b`)).toBeInTheDocument(),await T(t[3].querySelector(`i`)).toBeInTheDocument(),await T(t[4].textContent?.trim()).toBe(`Entered: 42 chars`)}},j={name:`Пороги и доступность (ARIA)`,render:()=>({components:{D1FieldCounter:g},setup(){return{remainingText:()=>`Remaining: [left]`,limitText:()=>`Character limit reached!`}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Default 10% Threshold (92 / 100)</div>
            <D1FieldCounter :counter="92" :maxlength="100"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Custom Remaining Text (maxlengthOnce="15")</div>
            <label>Comment <input aria-describedby="custom-counter-id" /></label>
            <D1FieldCounter
              id="custom-counter-id"
              :counter="88"
              :maxlength="100"
              :maxlength-once="15"
              text-character-remaining="Only [left] chars left"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Limit Exceeded Text</div>
            <D1FieldCounter
              :counter="105"
              :maxlength="100"
              :text-character-limit="limitText"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Function-based remaining text</div>
            <D1FieldCounter :counter="94" :maxlength="100" :text-character-remaining="remainingText"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.wiki-storybook-item`);await T(t.length).toBe(4);let u=e.querySelector(`#custom-counter-id`);await T(u).toBeInTheDocument(),await T(u?.textContent?.trim()).toBe(`88 / 100`),await T(E(e).getByRole(`textbox`,{name:`Comment`})).toHaveAccessibleDescription(`88 / 100`);let h=e.querySelectorAll(`.d1-fieldCounter__aria`);await T(h.length).toBe(4),await T(h[0]).toHaveAttribute(`aria-live`,`polite`),await T(h[0].querySelector(`[aria-label]`)?.getAttribute(`aria-label`)).toBe(`Remaining 8 characters`),await T(h[1].querySelector(`[aria-label]`)?.getAttribute(`aria-label`)).toBe(`Only 12 chars left`),await T(h[2].querySelector(`[aria-label]`)?.getAttribute(`aria-label`)).toBe(`Character limit reached!`),await T(h[3].querySelector(`[aria-label]`)?.getAttribute(`aria-label`)).toBe(`Remaining: 6`)}},M={name:`Тест: Реактивность счётчика и переходы ARIA`,render:()=>({components:{D1FieldCounter:g},setup(){return{count:u(40),limit:u(100),threshold:u(15)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1FieldCounter
            id="reactive-counter"
            :counter="count"
            :maxlength="limit"
            :maxlength-once="threshold"
            template="Chars: [c] of [m]"
            text-character-remaining="[left] chars remaining"
            text-character-limit="Limit exceeded!"
          />
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="count += 10">+10</button>
            <button type="button" class="wiki-storybook-button" @click="count = 90">Near Limit</button>
            <button type="button" class="wiki-storybook-button" @click="count = 100">At Limit</button>
            <button type="button" class="wiki-storybook-button" @click="count = 105">Exceed</button>
            <button type="button" class="wiki-storybook-button" @click="count = 0">Reset</button>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let u=E(e),h=e.querySelector(`#reactive-counter`);await T(h).toBeInTheDocument(),await t(`Initial state in safe range has no active ARIA region`,async()=>{await T(h?.textContent?.trim()).toBe(`Chars: 40 of 100`),await T(e.querySelector(`.d1-fieldCounter__aria`)).toBeNull()}),await t(`Increment stays in safe range`,async()=>{await D.click(u.getByRole(`button`,{name:`+10`})),await T(h?.textContent?.trim()).toBe(`Chars: 50 of 100`),await T(e.querySelector(`.d1-fieldCounter__aria`)).toBeNull()}),await t(`Crossing maxlengthOnce mounts remaining ARIA live message`,async()=>{await D.click(u.getByRole(`button`,{name:`Near Limit`})),await T(h?.textContent?.trim()).toBe(`Chars: 90 of 100`);let t=e.querySelector(`.d1-fieldCounter__aria [aria-label]`)?.getAttribute(`aria-label`);await T(t).toBe(`10 chars remaining`)}),await t(`Reaching and exceeding limit announces limit text`,async()=>{await D.click(u.getByRole(`button`,{name:`At Limit`})),await T(h?.textContent?.trim()).toBe(`Chars: 100 of 100`),await T(e.querySelector(`.d1-fieldCounter__aria [aria-label]`)?.getAttribute(`aria-label`)).toBe(`Limit exceeded!`),await D.click(u.getByRole(`button`,{name:`Exceed`})),await T(h?.textContent?.trim()).toBe(`Chars: 105 of 100`),await T(e.querySelector(`.d1-fieldCounter__aria [aria-label]`)?.getAttribute(`aria-label`)).toBe(`Limit exceeded!`)}),await t(`Reset clears ARIA region and displays zero counter`,async()=>{await D.click(u.getByRole(`button`,{name:`Reset`})),await T(h?.textContent?.trim()).toBe(`Chars: 0 of 100`),await T(e.querySelector(`.d1-fieldCounter__aria`)).toBeNull()})}},N={name:`Тест: Условное монтирование и граничные пропы`,render:()=>({components:{D1FieldCounter:g},setup(){return{enabled:u(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="conditional-host">
            <D1FieldCounter
              :counter="enabled ? 5 : undefined"
              :maxlength="enabled ? 20 : undefined"
            />
          </div>
          <div class="edge-host">
            <D1FieldCounter counter="0"/>
            <D1FieldCounter :counter="75" maxlength="100" maxlength-once="25"/>
            <D1FieldCounter :counter="90" :maxlength="100" :maxlength-once="0"/>
          </div>
          <button type="button" class="wiki-storybook-button" @click="enabled = !enabled">Toggle Counter</button>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let u=E(e);await t(`Initially unmounted when counter and maxlength are undefined`,async()=>{await T(e.querySelector(`.conditional-host .d1-fieldCounter`)).toBeNull()}),await t(`Toggling props mounts and unmounts the counter cleanly`,async()=>{let t=u.getByRole(`button`,{name:`Toggle Counter`});await D.click(t);let h=e.querySelector(`.conditional-host .d1-fieldCounter`);await T(h).toBeInTheDocument(),await T(h?.textContent?.trim()).toBe(`5 / 20`),await D.click(t),await T(e.querySelector(`.conditional-host .d1-fieldCounter`)).toBeNull()}),await t(`String zero and string/zero maxlengthOnce edge cases`,async()=>{let t=e.querySelectorAll(`.edge-host .d1-fieldCounter`);await T(t.length).toBe(3),await T(t[0].textContent?.trim()).toBe(`0`),await T(t[1].textContent?.trim()).toBe(`75 / 100`),await T(t[2].textContent?.trim()).toBe(`90 / 100`);let u=e.querySelectorAll(`.edge-host .d1-fieldCounter__aria`);await T(u.length).toBe(1),await T(u[0].querySelector(`[aria-label]`)?.getAttribute(`aria-label`)).toBe(`Remaining 25 characters`)})}},P=[`FieldCounter`,`FieldCounterTemplate`,`FieldCounterAccessibility`,`FieldCounterTestReactivity`,`FieldCounterTestBoundaries`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FieldCounter },
    setup: () => ({ args }),
    template: \`
      <D1FieldCounter v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-fieldCounter')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('SPAN')
    await expect(component?.textContent?.trim().length).toBeGreaterThan(0)
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Пользовательский шаблон',
  render: () => ({
    components: { D1FieldCounter },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Default template</div>
            <D1FieldCounter :counter="75" :maxlength="150"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Word separator: "[c] of [m]"</div>
            <D1FieldCounter :counter="75" :maxlength="150" template="Characters: [c] of [m]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Compact: "[c]/[m]"</div>
            <D1FieldCounter :counter="42" :maxlength="100" template="[c]/[m]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">HTML template</div>
            <D1FieldCounter :counter="75" :maxlength="150" template="<b>[c]</b> / <i>[m]</i> chars"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Counter only template</div>
            <D1FieldCounter :counter="42" template="Entered: [c] chars"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const counters = canvasElement.querySelectorAll<HTMLElement>('.d1-fieldCounter')
    await expect(counters.length).toBe(5)
    await expect(counters[0].textContent?.trim()).toBe('75 / 150')
    await expect(counters[1].textContent?.trim()).toBe('Characters: 75 of 150')
    await expect(counters[2].textContent?.trim()).toBe('42/100')
    await expect(counters[3].textContent?.trim()).toBe('75 / 150 chars')
    await expect(counters[3].querySelector('b')).toBeInTheDocument()
    await expect(counters[3].querySelector('i')).toBeInTheDocument()
    await expect(counters[4].textContent?.trim()).toBe('Entered: 42 chars')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Пороги и доступность (ARIA)',
  render: () => ({
    components: { D1FieldCounter },
    setup() {
      const remainingText = (): string => 'Remaining: [left]'
      const limitText = (): string => 'Character limit reached!'
      return { remainingText, limitText }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Default 10% Threshold (92 / 100)</div>
            <D1FieldCounter :counter="92" :maxlength="100"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Custom Remaining Text (maxlengthOnce="15")</div>
            <label>Comment <input aria-describedby="custom-counter-id" /></label>
            <D1FieldCounter
              id="custom-counter-id"
              :counter="88"
              :maxlength="100"
              :maxlength-once="15"
              text-character-remaining="Only [left] chars left"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Limit Exceeded Text</div>
            <D1FieldCounter
              :counter="105"
              :maxlength="100"
              :text-character-limit="limitText"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Function-based remaining text</div>
            <D1FieldCounter :counter="94" :maxlength="100" :text-character-remaining="remainingText"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.wiki-storybook-item')
    await expect(items.length).toBe(4)

    const customCounter = canvasElement.querySelector<HTMLElement>('#custom-counter-id')
    await expect(customCounter).toBeInTheDocument()
    await expect(customCounter?.textContent?.trim()).toBe('88 / 100')
    await expect(within(canvasElement).getByRole('textbox', { name: 'Comment' })).toHaveAccessibleDescription('88 / 100')

    const ariaRegions = canvasElement.querySelectorAll<HTMLElement>('.d1-fieldCounter__aria')
    await expect(ariaRegions.length).toBe(4)
    await expect(ariaRegions[0]).toHaveAttribute('aria-live', 'polite')
    await expect(ariaRegions[0].querySelector('[aria-label]')?.getAttribute('aria-label')).toBe('Remaining 8 characters')
    await expect(ariaRegions[1].querySelector('[aria-label]')?.getAttribute('aria-label')).toBe('Only 12 chars left')
    await expect(ariaRegions[2].querySelector('[aria-label]')?.getAttribute('aria-label')).toBe('Character limit reached!')
    await expect(ariaRegions[3].querySelector('[aria-label]')?.getAttribute('aria-label')).toBe('Remaining: 6')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Реактивность счётчика и переходы ARIA',
  render: () => ({
    components: { D1FieldCounter },
    setup() {
      const count = ref(40)
      const limit = ref(100)
      const threshold = ref(15)
      return { count, limit, threshold }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1FieldCounter
            id="reactive-counter"
            :counter="count"
            :maxlength="limit"
            :maxlength-once="threshold"
            template="Chars: [c] of [m]"
            text-character-remaining="[left] chars remaining"
            text-character-limit="Limit exceeded!"
          />
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="count += 10">+10</button>
            <button type="button" class="wiki-storybook-button" @click="count = 90">Near Limit</button>
            <button type="button" class="wiki-storybook-button" @click="count = 100">At Limit</button>
            <button type="button" class="wiki-storybook-button" @click="count = 105">Exceed</button>
            <button type="button" class="wiki-storybook-button" @click="count = 0">Reset</button>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const counter = canvasElement.querySelector<HTMLElement>('#reactive-counter')
    await expect(counter).toBeInTheDocument()

    await step('Initial state in safe range has no active ARIA region', async () => {
      await expect(counter?.textContent?.trim()).toBe('Chars: 40 of 100')
      await expect(canvasElement.querySelector('.d1-fieldCounter__aria')).toBeNull()
    })

    await step('Increment stays in safe range', async () => {
      await userEvent.click(canvas.getByRole('button', { name: '+10' }))
      await expect(counter?.textContent?.trim()).toBe('Chars: 50 of 100')
      await expect(canvasElement.querySelector('.d1-fieldCounter__aria')).toBeNull()
    })

    await step('Crossing maxlengthOnce mounts remaining ARIA live message', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Near Limit' }))
      await expect(counter?.textContent?.trim()).toBe('Chars: 90 of 100')
      const ariaLabel = canvasElement.querySelector('.d1-fieldCounter__aria [aria-label]')?.getAttribute('aria-label')
      await expect(ariaLabel).toBe('10 chars remaining')
    })

    await step('Reaching and exceeding limit announces limit text', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'At Limit' }))
      await expect(counter?.textContent?.trim()).toBe('Chars: 100 of 100')
      await expect(canvasElement.querySelector('.d1-fieldCounter__aria [aria-label]')?.getAttribute('aria-label')).toBe('Limit exceeded!')

      await userEvent.click(canvas.getByRole('button', { name: 'Exceed' }))
      await expect(counter?.textContent?.trim()).toBe('Chars: 105 of 100')
      await expect(canvasElement.querySelector('.d1-fieldCounter__aria [aria-label]')?.getAttribute('aria-label')).toBe('Limit exceeded!')
    })

    await step('Reset clears ARIA region and displays zero counter', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Reset' }))
      await expect(counter?.textContent?.trim()).toBe('Chars: 0 of 100')
      await expect(canvasElement.querySelector('.d1-fieldCounter__aria')).toBeNull()
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Условное монтирование и граничные пропы',
  render: () => ({
    components: { D1FieldCounter },
    setup() {
      const enabled = ref(false)
      return { enabled }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="conditional-host">
            <D1FieldCounter
              :counter="enabled ? 5 : undefined"
              :maxlength="enabled ? 20 : undefined"
            />
          </div>
          <div class="edge-host">
            <D1FieldCounter counter="0"/>
            <D1FieldCounter :counter="75" maxlength="100" maxlength-once="25"/>
            <D1FieldCounter :counter="90" :maxlength="100" :maxlength-once="0"/>
          </div>
          <button type="button" class="wiki-storybook-button" @click="enabled = !enabled">Toggle Counter</button>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Initially unmounted when counter and maxlength are undefined', async () => {
      await expect(canvasElement.querySelector('.conditional-host .d1-fieldCounter')).toBeNull()
    })

    await step('Toggling props mounts and unmounts the counter cleanly', async () => {
      const toggleButton = canvas.getByRole('button', { name: 'Toggle Counter' })
      await userEvent.click(toggleButton)
      const mounted = canvasElement.querySelector<HTMLElement>('.conditional-host .d1-fieldCounter')
      await expect(mounted).toBeInTheDocument()
      await expect(mounted?.textContent?.trim()).toBe('5 / 20')

      await userEvent.click(toggleButton)
      await expect(canvasElement.querySelector('.conditional-host .d1-fieldCounter')).toBeNull()
    })

    await step('String zero and string/zero maxlengthOnce edge cases', async () => {
      const edges = canvasElement.querySelectorAll<HTMLElement>('.edge-host .d1-fieldCounter')
      await expect(edges.length).toBe(3)
      await expect(edges[0].textContent?.trim()).toBe('0')
      await expect(edges[1].textContent?.trim()).toBe('75 / 100')
      await expect(edges[2].textContent?.trim()).toBe('90 / 100')

      const ariaRegions = canvasElement.querySelectorAll<HTMLElement>('.edge-host .d1-fieldCounter__aria')
      await expect(ariaRegions.length).toBe(1)
      await expect(ariaRegions[0].querySelector('[aria-label]')?.getAttribute('aria-label')).toBe('Remaining 25 characters')
    })
  }
}`,...N.parameters?.docs?.source}}}})))()}export{F as a,A as i,k as n,S as o,j as r,C as s,w as t};