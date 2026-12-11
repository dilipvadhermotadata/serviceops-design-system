import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{r as a,t as o}from"./_base-dropdown_picker-19JAJlKr.js";import{n as s,t as c}from"./iframe-Be0r8N0f.js";import{r as l,t as u}from"./AutoVariants-CdN6_Ohk.js";var d,f=e((()=>{a(),c(),a(),d=s(o)})),p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;e((()=>{n(),i(),f(),l(),t(),{expect:p,fn:m,userEvent:h,within:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v=[{key:1,text:`Service Desk`,color:`#1E88E5`},{key:2,text:`Network Team`,color:`#8E44AD`},{key:3,text:`Database Team`,color:`#F5A623`},{key:4,text:`Field Support`,color:`#3BB273`},{key:5,text:`Security Operations`,color:`#E5484D`},{key:6,text:`Application Support (Finance & HR Systems)`}],y=Array.from({length:40},(e,t)=>({key:t+1,text:`Asset ${String(t+1).padStart(3,`0`)} — Laptop`})),b=async e=>{let t=e.querySelector(`.dropdown-trigger, [role="button"], .ant-input, .ant-select, input`)||e.querySelector(`[data-picker] *`);await h.click(t)},x={title:`App Components/Pickers/Dropdown Picker`,component:d,argTypes:{options:{control:`object`,description:"Option list: `{ key, text, color?, disabled? }`."},modelValue:{control:`object`,description:"Selected key (or array of keys when `multiple`)."},multiple:{control:`boolean`,description:`Allow several selections (renders tags in the trigger).`},searchable:{control:`boolean`,description:`Show a search box above the list (local filtering).`},searchFn:{control:!1,description:"`(term, selectedItems) => Promise<options>` for server search."},transformOptionsFn:{control:!1,description:"Maps the `searchFn` result to options."},immediateSearch:{control:`boolean`,description:"Call `searchFn` on mount."},disabled:{control:`boolean`},asInput:{control:`boolean`,description:`Render the trigger as a form input.`},asTag:{control:`boolean`,description:`Render the selected value as a tag.`},textOnly:{control:`boolean`,description:`Plain-text trigger (no border/pill).`},coloredText:{control:`boolean`,description:`Colour the trigger text with the option colour.`},bordered:{control:`boolean`},allowClear:{control:`boolean`,description:`Show a clear (×) action on the trigger.`},placeholder:{control:`text`,description:`Defaults to the translated “Select”.`},size:{control:`select`,options:[void 0,`small`,`default`,`large`]},showCheckbox:{control:`boolean`,description:`Checkbox list with “Select all” (multiple only).`},maxVisibleTags:{control:`number`,description:`Tags shown in a multiple trigger before “+N”.`},showNoData:{control:`boolean`,description:`Show the empty-state illustration when there are no options.`},mandatorySelection:{control:`boolean`,description:`Hide the “unassigned” (key 0) option.`},hiddenOptionsKeys:{control:`object`},visibleOptionsKeys:{control:`object`},avoidKeyboardNavigation:{control:`boolean`},isLargeDataSet:{control:`boolean`,description:`Virtualised list for thousands of options.`},popoverPlacement:{control:`select`,options:[void 0,`bottomLeft`,`bottomRight`,`topLeft`,`topRight`]},overlayClassName:{control:`text`},unassignedValue:{control:`text`},"onUpdate:modelValue":{action:`update:modelValue`,table:{category:`Events`}},onSelected:{action:`selected`,table:{category:`Events`},description:`Emits the full selected option(s).`},onShow:{action:`show`,table:{category:`Events`}},onHide:{action:`hide`,table:{category:`Events`}},trigger:{control:!1,table:{category:`Slots`},description:"Custom trigger. Props: `toggle, show, hide, currentItem, isOpen`."},"menu-item":{control:!1,table:{category:`Slots`},description:"Custom option row. Props: `item, selectItem`."},"before-menu":{control:!1,table:{category:`Slots`}},"after-menu":{control:!1,table:{category:`Slots`}},"no-data":{control:!1,table:{category:`Slots`}}},args:{options:v,asInput:!0,multiple:!1,searchable:!1,disabled:!1,allowClear:!0},render:e=>({components:{FlotoDropdownPicker:d},setup(){return{args:e,value:r(e.modelValue)}},template:`<div style="width:280px"><FlotoDropdownPicker v-bind="args" v-model="value" /></div>`}),parameters:{docs:{description:{component:"`FlotoDropdownPicker` is the base every product picker is built on: a click-\npopover with an option list, optional search, single or multiple selection,\nkeyboard navigation (↑ ↓ Enter) and a replaceable trigger. Use it for a\nshort-to-medium list of choices (lookups, enums). For hierarchical data use\nthe tree pickers (category, department, location); for free text use `MInput`.\n\nOptions are `{ key, text, color?, disabled?, archived? }` (`id`/`value` and\n`name`/`label` also work). Archived options are hidden from the list."}}}},S={},C={},w={args:{modelValue:2}},T={args:{multiple:!0,modelValue:[1,3]}},E={args:{multiple:!0,showCheckbox:!0,modelValue:[2]}},D={args:{searchable:!0}},O={args:{disabled:!0,modelValue:1}},k={name:`Pill trigger (not as input)`,args:{asInput:!1,modelValue:4}},A={args:{modelValue:6}},j={args:{options:y,searchable:!0}},M={args:{options:[]}},N={args:{options:[],immediateSearch:!0,searchFn:e=>new Promise(t=>setTimeout(()=>t(v.filter(t=>t.text.toLowerCase().includes((e||``).toLowerCase()))),400))}},P={render:e=>({components:{FlotoDropdownPicker:d},setup(){return{args:e,value:r(3)}},template:`
      <FlotoDropdownPicker v-bind="args" v-model="value">
        <template #trigger="{ toggle, currentItem }">
          <MButton variant="default" @click="toggle">
            Assign group: {{ currentItem ? currentItem.text : 'None' }}
          </MButton>
        </template>
      </FlotoDropdownPicker>`}),args:{asInput:!1}},F={args:{"onUpdate:modelValue":m()},play:async({canvasElement:e,args:t})=>{await b(e);let n=await g(document.body).findByText(`Database Team`);await h.click(n),await _(()=>p(t[`onUpdate:modelValue`]).toHaveBeenCalledWith(3));let r=()=>[e.innerText,...[...e.querySelectorAll(`input`)].map(e=>e.value)].join(` `);await _(()=>p(r()).toContain(`Database Team`))}},I={args:{searchable:!0},play:async({canvasElement:e})=>{await b(e);let t=g(document.body),n=await t.findByPlaceholderText(/search/i);await h.type(n,`net`),await _(()=>p(t.getByText(`Network Team`)).toBeVisible()),await _(()=>p(t.queryByText(`Database Team`)).toBeNull())}},L={name:`Keyboard (↓ ↓ Enter)`,args:{"onUpdate:modelValue":m()},play:async({canvasElement:e,args:t})=>{await b(e),await g(document.body).findByText(`Service Desk`),await h.keyboard(`{ArrowDown}`),await new Promise(e=>setTimeout(e,50)),await h.keyboard(`{ArrowDown}`),await new Promise(e=>setTimeout(e,50)),await h.keyboard(`{Enter}`),await _(()=>p(t[`onUpdate:modelValue`]).toHaveBeenCalledWith(3))}},R=u(x,`FlotoDropdownPicker`,{only:[`asInput`,`searchable`,`multiple`,`allowClear`,`disabled`,`size`,`textOnly`,`asTag`]}),z=[`Playground`,`Default`,`Preselected`,`Multiple`,`MultipleWithCheckboxes`,`Searchable`,`Disabled`,`PillTrigger`,`LongContent`,`LargeList`,`Empty`,`ServerSearch`,`CustomTrigger`,`OpenAndSelect`,`SearchFilters`,`KeyboardSelect`,`AllVariants`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ args: { modelValue: 2 } }`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ args: { multiple: true, modelValue: [1, 3] } }`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: { multiple: true, showCheckbox: true, modelValue: [2] },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{ args: { searchable: true } }`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ args: { disabled: true, modelValue: 1 } }`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Pill trigger (not as input)',
  args: { asInput: false, modelValue: 4 },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ args: { modelValue: 6 } }`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ args: { options: MANY, searchable: true } }`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{ args: { options: [] } }`,...M.parameters?.docs?.source},description:{story:`No options: the list shows the shared empty state.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    options: [],
    immediateSearch: true,
    searchFn: (term) =>
      new Promise((resolve) =>
        setTimeout(
          () =>
            resolve(
              OPTIONS.filter((o) => o.text.toLowerCase().includes((term || '').toLowerCase()))
            ),
          400
        )
      ),
  },
}`,...N.parameters?.docs?.source},description:{story:"Server-side search via `searchFn` (here a fake 400 ms lookup).",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FlotoDropdownPicker },
    setup() {
      const value = ref(3)
      return { args, value }
    },
    template: \`
      <FlotoDropdownPicker v-bind="args" v-model="value">
        <template #trigger="{ toggle, currentItem }">
          <MButton variant="default" @click="toggle">
            Assign group: {{ currentItem ? currentItem.text : 'None' }}
          </MButton>
        </template>
      </FlotoDropdownPicker>\`,
  }),
  args: { asInput: false },
}`,...P.parameters?.docs?.source},description:{story:"Any element can be the trigger: the slot receives `toggle` and `currentItem`.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: { 'onUpdate:modelValue': fn() },
  play: async ({ canvasElement, args }) => {
    await openTrigger(canvasElement)
    const body = within(document.body)
    const option = await body.findByText('Database Team')
    await userEvent.click(option)
    await waitFor(() => expect(args['onUpdate:modelValue']).toHaveBeenCalledWith(3))
    // The trigger shows the choice as text or in an input, depending on the mode.
    const shown = () => [canvasElement.innerText, ...[...canvasElement.querySelectorAll('input')].map((i) => i.value)].join(' ')
    await waitFor(() => expect(shown()).toContain('Database Team'))
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: { searchable: true },
  play: async ({ canvasElement }) => {
    await openTrigger(canvasElement)
    const body = within(document.body)
    const search = await body.findByPlaceholderText(/search/i)
    await userEvent.type(search, 'net')
    await waitFor(() => expect(body.getByText('Network Team')).toBeVisible())
    await waitFor(() => expect(body.queryByText('Database Team')).toBeNull())
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Keyboard (↓ ↓ Enter)',
  args: { 'onUpdate:modelValue': fn() },
  play: async ({ canvasElement, args }) => {
    await openTrigger(canvasElement)
    await within(document.body).findByText('Service Desk')
    await userEvent.keyboard('{ArrowDown}')
    await new Promise((r) => setTimeout(r, 50))
    await userEvent.keyboard('{ArrowDown}')
    await new Promise((r) => setTimeout(r, 50))
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(args['onUpdate:modelValue']).toHaveBeenCalledWith(3))
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoDropdownPicker', {
  only: ['asInput', 'searchable', 'multiple', 'allowClear', 'disabled', 'size', 'textOnly', 'asTag'],
})`,...R.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...R.parameters?.docs?.description}}}}))();export{R as AllVariants,P as CustomTrigger,C as Default,O as Disabled,M as Empty,L as KeyboardSelect,j as LargeList,A as LongContent,T as Multiple,E as MultipleWithCheckboxes,F as OpenAndSelect,k as PillTrigger,S as Playground,w as Preselected,I as SearchFilters,D as Searchable,N as ServerSearch,z as __namedExportsOrder,x as default};