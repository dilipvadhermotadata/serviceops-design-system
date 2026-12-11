import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{N as r,it as i,t as a}from"./vue.esm-bundler-DNBgFaE9.js";import{i as o,n as s}from"./RulesView-F3JWwFS5.js";import{n as c,t as l}from"./VariantSheet-D-YiejSQ.js";import{n as u,t as d}from"./Button-B4tzpuDt.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;e((()=>{n(),s(),a(),u(),c(),t(),{fn:f,expect:p,userEvent:m,within:h}=__STORYBOOK_MODULE_TEST__,g={title:`Components/Button`,component:d,argTypes:{variant:{control:`select`,options:[`primary`,`default`,`dashed`,`text`,`link`,`ghost`,`neutral-lightest`,`error`,`success`],description:"Visual style. Unknown names become a `button-<variant>` class on a primary button."},size:{control:`inline-radio`,options:[`small`,`default`,`large`]},shape:{control:`inline-radio`,options:[void 0,`circle`,`round`]},type:{control:`inline-radio`,options:[`button`,`submit`,`reset`],description:"Native `type` attribute"},default:{control:`text`,description:`Button label (default slot)`},onClick:{action:`click`,table:{category:`Events`}}},args:{default:`Create Request`,variant:`primary`,size:`default`,type:`button`,disabled:!1,loading:!1,block:!1,danger:!1,outline:!1,shadow:!0,rounded:!0,onClick:f()},render:e=>({components:{MButton:d},setup:()=>({args:e}),template:`<MButton v-bind="args">{{ args.default }}</MButton>`}),parameters:{docs:{description:{component:"Buttons start an action. Use **one** primary button per view for the main\naction; secondary actions use `default` or `text`."}}}},_={},v=[`primary`,`default`,`dashed`,`link`,`text`,`success`,`error`,`warning`,`info`,`neutral`,`neutral-light`,`neutral-lighter`,`neutral-lightest`,`transparent`,`outline`,`primary-alt`,`ghost`,`icon`,`card-action`],y=()=>r(i(`MIcon`),{name:`pencil`}),b={render:()=>({components:{MButton:d},template:`
      <div class="sb-row">
        <MButton variant="primary">Primary</MButton>
        <MButton variant="default">Default</MButton>
        <MButton variant="dashed">Dashed</MButton>
        <MButton variant="text">Text</MButton>
        <MButton variant="link">Link</MButton>
        <MButton variant="neutral-lightest">Neutral</MButton>
        <MButton variant="primary" danger>Danger</MButton>
        <MButton variant="primary" outline>Outline</MButton>
      </div>`})},x={render:()=>({components:{MButton:d},template:`
      <div class="sb-row">
        <MButton size="small">Small</MButton>
        <MButton>Default</MButton>
        <MButton size="large">Large</MButton>
      </div>`})},S={render:()=>({components:{MButton:d},template:`
      <div class="sb-row">
        <MButton>Enabled</MButton>
        <MButton disabled>Disabled</MButton>
        <MButton loading>Saving</MButton>
        <MButton variant="default" disabled>Default disabled</MButton>
      </div>`})},C={render:()=>({components:{MButton:d},template:`
      <div class="sb-row">
        <MButton><template #icon><MIcon name="plus" class="mr-1" /></template>Add</MButton>
        <MButton shape="circle" variant="default" aria-label="Settings"><MIcon name="cog" /></MButton>
      </div>`})},w={args:{block:!0,default:`Full-width action`}},T={args:{default:`Save`},play:async({canvasElement:e,args:t})=>{let n=h(e).getByRole(`button`,{name:/save/i});await m.click(n),await p(t.onClick).toHaveBeenCalledTimes(1)}},E=o(`Button`),D=l({component:d,name:`MButton`,slot:`Button`,intro:`Grey chip = uses in the product code. Red = offered but never used. Amber = written in the product but not a value the button supports.`,sections:[{prop:`variant`,default:`primary`,values:v},{title:`variant + outline`,hint:`link, text and ghost cannot be outlined`,prop:`variant`,default:`primary`,with:{outline:!0},values:v.filter(e=>![`link`,`text`,`ghost`].includes(e))},{prop:`size`,default:`default`,values:[`small`,`default`,`large`]},{prop:`shape`,default:`default`,values:[`default`,`round`,`circle`],slot:e=>e.label===`circle`?r(i(`MIcon`),{name:`plus`}):`Button`},{title:`Icon-only, circle`,hint:`the most common pattern in the product`,prop:`variant`,default:`primary`,with:{shape:`circle`},values:[`primary`,`default`,`neutral-lighter`,`transparent`,`error`,`icon`],slot:y},{title:`shadow`,hint:`on by default`,prop:`shadow`,default:`true`,values:[!0,!1]},{title:`type (native button type)`,hint:`not the style: values like "primary" here do nothing`,prop:`type`,default:`button`,values:[`button`,`submit`,`reset`]},{title:`With icon`,items:[{label:`#icon slot`,props:{},slot:()=>[r(i(`MIcon`),{name:`plus`,class:`mr-1`}),`Create`]},{label:`icon in text`,props:{variant:`default`},slot:()=>[r(i(`MIcon`),{name:`download`,class:`mr-2`}),`Export`]}]},{title:`States`,items:[{label:`disabled`,props:{disabled:!0}},{label:`loading`,props:{loading:!0}},{label:`danger`,props:{danger:!0}},{label:`block`,props:{block:!0},wrap:e=>r(`div`,{style:`width:220px`},[e])}]}]}),O=[`Playground`,`Variants`,`Sizes`,`States`,`WithIcon`,`Block`,`ClickBehaviour`,`Rules`,`AllVariants`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MButton },
    template: \`
      <div class="sb-row">
        <MButton variant="primary">Primary</MButton>
        <MButton variant="default">Default</MButton>
        <MButton variant="dashed">Dashed</MButton>
        <MButton variant="text">Text</MButton>
        <MButton variant="link">Link</MButton>
        <MButton variant="neutral-lightest">Neutral</MButton>
        <MButton variant="primary" danger>Danger</MButton>
        <MButton variant="primary" outline>Outline</MButton>
      </div>\`,
  }),
}`,...b.parameters?.docs?.source},description:{story:`Every variant, size and shape, with how often the product uses each one.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MButton },
    template: \`
      <div class="sb-row">
        <MButton size="small">Small</MButton>
        <MButton>Default</MButton>
        <MButton size="large">Large</MButton>
      </div>\`,
  }),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MButton },
    template: \`
      <div class="sb-row">
        <MButton>Enabled</MButton>
        <MButton disabled>Disabled</MButton>
        <MButton loading>Saving</MButton>
        <MButton variant="default" disabled>Default disabled</MButton>
      </div>\`,
  }),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MButton },
    template: \`
      <div class="sb-row">
        <MButton><template #icon><MIcon name="plus" class="mr-1" /></template>Add</MButton>
        <MButton shape="circle" variant="default" aria-label="Settings"><MIcon name="cog" /></MButton>
      </div>\`,
  }),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ args: { block: true, default: 'Full-width action' } }`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: { default: 'Save' },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button', { name: /save/i })
    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalledTimes(1)
  },
}`,...T.parameters?.docs?.source},description:{story:"Interaction test: clicking fires `click` once; a disabled button does not.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`rulesStory('Button')`,...E.parameters?.docs?.source},description:{story:`Last on the page: which variant for which use case (CODE SUGGESTED; DEV SUGGESTED has its own page).`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`allVariants({
  component: MButton,
  name: 'MButton',
  slot: 'Button',
  intro:
    'Grey chip = uses in the product code. Red = offered but never used. Amber = written in the product but not a value the button supports.',
  sections: [
    { prop: 'variant', default: 'primary', values: VARIANTS },
    { title: 'variant + outline', hint: 'link, text and ghost cannot be outlined', prop: 'variant', default: 'primary', with: { outline: true }, values: VARIANTS.filter((v) => !['link', 'text', 'ghost'].includes(v)) },
    { prop: 'size', default: 'default', values: ['small', 'default', 'large'] },
    { prop: 'shape', default: 'default', values: ['default', 'round', 'circle'], slot: (i) => (i.label === 'circle' ? h(resolveComponent('MIcon'), { name: 'plus' }) : 'Button') },
    {
      title: 'Icon-only, circle',
      hint: 'the most common pattern in the product',
      prop: 'variant',
      default: 'primary',
      with: { shape: 'circle' },
      values: ['primary', 'default', 'neutral-lighter', 'transparent', 'error', 'icon'],
      slot: pencil,
    },
    {
      title: 'shadow',
      hint: 'on by default',
      prop: 'shadow',
      default: 'true',
      values: [true, false],
    },
    {
      title: 'type (native button type)',
      hint: 'not the style: values like "primary" here do nothing',
      prop: 'type',
      default: 'button',
      values: ['button', 'submit', 'reset'],
    },
    {
      title: 'With icon',
      items: [
        { label: '#icon slot', props: {}, slot: () => [h(resolveComponent('MIcon'), { name: 'plus', class: 'mr-1' }), 'Create'] },
        { label: 'icon in text', props: { variant: 'default' }, slot: () => [h(resolveComponent('MIcon'), { name: 'download', class: 'mr-2' }), 'Export'] },
      ],
    },
    {
      title: 'States',
      items: [
        { label: 'disabled', props: { disabled: true } },
        { label: 'loading', props: { loading: true } },
        { label: 'danger', props: { danger: true } },
        { label: 'block', props: { block: true }, wrap: (el) => h('div', { style: 'width:220px' }, [el]) },
      ],
    },
  ],
})`,...D.parameters?.docs?.source}}}}))();export{D as AllVariants,w as Block,T as ClickBehaviour,_ as Playground,E as Rules,x as Sizes,S as States,b as Variants,C as WithIcon,O as __namedExportsOrder,g as default};