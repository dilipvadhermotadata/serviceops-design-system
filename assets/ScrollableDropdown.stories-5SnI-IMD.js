import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i,y as a}from"./vue.esm-bundler-DNBgFaE9.js";import{aa as o,ia as s,n as c,t as l}from"./iframe-Be0r8N0f.js";import{r as u,t as d}from"./AutoVariants-CdN6_Ohk.js";var f,p=e((()=>{o(),l(),o(),f=c(s)})),m,h,g,_,v,y,b,x,S,C,w,T,E,D;e((()=>{n(),i(),p(),u(),t(),{fn:m,expect:h,userEvent:g,within:_,waitFor:v}=__STORYBOOK_MODULE_TEST__,y=[{key:`my_open`,text:`My Open Incidents`},{key:`unassigned`,text:`Unassigned Incidents`},{key:`sla_breached`,text:`SLA Breached`},{key:`due_today`,text:`Due Today`},{key:`awaiting_approval`,text:`Awaiting My Approval`},{key:`major`,text:`Major Incidents`},{key:`vip`,text:`VIP Requesters`},{key:`reopened`,text:`Reopened This Week`},{key:`network`,text:`Network Team Queue`},{key:`hardware`,text:`Hardware Requests`},{key:`onboarding`,text:`Onboarding Requests`},{key:`all`,text:`All Incidents`}],b={title:`App Components/Forms/Scrollable Dropdown`,component:f,argTypes:{modelValue:{control:`text`,description:"Selected key (or array with `multiple`)."},options:{control:`object`,description:"`[{ key, text }]`."},filteredOptions:{control:`object`,description:`Overrides the displayed list (host-side filtering).`},multiple:{control:`boolean`},disabled:{control:`boolean`},avoidKeyboardNavigation:{control:`boolean`,description:`Disable ↑/↓/Enter handling.`},showNoData:{control:`boolean`,description:"Show `FlotoNoData` when there are no options."},trigger:{control:`inline-radio`,options:[`click`,`hover`]},overlayClassName:{control:`text`},"onUpdate:model-value":{action:`update:model-value`,table:{category:`Events`}},onShow:{action:`show`,table:{category:`Events`}},onHide:{action:`hide`,table:{category:`Events`}},"trigger-slot":{name:`trigger (slot)`,control:!1,description:"`{ show, hide, toggle }`.",table:{category:`Slots`}},"before-menu":{control:!1,table:{category:`Slots`}},"after-menu":{control:!1,table:{category:`Slots`}},"menu-item":{control:!1,description:"`{ item, selectItem }`.",table:{category:`Slots`}},"no-data":{control:!1,table:{category:`Slots`}}},args:{modelValue:`my_open`,options:y,multiple:!1,disabled:!1,avoidKeyboardNavigation:!1,showNoData:!0,trigger:`click`,overlayClassName:`picker-overlay`,"onUpdate:model-value":m(),onShow:m(),onHide:m()},render:e=>({components:{FlotoScrollDropdown:f},setup(){let t=r(e.modelValue),n=a(()=>(e.options.find(e=>e.key===t.value)||{}).text||`Select a view`),i=n=>{t.value=n,e[`onUpdate:model-value`]?.(n)},{"onUpdate:model-value":o,...s}=e;return{args:s,value:t,label:n,onUpdate:i}},template:`
      <div style="min-height:380px">
        <FlotoScrollDropdown v-bind="args" :model-value="value" @update:model-value="onUpdate">
          <template #trigger>
            <MButton variant="neutral-lightest" :shadow="false" data-testid="trigger">
              {{ label }} <MIcon name="chevron-down" class="ml-1" />
            </MButton>
          </template>
        </FlotoScrollDropdown>
      </div>`}),parameters:{docs:{description:{component:"Low-level popover menu behind most product pickers (registered as\n`FlotoScrollDropdown`): a trigger slot, a scrollable menu of `options`\n(`{ key, text }`), keyboard navigation (↑/↓/Enter), `before-menu` /\n`after-menu` slots (search box, footer action) and a `no-data` state.\nSingle selection emits the item `key` and closes; `multiple` toggles values.\n\nPrefer `FlotoDropdownPicker` (search, tags, async options) for form fields;\nuse this only for custom triggers such as header selectors."}}}},x={},S={play:async({canvasElement:e,args:t})=>{let n=_(e),r=_(document.body);await g.click(await n.findByTestId(`trigger`)),await g.click(await r.findByText(`SLA Breached`)),await v(()=>h(t[`onUpdate:model-value`]).toHaveBeenCalledWith(`sla_breached`)),await v(()=>h(n.getByTestId(`trigger`)).toHaveTextContent(`SLA Breached`))}},C={render:e=>({components:{FlotoScrollDropdown:f},setup(){let t=r(`my_open`),n=r(``);return{args:e,value:t,term:n,filtered:a(()=>y.filter(e=>e.text.toLowerCase().includes(n.value.toLowerCase()))),label:a(()=>(y.find(e=>e.key===t.value)||{}).text),SAVED_SEARCHES:y}},template:`
      <div style="min-height:420px">
        <FlotoScrollDropdown v-model="value" :options="SAVED_SEARCHES" :filtered-options="filtered" avoid-keyboard-navigation>
          <template #trigger>
            <MButton variant="neutral-lightest" :shadow="false" data-testid="trigger">{{ label }} <MIcon name="chevron-down" class="ml-1" /></MButton>
          </template>
          <template #before-menu>
            <div class="p-2"><MInput v-model="term" placeholder="Search views" /></div>
          </template>
          <template #after-menu>
            <div class="p-2 border-t border-[var(--border-color)]"><a class="cursor-pointer"><MIcon name="cog" class="mr-1" />Manage views</a></div>
          </template>
        </FlotoScrollDropdown>
      </div>`}),play:async({canvasElement:e})=>{let t=_(document.body);await g.click(await _(e).findByTestId(`trigger`)),await g.type(await t.findByPlaceholderText(`Search views`),`request`),await v(()=>h(t.queryByText(`Due Today`)).toBeNull()),await h(t.getByText(`Hardware Requests`)).toBeInTheDocument()}},w={args:{options:[],modelValue:void 0}},T={args:{disabled:!0}},E=d(b,`FlotoScrollDropdown`),D=[`Playground`,`SelectItem`,`WithSearchAndFooter`,`Empty`,`Disabled`,`AllVariants`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)
    await userEvent.click(await canvas.findByTestId('trigger'))
    await userEvent.click(await body.findByText('SLA Breached'))
    await waitFor(() => expect(args['onUpdate:model-value']).toHaveBeenCalledWith('sla_breached'))
    // The label re-renders just after the event; wait for it.
    await waitFor(() => expect(canvas.getByTestId('trigger')).toHaveTextContent('SLA Breached'))
  },
}`,...S.parameters?.docs?.source},description:{story:`Click the trigger, pick an item: emits the key and closes.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FlotoScrollDropdown },
    setup() {
      const value = ref('my_open')
      const term = ref('')
      const filtered = computed(() =>
        SAVED_SEARCHES.filter((o) => o.text.toLowerCase().includes(term.value.toLowerCase()))
      )
      const label = computed(() => (SAVED_SEARCHES.find((o) => o.key === value.value) || {}).text)
      return { args, value, term, filtered, label, SAVED_SEARCHES }
    },
    template: \`
      <div style="min-height:420px">
        <FlotoScrollDropdown v-model="value" :options="SAVED_SEARCHES" :filtered-options="filtered" avoid-keyboard-navigation>
          <template #trigger>
            <MButton variant="neutral-lightest" :shadow="false" data-testid="trigger">{{ label }} <MIcon name="chevron-down" class="ml-1" /></MButton>
          </template>
          <template #before-menu>
            <div class="p-2"><MInput v-model="term" placeholder="Search views" /></div>
          </template>
          <template #after-menu>
            <div class="p-2 border-t border-[var(--border-color)]"><a class="cursor-pointer"><MIcon name="cog" class="mr-1" />Manage views</a></div>
          </template>
        </FlotoScrollDropdown>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const body = within(document.body)
    await userEvent.click(await within(canvasElement).findByTestId('trigger'))
    await userEvent.type(await body.findByPlaceholderText('Search views'), 'request')
    await waitFor(() => expect(body.queryByText('Due Today')).toBeNull())
    await expect(body.getByText('Hardware Requests')).toBeInTheDocument()
  },
}`,...C.parameters?.docs?.source},description:{story:"Search box in `before-menu`, host-side filtering via `filteredOptions`, footer in `after-menu`.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ args: { options: [], modelValue: undefined } }`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoScrollDropdown')`,...E.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...E.parameters?.docs?.description}}}}))();export{E as AllVariants,T as Disabled,w as Empty,x as Playground,S as SelectItem,C as WithSearchAndFooter,D as __namedExportsOrder,b as default};