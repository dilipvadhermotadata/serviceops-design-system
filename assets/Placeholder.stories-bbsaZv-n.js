import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{t as r}from"./vue.esm-bundler-DNBgFaE9.js";import{n as i,t as a}from"./Placeholder-Lx_7wq1C.js";import{n as o,t as s}from"./iframe-Be0r8N0f.js";import{i as c,n as l}from"./RulesView-F3JWwFS5.js";import{H as u,U as d}from"./suggested-BHE8RDF5.js";import{n as f,t as p}from"./VariantSheet-D-YiejSQ.js";var m,h=e((()=>{i(),s(),i(),m=o(a)})),g,_,v,y,b,x,S,C,w,T,E;e((()=>{n(),l(),r(),f(),d(),h(),t(),{expect:g}=__STORYBOOK_MODULE_TEST__,_={title:`Components/Placeholder`,component:m,argTypes:{type:{control:`inline-radio`,options:[void 0,`list`,`bullets`],description:"Preset; empty = `lines` bars."},lines:{control:{type:`number`,min:1,max:30},description:`Bars in the default preset.`},primaryColor:{control:`text`},secondaryColor:{control:`text`},width:{control:`number`,description:`SVG width (attr).`},height:{control:`number`,description:`SVG height (attr).`},default:{control:!1,description:`Custom SVG shapes.`,table:{category:`Slots`}}},args:{type:void 0,lines:5,width:400,height:130,primaryColor:`var(--loader-primary-color)`,secondaryColor:`var(--loader-secondary-color)`},render:e=>({components:{MPlaceholder:m},setup:()=>({args:e}),template:`<div style="width:420px"><MPlaceholder v-bind="args" /></div>`}),parameters:{docs:{description:{component:'Skeleton shimmer shown while content loads, so the layout doesn\'t jump. Built\non `vue-content-loader`: `type` picks a preset (`list`, `bullets`) or the\ndefault stack of `lines` bars; the default slot takes custom SVG shapes\n(`<rect>`, `<circle>`). Width/height pass through as SVG attributes. In the\nproduct, pass `primary-color="var(--loader-primary-color)"` and\n`secondary-color="var(--loader-secondary-color)"` so it follows the theme. For\nknown-length work use `MProgress`.'}}}},v={play:async({canvasElement:e})=>{await g(e.querySelectorAll(`svg rect`).length).toBeGreaterThan(0)}},y={args:{lines:8,height:200}},b={args:{type:`list`}},x={args:{type:`bullets`}},S={render:()=>({components:{MPlaceholder:m},template:`
      <div class="sb-col" style="width:560px">
        <MPlaceholder v-for="n in 3" :key="n" :width="560" :height="56"
          primary-color="var(--loader-primary-color)" secondary-color="var(--loader-secondary-color)">
          <circle cx="20" cy="28" r="16" />
          <rect x="48" y="12" rx="4" ry="4" width="300" height="12" />
          <rect x="48" y="34" rx="4" ry="4" width="180" height="10" />
          <rect x="460" y="20" rx="8" ry="8" width="80" height="16" />
        </MPlaceholder>
      </div>`})},C={args:{primaryColor:`#eef2f6`,secondaryColor:`#dee5ed`}},w=c(`Placeholder`),T=p({component:m,name:`MPlaceholder`,wrap:u(240),sections:[{prop:`type`,default:`default`,values:[`default`,`list`,`bullets`],props:{lines:4}},{title:`lines`,items:[3,6].map(e=>({label:`lines=${e}`,props:{lines:e},count:0}))}]}),E=[`Playground`,`Lines`,`List`,`Bullets`,`TicketRowSkeleton`,`StaticColors`,`Rules`,`AllVariants`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('svg rect').length).toBeGreaterThan(0)
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ args: { lines: 8, height: 200 } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: { type: 'list' } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { type: 'bullets' } }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MPlaceholder },
    template: \`
      <div class="sb-col" style="width:560px">
        <MPlaceholder v-for="n in 3" :key="n" :width="560" :height="56"
          primary-color="var(--loader-primary-color)" secondary-color="var(--loader-secondary-color)">
          <circle cx="20" cy="28" r="16" />
          <rect x="48" y="12" rx="4" ry="4" width="300" height="12" />
          <rect x="48" y="34" rx="4" ry="4" width="180" height="10" />
          <rect x="460" y="20" rx="8" ry="8" width="80" height="16" />
        </MPlaceholder>
      </div>\`,
  }),
}`,...S.parameters?.docs?.source},description:{story:`Custom shapes: a ticket-list row skeleton (avatar, subject, meta).`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ args: { primaryColor: '#eef2f6', secondaryColor: '#dee5ed' } }`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`rulesStory('Placeholder')`,...w.parameters?.docs?.source},description:{story:`Loader shapes and line counts, with product usage.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`allVariants({
  component: MPlaceholder,
  name: 'MPlaceholder',
  wrap: box(240),
  sections: [
    { prop: 'type', default: 'default', values: ['default', 'list', 'bullets'], props: { lines: 4 } },
    { title: 'lines', items: [3, 6].map((n) => ({ label: \`lines=\${n}\`, props: { lines: n }, count: 0 })) },
  ],
})`,...T.parameters?.docs?.source}}}}))();export{T as AllVariants,x as Bullets,y as Lines,b as List,v as Playground,w as Rules,C as StaticColors,S as TicketRowSkeleton,E as __namedExportsOrder,_ as default};