import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{G as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{n as a,r as o}from"./brandingStore-DcJTOJNb.js";import{n as s,r as c,t as l}from"./utils-Dt7VZslx.js";import{Gi as u,Wi as d,n as f,t as p}from"./iframe-Be0r8N0f.js";import{r as m,t as h}from"./AutoVariants-CdN6_Ohk.js";var g,_=e((()=>{u(),p(),u(),g=f(d)})),v,y,b,x,S,C,w,T,E,D;e((()=>{n(),i(),_(),a(),s(),m(),t(),{expect:v,waitFor:y}=__STORYBOOK_MODULE_TEST__,b=`custom-theme-style-tag`,x=(e,t)=>({...c(l),"general@@light_theme@@--primary":e,"general@@light_theme@@--primary-alt":t}),S={title:`App Components/Utilities/Theme Component`,component:g,argTypes:{portal:{control:`inline-radio`,options:[`technician-portal`,`support-portal`],description:`Which portal palette to apply. Required.`},default:{control:!1,description:`The portal layout.`,table:{category:`Slots`}}},args:{portal:`technician-portal`},render:(e,{parameters:t})=>({components:{FlotoThemeComponent:g},setup(){let n=o(),i=n.branding;return n.$patch({branding:{...i||{},themeColorPalette:t.palette||void 0}}),r(()=>{n.$patch({branding:i}),document.getElementById(b)?.remove()}),{args:e}},template:`
      <FlotoThemeComponent v-bind="args">
        <div class="sb-frame" style="width:560px">
          <div class="flex items-center gap-3 mb-3">
            <MButton>Create Incident</MButton>
            <MButton outline>Export</MButton>
            <a href="#" @click.prevent>View SLA policy</a>
          </div>
          <div class="flex gap-2">
            <div class="w-16 h-10 rounded" style="background:var(--primary)" title="--primary"></div>
            <div class="w-16 h-10 rounded" style="background:var(--primary-alt)" title="--primary-alt"></div>
          </div>
          <small class="text-neutral-light">Swatches: <code>--primary</code>, <code>--primary-alt</code></small>
        </div>
      </FlotoThemeComponent>`}),parameters:{docs:{description:{component:'Applies the tenant\'s **brand colour palette** (Admin → Organization → Theme)\nto the whole app: it writes a `<style id="custom-theme-style-tag">` at the end\nof `<head>` with the `--primary`, `--primary-alt`, button and link variables\nfor light and dark themes (derived hover/contrast colours included), keeps\nthat tag last so it wins the cascade, and updates `<meta name="theme-color">`.\n`?colorpalette=` in the route previews an unsaved palette.\n\nMounted once per portal layout (`technician-portal`, `support-portal`); this\ndemo sets the branding store and removes the style tag when it unmounts.'}}}},C={play:async()=>{await y(()=>v(document.getElementById(b)?.textContent).toContain(`--primary`))}},w={parameters:{palette:{"technician-portal":x(`#0f766e`,`#134e4a`)}},play:async()=>{await y(()=>v(document.getElementById(b)?.textContent).toContain(`#0f766e`))}},T={parameters:{palette:{"technician-portal":x(`#1c2333`,`#101622`)}}},E=h(S,`FlotoThemeComponent`),D=[`DefaultPalette`,`BrandPalette`,`LowContrastPrimary`,`AllVariants`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  play: async () => {
    await waitFor(() => expect(document.getElementById(STYLE_ID)?.textContent).toContain('--primary'))
  },
}`,...C.parameters?.docs?.source},description:{story:`No saved palette: the default ServiceOps palette is applied.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: { palette: { 'technician-portal': brandPalette('#0f766e', '#134e4a') } },
  play: async () => {
    await waitFor(() => expect(document.getElementById(STYLE_ID)?.textContent).toContain('#0f766e'))
  },
}`,...w.parameters?.docs?.source},description:{story:`A tenant brand palette (teal) re-colours primary buttons, links and nav.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: { palette: { 'technician-portal': brandPalette('#1c2333', '#101622') } },
}`,...T.parameters?.docs?.source},description:{story:`Brand colour too close to body text: links keep the default blue (WCAG 1.4.1).`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoThemeComponent')`,...E.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...E.parameters?.docs?.description}}}}))();export{E as AllVariants,w as BrandPalette,C as DefaultPalette,T as LowContrastPrimary,D as __namedExportsOrder,S as default};