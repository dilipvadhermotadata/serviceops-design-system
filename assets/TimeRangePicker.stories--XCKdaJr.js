import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{i as a,n as o}from"./data-filters-BJbioq96.js";import{Hi as s,Ui as c,n as l,t as u}from"./iframe-Be0r8N0f.js";import{Lt as d,Rt as f}from"./suggested-BHE8RDF5.js";import{r as p,t as m}from"./AutoVariants-CdN6_Ohk.js";var h,g=e((()=>{c(),u(),c(),h=l(s)})),_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;e((()=>{n(),i(),g(),a(),f(),p(),t(),{fn:_,expect:v,userEvent:y,within:b,waitFor:x}=__STORYBOOK_MODULE_TEST__,d(),S=Date.UTC(2026,10,1,0,0),C=Date.UTC(2026,10,30,23,59),w={title:`App Components/Forms/Time Range Picker`,component:h,parameters:{layout:`padded`,docs:{description:{component:"Dashboard / report time filter: a pill showing the active range that opens a\npanel with an **absolute range** (From/To date pickers + Apply) and a\nsearchable list of **quick ranges** (Today, Last 7 Days, This Month …).\n\n`modelValue` is the board's data filter `{ timeType, startDate, endDate }`; the\npicker never mutates it — it emits `change` with the new filter and the host\nstores it. A preset shows its name; a custom range shows the resolved dates.\nFor a single date field use `FlotoDatePicker`."}}},argTypes:{modelValue:{control:`object`,description:"`{ timeType, startDate, endDate }` (epoch ms). Required."},onChange:{action:`change`,table:{category:`Events`}},trigger:{control:!1,description:"Custom trigger; receives `label`, `resolvedRange`.",table:{category:`Slots`}},header:{control:!1,description:`Content above the panel.`,table:{category:`Slots`}}},args:{modelValue:{timeType:`last_7_days`,...o(`last_7_days`)},onChange:_()},render:e=>({components:{FlotoTimeRangePicker:h},setup(){let t=r(e.modelValue);return{filter:t,onChange:n=>{t.value=n,e.onChange?.(n)}}},template:`
      <div class="flex justify-end" style="width:760px; min-height:460px">
        <FlotoTimeRangePicker :model-value="filter" @change="onChange" />
      </div>`})},T={},E={play:async({canvasElement:e,args:t})=>{let n=b(e),r=b(document.body);await y.click(await n.findByRole(`button`,{name:/last 7 days/i})),await y.click(await r.findByText(`This Month`)),await x(()=>v(t.onChange).toHaveBeenCalledWith(v.objectContaining({timeType:`this_month`}))),await v(n.getByRole(`button`,{name:/this month/i})).toBeInTheDocument()}},D={play:async({canvasElement:e})=>{let t=b(e),n=b(document.body);await y.click(await t.findByRole(`button`,{name:/last 7 days/i}));let r=await n.findByPlaceholderText(/search quick ranges/i);await y.type(r,`last`),await x(()=>v(n.queryByText(`Today`)).toBeNull()),await v(n.getByText(`Last Month`)).toBeInTheDocument(),await y.clear(r),await y.type(r,`fortnight`),await v(await n.findByText(/no result found/i)).toBeInTheDocument()}},O={args:{modelValue:{timeType:`custom`,startDate:S,endDate:C}}},k={args:{modelValue:{timeType:`today`,...o(`today`)}}},A={args:{modelValue:{timeType:`custom`,startDate:S,endDate:C}},play:async({canvasElement:e,args:t})=>{let n=b(e),r=b(document.body);await y.click(await n.findByRole(`button`));let i=await r.findByRole(`button`,{name:/apply time range/i});await x(()=>v(i).toBeEnabled()),await y.click(i),await x(()=>v(t.onChange).toHaveBeenCalledWith({timeType:`custom`,startDate:S,endDate:C}))}},j={render:e=>({components:{FlotoTimeRangePicker:h},setup(){return{filter:r(e.modelValue)}},template:`
      <div style="width:760px; min-height:460px">
        <FlotoTimeRangePicker :model-value="filter" @change="filter = $event">
          <template #trigger="{ label, resolvedRange }">
            <a class="cursor-pointer" :title="resolvedRange"><MIcon name="calendar" class="mr-1" />{{ label }}</a>
          </template>
        </FlotoTimeRangePicker>
      </div>`})},M=m(w,`FlotoTimeRangePicker`),N=[`Playground`,`PickQuickRange`,`SearchQuickRanges`,`CustomRange`,`Today`,`ApplyAbsoluteRange`,`CustomTrigger`,`AllVariants`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)
    await userEvent.click(await canvas.findByRole('button', { name: /last 7 days/i }))
    await userEvent.click(await body.findByText('This Month'))
    await waitFor(() =>
      expect(args.onChange).toHaveBeenCalledWith(expect.objectContaining({ timeType: 'this_month' }))
    )
    await expect(canvas.getByRole('button', { name: /this month/i })).toBeInTheDocument()
  },
}`,...E.parameters?.docs?.source},description:{story:"Open the panel and pick a quick range: `change` fires with `timeType` + resolved dates.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)
    await userEvent.click(await canvas.findByRole('button', { name: /last 7 days/i }))
    const search = await body.findByPlaceholderText(/search quick ranges/i)
    await userEvent.type(search, 'last')
    await waitFor(() => expect(body.queryByText('Today')).toBeNull())
    await expect(body.getByText('Last Month')).toBeInTheDocument()
    await userEvent.clear(search)
    await userEvent.type(search, 'fortnight')
    await expect(await body.findByText(/no result found/i)).toBeInTheDocument()
  },
}`,...D.parameters?.docs?.source},description:{story:`Typing in the search box filters the quick ranges.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { modelValue: { timeType: 'custom', startDate: NOV_1, endDate: NOV_30 } },
}`,...O.parameters?.docs?.source},description:{story:`A custom range has no name, so the pill shows the resolved dates.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { modelValue: { timeType: 'today', ...getDateRangeFromOption('today') } },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { modelValue: { timeType: 'custom', startDate: NOV_1, endDate: NOV_30 } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)
    await userEvent.click(await canvas.findByRole('button'))
    const apply = await body.findByRole('button', { name: /apply time range/i })
    await waitFor(() => expect(apply).toBeEnabled())
    await userEvent.click(apply)
    await waitFor(() =>
      expect(args.onChange).toHaveBeenCalledWith({ timeType: 'custom', startDate: NOV_1, endDate: NOV_30 })
    )
  },
}`,...A.parameters?.docs?.source},description:{story:`Apply an absolute range seeded from the current window.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FlotoTimeRangePicker },
    setup() {
      const filter = ref(args.modelValue)
      return { filter }
    },
    template: \`
      <div style="width:760px; min-height:460px">
        <FlotoTimeRangePicker :model-value="filter" @change="filter = $event">
          <template #trigger="{ label, resolvedRange }">
            <a class="cursor-pointer" :title="resolvedRange"><MIcon name="calendar" class="mr-1" />{{ label }}</a>
          </template>
        </FlotoTimeRangePicker>
      </div>\`,
  }),
}`,...j.parameters?.docs?.source},description:{story:"Custom trigger via the `trigger` slot.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoTimeRangePicker')`,...M.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...M.parameters?.docs?.description}}}}))();export{M as AllVariants,A as ApplyAbsoluteRange,O as CustomRange,j as CustomTrigger,E as PickQuickRange,T as Playground,D as SearchQuickRanges,k as Today,N as __namedExportsOrder,w as default};