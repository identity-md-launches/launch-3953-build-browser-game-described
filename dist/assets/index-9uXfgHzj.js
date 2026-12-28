(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Tg={exports:{}},Zc={},Ag={exports:{}},et={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fa=Symbol.for("react.element"),Fx=Symbol.for("react.portal"),Ox=Symbol.for("react.fragment"),zx=Symbol.for("react.strict_mode"),kx=Symbol.for("react.profiler"),Bx=Symbol.for("react.provider"),Gx=Symbol.for("react.context"),Hx=Symbol.for("react.forward_ref"),Vx=Symbol.for("react.suspense"),Wx=Symbol.for("react.memo"),Xx=Symbol.for("react.lazy"),Wp=Symbol.iterator;function Yx(t){return t===null||typeof t!="object"?null:(t=Wp&&t[Wp]||t["@@iterator"],typeof t=="function"?t:null)}var bg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Rg=Object.assign,Cg={};function xo(t,e,n){this.props=t,this.context=e,this.refs=Cg,this.updater=n||bg}xo.prototype.isReactComponent={};xo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};xo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Pg(){}Pg.prototype=xo.prototype;function pd(t,e,n){this.props=t,this.context=e,this.refs=Cg,this.updater=n||bg}var md=pd.prototype=new Pg;md.constructor=pd;Rg(md,xo.prototype);md.isPureReactComponent=!0;var Xp=Array.isArray,Lg=Object.prototype.hasOwnProperty,gd={current:null},Ig={key:!0,ref:!0,__self:!0,__source:!0};function Dg(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Lg.call(e,i)&&!Ig.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Fa,type:t,key:s,ref:o,props:r,_owner:gd.current}}function qx(t,e){return{$$typeof:Fa,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function vd(t){return typeof t=="object"&&t!==null&&t.$$typeof===Fa}function $x(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Yp=/\/+/g;function gu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?$x(""+t.key):e.toString(36)}function Wl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Fa:case Fx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+gu(o,0):i,Xp(r)?(n="",t!=null&&(n=t.replace(Yp,"$&/")+"/"),Wl(r,e,n,"",function(c){return c})):r!=null&&(vd(r)&&(r=qx(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Yp,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Xp(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+gu(s,a);o+=Wl(s,e,n,l,r)}else if(l=Yx(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+gu(s,a++),o+=Wl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Xa(t,e,n){if(t==null)return t;var i=[],r=0;return Wl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Kx(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Un={current:null},Xl={transition:null},Zx={ReactCurrentDispatcher:Un,ReactCurrentBatchConfig:Xl,ReactCurrentOwner:gd};function Ng(){throw Error("act(...) is not supported in production builds of React.")}et.Children={map:Xa,forEach:function(t,e,n){Xa(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Xa(t,function(){e++}),e},toArray:function(t){return Xa(t,function(e){return e})||[]},only:function(t){if(!vd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};et.Component=xo;et.Fragment=Ox;et.Profiler=kx;et.PureComponent=pd;et.StrictMode=zx;et.Suspense=Vx;et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Zx;et.act=Ng;et.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Rg({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=gd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Lg.call(e,l)&&!Ig.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Fa,type:t.type,key:r,ref:s,props:i,_owner:o}};et.createContext=function(t){return t={$$typeof:Gx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Bx,_context:t},t.Consumer=t};et.createElement=Dg;et.createFactory=function(t){var e=Dg.bind(null,t);return e.type=t,e};et.createRef=function(){return{current:null}};et.forwardRef=function(t){return{$$typeof:Hx,render:t}};et.isValidElement=vd;et.lazy=function(t){return{$$typeof:Xx,_payload:{_status:-1,_result:t},_init:Kx}};et.memo=function(t,e){return{$$typeof:Wx,type:t,compare:e===void 0?null:e}};et.startTransition=function(t){var e=Xl.transition;Xl.transition={};try{t()}finally{Xl.transition=e}};et.unstable_act=Ng;et.useCallback=function(t,e){return Un.current.useCallback(t,e)};et.useContext=function(t){return Un.current.useContext(t)};et.useDebugValue=function(){};et.useDeferredValue=function(t){return Un.current.useDeferredValue(t)};et.useEffect=function(t,e){return Un.current.useEffect(t,e)};et.useId=function(){return Un.current.useId()};et.useImperativeHandle=function(t,e,n){return Un.current.useImperativeHandle(t,e,n)};et.useInsertionEffect=function(t,e){return Un.current.useInsertionEffect(t,e)};et.useLayoutEffect=function(t,e){return Un.current.useLayoutEffect(t,e)};et.useMemo=function(t,e){return Un.current.useMemo(t,e)};et.useReducer=function(t,e,n){return Un.current.useReducer(t,e,n)};et.useRef=function(t){return Un.current.useRef(t)};et.useState=function(t){return Un.current.useState(t)};et.useSyncExternalStore=function(t,e,n){return Un.current.useSyncExternalStore(t,e,n)};et.useTransition=function(){return Un.current.useTransition()};et.version="18.3.1";Ag.exports=et;var Jo=Ag.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qx=Jo,Jx=Symbol.for("react.element"),jx=Symbol.for("react.fragment"),ey=Object.prototype.hasOwnProperty,ty=Qx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,ny={key:!0,ref:!0,__self:!0,__source:!0};function Ug(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)ey.call(e,i)&&!ny.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Jx,type:t,key:s,ref:o,props:r,_owner:ty.current}}Zc.Fragment=jx;Zc.jsx=Ug;Zc.jsxs=Ug;Tg.exports=Zc;var Fg=Tg.exports;const Yl={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},iy="arcade-sdk",ry="arcade-host",Og=2,Af=/^[a-z][a-z0-9-]{1,23}$/,zg=4096;let ql={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Yl,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},qp=!1,bf=new Set,Rf="",Cf=null,jo=!1,Pf=null,Vo=!1,$l="",Wo=null;function rs(t){window.parent!==window&&window.parent.postMessage({ns:iy,v:Og,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==ry||e.v!==Og||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(bf=new Set(e.owned.filter(n=>typeof n=="string"&&Af.test(n))),typeof e.saved=="string"&&e.saved.length<=zg&&(Rf=e.saved),Vo=e.store===!0,$l=typeof e.coin=="string"&&Af.test(e.coin)?e.coin:"",Wo==null||Wo(),Wo=null):e.type==="continue"&&jo&&Cf?(jo=!1,Cf()):e.type==="pause"&&Pf&&Pf())});function sy(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);Wo=()=>{window.clearTimeout(n),e()},rs({type:"hello"})})}const mn={ready(){qp||(qp=!0,rs({type:"ready"}))},gameplayStart(){jo=!1,rs({type:"gameplayStart"})},gameOver(t,e){jo=!e,rs({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){ql=t},owns(t){return bf.has(t)},setOwnedForPreview(t){bf=new Set(t.filter(e=>Af.test(e)))},onContinue(t){Cf=t},onPause(t){Pf=t},hasStore(){return Vo},hasContinue(){return Vo&&$l!==""},openStore(){Vo&&rs({type:"store"})},offerContinue(){Vo&&$l&&jo&&rs({type:"store",item:$l})},loadSaved(){return Rf},save(t){t.length>zg||(Rf=t,rs({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...ql,stats:{...ql.stats},camera:[...ql.camera]}),writable:!1,configurable:!1});var kg={exports:{}},ti={},Bg={exports:{}},Gg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(L,C){var z=L.length;L.push(C);e:for(;0<z;){var B=z-1>>>1,$=L[B];if(0<r($,C))L[B]=C,L[z]=$,z=B;else break e}}function n(L){return L.length===0?null:L[0]}function i(L){if(L.length===0)return null;var C=L[0],z=L.pop();if(z!==C){L[0]=z;e:for(var B=0,$=L.length,oe=$>>>1;B<oe;){var Y=2*(B+1)-1,ie=L[Y],ce=Y+1,se=L[ce];if(0>r(ie,z))ce<$&&0>r(se,ie)?(L[B]=se,L[ce]=z,B=ce):(L[B]=ie,L[Y]=z,B=Y);else if(ce<$&&0>r(se,z))L[B]=se,L[ce]=z,B=ce;else break e}}return C}function r(L,C){var z=L.sortIndex-C.sortIndex;return z!==0?z:L.id-C.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],f=1,d=null,u=3,m=!1,v=!1,y=!1,g=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(L){for(var C=n(c);C!==null;){if(C.callback===null)i(c);else if(C.startTime<=L)i(c),C.sortIndex=C.expirationTime,e(l,C);else break;C=n(c)}}function M(L){if(y=!1,x(L),!v)if(n(l)!==null)v=!0,q(w);else{var C=n(c);C!==null&&U(M,C.startTime-L)}}function w(L,C){v=!1,y&&(y=!1,h(S),S=-1),m=!0;var z=u;try{for(x(C),d=n(l);d!==null&&(!(d.expirationTime>C)||L&&!P());){var B=d.callback;if(typeof B=="function"){d.callback=null,u=d.priorityLevel;var $=B(d.expirationTime<=C);C=t.unstable_now(),typeof $=="function"?d.callback=$:d===n(l)&&i(l),x(C)}else i(l);d=n(l)}if(d!==null)var oe=!0;else{var Y=n(c);Y!==null&&U(M,Y.startTime-C),oe=!1}return oe}finally{d=null,u=z,m=!1}}var E=!1,_=null,S=-1,R=5,b=-1;function P(){return!(t.unstable_now()-b<R)}function D(){if(_!==null){var L=t.unstable_now();b=L;var C=!0;try{C=_(!0,L)}finally{C?W():(E=!1,_=null)}}else E=!1}var W;if(typeof p=="function")W=function(){p(D)};else if(typeof MessageChannel<"u"){var O=new MessageChannel,k=O.port2;O.port1.onmessage=D,W=function(){k.postMessage(null)}}else W=function(){g(D,0)};function q(L){_=L,E||(E=!0,W())}function U(L,C){S=g(function(){L(t.unstable_now())},C)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(L){L.callback=null},t.unstable_continueExecution=function(){v||m||(v=!0,q(w))},t.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<L?Math.floor(1e3/L):5},t.unstable_getCurrentPriorityLevel=function(){return u},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(L){switch(u){case 1:case 2:case 3:var C=3;break;default:C=u}var z=u;u=C;try{return L()}finally{u=z}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(L,C){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var z=u;u=L;try{return C()}finally{u=z}},t.unstable_scheduleCallback=function(L,C,z){var B=t.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?B+z:B):z=B,L){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=z+$,L={id:f++,callback:C,priorityLevel:L,startTime:z,expirationTime:$,sortIndex:-1},z>B?(L.sortIndex=z,e(c,L),n(l)===null&&L===n(c)&&(y?(h(S),S=-1):y=!0,U(M,z-B))):(L.sortIndex=$,e(l,L),v||m||(v=!0,q(w))),L},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(L){var C=u;return function(){var z=u;u=C;try{return L.apply(this,arguments)}finally{u=z}}}})(Gg);Bg.exports=Gg;var oy=Bg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ay=Jo,ei=oy;function Me(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Hg=new Set,ua={};function Ms(t,e){so(t,e),so(t+"Capture",e)}function so(t,e){for(ua[t]=e,t=0;t<e.length;t++)Hg.add(e[t])}var rr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lf=Object.prototype.hasOwnProperty,ly=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,$p={},Kp={};function cy(t){return Lf.call(Kp,t)?!0:Lf.call($p,t)?!1:ly.test(t)?Kp[t]=!0:($p[t]=!0,!1)}function uy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function fy(t,e,n,i){if(e===null||typeof e>"u"||uy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Fn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var fn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){fn[t]=new Fn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];fn[e]=new Fn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){fn[t]=new Fn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){fn[t]=new Fn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){fn[t]=new Fn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){fn[t]=new Fn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){fn[t]=new Fn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){fn[t]=new Fn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){fn[t]=new Fn(t,5,!1,t.toLowerCase(),null,!1,!1)});var _d=/[\-:]([a-z])/g;function xd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(_d,xd);fn[e]=new Fn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(_d,xd);fn[e]=new Fn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(_d,xd);fn[e]=new Fn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){fn[t]=new Fn(t,1,!1,t.toLowerCase(),null,!1,!1)});fn.xlinkHref=new Fn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){fn[t]=new Fn(t,1,!1,t.toLowerCase(),null,!0,!0)});function yd(t,e,n,i){var r=fn.hasOwnProperty(e)?fn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(fy(e,n,r,i)&&(n=null),i||r===null?cy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var lr=ay.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ya=Symbol.for("react.element"),ks=Symbol.for("react.portal"),Bs=Symbol.for("react.fragment"),Md=Symbol.for("react.strict_mode"),If=Symbol.for("react.profiler"),Vg=Symbol.for("react.provider"),Wg=Symbol.for("react.context"),Sd=Symbol.for("react.forward_ref"),Df=Symbol.for("react.suspense"),Nf=Symbol.for("react.suspense_list"),wd=Symbol.for("react.memo"),xr=Symbol.for("react.lazy"),Xg=Symbol.for("react.offscreen"),Zp=Symbol.iterator;function bo(t){return t===null||typeof t!="object"?null:(t=Zp&&t[Zp]||t["@@iterator"],typeof t=="function"?t:null)}var Ut=Object.assign,vu;function Xo(t){if(vu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);vu=e&&e[1]||""}return`
`+vu+t}var _u=!1;function xu(t,e){if(!t||_u)return"";_u=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{_u=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Xo(t):""}function hy(t){switch(t.tag){case 5:return Xo(t.type);case 16:return Xo("Lazy");case 13:return Xo("Suspense");case 19:return Xo("SuspenseList");case 0:case 2:case 15:return t=xu(t.type,!1),t;case 11:return t=xu(t.type.render,!1),t;case 1:return t=xu(t.type,!0),t;default:return""}}function Uf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Bs:return"Fragment";case ks:return"Portal";case If:return"Profiler";case Md:return"StrictMode";case Df:return"Suspense";case Nf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Wg:return(t.displayName||"Context")+".Consumer";case Vg:return(t._context.displayName||"Context")+".Provider";case Sd:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case wd:return e=t.displayName||null,e!==null?e:Uf(t.type)||"Memo";case xr:e=t._payload,t=t._init;try{return Uf(t(e))}catch{}}return null}function dy(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Uf(e);case 8:return e===Md?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Gr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Yg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function py(t){var e=Yg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function qa(t){t._valueTracker||(t._valueTracker=py(t))}function qg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Yg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function pc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ff(t,e){var n=e.checked;return Ut({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Qp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Gr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function $g(t,e){e=e.checked,e!=null&&yd(t,"checked",e,!1)}function Of(t,e){$g(t,e);var n=Gr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?zf(t,e.type,n):e.hasOwnProperty("defaultValue")&&zf(t,e.type,Gr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Jp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function zf(t,e,n){(e!=="number"||pc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Yo=Array.isArray;function Js(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Gr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function kf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Me(91));return Ut({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function jp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Me(92));if(Yo(n)){if(1<n.length)throw Error(Me(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Gr(n)}}function Kg(t,e){var n=Gr(e.value),i=Gr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function em(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Zg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Bf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Zg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var $a,Qg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for($a=$a||document.createElement("div"),$a.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=$a.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function fa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ea={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},my=["Webkit","ms","Moz","O"];Object.keys(ea).forEach(function(t){my.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ea[e]=ea[t]})});function Jg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ea.hasOwnProperty(t)&&ea[t]?(""+e).trim():e+"px"}function jg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Jg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var gy=Ut({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Gf(t,e){if(e){if(gy[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Me(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Me(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Me(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Me(62))}}function Hf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Vf=null;function Ed(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Wf=null,js=null,eo=null;function tm(t){if(t=ka(t)){if(typeof Wf!="function")throw Error(Me(280));var e=t.stateNode;e&&(e=tu(e),Wf(t.stateNode,t.type,e))}}function ev(t){js?eo?eo.push(t):eo=[t]:js=t}function tv(){if(js){var t=js,e=eo;if(eo=js=null,tm(t),e)for(t=0;t<e.length;t++)tm(e[t])}}function nv(t,e){return t(e)}function iv(){}var yu=!1;function rv(t,e,n){if(yu)return t(e,n);yu=!0;try{return nv(t,e,n)}finally{yu=!1,(js!==null||eo!==null)&&(iv(),tv())}}function ha(t,e){var n=t.stateNode;if(n===null)return null;var i=tu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Me(231,e,typeof n));return n}var Xf=!1;if(rr)try{var Ro={};Object.defineProperty(Ro,"passive",{get:function(){Xf=!0}}),window.addEventListener("test",Ro,Ro),window.removeEventListener("test",Ro,Ro)}catch{Xf=!1}function vy(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(f){this.onError(f)}}var ta=!1,mc=null,gc=!1,Yf=null,_y={onError:function(t){ta=!0,mc=t}};function xy(t,e,n,i,r,s,o,a,l){ta=!1,mc=null,vy.apply(_y,arguments)}function yy(t,e,n,i,r,s,o,a,l){if(xy.apply(this,arguments),ta){if(ta){var c=mc;ta=!1,mc=null}else throw Error(Me(198));gc||(gc=!0,Yf=c)}}function Ss(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function sv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function nm(t){if(Ss(t)!==t)throw Error(Me(188))}function My(t){var e=t.alternate;if(!e){if(e=Ss(t),e===null)throw Error(Me(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return nm(r),t;if(s===i)return nm(r),e;s=s.sibling}throw Error(Me(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(Me(189))}}if(n.alternate!==i)throw Error(Me(190))}if(n.tag!==3)throw Error(Me(188));return n.stateNode.current===n?t:e}function ov(t){return t=My(t),t!==null?av(t):null}function av(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=av(t);if(e!==null)return e;t=t.sibling}return null}var lv=ei.unstable_scheduleCallback,im=ei.unstable_cancelCallback,Sy=ei.unstable_shouldYield,wy=ei.unstable_requestPaint,kt=ei.unstable_now,Ey=ei.unstable_getCurrentPriorityLevel,Td=ei.unstable_ImmediatePriority,cv=ei.unstable_UserBlockingPriority,vc=ei.unstable_NormalPriority,Ty=ei.unstable_LowPriority,uv=ei.unstable_IdlePriority,Qc=null,Bi=null;function Ay(t){if(Bi&&typeof Bi.onCommitFiberRoot=="function")try{Bi.onCommitFiberRoot(Qc,t,void 0,(t.current.flags&128)===128)}catch{}}var Ti=Math.clz32?Math.clz32:Cy,by=Math.log,Ry=Math.LN2;function Cy(t){return t>>>=0,t===0?32:31-(by(t)/Ry|0)|0}var Ka=64,Za=4194304;function qo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function _c(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=qo(a):(s&=o,s!==0&&(i=qo(s)))}else o=n&~r,o!==0?i=qo(o):s!==0&&(i=qo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ti(e),r=1<<n,i|=t[n],e&=~r;return i}function Py(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ly(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Ti(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=Py(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function qf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function fv(){var t=Ka;return Ka<<=1,!(Ka&4194240)&&(Ka=64),t}function Mu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Oa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ti(e),t[e]=n}function Iy(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ti(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Ad(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ti(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var vt=0;function hv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var dv,bd,pv,mv,gv,$f=!1,Qa=[],Lr=null,Ir=null,Dr=null,da=new Map,pa=new Map,Sr=[],Dy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function rm(t,e){switch(t){case"focusin":case"focusout":Lr=null;break;case"dragenter":case"dragleave":Ir=null;break;case"mouseover":case"mouseout":Dr=null;break;case"pointerover":case"pointerout":da.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":pa.delete(e.pointerId)}}function Co(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=ka(e),e!==null&&bd(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function Ny(t,e,n,i,r){switch(e){case"focusin":return Lr=Co(Lr,t,e,n,i,r),!0;case"dragenter":return Ir=Co(Ir,t,e,n,i,r),!0;case"mouseover":return Dr=Co(Dr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return da.set(s,Co(da.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,pa.set(s,Co(pa.get(s)||null,t,e,n,i,r)),!0}return!1}function vv(t){var e=as(t.target);if(e!==null){var n=Ss(e);if(n!==null){if(e=n.tag,e===13){if(e=sv(n),e!==null){t.blockedOn=e,gv(t.priority,function(){pv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Kl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Kf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Vf=i,n.target.dispatchEvent(i),Vf=null}else return e=ka(n),e!==null&&bd(e),t.blockedOn=n,!1;e.shift()}return!0}function sm(t,e,n){Kl(t)&&n.delete(e)}function Uy(){$f=!1,Lr!==null&&Kl(Lr)&&(Lr=null),Ir!==null&&Kl(Ir)&&(Ir=null),Dr!==null&&Kl(Dr)&&(Dr=null),da.forEach(sm),pa.forEach(sm)}function Po(t,e){t.blockedOn===e&&(t.blockedOn=null,$f||($f=!0,ei.unstable_scheduleCallback(ei.unstable_NormalPriority,Uy)))}function ma(t){function e(r){return Po(r,t)}if(0<Qa.length){Po(Qa[0],t);for(var n=1;n<Qa.length;n++){var i=Qa[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Lr!==null&&Po(Lr,t),Ir!==null&&Po(Ir,t),Dr!==null&&Po(Dr,t),da.forEach(e),pa.forEach(e),n=0;n<Sr.length;n++)i=Sr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Sr.length&&(n=Sr[0],n.blockedOn===null);)vv(n),n.blockedOn===null&&Sr.shift()}var to=lr.ReactCurrentBatchConfig,xc=!0;function Fy(t,e,n,i){var r=vt,s=to.transition;to.transition=null;try{vt=1,Rd(t,e,n,i)}finally{vt=r,to.transition=s}}function Oy(t,e,n,i){var r=vt,s=to.transition;to.transition=null;try{vt=4,Rd(t,e,n,i)}finally{vt=r,to.transition=s}}function Rd(t,e,n,i){if(xc){var r=Kf(t,e,n,i);if(r===null)Lu(t,e,i,yc,n),rm(t,i);else if(Ny(r,t,e,n,i))i.stopPropagation();else if(rm(t,i),e&4&&-1<Dy.indexOf(t)){for(;r!==null;){var s=ka(r);if(s!==null&&dv(s),s=Kf(t,e,n,i),s===null&&Lu(t,e,i,yc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Lu(t,e,i,null,n)}}var yc=null;function Kf(t,e,n,i){if(yc=null,t=Ed(i),t=as(t),t!==null)if(e=Ss(t),e===null)t=null;else if(n=e.tag,n===13){if(t=sv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return yc=t,null}function _v(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ey()){case Td:return 1;case cv:return 4;case vc:case Ty:return 16;case uv:return 536870912;default:return 16}default:return 16}}var Ar=null,Cd=null,Zl=null;function xv(){if(Zl)return Zl;var t,e=Cd,n=e.length,i,r="value"in Ar?Ar.value:Ar.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Zl=r.slice(t,1<i?1-i:void 0)}function Ql(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ja(){return!0}function om(){return!1}function ni(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ja:om,this.isPropagationStopped=om,this}return Ut(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ja)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ja)},persist:function(){},isPersistent:Ja}),e}var yo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pd=ni(yo),za=Ut({},yo,{view:0,detail:0}),zy=ni(za),Su,wu,Lo,Jc=Ut({},za,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ld,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Lo&&(Lo&&t.type==="mousemove"?(Su=t.screenX-Lo.screenX,wu=t.screenY-Lo.screenY):wu=Su=0,Lo=t),Su)},movementY:function(t){return"movementY"in t?t.movementY:wu}}),am=ni(Jc),ky=Ut({},Jc,{dataTransfer:0}),By=ni(ky),Gy=Ut({},za,{relatedTarget:0}),Eu=ni(Gy),Hy=Ut({},yo,{animationName:0,elapsedTime:0,pseudoElement:0}),Vy=ni(Hy),Wy=Ut({},yo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Xy=ni(Wy),Yy=Ut({},yo,{data:0}),lm=ni(Yy),qy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$y={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ky={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Zy(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Ky[t])?!!e[t]:!1}function Ld(){return Zy}var Qy=Ut({},za,{key:function(t){if(t.key){var e=qy[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ql(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?$y[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ld,charCode:function(t){return t.type==="keypress"?Ql(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ql(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Jy=ni(Qy),jy=Ut({},Jc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cm=ni(jy),eM=Ut({},za,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ld}),tM=ni(eM),nM=Ut({},yo,{propertyName:0,elapsedTime:0,pseudoElement:0}),iM=ni(nM),rM=Ut({},Jc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),sM=ni(rM),oM=[9,13,27,32],Id=rr&&"CompositionEvent"in window,na=null;rr&&"documentMode"in document&&(na=document.documentMode);var aM=rr&&"TextEvent"in window&&!na,yv=rr&&(!Id||na&&8<na&&11>=na),um=" ",fm=!1;function Mv(t,e){switch(t){case"keyup":return oM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Gs=!1;function lM(t,e){switch(t){case"compositionend":return Sv(e);case"keypress":return e.which!==32?null:(fm=!0,um);case"textInput":return t=e.data,t===um&&fm?null:t;default:return null}}function cM(t,e){if(Gs)return t==="compositionend"||!Id&&Mv(t,e)?(t=xv(),Zl=Cd=Ar=null,Gs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return yv&&e.locale!=="ko"?null:e.data;default:return null}}var uM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!uM[t.type]:e==="textarea"}function wv(t,e,n,i){ev(i),e=Mc(e,"onChange"),0<e.length&&(n=new Pd("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ia=null,ga=null;function fM(t){Nv(t,0)}function jc(t){var e=Ws(t);if(qg(e))return t}function hM(t,e){if(t==="change")return e}var Ev=!1;if(rr){var Tu;if(rr){var Au="oninput"in document;if(!Au){var dm=document.createElement("div");dm.setAttribute("oninput","return;"),Au=typeof dm.oninput=="function"}Tu=Au}else Tu=!1;Ev=Tu&&(!document.documentMode||9<document.documentMode)}function pm(){ia&&(ia.detachEvent("onpropertychange",Tv),ga=ia=null)}function Tv(t){if(t.propertyName==="value"&&jc(ga)){var e=[];wv(e,ga,t,Ed(t)),rv(fM,e)}}function dM(t,e,n){t==="focusin"?(pm(),ia=e,ga=n,ia.attachEvent("onpropertychange",Tv)):t==="focusout"&&pm()}function pM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return jc(ga)}function mM(t,e){if(t==="click")return jc(e)}function gM(t,e){if(t==="input"||t==="change")return jc(e)}function vM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var bi=typeof Object.is=="function"?Object.is:vM;function va(t,e){if(bi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Lf.call(e,r)||!bi(t[r],e[r]))return!1}return!0}function mm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function gm(t,e){var n=mm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=mm(n)}}function Av(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Av(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function bv(){for(var t=window,e=pc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=pc(t.document)}return e}function Dd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function _M(t){var e=bv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Av(n.ownerDocument.documentElement,n)){if(i!==null&&Dd(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=gm(n,s);var o=gm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var xM=rr&&"documentMode"in document&&11>=document.documentMode,Hs=null,Zf=null,ra=null,Qf=!1;function vm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Qf||Hs==null||Hs!==pc(i)||(i=Hs,"selectionStart"in i&&Dd(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ra&&va(ra,i)||(ra=i,i=Mc(Zf,"onSelect"),0<i.length&&(e=new Pd("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Hs)))}function ja(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Vs={animationend:ja("Animation","AnimationEnd"),animationiteration:ja("Animation","AnimationIteration"),animationstart:ja("Animation","AnimationStart"),transitionend:ja("Transition","TransitionEnd")},bu={},Rv={};rr&&(Rv=document.createElement("div").style,"AnimationEvent"in window||(delete Vs.animationend.animation,delete Vs.animationiteration.animation,delete Vs.animationstart.animation),"TransitionEvent"in window||delete Vs.transitionend.transition);function eu(t){if(bu[t])return bu[t];if(!Vs[t])return t;var e=Vs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Rv)return bu[t]=e[n];return t}var Cv=eu("animationend"),Pv=eu("animationiteration"),Lv=eu("animationstart"),Iv=eu("transitionend"),Dv=new Map,_m="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Xr(t,e){Dv.set(t,e),Ms(e,[t])}for(var Ru=0;Ru<_m.length;Ru++){var Cu=_m[Ru],yM=Cu.toLowerCase(),MM=Cu[0].toUpperCase()+Cu.slice(1);Xr(yM,"on"+MM)}Xr(Cv,"onAnimationEnd");Xr(Pv,"onAnimationIteration");Xr(Lv,"onAnimationStart");Xr("dblclick","onDoubleClick");Xr("focusin","onFocus");Xr("focusout","onBlur");Xr(Iv,"onTransitionEnd");so("onMouseEnter",["mouseout","mouseover"]);so("onMouseLeave",["mouseout","mouseover"]);so("onPointerEnter",["pointerout","pointerover"]);so("onPointerLeave",["pointerout","pointerover"]);Ms("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ms("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ms("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ms("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ms("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ms("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),SM=new Set("cancel close invalid load scroll toggle".split(" ").concat($o));function xm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,yy(i,e,void 0,t),t.currentTarget=null}function Nv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;xm(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;xm(r,a,c),s=l}}}if(gc)throw t=Yf,gc=!1,Yf=null,t}function Et(t,e){var n=e[nh];n===void 0&&(n=e[nh]=new Set);var i=t+"__bubble";n.has(i)||(Uv(e,t,2,!1),n.add(i))}function Pu(t,e,n){var i=0;e&&(i|=4),Uv(n,t,i,e)}var el="_reactListening"+Math.random().toString(36).slice(2);function _a(t){if(!t[el]){t[el]=!0,Hg.forEach(function(n){n!=="selectionchange"&&(SM.has(n)||Pu(n,!1,t),Pu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[el]||(e[el]=!0,Pu("selectionchange",!1,e))}}function Uv(t,e,n,i){switch(_v(e)){case 1:var r=Fy;break;case 4:r=Oy;break;default:r=Rd}n=r.bind(null,e,n,t),r=void 0,!Xf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Lu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=as(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}rv(function(){var c=s,f=Ed(n),d=[];e:{var u=Dv.get(t);if(u!==void 0){var m=Pd,v=t;switch(t){case"keypress":if(Ql(n)===0)break e;case"keydown":case"keyup":m=Jy;break;case"focusin":v="focus",m=Eu;break;case"focusout":v="blur",m=Eu;break;case"beforeblur":case"afterblur":m=Eu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=By;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=tM;break;case Cv:case Pv:case Lv:m=Vy;break;case Iv:m=iM;break;case"scroll":m=zy;break;case"wheel":m=sM;break;case"copy":case"cut":case"paste":m=Xy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=cm}var y=(e&4)!==0,g=!y&&t==="scroll",h=y?u!==null?u+"Capture":null:u;y=[];for(var p=c,x;p!==null;){x=p;var M=x.stateNode;if(x.tag===5&&M!==null&&(x=M,h!==null&&(M=ha(p,h),M!=null&&y.push(xa(p,M,x)))),g)break;p=p.return}0<y.length&&(u=new m(u,v,null,n,f),d.push({event:u,listeners:y}))}}if(!(e&7)){e:{if(u=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",u&&n!==Vf&&(v=n.relatedTarget||n.fromElement)&&(as(v)||v[sr]))break e;if((m||u)&&(u=f.window===f?f:(u=f.ownerDocument)?u.defaultView||u.parentWindow:window,m?(v=n.relatedTarget||n.toElement,m=c,v=v?as(v):null,v!==null&&(g=Ss(v),v!==g||v.tag!==5&&v.tag!==6)&&(v=null)):(m=null,v=c),m!==v)){if(y=am,M="onMouseLeave",h="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(y=cm,M="onPointerLeave",h="onPointerEnter",p="pointer"),g=m==null?u:Ws(m),x=v==null?u:Ws(v),u=new y(M,p+"leave",m,n,f),u.target=g,u.relatedTarget=x,M=null,as(f)===c&&(y=new y(h,p+"enter",v,n,f),y.target=x,y.relatedTarget=g,M=y),g=M,m&&v)t:{for(y=m,h=v,p=0,x=y;x;x=Es(x))p++;for(x=0,M=h;M;M=Es(M))x++;for(;0<p-x;)y=Es(y),p--;for(;0<x-p;)h=Es(h),x--;for(;p--;){if(y===h||h!==null&&y===h.alternate)break t;y=Es(y),h=Es(h)}y=null}else y=null;m!==null&&ym(d,u,m,y,!1),v!==null&&g!==null&&ym(d,g,v,y,!0)}}e:{if(u=c?Ws(c):window,m=u.nodeName&&u.nodeName.toLowerCase(),m==="select"||m==="input"&&u.type==="file")var w=hM;else if(hm(u))if(Ev)w=gM;else{w=pM;var E=dM}else(m=u.nodeName)&&m.toLowerCase()==="input"&&(u.type==="checkbox"||u.type==="radio")&&(w=mM);if(w&&(w=w(t,c))){wv(d,w,n,f);break e}E&&E(t,u,c),t==="focusout"&&(E=u._wrapperState)&&E.controlled&&u.type==="number"&&zf(u,"number",u.value)}switch(E=c?Ws(c):window,t){case"focusin":(hm(E)||E.contentEditable==="true")&&(Hs=E,Zf=c,ra=null);break;case"focusout":ra=Zf=Hs=null;break;case"mousedown":Qf=!0;break;case"contextmenu":case"mouseup":case"dragend":Qf=!1,vm(d,n,f);break;case"selectionchange":if(xM)break;case"keydown":case"keyup":vm(d,n,f)}var _;if(Id)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Gs?Mv(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(yv&&n.locale!=="ko"&&(Gs||S!=="onCompositionStart"?S==="onCompositionEnd"&&Gs&&(_=xv()):(Ar=f,Cd="value"in Ar?Ar.value:Ar.textContent,Gs=!0)),E=Mc(c,S),0<E.length&&(S=new lm(S,t,null,n,f),d.push({event:S,listeners:E}),_?S.data=_:(_=Sv(n),_!==null&&(S.data=_)))),(_=aM?lM(t,n):cM(t,n))&&(c=Mc(c,"onBeforeInput"),0<c.length&&(f=new lm("onBeforeInput","beforeinput",null,n,f),d.push({event:f,listeners:c}),f.data=_))}Nv(d,e)})}function xa(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Mc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ha(t,n),s!=null&&i.unshift(xa(t,s,r)),s=ha(t,e),s!=null&&i.push(xa(t,s,r))),t=t.return}return i}function Es(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function ym(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=ha(n,s),l!=null&&o.unshift(xa(n,l,a))):r||(l=ha(n,s),l!=null&&o.push(xa(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var wM=/\r\n?/g,EM=/\u0000|\uFFFD/g;function Mm(t){return(typeof t=="string"?t:""+t).replace(wM,`
`).replace(EM,"")}function tl(t,e,n){if(e=Mm(e),Mm(t)!==e&&n)throw Error(Me(425))}function Sc(){}var Jf=null,jf=null;function eh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var th=typeof setTimeout=="function"?setTimeout:void 0,TM=typeof clearTimeout=="function"?clearTimeout:void 0,Sm=typeof Promise=="function"?Promise:void 0,AM=typeof queueMicrotask=="function"?queueMicrotask:typeof Sm<"u"?function(t){return Sm.resolve(null).then(t).catch(bM)}:th;function bM(t){setTimeout(function(){throw t})}function Iu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ma(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ma(e)}function Nr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function wm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Mo=Math.random().toString(36).slice(2),Oi="__reactFiber$"+Mo,ya="__reactProps$"+Mo,sr="__reactContainer$"+Mo,nh="__reactEvents$"+Mo,RM="__reactListeners$"+Mo,CM="__reactHandles$"+Mo;function as(t){var e=t[Oi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[sr]||n[Oi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=wm(t);t!==null;){if(n=t[Oi])return n;t=wm(t)}return e}t=n,n=t.parentNode}return null}function ka(t){return t=t[Oi]||t[sr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ws(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Me(33))}function tu(t){return t[ya]||null}var ih=[],Xs=-1;function Yr(t){return{current:t}}function At(t){0>Xs||(t.current=ih[Xs],ih[Xs]=null,Xs--)}function St(t,e){Xs++,ih[Xs]=t.current,t.current=e}var Hr={},Tn=Yr(Hr),Vn=Yr(!1),ps=Hr;function oo(t,e){var n=t.type.contextTypes;if(!n)return Hr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Wn(t){return t=t.childContextTypes,t!=null}function wc(){At(Vn),At(Tn)}function Em(t,e,n){if(Tn.current!==Hr)throw Error(Me(168));St(Tn,e),St(Vn,n)}function Fv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Me(108,dy(t)||"Unknown",r));return Ut({},n,i)}function Ec(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Hr,ps=Tn.current,St(Tn,t),St(Vn,Vn.current),!0}function Tm(t,e,n){var i=t.stateNode;if(!i)throw Error(Me(169));n?(t=Fv(t,e,ps),i.__reactInternalMemoizedMergedChildContext=t,At(Vn),At(Tn),St(Tn,t)):At(Vn),St(Vn,n)}var Qi=null,nu=!1,Du=!1;function Ov(t){Qi===null?Qi=[t]:Qi.push(t)}function PM(t){nu=!0,Ov(t)}function qr(){if(!Du&&Qi!==null){Du=!0;var t=0,e=vt;try{var n=Qi;for(vt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Qi=null,nu=!1}catch(r){throw Qi!==null&&(Qi=Qi.slice(t+1)),lv(Td,qr),r}finally{vt=e,Du=!1}}return null}var Ys=[],qs=0,Tc=null,Ac=0,si=[],oi=0,ms=null,Ji=1,ji="";function ss(t,e){Ys[qs++]=Ac,Ys[qs++]=Tc,Tc=t,Ac=e}function zv(t,e,n){si[oi++]=Ji,si[oi++]=ji,si[oi++]=ms,ms=t;var i=Ji;t=ji;var r=32-Ti(i)-1;i&=~(1<<r),n+=1;var s=32-Ti(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Ji=1<<32-Ti(e)+r|n<<r|i,ji=s+t}else Ji=1<<s|n<<r|i,ji=t}function Nd(t){t.return!==null&&(ss(t,1),zv(t,1,0))}function Ud(t){for(;t===Tc;)Tc=Ys[--qs],Ys[qs]=null,Ac=Ys[--qs],Ys[qs]=null;for(;t===ms;)ms=si[--oi],si[oi]=null,ji=si[--oi],si[oi]=null,Ji=si[--oi],si[oi]=null}var jn=null,Jn=null,bt=!1,Mi=null;function kv(t,e){var n=li(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Am(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,jn=t,Jn=Nr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,jn=t,Jn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ms!==null?{id:Ji,overflow:ji}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=li(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,jn=t,Jn=null,!0):!1;default:return!1}}function rh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function sh(t){if(bt){var e=Jn;if(e){var n=e;if(!Am(t,e)){if(rh(t))throw Error(Me(418));e=Nr(n.nextSibling);var i=jn;e&&Am(t,e)?kv(i,n):(t.flags=t.flags&-4097|2,bt=!1,jn=t)}}else{if(rh(t))throw Error(Me(418));t.flags=t.flags&-4097|2,bt=!1,jn=t}}}function bm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;jn=t}function nl(t){if(t!==jn)return!1;if(!bt)return bm(t),bt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!eh(t.type,t.memoizedProps)),e&&(e=Jn)){if(rh(t))throw Bv(),Error(Me(418));for(;e;)kv(t,e),e=Nr(e.nextSibling)}if(bm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Me(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Jn=Nr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Jn=null}}else Jn=jn?Nr(t.stateNode.nextSibling):null;return!0}function Bv(){for(var t=Jn;t;)t=Nr(t.nextSibling)}function ao(){Jn=jn=null,bt=!1}function Fd(t){Mi===null?Mi=[t]:Mi.push(t)}var LM=lr.ReactCurrentBatchConfig;function Io(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Me(309));var i=n.stateNode}if(!i)throw Error(Me(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(Me(284));if(!n._owner)throw Error(Me(290,t))}return t}function il(t,e){throw t=Object.prototype.toString.call(e),Error(Me(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Rm(t){var e=t._init;return e(t._payload)}function Gv(t){function e(h,p){if(t){var x=h.deletions;x===null?(h.deletions=[p],h.flags|=16):x.push(p)}}function n(h,p){if(!t)return null;for(;p!==null;)e(h,p),p=p.sibling;return null}function i(h,p){for(h=new Map;p!==null;)p.key!==null?h.set(p.key,p):h.set(p.index,p),p=p.sibling;return h}function r(h,p){return h=zr(h,p),h.index=0,h.sibling=null,h}function s(h,p,x){return h.index=x,t?(x=h.alternate,x!==null?(x=x.index,x<p?(h.flags|=2,p):x):(h.flags|=2,p)):(h.flags|=1048576,p)}function o(h){return t&&h.alternate===null&&(h.flags|=2),h}function a(h,p,x,M){return p===null||p.tag!==6?(p=Bu(x,h.mode,M),p.return=h,p):(p=r(p,x),p.return=h,p)}function l(h,p,x,M){var w=x.type;return w===Bs?f(h,p,x.props.children,M,x.key):p!==null&&(p.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===xr&&Rm(w)===p.type)?(M=r(p,x.props),M.ref=Io(h,p,x),M.return=h,M):(M=rc(x.type,x.key,x.props,null,h.mode,M),M.ref=Io(h,p,x),M.return=h,M)}function c(h,p,x,M){return p===null||p.tag!==4||p.stateNode.containerInfo!==x.containerInfo||p.stateNode.implementation!==x.implementation?(p=Gu(x,h.mode,M),p.return=h,p):(p=r(p,x.children||[]),p.return=h,p)}function f(h,p,x,M,w){return p===null||p.tag!==7?(p=hs(x,h.mode,M,w),p.return=h,p):(p=r(p,x),p.return=h,p)}function d(h,p,x){if(typeof p=="string"&&p!==""||typeof p=="number")return p=Bu(""+p,h.mode,x),p.return=h,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Ya:return x=rc(p.type,p.key,p.props,null,h.mode,x),x.ref=Io(h,null,p),x.return=h,x;case ks:return p=Gu(p,h.mode,x),p.return=h,p;case xr:var M=p._init;return d(h,M(p._payload),x)}if(Yo(p)||bo(p))return p=hs(p,h.mode,x,null),p.return=h,p;il(h,p)}return null}function u(h,p,x,M){var w=p!==null?p.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return w!==null?null:a(h,p,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ya:return x.key===w?l(h,p,x,M):null;case ks:return x.key===w?c(h,p,x,M):null;case xr:return w=x._init,u(h,p,w(x._payload),M)}if(Yo(x)||bo(x))return w!==null?null:f(h,p,x,M,null);il(h,x)}return null}function m(h,p,x,M,w){if(typeof M=="string"&&M!==""||typeof M=="number")return h=h.get(x)||null,a(p,h,""+M,w);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Ya:return h=h.get(M.key===null?x:M.key)||null,l(p,h,M,w);case ks:return h=h.get(M.key===null?x:M.key)||null,c(p,h,M,w);case xr:var E=M._init;return m(h,p,x,E(M._payload),w)}if(Yo(M)||bo(M))return h=h.get(x)||null,f(p,h,M,w,null);il(p,M)}return null}function v(h,p,x,M){for(var w=null,E=null,_=p,S=p=0,R=null;_!==null&&S<x.length;S++){_.index>S?(R=_,_=null):R=_.sibling;var b=u(h,_,x[S],M);if(b===null){_===null&&(_=R);break}t&&_&&b.alternate===null&&e(h,_),p=s(b,p,S),E===null?w=b:E.sibling=b,E=b,_=R}if(S===x.length)return n(h,_),bt&&ss(h,S),w;if(_===null){for(;S<x.length;S++)_=d(h,x[S],M),_!==null&&(p=s(_,p,S),E===null?w=_:E.sibling=_,E=_);return bt&&ss(h,S),w}for(_=i(h,_);S<x.length;S++)R=m(_,h,S,x[S],M),R!==null&&(t&&R.alternate!==null&&_.delete(R.key===null?S:R.key),p=s(R,p,S),E===null?w=R:E.sibling=R,E=R);return t&&_.forEach(function(P){return e(h,P)}),bt&&ss(h,S),w}function y(h,p,x,M){var w=bo(x);if(typeof w!="function")throw Error(Me(150));if(x=w.call(x),x==null)throw Error(Me(151));for(var E=w=null,_=p,S=p=0,R=null,b=x.next();_!==null&&!b.done;S++,b=x.next()){_.index>S?(R=_,_=null):R=_.sibling;var P=u(h,_,b.value,M);if(P===null){_===null&&(_=R);break}t&&_&&P.alternate===null&&e(h,_),p=s(P,p,S),E===null?w=P:E.sibling=P,E=P,_=R}if(b.done)return n(h,_),bt&&ss(h,S),w;if(_===null){for(;!b.done;S++,b=x.next())b=d(h,b.value,M),b!==null&&(p=s(b,p,S),E===null?w=b:E.sibling=b,E=b);return bt&&ss(h,S),w}for(_=i(h,_);!b.done;S++,b=x.next())b=m(_,h,S,b.value,M),b!==null&&(t&&b.alternate!==null&&_.delete(b.key===null?S:b.key),p=s(b,p,S),E===null?w=b:E.sibling=b,E=b);return t&&_.forEach(function(D){return e(h,D)}),bt&&ss(h,S),w}function g(h,p,x,M){if(typeof x=="object"&&x!==null&&x.type===Bs&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Ya:e:{for(var w=x.key,E=p;E!==null;){if(E.key===w){if(w=x.type,w===Bs){if(E.tag===7){n(h,E.sibling),p=r(E,x.props.children),p.return=h,h=p;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===xr&&Rm(w)===E.type){n(h,E.sibling),p=r(E,x.props),p.ref=Io(h,E,x),p.return=h,h=p;break e}n(h,E);break}else e(h,E);E=E.sibling}x.type===Bs?(p=hs(x.props.children,h.mode,M,x.key),p.return=h,h=p):(M=rc(x.type,x.key,x.props,null,h.mode,M),M.ref=Io(h,p,x),M.return=h,h=M)}return o(h);case ks:e:{for(E=x.key;p!==null;){if(p.key===E)if(p.tag===4&&p.stateNode.containerInfo===x.containerInfo&&p.stateNode.implementation===x.implementation){n(h,p.sibling),p=r(p,x.children||[]),p.return=h,h=p;break e}else{n(h,p);break}else e(h,p);p=p.sibling}p=Gu(x,h.mode,M),p.return=h,h=p}return o(h);case xr:return E=x._init,g(h,p,E(x._payload),M)}if(Yo(x))return v(h,p,x,M);if(bo(x))return y(h,p,x,M);il(h,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,p!==null&&p.tag===6?(n(h,p.sibling),p=r(p,x),p.return=h,h=p):(n(h,p),p=Bu(x,h.mode,M),p.return=h,h=p),o(h)):n(h,p)}return g}var lo=Gv(!0),Hv=Gv(!1),bc=Yr(null),Rc=null,$s=null,Od=null;function zd(){Od=$s=Rc=null}function kd(t){var e=bc.current;At(bc),t._currentValue=e}function oh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function no(t,e){Rc=t,Od=$s=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Bn=!0),t.firstContext=null)}function ui(t){var e=t._currentValue;if(Od!==t)if(t={context:t,memoizedValue:e,next:null},$s===null){if(Rc===null)throw Error(Me(308));$s=t,Rc.dependencies={lanes:0,firstContext:t}}else $s=$s.next=t;return e}var ls=null;function Bd(t){ls===null?ls=[t]:ls.push(t)}function Vv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Bd(e)):(n.next=r.next,r.next=n),e.interleaved=n,or(t,i)}function or(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var yr=!1;function Gd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Wv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function tr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Ur(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ct&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,or(t,n)}return r=i.interleaved,r===null?(e.next=e,Bd(i)):(e.next=r.next,r.next=e),i.interleaved=e,or(t,n)}function Jl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Ad(t,n)}}function Cm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Cc(t,e,n,i){var r=t.updateQueue;yr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var f=t.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=c:a.next=c,f.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;o=0,f=c=l=null,a=s;do{var u=a.lane,m=a.eventTime;if((i&u)===u){f!==null&&(f=f.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=t,y=a;switch(u=e,m=n,y.tag){case 1:if(v=y.payload,typeof v=="function"){d=v.call(m,d,u);break e}d=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,u=typeof v=="function"?v.call(m,d,u):v,u==null)break e;d=Ut({},d,u);break e;case 2:yr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,u=r.effects,u===null?r.effects=[a]:u.push(a))}else m={eventTime:m,lane:u,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(c=f=m,l=d):f=f.next=m,o|=u;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;u=a,a=u.next,u.next=null,r.lastBaseUpdate=u,r.shared.pending=null}}while(!0);if(f===null&&(l=d),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);vs|=o,t.lanes=o,t.memoizedState=d}}function Pm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Me(191,r));r.call(i)}}}var Ba={},Gi=Yr(Ba),Ma=Yr(Ba),Sa=Yr(Ba);function cs(t){if(t===Ba)throw Error(Me(174));return t}function Hd(t,e){switch(St(Sa,e),St(Ma,t),St(Gi,Ba),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Bf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Bf(e,t)}At(Gi),St(Gi,e)}function co(){At(Gi),At(Ma),At(Sa)}function Xv(t){cs(Sa.current);var e=cs(Gi.current),n=Bf(e,t.type);e!==n&&(St(Ma,t),St(Gi,n))}function Vd(t){Ma.current===t&&(At(Gi),At(Ma))}var Lt=Yr(0);function Pc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Nu=[];function Wd(){for(var t=0;t<Nu.length;t++)Nu[t]._workInProgressVersionPrimary=null;Nu.length=0}var jl=lr.ReactCurrentDispatcher,Uu=lr.ReactCurrentBatchConfig,gs=0,Nt=null,$t=null,en=null,Lc=!1,sa=!1,wa=0,IM=0;function gn(){throw Error(Me(321))}function Xd(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!bi(t[n],e[n]))return!1;return!0}function Yd(t,e,n,i,r,s){if(gs=s,Nt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,jl.current=t===null||t.memoizedState===null?FM:OM,t=n(i,r),sa){s=0;do{if(sa=!1,wa=0,25<=s)throw Error(Me(301));s+=1,en=$t=null,e.updateQueue=null,jl.current=zM,t=n(i,r)}while(sa)}if(jl.current=Ic,e=$t!==null&&$t.next!==null,gs=0,en=$t=Nt=null,Lc=!1,e)throw Error(Me(300));return t}function qd(){var t=wa!==0;return wa=0,t}function Ni(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?Nt.memoizedState=en=t:en=en.next=t,en}function fi(){if($t===null){var t=Nt.alternate;t=t!==null?t.memoizedState:null}else t=$t.next;var e=en===null?Nt.memoizedState:en.next;if(e!==null)en=e,$t=t;else{if(t===null)throw Error(Me(310));$t=t,t={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},en===null?Nt.memoizedState=en=t:en=en.next=t}return en}function Ea(t,e){return typeof e=="function"?e(t):e}function Fu(t){var e=fi(),n=e.queue;if(n===null)throw Error(Me(311));n.lastRenderedReducer=t;var i=$t,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var f=c.lane;if((gs&f)===f)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var d={lane:f,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=d,o=i):l=l.next=d,Nt.lanes|=f,vs|=f}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,bi(i,e.memoizedState)||(Bn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Nt.lanes|=s,vs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Ou(t){var e=fi(),n=e.queue;if(n===null)throw Error(Me(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);bi(s,e.memoizedState)||(Bn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Yv(){}function qv(t,e){var n=Nt,i=fi(),r=e(),s=!bi(i.memoizedState,r);if(s&&(i.memoizedState=r,Bn=!0),i=i.queue,$d(Zv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||en!==null&&en.memoizedState.tag&1){if(n.flags|=2048,Ta(9,Kv.bind(null,n,i,r,e),void 0,null),tn===null)throw Error(Me(349));gs&30||$v(n,e,r)}return r}function $v(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Nt.updateQueue,e===null?(e={lastEffect:null,stores:null},Nt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Kv(t,e,n,i){e.value=n,e.getSnapshot=i,Qv(e)&&Jv(t)}function Zv(t,e,n){return n(function(){Qv(e)&&Jv(t)})}function Qv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!bi(t,n)}catch{return!0}}function Jv(t){var e=or(t,1);e!==null&&Ai(e,t,1,-1)}function Lm(t){var e=Ni();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:t},e.queue=t,t=t.dispatch=UM.bind(null,Nt,t),[e.memoizedState,t]}function Ta(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Nt.updateQueue,e===null?(e={lastEffect:null,stores:null},Nt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function jv(){return fi().memoizedState}function ec(t,e,n,i){var r=Ni();Nt.flags|=t,r.memoizedState=Ta(1|e,n,void 0,i===void 0?null:i)}function iu(t,e,n,i){var r=fi();i=i===void 0?null:i;var s=void 0;if($t!==null){var o=$t.memoizedState;if(s=o.destroy,i!==null&&Xd(i,o.deps)){r.memoizedState=Ta(e,n,s,i);return}}Nt.flags|=t,r.memoizedState=Ta(1|e,n,s,i)}function Im(t,e){return ec(8390656,8,t,e)}function $d(t,e){return iu(2048,8,t,e)}function e_(t,e){return iu(4,2,t,e)}function t_(t,e){return iu(4,4,t,e)}function n_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function i_(t,e,n){return n=n!=null?n.concat([t]):null,iu(4,4,n_.bind(null,e,t),n)}function Kd(){}function r_(t,e){var n=fi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Xd(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function s_(t,e){var n=fi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Xd(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function o_(t,e,n){return gs&21?(bi(n,e)||(n=fv(),Nt.lanes|=n,vs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Bn=!0),t.memoizedState=n)}function DM(t,e){var n=vt;vt=n!==0&&4>n?n:4,t(!0);var i=Uu.transition;Uu.transition={};try{t(!1),e()}finally{vt=n,Uu.transition=i}}function a_(){return fi().memoizedState}function NM(t,e,n){var i=Or(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},l_(t))c_(e,n);else if(n=Vv(t,e,n,i),n!==null){var r=In();Ai(n,t,i,r),u_(n,e,i)}}function UM(t,e,n){var i=Or(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(l_(t))c_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,bi(a,o)){var l=e.interleaved;l===null?(r.next=r,Bd(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Vv(t,e,r,i),n!==null&&(r=In(),Ai(n,t,i,r),u_(n,e,i))}}function l_(t){var e=t.alternate;return t===Nt||e!==null&&e===Nt}function c_(t,e){sa=Lc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function u_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Ad(t,n)}}var Ic={readContext:ui,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useInsertionEffect:gn,useLayoutEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useMutableSource:gn,useSyncExternalStore:gn,useId:gn,unstable_isNewReconciler:!1},FM={readContext:ui,useCallback:function(t,e){return Ni().memoizedState=[t,e===void 0?null:e],t},useContext:ui,useEffect:Im,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,ec(4194308,4,n_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return ec(4194308,4,t,e)},useInsertionEffect:function(t,e){return ec(4,2,t,e)},useMemo:function(t,e){var n=Ni();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Ni();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=NM.bind(null,Nt,t),[i.memoizedState,t]},useRef:function(t){var e=Ni();return t={current:t},e.memoizedState=t},useState:Lm,useDebugValue:Kd,useDeferredValue:function(t){return Ni().memoizedState=t},useTransition:function(){var t=Lm(!1),e=t[0];return t=DM.bind(null,t[1]),Ni().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Nt,r=Ni();if(bt){if(n===void 0)throw Error(Me(407));n=n()}else{if(n=e(),tn===null)throw Error(Me(349));gs&30||$v(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Im(Zv.bind(null,i,s,t),[t]),i.flags|=2048,Ta(9,Kv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Ni(),e=tn.identifierPrefix;if(bt){var n=ji,i=Ji;n=(i&~(1<<32-Ti(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=wa++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=IM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},OM={readContext:ui,useCallback:r_,useContext:ui,useEffect:$d,useImperativeHandle:i_,useInsertionEffect:e_,useLayoutEffect:t_,useMemo:s_,useReducer:Fu,useRef:jv,useState:function(){return Fu(Ea)},useDebugValue:Kd,useDeferredValue:function(t){var e=fi();return o_(e,$t.memoizedState,t)},useTransition:function(){var t=Fu(Ea)[0],e=fi().memoizedState;return[t,e]},useMutableSource:Yv,useSyncExternalStore:qv,useId:a_,unstable_isNewReconciler:!1},zM={readContext:ui,useCallback:r_,useContext:ui,useEffect:$d,useImperativeHandle:i_,useInsertionEffect:e_,useLayoutEffect:t_,useMemo:s_,useReducer:Ou,useRef:jv,useState:function(){return Ou(Ea)},useDebugValue:Kd,useDeferredValue:function(t){var e=fi();return $t===null?e.memoizedState=t:o_(e,$t.memoizedState,t)},useTransition:function(){var t=Ou(Ea)[0],e=fi().memoizedState;return[t,e]},useMutableSource:Yv,useSyncExternalStore:qv,useId:a_,unstable_isNewReconciler:!1};function xi(t,e){if(t&&t.defaultProps){e=Ut({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function ah(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ut({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var ru={isMounted:function(t){return(t=t._reactInternals)?Ss(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=In(),r=Or(t),s=tr(i,r);s.payload=e,n!=null&&(s.callback=n),e=Ur(t,s,r),e!==null&&(Ai(e,t,r,i),Jl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=In(),r=Or(t),s=tr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Ur(t,s,r),e!==null&&(Ai(e,t,r,i),Jl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=In(),i=Or(t),r=tr(n,i);r.tag=2,e!=null&&(r.callback=e),e=Ur(t,r,i),e!==null&&(Ai(e,t,i,n),Jl(e,t,i))}};function Dm(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!va(n,i)||!va(r,s):!0}function f_(t,e,n){var i=!1,r=Hr,s=e.contextType;return typeof s=="object"&&s!==null?s=ui(s):(r=Wn(e)?ps:Tn.current,i=e.contextTypes,s=(i=i!=null)?oo(t,r):Hr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=ru,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Nm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&ru.enqueueReplaceState(e,e.state,null)}function lh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Gd(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ui(s):(s=Wn(e)?ps:Tn.current,r.context=oo(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(ah(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&ru.enqueueReplaceState(r,r.state,null),Cc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function uo(t,e){try{var n="",i=e;do n+=hy(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function zu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function ch(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var kM=typeof WeakMap=="function"?WeakMap:Map;function h_(t,e,n){n=tr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Nc||(Nc=!0,xh=i),ch(t,e)},n}function d_(t,e,n){n=tr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){ch(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){ch(t,e),typeof i!="function"&&(Fr===null?Fr=new Set([this]):Fr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Um(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new kM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=jM.bind(null,t,e,n),e.then(t,t))}function Fm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Om(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=tr(-1,1),e.tag=2,Ur(n,e,1))),n.lanes|=1),t)}var BM=lr.ReactCurrentOwner,Bn=!1;function Cn(t,e,n,i){e.child=t===null?Hv(e,null,n,i):lo(e,t.child,n,i)}function zm(t,e,n,i,r){n=n.render;var s=e.ref;return no(e,r),i=Yd(t,e,n,i,s,r),n=qd(),t!==null&&!Bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ar(t,e,r)):(bt&&n&&Nd(e),e.flags|=1,Cn(t,e,i,r),e.child)}function km(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!ip(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,p_(t,e,s,i,r)):(t=rc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:va,n(o,i)&&t.ref===e.ref)return ar(t,e,r)}return e.flags|=1,t=zr(s,i),t.ref=e.ref,t.return=e,e.child=t}function p_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(va(s,i)&&t.ref===e.ref)if(Bn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Bn=!0);else return e.lanes=t.lanes,ar(t,e,r)}return uh(t,e,n,i,r)}function m_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},St(Zs,Kn),Kn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,St(Zs,Kn),Kn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,St(Zs,Kn),Kn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,St(Zs,Kn),Kn|=i;return Cn(t,e,r,n),e.child}function g_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function uh(t,e,n,i,r){var s=Wn(n)?ps:Tn.current;return s=oo(e,s),no(e,r),n=Yd(t,e,n,i,s,r),i=qd(),t!==null&&!Bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ar(t,e,r)):(bt&&i&&Nd(e),e.flags|=1,Cn(t,e,n,r),e.child)}function Bm(t,e,n,i,r){if(Wn(n)){var s=!0;Ec(e)}else s=!1;if(no(e,r),e.stateNode===null)tc(t,e),f_(e,n,i),lh(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=ui(c):(c=Wn(n)?ps:Tn.current,c=oo(e,c));var f=n.getDerivedStateFromProps,d=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&Nm(e,o,i,c),yr=!1;var u=e.memoizedState;o.state=u,Cc(e,i,o,r),l=e.memoizedState,a!==i||u!==l||Vn.current||yr?(typeof f=="function"&&(ah(e,n,f,i),l=e.memoizedState),(a=yr||Dm(e,n,a,i,u,l,c))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Wv(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:xi(e.type,a),o.props=c,d=e.pendingProps,u=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=ui(l):(l=Wn(n)?ps:Tn.current,l=oo(e,l));var m=n.getDerivedStateFromProps;(f=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||u!==l)&&Nm(e,o,i,l),yr=!1,u=e.memoizedState,o.state=u,Cc(e,i,o,r);var v=e.memoizedState;a!==d||u!==v||Vn.current||yr?(typeof m=="function"&&(ah(e,n,m,i),v=e.memoizedState),(c=yr||Dm(e,n,c,i,u,v,l)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return fh(t,e,n,i,s,r)}function fh(t,e,n,i,r,s){g_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Tm(e,n,!1),ar(t,e,s);i=e.stateNode,BM.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=lo(e,t.child,null,s),e.child=lo(e,null,a,s)):Cn(t,e,a,s),e.memoizedState=i.state,r&&Tm(e,n,!0),e.child}function v_(t){var e=t.stateNode;e.pendingContext?Em(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Em(t,e.context,!1),Hd(t,e.containerInfo)}function Gm(t,e,n,i,r){return ao(),Fd(r),e.flags|=256,Cn(t,e,n,i),e.child}var hh={dehydrated:null,treeContext:null,retryLane:0};function dh(t){return{baseLanes:t,cachePool:null,transitions:null}}function __(t,e,n){var i=e.pendingProps,r=Lt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),St(Lt,r&1),t===null)return sh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=au(o,i,0,null),t=hs(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=dh(n),e.memoizedState=hh,t):Zd(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return GM(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=zr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=zr(a,s):(s=hs(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?dh(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=hh,i}return s=t.child,t=s.sibling,i=zr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Zd(t,e){return e=au({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function rl(t,e,n,i){return i!==null&&Fd(i),lo(e,t.child,null,n),t=Zd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function GM(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=zu(Error(Me(422))),rl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=au({mode:"visible",children:i.children},r,0,null),s=hs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&lo(e,t.child,null,o),e.child.memoizedState=dh(o),e.memoizedState=hh,s);if(!(e.mode&1))return rl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Me(419)),i=zu(s,i,void 0),rl(t,e,o,i)}if(a=(o&t.childLanes)!==0,Bn||a){if(i=tn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,or(t,r),Ai(i,t,r,-1))}return np(),i=zu(Error(Me(421))),rl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=e1.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Jn=Nr(r.nextSibling),jn=e,bt=!0,Mi=null,t!==null&&(si[oi++]=Ji,si[oi++]=ji,si[oi++]=ms,Ji=t.id,ji=t.overflow,ms=e),e=Zd(e,i.children),e.flags|=4096,e)}function Hm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),oh(t.return,e,n)}function ku(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function x_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Cn(t,e,i.children,n),i=Lt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Hm(t,n,e);else if(t.tag===19)Hm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(St(Lt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Pc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),ku(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Pc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}ku(e,!0,n,null,s);break;case"together":ku(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function tc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function ar(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),vs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Me(153));if(e.child!==null){for(t=e.child,n=zr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=zr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function HM(t,e,n){switch(e.tag){case 3:v_(e),ao();break;case 5:Xv(e);break;case 1:Wn(e.type)&&Ec(e);break;case 4:Hd(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;St(bc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(St(Lt,Lt.current&1),e.flags|=128,null):n&e.child.childLanes?__(t,e,n):(St(Lt,Lt.current&1),t=ar(t,e,n),t!==null?t.sibling:null);St(Lt,Lt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return x_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),St(Lt,Lt.current),i)break;return null;case 22:case 23:return e.lanes=0,m_(t,e,n)}return ar(t,e,n)}var y_,ph,M_,S_;y_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};ph=function(){};M_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,cs(Gi.current);var s=null;switch(n){case"input":r=Ff(t,r),i=Ff(t,i),s=[];break;case"select":r=Ut({},r,{value:void 0}),i=Ut({},i,{value:void 0}),s=[];break;case"textarea":r=kf(t,r),i=kf(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Sc)}Gf(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(ua.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(ua.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Et("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};S_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Do(t,e){if(!bt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function vn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function VM(t,e,n){var i=e.pendingProps;switch(Ud(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vn(e),null;case 1:return Wn(e.type)&&wc(),vn(e),null;case 3:return i=e.stateNode,co(),At(Vn),At(Tn),Wd(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(nl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Mi!==null&&(Sh(Mi),Mi=null))),ph(t,e),vn(e),null;case 5:Vd(e);var r=cs(Sa.current);if(n=e.type,t!==null&&e.stateNode!=null)M_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Me(166));return vn(e),null}if(t=cs(Gi.current),nl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Oi]=e,i[ya]=s,t=(e.mode&1)!==0,n){case"dialog":Et("cancel",i),Et("close",i);break;case"iframe":case"object":case"embed":Et("load",i);break;case"video":case"audio":for(r=0;r<$o.length;r++)Et($o[r],i);break;case"source":Et("error",i);break;case"img":case"image":case"link":Et("error",i),Et("load",i);break;case"details":Et("toggle",i);break;case"input":Qp(i,s),Et("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Et("invalid",i);break;case"textarea":jp(i,s),Et("invalid",i)}Gf(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&tl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&tl(i.textContent,a,t),r=["children",""+a]):ua.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Et("scroll",i)}switch(n){case"input":qa(i),Jp(i,s,!0);break;case"textarea":qa(i),em(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Sc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Zg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Oi]=e,t[ya]=i,y_(t,e,!1,!1),e.stateNode=t;e:{switch(o=Hf(n,i),n){case"dialog":Et("cancel",t),Et("close",t),r=i;break;case"iframe":case"object":case"embed":Et("load",t),r=i;break;case"video":case"audio":for(r=0;r<$o.length;r++)Et($o[r],t);r=i;break;case"source":Et("error",t),r=i;break;case"img":case"image":case"link":Et("error",t),Et("load",t),r=i;break;case"details":Et("toggle",t),r=i;break;case"input":Qp(t,i),r=Ff(t,i),Et("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Ut({},i,{value:void 0}),Et("invalid",t);break;case"textarea":jp(t,i),r=kf(t,i),Et("invalid",t);break;default:r=i}Gf(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?jg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Qg(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&fa(t,l):typeof l=="number"&&fa(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ua.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Et("scroll",t):l!=null&&yd(t,s,l,o))}switch(n){case"input":qa(t),Jp(t,i,!1);break;case"textarea":qa(t),em(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Gr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Js(t,!!i.multiple,s,!1):i.defaultValue!=null&&Js(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Sc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return vn(e),null;case 6:if(t&&e.stateNode!=null)S_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Me(166));if(n=cs(Sa.current),cs(Gi.current),nl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Oi]=e,(s=i.nodeValue!==n)&&(t=jn,t!==null))switch(t.tag){case 3:tl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&tl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Oi]=e,e.stateNode=i}return vn(e),null;case 13:if(At(Lt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(bt&&Jn!==null&&e.mode&1&&!(e.flags&128))Bv(),ao(),e.flags|=98560,s=!1;else if(s=nl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Me(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Me(317));s[Oi]=e}else ao(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;vn(e),s=!1}else Mi!==null&&(Sh(Mi),Mi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Lt.current&1?Kt===0&&(Kt=3):np())),e.updateQueue!==null&&(e.flags|=4),vn(e),null);case 4:return co(),ph(t,e),t===null&&_a(e.stateNode.containerInfo),vn(e),null;case 10:return kd(e.type._context),vn(e),null;case 17:return Wn(e.type)&&wc(),vn(e),null;case 19:if(At(Lt),s=e.memoizedState,s===null)return vn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Do(s,!1);else{if(Kt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Pc(t),o!==null){for(e.flags|=128,Do(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return St(Lt,Lt.current&1|2),e.child}t=t.sibling}s.tail!==null&&kt()>fo&&(e.flags|=128,i=!0,Do(s,!1),e.lanes=4194304)}else{if(!i)if(t=Pc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Do(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!bt)return vn(e),null}else 2*kt()-s.renderingStartTime>fo&&n!==1073741824&&(e.flags|=128,i=!0,Do(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=kt(),e.sibling=null,n=Lt.current,St(Lt,i?n&1|2:n&1),e):(vn(e),null);case 22:case 23:return tp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Kn&1073741824&&(vn(e),e.subtreeFlags&6&&(e.flags|=8192)):vn(e),null;case 24:return null;case 25:return null}throw Error(Me(156,e.tag))}function WM(t,e){switch(Ud(e),e.tag){case 1:return Wn(e.type)&&wc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return co(),At(Vn),At(Tn),Wd(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Vd(e),null;case 13:if(At(Lt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Me(340));ao()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return At(Lt),null;case 4:return co(),null;case 10:return kd(e.type._context),null;case 22:case 23:return tp(),null;case 24:return null;default:return null}}var sl=!1,Mn=!1,XM=typeof WeakSet=="function"?WeakSet:Set,Ne=null;function Ks(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Ft(t,e,i)}else n.current=null}function mh(t,e,n){try{n()}catch(i){Ft(t,e,i)}}var Vm=!1;function YM(t,e){if(Jf=xc,t=bv(),Dd(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,f=0,d=t,u=null;t:for(;;){for(var m;d!==n||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(l=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(m=d.firstChild)!==null;)u=d,d=m;for(;;){if(d===t)break t;if(u===n&&++c===r&&(a=o),u===s&&++f===i&&(l=o),(m=d.nextSibling)!==null)break;d=u,u=d.parentNode}d=m}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(jf={focusedElem:t,selectionRange:n},xc=!1,Ne=e;Ne!==null;)if(e=Ne,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ne=t;else for(;Ne!==null;){e=Ne;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var y=v.memoizedProps,g=v.memoizedState,h=e.stateNode,p=h.getSnapshotBeforeUpdate(e.elementType===e.type?y:xi(e.type,y),g);h.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Me(163))}}catch(M){Ft(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Ne=t;break}Ne=e.return}return v=Vm,Vm=!1,v}function oa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&mh(e,n,s)}r=r.next}while(r!==i)}}function su(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function gh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function w_(t){var e=t.alternate;e!==null&&(t.alternate=null,w_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Oi],delete e[ya],delete e[nh],delete e[RM],delete e[CM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function E_(t){return t.tag===5||t.tag===3||t.tag===4}function Wm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||E_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Sc));else if(i!==4&&(t=t.child,t!==null))for(vh(t,e,n),t=t.sibling;t!==null;)vh(t,e,n),t=t.sibling}function _h(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(_h(t,e,n),t=t.sibling;t!==null;)_h(t,e,n),t=t.sibling}var sn=null,yi=!1;function fr(t,e,n){for(n=n.child;n!==null;)T_(t,e,n),n=n.sibling}function T_(t,e,n){if(Bi&&typeof Bi.onCommitFiberUnmount=="function")try{Bi.onCommitFiberUnmount(Qc,n)}catch{}switch(n.tag){case 5:Mn||Ks(n,e);case 6:var i=sn,r=yi;sn=null,fr(t,e,n),sn=i,yi=r,sn!==null&&(yi?(t=sn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):sn.removeChild(n.stateNode));break;case 18:sn!==null&&(yi?(t=sn,n=n.stateNode,t.nodeType===8?Iu(t.parentNode,n):t.nodeType===1&&Iu(t,n),ma(t)):Iu(sn,n.stateNode));break;case 4:i=sn,r=yi,sn=n.stateNode.containerInfo,yi=!0,fr(t,e,n),sn=i,yi=r;break;case 0:case 11:case 14:case 15:if(!Mn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&mh(n,e,o),r=r.next}while(r!==i)}fr(t,e,n);break;case 1:if(!Mn&&(Ks(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Ft(n,e,a)}fr(t,e,n);break;case 21:fr(t,e,n);break;case 22:n.mode&1?(Mn=(i=Mn)||n.memoizedState!==null,fr(t,e,n),Mn=i):fr(t,e,n);break;default:fr(t,e,n)}}function Xm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new XM),e.forEach(function(i){var r=t1.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function mi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:sn=a.stateNode,yi=!1;break e;case 3:sn=a.stateNode.containerInfo,yi=!0;break e;case 4:sn=a.stateNode.containerInfo,yi=!0;break e}a=a.return}if(sn===null)throw Error(Me(160));T_(s,o,r),sn=null,yi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Ft(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)A_(e,t),e=e.sibling}function A_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(mi(e,t),Pi(t),i&4){try{oa(3,t,t.return),su(3,t)}catch(y){Ft(t,t.return,y)}try{oa(5,t,t.return)}catch(y){Ft(t,t.return,y)}}break;case 1:mi(e,t),Pi(t),i&512&&n!==null&&Ks(n,n.return);break;case 5:if(mi(e,t),Pi(t),i&512&&n!==null&&Ks(n,n.return),t.flags&32){var r=t.stateNode;try{fa(r,"")}catch(y){Ft(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&$g(r,s),Hf(a,o);var c=Hf(a,s);for(o=0;o<l.length;o+=2){var f=l[o],d=l[o+1];f==="style"?jg(r,d):f==="dangerouslySetInnerHTML"?Qg(r,d):f==="children"?fa(r,d):yd(r,f,d,c)}switch(a){case"input":Of(r,s);break;case"textarea":Kg(r,s);break;case"select":var u=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?Js(r,!!s.multiple,m,!1):u!==!!s.multiple&&(s.defaultValue!=null?Js(r,!!s.multiple,s.defaultValue,!0):Js(r,!!s.multiple,s.multiple?[]:"",!1))}r[ya]=s}catch(y){Ft(t,t.return,y)}}break;case 6:if(mi(e,t),Pi(t),i&4){if(t.stateNode===null)throw Error(Me(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){Ft(t,t.return,y)}}break;case 3:if(mi(e,t),Pi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ma(e.containerInfo)}catch(y){Ft(t,t.return,y)}break;case 4:mi(e,t),Pi(t);break;case 13:mi(e,t),Pi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(jd=kt())),i&4&&Xm(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(Mn=(c=Mn)||f,mi(e,t),Mn=c):mi(e,t),Pi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!f&&t.mode&1)for(Ne=t,f=t.child;f!==null;){for(d=Ne=f;Ne!==null;){switch(u=Ne,m=u.child,u.tag){case 0:case 11:case 14:case 15:oa(4,u,u.return);break;case 1:Ks(u,u.return);var v=u.stateNode;if(typeof v.componentWillUnmount=="function"){i=u,n=u.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(y){Ft(i,n,y)}}break;case 5:Ks(u,u.return);break;case 22:if(u.memoizedState!==null){qm(d);continue}}m!==null?(m.return=u,Ne=m):qm(d)}f=f.sibling}e:for(f=null,d=t;;){if(d.tag===5){if(f===null){f=d;try{r=d.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Jg("display",o))}catch(y){Ft(t,t.return,y)}}}else if(d.tag===6){if(f===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(y){Ft(t,t.return,y)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===t)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;f===d&&(f=null),d=d.return}f===d&&(f=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:mi(e,t),Pi(t),i&4&&Xm(t);break;case 21:break;default:mi(e,t),Pi(t)}}function Pi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(E_(n)){var i=n;break e}n=n.return}throw Error(Me(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(fa(r,""),i.flags&=-33);var s=Wm(t);_h(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Wm(t);vh(t,a,o);break;default:throw Error(Me(161))}}catch(l){Ft(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function qM(t,e,n){Ne=t,b_(t)}function b_(t,e,n){for(var i=(t.mode&1)!==0;Ne!==null;){var r=Ne,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||sl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Mn;a=sl;var c=Mn;if(sl=o,(Mn=l)&&!c)for(Ne=r;Ne!==null;)o=Ne,l=o.child,o.tag===22&&o.memoizedState!==null?$m(r):l!==null?(l.return=o,Ne=l):$m(r);for(;s!==null;)Ne=s,b_(s),s=s.sibling;Ne=r,sl=a,Mn=c}Ym(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ne=s):Ym(t)}}function Ym(t){for(;Ne!==null;){var e=Ne;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Mn||su(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Mn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:xi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Pm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Pm(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var f=c.memoizedState;if(f!==null){var d=f.dehydrated;d!==null&&ma(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Me(163))}Mn||e.flags&512&&gh(e)}catch(u){Ft(e,e.return,u)}}if(e===t){Ne=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ne=n;break}Ne=e.return}}function qm(t){for(;Ne!==null;){var e=Ne;if(e===t){Ne=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ne=n;break}Ne=e.return}}function $m(t){for(;Ne!==null;){var e=Ne;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{su(4,e)}catch(l){Ft(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ft(e,r,l)}}var s=e.return;try{gh(e)}catch(l){Ft(e,s,l)}break;case 5:var o=e.return;try{gh(e)}catch(l){Ft(e,o,l)}}}catch(l){Ft(e,e.return,l)}if(e===t){Ne=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ne=a;break}Ne=e.return}}var $M=Math.ceil,Dc=lr.ReactCurrentDispatcher,Qd=lr.ReactCurrentOwner,ci=lr.ReactCurrentBatchConfig,ct=0,tn=null,Xt=null,un=0,Kn=0,Zs=Yr(0),Kt=0,Aa=null,vs=0,ou=0,Jd=0,aa=null,zn=null,jd=0,fo=1/0,Zi=null,Nc=!1,xh=null,Fr=null,ol=!1,br=null,Uc=0,la=0,yh=null,nc=-1,ic=0;function In(){return ct&6?kt():nc!==-1?nc:nc=kt()}function Or(t){return t.mode&1?ct&2&&un!==0?un&-un:LM.transition!==null?(ic===0&&(ic=fv()),ic):(t=vt,t!==0||(t=window.event,t=t===void 0?16:_v(t.type)),t):1}function Ai(t,e,n,i){if(50<la)throw la=0,yh=null,Error(Me(185));Oa(t,n,i),(!(ct&2)||t!==tn)&&(t===tn&&(!(ct&2)&&(ou|=n),Kt===4&&wr(t,un)),Xn(t,i),n===1&&ct===0&&!(e.mode&1)&&(fo=kt()+500,nu&&qr()))}function Xn(t,e){var n=t.callbackNode;Ly(t,e);var i=_c(t,t===tn?un:0);if(i===0)n!==null&&im(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&im(n),e===1)t.tag===0?PM(Km.bind(null,t)):Ov(Km.bind(null,t)),AM(function(){!(ct&6)&&qr()}),n=null;else{switch(hv(i)){case 1:n=Td;break;case 4:n=cv;break;case 16:n=vc;break;case 536870912:n=uv;break;default:n=vc}n=U_(n,R_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function R_(t,e){if(nc=-1,ic=0,ct&6)throw Error(Me(327));var n=t.callbackNode;if(io()&&t.callbackNode!==n)return null;var i=_c(t,t===tn?un:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Fc(t,i);else{e=i;var r=ct;ct|=2;var s=P_();(tn!==t||un!==e)&&(Zi=null,fo=kt()+500,fs(t,e));do try{QM();break}catch(a){C_(t,a)}while(!0);zd(),Dc.current=s,ct=r,Xt!==null?e=0:(tn=null,un=0,e=Kt)}if(e!==0){if(e===2&&(r=qf(t),r!==0&&(i=r,e=Mh(t,r))),e===1)throw n=Aa,fs(t,0),wr(t,i),Xn(t,kt()),n;if(e===6)wr(t,i);else{if(r=t.current.alternate,!(i&30)&&!KM(r)&&(e=Fc(t,i),e===2&&(s=qf(t),s!==0&&(i=s,e=Mh(t,s))),e===1))throw n=Aa,fs(t,0),wr(t,i),Xn(t,kt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Me(345));case 2:os(t,zn,Zi);break;case 3:if(wr(t,i),(i&130023424)===i&&(e=jd+500-kt(),10<e)){if(_c(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){In(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=th(os.bind(null,t,zn,Zi),e);break}os(t,zn,Zi);break;case 4:if(wr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Ti(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=kt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*$M(i/1960))-i,10<i){t.timeoutHandle=th(os.bind(null,t,zn,Zi),i);break}os(t,zn,Zi);break;case 5:os(t,zn,Zi);break;default:throw Error(Me(329))}}}return Xn(t,kt()),t.callbackNode===n?R_.bind(null,t):null}function Mh(t,e){var n=aa;return t.current.memoizedState.isDehydrated&&(fs(t,e).flags|=256),t=Fc(t,e),t!==2&&(e=zn,zn=n,e!==null&&Sh(e)),t}function Sh(t){zn===null?zn=t:zn.push.apply(zn,t)}function KM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!bi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function wr(t,e){for(e&=~Jd,e&=~ou,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ti(e),i=1<<n;t[n]=-1,e&=~i}}function Km(t){if(ct&6)throw Error(Me(327));io();var e=_c(t,0);if(!(e&1))return Xn(t,kt()),null;var n=Fc(t,e);if(t.tag!==0&&n===2){var i=qf(t);i!==0&&(e=i,n=Mh(t,i))}if(n===1)throw n=Aa,fs(t,0),wr(t,e),Xn(t,kt()),n;if(n===6)throw Error(Me(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,os(t,zn,Zi),Xn(t,kt()),null}function ep(t,e){var n=ct;ct|=1;try{return t(e)}finally{ct=n,ct===0&&(fo=kt()+500,nu&&qr())}}function _s(t){br!==null&&br.tag===0&&!(ct&6)&&io();var e=ct;ct|=1;var n=ci.transition,i=vt;try{if(ci.transition=null,vt=1,t)return t()}finally{vt=i,ci.transition=n,ct=e,!(ct&6)&&qr()}}function tp(){Kn=Zs.current,At(Zs)}function fs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,TM(n)),Xt!==null)for(n=Xt.return;n!==null;){var i=n;switch(Ud(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&wc();break;case 3:co(),At(Vn),At(Tn),Wd();break;case 5:Vd(i);break;case 4:co();break;case 13:At(Lt);break;case 19:At(Lt);break;case 10:kd(i.type._context);break;case 22:case 23:tp()}n=n.return}if(tn=t,Xt=t=zr(t.current,null),un=Kn=e,Kt=0,Aa=null,Jd=ou=vs=0,zn=aa=null,ls!==null){for(e=0;e<ls.length;e++)if(n=ls[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}ls=null}return t}function C_(t,e){do{var n=Xt;try{if(zd(),jl.current=Ic,Lc){for(var i=Nt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Lc=!1}if(gs=0,en=$t=Nt=null,sa=!1,wa=0,Qd.current=null,n===null||n.return===null){Kt=1,Aa=e,Xt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=un,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,f=a,d=f.tag;if(!(f.mode&1)&&(d===0||d===11||d===15)){var u=f.alternate;u?(f.updateQueue=u.updateQueue,f.memoizedState=u.memoizedState,f.lanes=u.lanes):(f.updateQueue=null,f.memoizedState=null)}var m=Fm(o);if(m!==null){m.flags&=-257,Om(m,o,a,s,e),m.mode&1&&Um(s,c,e),e=m,l=c;var v=e.updateQueue;if(v===null){var y=new Set;y.add(l),e.updateQueue=y}else v.add(l);break e}else{if(!(e&1)){Um(s,c,e),np();break e}l=Error(Me(426))}}else if(bt&&a.mode&1){var g=Fm(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),Om(g,o,a,s,e),Fd(uo(l,a));break e}}s=l=uo(l,a),Kt!==4&&(Kt=2),aa===null?aa=[s]:aa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=h_(s,l,e);Cm(s,h);break e;case 1:a=l;var p=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof p.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Fr===null||!Fr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=d_(s,a,e);Cm(s,M);break e}}s=s.return}while(s!==null)}I_(n)}catch(w){e=w,Xt===n&&n!==null&&(Xt=n=n.return);continue}break}while(!0)}function P_(){var t=Dc.current;return Dc.current=Ic,t===null?Ic:t}function np(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),tn===null||!(vs&268435455)&&!(ou&268435455)||wr(tn,un)}function Fc(t,e){var n=ct;ct|=2;var i=P_();(tn!==t||un!==e)&&(Zi=null,fs(t,e));do try{ZM();break}catch(r){C_(t,r)}while(!0);if(zd(),ct=n,Dc.current=i,Xt!==null)throw Error(Me(261));return tn=null,un=0,Kt}function ZM(){for(;Xt!==null;)L_(Xt)}function QM(){for(;Xt!==null&&!Sy();)L_(Xt)}function L_(t){var e=N_(t.alternate,t,Kn);t.memoizedProps=t.pendingProps,e===null?I_(t):Xt=e,Qd.current=null}function I_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=WM(n,e),n!==null){n.flags&=32767,Xt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Kt=6,Xt=null;return}}else if(n=VM(n,e,Kn),n!==null){Xt=n;return}if(e=e.sibling,e!==null){Xt=e;return}Xt=e=t}while(e!==null);Kt===0&&(Kt=5)}function os(t,e,n){var i=vt,r=ci.transition;try{ci.transition=null,vt=1,JM(t,e,n,i)}finally{ci.transition=r,vt=i}return null}function JM(t,e,n,i){do io();while(br!==null);if(ct&6)throw Error(Me(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Me(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(Iy(t,s),t===tn&&(Xt=tn=null,un=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ol||(ol=!0,U_(vc,function(){return io(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=ci.transition,ci.transition=null;var o=vt;vt=1;var a=ct;ct|=4,Qd.current=null,YM(t,n),A_(n,t),_M(jf),xc=!!Jf,jf=Jf=null,t.current=n,qM(n),wy(),ct=a,vt=o,ci.transition=s}else t.current=n;if(ol&&(ol=!1,br=t,Uc=r),s=t.pendingLanes,s===0&&(Fr=null),Ay(n.stateNode),Xn(t,kt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Nc)throw Nc=!1,t=xh,xh=null,t;return Uc&1&&t.tag!==0&&io(),s=t.pendingLanes,s&1?t===yh?la++:(la=0,yh=t):la=0,qr(),null}function io(){if(br!==null){var t=hv(Uc),e=ci.transition,n=vt;try{if(ci.transition=null,vt=16>t?16:t,br===null)var i=!1;else{if(t=br,br=null,Uc=0,ct&6)throw Error(Me(331));var r=ct;for(ct|=4,Ne=t.current;Ne!==null;){var s=Ne,o=s.child;if(Ne.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Ne=c;Ne!==null;){var f=Ne;switch(f.tag){case 0:case 11:case 15:oa(8,f,s)}var d=f.child;if(d!==null)d.return=f,Ne=d;else for(;Ne!==null;){f=Ne;var u=f.sibling,m=f.return;if(w_(f),f===c){Ne=null;break}if(u!==null){u.return=m,Ne=u;break}Ne=m}}}var v=s.alternate;if(v!==null){var y=v.child;if(y!==null){v.child=null;do{var g=y.sibling;y.sibling=null,y=g}while(y!==null)}}Ne=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ne=o;else e:for(;Ne!==null;){if(s=Ne,s.flags&2048)switch(s.tag){case 0:case 11:case 15:oa(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,Ne=h;break e}Ne=s.return}}var p=t.current;for(Ne=p;Ne!==null;){o=Ne;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,Ne=x;else e:for(o=p;Ne!==null;){if(a=Ne,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:su(9,a)}}catch(w){Ft(a,a.return,w)}if(a===o){Ne=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Ne=M;break e}Ne=a.return}}if(ct=r,qr(),Bi&&typeof Bi.onPostCommitFiberRoot=="function")try{Bi.onPostCommitFiberRoot(Qc,t)}catch{}i=!0}return i}finally{vt=n,ci.transition=e}}return!1}function Zm(t,e,n){e=uo(n,e),e=h_(t,e,1),t=Ur(t,e,1),e=In(),t!==null&&(Oa(t,1,e),Xn(t,e))}function Ft(t,e,n){if(t.tag===3)Zm(t,t,n);else for(;e!==null;){if(e.tag===3){Zm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Fr===null||!Fr.has(i))){t=uo(n,t),t=d_(e,t,1),e=Ur(e,t,1),t=In(),e!==null&&(Oa(e,1,t),Xn(e,t));break}}e=e.return}}function jM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=In(),t.pingedLanes|=t.suspendedLanes&n,tn===t&&(un&n)===n&&(Kt===4||Kt===3&&(un&130023424)===un&&500>kt()-jd?fs(t,0):Jd|=n),Xn(t,e)}function D_(t,e){e===0&&(t.mode&1?(e=Za,Za<<=1,!(Za&130023424)&&(Za=4194304)):e=1);var n=In();t=or(t,e),t!==null&&(Oa(t,e,n),Xn(t,n))}function e1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),D_(t,n)}function t1(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Me(314))}i!==null&&i.delete(e),D_(t,n)}var N_;N_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Vn.current)Bn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Bn=!1,HM(t,e,n);Bn=!!(t.flags&131072)}else Bn=!1,bt&&e.flags&1048576&&zv(e,Ac,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;tc(t,e),t=e.pendingProps;var r=oo(e,Tn.current);no(e,n),r=Yd(null,e,i,t,r,n);var s=qd();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Wn(i)?(s=!0,Ec(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Gd(e),r.updater=ru,e.stateNode=r,r._reactInternals=e,lh(e,i,t,n),e=fh(null,e,i,!0,s,n)):(e.tag=0,bt&&s&&Nd(e),Cn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(tc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=i1(i),t=xi(i,t),r){case 0:e=uh(null,e,i,t,n);break e;case 1:e=Bm(null,e,i,t,n);break e;case 11:e=zm(null,e,i,t,n);break e;case 14:e=km(null,e,i,xi(i.type,t),n);break e}throw Error(Me(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:xi(i,r),uh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:xi(i,r),Bm(t,e,i,r,n);case 3:e:{if(v_(e),t===null)throw Error(Me(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Wv(t,e),Cc(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=uo(Error(Me(423)),e),e=Gm(t,e,i,n,r);break e}else if(i!==r){r=uo(Error(Me(424)),e),e=Gm(t,e,i,n,r);break e}else for(Jn=Nr(e.stateNode.containerInfo.firstChild),jn=e,bt=!0,Mi=null,n=Hv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ao(),i===r){e=ar(t,e,n);break e}Cn(t,e,i,n)}e=e.child}return e;case 5:return Xv(e),t===null&&sh(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,eh(i,r)?o=null:s!==null&&eh(i,s)&&(e.flags|=32),g_(t,e),Cn(t,e,o,n),e.child;case 6:return t===null&&sh(e),null;case 13:return __(t,e,n);case 4:return Hd(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=lo(e,null,i,n):Cn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:xi(i,r),zm(t,e,i,r,n);case 7:return Cn(t,e,e.pendingProps,n),e.child;case 8:return Cn(t,e,e.pendingProps.children,n),e.child;case 12:return Cn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,St(bc,i._currentValue),i._currentValue=o,s!==null)if(bi(s.value,o)){if(s.children===r.children&&!Vn.current){e=ar(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=tr(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var f=c.pending;f===null?l.next=l:(l.next=f.next,f.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),oh(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Me(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),oh(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Cn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,no(e,n),r=ui(r),i=i(r),e.flags|=1,Cn(t,e,i,n),e.child;case 14:return i=e.type,r=xi(i,e.pendingProps),r=xi(i.type,r),km(t,e,i,r,n);case 15:return p_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:xi(i,r),tc(t,e),e.tag=1,Wn(i)?(t=!0,Ec(e)):t=!1,no(e,n),f_(e,i,r),lh(e,i,r,n),fh(null,e,i,!0,t,n);case 19:return x_(t,e,n);case 22:return m_(t,e,n)}throw Error(Me(156,e.tag))};function U_(t,e){return lv(t,e)}function n1(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function li(t,e,n,i){return new n1(t,e,n,i)}function ip(t){return t=t.prototype,!(!t||!t.isReactComponent)}function i1(t){if(typeof t=="function")return ip(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Sd)return 11;if(t===wd)return 14}return 2}function zr(t,e){var n=t.alternate;return n===null?(n=li(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function rc(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")ip(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Bs:return hs(n.children,r,s,e);case Md:o=8,r|=8;break;case If:return t=li(12,n,e,r|2),t.elementType=If,t.lanes=s,t;case Df:return t=li(13,n,e,r),t.elementType=Df,t.lanes=s,t;case Nf:return t=li(19,n,e,r),t.elementType=Nf,t.lanes=s,t;case Xg:return au(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Vg:o=10;break e;case Wg:o=9;break e;case Sd:o=11;break e;case wd:o=14;break e;case xr:o=16,i=null;break e}throw Error(Me(130,t==null?t:typeof t,""))}return e=li(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function hs(t,e,n,i){return t=li(7,t,i,e),t.lanes=n,t}function au(t,e,n,i){return t=li(22,t,i,e),t.elementType=Xg,t.lanes=n,t.stateNode={isHidden:!1},t}function Bu(t,e,n){return t=li(6,t,null,e),t.lanes=n,t}function Gu(t,e,n){return e=li(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function r1(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Mu(0),this.expirationTimes=Mu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function rp(t,e,n,i,r,s,o,a,l){return t=new r1(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=li(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Gd(s),t}function s1(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ks,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function F_(t){if(!t)return Hr;t=t._reactInternals;e:{if(Ss(t)!==t||t.tag!==1)throw Error(Me(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Wn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Me(171))}if(t.tag===1){var n=t.type;if(Wn(n))return Fv(t,n,e)}return e}function O_(t,e,n,i,r,s,o,a,l){return t=rp(n,i,!0,t,r,s,o,a,l),t.context=F_(null),n=t.current,i=In(),r=Or(n),s=tr(i,r),s.callback=e??null,Ur(n,s,r),t.current.lanes=r,Oa(t,r,i),Xn(t,i),t}function lu(t,e,n,i){var r=e.current,s=In(),o=Or(r);return n=F_(n),e.context===null?e.context=n:e.pendingContext=n,e=tr(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Ur(r,e,o),t!==null&&(Ai(t,r,o,s),Jl(t,r,o)),o}function Oc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Qm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function sp(t,e){Qm(t,e),(t=t.alternate)&&Qm(t,e)}function o1(){return null}var z_=typeof reportError=="function"?reportError:function(t){console.error(t)};function op(t){this._internalRoot=t}cu.prototype.render=op.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Me(409));lu(t,e,null,null)};cu.prototype.unmount=op.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;_s(function(){lu(null,t,null,null)}),e[sr]=null}};function cu(t){this._internalRoot=t}cu.prototype.unstable_scheduleHydration=function(t){if(t){var e=mv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Sr.length&&e!==0&&e<Sr[n].priority;n++);Sr.splice(n,0,t),n===0&&vv(t)}};function ap(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function uu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Jm(){}function a1(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Oc(o);s.call(c)}}var o=O_(e,i,t,0,null,!1,!1,"",Jm);return t._reactRootContainer=o,t[sr]=o.current,_a(t.nodeType===8?t.parentNode:t),_s(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Oc(l);a.call(c)}}var l=rp(t,0,!1,null,null,!1,!1,"",Jm);return t._reactRootContainer=l,t[sr]=l.current,_a(t.nodeType===8?t.parentNode:t),_s(function(){lu(e,l,n,i)}),l}function fu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Oc(o);a.call(l)}}lu(e,o,t,r)}else o=a1(n,e,t,r,i);return Oc(o)}dv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=qo(e.pendingLanes);n!==0&&(Ad(e,n|1),Xn(e,kt()),!(ct&6)&&(fo=kt()+500,qr()))}break;case 13:_s(function(){var i=or(t,1);if(i!==null){var r=In();Ai(i,t,1,r)}}),sp(t,1)}};bd=function(t){if(t.tag===13){var e=or(t,134217728);if(e!==null){var n=In();Ai(e,t,134217728,n)}sp(t,134217728)}};pv=function(t){if(t.tag===13){var e=Or(t),n=or(t,e);if(n!==null){var i=In();Ai(n,t,e,i)}sp(t,e)}};mv=function(){return vt};gv=function(t,e){var n=vt;try{return vt=t,e()}finally{vt=n}};Wf=function(t,e,n){switch(e){case"input":if(Of(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=tu(i);if(!r)throw Error(Me(90));qg(i),Of(i,r)}}}break;case"textarea":Kg(t,n);break;case"select":e=n.value,e!=null&&Js(t,!!n.multiple,e,!1)}};nv=ep;iv=_s;var l1={usingClientEntryPoint:!1,Events:[ka,Ws,tu,ev,tv,ep]},No={findFiberByHostInstance:as,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},c1={bundleType:No.bundleType,version:No.version,rendererPackageName:No.rendererPackageName,rendererConfig:No.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:lr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=ov(t),t===null?null:t.stateNode},findFiberByHostInstance:No.findFiberByHostInstance||o1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!al.isDisabled&&al.supportsFiber)try{Qc=al.inject(c1),Bi=al}catch{}}ti.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=l1;ti.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ap(e))throw Error(Me(200));return s1(t,e,null,n)};ti.createRoot=function(t,e){if(!ap(t))throw Error(Me(299));var n=!1,i="",r=z_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=rp(t,1,!1,null,null,n,!1,i,r),t[sr]=e.current,_a(t.nodeType===8?t.parentNode:t),new op(e)};ti.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Me(188)):(t=Object.keys(t).join(","),Error(Me(268,t)));return t=ov(e),t=t===null?null:t.stateNode,t};ti.flushSync=function(t){return _s(t)};ti.hydrate=function(t,e,n){if(!uu(e))throw Error(Me(200));return fu(null,t,e,!0,n)};ti.hydrateRoot=function(t,e,n){if(!ap(t))throw Error(Me(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=z_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=O_(e,null,t,1,n??null,r,!1,s,o),t[sr]=e.current,_a(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new cu(e)};ti.render=function(t,e,n){if(!uu(e))throw Error(Me(200));return fu(null,t,e,!1,n)};ti.unmountComponentAtNode=function(t){if(!uu(t))throw Error(Me(40));return t._reactRootContainer?(_s(function(){fu(null,null,t,!1,function(){t._reactRootContainer=null,t[sr]=null})}),!0):!1};ti.unstable_batchedUpdates=ep;ti.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!uu(n))throw Error(Me(200));if(t==null||t._reactInternals===void 0)throw Error(Me(38));return fu(t,e,n,!1,i)};ti.version="18.3.1-next-f1338f8080-20240426";function k_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(k_)}catch(t){console.error(t)}}k_(),kg.exports=ti;var u1=kg.exports,B_,jm=u1;B_=jm.createRoot,jm.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lp="187",f1=0,e0=1,h1=2,sc=1,G_=2,Ko=3,xs=0,Sn=1,ai=2,ds=0,ca=1,kr=2,t0=3,n0=4,d1=5,zs=100,p1=101,m1=102,g1=103,v1=104,_1=200,x1=201,y1=202,M1=203,H_=204,V_=205,S1=206,w1=207,E1=208,T1=209,A1=210,b1=211,R1=212,C1=213,P1=214,wh=0,Eh=1,Th=2,ba=3,Ah=4,bh=5,Rh=6,Ch=7,hu=0,L1=1,I1=2,nr=0,cp=1,up=2,fp=3,du=4,hp=5,dp=6,pp=7,W_=300,ho=301,Ra=302,Hu=303,Vu=304,Ca=1e3,er=1001,Ph=1002,an=1003,D1=1004,ll=1005,Gn=1006,Wu=1007,Rr=1008,Qn=1009,X_=1010,Y_=1011,Pa=1012,mp=1013,Vi=1014,wi=1015,Dn=1016,gp=1017,vp=1018,po=1020,q_=35902,$_=35899,K_=1021,Z_=1022,ki=1023,Vr=1026,Cr=1027,_p=1028,xp=1029,ys=1030,yp=1031,Mp=1033,oc=33776,ac=33777,lc=33778,cc=33779,Lh=35840,Ih=35841,Dh=35842,Nh=35843,Uh=36196,Fh=37492,Oh=37496,zh=37488,kh=37489,zc=37490,Bh=37491,Gh=37808,Hh=37809,Vh=37810,Wh=37811,Xh=37812,Yh=37813,qh=37814,$h=37815,Kh=37816,Zh=37817,Qh=37818,Jh=37819,jh=37820,ed=37821,td=36492,nd=36494,id=36495,rd=36283,sd=36284,kc=36285,od=36286,N1=3200,mo=0,U1=1,Er="",Zn="srgb",Bc="srgb-linear",Gc="linear",pt="srgb",Xu=7680,F1=519,O1=512,z1=513,k1=514,Q_=515,B1=516,G1=517,J_=518,j_=519,H1=35044,uc=35048,i0="300 es",Ei=2e3,La=2001;function V1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Hc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function W1(){const t=Hc("canvas");return t.style.display="block",t}const r0={};function s0(...t){const e="THREE."+t.shift();console.log(e,...t)}function ex(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Xe(...t){t=ex(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function dt(...t){t=ex(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function fc(...t){const e=t.join(" ");e in r0||(r0[e]=!0,Xe(...t))}function X1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Y1={[wh]:wh,[Th]:Rh,[Ah]:Ah,[ba]:bh,[Eh]:Eh,[Rh]:Th,[Ch]:Ch,[bh]:ba};class ws{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yu=Math.PI/180,Vc=180/Math.PI;function Ga(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[t&255]+_n[t>>8&255]+_n[t>>16&255]+_n[t>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[n&63|128]+_n[n>>8&255]+"-"+_n[n>>16&255]+_n[n>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function ot(t,e,n){return Math.max(e,Math.min(n,t))}function q1(t,e){return(t%e+e)%e}function qu(t,e,n){return(1-n)*t+n*e}function $1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Sp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function K1(t,e){if(e.constructor===Float32Array)return t;const n=Sp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Z1(t,e){if(e.constructor===Float32Array)return t;const n=Sp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Np=class Np{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ot(this.x,e.x,n.x),this.y=ot(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ot(this.x,e,n),this.y=ot(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Np.prototype.isVector2=!0;let Be=Np;class $r{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],f=i[r+2],d=i[r+3],u=s[o+0],m=s[o+1],v=s[o+2],y=s[o+3];if(d!==y||l!==u||c!==m||f!==v){let g=l*u+c*m+f*v+d*y;g<0&&(u=-u,m=-m,v=-v,y=-y,g=-g);let h=1-a;if(g<.9995){const p=Math.acos(g),x=Math.sin(p);h=Math.sin(h*p)/x,a=Math.sin(a*p)/x,l=l*h+u*a,c=c*h+m*a,f=f*h+v*a,d=d*h+y*a}else{l=l*h+u*a,c=c*h+m*a,f=f*h+v*a,d=d*h+y*a;const p=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=p,c*=p,f*=p,d*=p}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],f=i[r+3],d=s[o],u=s[o+1],m=s[o+2],v=s[o+3];return e[n]=a*v+f*d+l*m-c*u,e[n+1]=l*v+f*u+c*d-a*m,e[n+2]=c*v+f*m+a*u-l*d,e[n+3]=f*v-a*d-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(r/2),d=a(s/2),u=l(i/2),m=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=u*f*d+c*m*v,this._y=c*m*d-u*f*v,this._z=c*f*v+u*m*d,this._w=c*f*d-u*m*v;break;case"YXZ":this._x=u*f*d+c*m*v,this._y=c*m*d-u*f*v,this._z=c*f*v-u*m*d,this._w=c*f*d+u*m*v;break;case"ZXY":this._x=u*f*d-c*m*v,this._y=c*m*d+u*f*v,this._z=c*f*v+u*m*d,this._w=c*f*d-u*m*v;break;case"ZYX":this._x=u*f*d-c*m*v,this._y=c*m*d+u*f*v,this._z=c*f*v-u*m*d,this._w=c*f*d+u*m*v;break;case"YZX":this._x=u*f*d+c*m*v,this._y=c*m*d+u*f*v,this._z=c*f*v-u*m*d,this._w=c*f*d-u*m*v;break;case"XZY":this._x=u*f*d-c*m*v,this._y=c*m*d-u*f*v,this._z=c*f*v+u*m*d,this._w=c*f*d+u*m*v;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],f=n[6],d=n[10],u=i+a+d;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(f-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>d){const m=2*Math.sqrt(1+i-a-d);this._w=(f-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-i-d);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+f)/m}else{const m=2*Math.sqrt(1+d-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-i*c,this._z=s*f+o*c+i*l-r*a,this._w=o*f-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Up=class Up{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(o0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(o0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),f=2*(a*n-s*r),d=2*(s*i-o*n);return this.x=n+l*c+o*d-a*f,this.y=i+l*f+a*c-s*d,this.z=r+l*d+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ot(this.x,e.x,n.x),this.y=ot(this.y,e.y,n.y),this.z=ot(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ot(this.x,e,n),this.y=ot(this.y,e,n),this.z=ot(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $u.copy(this).projectOnVector(e),this.sub($u)}reflect(e){return this.sub($u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Up.prototype.isVector3=!0;let V=Up;const $u=new V,o0=new $r,Fp=class Fp{constructor(e,n,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],d=i[7],u=i[2],m=i[5],v=i[8],y=r[0],g=r[3],h=r[6],p=r[1],x=r[4],M=r[7],w=r[2],E=r[5],_=r[8];return s[0]=o*y+a*p+l*w,s[3]=o*g+a*x+l*E,s[6]=o*h+a*M+l*_,s[1]=c*y+f*p+d*w,s[4]=c*g+f*x+d*E,s[7]=c*h+f*M+d*_,s[2]=u*y+m*p+v*w,s[5]=u*g+m*x+v*E,s[8]=u*h+m*M+v*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return n*o*f-n*a*c-i*s*f+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],d=f*o-a*c,u=a*l-f*s,m=c*s-o*l,v=n*d+i*u+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return e[0]=d*y,e[1]=(r*c-f*i)*y,e[2]=(a*i-r*o)*y,e[3]=u*y,e[4]=(f*n-r*l)*y,e[5]=(r*s-a*n)*y,e[6]=m*y,e[7]=(i*l-c*n)*y,e[8]=(o*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return fc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ku.makeScale(e,n)),this}rotate(e){return fc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ku.makeRotation(-e)),this}translate(e,n){return fc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ku.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fp.prototype.isMatrix3=!0;let Ye=Fp;const Ku=new Ye,a0=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),l0=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Q1(){const t={enabled:!0,workingColorSpace:Bc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=ro(r.r),r.g=ro(r.g),r.b=ro(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Er?Gc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Bc]:{primaries:e,whitePoint:i,transfer:Gc,toXYZ:a0,fromXYZ:l0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:a0,fromXYZ:l0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),t}const rt=Q1();function ir(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ro(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ts;class J1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ts===void 0&&(Ts=Hc("canvas")),Ts.width=e.width,Ts.height=e.height;const r=Ts.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ts}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Hc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ir(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ir(n[i]/255)*255):n[i]=ir(n[i]);return{data:n,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let j1=0;class wp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=Ga(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Zu(r[o].image)):s.push(Zu(r[o]))}else s=Zu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Zu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?J1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let eS=0;const Qu=new V;class wn extends ws{constructor(e=wn.DEFAULT_IMAGE,n=wn.DEFAULT_MAPPING,i=er,r=er,s=Gn,o=Rr,a=ki,l=Qn,c=wn.DEFAULT_ANISOTROPY,f=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eS++}),this.uuid=Ga(),this.name="",this.source=new wp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qu).x}get height(){return this.source.getSize(Qu).y}get depth(){return this.source.getSize(Qu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Xe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Xe(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==W_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ca:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case Ph:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ca:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case Ph:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=W_;wn.DEFAULT_ANISOTROPY=1;const Op=class Op{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],m=l[5],v=l[9],y=l[2],g=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-y)<.01&&Math.abs(v-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+y)<.1&&Math.abs(v+g)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(c+1)/2,M=(m+1)/2,w=(h+1)/2,E=(f+u)/4,_=(d+y)/4,S=(v+g)/4;return x>M&&x>w?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=E/i,s=_/i):M>w?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=S/s),this.set(i,r,s,n),this}let p=Math.sqrt((g-v)*(g-v)+(d-y)*(d-y)+(u-f)*(u-f));return Math.abs(p)<.001&&(p=1),this.x=(g-v)/p,this.y=(d-y)/p,this.z=(u-f)/p,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ot(this.x,e.x,n.x),this.y=ot(this.y,e.y,n.y),this.z=ot(this.z,e.z,n.z),this.w=ot(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ot(this.x,e,n),this.y=ot(this.y,e,n),this.z=ot(this.z,e,n),this.w=ot(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Op.prototype.isVector4=!0;let Dt=Op;class tS extends ws{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Dt(0,0,e,n),this.scissorTest=!1,this.viewport=new Dt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new wn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new wp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends tS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class tx extends wn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class nS extends wn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Kc=class Kc{constructor(e,n,i,r,s,o,a,l,c,f,d,u,m,v,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,f,d,u,m,v,y,g)}set(e,n,i,r,s,o,a,l,c,f,d,u,m,v,y,g){const h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=f,h[10]=d,h[14]=u,h[3]=m,h[7]=v,h[11]=y,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/As.setFromMatrixColumn(e,0).length(),s=1/As.setFromMatrixColumn(e,1).length(),o=1/As.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=o*f,m=o*d,v=a*f,y=a*d;n[0]=l*f,n[4]=-l*d,n[8]=c,n[1]=m+v*c,n[5]=u-y*c,n[9]=-a*l,n[2]=y-u*c,n[6]=v+m*c,n[10]=o*l}else if(e.order==="YXZ"){const u=l*f,m=l*d,v=c*f,y=c*d;n[0]=u+y*a,n[4]=v*a-m,n[8]=o*c,n[1]=o*d,n[5]=o*f,n[9]=-a,n[2]=m*a-v,n[6]=y+u*a,n[10]=o*l}else if(e.order==="ZXY"){const u=l*f,m=l*d,v=c*f,y=c*d;n[0]=u-y*a,n[4]=-o*d,n[8]=v+m*a,n[1]=m+v*a,n[5]=o*f,n[9]=y-u*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const u=o*f,m=o*d,v=a*f,y=a*d;n[0]=l*f,n[4]=v*c-m,n[8]=u*c+y,n[1]=l*d,n[5]=y*c+u,n[9]=m*c-v,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const u=o*l,m=o*c,v=a*l,y=a*c;n[0]=l*f,n[4]=y-u*d,n[8]=v*d+m,n[1]=d,n[5]=o*f,n[9]=-a*f,n[2]=-c*f,n[6]=m*d+v,n[10]=u-y*d}else if(e.order==="XZY"){const u=o*l,m=o*c,v=a*l,y=a*c;n[0]=l*f,n[4]=-d,n[8]=c*f,n[1]=u*d+y,n[5]=o*f,n[9]=m*d-v,n[2]=v*d-m,n[6]=a*f,n[10]=y*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(iS,e,rS)}lookAt(e,n,i){const r=this.elements;return qn.subVectors(e,n),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),hr.crossVectors(i,qn),hr.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),hr.crossVectors(i,qn)),hr.normalize(),cl.crossVectors(qn,hr),r[0]=hr.x,r[4]=cl.x,r[8]=qn.x,r[1]=hr.y,r[5]=cl.y,r[9]=qn.y,r[2]=hr.z,r[6]=cl.z,r[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],d=i[5],u=i[9],m=i[13],v=i[2],y=i[6],g=i[10],h=i[14],p=i[3],x=i[7],M=i[11],w=i[15],E=r[0],_=r[4],S=r[8],R=r[12],b=r[1],P=r[5],D=r[9],W=r[13],O=r[2],k=r[6],q=r[10],U=r[14],L=r[3],C=r[7],z=r[11],B=r[15];return s[0]=o*E+a*b+l*O+c*L,s[4]=o*_+a*P+l*k+c*C,s[8]=o*S+a*D+l*q+c*z,s[12]=o*R+a*W+l*U+c*B,s[1]=f*E+d*b+u*O+m*L,s[5]=f*_+d*P+u*k+m*C,s[9]=f*S+d*D+u*q+m*z,s[13]=f*R+d*W+u*U+m*B,s[2]=v*E+y*b+g*O+h*L,s[6]=v*_+y*P+g*k+h*C,s[10]=v*S+y*D+g*q+h*z,s[14]=v*R+y*W+g*U+h*B,s[3]=p*E+x*b+M*O+w*L,s[7]=p*_+x*P+M*k+w*C,s[11]=p*S+x*D+M*q+w*z,s[15]=p*R+x*W+M*U+w*B,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],m=e[14],v=e[3],y=e[7],g=e[11],h=e[15],p=l*m-c*u,x=a*m-c*d,M=a*u-l*d,w=o*m-c*f,E=o*u-l*f,_=o*d-a*f;return n*(y*p-g*x+h*M)-i*(v*p-g*w+h*E)+r*(v*x-y*w+h*_)-s*(v*M-y*E+g*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return n*(o*f-a*c)-i*(s*f-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],m=e[11],v=e[12],y=e[13],g=e[14],h=e[15],p=n*a-i*o,x=n*l-r*o,M=n*c-s*o,w=i*l-r*a,E=i*c-s*a,_=r*c-s*l,S=f*y-d*v,R=f*g-u*v,b=f*h-m*v,P=d*g-u*y,D=d*h-m*y,W=u*h-m*g,O=p*W-x*D+M*P+w*b-E*R+_*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/O;return e[0]=(a*W-l*D+c*P)*k,e[1]=(r*D-i*W-s*P)*k,e[2]=(y*_-g*E+h*w)*k,e[3]=(u*E-d*_-m*w)*k,e[4]=(l*b-o*W-c*R)*k,e[5]=(n*W-r*b+s*R)*k,e[6]=(g*M-v*_-h*x)*k,e[7]=(f*_-u*M+m*x)*k,e[8]=(o*D-a*b+c*S)*k,e[9]=(i*b-n*D-s*S)*k,e[10]=(v*E-y*M+h*p)*k,e[11]=(d*M-f*E-m*p)*k,e[12]=(a*R-o*P-l*S)*k,e[13]=(n*P-i*R+r*S)*k,e[14]=(y*x-v*w-g*p)*k,e[15]=(f*w-d*x+u*p)*k,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+i,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,f=o+o,d=a+a,u=s*c,m=s*f,v=s*d,y=o*f,g=o*d,h=a*d,p=l*c,x=l*f,M=l*d,w=i.x,E=i.y,_=i.z;return r[0]=(1-(y+h))*w,r[1]=(m+M)*w,r[2]=(v-x)*w,r[3]=0,r[4]=(m-M)*E,r[5]=(1-(u+h))*E,r[6]=(g+p)*E,r[7]=0,r[8]=(v+x)*_,r[9]=(g-p)*_,r[10]=(1-(u+y))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=As.set(r[0],r[1],r[2]).length();const a=As.set(r[4],r[5],r[6]).length(),l=As.set(r[8],r[9],r[10]).length();s<0&&(o=-o),gi.copy(this);const c=1/o,f=1/a,d=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=f,gi.elements[5]*=f,gi.elements[6]*=f,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,n.setFromRotationMatrix(gi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Ei,l=!1){const c=this.elements,f=2*s/(n-e),d=2*s/(i-r),u=(n+e)/(n-e),m=(i+r)/(i-r);let v,y;if(l)v=s/(o-s),y=o*s/(o-s);else if(a===Ei)v=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===La)v=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ei,l=!1){const c=this.elements,f=2/(n-e),d=2/(i-r),u=-(n+e)/(n-e),m=-(i+r)/(i-r);let v,y;if(l)v=1/(o-s),y=o/(o-s);else if(a===Ei)v=-2/(o-s),y=-(o+s)/(o-s);else if(a===La)v=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Kc.prototype.isMatrix4=!0;let _t=Kc;const As=new V,gi=new _t,iS=new V(0,0,0),rS=new V(1,1,1),hr=new V,cl=new V,qn=new V,c0=new _t,u0=new $r;class Ri{constructor(e=0,n=0,i=0,r=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],d=r[2],u=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,m),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return c0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(c0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return u0.setFromEuler(this),this.setFromQuaternion(u0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class nx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sS=0;const f0=new V,bs=new $r,Xi=new _t,ul=new V,Uo=new V,oS=new V,aS=new $r,h0=new V(1,0,0),d0=new V(0,1,0),p0=new V(0,0,1),m0={type:"added"},lS={type:"removed"},Rs={type:"childadded",child:null},Ju={type:"childremoved",child:null};class Bt extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sS++}),this.uuid=Ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new V,n=new Ri,i=new $r,r=new V(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ye}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return bs.setFromAxisAngle(e,n),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,n){return bs.setFromAxisAngle(e,n),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(h0,e)}rotateY(e){return this.rotateOnAxis(d0,e)}rotateZ(e){return this.rotateOnAxis(p0,e)}translateOnAxis(e,n){return f0.copy(e).applyQuaternion(this.quaternion),this.position.add(f0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(h0,e)}translateY(e){return this.translateOnAxis(d0,e)}translateZ(e){return this.translateOnAxis(p0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ul.copy(e):ul.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Uo,ul,this.up):Xi.lookAt(ul,Uo,this.up),this.quaternion.setFromRotationMatrix(Xi),r&&(Xi.extractRotation(r.matrixWorld),bs.setFromRotationMatrix(Xi),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(m0),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(lS),Ju.child=e,this.dispatchEvent(Ju),Ju.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(m0),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,oS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,aS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),d=o(e.shapes),u=o(e.skeletons),m=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Bt.DEFAULT_UP=new V(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class on extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cS={type:"move"};class ju{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const g=n.getJointPose(y,i),h=this._getHandJoint(c,y);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}const f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),m=.02,v=.005;c.inputState.pinching&&u>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cS)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new on;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const ix={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},fl={h:0,s:0,l:0};function ef(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class ke{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=rt.workingColorSpace){return this.r=e,this.g=n,this.b=i,rt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=rt.workingColorSpace){if(e=q1(e,1),n=ot(n,0,1),i=ot(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=ef(o,s,e+1/3),this.g=ef(o,s,e),this.b=ef(o,s,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,n=Zn){function i(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Zn){const i=ix[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zn){return rt.workingToColorSpace(xn.copy(this),e),Math.round(ot(xn.r*255,0,255))*65536+Math.round(ot(xn.g*255,0,255))*256+Math.round(ot(xn.b*255,0,255))}getHexString(e=Zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=rt.workingColorSpace){rt.workingToColorSpace(xn.copy(this),n);const i=xn.r,r=xn.g,s=xn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=f<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=rt.workingColorSpace){return rt.workingToColorSpace(xn.copy(this),n),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Zn){rt.workingToColorSpace(xn.copy(this),e);const n=xn.r,i=xn.g,r=xn.b;return e!==Zn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(dr),this.setHSL(dr.h+e,dr.s+n,dr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(dr),e.getHSL(fl);const i=qu(dr.h,fl.h,n),r=qu(dr.s,fl.s,n),s=qu(dr.l,fl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new ke;ke.NAMES=ix;class Ep{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=n}clone(){return new Ep(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Tp extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const vi=new V,Yi=new V,tf=new V,qi=new V,Cs=new V,Ps=new V,g0=new V,nf=new V,rf=new V,sf=new V,of=new Dt,af=new Dt,lf=new Dt;class Si{constructor(e=new V,n=new V,i=new V){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),vi.subVectors(e,n),r.cross(vi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){vi.subVectors(r,n),Yi.subVectors(i,n),tf.subVectors(e,n);const o=vi.dot(vi),a=vi.dot(Yi),l=vi.dot(tf),c=Yi.dot(Yi),f=Yi.dot(tf),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,m=(c*l-a*f)*u,v=(o*f-a*l)*u;return s.set(1-m-v,v,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return of.setScalar(0),af.setScalar(0),lf.setScalar(0),of.fromBufferAttribute(e,n),af.fromBufferAttribute(e,i),lf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(of,s.x),o.addScaledVector(af,s.y),o.addScaledVector(lf,s.z),o}static isFrontFacing(e,n,i,r){return vi.subVectors(i,n),Yi.subVectors(e,n),vi.cross(Yi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),vi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Si.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Si.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Cs.subVectors(r,i),Ps.subVectors(s,i),nf.subVectors(e,i);const l=Cs.dot(nf),c=Ps.dot(nf);if(l<=0&&c<=0)return n.copy(i);rf.subVectors(e,r);const f=Cs.dot(rf),d=Ps.dot(rf);if(f>=0&&d<=f)return n.copy(r);const u=l*d-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),n.copy(i).addScaledVector(Cs,o);sf.subVectors(e,s);const m=Cs.dot(sf),v=Ps.dot(sf);if(v>=0&&m<=v)return n.copy(s);const y=m*c-l*v;if(y<=0&&c>=0&&v<=0)return a=c/(c-v),n.copy(i).addScaledVector(Ps,a);const g=f*v-m*d;if(g<=0&&d-f>=0&&m-v>=0)return g0.subVectors(s,r),a=(d-f)/(d-f+(m-v)),n.copy(r).addScaledVector(g0,a);const h=1/(g+y+u);return o=y*h,a=u*h,n.copy(i).addScaledVector(Cs,o).addScaledVector(Ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Kr{constructor(e=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(_i.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(_i.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=_i.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_i):_i.fromBufferAttribute(s,o),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hl.copy(i.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fo),dl.subVectors(this.max,Fo),Ls.subVectors(e.a,Fo),Is.subVectors(e.b,Fo),Ds.subVectors(e.c,Fo),pr.subVectors(Is,Ls),mr.subVectors(Ds,Is),jr.subVectors(Ls,Ds);let n=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-jr.z,jr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,jr.z,0,-jr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-jr.y,jr.x,0];return!cf(n,Ls,Is,Ds,dl)||(n=[1,0,0,0,1,0,0,0,1],!cf(n,Ls,Is,Ds,dl))?!1:(pl.crossVectors(pr,mr),n=[pl.x,pl.y,pl.z],cf(n,Ls,Is,Ds,dl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $i=[new V,new V,new V,new V,new V,new V,new V,new V],_i=new V,hl=new Kr,Ls=new V,Is=new V,Ds=new V,pr=new V,mr=new V,jr=new V,Fo=new V,dl=new V,pl=new V,es=new V;function cf(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){es.fromArray(t,s);const a=r.x*Math.abs(es.x)+r.y*Math.abs(es.y)+r.z*Math.abs(es.z),l=e.dot(es),c=n.dot(es),f=i.dot(es);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Wt=new V,ml=new Be;let uS=0;class En extends ws{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uS++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=H1,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=e!==void 0?Sp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ml.fromBufferAttribute(this,n),ml.applyMatrix3(e),this.setXY(n,ml.x,ml.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix3(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix4(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyNormalMatrix(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.transformDirection(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):K1(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Z1(e,this.array)}}class rx extends En{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class sx extends En{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class at extends En{constructor(e,n,i){super(new Float32Array(e),n,i)}}const fS=new Kr,Oo=new V,uf=new V;class So{constructor(e=new V,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):fS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);const n=Oo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Oo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(uf)),this.expandByPoint(Oo.copy(e.center).sub(uf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let hS=0;const ri=new _t,ff=new Bt,Ns=new V,$n=new Kr,zo=new Kr,jt=new V;class Gt extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hS++}),this.uuid=Ga(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(V1(e)?sx:rx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,n,i){return ri.makeTranslation(e,n,i),this.applyMatrix4(ri),this}scale(e,n,i){return ri.makeScale(e,n,i),this.applyMatrix4(ri),this}lookAt(e){return ff.lookAt(e),ff.updateMatrix(),this.applyMatrix4(ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];$n.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new So);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const i=this.boundingSphere.center;if($n.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors($n.min,zo.min),$n.expandByPoint(jt),jt.addVectors($n.max,zo.max),$n.expandByPoint(jt)):($n.expandByPoint(zo.min),$n.expandByPoint(zo.max))}$n.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(jt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)jt.fromBufferAttribute(a,c),l&&(Ns.fromBufferAttribute(e,c),jt.add(Ns)),r=Math.max(r,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new En(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new V,l[R]=new V;const f=new V,d=new V,u=new V,m=new Be,v=new Be,y=new Be,g=new V,h=new V;function p(R,b,P){c[R]=c[b]=c[P]=1,f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,b),u.fromBufferAttribute(i,P),m.fromBufferAttribute(s,R),v.fromBufferAttribute(s,b),y.fromBufferAttribute(s,P),d.sub(f),u.sub(f),v.sub(m),y.sub(m);const D=1/(v.x*y.y-y.x*v.y);isFinite(D)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-v.y).multiplyScalar(D),h.copy(u).multiplyScalar(v.x).addScaledVector(d,-y.x).multiplyScalar(D),a[R].add(g),a[b].add(g),a[P].add(g),l[R].add(h),l[b].add(h),l[P].add(h))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,b=x.length;R<b;++R){const P=x[R],D=P.start,W=P.count;for(let O=D,k=D+W;O<k;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const M=new V,w=new V,E=new V,_=new V;function S(R){E.fromBufferAttribute(r,R),_.copy(E);const b=a[R];M.copy(b),M.sub(E.multiplyScalar(E.dot(b))).normalize(),w.crossVectors(_,b);const D=w.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,b=i.count;R<b;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new En(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);const r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,f=new V,d=new V;if(e)for(let u=0,m=e.count;u<m;u+=3){const v=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,y),o.fromBufferAttribute(n,g),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(f),l.add(f),c.add(f),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,m=n.count;u<m;u+=3)r.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)jt.fromBufferAttribute(e,n),jt.normalize(),e.setXYZ(n,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,d=a.normalized,u=new c.constructor(l.length*f);let m=0,v=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?m=l[y]*a.data.stride+a.offset:m=l[y]*f;for(let h=0;h<f;h++)u[v++]=c[m++]}return new En(u,f,d)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Gt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let f=0,d=c.length;f<d;f++){const u=c[f],m=e(u,i);l.push(m)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){const m=c[d];f.push(m.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(n))}const s=e.morphAttributes;for(const c in s){const f=[],d=s[c];for(let u=0,m=d.length;u<m;u++)f.push(d[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hf=new V,dS=new V,pS=new Ye;class Mr{constructor(e=new V(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=hf.subVectors(i,n).cross(dS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(hf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||pS.getNormalMatrix(e),r=this.coplanarPoint(hf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let mS=0;class cr extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mS++}),this.uuid=Ga(),this.name="",this.type="Material",this.blending=ca,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=H_,this.blendDst=V_,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=F1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xu,this.stencilZFail=Xu,this.stencilZPass=Xu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Xe(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Xe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Mr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ki=new V,df=new V,gl=new V,vl=new V;class ox{constructor(e=new V,n=new V(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ki.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,n),Ki.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){df.copy(e).add(n).multiplyScalar(.5),gl.copy(n).sub(e).normalize(),vl.copy(this.origin).sub(df);const s=e.distanceTo(n)*.5,o=-this.direction.dot(gl),a=vl.dot(this.direction),l=-vl.dot(gl),c=vl.lengthSq(),f=Math.abs(1-o*o);let d,u,m,v;if(f>0)if(d=o*l-a,u=o*a-l,v=s*f,d>=0)if(u>=-v)if(u<=v){const y=1/f;d*=y,u*=y,m=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u<=-v?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+u*(u+2*l)+c):u<=v?(d=0,u=Math.min(Math.max(-s,-l),s),m=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(df).addScaledVector(gl,u),m}intersectSphere(e,n){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);const i=Ki.dot(this.direction),r=Ki.dot(Ki)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,d=e.x-o.x,u=e.y-o.y,m=e.z-o.z,v=n.x-o.x,y=n.y-o.y,g=n.z-o.z,h=i.x-o.x,p=i.y-o.y,x=i.z-o.z,M=Math.abs(l),w=Math.abs(c),E=Math.abs(f);let _,S,R,b,P,D,W,O,k,q,U,L;if(M>=w&&M>=E?(R=l,D=d,k=v,L=h,l>=0?(_=c,S=f,b=u,P=m,W=y,O=g,q=p,U=x):(_=f,S=c,b=m,P=u,W=g,O=y,q=x,U=p)):w>=E?(R=c,D=u,k=y,L=p,c>=0?(_=f,S=l,b=m,P=d,W=g,O=v,q=x,U=h):(_=l,S=f,b=d,P=m,W=v,O=g,q=h,U=x)):(R=f,D=m,k=g,L=x,f>=0?(_=l,S=c,b=d,P=u,W=v,O=y,q=h,U=p):(_=c,S=l,b=u,P=d,W=y,O=v,q=p,U=h)),R===0)return null;const C=_/R,z=S/R,B=1/R,$=b-C*D,oe=P-z*D,Y=W-C*k,ie=O-z*k,ce=q-C*L,se=U-z*L,fe=ce*ie-se*Y,_e=$*se-oe*ce,Ge=Y*oe-ie*$;if(r){if(fe<0||_e<0||Ge<0)return null}else if((fe<0||_e<0||Ge<0)&&(fe>0||_e>0||Ge>0))return null;const xe=fe+_e+Ge;if(xe===0)return null;const ge=B*(fe*D+_e*k+Ge*L);return(xe>0?ge<0:ge>0)?null:this.at(ge/xe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Hi extends cr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const v0=new _t,ts=new ox,_l=new So,_0=new V,xl=new V,yl=new V,Ml=new V,pf=new V,Sl=new V,x0=new V,wl=new V;class Je extends Bt{constructor(e=new Gt,n=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Sl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=a[l],d=s[l];f!==0&&(pf.fromBufferAttribute(d,e),o?Sl.addScaledVector(pf,f):Sl.addScaledVector(pf.sub(n),f))}n.add(Sl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(s),ts.copy(e.ray).recast(e.near),!(_l.containsPoint(ts.origin)===!1&&(ts.intersectSphere(_l,_0)===null||ts.origin.distanceToSquared(_0)>(e.far-e.near)**2))&&(v0.copy(s).invert(),ts.copy(e.ray).applyMatrix4(v0),!(i.boundingBox!==null&&ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ts)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,u=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,y=u.length;v<y;v++){const g=u[v],h=o[g.materialIndex],p=Math.max(g.start,m.start),x=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let M=p,w=x;M<w;M+=3){const E=a.getX(M),_=a.getX(M+1),S=a.getX(M+2);r=El(this,h,e,i,c,f,d,E,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const v=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let g=v,h=y;g<h;g+=3){const p=a.getX(g),x=a.getX(g+1),M=a.getX(g+2);r=El(this,o,e,i,c,f,d,p,x,M),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,y=u.length;v<y;v++){const g=u[v],h=o[g.materialIndex],p=Math.max(g.start,m.start),x=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let M=p,w=x;M<w;M+=3){const E=M,_=M+1,S=M+2;r=El(this,h,e,i,c,f,d,E,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const v=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let g=v,h=y;g<h;g+=3){const p=g,x=g+1,M=g+2;r=El(this,o,e,i,c,f,d,p,x,M),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function gS(t,e,n,i,r,s,o,a){let l;if(e.side===Sn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===xs,a),l===null)return null;wl.copy(a),wl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(wl);return c<n.near||c>n.far?null:{distance:c,point:wl.clone(),object:t}}function El(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,xl),t.getVertexPosition(l,yl),t.getVertexPosition(c,Ml);const f=gS(t,e,n,i,xl,yl,Ml,x0);if(f){const d=new V;Si.getBarycoord(x0,xl,yl,Ml,d),r&&(f.uv=Si.getInterpolatedAttribute(r,a,l,c,d,new Be)),s&&(f.uv1=Si.getInterpolatedAttribute(s,a,l,c,d,new Be)),o&&(f.normal=Si.getInterpolatedAttribute(o,a,l,c,d,new V),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new V,materialIndex:0};Si.getNormal(xl,yl,Ml,u.normal),f.face=u,f.barycoord=d}return f}class ax extends wn{constructor(e=null,n=1,i=1,r,s,o,a,l,c=an,f=an,d,u){super(null,o,a,l,c,f,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class y0 extends En{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Us=new _t,M0=new _t,Tl=[],S0=new Kr,vS=new _t,ko=new Je,Bo=new So;class mf extends Je{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new y0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,vS)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Kr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Us),S0.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(S0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new So),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Us),Bo.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Bo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(i),e.ray.intersectsSphere(Bo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Us),M0.multiplyMatrices(i,Us),ko.matrixWorld=M0,ko.raycast(e,Tl);for(let o=0,a=Tl.length;o<a;o++){const l=Tl[o];l.instanceId=s,l.object=this,n.push(l)}Tl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new y0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ax(new Float32Array(r*this.count),r,this.count,_p,wi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ns=new So,_S=new Be(.5,.5),Al=new V;class Ia{constructor(e=new Mr,n=new Mr,i=new Mr,r=new Mr,s=new Mr,o=new Mr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ei,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],d=s[5],u=s[6],m=s[7],v=s[8],y=s[9],g=s[10],h=s[11],p=s[12],x=s[13],M=s[14],w=s[15];if(r[0].setComponents(c-o,m-f,h-v,w-p).normalize(),r[1].setComponents(c+o,m+f,h+v,w+p).normalize(),r[2].setComponents(c+a,m+d,h+y,w+x).normalize(),r[3].setComponents(c-a,m-d,h-y,w-x).normalize(),i)r[4].setComponents(l,u,g,M).normalize(),r[5].setComponents(c-l,m-u,h-g,w-M).normalize();else if(r[4].setComponents(c-l,m-u,h-g,w-M).normalize(),n===Ei)r[5].setComponents(c+l,m+u,h+g,w+M).normalize();else if(n===La)r[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);const n=_S.distanceTo(e.center);return ns.radius=.7071067811865476+n,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Al.x=r.normal.x>0?e.max.x:e.min.x,Al.y=r.normal.y>0?e.max.y:e.min.y,Al.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Al)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const w0=new _t;class Ap{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];w0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ia),i[r].setFromProjectionMatrix(w0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Ia),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Ap().copy(this)}}class xS extends cr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const E0=new _t,ad=new ox,bl=new So,Rl=new V;class yS extends Bt{constructor(e=new Gt,n=new xS){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(r),bl.radius+=s,e.ray.intersectsSphere(bl)===!1)return;E0.copy(r).invert(),ad.copy(e.ray).applyMatrix4(E0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let v=u,y=m;v<y;v++){const g=c.getX(v);Rl.fromBufferAttribute(d,g),T0(Rl,g,l,r,e,n,this)}}else{const u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=u,y=m;v<y;v++)Rl.fromBufferAttribute(d,v),T0(Rl,v,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function T0(t,e,n,i,r,s,o){const a=ad.distanceSqToPoint(t);if(a<n){const l=new V;ad.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class lx extends wn{constructor(e=[],n=ho,i,r,s,o,a,l,c,f){super(e,n,i,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class MS extends wn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class go extends wn{constructor(e,n,i=Vi,r,s,o,a=an,l=an,c,f=Vr,d=1){if(f!==Vr&&f!==Cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:d};super(u,r,s,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class cx extends go{constructor(e,n=Vi,i=ho,r,s,o=an,a=an,l,c=Vr){const f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,n,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ux extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Pn extends Gt{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],f=[],d=[];let u=0,m=0;v("z","y","x",-1,-1,i,n,e,o,s,0),v("z","y","x",1,-1,i,n,-e,o,s,1),v("x","z","y",1,1,e,i,n,r,o,2),v("x","z","y",1,-1,e,i,-n,r,o,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function v(y,g,h,p,x,M,w,E,_,S,R){const b=M/_,P=w/S,D=M/2,W=w/2,O=E/2,k=_+1,q=S+1;let U=0,L=0;const C=new V;for(let z=0;z<q;z++){const B=z*P-W;for(let $=0;$<k;$++){const oe=$*b-D;C[y]=oe*p,C[g]=B*x,C[h]=O,c.push(C.x,C.y,C.z),C[y]=0,C[g]=0,C[h]=E>0?1:-1,f.push(C.x,C.y,C.z),d.push($/_),d.push(1-z/S),U+=1}}for(let z=0;z<S;z++)for(let B=0;B<_;B++){const $=u+B+k*z,oe=u+B+k*(z+1),Y=u+(B+1)+k*(z+1),ie=u+(B+1)+k*z;l.push($,oe,ie),l.push(oe,Y,ie),L+=6}a.addGroup(m,L,R),m+=L,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class zi extends Gt{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],f=n/2,d=Math.PI/2*e,u=n,m=2*d+u,v=i*2+s,y=r+1,g=new V,h=new V;for(let p=0;p<=v;p++){let x=0,M=0,w=0,E=0;if(p<=i){const R=p/i,b=R*Math.PI/2;M=-f-e*Math.cos(b),w=e*Math.sin(b),E=-e*Math.cos(b),x=R*d}else if(p<=i+s){const R=(p-i)/s;M=-f+R*n,w=e,E=0,x=d+R*u}else{const R=(p-i-s)/i,b=R*Math.PI/2;M=f+e*Math.sin(b),w=e*Math.cos(b),E=e*Math.sin(b),x=d+u+R*d}const _=Math.max(0,Math.min(1,x/m));let S=0;p===0?S=.5/r:p===v&&(S=-.5/r);for(let R=0;R<=r;R++){const b=R/r,P=b*Math.PI*2,D=Math.sin(P),W=Math.cos(P);h.x=-w*W,h.y=M,h.z=w*D,a.push(h.x,h.y,h.z),g.set(-w*W,E,w*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(b+S,_)}if(p>0){const R=(p-1)*y;for(let b=0;b<r;b++){const P=R+b,D=R+b+1,W=p*y+b,O=p*y+b+1;o.push(P,D,W),o.push(D,O,W)}}}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class wo extends Gt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],c=new V,f=new Be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=n;d++,u+=3){const m=i+d/n*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[u]/e+1)/2,f.y=(o[u+1]/e+1)/2,l.push(f.x,f.y)}for(let d=1;d<=n;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class $e extends Gt{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],d=[],u=[],m=[];let v=0;const y=[],g=i/2;let h=0;p(),o===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(m,2));function p(){const M=new V,w=new V;let E=0;const _=(n-e)/i;for(let S=0;S<=s;S++){const R=[],b=S/s,P=b*(n-e)+e;for(let D=0;D<=r;D++){const W=D/r,O=W*l+a,k=Math.sin(O),q=Math.cos(O);w.x=P*k,w.y=-b*i+g,w.z=P*q,d.push(w.x,w.y,w.z),M.set(k,_,q).normalize(),u.push(M.x,M.y,M.z),m.push(W,1-b),R.push(v++)}y.push(R)}for(let S=0;S<r;S++)for(let R=0;R<s;R++){const b=y[R][S],P=y[R+1][S],D=y[R+1][S+1],W=y[R][S+1];(e>0||R!==0)&&(f.push(b,P,W),E+=3),(n>0||R!==s-1)&&(f.push(P,D,W),E+=3)}c.addGroup(h,E,0),h+=E}function x(M){const w=v,E=new Be,_=new V;let S=0;const R=M===!0?e:n,b=M===!0?1:-1;for(let D=1;D<=r;D++)d.push(0,g*b,0),u.push(0,b,0),m.push(.5,.5),v++;const P=v;for(let D=0;D<=r;D++){const O=D/r*l+a,k=Math.cos(O),q=Math.sin(O);_.x=R*q,_.y=g*b,_.z=R*k,d.push(_.x,_.y,_.z),u.push(0,b,0),E.x=k*.5+.5,E.y=q*.5*b+.5,m.push(E.x,E.y),v++}for(let D=0;D<r;D++){const W=w+D,O=P+D;M===!0?f.push(O,O+1,W):f.push(O+1,O,W),S+=3}c.addGroup(h,S,M===!0?1:2),h+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $e(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Da extends $e{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Da(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bp extends Gt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),f(),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(s.slice(),3)),this.setAttribute("uv",new at(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(p){const x=new V,M=new V,w=new V;for(let E=0;E<n.length;E+=3)m(n[E+0],x),m(n[E+1],M),m(n[E+2],w),l(x,M,w,p)}function l(p,x,M,w){const E=w+1,_=[];for(let S=0;S<=E;S++){_[S]=[];const R=p.clone().lerp(M,S/E),b=x.clone().lerp(M,S/E),P=E-S;for(let D=0;D<=P;D++)D===0&&S===E?_[S][D]=R:_[S][D]=R.clone().lerp(b,D/P)}for(let S=0;S<E;S++)for(let R=0;R<2*(E-S)-1;R++){const b=Math.floor(R/2);R%2===0?(u(_[S][b+1]),u(_[S+1][b]),u(_[S][b])):(u(_[S][b+1]),u(_[S+1][b+1]),u(_[S+1][b]))}}function c(p){const x=new V;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(p),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function f(){const p=new V;for(let x=0;x<s.length;x+=3){p.x=s[x+0],p.y=s[x+1],p.z=s[x+2];const M=g(p)/2/Math.PI+.5,w=h(p)/Math.PI+.5;o.push(M,1-w)}v(),d()}function d(){for(let p=0;p<o.length;p+=6){const x=o[p+0],M=o[p+2],w=o[p+4],E=Math.max(x,M,w),_=Math.min(x,M,w);E>.9&&_<.1&&(x<.2&&(o[p+0]+=1),M<.2&&(o[p+2]+=1),w<.2&&(o[p+4]+=1))}}function u(p){s.push(p.x,p.y,p.z)}function m(p,x){const M=p*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function v(){const p=new V,x=new V,M=new V,w=new V,E=new Be,_=new Be,S=new Be;for(let R=0,b=0;R<s.length;R+=9,b+=6){p.set(s[R+0],s[R+1],s[R+2]),x.set(s[R+3],s[R+4],s[R+5]),M.set(s[R+6],s[R+7],s[R+8]),E.set(o[b+0],o[b+1]),_.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),w.copy(p).add(x).add(M).divideScalar(3);const P=g(w);y(E,b+0,p,P),y(_,b+2,x,P),y(S,b+4,M,P)}}function y(p,x,M,w){w<0&&p.x===1&&(o[x]=p.x-1),M.x===0&&M.z===0&&(o[x]=w/2/Math.PI+.5)}function g(p){return Math.atan2(p.z,-p.x)}function h(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bp(e.vertices,e.indices,e.radius,e.detail)}}class Wc extends bp{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Wc(e.radius,e.detail)}}class Zr extends Gt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,f=l+1,d=e/a,u=n/l,m=[],v=[],y=[],g=[];for(let h=0;h<f;h++){const p=h*u-o;for(let x=0;x<c;x++){const M=x*d-s;v.push(M,-p,0),y.push(0,0,1),g.push(x/a),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let p=0;p<a;p++){const x=p+c*h,M=p+c*(h+1),w=p+1+c*(h+1),E=p+1+c*h;m.push(x,M,E),m.push(M,w,E)}this.setIndex(m),this.setAttribute("position",new at(v,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.width,e.height,e.widthSegments,e.heightSegments)}}class qt extends Gt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const f=[],d=new V,u=new V,m=[],v=[],y=[],g=[];for(let h=0;h<=i;h++){const p=[],x=h/i,M=o+x*a,w=e*Math.cos(M),E=Math.sqrt(e*e-w*w);let _=0;h===0&&o===0?_=.5/n:h===i&&l===Math.PI&&(_=-.5/n);for(let S=0;S<=n;S++){const R=S/n,b=r+R*s;d.x=-E*Math.cos(b),d.y=w,d.z=E*Math.sin(b),v.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),g.push(R+_,1-x),p.push(c++)}f.push(p)}for(let h=0;h<i;h++)for(let p=0;p<n;p++){const x=f[h][p+1],M=f[h][p],w=f[h+1][p],E=f[h+1][p+1];(h!==0||o>0)&&m.push(x,M,E),(h!==i-1||l<Math.PI)&&m.push(M,w,E)}this.setIndex(m),this.setAttribute("position",new at(v,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Hn extends Gt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],f=[],d=[],u=new V,m=new V,v=new V;for(let y=0;y<=i;y++){const g=o+y/i*a;for(let h=0;h<=r;h++){const p=h/r*s;m.x=(e+n*Math.cos(g))*Math.cos(p),m.y=(e+n*Math.cos(g))*Math.sin(p),m.z=n*Math.sin(g),c.push(m.x,m.y,m.z),u.x=e*Math.cos(p),u.y=e*Math.sin(p),v.subVectors(m,u).normalize(),f.push(v.x,v.y,v.z),d.push(h/r),d.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=r;g++){const h=(r+1)*y+g-1,p=(r+1)*(y-1)+g-1,x=(r+1)*(y-1)+g,M=(r+1)*y+g;l.push(h,p,M),l.push(p,x,M)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function vo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(A0(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(A0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Rn(t){const e={};for(let n=0;n<t.length;n++){const i=vo(t[n]);for(const r in i)e[r]=i[r]}return e}function A0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function SS(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function fx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const Na={clone:vo,merge:Rn};var wS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ES=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends cr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wS,this.fragmentShader=ES,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=SS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(r.value);break;case"v2":this.uniforms[i].value=new Be().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(r.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class hx extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class It extends cr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class TS extends cr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ke(16777215),this.specular=new ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=hu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class b0 extends cr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ke(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class AS extends cr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=hu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bS extends cr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=N1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class RS extends cr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ha extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class dx extends Ha{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const gf=new _t,R0=new V,C0=new V;class Rp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ia,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;R0.setFromMatrixPosition(e.matrixWorld),n.position.copy(R0),C0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(C0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===La||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),n.multiply(gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Cl=new V,Pl=new $r,Li=new V;class px extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cl,Pl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Li.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Cl,Pl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const gr=new V,P0=new Be,L0=new Be;class kn extends px{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Vc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Yu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vc*2*Math.atan(Math.tan(Yu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,n){return this.getViewBounds(e,P0,L0),n.subVectors(L0,P0)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Yu*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class CS extends Rp{constructor(){super(new kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,i=Vc*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||n.far;(i!==n.fov||r!==n.aspect||s!==n.far)&&(n.fov=i,n.aspect=r,n.far=s,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class PS extends Ha{constructor(e,n,i=0,r=Math.PI/3,s=0,o=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new CS}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class LS extends Rp{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}}class mx extends Ha{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new LS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Cp extends px{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class IS extends Rp{constructor(){super(new Cp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ld extends Ha{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new IS}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Fs=-90,Os=1;class cd extends Bt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new kn(Fs,Os,e,n);r.layers=this.layers,this.add(r);const s=new kn(Fs,Os,e,n);s.layers=this.layers,this.add(s);const o=new kn(Fs,Os,e,n);o.layers=this.layers,this.add(o);const a=new kn(Fs,Os,e,n);a.layers=this.layers,this.add(a);const l=new kn(Fs,Os,e,n);l.layers=this.layers,this.add(l);const c=new kn(Fs,Os,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===La)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(d,u,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class DS extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class NS{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=US.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function US(){this._document.hidden===!1&&this.reset()}function I0(t,e,n,i){const r=FS(i);switch(n){case K_:return t*e;case _p:return t*e/r.components*r.byteLength;case xp:return t*e/r.components*r.byteLength;case ys:return t*e*2/r.components*r.byteLength;case yp:return t*e*2/r.components*r.byteLength;case Z_:return t*e*3/r.components*r.byteLength;case ki:return t*e*4/r.components*r.byteLength;case Mp:return t*e*4/r.components*r.byteLength;case oc:case ac:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case lc:case cc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ih:case Nh:return Math.max(t,16)*Math.max(e,8)/4;case Lh:case Dh:return Math.max(t,8)*Math.max(e,8)/2;case Uh:case Fh:case zh:case kh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Oh:case zc:case Bh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case qh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case $h:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Kh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Jh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case jh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case ed:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case td:case nd:case id:return Math.ceil(t/4)*Math.ceil(e/4)*16;case rd:case sd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case kc:case od:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function FS(t){switch(t){case Qn:case X_:return{byteLength:1,components:1};case Pa:case Y_:case Dn:return{byteLength:2,components:1};case gp:case vp:return{byteLength:2,components:4};case Vi:case mp:case wi:return{byteLength:4,components:1};case q_:case $_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lp}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gx(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function OS(t){const e=new WeakMap;function n(a,l){const c=a.array,f=a.usage,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),a.onUploadCallback();let m;if(c instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=t.SHORT;else if(c instanceof Uint32Array)m=t.UNSIGNED_INT;else if(c instanceof Int32Array)m=t.INT;else if(c instanceof Int8Array)m=t.BYTE;else if(c instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const f=l.array,d=l.updateRanges;if(t.bindBuffer(c,a),d.length===0)t.bufferSubData(c,0,f);else{d.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<d.length;m++){const v=d[u],y=d[m];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++u,d[u]=y)}d.length=u+1;for(let m=0,v=d.length;m<v;m++){const y=d[m];t.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var zS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,BS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,GS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,VS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,XS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YS=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,qS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$S=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,KS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ZS=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,QS=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,JS=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,jS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ew=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ow=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,aw=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lw=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,cw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dw="gl_FragColor = linearToOutputTexel( gl_FragColor );",pw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,gw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vw=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,_w=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ww=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ew=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Aw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bw=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Cw=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dw=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Uw=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fw=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ow=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kw=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Bw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ww=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,qw=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$w=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qw=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jw=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,eE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,iE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,oE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,aE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,dE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_E=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,yE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ME=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,SE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,wE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,EE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,TE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,AE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,bE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,RE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,PE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,LE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,IE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,DE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,NE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,UE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,FE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const OE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BE=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,WE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,XE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,YE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,qE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$E=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ZE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,QE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,JE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,nT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,rT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,lT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,hT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:zS,alphahash_pars_fragment:kS,alphamap_fragment:BS,alphamap_pars_fragment:GS,alphatest_fragment:HS,alphatest_pars_fragment:VS,aomap_fragment:WS,aomap_pars_fragment:XS,batching_pars_vertex:YS,batching_vertex:qS,begin_vertex:$S,beginnormal_vertex:KS,bsdfs:ZS,iridescence_fragment:QS,bumpmap_pars_fragment:JS,clipping_planes_fragment:jS,clipping_planes_pars_fragment:ew,clipping_planes_pars_vertex:tw,clipping_planes_vertex:nw,color_fragment:iw,color_pars_fragment:rw,color_pars_vertex:sw,color_vertex:ow,common:aw,defaultnormal_vertex:lw,displacementmap_pars_vertex:cw,displacementmap_vertex:uw,emissivemap_fragment:fw,emissivemap_pars_fragment:hw,colorspace_fragment:dw,colorspace_pars_fragment:pw,envmap_fragment:mw,envmap_common_pars_fragment:gw,envmap_pars_fragment:vw,envmap_pars_vertex:_w,envmap_physical_pars_fragment:Cw,envmap_vertex:xw,fog_vertex:yw,fog_pars_vertex:Mw,fog_fragment:Sw,fog_pars_fragment:ww,gradientmap_pars_fragment:Ew,lightmap_pars_fragment:Tw,lights_lambert_fragment:Aw,lights_lambert_pars_fragment:bw,lights_pars_begin:Rw,lights_toon_fragment:Pw,lights_toon_pars_fragment:Lw,lights_phong_fragment:Iw,lights_phong_pars_fragment:Dw,lights_physical_fragment:Nw,lights_physical_pars_fragment:Uw,lights_fragment_begin:Fw,lights_fragment_maps:Ow,lights_fragment_end:zw,lightprobes_pars_fragment:kw,logdepthbuf_fragment:Bw,logdepthbuf_pars_fragment:Gw,logdepthbuf_pars_vertex:Hw,logdepthbuf_vertex:Vw,map_fragment:Ww,map_pars_fragment:Xw,map_particle_fragment:Yw,map_particle_pars_fragment:qw,metalnessmap_fragment:$w,metalnessmap_pars_fragment:Kw,morphinstance_vertex:Zw,morphcolor_vertex:Qw,morphnormal_vertex:Jw,morphtarget_pars_vertex:jw,morphtarget_vertex:eE,normal_fragment_begin:tE,normal_fragment_maps:nE,normal_pars_fragment:iE,normal_pars_vertex:rE,normal_vertex:sE,normalmap_pars_fragment:oE,clearcoat_normal_fragment_begin:aE,clearcoat_normal_fragment_maps:lE,clearcoat_pars_fragment:cE,iridescence_pars_fragment:uE,opaque_fragment:fE,packing:hE,premultiplied_alpha_fragment:dE,project_vertex:pE,dithering_fragment:mE,dithering_pars_fragment:gE,roughnessmap_fragment:vE,roughnessmap_pars_fragment:_E,shadowmap_pars_fragment:xE,shadowmap_pars_vertex:yE,shadowmap_vertex:ME,shadowmask_pars_fragment:SE,skinbase_vertex:wE,skinning_pars_vertex:EE,skinning_vertex:TE,skinnormal_vertex:AE,specularmap_fragment:bE,specularmap_pars_fragment:RE,tonemapping_fragment:CE,tonemapping_pars_fragment:PE,transmission_fragment:LE,transmission_pars_fragment:IE,uv_pars_fragment:DE,uv_pars_vertex:NE,uv_vertex:UE,worldpos_vertex:FE,background_vert:OE,background_frag:zE,backgroundCube_vert:kE,backgroundCube_frag:BE,cube_vert:GE,cube_frag:HE,depth_vert:VE,depth_frag:WE,distance_vert:XE,distance_frag:YE,equirect_vert:qE,equirect_frag:$E,linedashed_vert:KE,linedashed_frag:ZE,meshbasic_vert:QE,meshbasic_frag:JE,meshlambert_vert:jE,meshlambert_frag:eT,meshmatcap_vert:tT,meshmatcap_frag:nT,meshnormal_vert:iT,meshnormal_frag:rT,meshphong_vert:sT,meshphong_frag:oT,meshphysical_vert:aT,meshphysical_frag:lT,meshtoon_vert:cT,meshtoon_frag:uT,points_vert:fT,points_frag:hT,shadow_vert:dT,shadow_frag:pT,sprite_vert:mT,sprite_frag:gT},Ce={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Fi={basic:{uniforms:Rn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Rn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Rn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Rn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Rn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new ke(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Rn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Rn([Ce.points,Ce.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Rn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Rn([Ce.common,Ce.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Rn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Rn([Ce.sprite,Ce.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Rn([Ce.common,Ce.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Rn([Ce.lights,Ce.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Fi.physical={uniforms:Rn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const Ll={r:0,b:0,g:0},vT=new _t,vx=new Ye;vx.set(-1,0,0,0,1,0,0,0,1);function _T(t,e,n,i,r,s){const o=new ke(0);let a=r===!0?0:1,l,c,f=null,d=0,u=null;function m(p){let x=p.isScene===!0?p.background:null;if(x&&x.isTexture){const M=p.backgroundBlurriness>0;x=e.get(x,M)}return x}function v(p){let x=!1;const M=m(p);M===null?g(o,a):M&&M.isColor&&(g(M,1),x=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(p,x){const M=m(x);M&&M.isCubeTexture?(c===void 0&&(c=new Je(new Pn(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:vo(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vT.makeRotationFromEuler(x.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vx),c.material.toneMapped=rt.getTransfer(M.colorSpace)!==pt,(f!==M||d!==M.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,u=t.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Je(new Zr(2,2),new Ln({name:"BackgroundMaterial",uniforms:vo(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=rt.getTransfer(M.colorSpace)!==pt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,f=M,d=M.version,u=t.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function g(p,x){p.getRGB(Ll,fx(t)),n.buffers.color.setClear(Ll.r,Ll.g,Ll.b,x,s)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,x=1){o.set(p),a=x,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(p){a=p,g(o,a)},render:v,addToRenderList:y,dispose:h}}function xT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(P,D,W,O,k){let q=!1;const U=d(P,O,W,D);s!==U&&(s=U,c(s.object)),q=m(P,O,W,k),q&&v(P,O,W,k),k!==null&&e.update(k,t.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,M(P,D,W,O),k!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return t.createVertexArray()}function c(P){return t.bindVertexArray(P)}function f(P){return t.deleteVertexArray(P)}function d(P,D,W,O){const k=O.wireframe===!0;let q=i[D.id];q===void 0&&(q={},i[D.id]=q);const U=P.isInstancedMesh===!0?P.id:0;let L=q[U];L===void 0&&(L={},q[U]=L);let C=L[W.id];C===void 0&&(C={},L[W.id]=C);let z=C[k];return z===void 0&&(z=u(l()),C[k]=z),z}function u(P){const D=[],W=[],O=[];for(let k=0;k<n;k++)D[k]=0,W[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:W,attributeDivisors:O,object:P,attributes:{},index:null}}function m(P,D,W,O){const k=s.attributes,q=D.attributes;let U=0;const L=W.getAttributes();for(const C in L)if(L[C].location>=0){const B=k[C];let $=q[C];if($===void 0&&(C==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),C==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),B===void 0||B.attribute!==$||$&&B.data!==$.data)return!0;U++}return s.attributesNum!==U||s.index!==O}function v(P,D,W,O){const k={},q=D.attributes;let U=0;const L=W.getAttributes();for(const C in L)if(L[C].location>=0){let B=q[C];B===void 0&&(C==="instanceMatrix"&&P.instanceMatrix&&(B=P.instanceMatrix),C==="instanceColor"&&P.instanceColor&&(B=P.instanceColor));const $={};$.attribute=B,B&&B.data&&($.data=B.data),k[C]=$,U++}s.attributes=k,s.attributesNum=U,s.index=O}function y(){const P=s.newAttributes;for(let D=0,W=P.length;D<W;D++)P[D]=0}function g(P){h(P,0)}function h(P,D){const W=s.newAttributes,O=s.enabledAttributes,k=s.attributeDivisors;W[P]=1,O[P]===0&&(t.enableVertexAttribArray(P),O[P]=1),k[P]!==D&&(t.vertexAttribDivisor(P,D),k[P]=D)}function p(){const P=s.newAttributes,D=s.enabledAttributes;for(let W=0,O=D.length;W<O;W++)D[W]!==P[W]&&(t.disableVertexAttribArray(W),D[W]=0)}function x(P,D,W,O,k,q,U){U===!0?t.vertexAttribIPointer(P,D,W,k,q):t.vertexAttribPointer(P,D,W,O,k,q)}function M(P,D,W,O){y();const k=O.attributes,q=W.getAttributes(),U=D.defaultAttributeValues;for(const L in q){const C=q[L];if(C.location>=0){let z=k[L];if(z===void 0&&(L==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),L==="instanceColor"&&P.instanceColor&&(z=P.instanceColor)),z!==void 0){const B=z.normalized,$=z.itemSize,oe=e.get(z);if(oe===void 0)continue;const Y=oe.buffer,ie=oe.type,ce=oe.bytesPerElement,se=ie===t.INT||ie===t.UNSIGNED_INT||z.gpuType===mp;if(z.isInterleavedBufferAttribute){const fe=z.data,_e=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Ge=z.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let xe=0;xe<C.locationSize;xe++)h(C.location+xe,fe.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let xe=0;xe<C.locationSize;xe++)g(C.location+xe);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let xe=0;xe<C.locationSize;xe++)x(C.location+xe,$/C.locationSize,ie,B,_e*ce,(Ge+$/C.locationSize*xe)*ce,se)}else{if(z.isInstancedBufferAttribute){for(let fe=0;fe<C.locationSize;fe++)h(C.location+fe,z.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let fe=0;fe<C.locationSize;fe++)g(C.location+fe);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let fe=0;fe<C.locationSize;fe++)x(C.location+fe,$/C.locationSize,ie,B,$*ce,$/C.locationSize*fe*ce,se)}}else if(U!==void 0){const B=U[L];if(B!==void 0)switch(B.length){case 2:t.vertexAttrib2fv(C.location,B);break;case 3:t.vertexAttrib3fv(C.location,B);break;case 4:t.vertexAttrib4fv(C.location,B);break;default:t.vertexAttrib1fv(C.location,B)}}}}p()}function w(){R();for(const P in i){const D=i[P];for(const W in D){const O=D[W];for(const k in O){const q=O[k];for(const U in q)f(q[U].object),delete q[U];delete O[k]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;const D=i[P.id];for(const W in D){const O=D[W];for(const k in O){const q=O[k];for(const U in q)f(q[U].object),delete q[U];delete O[k]}}delete i[P.id]}function _(P){for(const D in i){const W=i[D];for(const O in W){const k=W[O];if(k[P.id]===void 0)continue;const q=k[P.id];for(const U in q)f(q[U].object),delete q[U];delete k[P.id]}}}function S(P){for(const D in i){const W=i[D],O=P.isInstancedMesh===!0?P.id:0,k=W[O];if(k!==void 0){for(const q in k){const U=k[q];for(const L in U)f(U[L].object),delete U[L];delete k[q]}delete W[O],Object.keys(W).length===0&&delete i[D]}}}function R(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:p}}function yT(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,f){f!==0&&(t.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let m=0;m<f;m++)u+=c[m];n.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function MT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==ki&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Qn&&_!==wi&&!S&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const f=l(c);f!==c&&(Xe("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),p=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:p,maxVaryings:x,maxFragmentUniforms:M,maxSamples:w,samples:E}}function ST(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Mr,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const m=d.length!==0||u||i!==0||r;return r=u,i=d.length,m},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){n=f(d,u,0)},this.setState=function(d,u,m){const v=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,h=t.get(d);if(!r||v===null||v.length===0||s&&!g)s?f(null):c();else{const p=s?0:i,x=p*4;let M=h.clippingState||null;l.value=M,M=f(v,u,x,m);for(let w=0;w!==x;++w)M[w]=n[w];h.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=p}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,m,v){const y=d!==null?d.length:0;let g=null;if(y!==0){if(g=l.value,v!==!0||g===null){const h=m+y*4,p=u.matrixWorldInverse;a.getNormalMatrix(p),(g===null||g.length<h)&&(g=new Float32Array(h));for(let x=0,M=m;x!==y;++x,M+=4)o.copy(d[x]).applyMatrix4(p,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}class Pp extends Nn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new lx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Pn(5,5,5),s=new Ln({name:"CubemapFromEquirect",uniforms:vo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:ds});s.uniforms.tEquirect.value=n;const o=new Je(r,s),a=n.minFilter;return n.minFilter===Rr&&(n.minFilter=Gn),new cd(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const D0=256,wT=3,ET=20,_x=256,xx=16,TT=3,AT=new V,bT=new ke;class Ua{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cd(1,10,null),this._boxMesh=new Je(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=AT}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(bT));const g=new cd(i,r,f);return g.position.copy(a),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=v,e.background=y,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(D0,$1(e))}_fromTexture(e,n){e.mapping===ho||e.mapping===Ra?this._setSize(e.image.length===0?D0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=N0(e,!1,!1),i=Math.log2(e)-wT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=N0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===ho||e.mapping===Ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=F0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=U0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=RT(),this._integrationMaterial=CT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/xx);for(let o=0;o<=i;o++){const a=Ua.lodToRoughness(o,i);if(o>i-TT)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(_x*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=PT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function N0(t,e,n){return new Pp(t,{minFilter:Rr,generateMipmaps:e,type:Dn,colorSpace:Bc,depthBuffer:n})}function Va(t,e,n){return new Ln({name:t,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:n,side:Sn,blending:ds,depthTest:!1,depthWrite:!1})}function RT(){return Va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_x}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function CT(){return Va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function PT(){return Va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ET}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function U0(){return Va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function F0(){return Va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function LT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(u,m=!1){return u==null?null:m?o(u):s(u)}function s(u){if(u&&u.isTexture){const m=u.mapping;if(m===Hu||m===Vu)if(e.has(u)){const v=e.get(u).texture;return a(v,u.mapping)}else{const v=u.image;if(v&&v.height>0){const y=new Pp(v.height);return y.fromEquirectangularTexture(t,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const m=u.mapping,v=m===Hu||m===Vu,y=m===ho||m===Ra;if(v||y){let g=n.get(u);const h=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new Ua(t)),g=v?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{const p=u.image;return v&&p&&p.height>0||y&&p&&l(p)?(i===null&&(i=new Ua(t)),g=v?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function a(u,m){return m===Hu?u.mapping=ho:m===Vu&&(u.mapping=Ra),u}function l(u){let m=0;const v=6;for(let y=0;y<v;y++)u[y]!==void 0&&m++;return m===v}function c(u){const m=u.target;m.removeEventListener("dispose",c);const v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function f(u){const m=u.target;m.removeEventListener("dispose",f);const v=n.get(m);v!==void 0&&(n.delete(m),v.dispose())}function d(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function IT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&fc("WebGLRenderer: "+i+" extension not supported."),r}}}function DT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function a(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",a),delete r[v.id],o.unregister(v);const y=s.get(v);y&&(e.remove(y),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function c(v,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),n.memory.geometries++),y}function f(v){const y=v.attributes;for(const g in y)e.update(y[g],t.ARRAY_BUFFER)}function d(v){const y=v.index,g=v.attributes.position;let h=0;if(g===void 0)return;const p=y!==null?y.array.length:g.array.length/3-1,x=g.count>=65535?sx:rx,M=new x(Math.ceil(p/3)*6,1),w=M.array;if(y!==null){const _=y.array;h=y.version;for(let S=0,R=0;S<p;S+=3){const b=_[S+0],P=_[S+1],D=_[S+2];w[R++]=b,w[R++]=P,w[R++]=P,w[R++]=D,w[R++]=D,w[R++]=b}}else{h=g.version;for(let _=0,S=0;_<p;_+=3){const R=_+0,b=_+1,P=_+2;w[S++]=R,w[S++]=b,w[S++]=b,w[S++]=P,w[S++]=P,w[S++]=R}}M.version=h;const E=s.get(v);E&&e.remove(E),s.set(v,M)}function u(v){const y=s.get(v);if(y){const g=v.index;g!==null&&y.version<g.version&&d(v)}else d(v);return s.get(v)}function m(){for(const v in r){const y=r[v].deref();y!==void 0&&l(y)}}return{get:c,update:f,getWireframeAttribute:u,dispose:m}}function NT(t,e,n){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,u){t.drawElements(i,u,s,d*o),n.update(u,i,1)}function c(d,u,m){m!==0&&(t.drawElementsInstanced(i,u,s,d*o,m),n.update(u,i,m))}function f(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,m);let y=0;for(let g=0;g<m;g++)y+=u[g];n.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function UT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function FT(t,e,n){const i=new WeakMap,r=new Dt;function s(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var m=b;u!==void 0&&u.texture.dispose();const v=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;v===!0&&(M=1),y===!0&&(M=2),g===!0&&(M=3);let w=a.attributes.position.count*M,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*E*4*d),S=new tx(_,w,E,d);S.type=wi,S.needsUpdate=!0;const R=M*4;for(let P=0;P<d;P++){const D=h[P],W=p[P],O=x[P],k=w*E*4*P;for(let q=0;q<D.count;q++){const U=q*R;v===!0&&(r.fromBufferAttribute(D,q),_[k+U+0]=r.x,_[k+U+1]=r.y,_[k+U+2]=r.z,_[k+U+3]=0),y===!0&&(r.fromBufferAttribute(W,q),_[k+U+4]=r.x,_[k+U+5]=r.y,_[k+U+6]=r.z,_[k+U+7]=0),g===!0&&(r.fromBufferAttribute(O,q),_[k+U+8]=r.x,_[k+U+9]=r.y,_[k+U+10]=r.z,_[k+U+11]=O.itemSize===4?r.w:1)}}u={count:d,texture:S,size:new Be(w,E)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let v=0;for(let g=0;g<c.length;g++)v+=c[g];const y=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function OT(t,e,n,i,r){let s=new WeakMap;function o(c){const f=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){const m=c.skeleton;s.get(m)!==f&&(m.update(),s.set(m,f))}return u}function a(){s=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:o,dispose:a}}const zT={[cp]:"LINEAR_TONE_MAPPING",[up]:"REINHARD_TONE_MAPPING",[fp]:"CINEON_TONE_MAPPING",[du]:"ACES_FILMIC_TONE_MAPPING",[dp]:"AGX_TONE_MAPPING",[pp]:"NEUTRAL_TONE_MAPPING",[hp]:"CUSTOM_TONE_MAPPING"};function kT(t,e,n,i,r,s){const o=new Nn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const f=new Gt;f.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new at([0,2,0,0,2,0],2));const d=new hx({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Je(f,d),m=new Cp(-1,1,1,-1,0,1);let v=null,y=null,g=!1,h,p=null,x=[],M=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let _=0;_<x.length;_++){const S=x[_];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){x=w,M=x.length>0&&x[0].isRenderPass===!0;const E=o.width,_=o.height;x.length>0&&a===null&&(a=new Nn(E,_,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(E,_,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new go(E,_),s===!0&&(c.format=Cr,c.type=po)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<x.length;R++){const b=x[R];b.setSize&&b.setSize(E,_),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(w,E){if(g||w.toneMapping===nr&&x.length===0)return!1;if(p=E,E!==null){const _=E.width,S=E.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return M===!1&&w.setRenderTarget(o),h=w.toneMapping,w.toneMapping=nr,!0},this.hasRenderPass=function(){return M},this.end=function(w,E){w.toneMapping=h,g=!0;let _=o,S=a;for(let R=0;R<x.length;R++){const b=x[R];b.enabled!==!1&&(b.render(w,S,_,E),b.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(v!==w.outputColorSpace||y!==w.toneMapping){v=w.outputColorSpace,y=w.toneMapping,d.defines={},rt.getTransfer(v)===pt&&(d.defines.SRGB_TRANSFER="");const R=zT[y];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(p),w.render(u,m),p=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),d.dispose()}}const yx=new wn,Mx=new go(1,1),Sx=new cx(1),wx=new tx,Ex=new nS,Tx=new lx,O0=[],z0=[],k0=new Float32Array(16),B0=new Float32Array(9),G0=new Float32Array(4);function Eo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=O0[r];if(s===void 0&&(s=new Float32Array(r),O0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Zt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Qt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function pu(t,e){let n=z0[e];n===void 0&&(n=new Int32Array(e),z0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function BT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function GT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Zt(n,e))return;t.uniform2fv(this.addr,e),Qt(n,e)}}function HT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Zt(n,e))return;t.uniform3fv(this.addr,e),Qt(n,e)}}function VT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Zt(n,e))return;t.uniform4fv(this.addr,e),Qt(n,e)}}function WT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Zt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Qt(n,e)}else{if(Zt(n,i))return;G0.set(i),t.uniformMatrix2fv(this.addr,!1,G0),Qt(n,i)}}function XT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Zt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Qt(n,e)}else{if(Zt(n,i))return;B0.set(i),t.uniformMatrix3fv(this.addr,!1,B0),Qt(n,i)}}function YT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Zt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Qt(n,e)}else{if(Zt(n,i))return;k0.set(i),t.uniformMatrix4fv(this.addr,!1,k0),Qt(n,i)}}function qT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function $T(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Zt(n,e))return;t.uniform2iv(this.addr,e),Qt(n,e)}}function KT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Zt(n,e))return;t.uniform3iv(this.addr,e),Qt(n,e)}}function ZT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Zt(n,e))return;t.uniform4iv(this.addr,e),Qt(n,e)}}function QT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function JT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Zt(n,e))return;t.uniform2uiv(this.addr,e),Qt(n,e)}}function jT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Zt(n,e))return;t.uniform3uiv(this.addr,e),Qt(n,e)}}function e2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Zt(n,e))return;t.uniform4uiv(this.addr,e),Qt(n,e)}}function mu(t){return t.version===0&&(t.compareFunction=j_,t.needsUpdate=!0),t}function t2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=mu(Mx):s=yx,n.setTexture2D(e||s,r)}function n2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Ex,r)}function i2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=mu(Sx):s=Tx,n.setTextureCube(e||s,r)}function r2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||wx,r)}function s2(t){switch(t){case 5126:return BT;case 35664:return GT;case 35665:return HT;case 35666:return VT;case 35674:return WT;case 35675:return XT;case 35676:return YT;case 5124:case 35670:return qT;case 35667:case 35671:return $T;case 35668:case 35672:return KT;case 35669:case 35673:return ZT;case 5125:return QT;case 36294:return JT;case 36295:return jT;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return n2;case 35680:case 36300:case 36308:case 36293:return i2;case 36289:case 36303:case 36311:case 36292:return r2}}function o2(t,e){t.uniform1fv(this.addr,e)}function a2(t,e){const n=Eo(e,this.size,2);t.uniform2fv(this.addr,n)}function l2(t,e){const n=Eo(e,this.size,3);t.uniform3fv(this.addr,n)}function c2(t,e){const n=Eo(e,this.size,4);t.uniform4fv(this.addr,n)}function u2(t,e){const n=Eo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function f2(t,e){const n=Eo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function h2(t,e){const n=Eo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function d2(t,e){t.uniform1iv(this.addr,e)}function p2(t,e){t.uniform2iv(this.addr,e)}function m2(t,e){t.uniform3iv(this.addr,e)}function g2(t,e){t.uniform4iv(this.addr,e)}function v2(t,e){t.uniform1uiv(this.addr,e)}function _2(t,e){t.uniform2uiv(this.addr,e)}function x2(t,e){t.uniform3uiv(this.addr,e)}function y2(t,e){t.uniform4uiv(this.addr,e)}function M2(t,e,n){const i=this.cache,r=e.length,s=pu(n,r);Zt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=mu(Mx):o=yx;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function S2(t,e,n){const i=this.cache,r=e.length,s=pu(n,r);Zt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Ex,s[o])}function w2(t,e,n){const i=this.cache,r=e.length,s=pu(n,r);Zt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=mu(Sx):o=Tx;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function E2(t,e,n){const i=this.cache,r=e.length,s=pu(n,r);Zt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||wx,s[o])}function T2(t){switch(t){case 5126:return o2;case 35664:return a2;case 35665:return l2;case 35666:return c2;case 35674:return u2;case 35675:return f2;case 35676:return h2;case 5124:case 35670:return d2;case 35667:case 35671:return p2;case 35668:case 35672:return m2;case 35669:case 35673:return g2;case 5125:return v2;case 36294:return _2;case 36295:return x2;case 36296:return y2;case 35678:case 36198:case 36298:case 36306:case 35682:return M2;case 35679:case 36299:case 36307:return S2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return E2}}class A2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=s2(n.type)}}class b2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=T2(n.type)}}class R2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const vf=/(\w+)(\])?(\[|\.)?/g;function H0(t,e){t.seq.push(e),t.map[e.id]=e}function C2(t,e,n){const i=t.name,r=i.length;for(vf.lastIndex=0;;){const s=vf.exec(i),o=vf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){H0(n,c===void 0?new A2(a,t,e):new b2(a,t,e));break}else{let d=n.map[a];d===void 0&&(d=new R2(a),H0(n,d)),n=d}}}class hc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);C2(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function V0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const P2=37297;let L2=0;function I2(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const W0=new Ye;function D2(t){rt._getMatrix(W0,rt.workingColorSpace,t);const e=`mat3( ${W0.elements.map(n=>n.toFixed(4))} )`;switch(rt.getTransfer(t)){case Gc:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function X0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+I2(t.getShaderSource(e),a)}else return s}function N2(t,e){const n=D2(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const U2={[cp]:"Linear",[up]:"Reinhard",[fp]:"Cineon",[du]:"ACESFilmic",[dp]:"AgX",[pp]:"Neutral",[hp]:"Custom"};function F2(t,e){const n=U2[e];return n===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Il=new V;function O2(){rt.getLuminanceCoefficients(Il);const t=Il.x.toFixed(4),e=Il.y.toFixed(4),n=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z2(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function k2(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function B2(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Zo(t){return t!==""}function Y0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function q0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const G2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(t){return t.replace(G2,H2)}function H2(t,e){const n=Qe[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ud(n)}const V2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $0(t){return t.replace(V2,W2)}function W2(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function K0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const X2={[sc]:"SHADOWMAP_TYPE_PCF",[Ko]:"SHADOWMAP_TYPE_VSM"};function Y2(t){return X2[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const q2={[Ra]:"ENVMAP_MODE_REFRACTION"};function $2(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":q2[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const K2={[hu]:"ENVMAP_BLENDING_MULTIPLY",[L1]:"ENVMAP_BLENDING_MIX",[I1]:"ENVMAP_BLENDING_ADD"};function Z2(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":K2[t.combine]||"ENVMAP_BLENDING_NONE"}function Q2(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=Y2(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=$2(n),d=Z2(n),u=z2(n),m=k2(s),v=r.createProgram();let y,g,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Zo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Zo).join(`
`),g.length>0&&(g+=`
`)):(y=[K0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),g=[K0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==nr?"#define TONE_MAPPING":"",n.toneMapping!==nr?Qe.tonemapping_pars_fragment:"",n.toneMapping!==nr?F2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,N2("linearToOutputTexel",n.outputColorSpace),O2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Zo).join(`
`)),o=ud(o),o=Y0(o,n),o=q0(o,n),a=ud(a),a=Y0(a,n),a=q0(a,n),o=$0(o),a=$0(a),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",n.glslVersion===i0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===i0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const p=h+y+o,x=h+g+a,M=V0(r,r.VERTEX_SHADER,p),w=V0(r,r.FRAGMENT_SHADER,x);r.attachShader(v,M),r.attachShader(v,w),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(b){if(t.debug.checkShaderErrors){const P=r.getProgramInfoLog(v)||"",D=r.getShaderInfoLog(M)||"",W=r.getShaderInfoLog(w)||"",O=P.trim(),k=D.trim(),q=W.trim();let U=!0,L=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,M,w);else{const C=X0(r,M,"vertex"),z=X0(r,w,"fragment");dt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+O+`
`+C+`
`+z)}else O!==""?Xe("WebGLProgram: Program Info Log:",O):(k===""||q==="")&&(L=!1);L&&(b.diagnostics={runnable:U,programLog:O,vertexShader:{log:k,prefix:y},fragmentShader:{log:q,prefix:g}})}r.deleteShader(M),r.deleteShader(w),_=new hc(r,v),S=B2(r,v)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(v,P2)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=L2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=w,this}let J2=0;class j2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new eA(e),n.set(e,i)),i}}class eA{constructor(e){this.id=J2++,this.code=e,this.usedTimes=0}}function tA(t){return t===ys||t===zc||t===kc}function nA(t,e,n,i,r,s){const o=new nx,a=new j2,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,S,R,b,P,D){const W=b.fog,O=P.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||k,q),L=u[_.type];let C=i.precision;_.precision!==null&&(C=i.getMaxPrecision(_.precision),C!==_.precision&&Xe("WebGLProgram.getParameters:",_.precision,"not supported, using",C,"instead."));const z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,B=z!==void 0?z.length:0;let $=0;O.morphAttributes.position!==void 0&&($=1),O.morphAttributes.normal!==void 0&&($=2),O.morphAttributes.color!==void 0&&($=3);let oe,Y,ie,ce;if(L){const ue=Fi[L];oe=ue.vertexShader,Y=ue.fragmentShader}else{oe=_.vertexShader,Y=_.fragmentShader;const ue=a.getVertexShaderStage(_),Pe=a.getFragmentShaderStage(_);a.update(_,ue,Pe),ie=ue.id,ce=Pe.id}const se=t.getRenderTarget(),fe=t.state.buffers.depth.getReversed(),_e=P.isInstancedMesh===!0,Ge=P.isBatchedMesh===!0,xe=!!_.map,ge=!!_.matcap,ve=!!U,Ie=ve&&U.isPMREMTexture===!0,Ke=!!_.aoMap,ut=!!_.lightMap,We=!!_.bumpMap&&_.wireframe===!1,Ze=!!_.normalMap,hn=!!_.displacementMap,wt=!!_.emissiveMap,Rt=!!_.metalnessMap,Ct=!!_.roughnessMap,Ot=_.anisotropy>0,I=_.clearcoat>0,nn=_.diffuseRoughness>0,st=_.dispersion>0,mt=_.retroreflectivity>0,Te=_.iridescence>0,gt=_.sheen>0,De=_.transmission>0,He=Ot&&!!_.anisotropyMap,N=I&&!!_.clearcoatMap,T=I&&!!_.clearcoatNormalMap,K=I&&!!_.clearcoatRoughnessMap,de=nn&&!!_.diffuseRoughnessMap,le=Te&&!!_.iridescenceMap,Se=Te&&!!_.iridescenceThicknessMap,we=gt&&!!_.sheenColorMap,ne=gt&&!!_.sheenRoughnessMap,ae=!!_.specularMap,me=!!_.specularColorMap,G=!!_.specularIntensityMap,re=De&&!!_.transmissionMap,te=De&&!!_.thicknessMap,Ee=!!_.gradientMap,ye=!!_.alphaMap,H=_.alphaTest>0,J=!!_.alphaHash,he=!!_.extensions;let F=nr;_.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(F=t.toneMapping);const Q=Ie?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,pe={shaderID:L,shaderType:_.type,shaderName:_.name,vertexShader:oe,fragmentShader:Y,defines:_.defines,customVertexShaderID:ie,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:C,batching:Ge,batchingColor:Ge&&P._colorsTexture!==null,instancing:_e,instancingColor:_e&&P.instanceColor!==null,instancingMorph:_e&&P.morphTexture!==null,outputColorSpace:se===null?t.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:xe,matcap:ge,envMap:ve,envMapMode:ve&&U.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?Q.length-1:null,envMapSize:Ie?Q[0].width:null,aoMap:Ke,lightMap:ut,bumpMap:We,normalMap:Ze,displacementMap:hn,emissiveMap:wt,normalMapObjectSpace:Ze&&_.normalMapType===U1,normalMapTangentSpace:Ze&&_.normalMapType===mo,packedNormalMap:Ze&&_.normalMapType===mo&&tA(_.normalMap.format),metalnessMap:Rt,roughnessMap:Ct,anisotropy:Ot,anisotropyMap:He,clearcoat:I,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:nn,diffuseRoughnessMap:de,dispersion:st,retroreflection:mt,iridescence:Te,iridescenceMap:le,iridescenceThicknessMap:Se,sheen:gt,sheenColorMap:we,sheenRoughnessMap:ne,specularMap:ae,specularColorMap:me,specularIntensityMap:G,transmission:De,transmissionMap:re,thicknessMap:te,gradientMap:Ee,opaque:_.transparent===!1&&_.blending===ca&&_.alphaToCoverage===!1,alphaMap:ye,alphaTest:H,alphaHash:J,combine:_.combine,mapUv:xe&&m(_.map.channel),aoMapUv:Ke&&m(_.aoMap.channel),lightMapUv:ut&&m(_.lightMap.channel),bumpMapUv:We&&m(_.bumpMap.channel),normalMapUv:Ze&&m(_.normalMap.channel),displacementMapUv:hn&&m(_.displacementMap.channel),emissiveMapUv:wt&&m(_.emissiveMap.channel),metalnessMapUv:Rt&&m(_.metalnessMap.channel),roughnessMapUv:Ct&&m(_.roughnessMap.channel),anisotropyMapUv:He&&m(_.anisotropyMap.channel),clearcoatMapUv:N&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:le&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&m(_.sheenRoughnessMap.channel),specularMapUv:ae&&m(_.specularMap.channel),specularColorMapUv:me&&m(_.specularColorMap.channel),specularIntensityMapUv:G&&m(_.specularIntensityMap.channel),transmissionMapUv:re&&m(_.transmissionMap.channel),thicknessMapUv:te&&m(_.thicknessMap.channel),alphaMapUv:ye&&m(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ze||Ot),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(xe||ye),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&Ze===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:$,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(ue=>ue.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:F,decodeVideoTexture:xe&&_.map.isVideoTexture===!0&&rt.getTransfer(_.map.colorSpace)===pt,decodeVideoTextureEmissive:wt&&_.emissiveMap.isVideoTexture===!0&&rt.getTransfer(_.emissiveMap.colorSpace)===pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ai,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:he&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&_.extensions.multiDraw===!0||Ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function y(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(S,_),h(S,_),S.push(t.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function h(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function p(_){const S=u[_.type];let R;if(S){const b=Fi[S];R=Na.clone(b.uniforms)}else R=_.uniforms;return R}function x(_,S){let R=f.get(S);return R!==void 0?++R.usedTimes:(R=new Q2(t,S,_,r),c.push(R),f.set(S,R)),R}function M(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function E(){a.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:p,acquireProgram:x,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function iA(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function rA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Z0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Q0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,v,y,g,h){let p=t[e];return p===void 0?(p={id:u.id,object:u,geometry:m,material:v,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:h},t[e]=p):(p.id=u.id,p.object=u,p.geometry=m,p.material=v,p.materialVariant=o(u),p.groupOrder=y,p.renderOrder=u.renderOrder,p.z=g,p.group=h),e++,p}function l(u,m,v,y,g,h,p){p.reversedDepth===!0&&(g=-g);const x=a(u,m,v,y,g,h);v.transmission>0?i.push(x):v.transparent===!0?r.push(x):n.push(x)}function c(u,m,v,y,g,h){const p=a(u,m,v,y,g,h);v.transmission>0?i.unshift(p):v.transparent===!0?r.unshift(p):n.unshift(p)}function f(u,m){n.length>1&&n.sort(u||rA),i.length>1&&i.sort(m||Z0),r.length>1&&r.sort(m||Z0)}function d(){for(let u=e,m=t.length;u<m;u++){const v=t[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:f}}function sA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Q0,t.set(i,[o])):r>=s.length?(o=new Q0,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function oA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new V,color:new ke};break;case"SpotLight":n={position:new V,direction:new V,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new ke,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":n={color:new ke,position:new V,halfWidth:new V,halfHeight:new V};break}return t[e.id]=n,n}}}function aA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let lA=0;function cA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function uA(t){const e=new oA,n=aA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);const r=new V,s=new _t,o=new _t;function a(c){let f=0,d=0,u=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let m=0,v=0,y=0,g=0,h=0,p=0,x=0,M=0,w=0,E=0,_=0,S=0,R=0,b=0;c.sort(cA);for(let D=0,W=c.length;D<W;D++){const O=c[D],k=O.color,q=O.intensity,U=O.distance;let L=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===ys?L=O.shadow.map.texture:L=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)f+=k.r*q,d+=k.g*q,u+=k.b*q;else if(O.isLightProbe){for(let C=0;C<9;C++)i.probe[C].addScaledVector(O.sh.coefficients[C],q);b++}else if(O.isSunLight){const C=e.get(O);if(C.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const z=O.shadow,B=n.get(O);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[v]=B,i.sunShadowMap[v]=L;const $=z.getViewportCount();for(let oe=0;oe<$;oe++)i.sunShadowMatrix[y+oe]=z.getMatrix(oe),i.sunShadowCascade[y+oe]=z._cascadeData[oe];y+=$,v++}i.sun[m]=C,m++}else if(O.isDirectionalLight){const C=e.get(O);if(C.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const z=O.shadow,B=n.get(O);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,i.directionalShadow[g]=B,i.directionalShadowMap[g]=L,i.directionalShadowMatrix[g]=O.shadow.matrix,w++}i.directional[g]=C,g++}else if(O.isSpotLight){const C=e.get(O);C.position.setFromMatrixPosition(O.matrixWorld),C.color.copy(k).multiplyScalar(q),C.distance=U,C.coneCos=Math.cos(O.angle),C.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),C.decay=O.decay,i.spot[p]=C;const z=O.shadow;if(O.map&&(i.spotLightMap[S]=O.map,S++,z.updateMatrices(O),O.castShadow&&R++),i.spotLightMatrix[p]=z.matrix,O.castShadow){const B=n.get(O);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,i.spotShadow[p]=B,i.spotShadowMap[p]=L,_++}p++}else if(O.isRectAreaLight){const C=e.get(O);C.color.copy(k).multiplyScalar(q),C.halfWidth.set(O.width*.5,0,0),C.halfHeight.set(0,O.height*.5,0),i.rectArea[x]=C,x++}else if(O.isPointLight){const C=e.get(O);if(C.color.copy(O.color).multiplyScalar(O.intensity),C.distance=O.distance,C.decay=O.decay,O.castShadow){const z=O.shadow,B=n.get(O);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,i.pointShadow[h]=B,i.pointShadowMap[h]=L,i.pointShadowMatrix[h]=O.shadow.matrix,E++}i.point[h]=C,h++}else if(O.isHemisphereLight){const C=e.get(O);C.skyColor.copy(O.color).multiplyScalar(q),C.groundColor.copy(O.groundColor).multiplyScalar(q),i.hemi[M]=C,M++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;const P=i.hash;(P.sunLength!==m||P.directionalLength!==g||P.pointLength!==h||P.spotLength!==p||P.rectAreaLength!==x||P.hemiLength!==M||P.numSunShadows!==v||P.numDirectionalShadows!==w||P.numPointShadows!==E||P.numSpotShadows!==_||P.numSpotMaps!==S||P.numLightProbes!==b)&&(i.sun.length=m,i.directional.length=g,i.spot.length=p,i.rectArea.length=x,i.point.length=h,i.hemi.length=M,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=b,P.sunLength=m,P.directionalLength=g,P.pointLength=h,P.spotLength=p,P.rectAreaLength=x,P.hemiLength=M,P.numSunShadows=v,P.numDirectionalShadows=w,P.numPointShadows=E,P.numSpotShadows=_,P.numSpotMaps=S,P.numLightProbes=b,i.version=lA++)}function l(c,f){let d=0,u=0,m=0,v=0,y=0,g=0;const h=f.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const M=c[p];if(M.isSunLight){const w=i.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(h),d++}else if(M.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(h),u++}else if(M.isSpotLight){const w=i.spot[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(h),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(h),v++}else if(M.isRectAreaLight){const w=i.rectArea[y];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(h),o.identity(),s.copy(M.matrixWorld),s.premultiply(h),o.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){const w=i.point[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(h),m++}else if(M.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(h),g++}}}return{setup:a,setupView:l,state:i}}function J0(t){const e=new uA(t),n=[],i=[],r=[];function s(d){f.camera=d,n.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):n.push(d)}function a(d){i.push(d)}function l(){e.setup(n),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function fA(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new J0(t),e.set(r,[a])):s>=o.length?(a=new J0(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const hA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,pA=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],mA=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],j0=new _t,Go=new V,_f=new V;function gA(t,e,n){let i=new Ia;const r=new Be,s=new Be,o=new Dt,a=new bS,l=new RS,c={},f=n.maxTextureSize,d={[xs]:Sn,[Sn]:xs,[ai]:ai},u=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:hA,fragmentShader:dA}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const v=new Gt;v.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Je(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let h=this.type;this.render=function(E,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===G_&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sc);const R=t.getRenderTarget(),b=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),D=t.state;D.setBlending(ds),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const W=h!==this.type;W&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(k=>k.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,k=E.length;O<k;O++){const q=E[O],U=q.shadow;if(U===void 0){Xe("WebGLShadowMap:",q,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const L=U.getFrameExtents();r.multiply(L),s.copy(U.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/L.x),r.x=s.x*L.x,U.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/L.y),r.y=s.y*L.y,U.mapSize.y=s.y));const C=t.state.buffers.depth.getReversed();if(U.camera._reversedDepth=C,U.map===null||W===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ko){if(q.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Nn(r.x,r.y,{format:ys,type:Dn,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),U.map.texture.name=q.name+".shadowMap",U.map.depthTexture=new go(r.x,r.y,wi),U.map.depthTexture.name=q.name+".shadowMapDepth",U.map.depthTexture.format=Vr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=an,U.map.depthTexture.magFilter=an}else q.isPointLight?(U.map=new Pp(r.x),U.map.depthTexture=new cx(r.x,Vi)):(U.map=new Nn(r.x,r.y),U.map.depthTexture=new go(r.x,r.y,Vi)),U.map.depthTexture.name=q.name+".shadowMap",U.map.depthTexture.format=Vr,this.type===sc?(U.map.depthTexture.compareFunction=C?J_:Q_,U.map.depthTexture.minFilter=Gn,U.map.depthTexture.magFilter=Gn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=an,U.map.depthTexture.magFilter=an);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);const z=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();q.isPointLight!==!0&&U.updateMatrices(q,S);const B=U.camera.layers.mask&4294967294?U.camera.layers:S.layers;for(let $=0;$<z;$++){const oe=U.getCamera($);if(q.isPointLight){const Y=U.camera,ie=U.matrix,ce=q.distance||Y.far;ce!==Y.far&&(Y.far=ce,Y.updateProjectionMatrix()),Go.setFromMatrixPosition(q.matrixWorld),Y.position.copy(Go),_f.copy(Y.position),_f.add(pA[$]),Y.up.copy(mA[$]),Y.lookAt(_f),Y.updateMatrixWorld(),ie.makeTranslation(-Go.x,-Go.y,-Go.z),j0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix(j0,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)t.setRenderTarget(U.map,$),t.clear();else{$===0&&(t.setRenderTarget(U.map),t.clear());const Y=U.getViewport($);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),D.viewport(o)}i=U.getFrustum($),M(_,S,oe,q,B,this.type)}U.isPointLightShadow!==!0&&this.type===Ko&&p(U,S),U.needsUpdate=!1}h=this.type,g.needsUpdate=!1,t.setRenderTarget(R,b,P)};function p(E,_){const S=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new Nn(r.x,r.y,{format:ys,type:Dn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(_,null,S,u,y,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(_,null,S,m,y,null)}function x(E,_,S,R){let b=null;const P=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)b=P;else if(b=S.isPointLight===!0?l:a,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const D=b.uuid,W=_.uuid;let O=c[D];O===void 0&&(O={},c[D]=O);let k=O[W];k===void 0&&(k=b.clone(),O[W]=k,_.addEventListener("dispose",w)),b=k}if(b.visible=_.visible,b.wireframe=_.wireframe,R===Ko?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:d[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=t.properties.get(b);D.light=S}return b}function M(E,_,S,R,b,P){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===Ko)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const O=e.update(E),k=E.material;if(Array.isArray(k)){const q=O.groups;for(let U=0,L=q.length;U<L;U++){const C=q[U],z=k[C.materialIndex];if(z&&z.visible){const B=x(E,z,R,P);E.onBeforeShadow(t,E,_,S,O,B,C),t.renderBufferDirect(S,null,O,B,E,C),E.onAfterShadow(t,E,_,S,O,B,C)}}}else if(k.visible){const q=x(E,k,R,P);E.onBeforeShadow(t,E,_,S,O,q,null),t.renderBufferDirect(S,null,O,q,E,null),E.onAfterShadow(t,E,_,S,O,q,null)}}const W=E.children;for(let O=0,k=W.length;O<k;O++)M(W[O],_,S,R,b,P)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const R=c[S],b=E.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}function vA(t,e){function n(){let G=!1;const re=new Dt;let te=null;const Ee=new Dt(0,0,0,0);return{setMask:function(ye){te!==ye&&!G&&(t.colorMask(ye,ye,ye,ye),te=ye)},setLocked:function(ye){G=ye},setClear:function(ye,H,J,he,F){F===!0&&(ye*=he,H*=he,J*=he),re.set(ye,H,J,he),Ee.equals(re)===!1&&(t.clearColor(ye,H,J,he),Ee.copy(re))},reset:function(){G=!1,te=null,Ee.set(-1,0,0,0)}}}function i(){let G=!1,re=!1,te=null,Ee=null,ye=null;return{setReversed:function(H){if(re!==H){const J=e.get("EXT_clip_control");H?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),re=H;const he=ye;ye=null,this.setClear(he)}},getReversed:function(){return re},setTest:function(H){H?fe(t.DEPTH_TEST):_e(t.DEPTH_TEST)},setMask:function(H){te!==H&&!G&&(t.depthMask(H),te=H)},setFunc:function(H){if(re&&(H=Y1[H]),Ee!==H){switch(H){case wh:t.depthFunc(t.NEVER);break;case Eh:t.depthFunc(t.ALWAYS);break;case Th:t.depthFunc(t.LESS);break;case ba:t.depthFunc(t.LEQUAL);break;case Ah:t.depthFunc(t.EQUAL);break;case bh:t.depthFunc(t.GEQUAL);break;case Rh:t.depthFunc(t.GREATER);break;case Ch:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ee=H}},setLocked:function(H){G=H},setClear:function(H){ye!==H&&(ye=H,re&&(H=1-H),t.clearDepth(H))},reset:function(){G=!1,te=null,Ee=null,ye=null,re=!1}}}function r(){let G=!1,re=null,te=null,Ee=null,ye=null,H=null,J=null,he=null,F=null;return{setTest:function(Q){G||(Q?fe(t.STENCIL_TEST):_e(t.STENCIL_TEST))},setMask:function(Q){re!==Q&&!G&&(t.stencilMask(Q),re=Q)},setFunc:function(Q,pe,ue){(te!==Q||Ee!==pe||ye!==ue)&&(t.stencilFunc(Q,pe,ue),te=Q,Ee=pe,ye=ue)},setOp:function(Q,pe,ue){(H!==Q||J!==pe||he!==ue)&&(t.stencilOp(Q,pe,ue),H=Q,J=pe,he=ue)},setLocked:function(Q){G=Q},setClear:function(Q){F!==Q&&(t.clearStencil(Q),F=Q)},reset:function(){G=!1,re=null,te=null,Ee=null,ye=null,H=null,J=null,he=null,F=null}}}const s=new n,o=new i,a=new r;let l={};const c=new WeakMap;let f={},d={},u={},m=new WeakMap,v=[],y=null,g=!1,h=null,p=null,x=null,M=null,w=null,E=null,_=null,S=new ke(0,0,0),R=0,b=!1,P=null,D=null,W=null,O=null,k=null;const q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,L=0;const C=t.getParameter(t.VERSION);C.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(C)[1]),U=L>=1):C.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),U=L>=2);let z=null,B={};const $=t.getParameter(t.SCISSOR_BOX),oe=t.getParameter(t.VIEWPORT),Y=new Dt().fromArray($),ie=new Dt().fromArray(oe);function ce(G,re,te,Ee){const ye=new Uint8Array(4),H=t.createTexture();t.bindTexture(G,H),t.texParameteri(G,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(G,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let J=0;J<te;J++)G===t.TEXTURE_3D||G===t.TEXTURE_2D_ARRAY?t.texImage3D(re,0,t.RGBA,1,1,Ee,0,t.RGBA,t.UNSIGNED_BYTE,ye):t.texImage2D(re+J,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ye);return H}const se={};se[t.TEXTURE_2D]=ce(t.TEXTURE_2D,t.TEXTURE_2D,1),se[t.TEXTURE_CUBE_MAP]=ce(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[t.TEXTURE_2D_ARRAY]=ce(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),se[t.TEXTURE_3D]=ce(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(t.DEPTH_TEST),o.setFunc(ba),We(!1),Ze(e0),fe(t.CULL_FACE),Ke(ds);function fe(G){f[G]!==!0&&(t.enable(G),f[G]=!0)}function _e(G){f[G]!==!1&&(t.disable(G),f[G]=!1)}function Ge(G,re){return u[G]!==re?(t.bindFramebuffer(G,re),u[G]=re,G===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=re),G===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=re),!0):!1}function xe(G,re){let te=v,Ee=!1;if(G){te=m.get(re),te===void 0&&(te=[],m.set(re,te));const ye=G.textures;if(te.length!==ye.length||te[0]!==t.COLOR_ATTACHMENT0){for(let H=0,J=ye.length;H<J;H++)te[H]=t.COLOR_ATTACHMENT0+H;te.length=ye.length,Ee=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,Ee=!0);Ee&&t.drawBuffers(te)}function ge(G){return y!==G?(t.useProgram(G),y=G,!0):!1}const ve={[zs]:t.FUNC_ADD,[p1]:t.FUNC_SUBTRACT,[m1]:t.FUNC_REVERSE_SUBTRACT};ve[g1]=t.MIN,ve[v1]=t.MAX;const Ie={[_1]:t.ZERO,[x1]:t.ONE,[y1]:t.SRC_COLOR,[H_]:t.SRC_ALPHA,[A1]:t.SRC_ALPHA_SATURATE,[E1]:t.DST_COLOR,[S1]:t.DST_ALPHA,[M1]:t.ONE_MINUS_SRC_COLOR,[V_]:t.ONE_MINUS_SRC_ALPHA,[T1]:t.ONE_MINUS_DST_COLOR,[w1]:t.ONE_MINUS_DST_ALPHA,[b1]:t.CONSTANT_COLOR,[R1]:t.ONE_MINUS_CONSTANT_COLOR,[C1]:t.CONSTANT_ALPHA,[P1]:t.ONE_MINUS_CONSTANT_ALPHA};function Ke(G,re,te,Ee,ye,H,J,he,F,Q){if(G===ds){g===!0&&(_e(t.BLEND),g=!1);return}if(g===!1&&(fe(t.BLEND),g=!0),G!==d1){if(G!==h||Q!==b){if((p!==zs||w!==zs)&&(t.blendEquation(t.FUNC_ADD),p=zs,w=zs),Q)switch(G){case ca:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case kr:t.blendFunc(t.ONE,t.ONE);break;case t0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case n0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:dt("WebGLState: Invalid blending: ",G);break}else switch(G){case ca:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case kr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case t0:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case n0:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",G);break}x=null,M=null,E=null,_=null,S.set(0,0,0),R=0,h=G,b=Q}return}ye=ye||re,H=H||te,J=J||Ee,(re!==p||ye!==w)&&(t.blendEquationSeparate(ve[re],ve[ye]),p=re,w=ye),(te!==x||Ee!==M||H!==E||J!==_)&&(t.blendFuncSeparate(Ie[te],Ie[Ee],Ie[H],Ie[J]),x=te,M=Ee,E=H,_=J),(he.equals(S)===!1||F!==R)&&(t.blendColor(he.r,he.g,he.b,F),S.copy(he),R=F),h=G,b=!1}function ut(G,re){G.side===ai?_e(t.CULL_FACE):fe(t.CULL_FACE);let te=G.side===Sn;re&&(te=!te),We(te),G.blending===ca&&G.transparent===!1?Ke(ds):Ke(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);const Ee=G.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),wt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?fe(t.SAMPLE_ALPHA_TO_COVERAGE):_e(t.SAMPLE_ALPHA_TO_COVERAGE)}function We(G){P!==G&&(G?t.frontFace(t.CW):t.frontFace(t.CCW),P=G)}function Ze(G){G!==f1?(fe(t.CULL_FACE),G!==D&&(G===e0?t.cullFace(t.BACK):G===h1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):_e(t.CULL_FACE),D=G}function hn(G){G!==W&&(U&&t.lineWidth(G),W=G)}function wt(G,re,te){G?(fe(t.POLYGON_OFFSET_FILL),(O!==re||k!==te)&&(O=re,k=te,o.getReversed()&&(re=-re,te=-te),t.polygonOffset(re,te))):_e(t.POLYGON_OFFSET_FILL)}function Rt(G){G?fe(t.SCISSOR_TEST):_e(t.SCISSOR_TEST)}function Ct(G){G===void 0&&(G=t.TEXTURE0+q-1),z!==G&&(t.activeTexture(G),z=G)}function Ot(G,re,te){te===void 0&&(z===null?te=t.TEXTURE0+q-1:te=z);let Ee=B[te];Ee===void 0&&(Ee={type:void 0,texture:void 0},B[te]=Ee),(Ee.type!==G||Ee.texture!==re)&&(z!==te&&(t.activeTexture(te),z=te),t.bindTexture(G,re||se[G]),Ee.type=G,Ee.texture=re)}function I(){const G=B[z];G!==void 0&&G.type!==void 0&&(t.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function nn(){try{t.compressedTexImage2D(...arguments)}catch(G){dt("WebGLState:",G)}}function st(){try{t.compressedTexImage3D(...arguments)}catch(G){dt("WebGLState:",G)}}function mt(){try{t.texSubImage2D(...arguments)}catch(G){dt("WebGLState:",G)}}function Te(){try{t.texSubImage3D(...arguments)}catch(G){dt("WebGLState:",G)}}function gt(){try{t.compressedTexSubImage2D(...arguments)}catch(G){dt("WebGLState:",G)}}function De(){try{t.compressedTexSubImage3D(...arguments)}catch(G){dt("WebGLState:",G)}}function He(){try{t.texStorage2D(...arguments)}catch(G){dt("WebGLState:",G)}}function N(){try{t.texStorage3D(...arguments)}catch(G){dt("WebGLState:",G)}}function T(){try{t.texImage2D(...arguments)}catch(G){dt("WebGLState:",G)}}function K(){try{t.texImage3D(...arguments)}catch(G){dt("WebGLState:",G)}}function de(G){return d[G]!==void 0?d[G]:t.getParameter(G)}function le(G,re){d[G]!==re&&(t.pixelStorei(G,re),d[G]=re)}function Se(G){Y.equals(G)===!1&&(t.scissor(G.x,G.y,G.z,G.w),Y.copy(G))}function we(G){ie.equals(G)===!1&&(t.viewport(G.x,G.y,G.z,G.w),ie.copy(G))}function ne(G,re){let te=c.get(re);te===void 0&&(te=new WeakMap,c.set(re,te));let Ee=te.get(G);Ee===void 0&&(Ee=t.getUniformBlockIndex(re,G.name),t.uniformBlockBinding(re,Ee,Ee),te.set(G,Ee))}function ae(G,re,te){const ye=c.get(re).get(G);l[ye]!==te&&(t.bindBufferBase(t.UNIFORM_BUFFER,ye,te),l[ye]=te)}function me(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},d={},z=null,B={},u={},l={},m=new WeakMap,v=[],y=null,g=!1,h=null,p=null,x=null,M=null,w=null,E=null,_=null,S=new ke(0,0,0),R=0,b=!1,P=null,D=null,W=null,O=null,k=null,Y.set(0,0,t.canvas.width,t.canvas.height),ie.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:fe,disable:_e,bindFramebuffer:Ge,drawBuffers:xe,useProgram:ge,setBlending:Ke,setMaterial:ut,setFlipSided:We,setCullFace:Ze,setLineWidth:hn,setPolygonOffset:wt,setScissorTest:Rt,activeTexture:Ct,bindTexture:Ot,unbindTexture:I,compressedTexImage2D:nn,compressedTexImage3D:st,texImage2D:T,texImage3D:K,pixelStorei:le,getParameter:de,updateUBOMapping:ne,uniformBlockBinding:ae,texStorage2D:He,texStorage3D:N,texSubImage2D:mt,texSubImage3D:Te,compressedTexSubImage2D:gt,compressedTexSubImage3D:De,scissor:Se,viewport:we,reset:me}}function _A(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,f=new WeakMap,d=new Set;let u;const m=new WeakMap,v=new Set,y=new FinalizationRegistry(N=>v.delete(N));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(N,T){return g?new OffscreenCanvas(N,T):Hc("canvas")}function p(N,T,K){let de=1;const le=He(N);if((le.width>K||le.height>K)&&(de=K/Math.max(le.width,le.height)),de<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const Se=Math.floor(de*le.width),we=Math.floor(de*le.height);u===void 0&&(u=h(Se,we));const ne=T?h(Se,we):u;return ne.width=Se,ne.height=we,ne.getContext("2d").drawImage(N,0,0,Se,we),Xe("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Se+"x"+we+")."),ne}else return"data"in N&&Xe("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),N;return N}function x(N){return N.generateMipmaps}function M(N){t.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?t.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(N,T,K,de,le,Se=!1){if(N!==null){if(t[N]!==void 0)return t[N];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let we;de&&(we=e.get("EXT_texture_norm16"),we||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=T;if(T===t.RED&&(K===t.FLOAT&&(ne=t.R32F),K===t.HALF_FLOAT&&(ne=t.R16F),K===t.UNSIGNED_BYTE&&(ne=t.R8),K===t.UNSIGNED_SHORT&&we&&(ne=we.R16_EXT),K===t.SHORT&&we&&(ne=we.R16_SNORM_EXT)),T===t.RED_INTEGER&&(K===t.UNSIGNED_BYTE&&(ne=t.R8UI),K===t.UNSIGNED_SHORT&&(ne=t.R16UI),K===t.UNSIGNED_INT&&(ne=t.R32UI),K===t.BYTE&&(ne=t.R8I),K===t.SHORT&&(ne=t.R16I),K===t.INT&&(ne=t.R32I)),T===t.RG&&(K===t.FLOAT&&(ne=t.RG32F),K===t.HALF_FLOAT&&(ne=t.RG16F),K===t.UNSIGNED_BYTE&&(ne=t.RG8),K===t.UNSIGNED_SHORT&&we&&(ne=we.RG16_EXT),K===t.SHORT&&we&&(ne=we.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(K===t.UNSIGNED_BYTE&&(ne=t.RG8UI),K===t.UNSIGNED_SHORT&&(ne=t.RG16UI),K===t.UNSIGNED_INT&&(ne=t.RG32UI),K===t.BYTE&&(ne=t.RG8I),K===t.SHORT&&(ne=t.RG16I),K===t.INT&&(ne=t.RG32I)),T===t.RGB_INTEGER&&(K===t.UNSIGNED_BYTE&&(ne=t.RGB8UI),K===t.UNSIGNED_SHORT&&(ne=t.RGB16UI),K===t.UNSIGNED_INT&&(ne=t.RGB32UI),K===t.BYTE&&(ne=t.RGB8I),K===t.SHORT&&(ne=t.RGB16I),K===t.INT&&(ne=t.RGB32I)),T===t.RGBA_INTEGER&&(K===t.UNSIGNED_BYTE&&(ne=t.RGBA8UI),K===t.UNSIGNED_SHORT&&(ne=t.RGBA16UI),K===t.UNSIGNED_INT&&(ne=t.RGBA32UI),K===t.BYTE&&(ne=t.RGBA8I),K===t.SHORT&&(ne=t.RGBA16I),K===t.INT&&(ne=t.RGBA32I)),T===t.RGB&&(K===t.UNSIGNED_SHORT&&we&&(ne=we.RGB16_EXT),K===t.SHORT&&we&&(ne=we.RGB16_SNORM_EXT),K===t.UNSIGNED_INT_5_9_9_9_REV&&(ne=t.RGB9_E5),K===t.UNSIGNED_INT_10F_11F_11F_REV&&(ne=t.R11F_G11F_B10F)),T===t.RGBA){const ae=Se?Gc:rt.getTransfer(le);K===t.FLOAT&&(ne=t.RGBA32F),K===t.HALF_FLOAT&&(ne=t.RGBA16F),K===t.UNSIGNED_BYTE&&(ne=ae===pt?t.SRGB8_ALPHA8:t.RGBA8),K===t.UNSIGNED_SHORT&&we&&(ne=we.RGBA16_EXT),K===t.SHORT&&we&&(ne=we.RGBA16_SNORM_EXT),K===t.UNSIGNED_SHORT_4_4_4_4&&(ne=t.RGBA4),K===t.UNSIGNED_SHORT_5_5_5_1&&(ne=t.RGB5_A1)}return(ne===t.R16F||ne===t.R32F||ne===t.RG16F||ne===t.RG32F||ne===t.RGBA16F||ne===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(N,T){let K;return N?T===null||T===Vi||T===po?K=t.DEPTH24_STENCIL8:T===wi?K=t.DEPTH32F_STENCIL8:T===Pa&&(K=t.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vi||T===po?K=t.DEPTH_COMPONENT24:T===wi?K=t.DEPTH_COMPONENT32F:T===Pa&&(K=t.DEPTH_COMPONENT16),K}function S(N,T){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==an&&N.minFilter!==Gn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function R(N){const T=new WeakRef(N);i.get(N).__ref=T,v.add(T),y.register(N,T,T)}function b(N){const T=i.get(N).__ref;T!==void 0&&(v.delete(T),y.unregister(T))}function P(N){W(N.target)}function D(N){O(N.target)}function W(N){N.removeEventListener("dispose",P),b(N),q(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&d.delete(N)}function O(N){N.removeEventListener("dispose",D),b(N),L(N)}function k(){for(const N of v){const T=N.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):W(T))}v.clear(),d.clear()}function q(N){const T=i.get(N);if(T.__webglInit===void 0)return;const K=N.source,de=m.get(K);if(de){const le=de[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&U(N),Object.keys(de).length===0&&m.delete(K)}i.remove(N)}function U(N){const T=i.get(N);t.deleteTexture(T.__webglTexture);const K=N.source,de=m.get(K);delete de[T.__cacheKey],o.memory.textures--}function L(N){const T=i.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();const K=N.depthTexture;if(K&&K.renderTarget===N&&W(K),N.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let Se=0;Se<T.__webglFramebuffer[le].length;Se++)t.deleteFramebuffer(T.__webglFramebuffer[le][Se]);else t.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)t.deleteFramebuffer(T.__webglFramebuffer[le]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const de=N.textures;for(let le=0,Se=de.length;le<Se;le++){const we=i.get(de[le]);we.__webglTexture&&(t.deleteTexture(we.__webglTexture),o.memory.textures--),i.remove(de[le])}i.remove(N)}let C=0;function z(){C=0}function B(){return C}function $(N){C=N}function oe(){const N=C;return N>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),C+=1,N}function Y(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function ie(N,T){const K=i.get(N);if(N.isVideoTexture&&gt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){const de=N.image;if(de===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(K,N,T);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,K.__webglTexture,t.TEXTURE0+T)}function ce(N,T){const K=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){ut(K,N,T);return}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,K.__webglTexture,t.TEXTURE0+T)}function se(N,T){const K=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){ut(K,N,T);return}n.bindTexture(t.TEXTURE_3D,K.__webglTexture,t.TEXTURE0+T)}function fe(N,T){const K=i.get(N);if(N.version>0&&K.__version!==N.version){We(K,N,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture,t.TEXTURE0+T)}const _e={[Ca]:t.REPEAT,[er]:t.CLAMP_TO_EDGE,[Ph]:t.MIRRORED_REPEAT},Ge={[an]:t.NEAREST,[D1]:t.NEAREST_MIPMAP_NEAREST,[ll]:t.NEAREST_MIPMAP_LINEAR,[Gn]:t.LINEAR,[Wu]:t.LINEAR_MIPMAP_NEAREST,[Rr]:t.LINEAR_MIPMAP_LINEAR},xe={[O1]:t.NEVER,[j_]:t.ALWAYS,[z1]:t.LESS,[Q_]:t.LEQUAL,[k1]:t.EQUAL,[J_]:t.GEQUAL,[B1]:t.GREATER,[G1]:t.NOTEQUAL};function ge(N,T){if(T.type===wi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Gn||T.magFilter===Wu||T.magFilter===ll||T.magFilter===Rr||T.minFilter===Gn||T.minFilter===Wu||T.minFilter===ll||T.minFilter===Rr)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(N,t.TEXTURE_WRAP_S,_e[T.wrapS]),t.texParameteri(N,t.TEXTURE_WRAP_T,_e[T.wrapT]),(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)&&t.texParameteri(N,t.TEXTURE_WRAP_R,_e[T.wrapR]),t.texParameteri(N,t.TEXTURE_MAG_FILTER,Ge[T.magFilter]),t.texParameteri(N,t.TEXTURE_MIN_FILTER,Ge[T.minFilter]),T.compareFunction&&(t.texParameteri(N,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(N,t.TEXTURE_COMPARE_FUNC,xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===an||T.minFilter!==ll&&T.minFilter!==Rr||T.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");t.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ve(N,T){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",P),R(T));const de=T.source;let le=m.get(de);le===void 0&&(le={},m.set(de,le));const Se=Y(T);if(Se!==N.__cacheKey){le[Se]===void 0&&(le[Se]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,K=!0),le[Se].usedTimes++;const we=le[N.__cacheKey];we!==void 0&&(le[N.__cacheKey].usedTimes--,we.usedTimes===0&&U(T)),N.__cacheKey=Se,N.__webglTexture=le[Se].texture}return K}function Ie(N,T,K){return Math.floor(Math.floor(N/K)/T)}function Ke(N,T,K,de){const Se=N.updateRanges;if(Se.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,K,de,T.data);else{Se.sort((G,re)=>G.start-re.start);let we=0;for(let G=1;G<Se.length;G++){const re=Se[we],te=Se[G],Ee=re.start+re.count,ye=Ie(te.start,T.width,4),H=Ie(re.start,T.width,4);te.start<=Ee+1&&ye===H&&Ie(te.start+te.count-1,T.width,4)===ye?re.count=Math.max(re.count,te.start+te.count-re.start):(++we,Se[we]=te)}Se.length=we+1;const ne=n.getParameter(t.UNPACK_ROW_LENGTH),ae=n.getParameter(t.UNPACK_SKIP_PIXELS),me=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let G=0,re=Se.length;G<re;G++){const te=Se[G],Ee=Math.floor(te.start/4),ye=Math.ceil(te.count/4),H=Ee%T.width,J=Math.floor(Ee/T.width),he=ye,F=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,H),n.pixelStorei(t.UNPACK_SKIP_ROWS,J),n.texSubImage2D(t.TEXTURE_2D,0,H,J,he,F,K,de,T.data)}N.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ne),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ae),n.pixelStorei(t.UNPACK_SKIP_ROWS,me)}}function ut(N,T,K){let de=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=t.TEXTURE_3D);const le=ve(N,T),Se=T.source;n.bindTexture(de,N.__webglTexture,t.TEXTURE0+K);const we=i.get(Se);if(Se.version!==we.__version||le===!0){if(n.activeTexture(t.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const F=rt.getPrimaries(rt.workingColorSpace),Q=T.colorSpace===Er?null:rt.getPrimaries(T.colorSpace),pe=T.colorSpace===Er||F===Q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let ae=p(T.image,!1,r.maxTextureSize);ae=De(T,ae);const me=s.convert(T.format,T.colorSpace),G=s.convert(T.type);let re=E(T.internalFormat,me,G,T.normalized,T.colorSpace,T.isVideoTexture);ge(de,T);let te;const Ee=T.mipmaps,ye=T.isVideoTexture!==!0,H=we.__version===void 0||le===!0,J=Se.dataReady,he=S(T,ae);if(T.isDepthTexture)re=_(T.format===Cr,T.type),H&&(ye?n.texStorage2D(t.TEXTURE_2D,1,re,ae.width,ae.height):n.texImage2D(t.TEXTURE_2D,0,re,ae.width,ae.height,0,me,G,null));else if(T.isDataTexture)if(Ee.length>0){ye&&H&&n.texStorage2D(t.TEXTURE_2D,he,re,Ee[0].width,Ee[0].height);for(let F=0,Q=Ee.length;F<Q;F++)te=Ee[F],ye?J&&n.texSubImage2D(t.TEXTURE_2D,F,0,0,te.width,te.height,me,G,te.data):n.texImage2D(t.TEXTURE_2D,F,re,te.width,te.height,0,me,G,te.data);T.generateMipmaps=!1}else ye?(H&&n.texStorage2D(t.TEXTURE_2D,he,re,ae.width,ae.height),J&&Ke(T,ae,me,G)):n.texImage2D(t.TEXTURE_2D,0,re,ae.width,ae.height,0,me,G,ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ye&&H&&n.texStorage3D(t.TEXTURE_2D_ARRAY,he,re,Ee[0].width,Ee[0].height,ae.depth);for(let F=0,Q=Ee.length;F<Q;F++)if(te=Ee[F],T.format!==ki)if(me!==null)if(ye){if(J)if(T.layerUpdates.size>0){const pe=I0(te.width,te.height,T.format,T.type);for(const ue of T.layerUpdates){const Pe=te.data.subarray(ue*pe/te.data.BYTES_PER_ELEMENT,(ue+1)*pe/te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,F,0,0,ue,te.width,te.height,1,me,Pe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,F,0,0,0,te.width,te.height,ae.depth,me,te.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,F,re,te.width,te.height,ae.depth,0,te.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?J&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,F,0,0,0,te.width,te.height,ae.depth,me,G,te.data):n.texImage3D(t.TEXTURE_2D_ARRAY,F,re,te.width,te.height,ae.depth,0,me,G,te.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ye&&H&&n.texStorage2D(t.TEXTURE_2D,he,re,Ee[0].width,Ee[0].height);for(let F=0,Q=Ee.length;F<Q;F++)te=Ee[F],T.format!==ki?me!==null?ye?J&&n.compressedTexSubImage2D(t.TEXTURE_2D,F,0,0,te.width,te.height,me,te.data):n.compressedTexImage2D(t.TEXTURE_2D,F,re,te.width,te.height,0,te.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?J&&n.texSubImage2D(t.TEXTURE_2D,F,0,0,te.width,te.height,me,G,te.data):n.texImage2D(t.TEXTURE_2D,F,re,te.width,te.height,0,me,G,te.data)}else if(T.isDataArrayTexture)if(ye){if(H&&n.texStorage3D(t.TEXTURE_2D_ARRAY,he,re,ae.width,ae.height,ae.depth),J)if(T.layerUpdates.size>0){const F=I0(ae.width,ae.height,T.format,T.type);for(const Q of T.layerUpdates){const pe=ae.data.subarray(Q*F/ae.data.BYTES_PER_ELEMENT,(Q+1)*F/ae.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Q,ae.width,ae.height,1,me,G,pe)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,me,G,ae.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,re,ae.width,ae.height,ae.depth,0,me,G,ae.data);else if(T.isData3DTexture)ye?(H&&n.texStorage3D(t.TEXTURE_3D,he,re,ae.width,ae.height,ae.depth),J&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,me,G,ae.data)):n.texImage3D(t.TEXTURE_3D,0,re,ae.width,ae.height,ae.depth,0,me,G,ae.data);else if(T.isFramebufferTexture){if(H)if(ye)n.texStorage2D(t.TEXTURE_2D,he,re,ae.width,ae.height);else{let F=ae.width,Q=ae.height;for(let pe=0;pe<he;pe++)n.texImage2D(t.TEXTURE_2D,pe,re,F,Q,0,me,G,null),F>>=1,Q>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const F=t.canvas;if(F.hasAttribute("layoutsubtree")||F.setAttribute("layoutsubtree","true"),ae.parentNode!==F){F.appendChild(ae),d.add(T),F.onpaint=Q=>{const pe=Q.changedElements;for(const ue of d)pe.includes(ue.image)&&(ue.needsUpdate=!0)},F.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ae);else{const pe=t.RGBA,ue=t.RGBA,Pe=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,pe,ue,Pe,ae)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(ye&&H){const F=He(Ee[0]);n.texStorage2D(t.TEXTURE_2D,he,re,F.width,F.height)}for(let F=0,Q=Ee.length;F<Q;F++)te=Ee[F],ye?J&&n.texSubImage2D(t.TEXTURE_2D,F,0,0,me,G,te):n.texImage2D(t.TEXTURE_2D,F,re,me,G,te);T.generateMipmaps=!1}else if(ye){if(H){const F=He(ae);n.texStorage2D(t.TEXTURE_2D,he,re,F.width,F.height)}J&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,me,G,ae)}else n.texImage2D(t.TEXTURE_2D,0,re,me,G,ae);x(T)&&T.mipmapsAutoUpdate===!0&&M(de),we.__version=Se.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function We(N,T,K){if(T.image.length!==6)return;const de=ve(N,T),le=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+K);const Se=i.get(le);if(le.version!==Se.__version||de===!0){n.activeTexture(t.TEXTURE0+K);const we=rt.getPrimaries(rt.workingColorSpace),ne=T.colorSpace===Er?null:rt.getPrimaries(T.colorSpace),ae=T.colorSpace===Er||we===ne?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const me=T.isCompressedTexture||T.image[0].isCompressedTexture,G=T.image[0]&&T.image[0].isDataTexture,re=[];for(let ue=0;ue<6;ue++)!me&&!G?re[ue]=p(T.image[ue],!0,r.maxCubemapSize):re[ue]=G?T.image[ue].image:T.image[ue],re[ue]=De(T,re[ue]);const te=re[0],Ee=s.convert(T.format,T.colorSpace),ye=s.convert(T.type);let H=E(T.internalFormat,Ee,ye,T.normalized,T.colorSpace);const J=T.isVideoTexture!==!0,he=Se.__version===void 0||de===!0,F=le.dataReady;let Q=S(T,te);ge(t.TEXTURE_CUBE_MAP,T);let pe;if(T.isDepthTexture){if(H=_(T.format===Cr,T.type),he)if(J)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,H,te.width,te.height);else for(let ue=0;ue<6;ue++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,H,te.width,te.height,0,Ee,ye,null)}else if(me){J&&he&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Q,H,te.width,te.height);for(let ue=0;ue<6;ue++){pe=re[ue].mipmaps;for(let Pe=0;Pe<pe.length;Pe++){const Ve=pe[Pe];T.format!==ki?Ee!==null?J?F&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe,0,0,Ve.width,Ve.height,Ee,Ve.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe,H,Ve.width,Ve.height,0,Ve.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?F&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe,0,0,Ve.width,Ve.height,Ee,ye,Ve.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe,H,Ve.width,Ve.height,0,Ee,ye,Ve.data)}}}else{if(pe=T.mipmaps,J&&he){pe.length>0&&Q++;const ue=He(re[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Q,H,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(G){J?F&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,re[ue].width,re[ue].height,Ee,ye,re[ue].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,H,re[ue].width,re[ue].height,0,Ee,ye,re[ue].data);for(let Pe=0;Pe<pe.length;Pe++){const je=pe[Pe].image[ue].image;J?F&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe+1,0,0,je.width,je.height,Ee,ye,je.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe+1,H,je.width,je.height,0,Ee,ye,je.data)}}else{J?F&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ee,ye,re[ue]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,H,Ee,ye,re[ue]);for(let Pe=0;Pe<pe.length;Pe++){const Ve=pe[Pe];J?F&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe+1,0,0,Ee,ye,Ve.image[ue]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Pe+1,H,Ee,ye,Ve.image[ue])}}}x(T)&&T.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),Se.__version=le.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Ze(N,T,K,de,le,Se){const we=s.convert(K.format,K.colorSpace),ne=s.convert(K.type),ae=E(K.internalFormat,we,ne,K.normalized,K.colorSpace),me=i.get(T),G=i.get(K);if(G.__renderTarget=T,!me.__hasExternalTextures){const re=Math.max(1,T.width>>Se),te=Math.max(1,T.height>>Se);le===t.TEXTURE_3D||le===t.TEXTURE_2D_ARRAY?n.texImage3D(le,Se,ae,re,te,T.depth,0,we,ne,null):n.texImage2D(le,Se,ae,re,te,0,we,ne,null)}n.bindFramebuffer(t.FRAMEBUFFER,N),Te(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,de,le,G.__webglTexture,0,mt(T)):(le===t.TEXTURE_2D||le>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,de,le,G.__webglTexture,Se),n.bindFramebuffer(t.FRAMEBUFFER,null)}function hn(N,T,K){if(t.bindRenderbuffer(t.RENDERBUFFER,N),T.depthBuffer){const de=T.depthTexture,le=de&&de.isDepthTexture?de.type:null,Se=_(T.stencilBuffer,le),we=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Te(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,mt(T),Se,T.width,T.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,mt(T),Se,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Se,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,we,t.RENDERBUFFER,N)}else{const de=T.textures;for(let le=0;le<de.length;le++){const Se=de[le],we=s.convert(Se.format,Se.colorSpace),ne=s.convert(Se.type),ae=E(Se.internalFormat,we,ne,Se.normalized,Se.colorSpace);Te(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,mt(T),ae,T.width,T.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,mt(T),ae,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ae,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function wt(N,T,K){const de=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=i.get(T.depthTexture);le.__renderTarget=T;const Se=de?T.depthTexture.image[0]:T.depthTexture.image;(!le.__webglTexture||Se.width!==T.width||Se.height!==T.height)&&(Se.width=T.width,Se.height=T.height,T.depthTexture.needsUpdate=!0),de?fe(T.depthTexture,0):ie(T.depthTexture,0);const we=le.__webglTexture,ne=mt(T),ae=de?t.TEXTURE_CUBE_MAP_POSITIVE_X+K:t.TEXTURE_2D,me=T.depthTexture.format===Cr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Vr)Te(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,ae,we,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,me,ae,we,0);else if(T.depthTexture.format===Cr)Te(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,ae,we,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,me,ae,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(N){const T=i.get(N),K=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const de=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),de){const le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,de.removeEventListener("dispose",le)};de.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=de}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let de=0;de<6;de++)wt(T.__webglFramebuffer[de],N,de);else N.texture.mipmaps.length>0?wt(T.__webglFramebuffer[0],N,0):wt(T.__webglFramebuffer,N,0);else if(K){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]===void 0)T.__webglDepthbuffer[de]=t.createRenderbuffer(),hn(T.__webglDepthbuffer[de],N,!1);else{const le=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=T.__webglDepthbuffer[de];t.bindRenderbuffer(t.RENDERBUFFER,Se),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,Se)}}else if(N.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),hn(T.__webglDepthbuffer,N,!1);else{const le=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Se),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,Se)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ct(N,T,K){const de=i.get(N);T!==void 0&&Ze(de.__webglFramebuffer,N,N.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),K!==void 0&&Rt(N)}function Ot(N){const T=N.texture,K=i.get(N),de=i.get(T);N.addEventListener("dispose",D),R(N);const le=N.textures,Se=N.isWebGLCubeRenderTarget===!0,we=le.length>1;if(we||(de.__webglTexture===void 0&&(de.__webglTexture=t.createTexture()),de.__version=T.version,o.memory.textures++),Se){K.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0){K.__webglFramebuffer[ne]=[];for(let ae=0;ae<T.mipmaps.length;ae++)K.__webglFramebuffer[ne][ae]=t.createFramebuffer()}else K.__webglFramebuffer[ne]=t.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let ne=0;ne<T.mipmaps.length;ne++)K.__webglFramebuffer[ne]=t.createFramebuffer()}else K.__webglFramebuffer=t.createFramebuffer();if(we)for(let ne=0,ae=le.length;ne<ae;ne++){const me=i.get(le[ne]);me.__webglTexture===void 0&&(me.__webglTexture=t.createTexture(),o.memory.textures++)}if(N.samples>0&&Te(N)===!1){K.__webglMultisampledFramebuffer=t.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ne=0;ne<le.length;ne++){const ae=le[ne];K.__webglColorRenderbuffer[ne]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,K.__webglColorRenderbuffer[ne]);const me=s.convert(ae.format,ae.colorSpace),G=s.convert(ae.type),re=E(ae.internalFormat,me,G,ae.normalized,ae.colorSpace,N.isXRRenderTarget===!0),te=mt(N);t.renderbufferStorageMultisample(t.RENDERBUFFER,te,re,N.width,N.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ne,t.RENDERBUFFER,K.__webglColorRenderbuffer[ne])}t.bindRenderbuffer(t.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=t.createRenderbuffer(),hn(K.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Se){n.bindTexture(t.TEXTURE_CUBE_MAP,de.__webglTexture),ge(t.TEXTURE_CUBE_MAP,T);for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)Ze(K.__webglFramebuffer[ne][ae],N,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ae);else Ze(K.__webglFramebuffer[ne],N,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);x(T)?M(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(we){for(let ne=0,ae=le.length;ne<ae;ne++){const me=le[ne],G=i.get(me);let re=t.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(re=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(re,G.__webglTexture),ge(re,me),Ze(K.__webglFramebuffer,N,me,t.COLOR_ATTACHMENT0+ne,re,0),x(me)&&M(re)}n.unbindTexture()}else{let ne=t.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ne=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ne,de.__webglTexture),ge(ne,T),T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)Ze(K.__webglFramebuffer[ae],N,T,t.COLOR_ATTACHMENT0,ne,ae);else Ze(K.__webglFramebuffer,N,T,t.COLOR_ATTACHMENT0,ne,0);x(T)?M(ne):T.mipmaps.length>0&&t.texParameteri(ne,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}N.depthBuffer&&Rt(N)}function I(N){const T=N.textures;for(let K=0,de=T.length;K<de;K++){const le=T[K];if(x(le)&&le.mipmapsAutoUpdate===!0){const Se=w(N),we=i.get(le).__webglTexture;n.bindTexture(Se,we),M(Se),n.unbindTexture()}}}const nn=[];function st(N){if(N.samples>0){if(Te(N)===!1){const T=N.textures,K=N.width,de=N.height;let le=t.COLOR_BUFFER_BIT;const Se=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=i.get(N),ne=T.length>1;if(ne)for(let me=0;me<T.length;me++)n.bindFramebuffer(t.FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,we.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let me=0;me<T.length;me++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(le|=t.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(le|=t.STENCIL_BUFFER_BIT)),ne){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,we.__webglColorRenderbuffer[me]);const G=i.get(T[me]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,G,0)}t.blitFramebuffer(0,0,K,de,0,0,K,de,le,t.NEAREST),l===!0&&(nn.length=0,nn.push(t.COLOR_ATTACHMENT0+me),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&nn.push(Se),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,nn))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ne)for(let me=0;me<T.length;me++){n.bindFramebuffer(t.FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,we.__webglColorRenderbuffer[me]);const G=i.get(T[me]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,we.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,G,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const T=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function mt(N){return Math.min(r.maxSamples,N.samples)}function Te(N){const T=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function gt(N){const T=o.render.frame;f.get(N)!==T&&(f.set(N,T),N.update())}function De(N,T){const K=N.colorSpace,de=N.format,le=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==Bc&&K!==Er&&(rt.getTransfer(K)===pt?(de!==ki||le!==Qn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",K)),T}function He(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=z,this.getTextureUnits=B,this.setTextureUnits=$,this.setTexture2D=ie,this.setTexture2DArray=ce,this.setTexture3D=se,this.setTextureCube=fe,this.rebindTextures=Ct,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=Te,this.dispose=k}function xA(t,e){function n(i,r=Er){let s;const o=rt.getTransfer(r);if(i===Qn)return t.UNSIGNED_BYTE;if(i===gp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===vp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===q_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===$_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===X_)return t.BYTE;if(i===Y_)return t.SHORT;if(i===Pa)return t.UNSIGNED_SHORT;if(i===mp)return t.INT;if(i===Vi)return t.UNSIGNED_INT;if(i===wi)return t.FLOAT;if(i===Dn)return t.HALF_FLOAT;if(i===K_)return t.ALPHA;if(i===Z_)return t.RGB;if(i===ki)return t.RGBA;if(i===Vr)return t.DEPTH_COMPONENT;if(i===Cr)return t.DEPTH_STENCIL;if(i===_p)return t.RED;if(i===xp)return t.RED_INTEGER;if(i===ys)return t.RG;if(i===yp)return t.RG_INTEGER;if(i===Mp)return t.RGBA_INTEGER;if(i===oc||i===ac||i===lc||i===cc)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===oc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===oc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ac)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lh||i===Ih||i===Dh||i===Nh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Lh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ih)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uh||i===Fh||i===Oh||i===zh||i===kh||i===zc||i===Bh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Uh||i===Fh)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Oh)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===zh)return s.COMPRESSED_R11_EAC;if(i===kh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===zc)return s.COMPRESSED_RG11_EAC;if(i===Bh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gh||i===Hh||i===Vh||i===Wh||i===Xh||i===Yh||i===qh||i===$h||i===Kh||i===Zh||i===Qh||i===Jh||i===jh||i===ed)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Gh)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hh)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vh)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wh)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xh)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yh)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qh)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$h)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kh)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zh)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qh)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jh)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jh)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ed)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===td||i===nd||i===id)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===td)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===id)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rd||i===sd||i===kc||i===od)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===rd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===sd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===od)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===po?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const yA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class SA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new ux(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Ln({vertexShader:yA,fragmentShader:MA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Je(new Zr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wA extends ws{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,d=null,u=null,m=null,v=null;const y=typeof XRWebGLBinding<"u",g=new SA,h={},p=n.getContextAttributes();let x=null,M=null;const w=[],E=[],_=new Be;let S=null,R=null;const b=new kn;b.viewport=new Dt;const P=new kn;P.viewport=new Dt;const D=[b,P],W=new DS;let O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ie=w[Y];return ie===void 0&&(ie=new ju,w[Y]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Y){let ie=w[Y];return ie===void 0&&(ie=new ju,w[Y]=ie),ie.getGripSpace()},this.getHand=function(Y){let ie=w[Y];return ie===void 0&&(ie=new ju,w[Y]=ie),ie.getHandSpace()};function q(Y){const ie=E.indexOf(Y.inputSource);if(ie===-1)return;const ce=w[ie];ce!==void 0&&(ce.update(Y.inputSource,Y.frame,c||o),ce.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",L);for(let Y=0;Y<w.length;Y++){const ie=E[Y];ie!==null&&(E[Y]=null,w[Y].disconnect(ie))}O=null,k=null,g.reset();for(const Y in h)delete h[Y];if(e.setRenderTarget(x),m=null,u=null,d=null,r=null,M=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),R!==null){const Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",U),r.addEventListener("inputsourceschange",L),p.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,se=null,fe=null;p.depth&&(fe=p.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ce=p.stencil?Cr:Vr,se=p.stencil?po:Vi);const _e={colorFormat:n.RGBA8,depthFormat:fe,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(_e),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Nn(u.textureWidth,u.textureHeight,{format:ki,type:Qn,depthTexture:new go(u.textureWidth,u.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ce={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,ce),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Nn(m.framebufferWidth,m.framebufferHeight,{format:ki,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),oe.setContext(r),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(Y){for(let ie=0;ie<Y.removed.length;ie++){const ce=Y.removed[ie],se=E.indexOf(ce);se>=0&&(E[se]=null,w[se].disconnect(ce))}for(let ie=0;ie<Y.added.length;ie++){const ce=Y.added[ie];let se=E.indexOf(ce);if(se===-1){for(let _e=0;_e<w.length;_e++)if(_e>=E.length){E.push(ce),se=_e;break}else if(E[_e]===null){E[_e]=ce,se=_e;break}if(se===-1)break}const fe=w[se];fe&&fe.connect(ce)}}function C(Y,ie){ie===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ie.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ie=Y.near,ce=Y.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),W.near=P.near=b.near=ie,W.far=P.far=b.far=ce,(O!==W.near||k!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),O=W.near,k=W.far),W.layers.mask=Y.layers.mask|6,b.layers.mask=W.layers.mask&-5,P.layers.mask=W.layers.mask&-3;const se=Y.parent,fe=W.cameras;C(W,se);for(let _e=0;_e<fe.length;_e++)C(fe[_e],se);W.projectionMatrix.copy(b.projectionMatrix),W.projectionMatrixInverse.copy(b.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),z(Y,W,se)};function z(Y,ie,ce){ce===null?Y.matrix.copy(ie.matrixWorld):(Y.matrix.copy(ce.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ie.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vc*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(Y){return h[Y]};let B=null;function $(Y,ie){if(f=ie.getViewerPose(c||o),v=ie,f!==null){const ce=f.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let se=!1;ce.length!==W.cameras.length&&(W.cameras.length=0,se=!0);for(let xe=0;xe<ce.length;xe++){const ge=ce[xe];let ve=null;if(m!==null)ve=m.getViewport(ge);else{const Ke=d.getViewSubImage(u,ge);ve=Ke.viewport,xe===0&&(e.setRenderTargetTextures(M,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(M))}let Ie=D[xe];Ie===void 0&&(Ie=new kn,Ie.layers.enable(xe),Ie.viewport=new Dt,D[xe]=Ie),Ie.matrix.fromArray(ge.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(ge.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(ve.x,ve.y,ve.width,ve.height),xe===0&&(W.matrix.copy(Ie.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),se===!0&&W.cameras.push(Ie)}const fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();const xe=d.getDepthInformation(ce[0]);xe&&xe.isValid&&xe.texture&&g.init(xe,r.renderState)}if(fe&&fe.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let xe=0;xe<ce.length;xe++){const ge=ce[xe].camera;if(ge){let ve=h[ge];ve||(ve=new ux,h[ge]=ve);const Ie=d.getCameraImage(ge);ve.sourceTexture=Ie}}}}for(let ce=0;ce<w.length;ce++){const se=E[ce],fe=w[ce];se!==null&&fe!==void 0&&fe.update(se,ie,c||o)}B&&B(Y,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),v=null}const oe=new gx;oe.setAnimationLoop($),this.setAnimationLoop=function(Y){B=Y},this.dispose=function(){}}}const EA=new _t,Ax=new Ye;Ax.set(-1,0,0,0,1,0,0,0,1);function TA(t,e){function n(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,fx(t)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function r(g,h,p,x,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(g,h):h.isMeshLambertMaterial?(s(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(g,h),d(g,h)):h.isMeshPhongMaterial?(s(g,h),f(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(g,h),u(g,h),h.isMeshPhysicalMaterial&&m(g,h,M)):h.isMeshMatcapMaterial?(s(g,h),v(g,h)):h.isMeshDepthMaterial?s(g,h):h.isMeshDistanceMaterial?(s(g,h),y(g,h)):h.isMeshNormalMaterial?s(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?l(g,h,p,x):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Sn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Sn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);const p=e.get(h),x=p.envMap,M=p.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(EA.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ax),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,p,x){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*p,g.scale.value=x*.5,h.map&&(g.map.value=h.map,n(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function f(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function d(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function u(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function m(g,h,p){g.ior.value=h.ior,h.diffuseRoughness>0&&(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Sn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=p.texture,g.transmissionSamplerSize.value.set(p.width,p.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,h){h.matcap&&(g.matcap.value=h.matcap)}function y(g,h){const p=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(p.matrixWorld),g.nearDistance.value=p.shadow.camera.near,g.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function AA(t,e,n,i){let r={},s={};function o(p,x){const M=x.program;i.uniformBlockBinding(p,M,r[p.id])}function a(p,x){let M=r[p.id];M===void 0&&(v(p),M=l(p),r[p.id]=M,p.addEventListener("dispose",g));const w=x.program;i.updateUBOMapping(p,w);const E=e.render.frame;s[p.id]!==E&&(c(p),s[p.id]=E)}function l(p){const x=t.createBuffer(),M=p.__size,w=p.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,M,w),t.bindBuffer(t.UNIFORM_BUFFER,null),x}function c(p){const x=r[p.id],M=p.uniforms,w=p.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let E=0,_=M.length;E<_;E++){const S=M[E];if(Array.isArray(S))for(let R=0,b=S.length;R<b;R++)f(S[R],E,R,w);else f(S,E,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(p,x,M,w){if(u(p,x,M,w)===!0){const E=p.__offset,_=p.value;if(Array.isArray(_)){let S=0;for(let R=0;R<_.length;R++){const b=_[R],P=y(b,!0);d(b,p.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,p.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,p.__data)}}function d(p,x,M){typeof p=="number"||typeof p=="boolean"?x[M]=p:p.isMatrix3?(x[M]=p.elements[0],x[M+1]=p.elements[1],x[M+2]=p.elements[2],x[M+3]=0,x[M+4]=p.elements[3],x[M+5]=p.elements[4],x[M+6]=p.elements[5],x[M+7]=0,x[M+8]=p.elements[6],x[M+9]=p.elements[7],x[M+10]=p.elements[8],x[M+11]=0):ArrayBuffer.isView(p)?x.set(p.subarray(0,x.length-M),M):p.toArray(x,M)}function u(p,x,M,w){const E=p.value,_=x+"_"+M;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const S=w[_];let R=!1;for(let b=0;b<E.length;b++)m(E[b],S,b)===!0&&(R=!0);return R}return m(E,w,_)}function m(p,x,M){if(x[M]===void 0)return typeof p=="number"||typeof p=="boolean"?x[M]=p:ArrayBuffer.isView(p)?x[M]=p.slice():x[M]=p.clone(),!0;{const w=x[M];if(typeof p=="number"||typeof p=="boolean"){if(w!==p)return x[M]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(w.equals(p)===!1)return w.copy(p),!0}}return!1}function v(p){const x=p.uniforms;let M=0;const w=16;for(let _=0,S=x.length;_<S;_++){const R=Array.isArray(x[_])?x[_]:[x[_]];for(let b=0,P=R.length;b<P;b++){const D=R[b],W=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(x[_])||Array.isArray(D.value);let k=M;for(let U=0,L=W.length;U<L;U++){const C=W[U],z=y(C,O),B=M%w,$=B%z.boundary,oe=B+$;M+=$,oe!==0&&w-oe<z.storage&&(M+=w-oe),U===0&&(k=M),M+=z.storage}const q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((M-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}const E=M%w;return E>0&&(M+=w-E),p.__size=M,p.__cache={},this}function y(p,x){const M={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(M.boundary=4,M.storage=4):p.isVector2?(M.boundary=8,M.storage=8):p.isVector3||p.isColor?(M.boundary=16,M.storage=12):p.isVector4?(M.boundary=16,M.storage=16):p.isMatrix3?(M.boundary=16,M.storage=48):p.isMatrix4?(M.boundary=16,M.storage=64):p.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(M.boundary=16,M.storage=p.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",p),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(p){const x=p.target;x.removeEventListener("dispose",g),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function h(){for(const p in r)t.deleteBuffer(r[p]);r={},s={}}return{bind:o,update:a,dispose:h}}const bA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ii=null;function RA(){return Ii===null&&(Ii=new ax(bA,16,16,ys,Dn),Ii.name="DFG_LUT",Ii.minFilter=Gn,Ii.magFilter=Gn,Ii.wrapS=er,Ii.wrapT=er,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}class CA{constructor(e={}){const{canvas:n=W1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Qn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;const y=m,g=new Set([Mp,yp,xp]),h=new Set([Qn,Vi,Pa,po,gp,vp]),p=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const _=[],S=[];let R=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let P=!1,D=null,W=null,O=null,k=null;this._outputColorSpace=Zn;let q=0,U=0,L=null,C=-1,z=null;const B=new Dt,$=new Dt;let oe=null;const Y=new ke(0);let ie=0,ce=n.width,se=n.height,fe=1,_e=null,Ge=null;const xe=new Dt(0,0,ce,se),ge=new Dt(0,0,ce,se);let ve=!1;const Ie=new Ia,Ke=new Ap;let ut=!1,We=!1;const Ze=new _t,hn=new V,wt=new Dt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function Ot(){return L===null?fe:1}let I=i;function nn(A,X){return n.getContext(A,X)}let st,mt,Te,gt,De,He,N,T,K,de,le,Se,we,ne,ae,me,G,re,te,Ee,ye,H,J;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${lp}`),n.addEventListener("webglcontextlost",Q,!1),n.addEventListener("webglcontextrestored",pe,!1),n.addEventListener("webglcontextcreationerror",ue,!1),I===null){const X="webgl2";if(I=nn(X,A),I===null)throw nn(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(A){throw n.removeEventListener("webglcontextlost",Q,!1),n.removeEventListener("webglcontextrestored",pe,!1),n.removeEventListener("webglcontextcreationerror",ue,!1),dt("WebGLRenderer: "+A.message),A}function he(){st=new IT(I),st.init(),ye=new xA(I,st),mt=new MT(I,st,e,ye),Te=new vA(I,st),mt.reversedDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),W=I.createFramebuffer(),O=I.createFramebuffer(),k=I.createFramebuffer(),gt=new UT(I),De=new iA,He=new _A(I,st,Te,De,mt,ye,gt),N=new LT(b),T=new OS(I),H=new xT(I,T),K=new DT(I,T,gt,H),de=new OT(I,K,T,H,gt),re=new FT(I,mt,He),ae=new ST(De),le=new nA(b,N,st,mt,H,ae),Se=new TA(b,De),we=new sA,ne=new fA(st),G=new _T(b,N,Te,de,v,l),me=new gA(b,de,mt),J=new AA(I,gt,mt,Te),te=new yT(I,st,gt),Ee=new NT(I,st,gt),gt.programs=le.programs,b.capabilities=mt,b.extensions=st,b.properties=De,b.renderLists=we,b.shadowMap=me,b.state=Te,b.info=gt}y!==Qn&&(R=new kT(y,n.width,n.height,a,r,s));const F=new wA(b,I);this.xr=F,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=st.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=st.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(A){A!==void 0&&(fe=A,this.setSize(ce,se,!1))},this.getSize=function(A){return A.set(ce,se)},this.setSize=function(A,X,ee=!0){if(F.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=A,se=X,n.width=Math.floor(A*fe),n.height=Math.floor(X*fe),ee===!0&&(n.style.width=A+"px",n.style.height=X+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(ce*fe,se*fe).floor()},this.setDrawingBufferSize=function(A,X,ee){ce=A,se=X,fe=ee,n.width=Math.floor(A*ee),n.height=Math.floor(X*ee),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(y===Qn){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(B)},this.getViewport=function(A){return A.copy(xe)},this.setViewport=function(A,X,ee,Z){A.isVector4?xe.set(A.x,A.y,A.z,A.w):xe.set(A,X,ee,Z),Te.viewport(B.copy(xe).multiplyScalar(Ot()).round())},this.getScissor=function(A){return A.copy(ge)},this.setScissor=function(A,X,ee,Z){A.isVector4?ge.set(A.x,A.y,A.z,A.w):ge.set(A,X,ee,Z),Te.scissor($.copy(ge).multiplyScalar(Ot()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(A){Te.setScissorTest(ve=A)},this.setOpaqueSort=function(A){_e=A},this.setTransparentSort=function(A){Ge=A},this.getClearColor=function(A){return A.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,ee=!0){let Z=0;if(A){let j=!1;if(L!==null){const be=L.texture.format;j=g.has(be)}if(j){const be=L.texture.type,Ue=h.has(be),Ae=G.getClearColor(),Le=G.getClearAlpha(),ze=Ae.r,qe=Ae.g,nt=Ae.b;Ue?(p[0]=ze,p[1]=qe,p[2]=nt,p[3]=Le,I.clearBufferuiv(I.COLOR,0,p)):(x[0]=ze,x[1]=qe,x[2]=nt,x[3]=Le,I.clearBufferiv(I.COLOR,0,x))}else Z|=I.COLOR_BUFFER_BIT}X&&(Z|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){n.removeEventListener("webglcontextlost",Q,!1),n.removeEventListener("webglcontextrestored",pe,!1),n.removeEventListener("webglcontextcreationerror",ue,!1),G.dispose(),we.dispose(),ne.dispose(),He.dispose(),De.dispose(),N.dispose(),de.dispose(),K.dispose(),H.dispose(),J.dispose(),le.dispose(),F.dispose(),F.removeEventListener("sessionstart",Yt),F.removeEventListener("sessionend",Ci),Ht.stop()};function Q(A){A.preventDefault(),s0("WebGLRenderer: Context Lost."),P=!0}function pe(){s0("WebGLRenderer: Context Restored."),P=!1;const A=gt.autoReset,X=me.enabled,ee=me.autoUpdate,Z=me.needsUpdate,j=me.type;he(),gt.autoReset=A,me.enabled=X,me.autoUpdate=ee,me.needsUpdate=Z,me.type=j}function ue(A){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Pe(A){const X=A.target;X.removeEventListener("dispose",Pe),Ve(X)}function Ve(A){je(A),De.remove(A)}function je(A){const X=De.get(A).programs;X!==void 0&&(X.forEach(function(ee){le.releaseProgram(ee)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,ee,Z,j,be){X===null&&(X=Rt);const Ue=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ae=Dx(A,X,ee,Z,j);Te.setMaterial(Z,Ue);let Le=ee.index,ze=1;if(Z.wireframe===!0){if(Le=K.getWireframeAttribute(ee),Le===void 0)return;ze=2}const qe=ee.drawRange,nt=ee.attributes.position;let Fe=qe.start*ze,it=(qe.start+qe.count)*ze;be!==null&&(Fe=Math.max(Fe,be.start*ze),it=Math.min(it,(be.start+be.count)*ze)),Le!==null?(Fe=Math.max(Fe,0),it=Math.min(it,Le.count)):nt!=null&&(Fe=Math.max(Fe,0),it=Math.min(it,nt.count));const Vt=it-Fe;if(Vt<0||Vt===1/0)return;H.setup(j,Z,Ae,ee,Le);let Mt,yt=te;if(Le!==null&&(Mt=T.get(Le),yt=Ee,yt.setIndex(Mt)),j.isMesh)Z.wireframe===!0?(Te.setLineWidth(Z.wireframeLinewidth*Ot()),yt.setMode(I.LINES)):yt.setMode(I.TRIANGLES);else if(j.isLine){let dn=Z.linewidth;dn===void 0&&(dn=1),Te.setLineWidth(dn*Ot()),j.isLineSegments?yt.setMode(I.LINES):j.isLineLoop?yt.setMode(I.LINE_LOOP):yt.setMode(I.LINE_STRIP)}else j.isPoints?yt.setMode(I.POINTS):j.isSprite&&yt.setMode(I.TRIANGLES);if(j.isBatchedMesh)if(st.get("WEBGL_multi_draw"))yt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const dn=j._multiDrawStarts,Oe=j._multiDrawCounts,An=j._multiDrawCount,ht=Le?T.get(Le).bytesPerElement:1,Qr=De.get(Z).currentProgram.getUniforms();for(let pn=0;pn<An;pn++)Qr.setValue(I,"_gl_DrawID",pn),yt.render(dn[pn]/ht,Oe[pn])}else if(j.isInstancedMesh)yt.renderInstances(Fe,Vt,j.count);else if(ee.isInstancedBufferGeometry){const dn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Oe=Math.min(ee.instanceCount,dn);yt.renderInstances(Fe,Vt,Oe)}else yt.render(Fe,Vt)};function tt(A,X,ee,Z){D!==null&&A.isNodeMaterial&&D.setObject(Z,A),ut===!0&&ae.setState(A,ee,!1),A.transparent===!0&&A.side===ai&&A.forceSinglePass===!1?(A.side=Sn,A.needsUpdate=!0,Ao(A,X,Z),A.side=xs,A.needsUpdate=!0,Ao(A,X,Z),A.side=ai):Ao(A,X,Z)}this.compile=function(A,X,ee=null){ee===null&&(ee=A),D!==null&&D.renderStart(A,X,ee),E=ne.get(ee),E.init(X),S.push(E),ee.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),A!==ee&&A.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),We=this.localClippingEnabled,ut=ae.init(this.clippingPlanes,We),ut===!0&&ae.setGlobalState(this.clippingPlanes,X),D!==null&&me.render(E.state.shadowsArray,ee,X);const Z=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const be=j.material;if(be)if(Array.isArray(be))for(let Ue=0;Ue<be.length;Ue++){const Ae=be[Ue];tt(Ae,ee,X,j),Z.add(Ae)}else tt(be,ee,X,j),Z.add(be)}),E=S.pop(),D!==null&&D.renderEnd(),Z},this.compileAsync=function(A,X,ee=null){const Z=this.compile(A,X,ee);return new Promise(j=>{function be(){if(Z.forEach(function(Ue){const Le=De.get(Ue).currentProgram;(Le===void 0||Le.isReady())&&Z.delete(Ue)}),Z.size===0){j(A);return}setTimeout(be,10)}st.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let ft=null;function xt(A){ft&&ft(A)}function Yt(){Ht.stop()}function Ci(){Ht.start()}const Ht=new gx;Ht.setAnimationLoop(xt),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(A){ft=A,F.setAnimationLoop(A),A===null?Ht.stop():Ht.start()},F.addEventListener("sessionstart",Yt),F.addEventListener("sessionend",Ci),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(A,X);const ee=F.enabled===!0&&F.isPresenting===!0,Z=R!==null&&(L===null||ee)&&R.begin(b,L);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),F.enabled===!0&&F.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(F.cameraAutoUpdate===!0&&F.updateCamera(X),X=F.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,X,L),E=ne.get(A,S.length),E.init(X),E.state.textureUnits=He.getTextureUnits(),S.push(E),Ze.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Ke.setFromArrayCamera(X):Ie.setFromProjectionMatrix(Ze,Ei,X.reversedDepth),We=this.localClippingEnabled,ut=ae.init(this.clippingPlanes,We),w=we.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,F.enabled===!0&&F.isPresenting===!0){const Ue=b.xr.getDepthSensingMesh();Ue!==null&&Yn(Ue,X,-1/0,b.sortObjects)}Yn(A,X,0,b.sortObjects),w.finish(),D!==null&&D.updateLights(E.state.lightsArray),b.sortObjects===!0&&w.sort(_e,Ge),Ct=F.enabled===!1||F.isPresenting===!1||F.hasDepthSensing()===!1,Ct&&G.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ut===!0&&ae.beginShadows();const j=E.state.shadowsArray;if(me.render(j,A,X),ut===!0&&ae.endShadows(),(Z&&R.hasRenderPass())===!1){const Ue=w.opaque,Ae=w.transmissive;if(E.setupLights(),X.isArrayCamera){const Le=X.cameras;if(Ae.length>0)for(let ze=0,qe=Le.length;ze<qe;ze++){const nt=Le[ze];ii(Ue,Ae,A,nt)}Ct&&G.render(A);for(let ze=0,qe=Le.length;ze<qe;ze++){const nt=Le[ze];hi(w,A,nt,nt.viewport)}}else Ae.length>0&&ii(Ue,Ae,A,X),Ct&&G.render(A),hi(w,A,X)}L!==null&&U===0&&(He.updateMultisampleRenderTarget(L),He.updateRenderTargetMipmap(L)),Z&&R.end(b),A.isScene===!0&&A.onAfterRender(b,A,X),H.resetDefaultState(),C=-1,z=null,S.pop(),S.length>0?(E=S[S.length-1],He.setTextureUnits(E.state.textureUnits),ut===!0&&ae.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,D!==null&&D.renderEnd()};function Yn(A,X,ee,Z){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const Ue=X.isArrayCamera?Ke:Ie;if(!A.frustumCulled||A.intersectsFrustum(Ue)){Z&&wt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ze);const Ae=de.update(A),Le=A.material;Le.visible&&w.push(A,Ae,Le,ee,wt.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){const Ue=X.isArrayCamera?Ke:Ie;if(!A.frustumCulled||A.intersectsFrustum(Ue)){const Ae=de.update(A),Le=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),wt.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),wt.copy(Ae.boundingSphere.center)),wt.applyMatrix4(A.matrixWorld).applyMatrix4(Ze)),Array.isArray(Le)){const ze=Ae.groups;for(let qe=0,nt=ze.length;qe<nt;qe++){const Fe=ze[qe],it=Le[Fe.materialIndex];it&&it.visible&&w.push(A,Ae,it,ee,wt.z,Fe,X)}}else Le.visible&&w.push(A,Ae,Le,ee,wt.z,null,X)}}}const be=A.children;for(let Ue=0,Ae=be.length;Ue<Ae;Ue++)Yn(be[Ue],X,ee,Z)}function hi(A,X,ee,Z){const{opaque:j,transmissive:be,transparent:Ue}=A;E.setupLightsView(ee),ut===!0&&ae.setGlobalState(b.clippingPlanes,ee),Z&&Te.viewport(B.copy(Z)),j.length>0&&di(j,X,ee),be.length>0&&di(be,X,ee),Ue.length>0&&di(Ue,X,ee),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function ii(A,X,ee,Z){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){const Fe=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new Nn(1,1,{generateMipmaps:!0,type:Fe?Dn:Qn,minFilter:Rr,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}const be=E.state.transmissionRenderTarget[Z.id],Ue=Z.viewport||B;be.setSize(Ue.z*b.transmissionResolutionScale,Ue.w*b.transmissionResolutionScale);const Ae=b.getRenderTarget(),Le=b.getActiveCubeFace(),ze=b.getActiveMipmapLevel();b.setRenderTarget(be),b.getClearColor(Y),ie=b.getClearAlpha(),ie<1&&b.setClearColor(16777215,.5),b.clear(),Ct&&G.render(ee);const qe=b.toneMapping;b.toneMapping=nr;const nt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),E.setupLightsView(Z),ut===!0&&ae.setGlobalState(b.clippingPlanes,Z),di(A,ee,Z),He.updateMultisampleRenderTarget(be),He.updateRenderTargetMipmap(be),st.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let it=0,Vt=X.length;it<Vt;it++){const Mt=X[it],{object:yt,geometry:dn,material:Oe,group:An}=Mt;if(Oe.side===ai&&yt.layers.test(Z.layers)){const ht=Oe.side;Oe.side=Sn,Oe.needsUpdate=!0,zp(yt,ee,Z,dn,Oe,An),Oe.side=ht,Oe.needsUpdate=!0,Fe=!0}}Fe===!0&&(He.updateMultisampleRenderTarget(be),He.updateRenderTargetMipmap(be))}b.setRenderTarget(Ae,Le,ze),b.setClearColor(Y,ie),nt!==void 0&&(Z.viewport=nt),b.toneMapping=qe}function di(A,X,ee){const Z=X.isScene===!0?X.overrideMaterial:null;for(let j=0,be=A.length;j<be;j++){const Ue=A[j],{object:Ae,geometry:Le,group:ze}=Ue;let qe=Ue.material;qe.allowOverride===!0&&Z!==null&&(qe=Z),Ae.layers.test(ee.layers)&&zp(Ae,X,ee,Le,qe,ze)}}function zp(A,X,ee,Z,j,be){D!==null&&j.isNodeMaterial&&D.setObject(A,j),A.onBeforeRender(b,X,ee,Z,j,be),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(b,X,ee,Z,A,be),j.transparent===!0&&j.side===ai&&j.forceSinglePass===!1?(j.side=Sn,j.needsUpdate=!0,b.renderBufferDirect(ee,X,Z,j,A,be),j.side=xs,j.needsUpdate=!0,b.renderBufferDirect(ee,X,Z,j,A,be),j.side=ai):b.renderBufferDirect(ee,X,Z,j,A,be),A.onAfterRender(b,X,ee,Z,j,be)}function kp(A){let X=0;for(const ee of A)ee.texture!==null&&X++;return X}function Ao(A,X,ee){X.isScene!==!0&&(X=Rt);const Z=De.get(A),j=E.state.lights,be=E.state.shadowsArray,Ue=j.state.version,Ae=le.getParameters(A,j.state,be,X,ee,E.state.lightProbeGridArray),Le=le.getProgramCacheKey(Ae);let ze=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,Z.fog=X.fog;const qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=N.get(A.envMap||Z.environment,qe),Z.envMapRotation=Z.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,ze===void 0&&(A.addEventListener("dispose",Pe),ze=new Map,Z.programs=ze,Z.programVariants=new Map);let nt=ze.get(Le);if(nt!==void 0){if(Z.currentProgram===nt&&Z.lightsStateVersion===Ue)return Gp(A,Ae),nt}else Ae.uniforms=le.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,ee,Ae),A.onBeforeCompile(Ae,b),nt=le.acquireProgram(Ae,Le),ze.set(Le,nt),Z.uniforms=Ae.uniforms;const Fe=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=ae.uniform),Gp(A,Ae),Z.needsLights=Ux(A),Z.lightsStateVersion=Ue,Z.needsLights&&(Fe.ambientLightColor.value=j.state.ambient,Fe.lightProbe.value=j.state.probe,Fe.sunLights.value=j.state.sun,Fe.sunLightShadows.value=j.state.sunShadow,Fe.directionalLights.value=j.state.directional,Fe.directionalLightShadows.value=j.state.directionalShadow,Fe.spotLights.value=j.state.spot,Fe.spotLightShadows.value=j.state.spotShadow,Fe.rectAreaLights.value=j.state.rectArea,Fe.ltc_1.value=j.state.rectAreaLTC1,Fe.ltc_2.value=j.state.rectAreaLTC2,Fe.pointLights.value=j.state.point,Fe.pointLightShadows.value=j.state.pointShadow,Fe.hemisphereLights.value=j.state.hemi,Fe.sunShadowMatrix.value=j.state.sunShadowMatrix,Fe.sunShadowCascade.value=j.state.sunShadowCascade,Fe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Fe.spotLightMatrix.value=j.state.spotLightMatrix,Fe.spotLightMap.value=j.state.spotLightMap,Fe.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.numLightProbeGrids=kp(E.state.lightProbeGridArray),Z.currentProgram=nt,Z.uniformsList=null,nt}function Ix(A,X,ee,Z,j){const be=De.get(A),Ue=be.currentProgram.id+","+Z+","+j;let Ae=be.programVariants.get(Ue);return Ae===void 0?(Ae=Ao(A,X,ee),be.programVariants.set(Ue,Ae)):(be.currentProgram=Ae,be.uniformsList=null,be.outputColorSpace=Z,be.toneMapping=j),Ae}function Bp(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=hc.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function Gp(A,X){const ee=De.get(A);ee.outputColorSpace=X.outputColorSpace,ee.batching=X.batching,ee.batchingColor=X.batchingColor,ee.instancing=X.instancing,ee.instancingColor=X.instancingColor,ee.instancingMorph=X.instancingMorph,ee.skinning=X.skinning,ee.morphTargets=X.morphTargets,ee.morphNormals=X.morphNormals,ee.morphColors=X.morphColors,ee.morphTargetsCount=X.morphTargetsCount,ee.numClippingPlanes=X.numClippingPlanes,ee.numIntersection=X.numClipIntersection,ee.vertexAlphas=X.vertexAlphas,ee.vertexTangents=X.vertexTangents,ee.toneMapping=X.toneMapping}function Dx(A,X,ee,Z,j){X.isScene!==!0&&(X=Rt),He.resetTextureUnits();const be=X.fog,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?X.environment:null,Ae=L===null?b.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:rt.workingColorSpace,Le=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,ze=N.get(Z.envMap||Ue,Le),qe=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,nt=!!ee.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Fe=!!ee.morphAttributes.position,it=!!ee.morphAttributes.normal,Vt=!!ee.morphAttributes.color;let Mt=nr;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Mt=b.toneMapping);const yt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,dn=yt!==void 0?yt.length:0,Oe=De.get(Z),An=E.state.lights;if(ut===!0&&(We===!0||A!==z)){const Pt=A===z&&Z.id===C;ae.setState(Z,A,Pt)}let ht=!1,Qr=!1;Z.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==An.state.version||j.isBatchedMesh&&Oe.batching===!1||!j.isBatchedMesh&&Oe.batching===!0||j.isBatchedMesh&&Oe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Oe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Oe.instancing===!1||!j.isInstancedMesh&&Oe.instancing===!0||j.isSkinnedMesh&&Oe.skinning===!1||!j.isSkinnedMesh&&Oe.skinning===!0||j.isInstancedMesh&&Oe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Oe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Oe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Oe.instancingMorph===!1&&j.morphTexture!==null||Oe.envMap!==ze||Z.fog===!0&&Oe.fog!==be||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ae.numPlanes||Oe.numIntersection!==ae.numIntersection)||Oe.vertexAlphas!==qe||Oe.vertexTangents!==nt||Oe.morphTargets!==Fe||Oe.morphNormals!==it||Oe.morphColors!==Vt||Oe.morphTargetsCount!==dn||Oe.numLightProbeGrids!==kp(E.state.lightProbeGridArray)?ht=!0:(Oe.outputColorSpace!==Ae||Oe.toneMapping!==Mt)&&(Qr=!0):(ht=!0,Oe.__version=Z.version);let pn=Oe.currentProgram;(ht===!0||Qr===!0)&&(pn=Qr===!0?Ix(Z,X,j,Ae,Mt):Ao(Z,X,j),D&&Z.isNodeMaterial&&D.onUpdateProgram(Z,pn,Oe));let Wa=!1,ur=!1,Jr=!1;const lt=pn.getUniforms(),rn=Oe.uniforms;if(Te.useProgram(pn.program)&&(Wa=!0,ur=!0,Jr=!0),Z.id!==C&&(C=Z.id,ur=!0),Wa||z!==A){Te.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),lt.setValue(I,"projectionMatrix",A.projectionMatrix),lt.setValue(I,"viewMatrix",A.matrixWorldInverse);const Jt=lt.map.cameraPosition;Jt!==void 0&&Jt.setValue(I,hn.setFromMatrixPosition(A.matrixWorld)),mt.logarithmicDepthBuffer&&lt.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&lt.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,ur=!0,Jr=!0)}if(Oe.needsLights&&(An.state.sunShadowMap.length>0&&lt.setValue(I,"sunShadowMap",An.state.sunShadowMap,He),An.state.directionalShadowMap.length>0&&lt.setValue(I,"directionalShadowMap",An.state.directionalShadowMap,He),An.state.spotShadowMap.length>0&&lt.setValue(I,"spotShadowMap",An.state.spotShadowMap,He),An.state.pointShadowMap.length>0&&lt.setValue(I,"pointShadowMap",An.state.pointShadowMap,He)),j.isSkinnedMesh){lt.setOptional(I,j,"bindMatrix"),lt.setOptional(I,j,"bindMatrixInverse");const Pt=j.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),lt.setValue(I,"boneTexture",Pt.boneTexture,He))}j.isBatchedMesh&&(lt.setOptional(I,j,"batchingTexture"),lt.setValue(I,"batchingTexture",j._matricesTexture,He),lt.setOptional(I,j,"batchingIdTexture"),lt.setValue(I,"batchingIdTexture",j._indirectTexture,He),lt.setOptional(I,j,"batchingColorTexture"),j._colorsTexture!==null&&lt.setValue(I,"batchingColorTexture",j._colorsTexture,He));const pi=ee.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&re.update(j,ee,pn),(ur||Oe.receiveShadow!==j.receiveShadow)&&(Oe.receiveShadow=j.receiveShadow,lt.setValue(I,"receiveShadow",j.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&X.environment!==null&&(rn.envMapIntensity.value=X.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=RA()),ur){if(lt.setValue(I,"toneMappingExposure",b.toneMappingExposure),Oe.needsLights&&Nx(rn,Jr),be&&Z.fog===!0&&Se.refreshFogUniforms(rn,be),Se.refreshMaterialUniforms(rn,Z,fe,se,E.state.transmissionRenderTarget[A.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){const Pt=M;let Jt=0;for(const Wi of E.state.lightProbeGridArray)Wi.texture!==null&&(Pt.textures[Jt]=Wi.texture,Pt.min[Jt]=Wi.boundingBox.min,Pt.max[Jt]=Wi.boundingBox.max,Pt.resolution[Jt]=Wi.resolution,Jt++);for(const Wi in Pt)Pt[Wi].length=Jt;rn.probesSH.value=Pt.textures,rn.probesMin.value=Pt.min,rn.probesMax.value=Pt.max,rn.probesResolution.value=Pt.resolution}hc.upload(I,Bp(Oe),rn,He)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(hc.upload(I,Bp(Oe),rn,He),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&lt.setValue(I,"center",j.center),lt.setValue(I,"modelViewMatrix",j.modelViewMatrix),lt.setValue(I,"normalMatrix",j.normalMatrix),lt.setValue(I,"modelMatrix",j.matrixWorld),Z.uniformsGroups!==void 0){const Pt=Z.uniformsGroups;for(let Jt=0,Wi=Pt.length;Jt<Wi;Jt++){const Vp=Pt[Jt];J.update(Vp,pn),J.bind(Vp,pn)}}return pn}function Nx(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Ux(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,X,ee){const Z=De.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),De.get(A.texture).__webglTexture=X,De.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ee,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const ee=De.get(A);ee.__webglFramebuffer=X,ee.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,ee=0){L=A,q=X,U=ee;let Z=null,j=!1,be=!1;if(A){const Ae=De.get(A);if(Ae.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(I.FRAMEBUFFER,Ae.__webglFramebuffer),B.copy(A.viewport),$.copy(A.scissor),oe=A.scissorTest,Te.viewport(B),Te.scissor($),Te.setScissorTest(oe),C=-1;return}else if(Ae.__webglFramebuffer===void 0)He.setupRenderTarget(A);else if(Ae.__hasExternalTextures)He.rebindTextures(A,De.get(A.texture).__webglTexture,De.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const qe=A.depthTexture;if(Ae.__boundDepthTexture!==qe){if(qe!==null&&De.has(qe)&&(A.width!==qe.image.width||A.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(A)}}const Le=A.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(be=!0);const ze=De.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ze[X])?Z=ze[X][ee]:Z=ze[X],j=!0):A.samples>0&&He.useMultisampledRTT(A)===!1?Z=De.get(A).__webglMultisampledFramebuffer:Array.isArray(ze)?Z=ze[ee]:Z=ze,B.copy(A.viewport),$.copy(A.scissor),oe=A.scissorTest}else B.copy(xe).multiplyScalar(fe).floor(),$.copy(ge).multiplyScalar(fe).floor(),oe=ve;if(ee!==0&&(Z=W),Te.bindFramebuffer(I.FRAMEBUFFER,Z)&&Te.drawBuffers(A,Z),Te.viewport(B),Te.scissor($),Te.setScissorTest(oe),j){const Ae=De.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ae.__webglTexture,ee)}else if(be){const Ae=X;for(let Le=0;Le<A.textures.length;Le++){const ze=De.get(A.textures[Le]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Le,ze.__webglTexture,ee,Ae)}}else if(A!==null&&ee!==0){const Ae=De.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ae.__webglTexture,ee)}C=-1};function Hp(A){const X=De.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=mt.textureFormatReadable(A.format),X.__typeReadable=mt.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,ee,Z,j,be,Ue,Ae=0){if(!(A&&A.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Le=Le[Ue],Array.isArray(Le)&&(Le=Le[0])),Le){Te.bindFramebuffer(I.FRAMEBUFFER,Le);try{const ze=A.textures[Ae],qe=ze.format,nt=ze.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ae);const Fe=Hp(ze);if(Fe.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-Z&&ee>=0&&ee<=A.height-j&&I.readPixels(X,ee,Z,j,ye.convert(qe),ye.convert(nt),be)}finally{const ze=L!==null?De.get(L).__webglFramebuffer:null;Te.bindFramebuffer(I.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(A,X,ee,Z,j,be,Ue,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Le=Le[Ue],Array.isArray(Le)&&(Le=Le[0])),Le)if(X>=0&&X<=A.width-Z&&ee>=0&&ee<=A.height-j){Te.bindFramebuffer(I.FRAMEBUFFER,Le);const ze=A.textures[Ae],qe=ze.format,nt=ze.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ae);const Fe=Hp(ze);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,it),I.bufferData(I.PIXEL_PACK_BUFFER,be.byteLength,I.STREAM_READ),I.readPixels(X,ee,Z,j,ye.convert(qe),ye.convert(nt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);const Vt=L!==null?De.get(L).__webglFramebuffer:null;Te.bindFramebuffer(I.FRAMEBUFFER,Vt);const Mt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await X1(I,Mt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,it),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,be),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(it),I.deleteSync(Mt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,ee=0){const Z=Math.pow(2,-ee),j=Math.floor(A.image.width*Z),be=Math.floor(A.image.height*Z),Ue=X!==null?X.x:0,Ae=X!==null?X.y:0;He.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,ee,0,0,Ue,Ae,j,be),Te.unbindTexture()},this.copyTextureToTexture=function(A,X,ee=null,Z=null,j=0,be=0){let Ue,Ae,Le,ze,qe,nt,Fe,it,Vt;const Mt=A.isCompressedTexture?A.mipmaps[be]:A.image;if(ee!==null)Ue=ee.max.x-ee.min.x,Ae=ee.max.y-ee.min.y,Le=ee.isBox3?ee.max.z-ee.min.z:1,ze=ee.min.x,qe=ee.min.y,nt=ee.isBox3?ee.min.z:0;else{const lt=Math.pow(2,-j);Ue=Math.floor(Mt.width*lt),Ae=Math.floor(Mt.height*lt),A.isDataArrayTexture?Le=Mt.depth:A.isData3DTexture?Le=Math.floor(Mt.depth*lt):Le=1,ze=0,qe=0,nt=0}Z!==null?(Fe=Z.x,it=Z.y,Vt=Z.z):(Fe=0,it=0,Vt=0);const yt=ye.convert(X.format),dn=ye.convert(X.type);let Oe;X.isData3DTexture?(He.setTexture3D(X,0),Oe=I.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(He.setTexture2DArray(X,0),Oe=I.TEXTURE_2D_ARRAY):(He.setTexture2D(X,0),Oe=I.TEXTURE_2D),Te.activeTexture(I.TEXTURE0),Te.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,X.flipY),Te.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Te.pixelStorei(I.UNPACK_ALIGNMENT,X.unpackAlignment);const An=Te.getParameter(I.UNPACK_ROW_LENGTH),ht=Te.getParameter(I.UNPACK_IMAGE_HEIGHT),Qr=Te.getParameter(I.UNPACK_SKIP_PIXELS),pn=Te.getParameter(I.UNPACK_SKIP_ROWS),Wa=Te.getParameter(I.UNPACK_SKIP_IMAGES);Te.pixelStorei(I.UNPACK_ROW_LENGTH,Mt.width),Te.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt.height),Te.pixelStorei(I.UNPACK_SKIP_PIXELS,ze),Te.pixelStorei(I.UNPACK_SKIP_ROWS,qe),Te.pixelStorei(I.UNPACK_SKIP_IMAGES,nt);const ur=A.isDataArrayTexture||A.isData3DTexture,Jr=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const lt=De.get(A),rn=De.get(X),pi=De.get(lt.__renderTarget),Pt=De.get(rn.__renderTarget);Te.bindFramebuffer(I.READ_FRAMEBUFFER,pi.__webglFramebuffer),Te.bindFramebuffer(I.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Jt=0;Jt<Le;Jt++)ur&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,De.get(A).__webglTexture,j,nt+Jt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,De.get(X).__webglTexture,be,Vt+Jt)),I.blitFramebuffer(ze,qe,ze+Ue,qe+Ae,Fe,it,Fe+Ue,it+Ae,I.DEPTH_BUFFER_BIT,I.NEAREST);Te.bindFramebuffer(I.READ_FRAMEBUFFER,null),Te.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||De.has(A)){const lt=De.get(A),rn=De.get(X);Te.bindFramebuffer(I.READ_FRAMEBUFFER,O),Te.bindFramebuffer(I.DRAW_FRAMEBUFFER,k);for(let pi=0;pi<Le;pi++)ur?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,lt.__webglTexture,j,nt+pi):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,lt.__webglTexture,j),Jr?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,rn.__webglTexture,be,Vt+pi):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,rn.__webglTexture,be),j!==0?I.blitFramebuffer(ze,qe,ze+Ue,qe+Ae,Fe,it,Fe+Ue,it+Ae,I.COLOR_BUFFER_BIT,I.NEAREST):Jr?I.copyTexSubImage3D(Oe,be,Fe,it,Vt+pi,ze,qe,Ue,Ae):I.copyTexSubImage2D(Oe,be,Fe,it,ze,qe,Ue,Ae);Te.bindFramebuffer(I.READ_FRAMEBUFFER,null),Te.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Jr?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Oe,be,Fe,it,Vt,Ue,Ae,Le,yt,dn,Mt.data):X.isCompressedArrayTexture?I.compressedTexSubImage3D(Oe,be,Fe,it,Vt,Ue,Ae,Le,yt,Mt.data):I.texSubImage3D(Oe,be,Fe,it,Vt,Ue,Ae,Le,yt,dn,Mt):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,be,Fe,it,Ue,Ae,yt,dn,Mt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,be,Fe,it,Mt.width,Mt.height,yt,Mt.data):I.texSubImage2D(I.TEXTURE_2D,be,Fe,it,Ue,Ae,yt,dn,Mt);Te.pixelStorei(I.UNPACK_ROW_LENGTH,An),Te.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ht),Te.pixelStorei(I.UNPACK_SKIP_PIXELS,Qr),Te.pixelStorei(I.UNPACK_SKIP_ROWS,pn),Te.pixelStorei(I.UNPACK_SKIP_IMAGES,Wa),be===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&I.generateMipmap(Oe),Te.unbindTexture()},this.initRenderTarget=function(A){De.get(A).__webglFramebuffer===void 0&&He.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?He.setTextureCube(A,0):A.isData3DTexture?He.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?He.setTexture2DArray(A,0):He.setTexture2D(A,0),Te.unbindTexture()},this.resetState=function(){q=0,U=0,L=null,Te.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),n.unpackColorSpace=rt._getUnpackColorSpace()}}const dc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class To{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const PA=new Cp(-1,1,1,-1,0,1);class LA extends Gt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}}const IA=new LA;class Lp{constructor(e){this._mesh=new Je(IA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,PA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class DA extends To{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Ln?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Na.clone(e.uniforms),this.material=new Ln({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Lp(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class eg extends To{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class NA extends To{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class UA{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Be);this._width=i.width,this._height=i.height,n=new Nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new DA(dc),this.copyPass.material.blending=ds,this.timer=new NS}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}eg!==void 0&&(o instanceof eg?i=!0:o instanceof NA&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class FA extends To{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ke}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const OA={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ke(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class _o extends To{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Be(e.x,e.y):new Be(256,256),this.clearColor=new ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Nn(s,o,{type:Dn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new Nn(s,o,{type:Dn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new Nn(s,o,{type:Dn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),o=Math.round(o/2)}const a=OA;this.highPassUniforms=Na.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ln({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Be(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Na.clone(dc.uniforms),this.blendMaterial=new Ln({uniforms:this.copyUniforms,vertexShader:dc.vertexShader,fragmentShader:dc.fragmentShader,premultipliedAlpha:!0,blending:kr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ke,this._oldClearAlpha=1,this._basic=new Hi,this._fsQuad=new Lp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Be(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=_o.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=_o.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new Ln({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Be(.5,.5)},direction:{value:new Be(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ln({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}_o.BlurDirectionX=new Be(1,0);_o.BlurDirectionY=new Be(0,1);const Dl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class zA extends To{constructor(){super(),this.isOutputPass=!0,this.uniforms=Na.clone(Dl.uniforms),this.material=new hx({name:Dl.name,uniforms:this.uniforms,vertexShader:Dl.vertexShader,fragmentShader:Dl.fragmentShader}),this._fsQuad=new Lp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},rt.getTransfer(this._outputColorSpace)===pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===cp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===up?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===du?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===dp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===hp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const kA=98,yn=t=>kA*Math.pow(2,t/12),xf=[[0,7,15],[3,10,14],[-4,8,12],[-2,5,14],[0,8,15],[-5,7,11]],BA=[-12,-9,-16,-14,-12,-17],tg=[24,22,19,15,26,27,19,17];function GA(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.gain.value=.9,i.connect(n);const r=e.createBuffer(2,Math.floor(e.sampleRate*2.1),e.sampleRate);for(let U=0;U<2;U+=1){const L=r.getChannelData(U);for(let C=0;C<L.length;C+=1)L[C]=(Math.random()*2-1)*Math.pow(1-C/L.length,3)}const s=e.createConvolver();s.buffer=r;const o=e.createGain();o.gain.value=.3,s.connect(o).connect(n);const a=e.createGain();a.connect(s);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=l.getChannelData(0);for(let U=0;U<c.length;U+=1)c[U]=Math.random()*2-1;const f=()=>{const U=e.createBufferSource();return U.buffer=l,U.loop=!0,U.start(),U},d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=320,d.Q.value=.6;const u=e.createGain();u.gain.value=.08,f().connect(d).connect(u).connect(i);const m=e.createBiquadFilter();m.type="bandpass",m.frequency.value=1100,m.Q.value=5;const v=e.createGain();v.gain.value=0,f().connect(m).connect(v).connect(i);const y=e.createBiquadFilter();y.type="lowpass",y.frequency.value=420,y.Q.value=.6;const g=e.createGain();g.gain.value=0,y.connect(g).connect(i),g.connect(a);const h=xf[0].map(U=>[-7,7].map(L=>{const C=e.createOscillator();return C.type="sawtooth",C.frequency.value=yn(U),C.detune.value=L,C.connect(y),C.start(),C})),p=e.createGain();p.gain.value=0,p.connect(i);const x=[50,100,150.5],M=x.map((U,L)=>{const C=e.createOscillator();C.type=L===0?"sine":"triangle",C.frequency.value=U;const z=e.createGain();return z.gain.value=[.5,.35,.16][L],C.connect(z).connect(p),C.start(),C}),w=e.createOscillator();w.type="sawtooth";const E=e.createBiquadFilter();E.type="lowpass",E.frequency.value=900;const _=e.createGain();_.gain.value=0,w.connect(E).connect(_).connect(i),_.connect(a),w.start();const S=(U,L)=>{if(L<=0)return;const C=e.createGain();C.gain.value=L,U.connect(C).connect(a)},R=(U,L,C,z,B,$,oe=.3,Y=.008)=>{const ie=e.createOscillator(),ce=e.createGain();ie.type=U,ie.frequency.setValueAtTime(L,z),C!==L&&ie.frequency.exponentialRampToValueAtTime(Math.max(20,C),z+B),ce.gain.setValueAtTime(1e-4,z),ce.gain.exponentialRampToValueAtTime($,z+Y),ce.gain.exponentialRampToValueAtTime(1e-4,z+B),ie.connect(ce).connect(i),S(ce,oe),ie.start(z),ie.stop(z+B+.05)},b=(U,L,C,z,B,$,oe=.2,Y=.01,ie=.8)=>{const ce=e.createBufferSource();ce.buffer=l,ce.loop=!0;const se=e.createBiquadFilter();se.type=U,se.Q.value=ie,se.frequency.setValueAtTime(L,z),C!==L&&se.frequency.exponentialRampToValueAtTime(C,z+B);const fe=e.createGain();fe.gain.setValueAtTime(1e-4,z),fe.gain.exponentialRampToValueAtTime($,z+Y),fe.gain.exponentialRampToValueAtTime(1e-4,z+B),ce.connect(se).connect(fe).connect(i),S(fe,oe),ce.start(z,Math.random()),ce.stop(z+B+.05)},P=(U,L,C)=>{for(let z=0;z<6;z+=1){const B=L*(1-z*.06)*(1+(Math.random()-.5)*.05);R("sawtooth",B*1.25,B*.86,U+z*.105,.09,C*(1-z*.1),.5,.012),R("sine",B*2.5,B*1.9,U+z*.105,.08,C*.6,.4,.01)}};let D=0,W=0,O=0,k=0,q=0;return{update(U,L){q+=U;const C=e.currentTime;d.frequency.setTargetAtTime(280+Math.sin(q*.21)*90+L.rush*620,C,.15),u.gain.setTargetAtTime(.07+Math.sin(q*.33)*.025+L.rush*.32,C,.12),m.frequency.setTargetAtTime(800+L.rush*1500,C,.15),v.gain.setTargetAtTime(Math.max(0,L.rush-.35)*.16,C,.12),y.frequency.setTargetAtTime(380+L.lit*1500+L.danger*300,C,.8),g.gain.setTargetAtTime(.034+L.lit*.022,C,1.2),p.gain.setTargetAtTime(L.hum*(L.running?.26:.07),C,.2),M.forEach((B,$)=>B.frequency.setTargetAtTime(x[$]*(L.running?1.12:1),C,.6)),C>=W&&(W=C+6.4,D=(D+1)%xf.length,h.forEach((B,$)=>B.forEach(oe=>oe.frequency.setTargetAtTime(yn(xf[D][$]),C,.7))));const z=L.danger>.25;for(k<C-1&&(k=C);k<C+.12;){const B=O%16,$=yn(BA[D]);if((B===0||B===6||B===10)&&R("triangle",$,$,k,.42,.15,.1,.012),z&&(B===3||B===13)&&R("triangle",$*1.5,$*1.5,k,.24,.1,.1,.01),(B%4===2||z&&B%2===1)&&b("highpass",6800,6800,k,.045,.018+L.danger*.02,.1,.002),L.lit>.2&&(B===4||B===12)&&b("bandpass",1900,1500,k,.13,.05,.4,.002),Math.random()<.05+L.lit*.17&&B%2===0){const oe=yn(tg[(O*5+D*3)%tg.length]-(L.lit>.5?0:12));R("triangle",oe,oe,k,.85,.028+L.lit*.018,.9,.05)}O+=1,k+=.2}},crank(U){const L=e.currentTime;_.gain.setTargetAtTime(U>0?.05:0,L,.05),w.frequency.setTargetAtTime(60+U*260+Math.sin(q*22)*6,L,.05),E.frequency.setTargetAtTime(400+U*1800,L,.05)},play(U,L=1){const C=e.currentTime+.004;U==="jump"?(b("bandpass",500,1300,C,.14,.12,.1),R("sine",190,300,C,.12,.06,0)):U==="step"?b("lowpass",620+Math.random()*260,200,C,.06,.09*L,.05,.003):U==="land"?(R("sine",110,42,C,.2,.1+.28*L,.1),b("lowpass",900,160,C,.18,.1+.25*L,.15,.004)):U==="open"?(b("bandpass",300,1500,C,.26,.4,.25,.03,.9),R("triangle",150,240,C+.05,.18,.09,.2),b("lowpass",420,120,C+.14,.12,.35,.2,.004)):U==="fold"?b("bandpass",1300,300,C,.18,.24,.15,.02):U==="dash"?(b("bandpass",420,2900,C,.24,.42,.2,.015,1.2),R("sine",240,90,C,.2,.12,.1)):U==="fire"?(b("highpass",2400,5200,C,.09,.24,.3,.002),R("square",760,220,C,.1,.06,.3,.002),R("triangle",1450,1380,C+.1,.32,.12,.8,.002),b("bandpass",700,1900,C+.1,.5,.14,.2,.05,3)):U==="refused"?R("square",180,130,C,.09,.05,0):U==="arrive"?(R("sine",150,60,C,.14,.2,.1),R("triangle",900,700,C,.09,.07,.4,.002)):U==="pop"?(b("bandpass",1500,400,C,.12,.7,.4,.001,.5),R("square",420,90,C,.08,.16,.3,.001),b("highpass",3e3,5200,C+.05,.9,.09,.3,.06)):U==="giggle"?P(C+.06,330,.05):U==="loosed"?P(C,520,.022):U==="noticed"?(R("square",280,420,C,.14,.1,.4,.01),R("square",420,400,C+.15,.2,.1,.4,.01)):U==="throw"?b("bandpass",900,500,C,.18,.18,.1,.05,1.4):U==="burst"?(R("triangle",1250,700,C,.1,.16,.4,.001),b("highpass",1600,4200,C,.7,.22,.3,.01)):U==="hurt"?(R("sawtooth",170,55,C,.25,.26,.2),b("lowpass",700,150,C,.26,.5,.2,.003)):U==="down"?(R("sine",130,38,C,.24,.5,.2,.003),b("lowpass",1500,200,C,.16,.5,.2,.002),R("triangle",620,300,C+.03,.22,.1,.5,.003)):U==="power"?(R("sine",44,88,C,1.7,.5,.2,.1),b("lowpass",260,2600,C,1.5,.3,.5,.5),[0,7,12,15,19,24].forEach((z,B)=>R("sawtooth",yn(z+12),yn(z+12),C+.3+B*.12,1.9,.045,1,.03)),[24,31,36].forEach((z,B)=>R("triangle",yn(z),yn(z),C+1.1+B*.1,2.2,.06,1,.01))):U==="ready"?R("sine",yn(31),yn(31),C,.16,.035,.4):U==="win"?([0,4,7,12,16,19,24,28].forEach((z,B)=>R("triangle",yn(z+12),yn(z+12),C+B*.13,2.6,.11,1,.02)),[0,7,12,16].forEach(z=>R("sawtooth",yn(z),yn(z),C+1.1,3.6,.05,1,.35)),b("lowpass",200,3200,C,2.2,.26,.5,1.2)):([12,11,8,3,0].forEach((z,B)=>R("triangle",yn(z),yn(z-.4),C+B*.28,1.6,.13,.9,.03)),P(C+1.5,260,.05))}}}function Wr(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Br(t,e,n,i){const r=new Float32Array(t*t),s=Wr(i);let o=.5,a=0,l=e;for(let c=0;c<n;c+=1){const f=new Float32Array(l*l);for(let u=0;u<f.length;u+=1)f[u]=s();const d=t/l;for(let u=0;u<t;u+=1){const m=u/d,v=Math.floor(m)%l,y=(v+1)%l;let g=m-Math.floor(m);g=g*g*(3-2*g);for(let h=0;h<t;h+=1){const p=h/d,x=Math.floor(p)%l,M=(x+1)%l;let w=p-Math.floor(p);w=w*w*(3-2*w);const E=f[v*l+x],_=f[v*l+M],S=f[y*l+x],R=f[y*l+M];r[u*t+h]+=o*(E+(_-E)*w+(S-E)*g+(E-_-S+R)*w*g)}}a+=o,o*=.5,l*=2}for(let c=0;c<r.length;c+=1)r[c]/=a;return r}function ln(t,e,n){const i=new MS(t);return e&&(i.wrapS=Ca,i.wrapT=Ca),n&&(i.colorSpace=Zn),i.anisotropy=8,i.needsUpdate=!0,i}function cn(t){return t.getContext("2d",{willReadFrequently:!0})}function HA(t){const n=t.canvas2d(128,128),i=cn(n),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.55)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.12)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),ln(n,!1,!0)}function VA(t,e){const i=t.canvas2d(256,256),r=cn(i),s=r.createImageData(256,256),o=Br(256,3,5,e);for(let a=0;a<256;a+=1)for(let l=0;l<256;l+=1){const c=a*256+l,f=(l-256/2)/(256/2),d=(a-256/2)/(256/2),u=Math.max(0,1-Math.sqrt(f*f+d*d)),m=Math.max(0,o[c]-.3)*1.6*u*u;s.data[c*4]=255,s.data[c*4+1]=255,s.data[c*4+2]=255,s.data[c*4+3]=Math.min(255,m*255)}return r.putImageData(s,0,0),ln(i,!1,!0)}function Xc(t,e,n,i=!0){const r=t.canvas2d(e,e),s=cn(r),o=s.createImageData(e,e);for(let a=0;a<e*e;a+=1){const l=Math.max(0,Math.min(255,n[a]*255));o.data[a*4]=l,o.data[a*4+1]=l,o.data[a*4+2]=l,o.data[a*4+3]=255}return s.putImageData(o,0,0),ln(r,i,!1)}function ng(t,e,n){const s=Wr(n),o=t.canvas2d(1024,1024),a=cn(o),l=t.canvas2d(1024,1024),c=cn(l),f=t.canvas2d(1024,1024),d=cn(f),u=t.canvas2d(1024/2,1024/2),m=cn(u);if(m.scale(.5,.5),a.fillStyle=e===0?"#8d6d66":"#a8a397",a.fillRect(0,0,1024,1024),c.fillStyle="#9a9a9a",c.fillRect(0,0,1024,1024),d.fillStyle="#000000",d.fillRect(0,0,1024,1024),m.fillStyle="#e6e6e6",m.fillRect(0,0,1024,1024),e===0)for(let y=0;y<1024;y+=8){const g=y/8%2===0?0:8;for(let h=-8;h<1024;h+=16){const p=Math.floor(s()*46)-23;a.fillStyle=`rgb(${141+p}, ${102+p}, ${92+p})`,a.fillRect(h+g+1,y+1,14,6),c.fillStyle="#b4b4b4",c.fillRect(h+g+1,y+1,14,6)}}else for(let y=0;y<1024;y+=32)for(let g=0;g<1024;g+=64){const h=Math.floor(s()*26)-13;a.fillStyle=`rgb(${170+h}, ${165+h}, ${152+h})`,a.fillRect(g+1,y+1,62,30)}const v=["#ffc56e","#ffb14f","#ffd694","#ffe6bd","#9fd4ff","#ff9d5c"];for(let y=0;y<8;y+=1)for(let g=0;g<8;g+=1){const h=g*128,p=y*128,x=e===0?62:70,M=e===0?84:94,w=h+(128-x)/2,E=p+(e===0?22:12);a.fillStyle=e===0?"#c0b3a0":"#7a6748",a.fillRect(w-7,E-7,x+14,M+14),c.fillStyle="#d8d8d8",c.fillRect(w-7,E-7,x+14,M+14),a.fillStyle="#141c28",a.fillRect(w,E,x,M);const _=a.createLinearGradient(w,E,w+x,E+M);if(_.addColorStop(0,"rgba(120, 160, 205, 0.55)"),_.addColorStop(.45,"rgba(60, 88, 124, 0.25)"),_.addColorStop(1,"rgba(20, 30, 50, 0.1)"),a.fillStyle=_,a.fillRect(w,E,x,M),c.fillStyle="#303030",c.fillRect(w,E,x,M),m.fillStyle="#2c2c2c",m.fillRect(w,E,x,M),s()<.62){d.globalAlpha=.55+s()*.45,d.fillStyle=v[Math.floor(s()*v.length)],d.fillRect(w,E,x,M),d.globalAlpha=1;const R=d.createLinearGradient(0,E,0,E+M);R.addColorStop(0,"rgba(0, 0, 0, 0)"),R.addColorStop(1,"rgba(0, 0, 0, 0.5)"),d.fillStyle=R,d.fillRect(w,E,x,M),s()<.4&&(d.fillStyle="rgba(30, 10, 4, 0.75)",d.fillRect(w,E,x,M*(.2+s()*.35))),s()<.3&&(d.fillStyle="rgba(30, 10, 4, 0.6)",d.fillRect(w,E,x*.22,M),d.fillRect(w+x*.78,E,x*.22,M))}const S=e===0?"#d6ccba":"#5b4c36";for(const R of[a,d])R.fillStyle=R===a?S:"#000000",R.fillRect(w+x/2-2,E,4,M),R.fillRect(w,E+M*(e===0?.48:.3),x,4);a.fillStyle=e===0?"#cfc4b2":"#8d7a58",a.fillRect(w-11,E+M+5,x+22,8),c.fillStyle="#ffffff",c.fillRect(w-11,E+M+5,x+22,8);for(let R=0;R<4;R+=1)a.fillStyle=`rgba(18, 20, 28, ${.08+s()*.14})`,a.fillRect(w-8+s()*(x+12),E+M+13,2+s()*5,20+s()*30)}if(e===1)for(let y=0;y<=8;y+=1){const g=y*128-11,h=a.createLinearGradient(g,0,g+22,0);h.addColorStop(0,"#d8d2c2"),h.addColorStop(1,"#8f897c"),a.fillStyle=h,a.fillRect(g,0,22,1024),c.fillStyle="#ffffff",c.fillRect(g,0,22,1024)}return{map:ln(o,!0,!0),bump:ln(l,!0,!1),glow:ln(f,!0,!0),rough:ln(u,!0,!1)}}function WA(t,e){const i=Br(512,4,6,e),r=Br(512,128,2,e+3),s=Br(512,3,3,e+9),o=t.canvas2d(512,512),a=cn(o),l=a.createImageData(512,512),c=new Float32Array(512*512),f=new Float32Array(512*512);for(let d=0;d<512;d+=1)for(let u=0;u<512;u+=1){const m=d*512+u,v=u%128<4||(d+Math.floor(u/128)%2*128)%256<4?1:0,y=Math.min(1,Math.max(0,(s[m]-.56)*9)),g=(.62+(i[m]-.5)*.7+(r[m]-.5)*.28)*(1-v*.35)*(1-y*.45);l.data[m*4]=Math.min(255,128*g),l.data[m*4+1]=Math.min(255,136*g),l.data[m*4+2]=Math.min(255,150*g),l.data[m*4+3]=255,c[m]=.45+((r[m]-.5)*.7+(i[m]-.5)*.3)*(1-y)+v*.3,f[m]=.95-y*.82}return a.putImageData(l,0,0),{map:ln(o,!0,!0),bump:Xc(t,512,c),rough:Xc(t,512,f)}}function bx(t,e){const i=Br(256,3,6,e),r=t.canvas2d(256,256),s=cn(r),o=s.createImageData(256,256),a=new Float32Array(256*256);for(let l=0;l<256;l+=1)for(let c=0;c<256;c+=1){const f=l*256+c,d=Math.min(1,Math.max(0,(i[f]-.6)*9)),u=205+(i[f]-.5)*110,m=l%64<2?.62:1;o.data[f*4]=Math.min(255,(u-d*50)*m),o.data[f*4+1]=Math.min(255,(u-d*95)*m),o.data[f*4+2]=Math.min(255,(u-d*125)*m),o.data[f*4+3]=255;const v=Math.hypot(c%32-16,l%64-9)<2.6?.4:0;a[f]=.4+(i[f]-.5)*.3+v-(l%64<2?.3:0)}return s.putImageData(o,0,0),{map:ln(r,!0,!0),bump:Xc(t,256,a)}}function Ip(t,e){const i=Br(256,5,4,e),r=t.canvas2d(256,256),s=cn(r),o=s.createImageData(256,256),a=new Float32Array(256*256);for(let l=0;l<256;l+=1)for(let c=0;c<256;c+=1){const f=l*256+c,d=.5+.25*Math.sin(c*Math.PI/4)+.25*Math.sin(l*Math.PI/4),u=170+i[f]*90+d*24;for(let m=0;m<3;m+=1)o.data[f*4+m]=Math.min(255,u);o.data[f*4+3]=255,a[f]=d*.6+i[f]*.4}return s.putImageData(o,0,0),{map:ln(r,!0,!0),bump:Xc(t,256,a)}}function XA(t){const n=t.canvas2d(512,512),i=cn(n);i.fillStyle="#f4e4c4",i.fillRect(0,0,512,512);for(let s=0;s<4;s+=1)i.fillStyle=s%2===0?"#ef6b46":"#f3b24d",i.fillRect(60+s*118,0,56,512);i.strokeStyle="rgba(70, 40, 30, 0.55)",i.lineWidth=3,i.setLineDash([9,7]);for(let s=0;s<5;s+=1)i.beginPath(),i.moveTo(56+s*118,0),i.lineTo(56+s*118,512),i.stroke();i.setLineDash([]);const r=Br(128,8,3,91);for(let s=0;s<128;s+=1)for(let o=0;o<128;o+=1)i.fillStyle=`rgba(60, 40, 40, ${(r[s*128+o]*.2).toFixed(3)})`,i.fillRect(o*4,s*4,4,4);return ln(n,!1,!0)}function YA(t){const e=t.canvas2d(512,256),n=cn(e);for(let i=0;i<12;i+=1)n.fillStyle=i%2===0?"#ffffff":"#c9a7b4",n.fillRect(i*512/12,0,512/12+1,256);for(const i of[128,384]){n.strokeStyle="#3a1626",n.fillStyle="#3a1626",n.lineWidth=9,n.lineCap="round",n.beginPath(),n.arc(i,118,30,0,Math.PI),n.closePath(),n.fill();for(const r of[-1,1])n.beginPath(),n.arc(i+r*26,98,13,Math.PI+.2,-.2),n.stroke();n.fillStyle="#ff8f7a",n.beginPath(),n.arc(i,138,13,0,Math.PI*2),n.fill()}return ln(e,!0,!0)}const ig=6;function qA(t){const e=t.canvas2d(1024,1152),n=cn(e);n.fillStyle="#000000",n.fillRect(0,0,1024,1152);const i=[["HOTEL ORLO","#ff7a59"],["VESPER ELECTRIC","#ffd27a"],["MOTH & SONS","#63e0d0"],["THE LARK","#ff9fbe"],["NIGHT FERRY","#8fc4ff"],["PELLA TEA","#ffc05c"]];return n.textAlign="center",n.textBaseline="middle",i.forEach(([r,s],o)=>{const a=o*192;n.strokeStyle=s,n.lineWidth=7,n.strokeRect(18,a+18,988,156),n.fillStyle=s,n.font="700 112px Georgia, serif",n.fillText(r,512,a+100,920)}),ln(e,!1,!0)}function $A(t,e){const i=t.canvas2d(512,512),r=cn(i),s=t.canvas2d(512,512),o=cn(s),a=Br(512,8,5,e),l=r.createImageData(512,512);for(let c=0;c<512*512;c+=1){const f=34+a[c]*44;l.data[c*4]=f,l.data[c*4+1]=f+4,l.data[c*4+2]=f+11,l.data[c*4+3]=255}r.putImageData(l,0,0),r.fillStyle="rgba(210, 205, 180, 0.7)";for(let c=0;c<8;c+=1)r.fillRect(c*64+12,509,34,3),r.fillRect(c*64+12,0,34,3),r.fillRect(0,c*64+12,3,34),r.fillRect(509,c*64+12,3,34);o.fillStyle="#000000",o.fillRect(0,0,512,512);for(const[c,f]of[[40,40],[256,34],[472,40],[34,256],[478,256],[40,472],[256,478],[472,472]]){const d=o.createRadialGradient(c,f,2,c,f,80);d.addColorStop(0,"rgba(255, 196, 116, 1)"),d.addColorStop(.4,"rgba(255, 150, 70, 0.4)"),d.addColorStop(1,"rgba(255, 120, 40, 0)"),o.fillStyle=d,o.fillRect(c-80,f-80,160,160)}return{map:ln(i,!0,!0),glow:ln(s,!0,!0)}}function Rx(t){const e=t.canvas2d(8,256),n=cn(e),i=n.createLinearGradient(0,0,0,256);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.35,"rgba(255, 255, 255, 0.42)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=i,n.fillRect(0,0,8,256),ln(e,!1,!0)}function KA(t){const e=t.canvas2d(512,512),n=cn(e),i=n.createRadialGradient(256,256,40,256,256,256);i.addColorStop(0,"rgba(255, 214, 140, 0.55)"),i.addColorStop(.8,"rgba(255, 170, 90, 0.18)"),i.addColorStop(1,"rgba(255, 150, 70, 0)"),n.fillStyle=i,n.fillRect(0,0,512,512),n.fillStyle="#fff1cf",n.strokeStyle="#fff1cf",n.lineCap="round",n.beginPath(),n.arc(256,280,74,Math.PI,0),n.fill(),n.lineWidth=16;for(let r=0;r<7;r+=1){const s=Math.PI+r/6*Math.PI;n.beginPath(),n.moveTo(256+Math.cos(s)*100,280+Math.sin(s)*100),n.lineTo(256+Math.cos(s)*148,280+Math.sin(s)*148),n.stroke()}n.lineWidth=12;for(let r=0;r<3;r+=1){n.beginPath();for(let s=-110+r*22;s<=110-r*22;s+=5){const o=310+r*26+Math.sin(s*.1)*6;s===-110+r*22?n.moveTo(256+s,o):n.lineTo(256+s,o)}n.stroke()}return ln(e,!1,!0)}const Ho=1.25,ZA=8,rg=[16765503,16740241,6283440];class QA{constructor(e,n,i,r){this.plan=i,this.particles=r,this.all=[],this.matrix=new _t,this.turn=new $r,this.scale=new V,this.at=new V,this.way=new V,this.up=new V(0,1,0),this.rand=Wr(4711);const s=[],o=Wr(99);for(const u of i.towers){if(u.row===0&&(u.col===3||u.col===2||u.col===4))continue;const m=i.towers.find(y=>y.row===u.row&&y.col===u.col+1),v=i.towers.find(y=>y.col===u.col&&y.row===u.row+1);for(const y of[m,v]){if(!y||o()>.3+u.district*.08)continue;const g=.5,h=Math.min(u.top,y.top)+1+o()*9,p=o()<.45?2:1;for(let x=0;x<p;x+=1){const M=(o()-.5)*12,w=y.x-u.x,E=y.z-u.z,_=u.x+w*g+(Math.abs(E)>Math.abs(w)?M:0),S=u.z+E*g+(Math.abs(w)>Math.abs(E)?M:0),R=u.top<y.top?u:y,b=new V(Math.max(R.x0,Math.min(R.x1,_)),R.top+.3,Math.max(R.z0,Math.min(R.z1,S)));s.push({x:_,y:h+x*3.2,z:S,tie:b})}}}this.tied=s.length;for(const u of s)this.all.push(this.make(u.x,u.y,u.z,u.tie,!1));for(let u=0;u<ZA;u+=1)this.all.push(this.make(0,-50,0,new V(0,-50,0),!0));const a=this.all.length,l=Ip(e,63),c=YA(e),f=new qt(Ho,22,16);this.shells=new mf(f,new It({map:c,bumpMap:l.bump,bumpScale:.12,roughness:.22,metalness:0,emissive:16777215,emissiveMap:c,emissiveIntensity:.16}),a),this.knots=new mf(new $e(.16,.22,.62,10).translate(0,-Ho-.42,0),new It({color:12946237,bumpMap:l.bump,roughness:.35,metalness:.7}),a),this.strings=new mf(new $e(.025,.025,1,5).translate(0,.5,0),new It({color:14208952,map:l.map,roughness:.9}),a);const d=new ke;this.all.forEach((u,m)=>this.shells.setColorAt(m,d.setHex(u.loose?16734794:rg[m%rg.length])));for(const u of[this.shells,this.knots,this.strings])u.frustumCulled=!1,u.castShadow=u!==this.strings,n.add(u)}make(e,n,i,r,s){return{position:new V(e,n,i),home:new V(e,n,i),tie:r,loose:s,live:!s,grown:s?0:1,back:0,age:0,speed:0,phase:this.rand()*9}}get chasing(){let e=0;for(let n=this.tied;n<this.all.length;n+=1)this.all[n].live&&(e+=1);return e}nearest(e){let n=1/0;for(let i=this.tied;i<this.all.length;i+=1)this.all[i].live&&(n=Math.min(n,this.all[i].position.distanceTo(e)));return n}reset(){for(const e of this.all)e.live=!e.loose,e.grown=e.loose?0:1,e.back=0,e.position.copy(e.home)}release(e,n,i){for(let r=this.tied;r<this.all.length;r+=1){const s=this.all[r];if(s.live)continue;const o=Math.random()*Math.PI*2;s.position.set(e.x+Math.cos(o)*30,e.y+6+Math.random()*6,e.z+Math.sin(o)*30),s.live=!0,s.grown=0,s.age=0,s.speed=n,i.loosed();return}}hurry(e){for(let n=this.tied;n<this.all.length;n+=1)this.all[n].speed=Math.max(this.all[n].speed,e)}inSight(e,n,i,r){let s=null,o=r;for(const a of this.all){if(!a.live||a.grown<.5)continue;this.way.copy(a.position).sub(e);const l=this.way.dot(n);l<i||l>o||this.way.addScaledVector(n,-l).length()>Ho+.35+l*.012||this.plan.clear(e,a.position,!1)&&(s=a,o=l)}return s}pop(e){e.live=!1,e.back=40;const{x:n,y:i,z:r}=e.position,s=e.loose?[1.4,.4,.35]:[1.2,1,.4];this.particles.burst(n,i,r,26,9,.7,.28,s[0],s[1],s[2],-4);for(let o=0;o<26;o+=1){const a=Math.random()*Math.PI*2,l=Math.random()*1.6;this.particles.emit({x:n+Math.cos(a)*l,y:i+(Math.random()-.5)*2,z:r+Math.sin(a)*l,vx:Math.cos(a)*1.6,vy:.4,vz:Math.sin(a)*1.6,life:1.6+Math.random(),size:2.2,r:.1,g:.2,b:.12,lift:.2,drag:1})}}update(e,n,i,r){this.all.forEach((s,o)=>{if(!s.live){s.loose||(s.back-=e,s.back<=0&&(!i||s.home.distanceTo(i)>45)&&(s.live=!0,s.grown=0,s.position.copy(s.home))),this.matrix.makeScale(0,0,0),this.shells.setMatrixAt(o,this.matrix),this.knots.setMatrixAt(o,this.matrix),this.strings.setMatrixAt(o,this.matrix);return}if(s.grown=Math.min(1,s.grown+e*1.4),s.loose){if(s.age+=e,i){this.way.copy(i).sub(s.position);const m=this.way.length();if(m>95||s.age>45){s.live=!1;return}this.way.multiplyScalar(s.speed*e/Math.max(.1,m)),this.at.copy(s.position).add(this.way),this.plan.floor(this.at.x,this.at.z,400,.9,0)>this.at.y-Ho-.1&&m>3&&this.at.set(s.position.x+this.way.x*.35,s.position.y+e*6,s.position.z+this.way.z*.35),s.position.copy(this.at)}s.position.y+=Math.sin(n*2+s.phase)*e*.5,Math.random()<e*7&&this.particles.emit({x:s.position.x,y:s.position.y-1.9,z:s.position.z,vx:0,vy:-.6,vz:0,life:1.4,size:.9,r:.09,g:.17,b:.1})}else s.position.x=s.home.x+Math.sin(n*.6+s.phase)*.7,s.position.y=s.home.y+Math.sin(n*.9+s.phase*2)*.55,s.position.z=s.home.z+Math.cos(n*.5+s.phase)*.7;const{x:a,y:l,z:c}=s.position,f=i?Math.atan2(i.x-a,i.z-c):n*.2+s.phase;this.turn.setFromAxisAngle(this.up,f);const d=1+Math.sin(n*3+s.phase)*.025;this.scale.set(s.grown*d,s.grown*1.12/d,s.grown*d),this.matrix.compose(s.position,this.turn,this.scale),this.shells.setMatrixAt(o,this.matrix),this.knots.setMatrixAt(o,this.matrix),this.at.set(a,l-1.9*s.grown,c),s.loose?this.way.set(a+Math.sin(n*1.4+s.phase)*.5,l-5,c+Math.cos(n*1.2)*.5):this.way.copy(s.tie),this.way.sub(this.at);const u=Math.max(.1,this.way.length());if(this.turn.setFromUnitVectors(this.up,this.way.divideScalar(u)),this.matrix.compose(this.at,this.turn,this.scale.set(1,u,1)),this.strings.setMatrixAt(o,this.matrix),i&&r&&s.grown>.6){const m=Math.max(0,Math.abs(l-i.y)-.6);Math.hypot(a-i.x,m,c-i.z)<Ho+.35&&(this.pop(s),r.touched(s))}}),this.shells.instanceMatrix.needsUpdate=!0,this.knots.instanceMatrix.needsUpdate=!0,this.strings.instanceMatrix.needsUpdate=!0}}function JA(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new Gt;l.morphTargetsRelative=a;let c=0;for(let f=0;f<t.length;++f){const d=t[f];let u=0,m=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in d.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(d.attributes[v]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in d.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[v].length!==t[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;o[v]===void 0&&(o[v]=[]),o[v].push(d.morphAttributes[v]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(n)v=d.index.count;else if(d.attributes.position!==void 0)v=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,v,f),c+=v}}if(n){let f=0;const d=[];for(let u=0;u<t.length;++u){const m=t[u].index;for(let v=0;v<m.count;++v)d.push(m.getX(v)+f);f+=t[u].attributes.position.count}l.setIndex(d)}for(const f in s){const d=sg(s[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(const f in o){const d=o[f][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<d;++u){const m=[];for(let y=0;y<o[f].length;++y)m.push(o[f][y][u]);const v=sg(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(v)}}}return l}function sg(t){let e,n,i,r=-1,s=0;for(let c=0;c<t.length;++c){const f=t[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*n}const o=new e(s),a=new En(o,n,i);let l=0;for(let c=0;c<t.length;++c){const f=t[c];if(f.isInterleavedBufferAttribute){const d=l/n;for(let u=0,m=f.count;u<m;u++)for(let v=0;v<n;v++){const y=f.getComponent(u,v);a.setComponent(u+d,v,y)}}else o.set(f.array,l);l+=f.count*n}return r!==void 0&&(a.gpuType=r),a}const Nl=new ke,og=new Ri,ag=new $r,lg=new V,cg=new V,Ul=new _t;class Tt{constructor(){this.parts=[]}add(e,n,i={}){const r=e.index?e.toNonIndexed():e.clone();return Ul.compose(lg.set(i.x??0,i.y??0,i.z??0),ag.setFromEuler(og.set(i.rx??0,i.ry??0,i.rz??0)),cg.set(i.sx??1,i.sy??1,i.sz??1)),r.applyMatrix4(Ul),this.paint(r,n),this.parts.push(r),this}box(e,n,i,r,s,o,a,l=2,c=0){const f=new Pn(s,o,a).toNonIndexed(),d=f.getAttribute("uv"),u=f.getAttribute("normal");for(let m=0;m<d.count;m+=1){const v=Math.abs(u.getX(m)),y=Math.abs(u.getY(m)),g=v>.5?a:s,h=y>.5?a:o;d.setXY(m,d.getX(m)*g/l,d.getY(m)*h/l)}return Ul.compose(lg.set(n,i+o/2,r),ag.setFromEuler(og.set(0,c,0)),cg.set(1,1,1)),f.applyMatrix4(Ul),this.paint(f,e),this.parts.push(f),this}walls(e,n,i,r,s,o,a,l,c,f,d){const u=[],m=[],v=[],y=(h,p,x,M,w,E)=>{const _=Math.hypot(x-h,M-p),S=f,R=f+Math.max(1,Math.round(_/l*8))/8,b=d,P=d-(a-o)/c;u.push(h,o,p,x,o,M,x,a,M,h,o,p,x,a,M,h,a,p);for(let D=0;D<6;D+=1)m.push(w,0,E);v.push(S,P,R,P,R,b,S,P,R,b,S,b)};y(n,s,i,s,0,1),y(i,s,i,r,1,0),y(i,r,n,r,0,-1),y(n,r,n,s,-1,0);const g=new Gt;return g.setAttribute("position",new at(u,3)),g.setAttribute("normal",new at(m,3)),g.setAttribute("uv",new at(v,2)),this.paint(g,e),this.parts.push(g),this}slab(e,n,i,r,s,o,a){const l=new Zr(i-n,s-r).rotateX(-Math.PI/2).translate((n+i)/2,o,(r+s)/2).toNonIndexed(),c=l.getAttribute("uv"),f=l.getAttribute("position");for(let d=0;d<c.count;d+=1)c.setXY(d,f.getX(d)/a,f.getZ(d)/a);return this.paint(l,e),this.parts.push(l),this}build(){const e=this.parts.length>0?JA(this.parts,!1):new Gt;for(const n of this.parts)n.dispose();return this.parts=[],e}paint(e,n){Nl.setHex(n);const i=e.getAttribute("position").count,r=new Float32Array(i*3);for(let s=0;s<i;s+=1)r[s*3]=Nl.r,r[s*3+1]=Nl.g,r[s*3+2]=Nl.b;e.setAttribute("color",new En(r,3))}}const Ui=7,Tr=15,Pr=36,On=["Dockside","Copperworks","Crown Hill"],ug=1.4,jA=[[0,3],[6,7],[0,11]],eb=[[2,2],[2,5],[4,6],[4,9],[2,10],[2,13]],tb={tank:{w:3.4,d:3.4,h:6.4},cooler:{w:2.6,d:1.8,h:1.5},shed:{w:3.4,d:3,h:2.9},stack:{w:1.1,d:1.1,h:3.4},skylight:{w:3.6,d:2.4,h:1}},Cx=t=>t<=4?0:t<=8?1:2,nb=t=>(t-(Ui-1)/2)*Pr,Qo=t=>((Tr-1)/2-t)*Pr;function ib(t){const e=Wr(t),n=[],i=[],r=[];for(let u=0;u<Tr;u+=1)for(let m=0;m<Ui;m+=1){const v=Cx(u);let y="plain";u===0&&m===3&&(y="start"),u===Tr-1&&m===3&&(y="lamp"),jA.some(([U,L])=>U===m&&L===u)&&(y="generator"),eb.some(([U,L])=>U===m&&L===u)&&(y="vent");const g=nb(m)+(e()-.5)*3,h=Qo(u)+(e()-.5)*3,p=y==="generator"||y==="lamp",x=p?26:21+e()*5,M=p?26:21+e()*5,w=[15,21,28][v],E=[27,31,34][v],_=e();let S=w+(_*.55+_*_*.45)*E;u===1&&m>=2&&m<=4&&(S=Math.min(S,22)),y==="start"&&(S=34),y==="generator"&&(S=[26,36,47][v]),y==="lamp"&&(S=62),y==="vent"&&(S=w+6),S=Math.round(S*2)/2;const R=y==="plain"&&e()<.42,b={x0:g-x/2,x1:g+x/2,z0:h-M/2,z1:h+M/2},P=R?3.4:0,D={col:m,row:u,x:g,z:h,district:v,kind:y,x0:b.x0+P,x1:b.x1-P,z0:b.z0+P,z1:b.z1-P,top:S,shoulder:R?{...b,top:Math.round(S*(.62+e()*.16))}:null,style:e()<.5?0:1,seed:Math.floor(e()*1e6),props:[]},W=[{x0:D.x0,x1:D.x1,z0:D.z0,z1:D.z1,y0:0,y1:S,prop:!1}];D.shoulder&&W.push({x0:b.x0,x1:b.x1,z0:b.z0,z1:b.z1,y0:0,y1:D.shoulder.top,prop:!1});const O=[[-.62,-.62],[.62,-.62],[-.62,.62],[.62,.62],[0,-.66],[.66,0]],k=y==="start"?2:y==="lamp"?0:y==="generator"?4:y==="vent"?3:2+Math.floor(e()*4),q=["tank","cooler","shed","stack","skylight","cooler"];for(let U=0;U<k;U+=1){const L=O.splice(Math.floor(e()*O.length),1)[0],C=y==="generator"?U%2===0?"cooler":"stack":q[Math.floor(e()*q.length)],z=tb[C],B=(D.x0+D.x1)/2+L[0]*(D.x1-D.x0)/2,$=(D.z0+D.z1)/2+L[1]*(D.z1-D.z0)/2,oe=e()<.5,Y={x:(oe?z.d:z.w)/2,z:(oe?z.w:z.d)/2};D.props.push({kind:C,x:B,z:$,y:S,turn:oe?Math.PI/2:0,scale:1}),W.push({x0:B-Y.x,x1:B+Y.x,z0:$-Y.z,z1:$+Y.z,y0:S,y1:S+z.h,prop:!0})}y==="generator"&&W.push({x0:g-2.3,x1:g+2.3,z0:h-1.5,z1:h+1.5,y0:S,y1:S+2.9,prop:!0}),y==="lamp"&&W.push({x0:g-1.7,x1:g+1.7,z0:h-1.7,z1:h+1.7,y0:S,y1:S+1.6,prop:!0}),n.push(D),i.push(W),r.push(...W)}const s=i.map((u,m)=>{const v=Math.floor(m/Ui),y=m%Ui,g=[];for(let h=v-1;h<=v+1;h+=1)for(let p=y-1;p<=y+1;p+=1)h>=0&&h<Tr&&p>=0&&p<Ui&&g.push(...i[h*Ui+p]);return g}),o=(u,m)=>{const v=Math.max(0,Math.min(Ui-1,Math.round(u/Pr+(Ui-1)/2))),y=Math.max(0,Math.min(Tr-1,Math.round((Tr-1)/2-m/Pr)));return s[y*Ui+v]},a=(u,m,v,y,g=0)=>{let h=v,p=null,x=0;const M=1/(Math.abs(m.x)<1e-6?1e-6:m.x),w=1/(Math.abs(m.y)<1e-6?1e-6:m.y),E=1/(Math.abs(m.z)<1e-6?1e-6:m.z);for(const _ of r){if(_.prop&&!y)continue;const S=(_.x0-u.x)*M,R=(_.x1-u.x)*M,b=(_.y0-u.y)*w,P=(_.y1-u.y)*w,D=(_.z0-u.z)*E,W=(_.z1-u.z)*E,O=Math.min(S,R),k=Math.min(b,P),q=Math.min(D,W),U=Math.max(O,k,q);Math.min(Math.max(S,R),Math.max(b,P),Math.max(D,W))<U||U<g||U>=h||(h=U,p=_,x=U===O?0:U===k?1:2)}return p?{distance:h,box:p,nx:x===0?-Math.sign(m.x):0,ny:x===1?-Math.sign(m.y):0,nz:x===2?-Math.sign(m.z):0}:null},l=new V,c=(u,m,v)=>{l.copy(m).sub(u);const y=l.length();return y<.01?!0:(l.divideScalar(y),a(u,l,y-.35,v)===null)},f=(u,m,v,y,g)=>{let h=-1;for(const p of o(u,m))p.y1>v+g||p.y1<=h||u<p.x0-y||u>p.x1+y||m<p.z0-y||m>p.z1+y||(h=p.y1);return h},d=u=>n.filter(m=>m.kind===u);return{towers:n,start:d("start")[0],generators:d("generator"),lamp:d("lamp")[0],vents:d("vent"),near:o,ray:a,clear:c,floor:f}}function Yc(t,e,n,i,r){let s=!1;for(const o of t.near(e.x,e.z)){if(e.y>=o.y1-.02||e.y+i<=o.y0)continue;const a=Math.max(o.x0,Math.min(o.x1,e.x)),l=Math.max(o.z0,Math.min(o.z1,e.z)),c=e.x-a,f=e.z-l,d=Math.hypot(c,f);if(d>=n)continue;if(o.y1-e.y<=r){e.y=o.y1;continue}if(s=!0,d>1e-4){e.x=a+c/d*n,e.z=l+f/d*n;continue}const u=e.x-o.x0,m=o.x1-e.x,v=e.z-o.z0,y=o.z1-e.z,g=Math.min(u,m,v,y);g===u?e.x=o.x0-n:g===m?e.x=o.x1+n:g===v?e.z=o.z0-n:e.z=o.z1+n}return s}const rb=62,sb=620;function Fl(t,e,n){t.onBeforeCompile=i=>{i.uniforms.uGen=e.uGen,i.uniforms.uWave=e.uWave,i.uniforms.uTime=e.uTime,i.vertexShader=`varying vec3 vCity;
${i.vertexShader}`.replace("#include <fog_vertex>",`#include <fog_vertex>
  vCity = (modelMatrix * vec4(transformed, 1.0)).xyz;`);const r=n?`vec2 pane = floor(vEmissiveMapUv * 8.0);
  float pick = fract(sin(dot(pane, vec2(12.9898, 78.233))) * 43758.5453);
  float candle = step(0.982, pick) * (0.3 + 0.08 * sin(uTime * 9.0 + pick * 400.0));`:"float candle = 0.0;";i.fragmentShader=`varying vec3 vCity;
uniform vec2 uGen;
uniform float uWave;
uniform float uTime;
${i.fragmentShader}`.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  {
  ${r}
  float reach = distance(vCity.xz, uGen);
  float on = 1.0 - smoothstep(uWave - 10.0, uWave, reach);
  float front = on * (1.0 - smoothstep(0.0, 34.0, uWave - reach));
  float stutter = front > 0.02 ? 0.65 + 0.35 * sin(uTime * 40.0 + floor(vCity.y / 3.6) * 2.1) : 1.0;
  totalEmissiveRadiance *= max(candle, on * stutter * (1.0 + front * 1.6));
  }`)},t.customProgramCacheKey=()=>n?"powered-windows":"powered-plain"}const yf=[[12159608,10255732,9211799,11113852],[11187384,12759439,9412774,11898228],[13222580,10726845,12101518,10135458]],Ol=5661551,fg=12170148;function ob(t,e,n){for(const i of n.props){const{x:r,z:s,y:o,turn:a}=i;if(i.kind==="tank"){for(const l of[-1,1])for(const c of[-1,1])t.box(4866104,r+l*1.15,o,s+c*1.15,.22,2.4,.22,1);t.box(4866104,r,o+2.2,s,3,.25,3,1),t.add(new $e(1.55,1.65,3,16),10120008,{x:r,y:o+3.9,z:s});for(const l of[2.9,3.9,4.9])t.add(new $e(1.67,1.67,.1,16),3817286,{x:r,y:o+l,z:s});t.add(new Da(1.85,1.1,16),4148055,{x:r,y:o+5.95,z:s})}else if(i.kind==="cooler")t.box(9148317,r,o,s,2.6,1.3,1.8,1.4,a),t.add(new $e(.7,.7,.2,14),3752524,{x:r,y:o+1.4,z:s}),t.add(new Hn(.7,.07,6,16),13025456,{x:r,y:o+1.5,z:s,rx:Math.PI/2});else if(i.kind==="shed"){t.box(8346188,r,o,s,3.4,2.6,3,1.6,a),t.box(4148055,r,o+2.6,s,3.8,.28,3.4,1.6,a);const l=Math.sin(a),c=Math.cos(a);t.box(2898498,r+l*1.52,o,s+c*1.52,a?.12:1.1,2,a?1.1:.12,2),e.box(16760938,r+l*1.62,o+2.12,s+c*1.62,.26,.26,.26,1)}else if(i.kind==="stack")t.add(new $e(.42,.5,3,12),10510149,{x:r,y:o+1.5,z:s}),t.add(new Da(.78,.5,12),3752524,{x:r,y:o+3.35,z:s}),t.box(5851199,r,o,s,1.1,.5,1.1,1);else{t.box(5069411,r,o,s,3.6,.55,2.4,1.5,a);for(const l of[-1,1])e.add(new Pn(3.3,.06,1.2),16758629,{x:r+Math.sin(a)*l*.53,y:o+.78,z:s+Math.cos(a)*l*.53,ry:a,rx:a?0:l*.4,rz:a?-l*.4:0})}}}function ab(t,e,n){const i=Wr(808),r=[ng(t,0,5),ng(t,1,17)],s=WA(t,31),o=bx(t,47),a=$A(t,53);for(const g of[a.map,a.glow])g.offset.set(.5,.5);const l=qA(t),c=n.generators.map(g=>({uGen:{value:new Be(g.x,g.z)},uWave:{value:0},uTime:{value:0}})),f=On.map(()=>0),d=On.map(()=>!1),u=new It({map:s.map,bumpMap:s.bump,bumpScale:1.6,roughnessMap:s.rough,roughness:1,vertexColors:!0}),m=new It({map:o.map,bumpMap:o.bump,bumpScale:.8,roughness:.58,metalness:.25,vertexColors:!0}),v=(g,h,p)=>{if(!g.getAttribute("position"))return;const x=new Je(g,h);x.castShadow=p,x.receiveShadow=!0,x.matrixAutoUpdate=!1,e.add(x)};On.forEach((g,h)=>{const p=c[h],x=[new Tt,new Tt],M=new Tt,w=new Tt,E=new Tt,_=new Tt;let S=0;const R=(L,C,z,B,$)=>{const oe=(L+C)/2,Y=(z+B)/2,ie=C-L,ce=B-z;for(const se of[-1,1])w.box(fg,oe,$-.5,Y+se*(ce/2+.05),ie+.9,.78,.8,1.6),w.box(fg,oe+se*(ie/2+.05),$-.5,Y,.8,.78,ce-.7,1.6),w.box(8222312,oe,$-1.5,Y+se*(ce/2+.05),ie+.5,.35,.5,1.6),w.box(8222312,oe+se*(ie/2+.05),$-1.5,Y,.5,.35,ce-.4,1.6)};for(const L of n.towers){if(L.district!==h)continue;const C=yf[h],z=C[L.seed%C.length],B=L.seed%8/8,$=Math.floor(L.seed/8)%8/8,{x0:oe,x1:Y,z0:ie,z1:ce,top:se}=L,fe=L.shoulder?L.shoulder.top:0;if(x[L.style].walls(z,oe,Y,ie,ce,fe,se,25.6,28.8,B,$),M.slab(14212068,oe,Y,ie,ce,se,9),R(oe,Y,ie,ce,se),L.shoulder){const _e=L.shoulder;x[L.style].walls(z,_e.x0,_e.x1,_e.z0,_e.z1,0,_e.top,25.6,28.8,B,$),M.slab(12896466,_e.x0,_e.x1,_e.z0,_e.z1,_e.top,9),R(_e.x0,_e.x1,_e.z0,_e.z1,_e.top)}if(ob(w,E,L),L.seed%3!==0){const _e=L.seed%2===0;for(let Ge=0;Ge<=8;Ge+=1){const xe=Ge/8,ge=2.3-Math.sin(xe*Math.PI)*.8,ve=_e?oe+.5+(Y-oe-1)*xe:oe+.5,Ie=_e?ce-.5:ie+.5+(ce-ie-1)*xe;E.add(new Wc(.17),16764807,{x:ve,y:se+ge,z:Ie}),(Ge===0||Ge===8)&&w.add(new $e(.05,.07,2.5,6),Ol,{x:ve,y:se+1.25,z:Ie})}}if(L.kind==="plain"&&S<5&&L.col>=1&&L.col<=5&&i()<.45){const _e=(S+h*2)%ig;S+=1;const Ge=new Zr(13,2.44),xe=Ge.getAttribute("uv");for(let ge=0;ge<xe.count;ge+=1)xe.setY(ge,1-(_e+1-xe.getY(ge))/ig);_.add(Ge,16777215,{x:L.x,y:se+4.4,z:ie+1.2}),w.box(2107182,L.x,se+3.1,ie+1.05,13.3,2.7,.16,2);for(const ge of[-5,0,5])w.box(Ol,L.x+ge,se,ie+.95,.18,4,.18,1)}if(L.kind==="plain"&&L.seed%5===0){w.add(new $e(.05,.16,9,6),Ol,{x:Y-2,y:se+4.5,z:ie+2});for(const _e of[4,6,7.6])w.box(Ol,Y-2,se+_e,ie+2,1.6-_e*.12,.06,.06,1);E.add(new Wc(.24),16734780,{x:Y-2,y:se+9.1,z:ie+2})}}for(let L=0;L<34;L+=1){const z=(L%2===0?-1:1)*(178+i()*250),B=Qo([2,6,11.5][h])+(i()-.5)*230,$=20+i()*26,oe=14+i()*(34+h*16),Y=i()<.5?0:1;x[Y].walls(yf[h][L%4],z-$/2,z+$/2,B-$/2,B+$/2,0,oe,25.6,28.8,L%8/8,L%5/8),M.slab(10133420,z-$/2,z+$/2,B-$/2,B+$/2,oe,9)}if(h===2)for(let L=0;L<24;L+=1){const C=(L-11.5)*34,z=Qo(Tr-1)-95-i()*160,B=20+i()*14,$=30+i()*60;x[L%2].walls(yf[2][L%4],C-B/2,C+B/2,z-B/2,z+B/2,0,$,25.6,28.8,L%8/8,L%5/8),M.slab(10133420,C-B/2,C+B/2,z-B/2,z+B/2,$,9)}r.forEach((L,C)=>{const z=new It({map:L.map,bumpMap:L.bump,bumpScale:2.4,roughnessMap:L.rough,roughness:1,metalness:.05,emissive:16777215,emissiveMap:L.glow,emissiveIntensity:1.35,vertexColors:!0});Fl(z,p,!0),v(x[C].build(),z,!0)}),v(M.build(),u,!0),v(w.build(),m,!0);const b=new It({color:9075302,map:o.map,roughness:.25,emissive:16757854,emissiveIntensity:3.2,vertexColors:!0});Fl(b,p,!1),v(E.build(),b,!1);const P=new It({color:10134700,map:l,bumpMap:o.bump,bumpScale:.3,roughness:.5,emissive:16777215,emissiveMap:l,emissiveIntensity:2.1,vertexColors:!0});Fl(P,p,!1),v(_.build(),P,!1);const D=Array.from({length:Tr},(L,C)=>C).filter(L=>Cx(L)===h),W=Qo(D[0])+Pr/2,O=Qo(D[D.length-1])-Pr/2,k=new Tt,q=(Ui/2+1)*Pr;k.slab(16777215,-q,q,O,W,0,Pr);const U=new It({map:a.map,bumpMap:s.bump,bumpScale:.6,roughness:.55,emissive:16777215,emissiveMap:a.glow,emissiveIntensity:1.5,vertexColors:!0});Fl(U,p,!1),v(k.build(),U,!1)});const y=new Je(new wo(1100,48).rotateX(-Math.PI/2),new It({color:1780796,bumpMap:s.bump,bumpScale:.5,roughness:.22,metalness:.1}));return y.position.y=-.4,e.add(y),{lit:f,power(g){d[g]=!0},reset(){c.forEach((g,h)=>{g.uWave.value=0,f[h]=0,d[h]=!1})},update(g,h){c.forEach((p,x)=>{p.uTime.value=h,d[x]&&(p.uWave.value=Math.min(sb,p.uWave.value+g*rb*(1+p.uWave.value/160))),f[x]=Math.min(1,p.uWave.value/180)})}}}const lb=21,cb=.55,ub=2,fb=10;class hb{constructor(e,n,i,r){this.plan=i,this.particles=r,this.hands=[],this.cans=[],this.lights=[],this.rand=Wr(2024),this.way=new V,this.eye=new V,this.chest=new V,this.order=[];const s=Ip(e,77),o=new It({map:s.map,bumpMap:s.bump,bumpScale:.8,roughness:.72,metalness:.12,vertexColors:!0}),a=new It({color:10481856,roughness:.15,emissive:6942888,emissiveIntensity:1.7,bumpMap:s.bump,bumpScale:.05}),l=9060178,c=new Tt().add(new zi(.34,.5,6,14),l,{y:1.22,sz:.86}).add(new $e(.36,.5,.55,14,1),l,{y:.84,sz:.86}).add(new Hn(.36,.05,6,18),2894387,{y:1.04,rx:Math.PI/2,sy:.86});for(let p=0;p<4;p+=1)c.add(new Hn(.345,.028,5,18),14858074,{y:1.18+p*.13,rx:Math.PI/2,sy:.87});c.add(new qt(.25,18,14),12157496,{y:1.86}).add(new Hn(.14,.035,8,18),15321479,{y:1.88,z:.2}).add(new $e(.09,.11,.16,12),3752524,{y:1.72,z:.26,rx:Math.PI/2}).add(new $e(.42,.42,.05,20),2894387,{y:2.04}).add(new $e(.24,.27,.26,18),2894387,{y:2.18}).add(new $e(.275,.275,.07,18),14858074,{y:2.1}).add(new $e(.13,.13,.6,12),13059132,{x:.16,y:1.3,z:-.36}).add(new $e(.13,.13,.6,12),13059132,{x:-.16,y:1.3,z:-.36});const f=c.build(),d=new Tt().add(new zi(.13,.46,4,10),3881543,{y:-.34}).add(new Pn(.22,.15,.38),2170662,{y:-.68,z:.06}).build(),u=new Tt().add(new zi(.105,.46,4,10),l,{y:-.28}).add(new qt(.12,10,8),14858074,{y:-.6}).build(),m=new Tt().add(new $e(.05,.05,.4,10),2894387,{y:-.62,z:.2,rx:Math.PI/2}).add(new $e(.11,.06,.14,12),14858074,{y:-.62,z:.44,rx:Math.PI/2}).build(),v=new wo(.125,18),y=new Da(Math.tan(.3)*15,15,22,1,!0).translate(0,-7.5,0).rotateX(-Math.PI/2),g=new Hi({map:Rx(e),color:16766346,transparent:!0,opacity:.1,blending:kr,depthWrite:!1});for(const p of i.towers){let x=0;p.kind==="generator"?x=2+(p.district>0?1:0):p.kind==="lamp"?x=2:p.kind==="plain"&&p.row>0&&this.rand()<.16+p.district*.05&&(x=1);for(let M=0;M<x;M+=1){const w=new on;w.name="guard";const E=new Je(f,o),_=new Je(v,a);_.position.set(0,1.88,.235);const S=[-1,1].map(P=>{const D=new Je(d,o);return D.position.set(P*.17,.76,0),D}),R=[-1,1].map(P=>{const D=new on;return D.position.set(P*.42,1.52,0),D.add(new Je(u,o)),P<0&&D.add(new Je(m,o)),D}),b=new Je(y,g);b.position.set(-.42,1,.6),b.renderOrder=4,w.add(E,_,...S,...R,b),w.traverse(P=>{P instanceof Je&&P!==b&&P!==_&&(P.castShadow=!0,P.receiveShadow=!0)}),n.add(w),this.hands.push({tower:p,group:w,body:E,legs:S,arms:R,cone:b,position:new V,facing:0,mood:"patrol",clock:0,rest:0,goal:new V,stride:0,seen:0,fall:new V,struck:!1})}}const h=new Tt().add(new $e(.17,.17,.42,12),13059132).add(new $e(.175,.175,.08,12),15784360).add(new $e(.07,.07,.12,8),12157496,{y:.26}).build();for(let p=0;p<fb;p+=1){const x=new Je(h,o);x.castShadow=!0,x.visible=!1,n.add(x),this.cans.push({mesh:x,velocity:new V,live:!1,age:0})}for(let p=0;p<ub;p+=1){const x=new PS(16765066,0,26,.36,.6,1.4);n.add(x,x.target),this.lights.push(x)}this.reset()}reset(){this.rand=Wr(2024),this.hands.forEach((e,n)=>{const{tower:i}=e;this.pick(e),e.position.copy(e.goal),i.kind==="generator"&&e.position.set(i.x+(n%2===0?7:-7),i.top,i.z+(n%3===0?5:-5)),Yc(this.plan,e.position,.5,1.8,0),this.pick(e),e.facing=this.rand()*Math.PI*2,e.mood="patrol",e.clock=0,e.rest=0,e.seen=0,e.group.rotation.set(0,0,0),e.group.visible=!0});for(const e of this.cans)e.live=!1,e.mesh.visible=!1}alarm(e,n){for(const i of this.hands)i.tower===e&&(i.mood==="patrol"||i.mood==="search")&&(i.mood="chase",i.clock=0,i.rest=.6,i.goal.copy(n))}pick(e){const{tower:n}=e;e.goal.set(n.x0+2.2+this.rand()*(n.x1-n.x0-4.4),n.top,n.z0+2.2+this.rand()*(n.z1-n.z0-4.4))}sees(e,n){this.way.copy(n.position).sub(e.position);const i=Math.hypot(this.way.x,this.way.z);if(i>lb||this.way.y>9||this.way.y<-2.5)return!1;let r=Math.atan2(this.way.x,this.way.z)-e.facing;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return Math.abs(r)>cb&&i>3.2?!1:(this.eye.set(e.position.x,e.position.y+1.9,e.position.z),this.chest.set(n.position.x,n.position.y+1.2,n.position.z),this.plan.clear(this.eye,this.chest,!0))}walk(e,n,i){this.way.copy(e.goal).sub(e.position);const r=Math.hypot(this.way.x,this.way.z);if(r<.5)return!0;const s=e.position.x,o=e.position.z;e.position.x+=this.way.x/r*n*i,e.position.z+=this.way.z/r*n*i;const{tower:a}=e;e.position.x=Math.max(a.x0+.8,Math.min(a.x1-.8,e.position.x)),e.position.z=Math.max(a.z0+.8,Math.min(a.z1-.8,e.position.z));const l=Yc(this.plan,e.position,.5,1.8,0);return e.position.y=a.top,this.face(e,Math.atan2(this.way.x,this.way.z),i*5),e.stride+=i*n*2.6,l&&Math.hypot(e.position.x-s,e.position.z-o)<n*i*.4}face(e,n,i){let r=n-e.facing;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;e.facing+=r*Math.min(1,i)}hurl(e,n){const i=this.cans.find(s=>!s.live);if(!i)return;i.live=!0,i.age=0,i.mesh.visible=!0,i.mesh.position.set(e.position.x+Math.sin(e.facing)*.5,e.position.y+2,e.position.z+Math.cos(e.facing)*.5),this.way.copy(n.position).sub(i.mesh.position);const r=Math.max(.45,Math.hypot(this.way.x,this.way.z)/15);i.velocity.set(this.way.x/r+n.velocity.x*.45,(this.way.y+.9)/r+.5*14*r,this.way.z/r+n.velocity.z*.45)}update(e,n,i,r,s,o){for(const a of this.hands){const l=Math.hypot(a.position.x-r.x,a.position.z-r.z);if(a.group.visible=l<150,a.mood==="down"){a.clock+=e;const v=Math.min(1,a.clock*3);a.group.rotation.set(-v*1.5,a.facing,0,"YXZ"),a.position.addScaledVector(a.fall,e*Math.max(0,1-a.clock*2)),a.position.x=Math.max(a.tower.x0+1,Math.min(a.tower.x1-1,a.position.x)),a.position.z=Math.max(a.tower.z0+1,Math.min(a.tower.z1-1,a.position.z)),a.group.position.set(a.position.x,a.position.y+v*.25,a.position.z),a.cone.visible=!1;continue}if(l>150)continue;a.cone.visible=!0,a.clock+=e,a.rest=Math.max(0,a.rest-e);let c=0,f=0;const d=i?a.position.distanceTo(i.position):1/0,u=i?this.sees(a,i):!1;if(i&&d<1.9&&(i.dashing||i.dropping||i.arriving)){a.mood="down",a.clock=0,a.fall.set(a.position.x-i.position.x,0,a.position.z-i.position.z).normalize().multiplyScalar(9),a.facing=Math.atan2(-a.fall.x,-a.fall.z),o.downed(a.position);continue}a.mood==="patrol"?(a.rest<=0?(c=1.5,this.walk(a,1.5,e)&&(this.pick(a),a.rest=1+this.rand()*2)):a.facing+=Math.sin(n*1.3+a.tower.seed)*e*.8,a.seen=u?a.seen+e*s:Math.max(0,a.seen-e),a.seen>.35&&(a.mood="notice",a.clock=0,a.seen=0,o.noticed(a.position))):a.mood==="notice"?(i&&this.face(a,Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z),e*9),a.clock>.55&&(a.mood="chase",a.clock=0,a.rest=.35)):a.mood==="chase"&&i?(u&&(a.clock=0,a.goal.copy(i.position)),this.face(a,Math.atan2(a.goal.x-a.position.x,a.goal.z-a.position.z),e*7),d<2.1&&a.rest<=0?(a.mood="swing",a.clock=0,a.struck=!1):u&&d>5&&a.rest<=0?(a.mood="throw",a.clock=0,a.struck=!1):d>1.7&&(c=4.4,this.walk(a,4.4*s,e)),a.clock>3.5&&(a.mood="patrol",this.pick(a),a.rest=1.2)):a.mood==="throw"&&i?(this.face(a,Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z),e*8),f=Math.min(1,a.clock/.45),a.clock>.55&&!a.struck&&(a.struck=!0,this.hurl(a,i),o.threw()),a.clock>.8&&(a.mood="chase",a.clock=0,a.rest=1.9/s)):a.mood==="swing"&&i?(this.face(a,Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z),e*5),f=a.clock<.4?a.clock/.4:Math.max(-.6,1-(a.clock-.4)*9),a.clock>.48&&!a.struck&&(a.struck=!0,d<2.5&&o.hurt(.15,a.position)),a.clock>.85&&(a.mood="chase",a.clock=0,a.rest=.7/s)):i||(a.mood="patrol"),a.group.position.copy(a.position),a.group.rotation.set(0,a.facing,0,"YXZ");const m=c>0?Math.sin(a.stride)*(c>3?.85:.45):0;a.legs[0].rotation.x=m,a.legs[1].rotation.x=-m,a.body.position.y=Math.abs(m)*.05+Math.sin(n*2+a.tower.seed)*.012,a.arms[0].rotation.x=a.mood==="swing"?-1-f*1.9:-.95,a.arms[1].rotation.x=a.mood==="throw"?-f*2.9:-m*.8,a.cone.rotation.x=.1}this.order.length=0;for(const a of this.hands)a.group.visible&&a.mood!=="down"&&this.order.push(a);this.order.sort((a,l)=>a.position.distanceToSquared(r)-l.position.distanceToSquared(r)),this.lights.forEach((a,l)=>{const c=this.order[l];if(!c){a.intensity=0;return}const f=Math.sin(c.facing),d=Math.cos(c.facing);a.position.set(c.position.x+f*.6-d*.4,c.position.y+1.1,c.position.z+d*.6+f*.4),a.target.position.set(c.position.x+f*10,c.position.y+.1,c.position.z+d*10),a.intensity=c.mood==="patrol"?48:72});for(const a of this.cans){if(!a.live)continue;a.age+=e,a.velocity.y-=14*e,a.mesh.position.addScaledVector(a.velocity,e),a.mesh.rotation.x+=e*9,a.mesh.rotation.z+=e*5;const l=a.mesh.position;this.particles.emit({x:l.x,y:l.y,z:l.z,vx:0,vy:.2,vz:0,life:.5,size:.35,r:.25,g:.6,b:.3});const c=this.plan.floor(l.x,l.z,l.y+1,0,0);let f=l.y<=c+.2||a.age>5;if(i&&(this.chest.set(i.position.x,i.position.y+.9,i.position.z),this.chest.distanceTo(l)<1&&(f=!0),f&&this.chest.distanceTo(l)<2.3&&o.hurt(.12,l)),!!f){a.live=!1,a.mesh.visible=!1,o.burst(l);for(let d=0;d<22;d+=1){const u=Math.random()*Math.PI*2;this.particles.emit({x:l.x,y:l.y+.3,z:l.z,vx:Math.cos(u)*3,vy:.6+Math.random(),vz:Math.sin(u)*3,life:.9+Math.random()*.7,size:1.4,r:.12,g:.3,b:.15,drag:2.4})}}}}}const zl=2854026,kl=2113871,Di=8014382,hg=14262908,vr=14131786,is=9;function db(t){const e=Ip(t,21),n=new It({map:e.map,bumpMap:e.bump,bumpScale:.7,roughness:.74,metalness:.05,vertexColors:!0}),i=new It({map:e.map,roughness:.28,metalness:.75,vertexColors:!0}),r=new It({color:16757844,bumpMap:e.bump,bumpScale:.05,roughness:.1,emissive:16753724,emissiveIntensity:1.5}),s=new It({map:XA(t),bumpMap:e.bump,bumpScale:.6,roughness:.66,side:ai,emissive:5253148,emissiveIntensity:.55}),o=($,oe=n)=>{const Y=new Je($,oe);return Y.castShadow=!0,Y.receiveShadow=!0,Y},a=new on;a.name="hero";const l=new on;l.position.y=.92,a.add(l);const c=new on;l.add(c),c.add(o(new Tt().add(new zi(.2,.34,6,14),zl,{y:.32,sx:1.12,sz:.82}).add(new $e(.21,.27,.22,14),zl,{y:.02,sz:.85}).add(new Hn(.215,.032,6,18),Di,{y:.1,rx:Math.PI/2,sy:.85}).add(new Pn(.05,.42,.03),15784360,{y:.34,z:.168}).add(new Pn(.075,.5,.36),Di,{x:.13,y:.34,rz:.1,sx:.6}).add(new Pn(.075,.5,.36),Di,{x:-.13,y:.34,rz:-.1,sx:.6}).add(new Pn(.34,.42,.16),kl,{y:.34,z:-.22}).build())),c.add(o(new Tt().add(new $e(.06,.06,.4,10),vr,{x:.12,y:.34,z:-.33}).add(new $e(.06,.06,.4,10),vr,{x:-.12,y:.34,z:-.33}).add(new $e(.1,.1,.08,16),vr,{x:.27,y:.02,rz:Math.PI/2}).add(new qt(.035,8,6),vr,{y:.1,z:.21}).build(),i));const f=new on;f.position.y=.72,c.add(f),f.add(o(new Tt().add(new qt(.155,18,14),hg,{y:.03,sy:1.1}).add(new qt(.175,18,12,0,Math.PI*2,0,Math.PI*.56),Di,{y:.06,z:-.012}).add(new qt(.06,10,8),Di,{x:.155,y:-.01,sx:.6,sy:1.5}).add(new qt(.06,10,8),Di,{x:-.155,y:-.01,sx:.6,sy:1.5}).add(new qt(.03,8,6),13208166,{y:0,z:.16}).add(new $e(.07,.09,.12,10),hg,{y:-.14}).add(new Hn(.13,.065,8,16),15770938,{y:-.17,rx:Math.PI/2}).build())),f.add(o(new Tt().add(new Hn(.058,.017,8,18),vr,{x:.066,y:.07,z:.148}).add(new Hn(.058,.017,8,18),vr,{x:-.066,y:.07,z:.148}).build(),i));for(const $ of[-1,1]){const oe=new Je(new qt(.052,12,8),r);oe.scale.z=.4,oe.position.set($*.066,.07,.147),f.add(oe)}const d=($,oe,Y,ie,ce,se)=>{const fe=new on;fe.position.set(oe,Y,0),fe.add(o(ie));const _e=new on;return _e.position.y=-se,_e.add(o(ce)),fe.add(_e),$.add(fe),{top:fe,low:_e}},u=()=>new Tt().add(new zi(.07,.2,4,10),zl,{y:-.13}).add(new qt(.09,10,8),kl,{y:0}).build(),m=()=>new Tt().add(new zi(.058,.18,4,10),zl,{y:-.12}).add(new $e(.075,.065,.14,10),Di,{y:-.2}).add(new qt(.066,10,8),Di,{y:-.3}).build(),v=()=>new Tt().add(new zi(.095,.28,4,10),kl,{y:-.2}).build(),y=()=>new Tt().add(new zi(.075,.26,4,10),kl,{y:-.16}).add(new $e(.1,.088,.26,12),Di,{y:-.28}).add(new Pn(.15,.09,.28),Di,{y:-.425,z:.05}).build(),g=d(c,.28,.52,u(),m(),.28),h=d(c,-.28,.52,u(),m(),.28),p=d(l,.11,-.02,v(),y(),.42),x=d(l,-.11,-.02,v(),y(),.42),M=[],w=[];for(const $ of[-1,1]){const oe=new on;oe.name="wing";const Y=[],ie=[],ce=ve=>{const Ie=Math.sin(Math.min(1,ve[0]/2.6)*Math.PI)*.16;Y.push($*ve[0],Ie,ve[1]),ie.push(ve[0]/2.65,(ve[1]+1.2)/1.8)},se=ve=>[ve*2.5,.55-ve*.25-ve*ve*.1],fe=ve=>[ve*2.6,ve<.52?-1.15+ve/.52*.53:-.62+(ve-.52)/.48*.5],_e=10;for(let ve=0;ve<_e;ve+=1){const Ie=ve/_e,Ke=(ve+1)/_e;for(const ut of[se(Ie),fe(Ie),se(Ke),se(Ke),fe(Ie),fe(Ke)])ce(ut)}const Ge=new Gt;Ge.setAttribute("position",new at(Y,3)),Ge.setAttribute("uv",new at(ie,2)),Ge.computeVertexNormals(),oe.add(o(Ge,s));const xe=new Tt;xe.add(new $e(.022,.034,2.45,8),vr,{x:$*1.2,y:.06,z:.42,rz:Math.PI/2,ry:$*.13});for(const ve of[.2,.52,.84]){const Ie=se(ve),Ke=fe(ve),ut=Ie[1]-Ke[1];xe.add(new $e(.014,.014,ut,6),vr,{x:$*Ie[0],y:Math.sin(ve*Math.PI)*.16+.02,z:(Ie[1]+Ke[1])/2,rx:Math.PI/2})}oe.add(o(xe.build(),i)),oe.position.set($*.1,.5,-.24),c.add(oe);const ge=new Bt;ge.position.set($*2.6,0,-.1),oe.add(ge),M.push(oe),w.push(ge)}const E=new Float32Array(is*2*3),_=[],S=new Float32Array(is*2*2);for(let $=0;$<is;$+=1)S[$*4]=0,S[$*4+1]=$*.4,S[$*4+2]=.4,S[$*4+3]=$*.4,$>0&&_.push($*2-2,$*2-1,$*2,$*2,$*2-1,$*2+1);const R=new Gt,b=new En(E,3).setUsage(uc);R.setAttribute("position",b),R.setAttribute("uv",new En(S,2)),R.setIndex(_);const P=new Je(R,new It({color:15770938,map:e.map,bumpMap:e.bump,roughness:.8,side:ai,emissive:6960136,emissiveIntensity:.8}));P.frustumCulled=!1,P.castShadow=!0;const D=Array.from({length:is},()=>new V),W=new V,O=new V,k=new V;let q=!0,U=0,L=0,C=0,z=0;const B=($,oe,Y)=>$+(oe-$)*Y;return{group:a,scarf:P,hand($){return h.low.localToWorld($.set(0,-.32,0))},wingTip($,oe){return w[$<0?0:1].getWorldPosition(oe)},update($,oe,Y){const ie=Math.min(1,$*14),ce=Math.min(1,$*7),se=Y.pose==="glide";U=B(U,se?1:0,Math.min(1,$*11)),L+=$*(4+Y.run*9.5);const fe=Math.sin(L)*Y.run,_e=Math.cos(L)*Y.run,Ge=Y.fallen?1.35:se?1.18+Y.dive*.75:Y.pose==="zip"?.5:Y.pose==="air"?.16:Y.pose==="crank"?.42:Y.run*.24+Y.dash*.5;C=B(C,Ge,ce),z=B(z,Y.bank,ce),l.rotation.set(C,0,0),l.position.y=Y.fallen?B(l.position.y,.25,ce):.92+Math.abs(fe)*.05+(se?.25:0)+(Y.pose==="ground"&&Y.run<.1?Math.sin(oe*2)*.012:0),a.rotation.z=se?-z*.75:-z*.12,f.rotation.x=B(f.rotation.x,se?-.85:-C*.6,ie),c.rotation.y=B(c.rotation.y,Y.pose==="ground"?fe*.16:0,ie);const xe=(ge,ve,Ie,Ke)=>{ge.top.rotation.x=B(ge.top.rotation.x,ve,ie),ge.top.rotation.z=B(ge.top.rotation.z,Ie,ie),ge.low.rotation.x=B(ge.low.rotation.x,Ke,ie)};if(se)xe(g,-2.5,.75,-.25),xe(h,-2.5,-.75,-.25),xe(p,.12+Math.sin(oe*3)*.05,.05,.15),xe(x,.05-Math.sin(oe*3)*.05,-.05,.2);else if(Y.pose==="zip")xe(h,-2.9,-.1,-.05),xe(g,.5,.35,-.7),xe(p,-.9,.05,1.5),xe(x,.35,-.05,.6);else if(Y.pose==="crank"){const ge=oe*7;xe(h,-1.35+Math.sin(ge)*.45,.15,-.5+Math.cos(ge)*.4),xe(g,-1.35+Math.sin(ge)*.45,-.15,-.5+Math.cos(ge)*.4),xe(p,-.75,.12,.6),xe(x,.1,-.12,.35)}else if(Y.pose==="air"){const ge=Y.rising>0?1:0;xe(g,ge?-1.2:-.5,.75,-.6),xe(h,ge?.4:-.5,-.75,-.6),xe(p,ge?-.95:-.35,.05,ge?1.25:.55),xe(x,ge?.25:.1,-.05,.55)}else{const ge=1-Y.run;xe(g,-fe*1.05+ge*Math.sin(oe*2)*.04,.12,-.35-Y.run*.85),xe(h,fe*1.05-ge*Math.sin(oe*2)*.04,-.12,-.35-Y.run*.85),xe(p,fe*1-C*.6,.03,.08+Math.max(0,-_e)*1.35),xe(x,-fe*1-C*.6,-.03,.08+Math.max(0,_e)*1.35)}if(M.forEach((ge,ve)=>{const Ie=ve===0?-1:1,Ke=t.reducedMotion?0:Math.sin(oe*17+ve)*.018*U;ge.scale.set(.09+U*.91,.5+U*.5,.34+U*.66),ge.rotation.set(B(-1.35,-1.42,U),0,Ie*(Ke+U*.13))}),a.updateWorldMatrix(!0,!0),f.localToWorld(W.set(-.05,-.17,-.13)),q||W.distanceToSquared(D[0])>60){for(const ge of D)ge.copy(W);q=!1}D[0].copy(W);for(let ge=1;ge<is;ge+=1){const ve=D[ge];ve.y-=$*1.6,ve.x+=Math.sin(oe*5+ge*.8)*$*.35,ve.z+=Math.cos(oe*4.1+ge*.9)*$*.25,O.copy(ve).sub(D[ge-1]);const Ie=O.length();Ie>.15&&ve.copy(D[ge-1]).addScaledVector(O,.15/Ie)}for(let ge=0;ge<is;ge+=1){O.copy(D[Math.min(is-1,ge+1)]).sub(D[Math.max(0,ge-1)]),k.set(O.z,0,-O.x),k.lengthSq()<1e-4&&k.set(1,0,0),k.normalize().multiplyScalar(.07+ge*.004);const ve=D[ge];E[ge*6]=ve.x-k.x,E[ge*6+1]=ve.y,E[ge*6+2]=ve.z-k.z,E[ge*6+3]=ve.x+k.x,E[ge*6+4]=ve.y+.02,E[ge*6+5]=ve.z+k.z}b.needsUpdate=!0,R.computeVertexNormals()}}}function pb(t,e,n){const i=bx(t,71),r=new It({map:i.map,bumpMap:i.bump,bumpScale:.9,roughness:.42,metalness:.45,vertexColors:!0}),s=Rx(t),o=HA(t),a=new ke(16738874),l=new ke(16764538),c=(k,q,U)=>{const L=new Hi({map:s,transparent:!0,opacity:U,blending:kr,depthWrite:!1,side:ai,fog:!1}),C=new $e(k*2.4,k,q,20,1,!0).translate(0,q/2,0),z=C.getAttribute("uv");for(let $=0;$<z.count;$+=1)z.setY($,1-z.getY($));const B=new Je(C,L);return B.renderOrder=3,{mesh:B,material:L}},f=new Tt;f.box(3112312,0,.35,0,4,1.7,2.3,2),f.box(2306106,0,0,0,4.6,.38,3,2);for(let k=0;k<6;k+=1)f.box(2449244,-1.6+k*.64,.5,0,.12,1.4,2.5,1);f.add(new $e(.62,.62,2.6,18),12155199,{x:-.7,y:2.3,rz:Math.PI/2});for(let k=0;k<5;k+=1)f.add(new Hn(.66,.07,8,20),14721884,{x:-1.7+k*.5,y:2.3,ry:Math.PI/2});f.add(new $e(.14,.2,2.6,10),3818573,{x:1.5,y:3.2,z:-.7}),f.add(new $e(.14,.2,2.2,10),3818573,{x:1,y:3,z:-.7});for(const k of[-.5,0,.5]){f.add(new $e(.09,.09,1.1,8),15327952,{x:1.35,y:2.55,z:k+.35});for(const q of[2.3,2.55,2.8])f.add(new Hn(.13,.05,6,12),15327952,{x:1.35,y:q,z:k+.35,rx:Math.PI/2})}f.box(15261640,1.1,.9,1.16,1.1,.8,.08,2);const d=f.build(),u=new Tt;u.add(new Hn(.82,.15,10,28),14263361);for(let k=0;k<4;k+=1)u.box(14263361,0,-.78,0,.12,1.56,.1,1,0).add(new Pn(1.56,.12,.1),14263361);u.add(new $e(.2,.2,.34,12),3818573,{rx:Math.PI/2});const m=u.build(),v=n.generators.map(k=>{const q=new on;q.position.set(k.x,k.top,k.z);const U=new Je(d,r);U.castShadow=!0,U.receiveShadow=!0;const L=new Je(m,r);L.position.set(-1.1,1.25,1.42),L.castShadow=!0;const C=new It({color:5581340,map:i.map,roughness:.3,emissive:16734768,emissiveIntensity:2}),z=new Je(new qt(.3,16,12),C);z.position.set(-.7,3.2,0);const B=c(.55,120,.3);B.mesh.position.y=3,B.material.color.copy(a),q.add(U,L,z,B.mesh),e.add(q);let $=0;const oe={x:k.x,y:k.top,z:k.z,running:!1,charge:0,update(Y,ie,ce){const se=oe.running?9:oe.charge*7;$+=(se-$)*Math.min(1,Y*2.5),L.rotation.z-=$*Y,U.position.x=t.reducedMotion?0:Math.sin(ie*47)*.012*$*.2;const fe=t.reducedMotion?.7:.55+.45*Math.sin(ie*3.2);C.emissive.copy(oe.running?l:a),C.emissiveIntensity=oe.running?3.4:1+fe*1.8+oe.charge*2,B.material.color.copy(oe.running?l:a),B.material.opacity=oe.running?.2:.2+fe*.2,oe.running&&Math.random()<Y*14&&ce.emit({x:k.x+1.4,y:k.top+4.6,z:k.z-.7,vx:(Math.random()-.5)*.7,vy:2.4,vz:(Math.random()-.5)*.7,life:1.7,size:.9,r:.16,g:.15,b:.14,lift:.4})}};return oe}),{lamp:y}=n,g=new on;g.position.set(y.x,y.top,y.z);const h=new Tt;h.add(new $e(1.5,1.7,.7,24),3424845,{y:.35}),h.add(new $e(.9,1.1,.9,20),12618309,{y:1.1});for(const k of[-1,1])h.box(3424845,k*1.65,1.2,0,.32,2.5,.7,1);h.box(3424845,0,1.2,0,3.6,.3,.7,1);const p=new Je(h.build(),r),x=new Tt;x.add(new $e(1.5,1.2,1.7,28),12618309),x.add(new Hn(1.5,.14,10,32),15325614,{y:.85,rx:Math.PI/2}),x.add(new qt(1.2,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2),9068339,{y:-.85});for(let k=0;k<6;k+=1)x.add(new Pn(.1,1.6,.14),15325614,{x:Math.cos(k/6*Math.PI*2)*1.42,z:Math.sin(k/6*Math.PI*2)*1.42,ry:-(k/6)*Math.PI*2});const M=new Je(x.build(),r);M.position.y=3.1,M.rotation.x=.55;const w=new It({color:10467012,map:i.map,roughness:.12,metalness:.2,emissive:16766346,emissiveIntensity:.05}),E=new Je(new $e(1.4,1.4,.12,28),w);E.position.y=.84,M.add(E);const _=c(1.35,260,0);_.material.color.copy(l),M.add(_.mesh),p.castShadow=!0,M.castShadow=!0,g.add(p,M),e.add(g);const S=new Hi({map:KA(t),transparent:!0,opacity:0,blending:kr,depthWrite:!1,fog:!1}),R=new Je(new Zr(150,150),S);R.position.set(y.x,y.top+205,y.z+130),R.renderOrder=2,e.add(R);const b=new Hi({map:o,color:16764538,transparent:!0,opacity:0,blending:kr,depthWrite:!1}),P=new Je(new wo(6,40).rotateX(-Math.PI/2),b);P.position.set(y.x,y.top+.08,y.z),e.add(P);const D=new mx(16747082,0,30,1.6);e.add(D);let W="off",O=0;return{generators:v,lamp:{x:y.x,y:y.top,z:y.z},setLamp(k){W=k},reset(){W="off",O=0;for(const k of v)k.running=!1,k.charge=0},update(k,q,U,L){let C=1/0;for(const B of v){B.update(k,q,L);const $=Math.hypot(B.x-U.x,B.z-U.z);$<C&&(C=$,D.position.set(B.x-.7,B.y+5.4,B.z+3.4),D.color.copy(B.running?l:a),D.intensity=B.running?70:32+B.charge*40)}Math.hypot(y.x-U.x,y.z-U.z)<C&&(D.position.set(y.x,y.top+6.5,y.z+4),D.color.copy(l),D.intensity=20+O*120),O+=((W==="burning"?1:W==="ready"?.22:0)-O)*Math.min(1,k*(W==="burning"?1.6:1)),_.material.opacity=O*.4,w.emissiveIntensity=.05+O*5,S.opacity=Math.max(0,O-.22)*1.25,R.lookAt(U.x,U.y,U.z),b.opacity=W==="off"?0:.35+(t.reducedMotion?0:.15*Math.sin(q*3))}}}function Mf(t,e,n){return t?{l:t.left,t:t.top,r:t.right,b:t.bottom}:{l:e,t:n,r:e,b:n}}let dg=null,Bl=null;function mb(t){if(Bl&&t===dg)return Bl;const{width:e,height:n,inset:i,free:r}=t,s=e-i.right,o=Mf(t.objective,i.left,i.top),a=Mf(t.pause,s,i.top),l=Mf(t.actions,s,n-i.bottom);let c=s;for(const d of[t.pause,t.counters])d&&d.top+d.bottom<n&&d.left>o.r&&(c=Math.min(c,d.left));const f=t.shape==="upright";return dg=t,Bl={shape:f?"upright":t.shape==="short"?"side":"wide",touch:t.touch,objective:o,pause:a,buttons:l,clear:{l:r.left+(f?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:o.r+8,t:i.top+8,r:c-8,b:Math.max(i.top+8,r.top)},tight:!f&&t.shape==="short"&&r.bottom-r.top<150},Bl}const zt=new V,Sf=new V,pg="600 12px system-ui, -apple-system, Segoe UI, sans-serif",_r=[];function gb(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function vb(t,e,n){const i=t.getContext("2d");if(!i)return;const r=t.width,s=t.height;i.clearRect(0,0,r,s);const o=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.35,r/2,s/2,Math.hypot(r,s)*.56);o.addColorStop(0,"rgba(0, 0, 0, 0)"),o.addColorStop(1,"rgba(0, 0, 0, 0.5)"),i.fillStyle=o,i.fillRect(0,0,r,s);const a=Math.max(0,.55-n.health)/.55,l=n.reducedMotion?.8:.7+.3*Math.sin(n.time*5),c=Math.min(.75,a*.4*l+(n.reducedMotion?0:n.hurt*.5));if(c>.01){const P=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.3,r/2,s/2,Math.hypot(r,s)*.55);P.addColorStop(0,"rgba(190, 30, 20, 0)"),P.addColorStop(1,`rgba(190, 30, 20, ${c.toFixed(3)})`),i.fillStyle=P,i.fillRect(0,0,r,s)}const f=n.camera;f.getWorldDirection(Sf);const d=Math.atan2(Sf.x,-Sf.z),u=mb(e),m=u.shape!=="wide";let v=Math.min(360,r*.5),y=r/2,g=18,h=0,p=r,x=0,M=s;if(m){const P=u.slot.r-u.slot.l;u.shape==="side"&&P>=150?(v=Math.min(360,P),y=(u.slot.l+u.slot.r)/2,g=u.slot.t+10,x=u.clear.t):(v=Math.min(360,u.clear.r-u.clear.l),y=(u.clear.l+u.clear.r)/2,g=u.clear.t+10,x=g+24),p=u.shape==="side"?u.clear.r:r,M=Math.max(x+60,u.clear.b)}i.font=pg,i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(8, 12, 20, 0.45)",i.fillRect(y-v/2,g-10,v,20);const w=Math.PI*.6,E=P=>{let D=P-d;for(;D>Math.PI;)D-=Math.PI*2;for(;D<-Math.PI;)D+=Math.PI*2;return Math.abs(D)>w?null:y+D/w*(v/2-8)},_=[["N",0],["E",Math.PI/2],["S",Math.PI],["W",-Math.PI/2]];for(const[P,D]of _){const W=E(D);W!==null&&(i.fillStyle=P==="N"?"rgba(255, 230, 190, 0.95)":"rgba(210, 220, 240, 0.6)",i.fillText(P,W,g))}for(let P=0;P<8;P+=1){const D=E(P/8*Math.PI*2+Math.PI/8);D!==null&&(i.fillStyle="rgba(210, 220, 240, 0.3)",i.fillRect(D-.5,g-4,1,8))}i.fillStyle="rgba(255, 230, 190, 0.9)",i.beginPath(),i.moveTo(y,g+15),i.lineTo(y-5,g+21),i.lineTo(y+5,g+21),i.closePath(),i.fill();const S=m?34:46;_r.length=0;const R=Math.tan(f.fov*Math.PI/360);if(m)for(const P of n.markers){if(P.quiet||Math.hypot(P.x-n.playerX,P.z-n.playerZ)<6||(zt.set(P.x,P.y,P.z).applyMatrix4(f.matrixWorldInverse),zt.z>=-.1))continue;const D=r/2+zt.x/(-zt.z*R*f.aspect)*(r/2),W=s/2-zt.y/(-zt.z*R)*(s/2);D>h+S&&D<p-S&&W>x+12&&W<M-26&&_r.push(D,W+9,24,16)}const b=(P,D,W,O)=>{for(let k=0;k<_r.length;k+=4)if(Math.abs(_r[k]-P)<_r[k+2]+W&&Math.abs(_r[k+1]-D)<_r[k+3]+O)return!0;return!1};for(const P of n.markers){const D=Math.hypot(P.x-n.playerX,P.z-n.playerZ),W=Math.atan2(P.x-f.position.x,-(P.z-f.position.z)),O=E(W);i.fillStyle=P.color,O!==null&&(i.beginPath(),i.arc(O,g+6,3,0,Math.PI*2),i.fill()),zt.set(P.x,P.y,P.z).applyMatrix4(f.matrixWorldInverse);const k=-zt.z;let q=0,U=0,L=!1;if(k>.1&&(q=r/2+zt.x/(k*R*f.aspect)*(r/2),U=s/2-zt.y/(k*R)*(s/2),L=m?q>h+S&&q<p-S&&U>x+12&&U<M-26:q>S&&q<r-S&&U>S+30&&U<s-S),D<6||P.quiet)continue;const C=P.urgent&&!n.reducedMotion?1+.15*Math.sin(n.time*6):1;if(L){const z=6*C;i.globalAlpha=Math.min(1,.35+D/40),i.beginPath(),i.moveTo(q,U-z),i.lineTo(q+z,U),i.lineTo(q,U+z),i.lineTo(q-z,U),i.closePath(),i.fill(),i.fillStyle="rgba(240, 236, 226, 0.9)",i.fillText(`${Math.round(D)} m`,q,U+z+11),i.globalAlpha=1}else{let z=zt.x,B=-zt.y;k<=.1&&(B=Math.abs(B)+Math.abs(zt.z)*.5+.001,Math.abs(z)<.001&&(z=.001));const $=Math.atan2(B,z),oe=m?(p-h)/2-S:r/2-S,Y=m?Math.max(20,(M-x)/2-18):s/2-S-10,ie=1/Math.max(Math.abs(Math.cos($))/oe,Math.abs(Math.sin($))/Y);let ce=(m?(h+p)/2:r/2)+Math.cos($)*ie,se=m?(x+M)/2+Math.sin($)*ie:Math.min(s-124,s/2+10+Math.sin($)*ie);!m&&u.touch&&ce>u.buttons.l-30&&se>u.buttons.t-24&&se<u.buttons.b+24&&(ce=u.buttons.l-30);const fe=`${Math.round(D)} m`,_e=ce-Math.cos($)*34,Ge=-Math.sin($)*20;let xe=!0;if(m){const ge=i.measureText(fe).width/2+3;xe=!1;for(let ve=0;ve<28&&!xe;ve+=1)for(const Ie of ve===0?[1]:[1,-1]){const Ke=se+Ie*ve*8;if(!(Ke<x+10||Ke>M-10)&&!(b(ce,Ke,13,10)||b(_e,Ke+Ge,ge,9))){se=Ke,xe=!0;break}}xe&&_r.push(ce,se,13,10,_e,se+Ge,ge,9)}i.save(),i.translate(ce,se),i.rotate($),i.beginPath(),i.moveTo(11*C,0),i.lineTo(-6,-7*C),i.lineTo(-2,0),i.lineTo(-6,7*C),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(240, 236, 226, 0.85)",xe&&i.fillText(fe,_e,se+Ge)}}if(n.hook){zt.set(n.hook.x,n.hook.y,n.hook.z).applyMatrix4(f.matrixWorldInverse);const P=-zt.z;if(P>.1){const D=r/2+zt.x/(P*R*f.aspect)*(r/2),W=s/2-zt.y/(P*R)*(s/2);if(D>h+20&&D<p-20&&W>x+14&&W<M-14){const O=n.hook.pop,k=O?15:11;i.lineCap="round";for(const q of[!0,!1]){if(i.lineWidth=q?5:2.4,i.strokeStyle=q?"rgba(6, 12, 20, 0.6)":O?"rgba(255, 138, 120, 1)":"rgba(122, 240, 220, 1)",i.beginPath(),O)for(let U=0;U<4;U+=1){const L=U*Math.PI/2+.35;i.moveTo(D+Math.cos(L)*k,W+Math.sin(L)*k),i.arc(D,W,k,L,L+.87)}else for(const U of[-1,1])for(const L of[-1,1])i.moveTo(D+U*k,W+L*(k-6)),i.lineTo(D+U*k,W+L*k),i.lineTo(D+U*(k-6),W+L*k);i.stroke()}}}}if(n.street>.02){const P=n.reducedMotion?1:.75+.25*Math.sin(n.time*14),D=m?(h+p)/2:r/2,W=Math.min(M-24,m?(x+M)/2+54:s*.64);i.font="700 17px system-ui, -apple-system, Segoe UI, sans-serif";const O=i.measureText(n.streetWords).width/2+14;i.globalAlpha=Math.min(1,n.street*2)*P,i.fillStyle="rgba(120, 22, 16, 0.92)",i.fillRect(D-O,W-16,O*2,32),i.fillStyle="#fff3e2",i.fillText(n.streetWords,D,W+1),i.globalAlpha=1,i.font=pg}if(n.channel){zt.set(n.channel.x,n.channel.y,n.channel.z).applyMatrix4(f.matrixWorldInverse);const P=-zt.z;if(P>.1){const D=r/2+zt.x/(P*R*f.aspect)*(r/2),W=s/2-zt.y/(P*R)*(s/2);i.lineWidth=5,i.lineCap="round",i.strokeStyle="rgba(10, 14, 22, 0.6)",i.beginPath(),i.arc(D,W,20,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(255, 198, 104, 0.98)",i.beginPath(),i.arc(D,W,20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,n.channel.progress)),i.stroke()}}}const _b=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float haze = exp(-0.00012 * mv.z * mv.z);
  vColor = vec4(aColor.rgb, aColor.a * haze);
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.032);
  gl_Position = projectionMatrix * mv;
}`,xb=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Qs=class Qs{constructor(e){this.count=0,this.geometry=new Gt,this.capacity=e,this.data=new Float32Array(e*Qs.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new En(this.positions,3).setUsage(uc)),this.geometry.setAttribute("aColor",new En(this.colors,4).setUsage(uc)),this.geometry.setAttribute("aSize",new En(this.sizes,1).setUsage(uc)),this.material=new Ln({vertexShader:_b,fragmentShader:xb,uniforms:{uScale:{value:600}},blending:kr,depthWrite:!1,transparent:!0}),this.points=new yS(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const n=this.count*Qs.STRIDE,i=this.data;i[n]=e.x,i[n+1]=e.y,i[n+2]=e.z,i[n+3]=e.vx,i[n+4]=e.vy,i[n+5]=e.vz,i[n+6]=e.life,i[n+7]=e.life,i[n+8]=e.size,i[n+9]=e.r,i[n+10]=e.g,i[n+11]=e.b,i[n+12]=e.lift??0,i[n+13]=e.drag??0,this.count+=1}burst(e,n,i,r,s,o,a,l,c,f,d=0){for(let u=0;u<r;u+=1){const m=Math.random()*Math.PI*2,v=Math.random()*2-1,y=Math.sqrt(1-v*v),g=s*(.35+Math.random()*.65);this.emit({x:e,y:n,z:i,vx:Math.cos(m)*y*g,vy:v*g*.6+s*.2,vz:Math.sin(m)*y*g,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:c,b:f,lift:d,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,n,i){const r=this.data,s=Qs.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const d=this.count*s;if(d!==a)for(let u=0;u<s;u+=1)r[a+u]=r[d+u];continue}const l=Math.max(0,1-r[a+13]*e);r[a+3]*=l,r[a+4]=r[a+4]*l+r[a+12]*e,r[a+5]*=l,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const c=r[a+6]/r[a+7],f=Math.min(1,c*2.5)*Math.min(1,(1-c)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=f,this.sizes[o]=r[a+8]*(.6+.4*c),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360))}};Qs.STRIDE=14;let fd=Qs;const qc=9,Px=10.4,yb=25,$c=42,hd=14,mg=23,Mb=.2,Lx=1.5,wf=.42,gg=1.7,Gl=31,Sb=[[0,0],[0,.05],[.05,0],[-.05,0],[0,-.05],[0,.1],[.09,.04],[-.09,.04],[.12,0],[-.12,0],[0,.17],[0,-.11],[.14,.1],[-.14,.1],[.19,.02],[-.19,.02],[0,.25]];class wb{constructor(e,n){this.plan=e,this.events=n,this.position=new V,this.velocity=new V,this.mode="ground",this.facing=Math.PI,this.dashTimer=0,this.dashReady=1,this.bank=0,this.dive=0,this.aloft=0,this.zipFrom=new V,this.anchor={hook:new V,stand:new V},this.inDraft=!1,this.planted=!1,this.airspeed=0,this.jumpAsked=0,this.grappleRest=0,this.mantle=0,this.zipLength=1,this.zipDone=0,this.dashWay=new V,this.rayWay=new V,this.right=new V,this.up=new V,this.chest=new V,this.lip=new V,this.step=new V}reset(e,n,i){this.position.set(e,n,i),this.velocity.set(0,0,0),this.mode="ground",this.facing=Math.PI,this.dashTimer=0,this.dashReady=1,this.bank=0,this.dive=0,this.aloft=0,this.airspeed=0,this.jumpAsked=0,this.grappleRest=0,this.mantle=0,this.planted=!1}aim(e,n,i,r){this.chest.set(this.position.x,this.position.y+1.3,this.position.z),this.right.set(-n.z,0,n.x).normalize(),this.up.crossVectors(this.right,n).normalize();for(const[s,o]of Sb){this.rayWay.copy(n).addScaledVector(this.right,s).addScaledVector(this.up,o).normalize();const a=this.plan.ray(e,this.rayWay,$c+i,!1,i);if(!a)continue;const l=a.box,c=e.x+this.rayWay.x*a.distance,f=e.z+this.rayWay.z*a.distance;if(a.ny>.5)r.hook.set(c,l.y1+.1,f),r.stand.set(Math.max(l.x0+.8,Math.min(l.x1-.8,c)),l.y1,Math.max(l.z0+.8,Math.min(l.z1-.8,f)));else if(r.hook.set(c+a.nx*.5,l.y1+.3,f+a.nz*.5),r.stand.set(Math.max(l.x0+1,Math.min(l.x1-1,c)),l.y1,Math.max(l.z0+1,Math.min(l.z1-1,f))),this.plan.floor(r.stand.x,r.stand.z,500,0,0)>l.y1+.5)continue;const d=r.hook.distanceTo(this.chest);if(!(d>$c||d<5)&&!(this.mode==="ground"&&Math.abs(l.y1-this.position.y)<.6&&this.position.x>l.x0&&this.position.x<l.x1&&this.position.z>l.z0&&this.position.z<l.z1)&&this.plan.clear(this.chest,r.hook,!1))return!0}return!1}update(e,n,i,r,s,o){if(this.dashReady=Math.min(1,this.dashReady+e/Lx),this.grappleRest=Math.max(0,this.grappleRest-e),this.jumpAsked=n.pressed("jump")?.14:Math.max(0,this.jumpAsked-e),n.pressed("primary")&&this.mode!=="zip"&&this.mode!=="mantle"&&!this.planted&&(s&&this.grappleRest<=0?this.fire(s):this.events.refused()),this.mode==="zip"){this.zip(e,n);return}if(this.mode==="mantle"){this.climb(e);return}const a=Math.sin(i),l=Math.cos(i),c=-a*n.move.y+l*n.move.x,f=-l*n.move.y-a*n.move.x,d=Math.hypot(c,f);n.pressed("dash")&&this.dashReady>=1&&!this.planted&&(this.dashReady=0,this.dashTimer=Mb,d>.2&&this.mode!=="glide"?this.dashWay.set(c/d,0,f/d):this.dashWay.set(Math.sin(this.facing),0,Math.cos(this.facing)),this.mode==="glide"&&(this.airspeed=Math.min(32,this.airspeed+9),this.dashTimer=.12),this.events.dashed()),this.mode==="glide"?this.glide(e,n,i,r,o):this.walk(e,c,f,d,o);const u=this.velocity.length()*e,m=Math.max(1,Math.ceil(u/.35));let v=!1;for(let y=0;y<m;y+=1){this.step.copy(this.velocity).multiplyScalar(e/m);const g=this.position.y;this.position.add(this.step);const h=this.mode==="ground"?.7:this.velocity.y<5?1.25:.2;if(Yc(this.plan,this.position,wf,gg,h)&&(v=!0),this.velocity.y<=.01||this.position.y>g+.2){const p=this.plan.floor(this.position.x,this.position.z,Math.max(g,this.position.y),wf*.7,.05),x=this.mode==="ground";p>0&&this.position.y<=p+(x?.12:.01)?(this.position.y=p,x||this.land(),this.velocity.y=0,this.aloft=0):x&&this.position.y>p+.12&&(this.mode="air")}}v&&this.mode==="glide"&&(this.airspeed>17&&(this.mode="air",this.velocity.x*=.1,this.velocity.z*=.1,this.events.folded()),this.airspeed=Math.min(this.airspeed,7)),this.mode!=="ground"&&(this.aloft+=e)}land(){const e=-this.velocity.y,n=this.mode==="glide";this.mode="ground",this.bank=0,n&&this.events.folded(),this.events.landed(e)}turnTo(e,n){let i=e-this.facing;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return this.facing+=i*Math.min(1,n),i}lifted(e){this.inDraft=!1;for(const n of e){if(this.position.y<n.from-1||this.position.y>n.to)continue;const i=Math.hypot(this.position.x-n.x,this.position.z-n.z);if(i<n.radius)return this.inDraft=!0,1-i/n.radius*.5}return 0}walk(e,n,i,r,s){const o=this.mode==="ground";if(this.dashTimer>0)this.dashTimer-=e,this.velocity.x=this.dashWay.x*mg,this.velocity.z=this.dashWay.z*mg,this.velocity.y=Math.max(this.velocity.y,0),this.dashTimer<=0&&(this.velocity.x*=.45,this.velocity.z*=.45);else{const a=this.planted?0:1,l=Math.min(1,e*(o?13:3.6));this.velocity.x+=(n*qc*a-this.velocity.x)*l,this.velocity.z+=(i*qc*a-this.velocity.z)*l}r>.15&&!this.planted&&this.turnTo(Math.atan2(this.velocity.x,this.velocity.z),e*13),this.inDraft=!1,o?this.velocity.y=0:this.dashTimer<=0&&(this.velocity.y=Math.max(-42,this.velocity.y-yb*e)),this.lifted(s),this.jumpAsked>0&&!this.planted&&(o||this.aloft<.13&&this.velocity.y<=0?(this.jumpAsked=0,this.mode="air",this.aloft=.2,this.velocity.y=Px,this.position.y+=.03,this.events.jumped()):this.mode==="air"&&this.aloft>.2&&(this.jumpAsked=0,this.open()))}open(){this.mode="glide";const e=Math.hypot(this.velocity.x,this.velocity.z);this.airspeed=Math.max(9,Math.min(30,e+Math.max(0,-this.velocity.y)*.55)),e>2&&(this.facing=Math.atan2(this.velocity.x,this.velocity.z)),this.velocity.y=Math.max(this.velocity.y,-7),this.events.opened()}glide(e,n,i,r,s){if(this.jumpAsked>0){this.jumpAsked=0,this.mode="air",this.events.folded();return}this.dashTimer=Math.max(0,this.dashTimer-e);const o=Math.max(-.85,Math.min(.5,r+.14-(n.move.y<-.3?n.move.y*.35:0)));this.airspeed+=(-Math.sin(o)*21-(this.airspeed-hd)*(this.airspeed>hd?.34:.6))*e,this.airspeed=Math.max(5,Math.min(34,this.airspeed));const a=this.turnTo(i+Math.PI-n.move.x*.5,e*3.4);this.bank+=(Math.max(-1,Math.min(1,-a*1.3+n.move.x*.5))-this.bank)*Math.min(1,e*6),this.dive+=(-o-this.dive)*Math.min(1,e*6);const l=Math.cos(o)*this.airspeed,c=2.3+Math.max(0,10-this.airspeed)*1.1,f=this.lifted(s),d=Math.sin(o)*this.airspeed-c+f*17;this.velocity.x+=(Math.sin(this.facing)*l-this.velocity.x)*Math.min(1,e*7),this.velocity.z+=(Math.cos(this.facing)*l-this.velocity.z)*Math.min(1,e*7),this.velocity.y+=(d-this.velocity.y)*Math.min(1,e*5)}fire(e){this.mode==="glide"&&this.events.folded(),this.anchor.hook.copy(e.hook),this.anchor.stand.copy(e.stand),this.zipFrom.copy(this.position),this.lip.set(e.hook.x,e.stand.y+.25,e.hook.z),this.zipLength=Math.max(1,this.zipFrom.distanceTo(this.lip)),this.zipDone=-.09*Gl,this.mode="zip",this.dashTimer=0,this.bank=0,this.events.fired()}get line(){return this.mode==="zip"?Math.min(1,1+this.zipDone/(.09*Gl)):0}zip(e,n){if(this.zipDone+=e*Gl,this.step.copy(this.lip).sub(this.zipFrom),this.turnTo(Math.atan2(this.step.x,this.step.z),e*16),this.zipDone<=0)return;const i=Math.min(1,this.zipDone/this.zipLength);if(this.velocity.copy(this.step).multiplyScalar(Gl/this.zipLength),this.jumpAsked>0&&i>.25&&n.pressed("jump")){this.jumpAsked=0,this.mode="air",this.aloft=.25,this.grappleRest=.35,this.velocity.multiplyScalar(.62),this.velocity.y=Math.max(this.velocity.y,5)+3,this.events.jumped();return}this.position.lerpVectors(this.zipFrom,this.lip,i),i>=1&&(this.mode="mantle",this.mantle=0,this.zipFrom.copy(this.position))}climb(e){this.mantle=Math.min(1,this.mantle+e/.16),this.position.lerpVectors(this.zipFrom,this.anchor.stand,this.mantle),this.position.y=this.anchor.stand.y+Math.sin(this.mantle*Math.PI)*.35+(1-this.mantle)*.25,!(this.mantle<1)&&(this.position.copy(this.anchor.stand),this.mode="ground",this.aloft=0,this.grappleRest=.25,this.velocity.multiplyScalar(.12),this.velocity.y=0,Yc(this.plan,this.position,wf,gg,.2),this.events.arrived())}}const us=new V(-.42,.5,-.62).normalize(),Eb=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Tb=`
varying vec3 vDir;
uniform float uTime;
uniform float uWarm;
uniform vec3 uMoon;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float cloud(vec2 p) { return noise(p) * 0.5 + noise(p * 2.1) * 0.27 + noise(p * 4.3) * 0.15 + noise(p * 8.7) * 0.08; }
void main() {
  vec3 d = normalize(vDir);
  float up = max(d.y, 0.0);
  vec3 low = mix(vec3(0.075, 0.15, 0.21), vec3(0.30, 0.17, 0.13), uWarm);
  vec3 high = vec3(0.012, 0.022, 0.065);
  vec3 c = mix(low, high, pow(up, 0.42));
  float m = max(dot(d, uMoon), 0.0);
  c += vec3(0.32, 0.42, 0.55) * pow(m, 9.0) * 0.32;
  vec2 cell = floor(d.xz / (0.35 + up) * 130.0);
  float star = step(0.9965, hash(cell)) * smoothstep(0.08, 0.35, up);
  c += vec3(0.75, 0.85, 1.0) * star * (0.5 + 0.5 * sin(uTime * 1.5 + hash(cell + 3.0) * 60.0));
  float disc = smoothstep(0.99885, 0.9992, m);
  c += vec3(1.7, 1.65, 1.45) * disc * (0.78 + 0.22 * noise(d.xy * 90.0));
  vec2 q = d.xz / (0.18 + up) * 1.15 + vec2(uTime * 0.006, uTime * 0.002);
  float k = smoothstep(0.5, 0.78, cloud(q)) * smoothstep(0.02, 0.2, up);
  vec3 lit = mix(vec3(0.05, 0.075, 0.12), vec3(0.42, 0.5, 0.6), pow(m, 4.0)) + vec3(0.18, 0.09, 0.05) * uWarm * (1.0 - up);
  c = mix(c, lit, k * 0.78);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Ab(t){const e=new Tp,n=new qt(20,24,12),i=n.getAttribute("position"),r=new Float32Array(i.count*3);for(let l=0;l<i.count;l+=1){const c=Math.min(1,Math.max(0,i.getY(l)/40+.5));r[l*3]=.03+c*.12,r[l*3+1]=.045+c*.19,r[l*3+2]=.07+c*.32}n.setAttribute("color",new En(r,3)),e.add(new Je(n,new Hi({side:Sn,vertexColors:!0})));const s=(l,c,f,d,u,m,v)=>{const y=new Je(new qt(d,12,8),new Hi({color:new ke(u,m,v)}));y.position.set(l,c,f),e.add(y)};s(us.x*15,us.y*15,us.z*15,3,4,5,7),s(9,1,11,2.6,6,3.2,1.4);const o=new Ua(t.renderer),a=o.fromScene(e,.05).texture;return o.dispose(),a}function bb(t,e){e.environment=Ab(t),e.environmentIntensity=.55;const n=new ke(1782598),i=new ke(4864570),r=new Ep(1782598,t.quality==="low"?.0052:.0042);e.fog=r;const s={uTime:{value:0},uWarm:{value:0},uMoon:{value:us}},o=new Je(new qt(1e3,32,20),new Ln({uniforms:s,vertexShader:Eb,fragmentShader:Tb,side:Sn,depthWrite:!1}));o.frustumCulled=!1,o.renderOrder=-10,e.add(o);const a=new dx(8365004,2762547,.85);e.add(a);const l=new ld(12374770,2.1);l.castShadow=!0;const c=t.quality==="high"?2048:1024;l.shadow.mapSize.set(c,c);const f=62;l.shadow.camera.left=-f,l.shadow.camera.right=f,l.shadow.camera.top=f,l.shadow.camera.bottom=-f,l.shadow.camera.near=10,l.shadow.camera.far=330,l.shadow.bias=-6e-4,l.shadow.normalBias=.12,e.add(l,l.target);const d=VA(t,12),u=[],m=new Hi({map:d,color:6259350,transparent:!0,opacity:.34,depthWrite:!1,fog:!1}),v=t.quality==="low"?10:22;for(let p=0;p<v;p+=1){const x=new Je(new Zr(170,170).rotateX(-Math.PI/2),m),M=p*73%300-150,w=p*191%640-320;x.position.set(M,3+p%5*2.4,w),x.rotation.y=p*1.7,x.renderOrder=1,e.add(x),u.push({mesh:x,x:M,z:w,drift:.02+p%4*.012})}const y=new ke(6259350),g=new ke(12618332);let h=0;return{update(p,x,M,w,E){h+=(E-h)*Math.min(1,p*.8),s.uTime.value=x,s.uWarm.value=h,o.position.copy(w.position),r.color.copy(n).lerp(i,h*.6),m.color.copy(y).lerp(g,h*.85),a.intensity=.85+h*.5;const _=Math.round(M.x/2)*2,S=Math.round(M.y/2)*2,R=Math.round(M.z/2)*2;l.target.position.set(_,S,R),l.position.set(_+us.x*160,S+us.y*160,R+us.z*160);for(const b of u)b.mesh.position.x=b.x+Math.sin(x*b.drift)*26,b.mesh.position.z=b.z+Math.cos(x*b.drift*.8)*20}}}const vg=6,Rb=5.2,_g=.18,Cb=.35,Pb=13,Lb=14,Ib=9,xg=168,yg=300,Db=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`;function Nb(t){const e=new Tp,n=new kn(62,16/9,.1,1300);t.renderer.toneMappingExposure=1.2;const i=ib(1931),r=bb(t,e),s=ab(t,e,i),o=new fd(t.quality==="low"?700:2e3);e.add(o.points);const a=pb(t,e,i),l=new QA(t,e,i,o),c=new hb(t,e,i,o),f=db(t);e.add(f.group,f.scarf);const d=GA(t),u=new mx(16763274,6,15,1.7);e.add(u);const m=new It({color:16769704,roughness:.4,emissive:16762986,emissiveIntensity:1.6}),v=new Je(new $e(.03,.03,1,6).translate(0,.5,0),m);v.visible=!1,v.frustumCulled=!1,e.add(v);const y=[],g=()=>{y.length=0;for(const F of i.vents)y.push({x:F.x,z:F.z,from:F.top,to:F.top+34,radius:4.2});a.generators.forEach(F=>{F.running&&y.push({x:F.x+8,z:F.z-8,from:F.y,to:F.y+40,radius:4.6})})};g();let h=0,p=0,x=0,M=0,w=1,E=0,_=0,S=0,R=!1,b=!1,P=0,D=0,W=0,O=0,k=0,q=-1,U=-1,L=0,C=-.12,z=6.2,B=6.2,$=0,oe=20,Y=0,ie=0,ce=0,se=!0,fe="keyboard",_e=!1,Ge=null;const xe=new V,ge=new V,ve=new V,Ie=new V(0,0,-1),Ke=new V,ut=new V,We=new V,Ze=new V,hn=new V(0,1,0),wt=new Be,Rt={hook:new V,stand:new V},Ct=[],Ot=F=>{t.reducedMotion||(S=Math.max(S,F))},I=new wb(i,{jumped(){d.play("jump")},landed(F){const Q=Math.min(1,F/26);d.play("land",Q),Ot(Q*.16);const{x:pe,y:ue,z:Pe}=I.position;for(let Ve=0;Ve<6+Q*18;Ve+=1){const je=Math.random()*Math.PI*2,tt=2+Q*3;o.emit({x:pe,y:ue+.15,z:Pe,vx:Math.cos(je)*tt,vy:.5,vz:Math.sin(je)*tt,life:.7,size:.7,r:.1,g:.12,b:.15,drag:3})}},opened(){d.play("open")},folded(){d.play("fold"),k=Math.max(k,O),O=0},dashed(){d.play("dash")},fired(){d.play("fire")},refused(){d.play("refused")},arrived(){d.play("arrive"),ie=.22,o.burst(I.position.x,I.position.y+.2,I.position.z,10,3,.4,.14,1.4,1,.5,-5)}}),nn={jump:"tap Jump / Glide",primary:"tap Grapple",use:"hold Crank",dash:"tap Dash"},st={jump:"press A",primary:"pull the right trigger",use:"hold X",dash:"press B"},mt={jump:"press Space",primary:"click or press F",use:"hold E",dash:"press Shift"},Te=F=>fe==="touch"?nn[F]:fe==="gamepad"?st[F]:mt[F],gt=F=>F.charAt(0).toUpperCase()+F.slice(1),De=(F,Q,pe,ue)=>{if(R||E>0)return;w=Math.max(0,w-F),w<.005&&(w=0),E=.9,_=1,Ot(.3),d.play("hurt");const Pe=Math.hypot(I.position.x-Q,I.position.z-pe)||1;(I.mode==="ground"||I.mode==="air")&&(I.velocity.x+=(I.position.x-Q)/Pe*ue,I.velocity.z+=(I.position.z-pe)/Pe*ue)},He={touched(F){d.play("pop"),d.play("giggle"),De(_g,F.position.x,F.position.z,3)},loosed(){d.play("loosed")}},N={hurt(F,Q){I.dashTimer<=0&&De(F,Q.x,Q.z,7)},noticed(){d.play("noticed")},threw(){d.play("throw")},burst(){d.play("burst")},downed(F){D+=1,x+=75,d.play("down"),Ot(.18),o.burst(F.x,F.y+1.3,F.z,22,7,.5,.2,2,1.4,.6,-6)}},T={position:I.position,velocity:I.velocity,dashing:!1,dropping:!1,arriving:!1},K=(F,Q,pe)=>{R||(R=!0,b=F,d.crank(0),d.play(F?"win":"lose"),k=Math.max(k,O),t.end({won:F,title:Q,reason:pe,results:[{label:"Time",value:Db(h)},{label:"Districts lit",value:`${P} of ${On.length}`},{label:"Guards knocked down",value:String(D)},{label:"Balloons popped",value:String(W)},{label:"Longest glide",value:`${Math.round(k)} m`}]}))},de=F=>{const Q=a.generators[F];Q.running=!0,Q.charge=1,s.power(F),P+=1,x+=500+Math.max(0,Math.round(240-h)),w=Math.min(1,w+Cb),g(),d.play("power"),Ot(.35),o.burst(Q.x,Q.y+3,Q.z,90,14,1.4,.24,2.4,1.7,.7,-3),oe=Math.max(oe,9),$=0,P===On.length?(a.setLamp("ready"),t.hud.say("The whole city is lit. Now reach the Dawn Lamp on the tall north tower.",6)):t.hud.say(`${On[F]} is lit. Glide through the steam from the vents to climb.`,5.5)},le=(F,Q)=>{Ie.set(-Math.sin(L)*Math.cos(C),Math.sin(C),-Math.cos(L)*Math.cos(C));const pe=I.mode==="glide",ue=n.aspect<.8,Pe=pe?0:ue?.45:.85;if(ut.set(I.position.x+Math.cos(L)*Pe,I.position.y+(pe?2.5:2.05),I.position.z-Math.sin(L)*Pe),Q)ve.copy(ut);else{const Yt=1-Math.exp(-F*22);ve.x+=(ut.x-ve.x)*Yt,ve.z+=(ut.z-ve.z)*Yt,ve.y+=(ut.y-ve.y)*(1-Math.exp(-F*15))}const Ve=pe?8.8:I.mode==="zip"?7.4:6.2;B+=(Ve-B)*(Q?1:Math.min(1,F*4)),Ke.copy(Ie).negate();const je=i.ray(ve,Ke,B+.4,!0),tt=je?Math.max(1.1,je.distance-.35):B;z=Q||tt<z?tt:z+(tt-z)*Math.min(1,F*5),n.position.copy(ve).addScaledVector(Ke,z),n.position.y=Math.max(1.5,n.position.y),S>.002&&(n.position.x+=(Math.random()-.5)*S,n.position.y+=(Math.random()-.5)*S,S*=Math.max(0,1-F*7)),Ze.copy(n.position).add(Ie),n.lookAt(Ze);const xt=(ue?72:62)+(t.reducedMotion?0:Math.max(0,Math.min(1,(I.velocity.length()-12)/22))*13);n.fov+=(xt-n.fov)*(Q?1:Math.min(1,F*5)),n.updateProjectionMatrix(),n.updateMatrixWorld(!0)},Se=F=>{const Q=I.position;if(I.mode==="glide"&&!R)for(const pe of[-1,1])Math.random()>F*45||(f.wingTip(pe,Ze),o.emit({x:Ze.x,y:Ze.y,z:Ze.z,vx:0,vy:0,vz:0,life:.55,size:.2,r:.3,g:.42,b:.5}));if(I.dashTimer>0)for(let pe=0;pe<3;pe+=1)o.emit({x:Q.x+(Math.random()-.5)*.6,y:Q.y+.3+Math.random()*1.4,z:Q.z+(Math.random()-.5)*.6,vx:0,vy:.2,vz:0,life:.4,size:.32,r:1.1,g:.65,b:.25});for(const pe of y){if(Math.hypot(pe.x-n.position.x,pe.z-n.position.z)>120||Math.random()>F*20)continue;const ue=Math.random()*Math.PI*2,Pe=Math.random()*pe.radius*.7;o.emit({x:pe.x+Math.cos(ue)*Pe,y:pe.from+.3,z:pe.z+Math.sin(ue)*Pe,vx:0,vy:9+Math.random()*5,vz:0,life:2.4,size:2,r:.1,g:.12,b:.13})}if(q>=0&&Math.random()<F*40){const pe=a.generators[q];o.emit({x:pe.x-1.1+(Math.random()-.5),y:pe.y+1.3+(Math.random()-.5),z:pe.z+1.6,vx:(Math.random()-.5)*4,vy:2+Math.random()*2,vz:1+Math.random()*2,life:.6,size:.13,r:2.6,g:1.7,b:.6,lift:-9})}if(Math.random()<F*8){const pe=Math.random()*Math.PI*2,ue=4+Math.random()*16;o.emit({x:Q.x+Math.cos(pe)*ue,y:Q.y+Math.random()*8-2,z:Q.z+Math.sin(pe)*ue,vx:1.2,vy:.1,vz:.6,life:4,size:.11,r:.3,g:.36,b:.45})}},we=F=>{p+=F,_=Math.max(0,_-F*2.4);const Q=Math.hypot(I.velocity.x,I.velocity.z),pe=q>=0?"crank":I.mode==="mantle"?"zip":I.mode;f.group.position.copy(I.position),f.group.rotation.y=I.facing;const ue=E>0&&!R&&!t.reducedMotion&&Math.floor(p*15)%2===0;if(f.group.visible=z>1.6&&!ue,f.scarf.visible=f.group.visible,f.update(F,p,{pose:pe,run:Math.min(1,Q/qc),rising:I.velocity.y,bank:I.bank,dive:I.dive,dash:I.dashTimer>0?1:0,fallen:R&&!b&&w<=0}),u.position.set(I.position.x+Math.sin(I.facing)*.5,I.position.y+3.4,I.position.z+Math.cos(I.facing)*.5),v.visible=I.mode==="zip",v.visible){f.hand(We),Ze.copy(I.anchor.hook).sub(We).multiplyScalar(I.line);const xt=Math.max(.05,Ze.length());v.position.copy(We),v.quaternion.setFromUnitVectors(hn,Ze.divideScalar(xt)),v.scale.set(1,xt,1)}Se(F);const Pe=(s.lit[0]+s.lit[1]+s.lit[2])/3;s.update(F,p),a.update(F,p,I.position,o),r.update(F,p,I.position,n,Pe),t.renderer.getDrawingBufferSize(wt),o.update(F,wt.y,n.fov);let Ve=0,je=!1;for(const xt of a.generators){const Yt=Math.max(0,1-Math.hypot(xt.x-I.position.x,xt.y-I.position.y,xt.z-I.position.z)/40);Yt>Ve&&(Ve=Yt,je=xt.running)}const tt=R?0:Math.max(0,1-l.nearest(ge)/26),ft=R?0:Math.min(1,Math.max(0,I.velocity.length()-7)/24);d.update(F,{lit:Pe,rush:ft,hum:Ve,running:je,danger:tt})};let ne=null,ae="";const me=new Be,G=F=>{if(t.quality==="low"){F.render(e,n);return}F.getDrawingBufferSize(me),ne||(ne=new UA(F,new Nn(me.x,me.y,{type:Dn,samples:t.quality==="high"?4:0})),ne.addPass(new FA(e,n)),ne.addPass(new _o(new Be(me.x/2,me.y/2),.42,.65,1)),ne.addPass(new zA));const Q=`${me.x}x${me.y}`;Q!==ae&&(ae=Q,ne.setSize(me.x,me.y)),ne.render()},re=F=>Math.hypot(F.x-I.position.x,F.z-I.position.z),te=F=>{const Q=t.hud,pe=P===On.length;Q.objective(pe?"Reach the Dawn Lamp":"Restart the generators"),Q.meter("health","Health",w),Q.meter("dash","Dash",I.dashReady),Q.counter("districts","Districts lit",`${P} / ${On.length}`),Q.counter("score","Score",String(Math.floor(x))),Q.crosshair(!R),Ct.length=0;let ue=null;for(const xt of a.generators){if(xt.running)continue;const Yt={x:xt.x,y:xt.y+4.6,z:xt.z,color:"rgba(255, 158, 96, 0.98)",quiet:!0};Ct.push(Yt),(!ue||re(Yt)<re(ue))&&(ue=Yt)}ue&&(ue.quiet=!1),pe&&Ct.push({x:a.lamp.x,y:a.lamp.y+6,z:a.lamp.z,color:"rgba(255, 222, 140, 1)",urgent:!0});const Pe=q>=0?q:U,Ve=Pe>=0&&!a.generators[Pe].running&&(q>=0||a.generators[Pe].charge>0)?a.generators[Pe]:null,tt=(I.mode==="glide"||I.mode==="air")&&I.velocity.y<1&&i.floor(I.position.x,I.position.z,I.position.y,0,.1)<0;let ft=null;Ge?ft={x:Ge.position.x,y:Ge.position.y,z:Ge.position.z,pop:!0}:_e&&(ft={x:Rt.hook.x,y:Rt.hook.y,z:Rt.hook.z,pop:!1}),vb(Q.canvas,Q.layout(),{camera:n,markers:Ct,playerX:I.position.x,playerZ:I.position.z,health:w,hurt:_,hook:ft,street:tt?Math.max(0,1-(I.position.y-ug)/15):0,streetWords:"Too low: grapple a roof",channel:Ve?{x:Ve.x,y:Ve.y+3.6,z:Ve.z,progress:Ve.charge}:null,reducedMotion:t.reducedMotion,time:p})},Ee=()=>{ce===0&&h>.4?(ce=1,t.hud.say(`Follow a marker to a generator. ${gt(Te("jump"))} at the edge, then again in the air to open your wing.`,7)):ce===1&&h>9?(ce=2,t.hud.say(`To climb, aim at a roof edge until the brackets show, then ${Te("primary")}.`,6)):ce===2&&h>19&&(ce=3,t.hud.say(`Do not touch balloons: aim and ${Te("primary")} to pop them. To knock a guard down, ${Te("dash")}.`,6.5))},ye=(F,Q)=>{let pe=-1;a.generators.forEach((Pe,Ve)=>{!Pe.running&&re(Pe)<Rb&&Math.abs(I.position.y-Pe.y)<1.2&&I.mode==="ground"&&(pe=Ve)}),pe>=0&&pe!==U&&t.hud.say(`${gt(Te("use"))} to restart the ${On[pe]} generator.`,4),U=pe;const ue=q;if(q=pe>=0&&Q.held("use")&&_<.5?pe:-1,I.planted=q>=0,q>=0){const Pe=a.generators[q];if(ue<0&&(c.alarm(i.generators[q],I.position),Pe.charge<.05))for(let Ve=0;Ve<=P;Ve+=1)l.release(I.position,4.6+P*.5,He);Pe.charge=Math.min(1,Pe.charge+F/vg),I.facing=Math.atan2(Pe.x-I.position.x,Pe.z-I.position.z),Pe.charge>=1&&(de(q),q=-1,I.planted=!1)}d.crank(q>=0?a.generators[q].charge+.02:0)},H=F=>{l.pop(F),W+=1,x+=25,d.play("fire"),d.play("pop"),f.hand(We),Ze.copy(F.position).sub(We);for(let Q=0;Q<14;Q+=1)o.emit({x:We.x+Ze.x*Q/14,y:We.y+Ze.y*Q/14,z:We.z+Ze.z*Q/14,vx:0,vy:0,vz:0,life:.25,size:.22,r:1.6,g:1.1,b:.5})},J={scene:e,camera:n,render:G,start(){const{start:F}=i;I.reset(F.x,F.top,F.z-3),h=0,x=0,M=0,w=1,E=0,_=0,S=0,R=!1,b=!1,P=0,D=0,W=0,O=0,k=0,q=-1,U=-1,$=0,oe=20,Y=0,ie=0,ce=0,se=!0,_e=!1,Ge=null,xe.copy(I.position),L=0,C=-.1,s.reset(),a.reset(),l.reset(),c.reset(),o.clear(),g(),d.crank(0),le(1,!0)},update(F,Q){h+=F,fe=Q.device,E=Math.max(0,E-F),ie=Math.max(0,ie-F),L-=Q.look.x,I.mode==="glide"&&(L-=Q.move.x*1.25*F),C=Math.max(-1.25,Math.min(1.1,C+Q.look.y)),ye(F,Q);const pe=z+.6,ue=q<0&&I.mode!=="zip"&&I.mode!=="mantle";Ge=ue?l.inSight(n.position,Ie,pe,$c):null,_e=ue&&I.aim(n.position,Ie,pe,Rt),Ge&&Q.pressed("primary")?(H(Ge),Ge=null,I.update(F,{move:Q.move,look:Q.look,device:fe,held:ft=>Q.held(ft),pressed:ft=>ft!=="primary"&&Q.pressed(ft)},L,C,null,y)):I.update(F,Q,L,C,_e?Rt:null,y),I.dashReady>=1&&!se&&d.play("ready"),se=I.dashReady>=1,I.position.x=Math.max(-xg,Math.min(xg,I.position.x)),I.position.z=Math.max(-yg,Math.min(yg,I.position.z));const Pe=Math.hypot(I.velocity.x,I.velocity.z);I.mode==="glide"&&(O+=Pe*F),I.mode==="ground"&&Pe>2&&(Y+=Pe*F,Y>2.1&&(Y=0,d.play("step",.7))),ge.set(I.position.x,I.position.y+1,I.position.z),I.position.distanceTo(xe)>Pb?(xe.copy(I.position),$=0):$+=F;const Ve=$>Lb,je=21-P*3;oe-=F*(Ve?je/Ib:1),Ve&&l.hurry(6.5),oe<=0&&(oe=je,l.chasing<3+P&&l.release(I.position,4.2+P*.6,He)),l.update(F,p,ge,He),T.dashing=I.dashTimer>0,T.dropping=I.mode==="air"&&I.velocity.y<-5,T.arriving=ie>0||I.mode==="mantle",c.update(F,p,T,n.position,1+P*.12,N),le(F,!1),we(F),Ee();let tt=1/0;if(P===On.length)tt=re(a.lamp);else for(const ft of a.generators)ft.running||(tt=Math.min(tt,re(ft)*(1-ft.charge*.6)));if(M=Math.max(M,Math.min(.99,(P+Math.max(0,1-tt/260)*.9)/(On.length+1))),P===On.length&&re(a.lamp)<5.6&&Math.abs(I.position.y-a.lamp.y)<2.5){M=1,x+=1e3+Math.max(0,Math.round((420-h)*3))+Math.round(w*400),a.setLamp("burning"),te(),K(!0,"Dawn over Vesper","Three districts lit, and the Dawn Lamp burns on the clouds for the whole city to see.");return}te(),I.position.y<=ug?K(!1,"Lost to the street",P===0?"You fell between the towers before a district was lit. Grapple a roof edge before you drop too low.":`You fell between the towers with ${P} of ${On.length} districts lit.`):w<=0&&K(!1,"The gas got you",P===0?"Laughing too hard to stand, and the city is still dark. Keep moving: balloons gather when you stop.":`Laughing too hard to stand, with ${P} of ${On.length} districts lit.`)},idle(F){L+=F*(t.reducedMotion?.015:.06),C+=((b?.14:-.1)-C)*Math.min(1,F*.8),I.velocity.set(0,0,0),I.dashTimer=0,(!R||b)&&(I.mode="ground"),q=-1,E=0,l.update(F,p,null,null),c.update(F,p,null,n.position,1,N),le(F,!1),we(F),gb(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(x)),progress:M,health:w,stats:{runSpeed:qc,jumpSpeed:Px,glideSpeed:hd,grappleRange:$c,dashRecharge:Lx,crankSeconds:vg,hitsToFall:Math.ceil(1/_g),districtsLit:P,guardsDowned:D,balloonsPopped:W}}}},{start:he}=i;return I.reset(he.x,he.top,he.z-3),L=.55,le(1,!0),J}const Ub={title:"Vesper Blackout",tagline:"Bring the lights back, roof by roof",briefing:"Doctor Giggle has cut the power to Vesper and strung laughing-gas balloons across the skyline. Glide and grapple over the rooftops, restart three generators, then reach the Dawn Lamp. Do not touch the balloons, and do not fall.",theme:{accent:"#ffc268",ink:"#f1ece0",surface:"#0b1822"},actions:{primary:"Grapple",jump:"Jump / Glide",dash:"Dash",use:"Crank"},setup:Nb},Fb=["primary","secondary","jump","dash","use"],Mg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Sg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Hl={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},Ob={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Ef=56,zb=.16;class kb{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Ef);this.stickVector={x:s/a*(l/Ef),y:-o/a*(l/Ef)};const c=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var u,m;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const v of n)Hl[v]&&a.add(Hl[v]);for(const v of this.tapped)Hl[v]&&a.add(Hl[v]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const v of l){if(!v||!v.connected)continue;const y=w=>Math.abs(v.axes[w]??0)>zb?v.axes[w]:0,g=y(0),h=y(1),p=y(2),x=y(3);let M=g!==0||h!==0||p!==0||x!==0;i+=g,r-=h,s+=p*2.6*e,o-=x*1.8*e;for(const[w,E]of Object.entries(Ob))(u=v.buttons[Number(w)])!=null&&u.pressed&&(a.add(E),M=!0);(m=v.buttons[9])!=null&&m.pressed&&(c=!0),M&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:o*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const Bb=[],Tf={items:Bb},wg=Tf==null?void 0:Tf.items,Dp=(Array.isArray(wg)?wg:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),Gb=new Set(Dp.map(t=>t.id)),Eg=Dp.some(t=>t.kind==="coin"),Vl={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},Hb={low:1,medium:1.5,high:2},Vb={low:1e6,medium:16e5,high:16e5},dd=new Set,bn=t=>(t&&dd.size<4e3&&dd.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...dd],writable:!1,configurable:!1});function Re(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function Wb(t,e){var ye;await sy();let n={...Vl},i={},r=0;try{const H=JSON.parse(mn.loadSaved()||"{}");if(H&&typeof H=="object"){const J=H.settings||{};n={volume:typeof J.volume=="number"?Math.min(1,Math.max(0,J.volume)):Vl.volume,sensitivity:typeof J.sensitivity=="number"?Math.min(3,Math.max(.2,J.sensitivity)):Vl.sensitivity,invertY:J.invertY===!0,quality:["low","medium","high"].includes(J.quality)?J.quality:Vl.quality,reducedMotion:typeof J.reducedMotion=="boolean"?J.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},H.store&&typeof H.store=="object"&&(i=H.store),typeof H.best=="number"&&Number.isFinite(H.best)&&(r=Math.max(0,Math.floor(H.best)))}}catch{}const s=()=>mn.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Re("canvas",{id:"toki-view",tabindex:0}),f=Re("canvas",{id:"toki-hud-canvas"}),d=Re("div",{class:"toki-objective"}),u=Re("div",{class:"toki-meters"}),m=Re("div",{class:"toki-counters"}),v=Re("div",{class:"toki-say",role:"status"}),y=Re("div",{class:"toki-crosshair",hidden:!0}),g=Re("div",{class:"toki-say-room"},[v]),h=Re("div",{id:"toki-hud"},[d,u,m,g,y]),p=Re("div",{class:"toki-safe"}),x=Re("div",{class:"toki-stick",hidden:!0},[Re("div",{class:"toki-knob"})]),M=Re("div",{class:"toki-touch-buttons",hidden:!0}),w=Re("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ct()}),E=Re("div",{id:"toki-screen",hidden:!0}),_=Re("div",{id:"toki-shell"},[c,f,h,x,M,w,E,p]);_.style.setProperty("--accent",t.theme.accent),_.style.setProperty("--ink",t.theme.ink),_.style.setProperty("--surface",t.theme.surface),e.replaceChildren(_),document.title=t.title;const S=new CA({canvas:c,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=G_,S.toneMapping=du,S.info.autoReset=!1;let R=1,b=0,P=!1;const D=()=>{const H=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),J=Math.sqrt(Vb[n.quality]/H),he=Math.min(window.devicePixelRatio||1,Hb[n.quality],J)*R;Math.abs(he-S.getPixelRatio())>.01&&S.setPixelRatio(he)};D();const W=new AudioContext,O=W.createGain(),k=W.createAnalyser();k.fftSize=512,O.gain.value=n.volume,O.connect(k),k.connect(W.destination);const q=new Float32Array(k.fftSize);let U=0;const L=new Map,C=new Map;let z=0,B=null,$=!1;const oe=[],Y=()=>{const H=_.getBoundingClientRect(),J=e.clientWidth||1,he=e.clientHeight||1,F=ii=>{const di=ii.getBoundingClientRect();return di.width<1||di.height<1?null:Object.freeze({left:Math.floor(di.left-H.left),top:Math.floor(di.top-H.top),right:Math.ceil(di.right-H.left),bottom:Math.ceil(di.bottom-H.top)})},Q=window.getComputedStyle(p),pe=ii=>Math.max(0,Math.round(parseFloat(ii)||0)),ue=Object.freeze({top:pe(Q.paddingTop),right:pe(Q.paddingRight),bottom:pe(Q.paddingBottom),left:pe(Q.paddingLeft)}),Pe=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),Ve=F(d),je=F(u),tt=F(m),ft=F(g),xt=F(M),Yt=F(w);let Ci=ue.left,Ht=ue.top,Yn=J-ue.right,hi=he-ue.bottom;for(const ii of[Ve,Yt,tt,je,ft])ii&&(ii.top+ii.bottom<he?Ht=Math.max(Ht,ii.bottom):hi=Math.min(hi,ii.top));return xt&&xt.top<hi&&xt.bottom>Ht&&((xt.left-Ci)*(hi-Ht)>=(Yn-Ci)*(xt.top-Ht)?Yn=Math.min(Yn,xt.left):hi=xt.top),Yn=Math.max(Ci,Yn),hi=Math.max(Ht,hi),Object.freeze({width:J,height:he,shape:Pe==="upright"||Pe==="short"?Pe:"wide",touch:!w.hidden,inset:ue,objective:Ve,meters:je,counters:tt,say:ft,actions:xt,pause:Yt,free:Object.freeze({left:Ci,top:Ht,right:Yn,bottom:hi})})},ie={layout(){return B??(B=Y())},onLayout(H){typeof H=="function"&&oe.length<8&&oe.push(H)},objective(H){d.textContent!==H&&(B=null),d.textContent=bn(H),d.hidden=!H},meter(H,J,he){let F=L.get(H);if(he===null){F==null||F.row.remove(),L.delete(H),B=null;return}if(!F){B=null;const Q=Re("div",{class:"toki-meter-fill"}),pe=Re("div",{class:"toki-meter"},[Re("span",{text:bn(J)}),Re("div",{class:"toki-meter-track"},[Q])]);u.append(pe),F={row:pe,fill:Q},L.set(H,F)}F.fill.style.width=`${Math.round(Math.min(1,Math.max(0,he))*100)}%`},counter(H,J,he){let F=C.get(H);if(he===null){F==null||F.row.remove(),C.delete(H),B=null;return}if(!F){B=null;const Q=Re("strong"),pe=Re("div",{class:"toki-counter"},[Re("span",{text:bn(J)}),Q]);m.append(pe),F={row:pe,value:Q},C.set(H,F)}F.value.textContent!==he&&((F.value.textContent||"").length!==he.length&&(B=null),F.value.textContent=bn(he))},say(H,J=4){v.textContent=bn(H),v.hidden=!H,B=null,window.clearTimeout(z),H&&(z=window.setTimeout(()=>{v.hidden=!0,B=null},J*1e3))},crosshair(H){y.hidden=!H},canvas:f},ce=()=>{var H;ie.objective("");for(const J of[...L.keys()])ie.meter(J,"",null);for(const J of[...C.keys()])ie.counter(J,"",null);ie.say(""),ie.crosshair(!1),(H=f.getContext("2d"))==null||H.clearRect(0,0,f.width,f.height)};let se=a?"preview":"title",fe=!1,_e={title:"",reason:"",results:[],newBest:!1};const Ge=(H,J)=>typeof H=="string"||typeof H=="number"?String(H).replace(/\s+/g," ").trim().slice(0,J):"",xe={renderer:S,audio:{ctx:W,out:O},hud:ie,owns:H=>Gb.has(H)&&mn.owns(H),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(H,J){const he=document.createElement("canvas");return he.width=Math.max(1,Math.min(4096,Math.floor(H))),he.height=Math.max(1,Math.min(4096,Math.floor(J))),he},end(H){if(se!=="playing")return;se="ended",fe=!!(H!=null&&H.won),ve.releaseAll(),ut();const J=Math.max(0,Math.floor(We.snapshot().score||0)),he=(Array.isArray(H==null?void 0:H.results)?H.results:[]).slice(0,6).map(Q=>({label:Ge(Q==null?void 0:Q.label,24),value:Ge(Q==null?void 0:Q.value,24)})).filter(Q=>Q.label&&Q.value),F=J>r;F&&(r=J,s()),_e={title:Ge(H==null?void 0:H.title,40),reason:Ge(H==null?void 0:H.reason,160),results:he,newBest:F},mn.gameOver(J,fe),de("ended")},store:{get:H=>i[H],set(H,J){H.length>32||Object.keys(i).length>=16&&!(H in i)||(i[H]=typeof J=="string"?J.slice(0,120):J,s())}}};if(a){const H=(o.get("preview")||"").split(",").filter(Boolean);mn.setOwnedForPreview(H),h.hidden=!0;const J=new Tp;J.background=new ke(1645345),J.add(new dx(14673663,2105898,1.1));const he=new ld(16777215,2.4);he.position.set(3,5,4),he.castShadow=!0,J.add(he);const F=new ld(10467327,1.2);F.position.set(-4,2,-3),J.add(F);const Q=new Je(new wo(1.6,48),new It({color:2369070,roughness:.9}));Q.rotation.x=-Math.PI/2,Q.receiveShadow=!0,J.add(Q);const pe=t.preview?t.preview(xe,H):new on,ue=new Kr().setFromObject(pe),Pe=ue.getSize(new V),Ve=ue.getCenter(new V),je=1.5/Math.max(Pe.x,Pe.y,Pe.z,.001),tt=new on;pe.position.sub(Ve),tt.add(pe),tt.scale.setScalar(je),tt.position.y=Pe.y*je/2+.02,J.add(tt);const ft=new kn(38,1,.1,50);ft.position.set(2.1,1.5,2.6),ft.lookAt(0,.7,0);const xt=()=>{const Ht=e.clientWidth||1,Yn=e.clientHeight||1;S.setSize(Ht,Yn,!1),ft.aspect=Ht/Yn,ft.updateProjectionMatrix()};new ResizeObserver(xt).observe(e),xt();let Yt=0;const Ci=Ht=>{l||(tt.rotation.y=Ht*6e-4),S.info.reset(),S.render(J,ft),Yt+=1,mn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Yt,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Yl,audioPeak:0,camera:[ft.position.x,ft.position.y,ft.position.z],yaw:0,pitch:0,device:"keyboard"}),Yt===3&&mn.ready(),window.requestAnimationFrame(Ci)};window.requestAnimationFrame(Ci);return}const ge=Fb.filter(H=>typeof t.actions[H]=="string"),ve=new kb({surface:c,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{se==="playing"?Ct():se==="paused"&&st==="pause"&&Ot()},onTouch:()=>{mt=!0,Te()},onStick:H=>{x.hidden=!H,H&&(x.style.left=`${H.x}px`,x.style.top=`${H.y}px`,x.firstElementChild.style.transform=`translate(${H.dx}px, ${H.dy}px)`)}});for(const H of ge){const J=Re("button",{type:"button",class:`toki-touch toki-touch-${H}`,text:bn(t.actions[H])}),he=F=>Q=>{Q.preventDefault(),ve.setTouchAction(H,F)};J.addEventListener("pointerdown",he(!0));for(const F of["pointerup","pointercancel","pointerleave"])J.addEventListener(F,he(!1));M.append(J)}let Ie=!1;const Ke=()=>{var H;if(ve.device==="keyboard")try{const J=c.requestPointerLock();(H=J==null?void 0:J.catch)==null||H.call(J,()=>{})}catch{}},ut=()=>{document.pointerLockElement&&document.exitPointerLock(),Ie=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?Ie=!0:Ie&&se==="playing"&&(Ie=!1,Ct())}),document.addEventListener("visibilitychange",()=>{document.hidden&&se==="playing"&&Ct()}),c.addEventListener("pointerdown",H=>{window.focus(),se==="playing"&&H.pointerType==="mouse"&&Ke()});const We=t.setup(xe),Ze={};for(const H of t.options||[])Ze[H.id]=((ye=H.choices[0])==null?void 0:ye.id)??"";let hn=0,wt=0;const Rt=()=>{ce(),ve.releaseAll(),We.start({...Ze}),hn=0,wt=0,U=0,se="playing",de(null),W.resume(),mn.gameplayStart(),Ke(),P=!1,b=0},Ct=()=>{se==="playing"&&(se="paused",ve.releaseAll(),ut(),W.suspend(),de("pause"))},Ot=()=>{se==="paused"&&(se="playing",de(null),W.resume(),Ke())},I=()=>{ce(),se="title",W.resume(),de("title")};mn.onPause(()=>Ct()),mn.onContinue(()=>{se!=="ended"||fe||!Eg||!We.resume||(ve.releaseAll(),We.resume(),se="playing",de(null),W.resume())}),window.addEventListener("keydown",H=>{H.code!=="Enter"||H.repeat||st!=="title"&&st!=="ended"&&st!=="pause"||(H.preventDefault(),st==="pause"?Ot():Rt())});const nn=H=>{var J;H&&(window.parent===window||(J=navigator.userActivation)!=null&&J.hasBeenActive)&&H.focus({preventScroll:!0})};let st=null,mt=!1;function Te(){const H=mt&&st===null;M.hidden===H&&(B=null,$=!0),M.hidden=!H,w.hidden=!H}let gt="title";const De=(H,J,he,F=!1)=>Re("button",{id:H,type:"button",class:F?"toki-button toki-primary":"toki-button",text:J,onclick:he}),He=(H,J,he,F)=>Re("div",{class:"toki-field"},[Re("span",{class:"toki-label",text:H}),Re("div",{class:"toki-segmented",role:"group","aria-label":H},J.map(Q=>Re("button",{type:"button",class:"toki-segment","aria-pressed":String(he()===Q.id),text:Q.label,onclick:()=>{F(Q.id),de(st)}})))]),N=(H,J,he,F,Q,pe)=>{const ue=Re("input",{type:"range",min:J,max:he,step:F,value:Q,"aria-label":H,oninput:()=>{pe(Number(ue.value)),s()}});return Re("label",{class:"toki-field"},[Re("span",{class:"toki-label",text:H}),ue])},T=(H,J,he)=>{const F=Re("input",{type:"checkbox","aria-label":H,oninput:()=>{he(F.checked),s()}});return F.checked=J,Re("label",{class:"toki-field toki-toggle"},[Re("span",{class:"toki-label",text:H}),F])},K=()=>Dp.length>0&&mn.hasStore()?De("toki-store","Store",()=>mn.openStore()):null;function de(H){if(st=H,Te(),E.hidden=H===null,E.dataset.screen=H??"",h.hidden=se!=="playing"&&se!=="paused",B=null,H===null){E.replaceChildren(),nn(c);return}let J;if(H==="title")J=Re("div",{class:"toki-panel toki-title"},[Re("h1",{text:bn(t.title)}),Re("p",{class:"toki-tagline",text:bn(t.tagline)}),Re("p",{class:"toki-briefing",text:bn(t.briefing)}),...(t.options||[]).map(he=>He(bn(he.label),he.choices.map(F=>({id:F.id,label:bn(F.label)})),()=>Ze[he.id],F=>{Ze[he.id]=F})),Re("div",{class:"toki-row"},[De("toki-play","Play",Rt,!0),K(),De("toki-settings","Settings",()=>{gt="title",de("settings")}),De("toki-controls","Controls",()=>{gt="title",de("controls")})])]);else if(H==="pause")J=Re("div",{class:"toki-panel"},[Re("h2",{text:"Paused"}),Re("div",{class:"toki-column"},[De("toki-resume","Resume",Ot,!0),K(),De("toki-settings","Settings",()=>{gt="pause",de("settings")}),De("toki-controls","Controls",()=>{gt="pause",de("controls")}),De("toki-restart","Restart",Rt),De("toki-title","Quit to title",I)])]);else if(H==="ended"){const he=Math.max(0,Math.floor(We.snapshot().score||0)),F=Q=>Q.toLocaleString("en-US");J=Re("div",{class:`toki-panel toki-ended ${fe?"toki-won":"toki-lost"}`},[Re("p",{class:"toki-tagline",text:fe?"Run complete":"Run over"}),Re("h2",{text:bn(_e.title)||(fe?"You made it":"Not this time")}),_e.reason?Re("p",{class:"toki-briefing",text:bn(_e.reason)}):null,Re("div",{class:"toki-scoreline"},[Re("div",{class:"toki-score"},[Re("span",{class:"toki-label",text:"Score"}),Re("strong",{text:F(he)})]),Re("div",{class:"toki-score toki-best"},[Re("span",{class:"toki-label",text:_e.newBest?"New best":"Best"}),Re("strong",{text:F(Math.max(r,he))})])]),_e.results.length?Re("dl",{class:"toki-results"},_e.results.flatMap(Q=>[Re("dt",{text:bn(Q.label)}),Re("dd",{text:bn(Q.value)})])):null,Re("div",{class:"toki-row"},[De("toki-again","Play again",Rt,!0),!fe&&Eg&&We.resume&&mn.hasContinue()?De("toki-continue","Continue",()=>mn.offerContinue()):null,K(),De("toki-title","Title",I)])])}else if(H==="settings")J=Re("div",{class:"toki-panel"},[Re("h2",{text:"Settings"}),N("Volume",0,1,.05,n.volume,he=>{n.volume=he,O.gain.value=he}),N("Look sensitivity",.2,3,.1,n.sensitivity,he=>{n.sensitivity=he}),T("Invert look up and down",n.invertY,he=>{n.invertY=he}),He("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,he=>{n.quality=he,S.shadowMap.enabled=he!=="low",R=1,P=!1,b=0,D(),s()}),T("Reduce motion",n.reducedMotion,he=>{n.reducedMotion=he}),Re("div",{class:"toki-row"},[De("toki-back","Back",()=>de(gt),!0)])]);else{const he=[["Move",Mg[0][1],"Left stick"],["Look",Mg[1][1],"Right stick"],...ge.map(F=>[t.actions[F],Sg[F].keyboard,Sg[F].controller]),["Pause","Esc or P","Start"]];J=Re("div",{class:"toki-panel"},[Re("h2",{text:"Controls"}),Re("table",{class:"toki-table"},[Re("thead",{},[Re("tr",{},[Re("th",{text:""}),Re("th",{text:"Keyboard and mouse"}),Re("th",{text:"Controller"})])]),Re("tbody",{},he.map(([F,Q,pe])=>Re("tr",{},[Re("th",{text:F}),Re("td",{text:Q}),Re("td",{text:pe})])))]),Re("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Re("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Re("div",{class:"toki-row"},[De("toki-back","Back",()=>de(gt),!0)])])}E.replaceChildren(J),E.scrollTop=0,nn(J.querySelector(".toki-primary"))}const le=()=>{var he;const H=e.clientWidth||1,J=e.clientHeight||1;D(),S.setSize(H,J,!1),We.camera.aspect=H/J,We.camera.updateProjectionMatrix(),f.width=H,f.height=J,B=null,$=!0,(he=We.resize)==null||he.call(We,H,J)};new ResizeObserver(le).observe(e),le();const Se=new V,we=new V;let ne=Yl;const ae=()=>{const H=We.scene,J={...Yl,environment:H.environment!==null,fog:H.fog!==null,post:typeof We.render=="function"};return H.traverseVisible(he=>{if(he instanceof Ha){J.lights+=1,he.castShadow&&(J.shadowLights+=1);return}if(!(he instanceof Je))return;J.meshes+=1,he.castShadow&&(J.casters+=1);const F=Array.isArray(he.material)?he.material[0]:he.material;F&&(F instanceof It?(J.lit+=1,(F.map||F.bumpMap||F.normalMap||F.roughnessMap)&&(J.textured+=1),(F.bumpMap||F.normalMap)&&(J.relief+=1),(J.environment||F.envMap)&&(J.reflecting+=1)):F instanceof AS||F instanceof TS||F instanceof b0?(J.lit+=1,(F.map||F.bumpMap||F.normalMap)&&(J.textured+=1),(F.bumpMap||F.normalMap)&&(J.relief+=1),!(F instanceof b0)&&F.envMap&&(J.reflecting+=1)):F instanceof Hi?J.unlit+=1:J.custom+=1)}),J},me=[];let G=performance.now(),re=0,te=0;const Ee=H=>{var Ve;const J=(H-G)/1e3;G=H;const he=Math.min(Math.max(J,0),1/20);if(te+=1,$){$=!1;const je=ie.layout();for(const tt of oe)tt(je)}se==="playing"?(ve.beginFrame(he),We.update(he,ve),hn+=1,wt+=he):(se==="title"||se==="ended")&&((Ve=We.idle)==null||Ve.call(We,he)),S.info.reset(),We.render?We.render(S):S.render(We.scene,We.camera);const F=J>.25;se!=="paused"&&!F&&(me.push(J),me.length>90&&me.shift());const Q=me.reduce((je,tt)=>je+tt,0)/Math.max(1,me.length),pe=Q>0?1/Q:0;if(te%6===0&&W.state==="running"){k.getFloatTimeDomainData(q);let je=0;for(let tt=0;tt<q.length;tt+=1)je+=q[tt]*q[tt];U=Math.max(U,Math.sqrt(je/q.length))}if(F)re=0;else if(se!=="paused"&&me.length>=45&&!P){if(b>0)pe<b*1.1&&(P=!0,R=1,D(),me.length=0),b=0,re=0;else if(re=pe<50?re+J:0,re>1.5&&R>.5){const je=R===1;je&&(b=pe),R=Math.max(.5,R*(je?.7:.85)),D(),re=0,me.length=0}}(te===2||te%60===0)&&(ne=ae());const ue=We.snapshot();We.camera.getWorldPosition(we),We.camera.getWorldDirection(Se);const Pe={phase:se,score:Math.max(0,Math.floor(ue.score||0)),progress:Math.min(1,Math.max(0,ue.progress||0)),health:Math.min(1,Math.max(0,ue.health??1)),stats:ue.stats||{},tick:hn,runSeconds:wt,fps:pe,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ne,audioPeak:U,camera:[we.x,we.y,we.z],yaw:Math.atan2(Se.x,Se.z),pitch:Math.asin(Math.max(-1,Math.min(1,Se.y))),device:ve.device};mn.report(Pe),te===2&&mn.ready(),window.requestAnimationFrame(Ee)};de("title"),window.requestAnimationFrame(Ee)}function Xb(){const t=Jo.useRef(null),e=Jo.useRef(!1);return Jo.useEffect(()=>{e.current||!t.current||(e.current=!0,Wb(Ub,t.current))},[]),Fg.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}B_(document.getElementById("root")).render(Fg.jsx(Xb,{}));
