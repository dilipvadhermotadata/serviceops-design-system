import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{n as a,t as o}from"./Timepicker-DgDvW-Hs.js";import{n as s,t as c}from"./iframe-Be0r8N0f.js";import{n as l,t as u}from"./VariantSheet-D-YiejSQ.js";import{a as d,i as f,n as p}from"./_variant-items-BVap0D92.js";var m,h=e((()=>{a(),c(),a(),m=s(o)})),g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;e((()=>{n(),i(),h(),l(),p(),t(),{fn:g,expect:_,userEvent:v,within:y,waitFor:b}=__STORYBOOK_MODULE_TEST__,x={title:`Components/TimePicker`,component:m,argTypes:{value:{control:`text`,description:"Current time — a string in `format`, timestamp, Date or moment."},format:{control:`select`,options:[`hh:mm A`,`HH:mm`,`HH:mm:ss`,`hh:mm:ss A`],description:`Moment format of the value and input.`},use12Hours:{control:`boolean`,description:`AM/PM columns in the panel.`},placeholder:{control:`text`},allowClear:{control:`boolean`},editable:{control:`boolean`,description:`Allow typing the time into a masked input.`},disabled:{control:`boolean`},autoFocus:{control:`boolean`},disabledHours:{control:!1,description:"`() => number[]` — hours that cannot be picked."},disabledMinutes:{control:!1,description:"`(hour) => number[]` — minutes that cannot be picked."},defaultValue:{control:!1},onChange:{action:`change`,description:"`(formatted, moment)`; `(undefined, undefined)` when cleared.",table:{category:`Events`}},"onInput-error":{action:`input-error`,table:{category:`Events`}},onShow:{action:`show`,table:{category:`Events`}},onHide:{action:`hide`,table:{category:`Events`}}},args:{value:`09:30 AM`,format:`hh:mm A`,use12Hours:!0,placeholder:`Select...`,allowClear:!0,editable:!1,disabled:!1,onChange:g()},render:e=>({components:{MTimePicker:m},setup(){let t=r(e.value);return{args:e,value:t,onChange:(n,r)=>{t.value=n,e.onChange?.(n,r)}}},template:`
      <div style="width:220px">
        <MTimePicker v-bind="args" :value="value" @change="onChange" />
      </div>`}),parameters:{docs:{description:{component:"Picks a time of day (business hours, shift start, maintenance window). Not\n`v-model`: pass `value` (a string in `format`, a timestamp, a Date or a\nmoment) and listen to `change(formattedString, moment)`. For a date, or a\ndate + time, use `MDatePicker`."}}}},S={},C={args:{value:`18:00`,format:`HH:mm`,use12Hours:!1}},w={args:{value:`23:59:59`,format:`HH:mm:ss`,use12Hours:!1}},T={args:{value:void 0,placeholder:`Shift start`}},E={args:{disabled:!0}},D={args:{value:void 0,format:`HH:mm`,use12Hours:!1,placeholder:`Between 09:00 and 18:00`,disabledHours:()=>[0,1,2,3,4,5,6,7,8,19,20,21,22,23]},play:async({canvasElement:e})=>{await v.click(y(e).getByRole(`combobox`)),await b(()=>_(document.querySelector(`.mx-datepicker-popup`)).toBeTruthy());let t=document.querySelectorAll(`.mx-datepicker-popup .mx-time-column:first-child .mx-time-item.disabled`);await _(t.length).toBeGreaterThan(0)}},O={args:{value:void 0,editable:!0,format:`HH:mm`,use12Hours:!1,placeholder:`HH:mm`},play:async({canvasElement:e,args:t})=>{let n=y(e).getByRole(`combobox`);await v.click(n),await v.keyboard(`1445`),await v.keyboard(`{Enter}`),await b(()=>_(n).toHaveValue(`14:45`)),await _(t.onChange).toHaveBeenCalledWith(`14:45`,_.anything())}},k={args:{value:`09:00`,format:`HH:mm`,use12Hours:!1},play:async({canvasElement:e,args:t})=>{let n=y(e).getByRole(`combobox`);await v.click(n),await b(()=>_(document.querySelector(`.mx-datepicker-popup .mx-time-item`)).toBeTruthy());let r=document.querySelectorAll(`.mx-datepicker-popup .mx-time-column:first-child .mx-time-item`);await v.click(r[11]),await b(()=>_(t.onChange).toHaveBeenCalled()),await b(()=>_(n).toHaveValue(`11:00`))}},A=u({component:m,name:`MTimePicker`,base:{value:`18:00`},wrap:d(160),sections:[f(`MTimePicker`,`format`,[`hh:mm A`,`HH:mm`,`HH:mm:ss`],{default:`hh:mm A`,itemProps:e=>({format:e,use12Hours:e===`hh:mm A`})}),f(`MTimePicker`,`use12Hours`,[!0,!1],{default:!0,itemProps:e=>({use12Hours:e,format:e?`hh:mm A`:`HH:mm`})}),f(`MTimePicker`,`size`,[`small`,`middle`,`large`],{default:`middle`}),f(`MTimePicker`,`allowClear`,[!0,!1],{default:!0}),f(`MTimePicker`,`editable`,[!1,!0],{default:!1}),f(`MTimePicker`,`disabled`,[!1,!0],{default:!1})]}),j=[`Playground`,`TwentyFourHour`,`WithSeconds`,`Empty`,`Disabled`,`BusinessHoursOnly`,`TypedInput`,`OpenAndPick`,`AllVariants`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ args: { value: '18:00', format: 'HH:mm', use12Hours: false } }`,...C.parameters?.docs?.source},description:{story:`MTimePicker formats and states, with product usage.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ args: { value: '23:59:59', format: 'HH:mm:ss', use12Hours: false } }`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ args: { value: undefined, placeholder: 'Shift start' } }`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    value: undefined,
    format: 'HH:mm',
    use12Hours: false,
    placeholder: 'Between 09:00 and 18:00',
    disabledHours: () => [0, 1, 2, 3, 4, 5, 6, 7, 8, 19, 20, 21, 22, 23],
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('combobox'))
    await waitFor(() => expect(document.querySelector('.mx-datepicker-popup')).toBeTruthy())
    const disabled = document.querySelectorAll('.mx-datepicker-popup .mx-time-column:first-child .mx-time-item.disabled')
    await expect(disabled.length).toBeGreaterThan(0)
  },
}`,...D.parameters?.docs?.source},description:{story:`Business hours only: hours before 9 and after 18 are disabled.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { value: undefined, editable: true, format: 'HH:mm', use12Hours: false, placeholder: 'HH:mm' },
  play: async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByRole('combobox')
    await userEvent.click(input)
    await userEvent.keyboard('1445')
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(input).toHaveValue('14:45'))
    await expect(args.onChange).toHaveBeenCalledWith('14:45', expect.anything())
  },
}`,...O.parameters?.docs?.source},description:{story:`Typed entry: digits fill the hour and minute sections, Enter commits.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { value: '09:00', format: 'HH:mm', use12Hours: false },
  play: async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByRole('combobox')
    await userEvent.click(input)
    await waitFor(() => expect(document.querySelector('.mx-datepicker-popup .mx-time-item')).toBeTruthy())
    const hours = document.querySelectorAll('.mx-datepicker-popup .mx-time-column:first-child .mx-time-item')
    await userEvent.click(hours[11])
    await waitFor(() => expect(args.onChange).toHaveBeenCalled())
    await waitFor(() => expect(input).toHaveValue('11:00'))
  },
}`,...k.parameters?.docs?.source},description:{story:"Opening the panel and clicking an hour emits `change`.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`allVariants({
  component: MTimePicker,
  name: 'MTimePicker',
  base: { value: '18:00' },
  wrap: width(160),
  sections: [
    section('MTimePicker', 'format', ['hh:mm A', 'HH:mm', 'HH:mm:ss'], {
      default: 'hh:mm A',
      itemProps: (v) => ({ format: v, use12Hours: v === 'hh:mm A' }),
    }),
    section('MTimePicker', 'use12Hours', [true, false], { default: true, itemProps: (v) => ({ use12Hours: v, format: v ? 'hh:mm A' : 'HH:mm' }) }),
    section('MTimePicker', 'size', ['small', 'middle', 'large'], { default: 'middle' }),
    section('MTimePicker', 'allowClear', [true, false], { default: true }),
    section('MTimePicker', 'editable', [false, true], { default: false }),
    section('MTimePicker', 'disabled', [false, true], { default: false }),
  ],
})`,...A.parameters?.docs?.source}}}}))();export{A as AllVariants,D as BusinessHoursOnly,E as Disabled,T as Empty,k as OpenAndPick,S as Playground,C as TwentyFourHour,O as TypedInput,w as WithSeconds,j as __namedExportsOrder,x as default};