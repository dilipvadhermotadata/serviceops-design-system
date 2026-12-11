import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{A as t,C as n,N as r,Q as i,Rt as a,Ut as o,V as s,ct as c,ot as l,pt as u,t as d,x as f,y as p}from"./vue.esm-bundler-DNBgFaE9.js";import{n as m,r as h}from"./lucide-registry-CbIAbnWl.js";function g(e,t,n){return(t=te(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ee(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function _(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?ee(Object(n),!0).forEach(function(t){g(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ee(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function v(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function te(e){var t=v(e,`string`);return typeof t==`symbol`?t:t+``}function y(e){return new Proxy(e,{get(e,t){return t in e?e[t]:e[j]}})}function ne(e){var t=O.querySelector(`script[`+e+`]`);if(t)return t.getAttribute(e)}function re(e){return e===``?!0:e===`false`?!1:e===`true`||e}function ie(e){return z.push(e),()=>{z.splice(z.indexOf(e),1)}}function ae(e){if(!e||!A)return;let t=O.createElement(`style`);t.setAttribute(`type`,`text/css`),t.innerHTML=e;let n=O.head.childNodes,r=null;for(let e=n.length-1;e>-1;e--){let t=n[e],i=(t.tagName||``).toUpperCase();[`STYLE`,`LINK`].indexOf(i)>-1&&(r=t)}return O.head.insertBefore(t,r),e}function b(){let e=12,t=``;for(;e-->0;)t+=Fn[Math.random()*62|0];return t}function x(e){let t=[];for(let n=(e||[]).length>>>0;n--;)t[n]=e[n];return t}function oe(e){return e.classList?x(e.classList):(e.getAttribute(`class`)||``).split(` `).filter(e=>e)}function se(e){return`${e}`.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function ce(e){return Object.keys(e||{}).reduce((t,n)=>t+`${n}="${se(e[n])}" `,``).trim()}function le(e){return Object.keys(e||{}).reduce((t,n)=>t+`${n}: ${e[n].trim()};`,``)}function ue(e){return e.size!==V.size||e.x!==V.x||e.y!==V.y||e.rotate!==V.rotate||e.flipX||e.flipY}function de(e){let{transform:t,containerWidth:n,iconWidth:r}=e;return{outer:{transform:`translate(${n/2} 256)`},inner:{transform:`${`translate(${t.x*32}, ${t.y*32}) `} ${`scale(${t.size/16*(t.flipX?-1:1)}, ${t.size/16*(t.flipY?-1:1)}) `} ${`rotate(${t.rotate} 0 0)`}`},path:{transform:`translate(${r/2*-1} -256)`}}}function fe(e){let{transform:t,width:n=un,height:r=un,startCentered:i=!1}=e,a=``;return i&&Mt?a+=`translate(${t.x/B-n/2}em, ${t.y/B-r/2}em) `:i?a+=`translate(calc(-50% + ${t.x/B}em), calc(-50% + ${t.y/B}em)) `:a+=`translate(${t.x/B}em, ${t.y/B}em) `,a+=`scale(${t.size/B*(t.flipX?-1:1)}, ${t.size/B*(t.flipY?-1:1)}) `,a+=`rotate(${t.rotate}deg) `,a}function pe(){let e=dn,t=fn,n=R.cssPrefix,r=R.replacementClass,i=In;if(n!==e||r!==t){let a=RegExp(`\\.${e}\\-`,`g`),o=RegExp(`\\--${e}\\-`,`g`),s=RegExp(`\\.${t}`,`g`);i=i.replace(a,`.${n}-`).replace(o,`--${n}-`).replace(s,`.${r}`)}return i}function me(){R.autoAddCss&&!Ln&&(ae(pe()),Ln=!0)}function he(e){A&&(W?setTimeout(e,0):zn.push(e))}function S(e){let{tag:t,attributes:n={},children:r=[]}=e;return typeof e==`string`?se(e):`<${t} ${ce(n)}>${r.map(S).join(``)}</${t}>`}function ge(e,t,n){if(e&&e[t]&&e[t][n])return{prefix:t,iconName:n,icon:e[t][n]}}function _e(e){let t=[],n=0,r=e.length;for(;n<r;){let i=e.charCodeAt(n++);if(i>=55296&&i<=56319&&n<r){let r=e.charCodeAt(n++);(r&64512)==56320?t.push(((i&1023)<<10)+(r&1023)+65536):(t.push(i),n--)}else t.push(i)}return t}function ve(e){let t=_e(e);return t.length===1?t[0].toString(16):null}function ye(e,t){let n=e.length,r=e.charCodeAt(t),i;return r>=55296&&r<=56319&&n>t+1&&(i=e.charCodeAt(t+1),i>=56320&&i<=57343)?(r-55296)*1024+i-56320+65536:r}function be(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r.icon?t[r.iconName]=r.icon:t[n]=r,t},{})}function xe(e,t){let{skipHooks:n=!1}=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=be(t);typeof U.hooks.addPack==`function`&&!n?U.hooks.addPack(e,be(t)):U.styles[e]=_(_({},U.styles[e]||{}),r),e===`fas`&&xe(`fa`,t)}function Se(e){return~Nn.indexOf(e)}function Ce(e,t){let n=t.split(`-`),r=n[0],i=n.slice(1).join(`-`);return r===e&&i!==``&&!Se(i)?i:null}function we(e,t){return(qn[e]||{})[t]}function Te(e,t){return(Jn[e]||{})[t]}function C(e,t){return(Zn[e]||{})[t]}function Ee(e){return Yn[e]||{prefix:null,iconName:null}}function De(e){let t=Xn[e],n=we(`fas`,e);return t||(n?{prefix:`fas`,iconName:n}:null)||{prefix:null,iconName:null}}function w(){return Kn}function Oe(e){let t=j,n=Wn.reduce((e,t)=>(e[t]=`${R.cssPrefix}-${t}`,e),{});return Rt.forEach(r=>{(e.includes(n[r])||e.some(e=>Gn[r].includes(e)))&&(t=r)}),t}function ke(e){let{family:t=j}=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=Sn[t][e];if(t===M&&!e)return`fad`;let r=wn[t][e]||wn[t][n],i=e in U.styles?e:null;return r||i||null}function Ae(e){let t=[],n=null;return e.forEach(e=>{let r=Ce(R.cssPrefix,e);r?n=r:e&&t.push(e)}),{iconName:n,rest:t}}function je(e){return e.sort().filter((e,t,n)=>n.indexOf(e)===t)}function Me(e){let{skipLookups:t=!1}=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=null,r=rn.concat(Zt),i=je(e.filter(e=>r.includes(e))),a=je(e.filter(e=>!rn.includes(e))),[o=null]=i.filter(e=>(n=e,!Lt.includes(e))),s=Oe(i),c=_(_({},Ae(a)),{},{prefix:ke(o,{family:s})});return _(_(_({},c),Pe({values:e,family:s,styles:G,config:R,canonical:c,givenPrefix:n})),Ne(t,n,c))}function Ne(e,t,n){let{prefix:r,iconName:i}=n;if(e||!r||!i)return{prefix:r,iconName:i};let a=t===`fa`?Ee(i):{},o=C(r,i);return i=a.iconName||o||i,r=a.prefix||r,r===`far`&&!G.far&&G.fas&&!R.autoFetchSvg&&(r=`fas`),{prefix:r,iconName:i}}function Pe(e){let{values:t,family:n,canonical:r,givenPrefix:i=``,styles:a={},config:o={}}=e,s=n===M,c=t.includes(`fa-duotone`)||t.includes(`fad`),l=o.familyDefault===`duotone`,u=r.prefix===`fad`||r.prefix===`fa-duotone`;return!s&&(c||l||u)&&(r.prefix=`fad`),(t.includes(`fa-brands`)||t.includes(`fab`))&&(r.prefix=`fab`),!r.prefix&&er.includes(n)&&(Object.keys(a).find(e=>tr.includes(e))||o.autoFetchSvg)&&(r.prefix=Vt.get(n).defaultShortPrefixId,r.iconName=C(r.prefix,r.iconName)||r.iconName),(r.prefix===`fa`||i===`fa`)&&(r.prefix=w()||`fas`),r}function Fe(e,t){let{mixoutsTo:n}=t;return rr=e,K={},Object.keys(q).forEach(e=>{ir.indexOf(e)===-1&&delete q[e]}),rr.forEach(e=>{let t=e.mixout?e.mixout():{};if(Object.keys(t).forEach(e=>{typeof t[e]==`function`&&(n[e]=t[e]),typeof t[e]==`object`&&Object.keys(t[e]).forEach(r=>{n[e]||(n[e]={}),n[e][r]=t[e][r]})}),e.hooks){let t=e.hooks();Object.keys(t).forEach(e=>{K[e]||(K[e]=[]),K[e].push(t[e])})}e.provides&&e.provides(q)}),n}function Ie(e,t){var n=[...arguments].slice(2);return(K[e]||[]).forEach(e=>{t=e.apply(null,[t,...n])}),t}function T(e){var t=[...arguments].slice(1);(K[e]||[]).forEach(e=>{e.apply(null,t)})}function E(){let e=arguments[0],t=Array.prototype.slice.call(arguments,1);return q[e]?q[e].apply(null,t):void 0}function Le(e){e.prefix===`fa`&&(e.prefix=`fas`);let{iconName:t}=e,n=e.prefix||w();if(t)return t=C(n,t)||t,ge(ar.definitions,n,t)||ge(U.styles,n,t)}function Re(e,t){return Object.defineProperty(e,"abstract",{get:t}),Object.defineProperty(e,"html",{get:function(){return e.abstract.map(e=>S(e))}}),Object.defineProperty(e,"node",{get:function(){if(!A)return;let t=O.createElement(`div`);return t.innerHTML=e.html,t.children}}),e}function ze(e){let{children:t,main:n,mask:r,attributes:i,styles:a,transform:o}=e;if(ue(o)&&n.found&&!r.found){let{width:e,height:t}=n,r={x:e/t/2,y:.5};i.style=le(_(_({},a),{},{"transform-origin":`${r.x+o.x/16}em ${r.y+o.y/16}em`}))}return[{tag:`svg`,attributes:i,children:t}]}function Be(e){let{prefix:t,iconName:n,children:r,attributes:i,symbol:a}=e,o=a===!0?`${t}-${R.cssPrefix}-${n}`:a;return[{tag:`svg`,attributes:{style:`display: none;`},children:[{tag:`symbol`,attributes:_(_({},i),{},{id:o}),children:r}]}]}function Ve(e){let{icons:{main:t,mask:n},prefix:r,iconName:i,transform:a,symbol:o,title:s,maskId:c,titleId:l,extra:u,watchable:d=!1}=e,{width:f,height:p}=n.found?n:t,m=qt.includes(r),h=[R.replacementClass,i?`${R.cssPrefix}-${i}`:``].filter(e=>u.classes.indexOf(e)===-1).filter(e=>e!==``||!!e).concat(u.classes).join(` `),g={children:[],attributes:_(_({},u.attributes),{},{"data-prefix":r,"data-icon":i,class:h,role:u.attributes.role||`img`,xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 ${f} ${p}`})},ee=m&&!~u.classes.indexOf(`fa-fw`)?{width:`${f/p*16*.0625}em`}:{};d&&(g.attributes[F]=``),s&&(g.children.push({tag:`title`,attributes:{id:g.attributes[`aria-labelledby`]||`title-${l||b()}`},children:[s]}),delete g.attributes.title);let v=_(_({},g),{},{prefix:r,iconName:i,main:t,mask:n,maskId:c,transform:a,symbol:o,styles:_(_({},ee),u.styles)}),{children:te,attributes:y}=n.found&&t.found?E(`generateAbstractMask`,v)||{children:[],attributes:{}}:E(`generateAbstractIcon`,v)||{children:[],attributes:{}};return v.children=te,v.attributes=y,o?Be(v):ze(v)}function He(e){let{content:t,width:n,height:r,transform:i,title:a,extra:o,watchable:s=!1}=e,c=_(_(_({},o.attributes),a?{title:a}:{}),{},{class:o.classes.join(` `)});s&&(c[F]=``);let l=_({},o.styles);ue(i)&&(l.transform=fe({transform:i,startCentered:!0,width:n,height:r}),l[`-webkit-transform`]=l.transform);let u=le(l);u.length>0&&(c.style=u);let d=[];return d.push({tag:`span`,attributes:c,children:[t]}),a&&d.push({tag:`span`,attributes:{class:`sr-only`},children:[a]}),d}function Ue(e){let{content:t,title:n,extra:r}=e,i=_(_(_({},r.attributes),n?{title:n}:{}),{},{class:r.classes.join(` `)}),a=le(r.styles);a.length>0&&(i.style=a);let o=[];return o.push({tag:`span`,attributes:i,children:[t]}),n&&o.push({tag:`span`,attributes:{class:`sr-only`},children:[n]}),o}function We(e){let t=e[0],n=e[1],[r]=e.slice(4),i=null;return i=Array.isArray(r)?{tag:`g`,attributes:{class:`${R.cssPrefix}-${Mn.GROUP}`},children:[{tag:`path`,attributes:{class:`${R.cssPrefix}-${Mn.SECONDARY}`,fill:`currentColor`,d:r[0]}},{tag:`path`,attributes:{class:`${R.cssPrefix}-${Mn.PRIMARY}`,fill:`currentColor`,d:r[1]}}]}:{tag:`path`,attributes:{fill:`currentColor`,d:r}},{found:!0,width:t,height:n,icon:i}}function Ge(e,t){!bn&&!R.showMissingIcons&&e&&console.error(`Icon with name "${e}" and prefix "${t}" is missing.`)}function Ke(e,t){let n=t;return t===`fa`&&R.styleDefault!==null&&(t=w()),new Promise((r,i)=>{if(n===`fa`){let n=Ee(e)||{};e=n.iconName||e,t=n.prefix||t}if(e&&t&&cr[t]&&cr[t][e]){let n=cr[t][e];return r(We(n))}Ge(e,t),r(_(_({},lr),{},{icon:R.showMissingIcons&&e&&E(`missingIconAbstract`)||{}}))})}function qe(e){return typeof(e.getAttribute?e.getAttribute(F):null)==`string`}function Je(e){let t=e.getAttribute?e.getAttribute(hn):null,n=e.getAttribute?e.getAttribute(gn):null;return t&&n}function Ye(e){return e&&e.classList&&e.classList.contains&&e.classList.contains(R.replacementClass)}function Xe(){return R.autoReplaceSvg===!0?Z.replace:Z[R.autoReplaceSvg]||Z.replace}function Ze(e){return O.createElementNS(`http://www.w3.org/2000/svg`,e)}function Qe(e){return O.createElement(e)}function $e(e){let{ceFn:t=e.tag===`svg`?Ze:Qe}=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(typeof e==`string`)return O.createTextNode(e);let n=t(e.tag);return Object.keys(e.attributes||[]).forEach(function(t){n.setAttribute(t,e.attributes[t])}),(e.children||[]).forEach(function(e){n.appendChild($e(e,{ceFn:t}))}),n}function et(e){let t=` ${e.outerHTML} `;return t=`${t}Font Awesome fontawesome.com `,t}function tt(e){e()}function nt(e,t){let n=typeof t==`function`?t:X;if(e.length===0)n();else{let t=tt;R.mutateApproach===vn&&(t=D.requestAnimationFrame||tt),t(()=>{let t=Xe(),r=mr.begin(`mutate`);e.map(t),r(),n()})}}function rt(){hr=!0}function it(){hr=!1}function at(e){if(!jt||!R.observeMutations)return;let{treeCallback:t=X,nodeCallback:n=X,pseudoElementsCallback:r=X,observeMutationsRoot:i=O}=e;gr=new jt(e=>{if(hr)return;let i=w();x(e).forEach(e=>{if(e.type===`childList`&&e.addedNodes.length>0&&!qe(e.addedNodes[0])&&(R.searchPseudoElements&&r(e.target),t(e.target)),e.type===`attributes`&&e.target.parentNode&&R.searchPseudoElements&&r(e.target.parentNode),e.type===`attributes`&&qe(e.target)&&~jn.indexOf(e.attributeName))if(e.attributeName===`class`&&Je(e.target)){let{prefix:t,iconName:n}=Me(oe(e.target));e.target.setAttribute(hn,t||i),n&&e.target.setAttribute(gn,n)}else Ye(e.target)&&n(e.target)})}),A&&gr.observe(i,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}function ot(){gr&&gr.disconnect()}function st(e){let t=e.getAttribute(`style`),n=[];return t&&(n=t.split(`;`).reduce((e,t)=>{let n=t.split(`:`),r=n[0],i=n.slice(1);return r&&i.length>0&&(e[r]=i.join(`:`).trim()),e},{})),n}function ct(e){let t=e.getAttribute(`data-prefix`),n=e.getAttribute(`data-icon`),r=e.innerText===void 0?``:e.innerText.trim(),i=Me(oe(e));return i.prefix||=w(),t&&n&&(i.prefix=t,i.iconName=n),i.iconName&&i.prefix?i:(i.prefix&&r.length>0&&(i.iconName=Te(i.prefix,e.innerText)||we(i.prefix,ve(e.innerText))),!i.iconName&&R.autoFetchSvg&&e.firstChild&&e.firstChild.nodeType===Node.TEXT_NODE&&(i.iconName=e.firstChild.data),i)}function lt(e){let t=x(e.attributes).reduce((e,t)=>(e.name!==`class`&&e.name!==`style`&&(e[t.name]=t.value),e),{}),n=e.getAttribute(`title`),r=e.getAttribute(`data-fa-title-id`);return R.autoA11y&&(n?t[`aria-labelledby`]=`${R.replacementClass}-title-${r||b()}`:(t[`aria-hidden`]=`true`,t.focusable=`false`)),t}function ut(){return{iconName:null,title:null,titleId:null,prefix:null,transform:V,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function dt(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},{iconName:n,prefix:r,rest:i}=ct(e),a=lt(e),o=Ie(`parseNodeAttributes`,{},e),s=t.styleParser?st(e):[];return _({iconName:n,title:e.getAttribute(`title`),titleId:e.getAttribute(`data-fa-title-id`),prefix:r,transform:V,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:i,styles:s,attributes:a}},o)}function ft(e){let t=R.autoReplaceSvg===`nest`?dt(e,{styleParser:!1}):dt(e);return~t.extra.classes.indexOf(kn)?E(`generateLayersText`,e,t):E(`generateSvgReplacementMutation`,e,t)}function pt(){return[...Ut,...rn]}function mt(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!A)return Promise.resolve();let n=O.documentElement.classList,r=e=>n.add(`${_n}-${e}`),i=e=>n.remove(`${_n}-${e}`),a=R.autoFetchSvg?pt():Lt.concat(Object.keys(_r));a.includes(`fa`)||a.push(`fa`);let o=[`.${kn}:not([${F}])`].concat(a.map(e=>`.${e}:not([${F}])`)).join(`, `);if(o.length===0)return Promise.resolve();let s=[];try{s=x(e.querySelectorAll(o))}catch{}if(s.length>0)r(`pending`),i(`complete`);else return Promise.resolve();let c=mr.begin(`onTree`),l=s.reduce((e,t)=>{try{let n=ft(t);n&&e.push(n)}catch(e){bn||e.name===`MissingIcon`&&console.error(e)}return e},[]);return new Promise((e,n)=>{Promise.all(l).then(n=>{nt(n,()=>{r(`active`),r(`complete`),i(`pending`),typeof t==`function`&&t(),c(),e()})}).catch(e=>{c(),n(e)})})}function ht(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;ft(e).then(e=>{e&&nt([e],t)})}function gt(e){return function(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=(t||{}).icon?t:Le(t||{}),{mask:i}=n;return i&&=(i||{}).icon?i:Le(i||{}),e(r,_(_({},n),{},{mask:i}))}}function _t(e){let t=e.replace(Cr,``),n=ye(t,0),r=n>=wr[0]&&n<=wr[1],i=t.length===2&&t[0]===t[1];return{value:ve(i?t[0]:t),isSecondary:r||i}}function vt(e,t){let n=e.replace(/^['"]|['"]$/g,``).toLowerCase(),r=parseInt(t),i=isNaN(r)?`normal`:r;return(Er[n]||{})[i]||Dr[n]}function yt(e,t){let n=`${mn}${t.replace(`:`,`-`)}`;return new Promise((r,i)=>{if(e.getAttribute(n)!==null)return r();let a=x(e.children).filter(e=>e.getAttribute(pn)===t)[0],o=D.getComputedStyle(e,t),s=o.getPropertyValue(`font-family`),c=s.match(An),l=o.getPropertyValue(`font-weight`),u=o.getPropertyValue(`content`);if(a&&!c)return e.removeChild(a),r();if(c&&u!==`none`&&u!==``){let u=o.getPropertyValue(`content`),d=vt(s,l),{value:f,isSecondary:p}=_t(u),m=c[0].startsWith(`FontAwesome`),h=we(d,f),g=h;if(m){let e=De(f);e.iconName&&e.prefix&&(h=e.iconName,d=e.prefix)}if(h&&!p&&(!a||a.getAttribute(hn)!==d||a.getAttribute(gn)!==g)){e.setAttribute(n,g),a&&e.removeChild(a);let o=ut(),{extra:s}=o;s.attributes[pn]=t,Ke(h,d).then(i=>{let a=Ve(_(_({},o),{},{icons:{main:i,mask:$n()},prefix:d,iconName:g,extra:s,watchable:!0})),c=O.createElementNS(`http://www.w3.org/2000/svg`,`svg`);t===`::before`?e.insertBefore(c,e.firstChild):e.appendChild(c),c.outerHTML=a.map(e=>S(e)).join(`
`),e.removeAttribute(n),r()}).catch(i)}else r()}else r()})}function bt(e){return Promise.all([yt(e,`::before`),yt(e,`::after`)])}function xt(e){return e.parentNode!==document.head&&!~yn.indexOf(e.tagName.toUpperCase())&&!e.getAttribute(pn)&&(!e.parentNode||e.parentNode.tagName!==`svg`)}function St(e){if(A)return new Promise((t,n)=>{let r=x(e.querySelectorAll(`*`)).filter(xt).map(bt),i=mr.begin(`searchPseudoElements`);rt(),Promise.all(r).then(()=>{i(),it(),t()}).catch(()=>{i(),it(),n()})})}function Ct(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return e.attributes&&(e.attributes.fill||t)&&(e.attributes.fill=`black`),e}function wt(e){return e.tag===`g`?e.children:[e]}var Tt,Et,Dt,Ot,kt,At,D,O,jt,k,A,Mt,Nt,Pt,Ft,It,Lt,j,M,Rt,zt,Bt,Vt,Ht,Ut,Wt,Gt,Kt,qt,Jt,Yt,N,Xt,Zt,Qt,$t,en,tn,nn,rn,an,on,sn,cn,ln,P,un,dn,fn,F,pn,mn,hn,gn,_n,vn,yn,bn,xn,Sn,Cn,wn,Tn,En,Dn,On,kn,An,jn,Mn,Nn,I,Pn,L,R,z,B,V,Fn,In,Ln,Rn,H,U,zn,Bn,W,Vn,Hn,G,Un,Wn,Gn,Kn,qn,Jn,Yn,Xn,Zn,Qn,$n,er,tr,nr,rr,K,q,ir,ar,or,J,sr,cr,lr,ur,dr,Y,fr,pr,mr,X,Z,hr,gr,_r,vr,yr,br,xr,Sr,Cr,wr,Tr,Er,Dr,Or,kr,Ar,jr,Mr,Nr,Pr,Fr,Ir,Lr,Rr,zr=e((()=>{Tt=()=>{},Et={},Dt={},Ot=null,kt={mark:Tt,measure:Tt};try{typeof window<`u`&&(Et=window),typeof document<`u`&&(Dt=document),typeof MutationObserver<`u`&&(Ot=MutationObserver),typeof performance<`u`&&(kt=performance)}catch{}({userAgent:At=``}=Et.navigator||{}),D=Et,O=Dt,jt=Ot,k=kt,D.document,A=!!O.documentElement&&!!O.head&&typeof O.addEventListener==`function`&&typeof O.createElement==`function`,Mt=~At.indexOf(`MSIE`)||~At.indexOf(`Trident/`),Nt=/fa(s|r|l|t|d|dr|dl|dt|b|k|kd|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,Pt=/Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit)?.*/i,Ft={classic:{fa:`solid`,fas:`solid`,"fa-solid":`solid`,far:`regular`,"fa-regular":`regular`,fal:`light`,"fa-light":`light`,fat:`thin`,"fa-thin":`thin`,fab:`brands`,"fa-brands":`brands`},duotone:{fa:`solid`,fad:`solid`,"fa-solid":`solid`,"fa-duotone":`solid`,fadr:`regular`,"fa-regular":`regular`,fadl:`light`,"fa-light":`light`,fadt:`thin`,"fa-thin":`thin`},sharp:{fa:`solid`,fass:`solid`,"fa-solid":`solid`,fasr:`regular`,"fa-regular":`regular`,fasl:`light`,"fa-light":`light`,fast:`thin`,"fa-thin":`thin`},"sharp-duotone":{fa:`solid`,fasds:`solid`,"fa-solid":`solid`,fasdr:`regular`,"fa-regular":`regular`,fasdl:`light`,"fa-light":`light`,fasdt:`thin`,"fa-thin":`thin`}},It={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`},Lt=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`],j=`classic`,M=`duotone`,Rt=[j,M,`sharp`,`sharp-duotone`],zt={classic:{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},duotone:{900:`fad`,400:`fadr`,300:`fadl`,100:`fadt`},sharp:{900:`fass`,400:`fasr`,300:`fasl`,100:`fast`},"sharp-duotone":{900:`fasds`,400:`fasdr`,300:`fasdl`,100:`fasdt`}},Bt={"Font Awesome 6 Free":{900:`fas`,400:`far`},"Font Awesome 6 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},"Font Awesome 6 Brands":{400:`fab`,normal:`fab`},"Font Awesome 6 Duotone":{900:`fad`,400:`fadr`,normal:`fadr`,300:`fadl`,100:`fadt`},"Font Awesome 6 Sharp":{900:`fass`,400:`fasr`,normal:`fasr`,300:`fasl`,100:`fast`},"Font Awesome 6 Sharp Duotone":{900:`fasds`,400:`fasdr`,normal:`fasdr`,300:`fasdl`,100:`fasdt`}},Vt=new Map([[`classic`,{defaultShortPrefixId:`fas`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`,`brands`],futureStyleIds:[],defaultFontWeight:900}],[`sharp`,{defaultShortPrefixId:`fass`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`duotone`,{defaultShortPrefixId:`fad`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp-duotone`,{defaultShortPrefixId:`fasds`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}]]),Ht={classic:{solid:`fas`,regular:`far`,light:`fal`,thin:`fat`,brands:`fab`},duotone:{solid:`fad`,regular:`fadr`,light:`fadl`,thin:`fadt`},sharp:{solid:`fass`,regular:`fasr`,light:`fasl`,thin:`fast`},"sharp-duotone":{solid:`fasds`,regular:`fasdr`,light:`fasdl`,thin:`fasdt`}},Ut=[`fak`,`fa-kit`,`fakd`,`fa-kit-duotone`],Wt={kit:{fak:`kit`,"fa-kit":`kit`},"kit-duotone":{fakd:`kit-duotone`,"fa-kit-duotone":`kit-duotone`}},Gt=[`kit`],Kt={kit:{"fa-kit":`fak`},"kit-duotone":{"fa-kit-duotone":`fakd`}},qt=[`fak`,`fakd`],Jt={kit:{fak:`fa-kit`},"kit-duotone":{fakd:`fa-kit-duotone`}},Yt={kit:{kit:`fak`},"kit-duotone":{"kit-duotone":`fakd`}},N={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`},Xt=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`],Zt=[`fak`,`fa-kit`,`fakd`,`fa-kit-duotone`],Qt={"Font Awesome Kit":{400:`fak`,normal:`fak`},"Font Awesome Kit Duotone":{400:`fakd`,normal:`fakd`}},$t={classic:{"fa-brands":`fab`,"fa-duotone":`fad`,"fa-light":`fal`,"fa-regular":`far`,"fa-solid":`fas`,"fa-thin":`fat`},duotone:{"fa-regular":`fadr`,"fa-light":`fadl`,"fa-thin":`fadt`},sharp:{"fa-solid":`fass`,"fa-regular":`fasr`,"fa-light":`fasl`,"fa-thin":`fast`},"sharp-duotone":{"fa-solid":`fasds`,"fa-regular":`fasdr`,"fa-light":`fasdl`,"fa-thin":`fasdt`}},en={classic:[`fas`,`far`,`fal`,`fat`,`fad`],duotone:[`fadr`,`fadl`,`fadt`],sharp:[`fass`,`fasr`,`fasl`,`fast`],"sharp-duotone":[`fasds`,`fasdr`,`fasdl`,`fasdt`]},tn={classic:{fab:`fa-brands`,fad:`fa-duotone`,fal:`fa-light`,far:`fa-regular`,fas:`fa-solid`,fat:`fa-thin`},duotone:{fadr:`fa-regular`,fadl:`fa-light`,fadt:`fa-thin`},sharp:{fass:`fa-solid`,fasr:`fa-regular`,fasl:`fa-light`,fast:`fa-thin`},"sharp-duotone":{fasds:`fa-solid`,fasdr:`fa-regular`,fasdl:`fa-light`,fasdt:`fa-thin`}},nn=[`fa-solid`,`fa-regular`,`fa-light`,`fa-thin`,`fa-duotone`,`fa-brands`],rn=[`fa`,`fas`,`far`,`fal`,`fat`,`fad`,`fadr`,`fadl`,`fadt`,`fab`,`fass`,`fasr`,`fasl`,`fast`,`fasds`,`fasdr`,`fasdl`,`fasdt`,...Xt,...nn],an=[`solid`,`regular`,`light`,`thin`,`duotone`,`brands`],on=[1,2,3,4,5,6,7,8,9,10],sn=on.concat([11,12,13,14,15,16,17,18,19,20]),cn=[...Object.keys(en),...an,`2xs`,`xs`,`sm`,`lg`,`xl`,`2xl`,`beat`,`border`,`fade`,`beat-fade`,`bounce`,`flip-both`,`flip-horizontal`,`flip-vertical`,`flip`,`fw`,`inverse`,`layers-counter`,`layers-text`,`layers`,`li`,`pull-left`,`pull-right`,`pulse`,`rotate-180`,`rotate-270`,`rotate-90`,`rotate-by`,`shake`,`spin-pulse`,`spin-reverse`,`spin`,`stack-1x`,`stack-2x`,`stack`,`ul`,N.GROUP,N.SWAP_OPACITY,N.PRIMARY,N.SECONDARY].concat(on.map(e=>`${e}x`),sn.map(e=>`w-${e}`)),ln={"Font Awesome 5 Free":{900:`fas`,400:`far`},"Font Awesome 5 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`},"Font Awesome 5 Brands":{400:`fab`,normal:`fab`},"Font Awesome 5 Duotone":{900:`fad`}},P=`___FONT_AWESOME___`,un=16,dn=`fa`,fn=`svg-inline--fa`,F=`data-fa-i2svg`,pn=`data-fa-pseudo-element`,mn=`data-fa-pseudo-element-pending`,hn=`data-prefix`,gn=`data-icon`,_n=`fontawesome-i2svg`,vn=`async`,yn=[`HTML`,`HEAD`,`STYLE`,`SCRIPT`],bn=(()=>{try{return!0}catch{return!1}})(),xn=_({},Ft),xn[j]=_(_(_(_({},{"fa-duotone":`duotone`}),Ft[j]),Wt.kit),Wt[`kit-duotone`]),Sn=y(xn),Cn=_({},Ht),Cn[j]=_(_(_(_({},{duotone:`fad`}),Cn[j]),Yt.kit),Yt[`kit-duotone`]),wn=y(Cn),Tn=_({},tn),Tn[j]=_(_({},Tn[j]),Jt.kit),En=y(Tn),Dn=_({},$t),Dn[j]=_(_({},Dn[j]),Kt.kit),y(Dn),On=Nt,kn=`fa-layers-text`,An=Pt,y(_({},zt)),jn=[`class`,`data-prefix`,`data-icon`,`data-fa-transform`,`data-fa-mask`],Mn=It,Nn=[...Gt,...cn],I=D.FontAwesomeConfig||{},O&&typeof O.querySelector==`function`&&[[`data-family-prefix`,`familyPrefix`],[`data-css-prefix`,`cssPrefix`],[`data-family-default`,`familyDefault`],[`data-style-default`,`styleDefault`],[`data-replacement-class`,`replacementClass`],[`data-auto-replace-svg`,`autoReplaceSvg`],[`data-auto-add-css`,`autoAddCss`],[`data-auto-a11y`,`autoA11y`],[`data-search-pseudo-elements`,`searchPseudoElements`],[`data-observe-mutations`,`observeMutations`],[`data-mutate-approach`,`mutateApproach`],[`data-keep-original-source`,`keepOriginalSource`],[`data-measure-performance`,`measurePerformance`],[`data-show-missing-icons`,`showMissingIcons`]].forEach(e=>{let[t,n]=e,r=re(ne(t));r!=null&&(I[n]=r)}),Pn={styleDefault:`solid`,familyDefault:j,cssPrefix:dn,replacementClass:fn,autoReplaceSvg:!0,autoAddCss:!0,autoA11y:!0,searchPseudoElements:!1,observeMutations:!0,mutateApproach:`async`,keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0},I.familyPrefix&&(I.cssPrefix=I.familyPrefix),L=_(_({},Pn),I),L.autoReplaceSvg||(L.observeMutations=!1),R={},Object.keys(Pn).forEach(e=>{Object.defineProperty(R,e,{enumerable:!0,set:function(t){L[e]=t,z.forEach(e=>e(R))},get:function(){return L[e]}})}),Object.defineProperty(R,"familyPrefix",{enumerable:!0,set:function(e){L.cssPrefix=e,z.forEach(e=>e(R))},get:function(){return L.cssPrefix}}),D.FontAwesomeConfig=R,z=[],B=un,V={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1},Fn=`0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`,In=`:root, :host {
  --fa-font-solid: normal 900 1em/1 "Font Awesome 6 Free";
  --fa-font-regular: normal 400 1em/1 "Font Awesome 6 Free";
  --fa-font-light: normal 300 1em/1 "Font Awesome 6 Pro";
  --fa-font-thin: normal 100 1em/1 "Font Awesome 6 Pro";
  --fa-font-duotone: normal 900 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-regular: normal 400 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-light: normal 300 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-thin: normal 100 1em/1 "Font Awesome 6 Duotone";
  --fa-font-brands: normal 400 1em/1 "Font Awesome 6 Brands";
  --fa-font-sharp-solid: normal 900 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-regular: normal 400 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-light: normal 300 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-thin: normal 100 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-duotone-solid: normal 900 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-regular: normal 400 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-light: normal 300 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-thin: normal 100 1em/1 "Font Awesome 6 Sharp Duotone";
}

svg:not(:root).svg-inline--fa, svg:not(:host).svg-inline--fa {
  overflow: visible;
  box-sizing: content-box;
}

.svg-inline--fa {
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285705em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left {
  margin-right: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-pull-right {
  margin-left: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  top: 0.25em;
}
.svg-inline--fa.fa-fw {
  width: var(--fa-fw-width, 1.25em);
}

.fa-layers svg.svg-inline--fa {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: 1em;
}
.fa-layers svg.svg-inline--fa {
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: 0.625em;
  line-height: 0.1em;
  vertical-align: 0.225em;
}

.fa-xs {
  font-size: 0.75em;
  line-height: 0.0833333337em;
  vertical-align: 0.125em;
}

.fa-sm {
  font-size: 0.875em;
  line-height: 0.0714285718em;
  vertical-align: 0.0535714295em;
}

.fa-lg {
  font-size: 1.25em;
  line-height: 0.05em;
  vertical-align: -0.075em;
}

.fa-xl {
  font-size: 1.5em;
  line-height: 0.0416666682em;
  vertical-align: -0.125em;
}

.fa-2xl {
  font-size: 2em;
  line-height: 0.03125em;
  vertical-align: -0.1875em;
}

.fa-fw {
  text-align: center;
  width: 1.25em;
}

.fa-ul {
  list-style-type: none;
  margin-left: var(--fa-li-margin, 2.5em);
  padding-left: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  left: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.08em);
  padding: var(--fa-border-padding, 0.2em 0.25em 0.15em);
}

.fa-pull-left {
  float: left;
  margin-right: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right {
  float: right;
  margin-left: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
.fa-bounce,
.fa-fade,
.fa-beat-fade,
.fa-flip,
.fa-pulse,
.fa-shake,
.fa-spin,
.fa-spin-pulse {
    animation-delay: -1ms;
    animation-duration: 1ms;
    animation-iteration-count: 1;
    transition-delay: 0s;
    transition-duration: 0s;
  }
}
@keyframes fa-beat {
  0%, 90% {
    transform: scale(1);
  }
  45% {
    transform: scale(var(--fa-beat-scale, 1.25));
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
  }
  10% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
  }
  30% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
  }
  50% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
  }
  57% {
    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
  }
  64% {
    transform: scale(1, 1) translateY(0);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  50% {
    opacity: var(--fa-fade-opacity, 0.4);
  }
}
@keyframes fa-beat-fade {
  0%, 100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.125));
  }
}
@keyframes fa-flip {
  50% {
    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(-15deg);
  }
  4% {
    transform: rotate(15deg);
  }
  8%, 24% {
    transform: rotate(-18deg);
  }
  12%, 28% {
    transform: rotate(18deg);
  }
  16% {
    transform: rotate(-22deg);
  }
  20% {
    transform: rotate(22deg);
  }
  32% {
    transform: rotate(-12deg);
  }
  36% {
    transform: rotate(12deg);
  }
  40%, 100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.fa-stack {
  display: inline-block;
  vertical-align: middle;
  height: 2em;
  position: relative;
  width: 2.5em;
}

.fa-stack-1x,
.fa-stack-2x {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  z-index: var(--fa-stack-z-index, auto);
}

.svg-inline--fa.fa-stack-1x {
  height: 1em;
  width: 1.25em;
}
.svg-inline--fa.fa-stack-2x {
  height: 2em;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.sr-only,
.fa-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.sr-only-focusable:not(:focus),
.fa-sr-only-focusable:not(:focus) {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}`,Ln=!1,Rn={mixout(){return{dom:{css:pe,insertCss:me}}},hooks(){return{beforeDOMElementCreation(){me()},beforeI2svg(){me()}}}},H=D||{},H[P]||(H[P]={}),H[P].styles||(H[P].styles={}),H[P].hooks||(H[P].hooks={}),H[P].shims||(H[P].shims=[]),U=H[P],zn=[],Bn=function(){O.removeEventListener(`DOMContentLoaded`,Bn),W=1,zn.map(e=>e())},W=!1,A&&(W=(O.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(O.readyState),W||O.addEventListener(`DOMContentLoaded`,Bn)),Vn=function(e,t){return function(n,r,i,a){return e.call(t,n,r,i,a)}},Hn=function(e,t,n,r){var i=Object.keys(e),a=i.length,o=r===void 0?t:Vn(t,r),s,c,l;for(n===void 0?(s=1,l=e[i[0]]):(s=0,l=n);s<a;s++)c=i[s],l=o(l,e[c],c,e);return l},{styles:G,shims:Un}=U,Wn=Object.keys(En),Gn=Wn.reduce((e,t)=>(e[t]=Object.keys(En[t]),e),{}),Kn=null,qn={},Jn={},Yn={},Xn={},Zn={},Qn=()=>{let e=e=>Hn(G,(t,n,r)=>(t[r]=Hn(n,e,{}),t),{});qn=e((e,t,n)=>(t[3]&&(e[t[3]]=n),t[2]&&t[2].filter(e=>typeof e==`number`).forEach(t=>{e[t.toString(16)]=n}),e)),Jn=e((e,t,n)=>(e[n]=n,t[2]&&t[2].filter(e=>typeof e==`string`).forEach(t=>{e[t]=n}),e)),Zn=e((e,t,n)=>{let r=t[2];return e[n]=n,r.forEach(t=>{e[t]=n}),e});let t=`far`in G||R.autoFetchSvg,n=Hn(Un,(e,n)=>{let r=n[0],i=n[1],a=n[2];return i===`far`&&!t&&(i=`fas`),typeof r==`string`&&(e.names[r]={prefix:i,iconName:a}),typeof r==`number`&&(e.unicodes[r.toString(16)]={prefix:i,iconName:a}),e},{names:{},unicodes:{}});Yn=n.names,Xn=n.unicodes,Kn=ke(R.styleDefault,{family:R.familyDefault})},ie(e=>{Kn=ke(e.styleDefault,{family:R.familyDefault})}),Qn(),$n=()=>({prefix:null,iconName:null,rest:[]}),er=Rt.filter(e=>e!==j||e!==M),tr=Object.keys(tn).filter(e=>e!==j).map(e=>Object.keys(tn[e])).flat(),nr=class{constructor(){this.definitions={}}add(){let e=[...arguments].reduce(this._pullDefinitions,{});Object.keys(e).forEach(t=>{this.definitions[t]=_(_({},this.definitions[t]||{}),e[t]),xe(t,e[t]);let n=En[j][t];n&&xe(n,e[t]),Qn()})}reset(){this.definitions={}}_pullDefinitions(e,t){let n=t.prefix&&t.iconName&&t.icon?{0:t}:t;return Object.keys(n).map(t=>{let{prefix:r,iconName:i,icon:a}=n[t],o=a[2];e[r]||(e[r]={}),o.length>0&&o.forEach(t=>{typeof t==`string`&&(e[r][t]=a)}),e[r][i]=a}),e}},rr=[],K={},q={},ir=Object.keys(q),ar=new nr,or=()=>{R.autoReplaceSvg=!1,R.observeMutations=!1,T(`noAuto`)},J={noAuto:or,config:R,dom:{i2svg:function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return A?(T(`beforeI2svg`,e),E(`pseudoElements2svg`,e),E(`i2svg`,e)):Promise.reject(Error(`Operation requires a DOM of some kind.`))},watch:function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},{autoReplaceSvgRoot:t}=e;R.autoReplaceSvg===!1&&(R.autoReplaceSvg=!0),R.observeMutations=!0,he(()=>{sr({autoReplaceSvgRoot:t}),T(`watch`,e)})}},parse:{icon:e=>{if(e===null)return null;if(typeof e==`object`&&e.prefix&&e.iconName)return{prefix:e.prefix,iconName:C(e.prefix,e.iconName)||e.iconName};if(Array.isArray(e)&&e.length===2){let t=e[1].indexOf(`fa-`)===0?e[1].slice(3):e[1],n=ke(e[0]);return{prefix:n,iconName:C(n,t)||t}}if(typeof e==`string`&&(e.indexOf(`${R.cssPrefix}-`)>-1||e.match(On))){let t=Me(e.split(` `),{skipLookups:!0});return{prefix:t.prefix||w(),iconName:C(t.prefix,t.iconName)||t.iconName}}if(typeof e==`string`){let t=w();return{prefix:t,iconName:C(t,e)||e}}}},library:ar,findIconDefinition:Le,toHtml:S},sr=function(){let{autoReplaceSvgRoot:e=O}=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(Object.keys(U.styles).length>0||R.autoFetchSvg)&&A&&R.autoReplaceSvg&&J.dom.i2svg({node:e})},{styles:cr}=U,lr={found:!1,width:512,height:512},ur=()=>{},dr=R.measurePerformance&&k&&k.mark&&k.measure?k:{mark:ur,measure:ur},Y=`FA "6.7.2"`,fr=e=>(dr.mark(`${Y} ${e} begins`),()=>pr(e)),pr=e=>{dr.mark(`${Y} ${e} ends`),dr.measure(`${Y} ${e}`,`${Y} ${e} begins`,`${Y} ${e} ends`)},mr={begin:fr,end:pr},X=()=>{},Z={replace:function(e){let t=e[0];if(t.parentNode)if(e[1].forEach(e=>{t.parentNode.insertBefore($e(e),t)}),t.getAttribute(F)===null&&R.keepOriginalSource){let e=O.createComment(et(t));t.parentNode.replaceChild(e,t)}else t.remove()},nest:function(e){let t=e[0],n=e[1];if(~oe(t).indexOf(R.replacementClass))return Z.replace(e);let r=RegExp(`${R.cssPrefix}-.*`);if(delete n[0].attributes.id,n[0].attributes.class){let e=n[0].attributes.class.split(` `).reduce((e,t)=>(t===R.replacementClass||t.match(r)?e.toSvg.push(t):e.toNode.push(t),e),{toNode:[],toSvg:[]});n[0].attributes.class=e.toSvg.join(` `),e.toNode.length===0?t.removeAttribute(`class`):t.setAttribute(`class`,e.toNode.join(` `))}let i=n.map(e=>S(e)).join(`
`);t.setAttribute(F,``),t.innerHTML=i}},hr=!1,gr=null,{styles:_r}=U,vr=function(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{transform:n=V,symbol:r=!1,mask:i=null,maskId:a=null,title:o=null,titleId:s=null,classes:c=[],attributes:l={},styles:u={}}=t;if(!e)return;let{prefix:d,iconName:f,icon:p}=e;return Re(_({type:`icon`},e),()=>(T(`beforeDOMElementCreation`,{iconDefinition:e,params:t}),R.autoA11y&&(o?l[`aria-labelledby`]=`${R.replacementClass}-title-${s||b()}`:(l[`aria-hidden`]=`true`,l.focusable=`false`)),Ve({icons:{main:We(p),mask:i?We(i.icon):{found:!1,width:null,height:null,icon:{}}},prefix:d,iconName:f,transform:_(_({},V),n),symbol:r,title:o,maskId:a,titleId:s,extra:{attributes:l,styles:u,classes:c}})))},yr={mixout(){return{icon:gt(vr)}},hooks(){return{mutationObserverCallbacks(e){return e.treeCallback=mt,e.nodeCallback=ht,e}}},provides(e){e.i2svg=function(e){let{node:t=O,callback:n=()=>{}}=e;return mt(t,n)},e.generateSvgReplacementMutation=function(e,t){let{iconName:n,title:r,titleId:i,prefix:a,transform:o,symbol:s,mask:c,maskId:l,extra:u}=t;return new Promise((t,d)=>{Promise.all([Ke(n,a),c.iconName?Ke(c.iconName,c.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(c=>{let[d,f]=c;t([e,Ve({icons:{main:d,mask:f},prefix:a,iconName:n,transform:o,symbol:s,maskId:l,title:r,titleId:i,extra:u,watchable:!0})])}).catch(d)})},e.generateAbstractIcon=function(e){let{children:t,attributes:n,main:r,transform:i,styles:a}=e,o=le(a);o.length>0&&(n.style=o);let s;return ue(i)&&(s=E(`generateAbstractTransformGrouping`,{main:r,transform:i,containerWidth:r.width,iconWidth:r.width})),t.push(s||r.icon),{children:t,attributes:n}}}},br={mixout(){return{layer(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{classes:n=[]}=t;return Re({type:`layer`},()=>{T(`beforeDOMElementCreation`,{assembler:e,params:t});let r=[];return e(e=>{Array.isArray(e)?e.map(e=>{r=r.concat(e.abstract)}):r=r.concat(e.abstract)}),[{tag:`span`,attributes:{class:[`${R.cssPrefix}-layers`,...n].join(` `)},children:r}]})}}}},xr={mixout(){return{counter(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{title:n=null,classes:r=[],attributes:i={},styles:a={}}=t;return Re({type:`counter`,content:e},()=>(T(`beforeDOMElementCreation`,{content:e,params:t}),Ue({content:e.toString(),title:n,extra:{attributes:i,styles:a,classes:[`${R.cssPrefix}-layers-counter`,...r]}})))}}}},Sr={mixout(){return{text(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{transform:n=V,title:r=null,classes:i=[],attributes:a={},styles:o={}}=t;return Re({type:`text`,content:e},()=>(T(`beforeDOMElementCreation`,{content:e,params:t}),He({content:e,transform:_(_({},V),n),title:r,extra:{attributes:a,styles:o,classes:[`${R.cssPrefix}-layers-text`,...i]}})))}}},provides(e){e.generateLayersText=function(e,t){let{title:n,transform:r,extra:i}=t,a=null,o=null;if(Mt){let t=parseInt(getComputedStyle(e).fontSize,10),n=e.getBoundingClientRect();a=n.width/t,o=n.height/t}return R.autoA11y&&!n&&(i.attributes[`aria-hidden`]=`true`),Promise.resolve([e,He({content:e.innerHTML,width:a,height:o,transform:r,title:n,extra:i,watchable:!0})])}}},Cr=RegExp(`"`,`ug`),wr=[1105920,1112319],Tr=_(_(_(_({},{FontAwesome:{normal:`fas`,400:`fas`}}),Bt),ln),Qt),Er=Object.keys(Tr).reduce((e,t)=>(e[t.toLowerCase()]=Tr[t],e),{}),Dr=Object.keys(Er).reduce((e,t)=>{let n=Er[t];return e[t]=n[900]||[...Object.entries(n)][0][1],e},{}),Or={hooks(){return{mutationObserverCallbacks(e){return e.pseudoElementsCallback=St,e}}},provides(e){e.pseudoElements2svg=function(e){let{node:t=O}=e;R.searchPseudoElements&&St(t)}}},kr=!1,Ar={mixout(){return{dom:{unwatch(){rt(),kr=!0}}}},hooks(){return{bootstrap(){at(Ie(`mutationObserverCallbacks`,{}))},noAuto(){ot()},watch(e){let{observeMutationsRoot:t}=e;kr?it():at(Ie(`mutationObserverCallbacks`,{observeMutationsRoot:t}))}}}},jr=e=>e.toLowerCase().split(` `).reduce((e,t)=>{let n=t.toLowerCase().split(`-`),r=n[0],i=n.slice(1).join(`-`);if(r&&i===`h`)return e.flipX=!0,e;if(r&&i===`v`)return e.flipY=!0,e;if(i=parseFloat(i),isNaN(i))return e;switch(r){case`grow`:e.size+=i;break;case`shrink`:e.size-=i;break;case`left`:e.x-=i;break;case`right`:e.x+=i;break;case`up`:e.y-=i;break;case`down`:e.y+=i;break;case`rotate`:e.rotate+=i;break}return e},{size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0}),Mr={mixout(){return{parse:{transform:e=>jr(e)}}},hooks(){return{parseNodeAttributes(e,t){let n=t.getAttribute(`data-fa-transform`);return n&&(e.transform=jr(n)),e}}},provides(e){e.generateAbstractTransformGrouping=function(e){let{main:t,transform:n,containerWidth:r,iconWidth:i}=e,a={outer:{transform:`translate(${r/2} 256)`},inner:{transform:`${`translate(${n.x*32}, ${n.y*32}) `} ${`scale(${n.size/16*(n.flipX?-1:1)}, ${n.size/16*(n.flipY?-1:1)}) `} ${`rotate(${n.rotate} 0 0)`}`},path:{transform:`translate(${i/2*-1} -256)`}};return{tag:`g`,attributes:_({},a.outer),children:[{tag:`g`,attributes:_({},a.inner),children:[{tag:t.icon.tag,children:t.icon.children,attributes:_(_({},t.icon.attributes),a.path)}]}]}}}},Nr={x:0,y:0,width:`100%`,height:`100%`},Fe([Rn,yr,br,xr,Sr,Or,Ar,Mr,{hooks(){return{parseNodeAttributes(e,t){let n=t.getAttribute(`data-fa-mask`),r=n?Me(n.split(` `).map(e=>e.trim())):$n();return r.prefix||=w(),e.mask=r,e.maskId=t.getAttribute(`data-fa-mask-id`),e}}},provides(e){e.generateAbstractMask=function(e){let{children:t,attributes:n,main:r,mask:i,maskId:a,transform:o}=e,{width:s,icon:c}=r,{width:l,icon:u}=i,d=de({transform:o,containerWidth:l,iconWidth:s}),f={tag:`rect`,attributes:_(_({},Nr),{},{fill:`white`})},p=c.children?{children:c.children.map(Ct)}:{},m={tag:`g`,attributes:_({},d.inner),children:[Ct(_({tag:c.tag,attributes:_(_({},c.attributes),d.path)},p))]},h={tag:`g`,attributes:_({},d.outer),children:[m]},g=`mask-${a||b()}`,ee=`clip-${a||b()}`,v={tag:`mask`,attributes:_(_({},Nr),{},{id:g,maskUnits:`userSpaceOnUse`,maskContentUnits:`userSpaceOnUse`}),children:[f,h]},te={tag:`defs`,children:[{tag:`clipPath`,attributes:{id:ee},children:wt(u)},v]};return t.push(te,{tag:`rect`,attributes:_({fill:`currentColor`,"clip-path":`url(#${ee})`,mask:`url(#${g})`},Nr)}),{children:t,attributes:n}}}},{provides(e){let t=!1;D.matchMedia&&(t=D.matchMedia(`(prefers-reduced-motion: reduce)`).matches),e.missingIconAbstract=function(){let e=[],n={fill:`currentColor`},r={attributeType:`XML`,repeatCount:`indefinite`,dur:`2s`};e.push({tag:`path`,attributes:_(_({},n),{},{d:`M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z`})});let i=_(_({},r),{},{attributeName:`opacity`}),a={tag:`circle`,attributes:_(_({},n),{},{cx:`256`,cy:`364`,r:`28`}),children:[]};return t||a.children.push({tag:`animate`,attributes:_(_({},r),{},{attributeName:`r`,values:`28;14;28;28;14;28;`})},{tag:`animate`,attributes:_(_({},i),{},{values:`1;0;1;1;0;1;`})}),e.push(a),e.push({tag:`path`,attributes:_(_({},n),{},{opacity:`1`,d:`M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z`}),children:t?[]:[{tag:`animate`,attributes:_(_({},i),{},{values:`1;0;0;0;0;1;`})}]}),t||e.push({tag:`path`,attributes:_(_({},n),{},{opacity:`0`,d:`M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z`}),children:[{tag:`animate`,attributes:_(_({},i),{},{values:`0;0;1;1;0;0;`})}]}),{tag:`g`,attributes:{class:`missing`},children:e}}}},{hooks(){return{parseNodeAttributes(e,t){let n=t.getAttribute(`data-fa-symbol`);return e.symbol=n===null?!1:n===``||n,e}}}}],{mixoutsTo:J}),J.noAuto,Pr=J.config,Fr=J.library,J.dom,Ir=J.parse,J.findIconDefinition,J.toHtml,Lr=J.icon,J.layer,Rr=J.text,J.counter}));function Br(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function Q(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?Br(Object(n),!0).forEach(function(t){$(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Br(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function Vr(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function Hr(e){var t=Vr(e,`string`);return typeof t==`symbol`?t:t+``}function Ur(e){"@babel/helpers - typeof";return Ur=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},Ur(e)}function $(e,t,n){return t=Hr(t),t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Wr(e,t){if(e==null)return{};var n={};for(var r in e)if(Object.prototype.hasOwnProperty.call(e,r)){if(t.indexOf(r)>=0)continue;n[r]=e[r]}return n}function Gr(e,t){if(e==null)return{};var n=Wr(e,t),r,i;if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(i=0;i<a.length;i++)r=a[i],!(t.indexOf(r)>=0)&&Object.prototype.propertyIsEnumerable.call(e,r)&&(n[r]=e[r])}return n}function Kr(e){return qr(e)||Jr(e)||Yr(e)||Zr()}function qr(e){if(Array.isArray(e))return Xr(e)}function Jr(e){if(typeof Symbol<`u`&&e[Symbol.iterator]!=null||e[`@@iterator`]!=null)return Array.from(e)}function Yr(e,t){if(e){if(typeof e==`string`)return Xr(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if(n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`)return Array.from(e);if(n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return Xr(e,t)}}function Xr(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function Zr(){throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Qr(e){return e.split(`;`).map(function(e){return e.trim()}).filter(function(e){return e}).reduce(function(e,t){var n=t.indexOf(`:`),r=si.camelize(t.slice(0,n));return e[r]=t.slice(n+1).trim(),e},{})}function $r(e){return e.split(/\s+/).reduce(function(e,t){return e[t]=!0,e},{})}function ei(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(typeof e==`string`)return e;var i=(e.children||[]).map(function(e){return ei(e)}),a=Object.keys(e.attributes||{}).reduce(function(t,n){var r=e.attributes[n];switch(n){case`class`:t.class=$r(r);break;case`style`:t.style=Qr(r);break;default:t.attrs[n]=r}return t},{attrs:{},class:{},style:{}});n.class;var o=n.style,s=o===void 0?{}:o,c=Gr(n,ci);return r(e.tag,Q(Q(Q({},t),{},{class:a.class,style:Q(Q({},a.style),s)},a.attrs),c),i)}function ti(){if(!li&&console&&typeof console.error==`function`){var e;(e=console).error.apply(e,arguments)}}function ni(e,t){return Array.isArray(t)&&t.length>0||!Array.isArray(t)&&t?$({},e,t):{}}function ri(e){var t,n=(t={"fa-spin":e.spin,"fa-pulse":e.pulse,"fa-fw":e.fixedWidth,"fa-border":e.border,"fa-li":e.listItem,"fa-inverse":e.inverse,"fa-flip":e.flip===!0,"fa-flip-horizontal":e.flip===`horizontal`||e.flip===`both`,"fa-flip-vertical":e.flip===`vertical`||e.flip===`both`},$($($($($($($($($($(t,`fa-${e.size}`,e.size!==null),`fa-rotate-${e.rotation}`,e.rotation!==null),`fa-pull-${e.pull}`,e.pull!==null),`fa-swap-opacity`,e.swapOpacity),`fa-bounce`,e.bounce),`fa-shake`,e.shake),`fa-beat`,e.beat),`fa-fade`,e.fade),`fa-beat-fade`,e.beatFade),`fa-flash`,e.flash),$($(t,`fa-spin-pulse`,e.spinPulse),`fa-spin-reverse`,e.spinReverse));return Object.keys(n).map(function(e){return n[e]?e:null}).filter(function(e){return e})}function ii(e){if(e&&Ur(e)===`object`&&e.prefix&&e.iconName&&e.icon)return e;if(Ir.icon)return Ir.icon(e);if(e===null)return null;if(Ur(e)===`object`&&e.prefix&&e.iconName)return e;if(Array.isArray(e)&&e.length===2)return{prefix:e[0],iconName:e[1]};if(typeof e==`string`)return{prefix:`fas`,iconName:e}}var ai,oi,si,ci,li,ui,di=e((()=>{zr(),d(),ai=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof globalThis<`u`?globalThis:typeof self<`u`?self:{},oi={exports:{}},(function(e){(function(t){var n=function(e,t,r){if(!l(t)||d(t)||f(t)||p(t)||c(t))return t;var i,a=0,o=0;if(u(t))for(i=[],o=t.length;a<o;a++)i.push(n(e,t[a],r));else for(var s in i={},t)Object.prototype.hasOwnProperty.call(t,s)&&(i[e(s,r)]=n(e,t[s],r));return i},r=function(e,t){t||={};var n=t.separator||`_`,r=t.split||/(?=[A-Z])/;return e.split(r).join(n)},i=function(e){return m(e)?e:(e=e.replace(/[\-_\s]+(.)?/g,function(e,t){return t?t.toUpperCase():``}),e.substr(0,1).toLowerCase()+e.substr(1))},a=function(e){var t=i(e);return t.substr(0,1).toUpperCase()+t.substr(1)},o=function(e,t){return r(e,t).toLowerCase()},s=Object.prototype.toString,c=function(e){return typeof e==`function`},l=function(e){return e===Object(e)},u=function(e){return s.call(e)==`[object Array]`},d=function(e){return s.call(e)==`[object Date]`},f=function(e){return s.call(e)==`[object RegExp]`},p=function(e){return s.call(e)==`[object Boolean]`},m=function(e){return e-=0,e===e},h=function(e,t){var n=t&&`process`in t?t.process:t;return typeof n==`function`?function(t,r){return n(t,e,r)}:e},g={camelize:i,decamelize:o,pascalize:a,depascalize:o,camelizeKeys:function(e,t){return n(h(i,t),e)},decamelizeKeys:function(e,t){return n(h(o,t),e,t)},pascalizeKeys:function(e,t){return n(h(a,t),e)},depascalizeKeys:function(){return this.decamelizeKeys.apply(this,arguments)}};e.exports?e.exports=g:t.humps=g})(ai)})(oi),si=oi.exports,ci=[`class`,`style`],li=!1;try{li=!0}catch{}ui=t({name:`FontAwesomeIcon`,props:{border:{type:Boolean,default:!1},fixedWidth:{type:Boolean,default:!1},flip:{type:[Boolean,String],default:!1,validator:function(e){return[!0,!1,`horizontal`,`vertical`,`both`].indexOf(e)>-1}},icon:{type:[Object,Array,String],required:!0},mask:{type:[Object,Array,String],default:null},maskId:{type:String,default:null},listItem:{type:Boolean,default:!1},pull:{type:String,default:null,validator:function(e){return[`right`,`left`].indexOf(e)>-1}},pulse:{type:Boolean,default:!1},rotation:{type:[String,Number],default:null,validator:function(e){return[90,180,270].indexOf(Number.parseInt(e,10))>-1}},swapOpacity:{type:Boolean,default:!1},size:{type:String,default:null,validator:function(e){return[`2xs`,`xs`,`sm`,`lg`,`xl`,`2xl`,`1x`,`2x`,`3x`,`4x`,`5x`,`6x`,`7x`,`8x`,`9x`,`10x`].indexOf(e)>-1}},spin:{type:Boolean,default:!1},transform:{type:[String,Object],default:null},symbol:{type:[Boolean,String],default:!1},title:{type:String,default:null},titleId:{type:String,default:null},inverse:{type:Boolean,default:!1},bounce:{type:Boolean,default:!1},shake:{type:Boolean,default:!1},beat:{type:Boolean,default:!1},fade:{type:Boolean,default:!1},beatFade:{type:Boolean,default:!1},flash:{type:Boolean,default:!1},spinPulse:{type:Boolean,default:!1},spinReverse:{type:Boolean,default:!1}},setup:function(e,t){var n=t.attrs,r=p(function(){return ii(e.icon)}),i=p(function(){return ni(`classes`,ri(e))}),a=p(function(){return ni(`transform`,typeof e.transform==`string`?Ir.transform(e.transform):e.transform)}),o=p(function(){return ni(`mask`,ii(e.mask))}),s=p(function(){return Lr(r.value,Q(Q(Q(Q({},i.value),a.value),o.value),{},{symbol:e.symbol,title:e.title,titleId:e.titleId,maskId:e.maskId}))});u(s,function(e){if(!e)return ti(`Could not find one or more icon(s)`,r.value,o.value)},{immediate:!0});var c=p(function(){return s.value?ei(s.value.abstract[0],{},n):null});return function(){return c.value}}}),t({name:`FontAwesomeLayers`,props:{fixedWidth:{type:Boolean,default:!1}},setup:function(e,t){var n=t.slots,i=Pr.familyPrefix,a=p(function(){return[`${i}-layers`].concat(Kr(e.fixedWidth?[`${i}-fw`]:[]))});return function(){return r(`div`,{class:a.value},n.default?n.default():[])}}}),t({name:`FontAwesomeLayersText`,props:{value:{type:[String,Number],default:``},transform:{type:[String,Object],default:null},counter:{type:Boolean,default:!1},position:{type:String,default:null,validator:function(e){return[`bottom-left`,`bottom-right`,`top-left`,`top-right`].indexOf(e)>-1}}},setup:function(e,t){var n=t.attrs,r=Pr.familyPrefix,i=p(function(){return ni(`classes`,[].concat(Kr(e.counter?[`${r}-layers-counter`]:[]),Kr(e.position?[`${r}-layers-${e.position}`]:[])))}),a=p(function(){return ni(`transform`,typeof e.transform==`string`?Ir.transform(e.transform):e.transform)}),o=p(function(){var t=Rr(e.value.toString(),Q(Q({},a.value),i.value)).abstract;return e.counter&&(t[0].attributes.class=t[0].attributes.class.replace(`fa-layers-text`,``)),t[0]}),s=p(function(){return ei(o.value,{},n)});return function(){return s.value}}})})),fi=e((()=>{})),pi,mi=e((()=>{d(),di(),m(),fi(),pi=Object.assign({name:`MIcon`},{__name:`Icon`,props:{type:{default:`fal`,type:String},name:{type:String},size:{type:String,default:`md`},fixedWidth:{type:Boolean,default:!1},rotate:{type:String},flip:{type:String},border:{type:Boolean},spin:{type:Boolean},pulse:{type:Boolean},transform:{type:[String,Object]},strokeWidth:{type:[Number,String],default:2}},setup(e){let t=e,r=p(()=>{let{tabindex:e,...t}=c();return t}),u=p(()=>t.type===`fal`?h[t.name]:void 0),d=p(()=>{let e=[];return t.rotate&&e.push(`rotate(${t.rotate}deg)`),(t.flip===`horizontal`||t.flip===`both`)&&e.push(`scaleX(-1)`),(t.flip===`vertical`||t.flip===`both`)&&e.push(`scaleY(-1)`),e.length?{transform:e.join(` `)}:void 0}),m=p(()=>({xs:`xs`,small:`sm`,sm:`sm`,md:`lg`,lg:`lg`,xl:`xl`,"2x":`2x`,"3x":`3x`,"5x":`5x`,"7x":`7x`,"10x":`10x`})[t.size]||t.size||`lg`),g=p(()=>({xs:`0.75rem`,small:`0.875rem`,sm:`0.875rem`,md:`1rem`,lg:`1.25em`,xl:`1.5em`,"2x":`2em`,"3x":`3em`,"5x":`5em`,"7x":`7em`,"10x":`10em`})[t.size]||`1rem`);return(t,c)=>(i(),n(`i`,s({class:`anticon`},r.value),[u.value?(i(),f(l(u.value),{key:0,size:g.value,"stroke-width":e.strokeWidth,style:o(d.value)},null,8,[`size`,`stroke-width`,`style`])):(i(),f(a(ui),{key:1,border:e.border,"fixed-width":e.fixedWidth,flip:e.flip,icon:[e.type,e.name],pulse:e.pulse,rotation:e.rotate,size:m.value,spin:e.spin,transform:e.transform},null,8,[`border`,`fixed-width`,`flip`,`icon`,`pulse`,`rotation`,`size`,`spin`,`transform`]))],16))}})})),hi,gi,_i=e((()=>{mi(),zr(),m(),hi={add:(...e)=>{let t=e.filter(e=>e&&typeof e==`object`);t.length>0&&Fr.add(...t)}},gi=pi}));export{mi as a,pi as i,hi as n,_i as r,gi as t};