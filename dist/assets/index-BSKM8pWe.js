(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();var Gv={exports:{}},Wu={},Hv={exports:{}},dt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wl=Symbol.for("react.element"),t_=Symbol.for("react.portal"),n_=Symbol.for("react.fragment"),i_=Symbol.for("react.strict_mode"),s_=Symbol.for("react.profiler"),r_=Symbol.for("react.provider"),o_=Symbol.for("react.context"),a_=Symbol.for("react.forward_ref"),l_=Symbol.for("react.suspense"),c_=Symbol.for("react.memo"),u_=Symbol.for("react.lazy"),K0=Symbol.iterator;function h_(n){return n===null||typeof n!="object"?null:(n=K0&&n[K0]||n["@@iterator"],typeof n=="function"?n:null)}var Vv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Wv=Object.assign,Xv={};function ta(n,e,t){this.props=n,this.context=e,this.refs=Xv,this.updater=t||Vv}ta.prototype.isReactComponent={};ta.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};ta.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function qv(){}qv.prototype=ta.prototype;function Ep(n,e,t){this.props=n,this.context=e,this.refs=Xv,this.updater=t||Vv}var Tp=Ep.prototype=new qv;Tp.constructor=Ep;Wv(Tp,ta.prototype);Tp.isPureReactComponent=!0;var Z0=Array.isArray,Yv=Object.prototype.hasOwnProperty,bp={current:null},$v={key:!0,ref:!0,__self:!0,__source:!0};function Kv(n,e,t){var i,s={},r=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(r=""+e.key),e)Yv.call(e,i)&&!$v.hasOwnProperty(i)&&(s[i]=e[i]);var a=arguments.length-2;if(a===1)s.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];s.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)s[i]===void 0&&(s[i]=a[i]);return{$$typeof:wl,type:n,key:r,ref:o,props:s,_owner:bp.current}}function f_(n,e){return{$$typeof:wl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Ap(n){return typeof n=="object"&&n!==null&&n.$$typeof===wl}function d_(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var J0=/\/+/g;function gh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?d_(""+n.key):e.toString(36)}function Oc(n,e,t,i,s){var r=typeof n;(r==="undefined"||r==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(r){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case wl:case t_:o=!0}}if(o)return o=n,s=s(o),n=i===""?"."+gh(o,0):i,Z0(s)?(t="",n!=null&&(t=n.replace(J0,"$&/")+"/"),Oc(s,e,t,"",function(c){return c})):s!=null&&(Ap(s)&&(s=f_(s,t+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(J0,"$&/")+"/")+n)),e.push(s)),1;if(o=0,i=i===""?".":i+":",Z0(n))for(var a=0;a<n.length;a++){r=n[a];var l=i+gh(r,a);o+=Oc(r,e,t,l,s)}else if(l=h_(n),typeof l=="function")for(n=l.call(n),a=0;!(r=n.next()).done;)r=r.value,l=i+gh(r,a++),o+=Oc(r,e,t,l,s);else if(r==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Ul(n,e,t){if(n==null)return n;var i=[],s=0;return Oc(n,i,"","",function(r){return e.call(t,r,s++)}),i}function p_(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var ri={current:null},kc={transition:null},m_={ReactCurrentDispatcher:ri,ReactCurrentBatchConfig:kc,ReactCurrentOwner:bp};function Zv(){throw Error("act(...) is not supported in production builds of React.")}dt.Children={map:Ul,forEach:function(n,e,t){Ul(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Ul(n,function(){e++}),e},toArray:function(n){return Ul(n,function(e){return e})||[]},only:function(n){if(!Ap(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};dt.Component=ta;dt.Fragment=n_;dt.Profiler=s_;dt.PureComponent=Ep;dt.StrictMode=i_;dt.Suspense=l_;dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=m_;dt.act=Zv;dt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Wv({},n.props),s=n.key,r=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(r=e.ref,o=bp.current),e.key!==void 0&&(s=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)Yv.call(e,l)&&!$v.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:wl,type:n.type,key:s,ref:r,props:i,_owner:o}};dt.createContext=function(n){return n={$$typeof:o_,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:r_,_context:n},n.Consumer=n};dt.createElement=Kv;dt.createFactory=function(n){var e=Kv.bind(null,n);return e.type=n,e};dt.createRef=function(){return{current:null}};dt.forwardRef=function(n){return{$$typeof:a_,render:n}};dt.isValidElement=Ap;dt.lazy=function(n){return{$$typeof:u_,_payload:{_status:-1,_result:n},_init:p_}};dt.memo=function(n,e){return{$$typeof:c_,type:n,compare:e===void 0?null:e}};dt.startTransition=function(n){var e=kc.transition;kc.transition={};try{n()}finally{kc.transition=e}};dt.unstable_act=Zv;dt.useCallback=function(n,e){return ri.current.useCallback(n,e)};dt.useContext=function(n){return ri.current.useContext(n)};dt.useDebugValue=function(){};dt.useDeferredValue=function(n){return ri.current.useDeferredValue(n)};dt.useEffect=function(n,e){return ri.current.useEffect(n,e)};dt.useId=function(){return ri.current.useId()};dt.useImperativeHandle=function(n,e,t){return ri.current.useImperativeHandle(n,e,t)};dt.useInsertionEffect=function(n,e){return ri.current.useInsertionEffect(n,e)};dt.useLayoutEffect=function(n,e){return ri.current.useLayoutEffect(n,e)};dt.useMemo=function(n,e){return ri.current.useMemo(n,e)};dt.useReducer=function(n,e,t){return ri.current.useReducer(n,e,t)};dt.useRef=function(n){return ri.current.useRef(n)};dt.useState=function(n){return ri.current.useState(n)};dt.useSyncExternalStore=function(n,e,t){return ri.current.useSyncExternalStore(n,e,t)};dt.useTransition=function(){return ri.current.useTransition()};dt.version="18.3.1";Hv.exports=dt;var ka=Hv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g_=ka,v_=Symbol.for("react.element"),x_=Symbol.for("react.fragment"),y_=Object.prototype.hasOwnProperty,__=g_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,M_={key:!0,ref:!0,__self:!0,__source:!0};function Jv(n,e,t){var i,s={},r=null,o=null;t!==void 0&&(r=""+t),e.key!==void 0&&(r=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)y_.call(e,i)&&!M_.hasOwnProperty(i)&&(s[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)s[i]===void 0&&(s[i]=e[i]);return{$$typeof:v_,type:n,key:r,ref:o,props:s,_owner:__.current}}Wu.Fragment=x_;Wu.jsx=Jv;Wu.jsxs=Jv;Gv.exports=Wu;var Qv=Gv.exports;const Bc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},S_="arcade-sdk",w_="arcade-host",jv=2,Nf=/^[a-z][a-z0-9-]{1,23}$/,e1=4096;let Gc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Bc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Q0=!1,Uf=new Set,zf="",Ff=null,Ba=!1,Of=null,Pa=!1,Hc="",Ia=null;function Ar(n){window.parent!==window&&window.parent.postMessage({ns:S_,v:jv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==w_||e.v!==jv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Uf=new Set(e.owned.filter(t=>typeof t=="string"&&Nf.test(t))),typeof e.saved=="string"&&e.saved.length<=e1&&(zf=e.saved),Pa=e.store===!0,Hc=typeof e.coin=="string"&&Nf.test(e.coin)?e.coin:"",Ia==null||Ia(),Ia=null):e.type==="continue"&&Ba&&Ff?(Ba=!1,Ff()):e.type==="pause"&&Of&&Of())});function E_(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Ia=()=>{window.clearTimeout(t),e()},Ar({type:"hello"})})}const Gn={ready(){Q0||(Q0=!0,Ar({type:"ready"}))},gameplayStart(){Ba=!1,Ar({type:"gameplayStart"})},gameOver(n,e){Ba=!e,Ar({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Gc=n},owns(n){return Uf.has(n)},setOwnedForPreview(n){Uf=new Set(n.filter(e=>Nf.test(e)))},onContinue(n){Ff=n},onPause(n){Of=n},hasStore(){return Pa},hasContinue(){return Pa&&Hc!==""},openStore(){Pa&&Ar({type:"store"})},offerContinue(){Pa&&Hc&&Ba&&Ar({type:"store",item:Hc})},loadSaved(){return zf},save(n){n.length>e1||(zf=n,Ar({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Gc,stats:{...Gc.stats},camera:[...Gc.camera]}),writable:!1,configurable:!1});var t1={exports:{}},bi={},n1={exports:{}},i1={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(W,I){var z=W.length;W.push(I);e:for(;0<z;){var F=z-1>>>1,K=W[F];if(0<s(K,I))W[F]=I,W[z]=K,z=F;else break e}}function t(W){return W.length===0?null:W[0]}function i(W){if(W.length===0)return null;var I=W[0],z=W.pop();if(z!==I){W[0]=z;e:for(var F=0,K=W.length,re=K>>>1;F<re;){var H=2*(F+1)-1,Y=W[H],B=H+1,X=W[B];if(0>s(Y,z))B<K&&0>s(X,Y)?(W[F]=X,W[B]=z,F=B):(W[F]=Y,W[H]=z,F=H);else if(B<K&&0>s(X,z))W[F]=X,W[B]=z,F=B;else break e}}return I}function s(W,I){var z=W.sortIndex-I.sortIndex;return z!==0?z:W.id-I.id}if(typeof performance=="object"&&typeof performance.now=="function"){var r=performance;n.unstable_now=function(){return r.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],h=1,u=null,d=3,m=!1,p=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(W){for(var I=t(c);I!==null;){if(I.callback===null)i(c);else if(I.startTime<=W)i(c),I.sortIndex=I.expirationTime,e(l,I);else break;I=t(c)}}function M(W){if(y=!1,x(W),!p)if(t(l)!==null)p=!0,O(E);else{var I=t(c);I!==null&&P(M,I.startTime-W)}}function E(W,I){p=!1,y&&(y=!1,f(S),S=-1),m=!0;var z=d;try{for(x(I),u=t(l);u!==null&&(!(u.expirationTime>I)||W&&!D());){var F=u.callback;if(typeof F=="function"){u.callback=null,d=u.priorityLevel;var K=F(u.expirationTime<=I);I=n.unstable_now(),typeof K=="function"?u.callback=K:u===t(l)&&i(l),x(I)}else i(l);u=t(l)}if(u!==null)var re=!0;else{var H=t(c);H!==null&&P(M,H.startTime-I),re=!1}return re}finally{u=null,d=z,m=!1}}var w=!1,_=null,S=-1,R=5,T=-1;function D(){return!(n.unstable_now()-T<R)}function k(){if(_!==null){var W=n.unstable_now();T=W;var I=!0;try{I=_(!0,W)}finally{I?L():(w=!1,_=null)}}else w=!1}var L;if(typeof g=="function")L=function(){g(k)};else if(typeof MessageChannel<"u"){var C=new MessageChannel,V=C.port2;C.port1.onmessage=k,L=function(){V.postMessage(null)}}else L=function(){v(k,0)};function O(W){_=W,w||(w=!0,L())}function P(W,I){S=v(function(){W(n.unstable_now())},I)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(W){W.callback=null},n.unstable_continueExecution=function(){p||m||(p=!0,O(E))},n.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<W?Math.floor(1e3/W):5},n.unstable_getCurrentPriorityLevel=function(){return d},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(W){switch(d){case 1:case 2:case 3:var I=3;break;default:I=d}var z=d;d=I;try{return W()}finally{d=z}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(W,I){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var z=d;d=W;try{return I()}finally{d=z}},n.unstable_scheduleCallback=function(W,I,z){var F=n.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?F+z:F):z=F,W){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=z+K,W={id:h++,callback:I,priorityLevel:W,startTime:z,expirationTime:K,sortIndex:-1},z>F?(W.sortIndex=z,e(c,W),t(l)===null&&W===t(c)&&(y?(f(S),S=-1):y=!0,P(M,z-F))):(W.sortIndex=K,e(l,W),p||m||(p=!0,O(E))),W},n.unstable_shouldYield=D,n.unstable_wrapCallback=function(W){var I=d;return function(){var z=d;d=I;try{return W.apply(this,arguments)}finally{d=z}}}})(i1);n1.exports=i1;var T_=n1.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b_=ka,Ti=T_;function Re(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s1=new Set,Ja={};function Yr(n,e){Ho(n,e),Ho(n+"Capture",e)}function Ho(n,e){for(Ja[n]=e,n=0;n<e.length;n++)s1.add(e[n])}var Ns=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),kf=Object.prototype.hasOwnProperty,A_=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,j0={},em={};function R_(n){return kf.call(em,n)?!0:kf.call(j0,n)?!1:A_.test(n)?em[n]=!0:(j0[n]=!0,!1)}function C_(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function P_(n,e,t,i){if(e===null||typeof e>"u"||C_(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function oi(n,e,t,i,s,r,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=s,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=r,this.removeEmptyString=o}var kn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){kn[n]=new oi(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];kn[e]=new oi(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){kn[n]=new oi(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){kn[n]=new oi(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){kn[n]=new oi(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){kn[n]=new oi(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){kn[n]=new oi(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){kn[n]=new oi(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){kn[n]=new oi(n,5,!1,n.toLowerCase(),null,!1,!1)});var Rp=/[\-:]([a-z])/g;function Cp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Rp,Cp);kn[e]=new oi(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Rp,Cp);kn[e]=new oi(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Rp,Cp);kn[e]=new oi(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){kn[n]=new oi(n,1,!1,n.toLowerCase(),null,!1,!1)});kn.xlinkHref=new oi("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){kn[n]=new oi(n,1,!1,n.toLowerCase(),null,!0,!0)});function Pp(n,e,t,i){var s=kn.hasOwnProperty(e)?kn[e]:null;(s!==null?s.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(P_(e,t,s,i)&&(t=null),i||s===null?R_(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):s.mustUseProperty?n[s.propertyName]=t===null?s.type===3?!1:"":t:(e=s.attributeName,i=s.attributeNamespace,t===null?n.removeAttribute(e):(s=s.type,t=s===3||s===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Os=b_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,zl=Symbol.for("react.element"),So=Symbol.for("react.portal"),wo=Symbol.for("react.fragment"),Ip=Symbol.for("react.strict_mode"),Bf=Symbol.for("react.profiler"),r1=Symbol.for("react.provider"),o1=Symbol.for("react.context"),Lp=Symbol.for("react.forward_ref"),Gf=Symbol.for("react.suspense"),Hf=Symbol.for("react.suspense_list"),Dp=Symbol.for("react.memo"),$s=Symbol.for("react.lazy"),a1=Symbol.for("react.offscreen"),tm=Symbol.iterator;function ua(n){return n===null||typeof n!="object"?null:(n=tm&&n[tm]||n["@@iterator"],typeof n=="function"?n:null)}var tn=Object.assign,vh;function La(n){if(vh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);vh=e&&e[1]||""}return`
`+vh+n}var xh=!1;function yh(n,e){if(!n||xh)return"";xh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var s=c.stack.split(`
`),r=i.stack.split(`
`),o=s.length-1,a=r.length-1;1<=o&&0<=a&&s[o]!==r[a];)a--;for(;1<=o&&0<=a;o--,a--)if(s[o]!==r[a]){if(o!==1||a!==1)do if(o--,a--,0>a||s[o]!==r[a]){var l=`
`+s[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{xh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?La(n):""}function I_(n){switch(n.tag){case 5:return La(n.type);case 16:return La("Lazy");case 13:return La("Suspense");case 19:return La("SuspenseList");case 0:case 2:case 15:return n=yh(n.type,!1),n;case 11:return n=yh(n.type.render,!1),n;case 1:return n=yh(n.type,!0),n;default:return""}}function Vf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case wo:return"Fragment";case So:return"Portal";case Bf:return"Profiler";case Ip:return"StrictMode";case Gf:return"Suspense";case Hf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case o1:return(n.displayName||"Context")+".Consumer";case r1:return(n._context.displayName||"Context")+".Provider";case Lp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Dp:return e=n.displayName||null,e!==null?e:Vf(n.type)||"Memo";case $s:e=n._payload,n=n._init;try{return Vf(n(e))}catch{}}return null}function L_(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Vf(e);case 8:return e===Ip?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function dr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function l1(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function D_(n){var e=l1(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var s=t.get,r=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){i=""+o,r.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Fl(n){n._valueTracker||(n._valueTracker=D_(n))}function c1(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=l1(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function au(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Wf(n,e){var t=e.checked;return tn({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function nm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=dr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function u1(n,e){e=e.checked,e!=null&&Pp(n,"checked",e,!1)}function Xf(n,e){u1(n,e);var t=dr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?qf(n,e.type,t):e.hasOwnProperty("defaultValue")&&qf(n,e.type,dr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function im(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function qf(n,e,t){(e!=="number"||au(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Da=Array.isArray;function Uo(n,e,t,i){if(n=n.options,e){e={};for(var s=0;s<t.length;s++)e["$"+t[s]]=!0;for(t=0;t<n.length;t++)s=e.hasOwnProperty("$"+n[t].value),n[t].selected!==s&&(n[t].selected=s),s&&i&&(n[t].defaultSelected=!0)}else{for(t=""+dr(t),e=null,s=0;s<n.length;s++){if(n[s].value===t){n[s].selected=!0,i&&(n[s].defaultSelected=!0);return}e!==null||n[s].disabled||(e=n[s])}e!==null&&(e.selected=!0)}}function Yf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Re(91));return tn({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function sm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Re(92));if(Da(t)){if(1<t.length)throw Error(Re(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:dr(t)}}function h1(n,e){var t=dr(e.value),i=dr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function rm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function f1(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function $f(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?f1(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ol,d1=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,s){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,s)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Ol=Ol||document.createElement("div"),Ol.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ol.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Qa(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ga={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},N_=["Webkit","ms","Moz","O"];Object.keys(Ga).forEach(function(n){N_.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ga[e]=Ga[n]})});function p1(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ga.hasOwnProperty(n)&&Ga[n]?(""+e).trim():e+"px"}function m1(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,s=p1(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,s):n[t]=s}}var U_=tn({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Kf(n,e){if(e){if(U_[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Re(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Re(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Re(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Re(62))}}function Zf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Jf=null;function Np(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Qf=null,zo=null,Fo=null;function om(n){if(n=bl(n)){if(typeof Qf!="function")throw Error(Re(280));var e=n.stateNode;e&&(e=Ku(e),Qf(n.stateNode,n.type,e))}}function g1(n){zo?Fo?Fo.push(n):Fo=[n]:zo=n}function v1(){if(zo){var n=zo,e=Fo;if(Fo=zo=null,om(n),e)for(n=0;n<e.length;n++)om(e[n])}}function x1(n,e){return n(e)}function y1(){}var _h=!1;function _1(n,e,t){if(_h)return n(e,t);_h=!0;try{return x1(n,e,t)}finally{_h=!1,(zo!==null||Fo!==null)&&(y1(),v1())}}function ja(n,e){var t=n.stateNode;if(t===null)return null;var i=Ku(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Re(231,e,typeof t));return t}var jf=!1;if(Ns)try{var ha={};Object.defineProperty(ha,"passive",{get:function(){jf=!0}}),window.addEventListener("test",ha,ha),window.removeEventListener("test",ha,ha)}catch{jf=!1}function z_(n,e,t,i,s,r,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(h){this.onError(h)}}var Ha=!1,lu=null,cu=!1,ed=null,F_={onError:function(n){Ha=!0,lu=n}};function O_(n,e,t,i,s,r,o,a,l){Ha=!1,lu=null,z_.apply(F_,arguments)}function k_(n,e,t,i,s,r,o,a,l){if(O_.apply(this,arguments),Ha){if(Ha){var c=lu;Ha=!1,lu=null}else throw Error(Re(198));cu||(cu=!0,ed=c)}}function $r(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function M1(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function am(n){if($r(n)!==n)throw Error(Re(188))}function B_(n){var e=n.alternate;if(!e){if(e=$r(n),e===null)throw Error(Re(188));return e!==n?null:n}for(var t=n,i=e;;){var s=t.return;if(s===null)break;var r=s.alternate;if(r===null){if(i=s.return,i!==null){t=i;continue}break}if(s.child===r.child){for(r=s.child;r;){if(r===t)return am(s),n;if(r===i)return am(s),e;r=r.sibling}throw Error(Re(188))}if(t.return!==i.return)t=s,i=r;else{for(var o=!1,a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o){for(a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o)throw Error(Re(189))}}if(t.alternate!==i)throw Error(Re(190))}if(t.tag!==3)throw Error(Re(188));return t.stateNode.current===t?n:e}function S1(n){return n=B_(n),n!==null?w1(n):null}function w1(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=w1(n);if(e!==null)return e;n=n.sibling}return null}var E1=Ti.unstable_scheduleCallback,lm=Ti.unstable_cancelCallback,G_=Ti.unstable_shouldYield,H_=Ti.unstable_requestPaint,cn=Ti.unstable_now,V_=Ti.unstable_getCurrentPriorityLevel,Up=Ti.unstable_ImmediatePriority,T1=Ti.unstable_UserBlockingPriority,uu=Ti.unstable_NormalPriority,W_=Ti.unstable_LowPriority,b1=Ti.unstable_IdlePriority,Xu=null,fs=null;function X_(n){if(fs&&typeof fs.onCommitFiberRoot=="function")try{fs.onCommitFiberRoot(Xu,n,void 0,(n.current.flags&128)===128)}catch{}}var Qi=Math.clz32?Math.clz32:$_,q_=Math.log,Y_=Math.LN2;function $_(n){return n>>>=0,n===0?32:31-(q_(n)/Y_|0)|0}var kl=64,Bl=4194304;function Na(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function hu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,s=n.suspendedLanes,r=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~s;a!==0?i=Na(a):(r&=o,r!==0&&(i=Na(r)))}else o=t&~s,o!==0?i=Na(o):r!==0&&(i=Na(r));if(i===0)return 0;if(e!==0&&e!==i&&!(e&s)&&(s=i&-i,r=e&-e,s>=r||s===16&&(r&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Qi(e),s=1<<t,i|=n[t],e&=~s;return i}function K_(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Z_(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,s=n.expirationTimes,r=n.pendingLanes;0<r;){var o=31-Qi(r),a=1<<o,l=s[o];l===-1?(!(a&t)||a&i)&&(s[o]=K_(a,e)):l<=e&&(n.expiredLanes|=a),r&=~a}}function td(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function A1(){var n=kl;return kl<<=1,!(kl&4194240)&&(kl=64),n}function Mh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function El(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Qi(e),n[e]=t}function J_(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var s=31-Qi(t),r=1<<s;e[s]=0,i[s]=-1,n[s]=-1,t&=~r}}function zp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Qi(t),s=1<<i;s&e|n[i]&e&&(n[i]|=e),t&=~s}}var Lt=0;function R1(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var C1,Fp,P1,I1,L1,nd=!1,Gl=[],sr=null,rr=null,or=null,el=new Map,tl=new Map,Js=[],Q_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function cm(n,e){switch(n){case"focusin":case"focusout":sr=null;break;case"dragenter":case"dragleave":rr=null;break;case"mouseover":case"mouseout":or=null;break;case"pointerover":case"pointerout":el.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":tl.delete(e.pointerId)}}function fa(n,e,t,i,s,r){return n===null||n.nativeEvent!==r?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:r,targetContainers:[s]},e!==null&&(e=bl(e),e!==null&&Fp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),n)}function j_(n,e,t,i,s){switch(e){case"focusin":return sr=fa(sr,n,e,t,i,s),!0;case"dragenter":return rr=fa(rr,n,e,t,i,s),!0;case"mouseover":return or=fa(or,n,e,t,i,s),!0;case"pointerover":var r=s.pointerId;return el.set(r,fa(el.get(r)||null,n,e,t,i,s)),!0;case"gotpointercapture":return r=s.pointerId,tl.set(r,fa(tl.get(r)||null,n,e,t,i,s)),!0}return!1}function D1(n){var e=Ir(n.target);if(e!==null){var t=$r(e);if(t!==null){if(e=t.tag,e===13){if(e=M1(t),e!==null){n.blockedOn=e,L1(n.priority,function(){P1(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Vc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=id(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Jf=i,t.target.dispatchEvent(i),Jf=null}else return e=bl(t),e!==null&&Fp(e),n.blockedOn=t,!1;e.shift()}return!0}function um(n,e,t){Vc(n)&&t.delete(e)}function eM(){nd=!1,sr!==null&&Vc(sr)&&(sr=null),rr!==null&&Vc(rr)&&(rr=null),or!==null&&Vc(or)&&(or=null),el.forEach(um),tl.forEach(um)}function da(n,e){n.blockedOn===e&&(n.blockedOn=null,nd||(nd=!0,Ti.unstable_scheduleCallback(Ti.unstable_NormalPriority,eM)))}function nl(n){function e(s){return da(s,n)}if(0<Gl.length){da(Gl[0],n);for(var t=1;t<Gl.length;t++){var i=Gl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(sr!==null&&da(sr,n),rr!==null&&da(rr,n),or!==null&&da(or,n),el.forEach(e),tl.forEach(e),t=0;t<Js.length;t++)i=Js[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Js.length&&(t=Js[0],t.blockedOn===null);)D1(t),t.blockedOn===null&&Js.shift()}var Oo=Os.ReactCurrentBatchConfig,fu=!0;function tM(n,e,t,i){var s=Lt,r=Oo.transition;Oo.transition=null;try{Lt=1,Op(n,e,t,i)}finally{Lt=s,Oo.transition=r}}function nM(n,e,t,i){var s=Lt,r=Oo.transition;Oo.transition=null;try{Lt=4,Op(n,e,t,i)}finally{Lt=s,Oo.transition=r}}function Op(n,e,t,i){if(fu){var s=id(n,e,t,i);if(s===null)Ih(n,e,i,du,t),cm(n,i);else if(j_(s,n,e,t,i))i.stopPropagation();else if(cm(n,i),e&4&&-1<Q_.indexOf(n)){for(;s!==null;){var r=bl(s);if(r!==null&&C1(r),r=id(n,e,t,i),r===null&&Ih(n,e,i,du,t),r===s)break;s=r}s!==null&&i.stopPropagation()}else Ih(n,e,i,null,t)}}var du=null;function id(n,e,t,i){if(du=null,n=Np(i),n=Ir(n),n!==null)if(e=$r(n),e===null)n=null;else if(t=e.tag,t===13){if(n=M1(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return du=n,null}function N1(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(V_()){case Up:return 1;case T1:return 4;case uu:case W_:return 16;case b1:return 536870912;default:return 16}default:return 16}}var er=null,kp=null,Wc=null;function U1(){if(Wc)return Wc;var n,e=kp,t=e.length,i,s="value"in er?er.value:er.textContent,r=s.length;for(n=0;n<t&&e[n]===s[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===s[r-i];i++);return Wc=s.slice(n,1<i?1-i:void 0)}function Xc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Hl(){return!0}function hm(){return!1}function Ai(n){function e(t,i,s,r,o){this._reactName=t,this._targetInst=s,this.type=i,this.nativeEvent=r,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(r):r[a]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Hl:hm,this.isPropagationStopped=hm,this}return tn(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),e}var na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bp=Ai(na),Tl=tn({},na,{view:0,detail:0}),iM=Ai(Tl),Sh,wh,pa,qu=tn({},Tl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==pa&&(pa&&n.type==="mousemove"?(Sh=n.screenX-pa.screenX,wh=n.screenY-pa.screenY):wh=Sh=0,pa=n),Sh)},movementY:function(n){return"movementY"in n?n.movementY:wh}}),fm=Ai(qu),sM=tn({},qu,{dataTransfer:0}),rM=Ai(sM),oM=tn({},Tl,{relatedTarget:0}),Eh=Ai(oM),aM=tn({},na,{animationName:0,elapsedTime:0,pseudoElement:0}),lM=Ai(aM),cM=tn({},na,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),uM=Ai(cM),hM=tn({},na,{data:0}),dm=Ai(hM),fM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},pM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function mM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=pM[n])?!!e[n]:!1}function Gp(){return mM}var gM=tn({},Tl,{key:function(n){if(n.key){var e=fM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Xc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?dM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gp,charCode:function(n){return n.type==="keypress"?Xc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Xc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),vM=Ai(gM),xM=tn({},qu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pm=Ai(xM),yM=tn({},Tl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gp}),_M=Ai(yM),MM=tn({},na,{propertyName:0,elapsedTime:0,pseudoElement:0}),SM=Ai(MM),wM=tn({},qu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),EM=Ai(wM),TM=[9,13,27,32],Hp=Ns&&"CompositionEvent"in window,Va=null;Ns&&"documentMode"in document&&(Va=document.documentMode);var bM=Ns&&"TextEvent"in window&&!Va,z1=Ns&&(!Hp||Va&&8<Va&&11>=Va),mm=" ",gm=!1;function F1(n,e){switch(n){case"keyup":return TM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function O1(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Eo=!1;function AM(n,e){switch(n){case"compositionend":return O1(e);case"keypress":return e.which!==32?null:(gm=!0,mm);case"textInput":return n=e.data,n===mm&&gm?null:n;default:return null}}function RM(n,e){if(Eo)return n==="compositionend"||!Hp&&F1(n,e)?(n=U1(),Wc=kp=er=null,Eo=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return z1&&e.locale!=="ko"?null:e.data;default:return null}}var CM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!CM[n.type]:e==="textarea"}function k1(n,e,t,i){g1(i),e=pu(e,"onChange"),0<e.length&&(t=new Bp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Wa=null,il=null;function PM(n){Z1(n,0)}function Yu(n){var e=Ao(n);if(c1(e))return n}function IM(n,e){if(n==="change")return e}var B1=!1;if(Ns){var Th;if(Ns){var bh="oninput"in document;if(!bh){var xm=document.createElement("div");xm.setAttribute("oninput","return;"),bh=typeof xm.oninput=="function"}Th=bh}else Th=!1;B1=Th&&(!document.documentMode||9<document.documentMode)}function ym(){Wa&&(Wa.detachEvent("onpropertychange",G1),il=Wa=null)}function G1(n){if(n.propertyName==="value"&&Yu(il)){var e=[];k1(e,il,n,Np(n)),_1(PM,e)}}function LM(n,e,t){n==="focusin"?(ym(),Wa=e,il=t,Wa.attachEvent("onpropertychange",G1)):n==="focusout"&&ym()}function DM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Yu(il)}function NM(n,e){if(n==="click")return Yu(e)}function UM(n,e){if(n==="input"||n==="change")return Yu(e)}function zM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var es=typeof Object.is=="function"?Object.is:zM;function sl(n,e){if(es(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var s=t[i];if(!kf.call(e,s)||!es(n[s],e[s]))return!1}return!0}function _m(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Mm(n,e){var t=_m(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=_m(t)}}function H1(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?H1(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function V1(){for(var n=window,e=au();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=au(n.document)}return e}function Vp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function FM(n){var e=V1(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&H1(t.ownerDocument.documentElement,t)){if(i!==null&&Vp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var s=t.textContent.length,r=Math.min(i.start,s);i=i.end===void 0?r:Math.min(i.end,s),!n.extend&&r>i&&(s=i,i=r,r=s),s=Mm(t,r);var o=Mm(t,i);s&&o&&(n.rangeCount!==1||n.anchorNode!==s.node||n.anchorOffset!==s.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),n.removeAllRanges(),r>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var OM=Ns&&"documentMode"in document&&11>=document.documentMode,To=null,sd=null,Xa=null,rd=!1;function Sm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;rd||To==null||To!==au(i)||(i=To,"selectionStart"in i&&Vp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Xa&&sl(Xa,i)||(Xa=i,i=pu(sd,"onSelect"),0<i.length&&(e=new Bp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=To)))}function Vl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var bo={animationend:Vl("Animation","AnimationEnd"),animationiteration:Vl("Animation","AnimationIteration"),animationstart:Vl("Animation","AnimationStart"),transitionend:Vl("Transition","TransitionEnd")},Ah={},W1={};Ns&&(W1=document.createElement("div").style,"AnimationEvent"in window||(delete bo.animationend.animation,delete bo.animationiteration.animation,delete bo.animationstart.animation),"TransitionEvent"in window||delete bo.transitionend.transition);function $u(n){if(Ah[n])return Ah[n];if(!bo[n])return n;var e=bo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in W1)return Ah[n]=e[t];return n}var X1=$u("animationend"),q1=$u("animationiteration"),Y1=$u("animationstart"),$1=$u("transitionend"),K1=new Map,wm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function gr(n,e){K1.set(n,e),Yr(e,[n])}for(var Rh=0;Rh<wm.length;Rh++){var Ch=wm[Rh],kM=Ch.toLowerCase(),BM=Ch[0].toUpperCase()+Ch.slice(1);gr(kM,"on"+BM)}gr(X1,"onAnimationEnd");gr(q1,"onAnimationIteration");gr(Y1,"onAnimationStart");gr("dblclick","onDoubleClick");gr("focusin","onFocus");gr("focusout","onBlur");gr($1,"onTransitionEnd");Ho("onMouseEnter",["mouseout","mouseover"]);Ho("onMouseLeave",["mouseout","mouseover"]);Ho("onPointerEnter",["pointerout","pointerover"]);Ho("onPointerLeave",["pointerout","pointerover"]);Yr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Yr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Yr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Yr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Yr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Yr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ua="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),GM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ua));function Em(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,k_(i,e,void 0,n),n.currentTarget=null}function Z1(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],s=i.event;i=i.listeners;e:{var r=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==r&&s.isPropagationStopped())break e;Em(s,a,c),r=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==r&&s.isPropagationStopped())break e;Em(s,a,c),r=l}}}if(cu)throw n=ed,cu=!1,ed=null,n}function Wt(n,e){var t=e[ud];t===void 0&&(t=e[ud]=new Set);var i=n+"__bubble";t.has(i)||(J1(e,n,2,!1),t.add(i))}function Ph(n,e,t){var i=0;e&&(i|=4),J1(t,n,i,e)}var Wl="_reactListening"+Math.random().toString(36).slice(2);function rl(n){if(!n[Wl]){n[Wl]=!0,s1.forEach(function(t){t!=="selectionchange"&&(GM.has(t)||Ph(t,!1,n),Ph(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Wl]||(e[Wl]=!0,Ph("selectionchange",!1,e))}}function J1(n,e,t,i){switch(N1(e)){case 1:var s=tM;break;case 4:s=nM;break;default:s=Op}t=s.bind(null,e,t,n),s=void 0,!jf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),i?s!==void 0?n.addEventListener(e,t,{capture:!0,passive:s}):n.addEventListener(e,t,!0):s!==void 0?n.addEventListener(e,t,{passive:s}):n.addEventListener(e,t,!1)}function Ih(n,e,t,i,s){var r=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===s||a.nodeType===8&&a.parentNode===s)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===s||l.nodeType===8&&l.parentNode===s))return;o=o.return}for(;a!==null;){if(o=Ir(a),o===null)return;if(l=o.tag,l===5||l===6){i=r=o;continue e}a=a.parentNode}}i=i.return}_1(function(){var c=r,h=Np(t),u=[];e:{var d=K1.get(n);if(d!==void 0){var m=Bp,p=n;switch(n){case"keypress":if(Xc(t)===0)break e;case"keydown":case"keyup":m=vM;break;case"focusin":p="focus",m=Eh;break;case"focusout":p="blur",m=Eh;break;case"beforeblur":case"afterblur":m=Eh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=fm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=rM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=_M;break;case X1:case q1:case Y1:m=lM;break;case $1:m=SM;break;case"scroll":m=iM;break;case"wheel":m=EM;break;case"copy":case"cut":case"paste":m=uM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=pm}var y=(e&4)!==0,v=!y&&n==="scroll",f=y?d!==null?d+"Capture":null:d;y=[];for(var g=c,x;g!==null;){x=g;var M=x.stateNode;if(x.tag===5&&M!==null&&(x=M,f!==null&&(M=ja(g,f),M!=null&&y.push(ol(g,M,x)))),v)break;g=g.return}0<y.length&&(d=new m(d,p,null,t,h),u.push({event:d,listeners:y}))}}if(!(e&7)){e:{if(d=n==="mouseover"||n==="pointerover",m=n==="mouseout"||n==="pointerout",d&&t!==Jf&&(p=t.relatedTarget||t.fromElement)&&(Ir(p)||p[Us]))break e;if((m||d)&&(d=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,m?(p=t.relatedTarget||t.toElement,m=c,p=p?Ir(p):null,p!==null&&(v=$r(p),p!==v||p.tag!==5&&p.tag!==6)&&(p=null)):(m=null,p=c),m!==p)){if(y=fm,M="onMouseLeave",f="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(y=pm,M="onPointerLeave",f="onPointerEnter",g="pointer"),v=m==null?d:Ao(m),x=p==null?d:Ao(p),d=new y(M,g+"leave",m,t,h),d.target=v,d.relatedTarget=x,M=null,Ir(h)===c&&(y=new y(f,g+"enter",p,t,h),y.target=x,y.relatedTarget=v,M=y),v=M,m&&p)t:{for(y=m,f=p,g=0,x=y;x;x=eo(x))g++;for(x=0,M=f;M;M=eo(M))x++;for(;0<g-x;)y=eo(y),g--;for(;0<x-g;)f=eo(f),x--;for(;g--;){if(y===f||f!==null&&y===f.alternate)break t;y=eo(y),f=eo(f)}y=null}else y=null;m!==null&&Tm(u,d,m,y,!1),p!==null&&v!==null&&Tm(u,v,p,y,!0)}}e:{if(d=c?Ao(c):window,m=d.nodeName&&d.nodeName.toLowerCase(),m==="select"||m==="input"&&d.type==="file")var E=IM;else if(vm(d))if(B1)E=UM;else{E=DM;var w=LM}else(m=d.nodeName)&&m.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(E=NM);if(E&&(E=E(n,c))){k1(u,E,t,h);break e}w&&w(n,d,c),n==="focusout"&&(w=d._wrapperState)&&w.controlled&&d.type==="number"&&qf(d,"number",d.value)}switch(w=c?Ao(c):window,n){case"focusin":(vm(w)||w.contentEditable==="true")&&(To=w,sd=c,Xa=null);break;case"focusout":Xa=sd=To=null;break;case"mousedown":rd=!0;break;case"contextmenu":case"mouseup":case"dragend":rd=!1,Sm(u,t,h);break;case"selectionchange":if(OM)break;case"keydown":case"keyup":Sm(u,t,h)}var _;if(Hp)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Eo?F1(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(z1&&t.locale!=="ko"&&(Eo||S!=="onCompositionStart"?S==="onCompositionEnd"&&Eo&&(_=U1()):(er=h,kp="value"in er?er.value:er.textContent,Eo=!0)),w=pu(c,S),0<w.length&&(S=new dm(S,n,null,t,h),u.push({event:S,listeners:w}),_?S.data=_:(_=O1(t),_!==null&&(S.data=_)))),(_=bM?AM(n,t):RM(n,t))&&(c=pu(c,"onBeforeInput"),0<c.length&&(h=new dm("onBeforeInput","beforeinput",null,t,h),u.push({event:h,listeners:c}),h.data=_))}Z1(u,e)})}function ol(n,e,t){return{instance:n,listener:e,currentTarget:t}}function pu(n,e){for(var t=e+"Capture",i=[];n!==null;){var s=n,r=s.stateNode;s.tag===5&&r!==null&&(s=r,r=ja(n,t),r!=null&&i.unshift(ol(n,r,s)),r=ja(n,e),r!=null&&i.push(ol(n,r,s))),n=n.return}return i}function eo(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Tm(n,e,t,i,s){for(var r=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,s?(l=ja(t,r),l!=null&&o.unshift(ol(t,l,a))):s||(l=ja(t,r),l!=null&&o.push(ol(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var HM=/\r\n?/g,VM=/\u0000|\uFFFD/g;function bm(n){return(typeof n=="string"?n:""+n).replace(HM,`
`).replace(VM,"")}function Xl(n,e,t){if(e=bm(e),bm(n)!==e&&t)throw Error(Re(425))}function mu(){}var od=null,ad=null;function ld(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var cd=typeof setTimeout=="function"?setTimeout:void 0,WM=typeof clearTimeout=="function"?clearTimeout:void 0,Am=typeof Promise=="function"?Promise:void 0,XM=typeof queueMicrotask=="function"?queueMicrotask:typeof Am<"u"?function(n){return Am.resolve(null).then(n).catch(qM)}:cd;function qM(n){setTimeout(function(){throw n})}function Lh(n,e){var t=e,i=0;do{var s=t.nextSibling;if(n.removeChild(t),s&&s.nodeType===8)if(t=s.data,t==="/$"){if(i===0){n.removeChild(s),nl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=s}while(t);nl(e)}function ar(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Rm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var ia=Math.random().toString(36).slice(2),cs="__reactFiber$"+ia,al="__reactProps$"+ia,Us="__reactContainer$"+ia,ud="__reactEvents$"+ia,YM="__reactListeners$"+ia,$M="__reactHandles$"+ia;function Ir(n){var e=n[cs];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Us]||t[cs]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Rm(n);n!==null;){if(t=n[cs])return t;n=Rm(n)}return e}n=t,t=n.parentNode}return null}function bl(n){return n=n[cs]||n[Us],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ao(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Re(33))}function Ku(n){return n[al]||null}var hd=[],Ro=-1;function vr(n){return{current:n}}function Xt(n){0>Ro||(n.current=hd[Ro],hd[Ro]=null,Ro--)}function Bt(n,e){Ro++,hd[Ro]=n.current,n.current=e}var pr={},$n=vr(pr),fi=vr(!1),Br=pr;function Vo(n,e){var t=n.type.contextTypes;if(!t)return pr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var s={},r;for(r in t)s[r]=e[r];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=s),s}function di(n){return n=n.childContextTypes,n!=null}function gu(){Xt(fi),Xt($n)}function Cm(n,e,t){if($n.current!==pr)throw Error(Re(168));Bt($n,e),Bt(fi,t)}function Q1(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var s in i)if(!(s in e))throw Error(Re(108,L_(n)||"Unknown",s));return tn({},t,i)}function vu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||pr,Br=$n.current,Bt($n,n),Bt(fi,fi.current),!0}function Pm(n,e,t){var i=n.stateNode;if(!i)throw Error(Re(169));t?(n=Q1(n,e,Br),i.__reactInternalMemoizedMergedChildContext=n,Xt(fi),Xt($n),Bt($n,n)):Xt(fi),Bt(fi,t)}var bs=null,Zu=!1,Dh=!1;function j1(n){bs===null?bs=[n]:bs.push(n)}function KM(n){Zu=!0,j1(n)}function xr(){if(!Dh&&bs!==null){Dh=!0;var n=0,e=Lt;try{var t=bs;for(Lt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}bs=null,Zu=!1}catch(s){throw bs!==null&&(bs=bs.slice(n+1)),E1(Up,xr),s}finally{Lt=e,Dh=!1}}return null}var Co=[],Po=0,xu=null,yu=0,Li=[],Di=0,Gr=null,As=1,Rs="";function Rr(n,e){Co[Po++]=yu,Co[Po++]=xu,xu=n,yu=e}function ex(n,e,t){Li[Di++]=As,Li[Di++]=Rs,Li[Di++]=Gr,Gr=n;var i=As;n=Rs;var s=32-Qi(i)-1;i&=~(1<<s),t+=1;var r=32-Qi(e)+s;if(30<r){var o=s-s%5;r=(i&(1<<o)-1).toString(32),i>>=o,s-=o,As=1<<32-Qi(e)+s|t<<s|i,Rs=r+n}else As=1<<r|t<<s|i,Rs=n}function Wp(n){n.return!==null&&(Rr(n,1),ex(n,1,0))}function Xp(n){for(;n===xu;)xu=Co[--Po],Co[Po]=null,yu=Co[--Po],Co[Po]=null;for(;n===Gr;)Gr=Li[--Di],Li[Di]=null,Rs=Li[--Di],Li[Di]=null,As=Li[--Di],Li[Di]=null}var Ei=null,wi=null,Yt=!1,$i=null;function tx(n,e){var t=zi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Im(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Ei=n,wi=ar(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Ei=n,wi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Gr!==null?{id:As,overflow:Rs}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=zi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Ei=n,wi=null,!0):!1;default:return!1}}function fd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function dd(n){if(Yt){var e=wi;if(e){var t=e;if(!Im(n,e)){if(fd(n))throw Error(Re(418));e=ar(t.nextSibling);var i=Ei;e&&Im(n,e)?tx(i,t):(n.flags=n.flags&-4097|2,Yt=!1,Ei=n)}}else{if(fd(n))throw Error(Re(418));n.flags=n.flags&-4097|2,Yt=!1,Ei=n}}}function Lm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Ei=n}function ql(n){if(n!==Ei)return!1;if(!Yt)return Lm(n),Yt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!ld(n.type,n.memoizedProps)),e&&(e=wi)){if(fd(n))throw nx(),Error(Re(418));for(;e;)tx(n,e),e=ar(e.nextSibling)}if(Lm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Re(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){wi=ar(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}wi=null}}else wi=Ei?ar(n.stateNode.nextSibling):null;return!0}function nx(){for(var n=wi;n;)n=ar(n.nextSibling)}function Wo(){wi=Ei=null,Yt=!1}function qp(n){$i===null?$i=[n]:$i.push(n)}var ZM=Os.ReactCurrentBatchConfig;function ma(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Re(309));var i=t.stateNode}if(!i)throw Error(Re(147,n));var s=i,r=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===r?e.ref:(e=function(o){var a=s.refs;o===null?delete a[r]:a[r]=o},e._stringRef=r,e)}if(typeof n!="string")throw Error(Re(284));if(!t._owner)throw Error(Re(290,n))}return n}function Yl(n,e){throw n=Object.prototype.toString.call(e),Error(Re(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Dm(n){var e=n._init;return e(n._payload)}function ix(n){function e(f,g){if(n){var x=f.deletions;x===null?(f.deletions=[g],f.flags|=16):x.push(g)}}function t(f,g){if(!n)return null;for(;g!==null;)e(f,g),g=g.sibling;return null}function i(f,g){for(f=new Map;g!==null;)g.key!==null?f.set(g.key,g):f.set(g.index,g),g=g.sibling;return f}function s(f,g){return f=hr(f,g),f.index=0,f.sibling=null,f}function r(f,g,x){return f.index=x,n?(x=f.alternate,x!==null?(x=x.index,x<g?(f.flags|=2,g):x):(f.flags|=2,g)):(f.flags|=1048576,g)}function o(f){return n&&f.alternate===null&&(f.flags|=2),f}function a(f,g,x,M){return g===null||g.tag!==6?(g=Bh(x,f.mode,M),g.return=f,g):(g=s(g,x),g.return=f,g)}function l(f,g,x,M){var E=x.type;return E===wo?h(f,g,x.props.children,M,x.key):g!==null&&(g.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===$s&&Dm(E)===g.type)?(M=s(g,x.props),M.ref=ma(f,g,x),M.return=f,M):(M=Qc(x.type,x.key,x.props,null,f.mode,M),M.ref=ma(f,g,x),M.return=f,M)}function c(f,g,x,M){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=Gh(x,f.mode,M),g.return=f,g):(g=s(g,x.children||[]),g.return=f,g)}function h(f,g,x,M,E){return g===null||g.tag!==7?(g=Fr(x,f.mode,M,E),g.return=f,g):(g=s(g,x),g.return=f,g)}function u(f,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Bh(""+g,f.mode,x),g.return=f,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case zl:return x=Qc(g.type,g.key,g.props,null,f.mode,x),x.ref=ma(f,null,g),x.return=f,x;case So:return g=Gh(g,f.mode,x),g.return=f,g;case $s:var M=g._init;return u(f,M(g._payload),x)}if(Da(g)||ua(g))return g=Fr(g,f.mode,x,null),g.return=f,g;Yl(f,g)}return null}function d(f,g,x,M){var E=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return E!==null?null:a(f,g,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case zl:return x.key===E?l(f,g,x,M):null;case So:return x.key===E?c(f,g,x,M):null;case $s:return E=x._init,d(f,g,E(x._payload),M)}if(Da(x)||ua(x))return E!==null?null:h(f,g,x,M,null);Yl(f,x)}return null}function m(f,g,x,M,E){if(typeof M=="string"&&M!==""||typeof M=="number")return f=f.get(x)||null,a(g,f,""+M,E);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case zl:return f=f.get(M.key===null?x:M.key)||null,l(g,f,M,E);case So:return f=f.get(M.key===null?x:M.key)||null,c(g,f,M,E);case $s:var w=M._init;return m(f,g,x,w(M._payload),E)}if(Da(M)||ua(M))return f=f.get(x)||null,h(g,f,M,E,null);Yl(g,M)}return null}function p(f,g,x,M){for(var E=null,w=null,_=g,S=g=0,R=null;_!==null&&S<x.length;S++){_.index>S?(R=_,_=null):R=_.sibling;var T=d(f,_,x[S],M);if(T===null){_===null&&(_=R);break}n&&_&&T.alternate===null&&e(f,_),g=r(T,g,S),w===null?E=T:w.sibling=T,w=T,_=R}if(S===x.length)return t(f,_),Yt&&Rr(f,S),E;if(_===null){for(;S<x.length;S++)_=u(f,x[S],M),_!==null&&(g=r(_,g,S),w===null?E=_:w.sibling=_,w=_);return Yt&&Rr(f,S),E}for(_=i(f,_);S<x.length;S++)R=m(_,f,S,x[S],M),R!==null&&(n&&R.alternate!==null&&_.delete(R.key===null?S:R.key),g=r(R,g,S),w===null?E=R:w.sibling=R,w=R);return n&&_.forEach(function(D){return e(f,D)}),Yt&&Rr(f,S),E}function y(f,g,x,M){var E=ua(x);if(typeof E!="function")throw Error(Re(150));if(x=E.call(x),x==null)throw Error(Re(151));for(var w=E=null,_=g,S=g=0,R=null,T=x.next();_!==null&&!T.done;S++,T=x.next()){_.index>S?(R=_,_=null):R=_.sibling;var D=d(f,_,T.value,M);if(D===null){_===null&&(_=R);break}n&&_&&D.alternate===null&&e(f,_),g=r(D,g,S),w===null?E=D:w.sibling=D,w=D,_=R}if(T.done)return t(f,_),Yt&&Rr(f,S),E;if(_===null){for(;!T.done;S++,T=x.next())T=u(f,T.value,M),T!==null&&(g=r(T,g,S),w===null?E=T:w.sibling=T,w=T);return Yt&&Rr(f,S),E}for(_=i(f,_);!T.done;S++,T=x.next())T=m(_,f,S,T.value,M),T!==null&&(n&&T.alternate!==null&&_.delete(T.key===null?S:T.key),g=r(T,g,S),w===null?E=T:w.sibling=T,w=T);return n&&_.forEach(function(k){return e(f,k)}),Yt&&Rr(f,S),E}function v(f,g,x,M){if(typeof x=="object"&&x!==null&&x.type===wo&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case zl:e:{for(var E=x.key,w=g;w!==null;){if(w.key===E){if(E=x.type,E===wo){if(w.tag===7){t(f,w.sibling),g=s(w,x.props.children),g.return=f,f=g;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===$s&&Dm(E)===w.type){t(f,w.sibling),g=s(w,x.props),g.ref=ma(f,w,x),g.return=f,f=g;break e}t(f,w);break}else e(f,w);w=w.sibling}x.type===wo?(g=Fr(x.props.children,f.mode,M,x.key),g.return=f,f=g):(M=Qc(x.type,x.key,x.props,null,f.mode,M),M.ref=ma(f,g,x),M.return=f,f=M)}return o(f);case So:e:{for(w=x.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){t(f,g.sibling),g=s(g,x.children||[]),g.return=f,f=g;break e}else{t(f,g);break}else e(f,g);g=g.sibling}g=Gh(x,f.mode,M),g.return=f,f=g}return o(f);case $s:return w=x._init,v(f,g,w(x._payload),M)}if(Da(x))return p(f,g,x,M);if(ua(x))return y(f,g,x,M);Yl(f,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(t(f,g.sibling),g=s(g,x),g.return=f,f=g):(t(f,g),g=Bh(x,f.mode,M),g.return=f,f=g),o(f)):t(f,g)}return v}var Xo=ix(!0),sx=ix(!1),_u=vr(null),Mu=null,Io=null,Yp=null;function $p(){Yp=Io=Mu=null}function Kp(n){var e=_u.current;Xt(_u),n._currentValue=e}function pd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function ko(n,e){Mu=n,Yp=Io=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(ui=!0),n.firstContext=null)}function Oi(n){var e=n._currentValue;if(Yp!==n)if(n={context:n,memoizedValue:e,next:null},Io===null){if(Mu===null)throw Error(Re(308));Io=n,Mu.dependencies={lanes:0,firstContext:n}}else Io=Io.next=n;return e}var Lr=null;function Zp(n){Lr===null?Lr=[n]:Lr.push(n)}function rx(n,e,t,i){var s=e.interleaved;return s===null?(t.next=t,Zp(e)):(t.next=s.next,s.next=t),e.interleaved=t,zs(n,i)}function zs(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Ks=!1;function Jp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ox(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ps(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function lr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,Mt&2){var s=i.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),i.pending=e,zs(n,t)}return s=i.interleaved,s===null?(e.next=e,Zp(i)):(e.next=s.next,s.next=e),i.interleaved=e,zs(n,t)}function qc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,zp(n,t)}}function Nm(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var s=null,r=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};r===null?s=r=o:r=r.next=o,t=t.next}while(t!==null);r===null?s=r=e:r=r.next=e}else s=r=e;t={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:r,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Su(n,e,t,i){var s=n.updateQueue;Ks=!1;var r=s.firstBaseUpdate,o=s.lastBaseUpdate,a=s.shared.pending;if(a!==null){s.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?r=c:o.next=c,o=l;var h=n.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=c:a.next=c,h.lastBaseUpdate=l))}if(r!==null){var u=s.baseState;o=0,h=c=l=null,a=r;do{var d=a.lane,m=a.eventTime;if((i&d)===d){h!==null&&(h=h.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var p=n,y=a;switch(d=e,m=t,y.tag){case 1:if(p=y.payload,typeof p=="function"){u=p.call(m,u,d);break e}u=p;break e;case 3:p.flags=p.flags&-65537|128;case 0:if(p=y.payload,d=typeof p=="function"?p.call(m,u,d):p,d==null)break e;u=tn({},u,d);break e;case 2:Ks=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,d=s.effects,d===null?s.effects=[a]:d.push(a))}else m={eventTime:m,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(c=h=m,l=u):h=h.next=m,o|=d;if(a=a.next,a===null){if(a=s.shared.pending,a===null)break;d=a,a=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);if(h===null&&(l=u),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=h,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else r===null&&(s.shared.lanes=0);Vr|=o,n.lanes=o,n.memoizedState=u}}function Um(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],s=i.callback;if(s!==null){if(i.callback=null,i=t,typeof s!="function")throw Error(Re(191,s));s.call(i)}}}var Al={},ds=vr(Al),ll=vr(Al),cl=vr(Al);function Dr(n){if(n===Al)throw Error(Re(174));return n}function Qp(n,e){switch(Bt(cl,e),Bt(ll,n),Bt(ds,Al),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:$f(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=$f(e,n)}Xt(ds),Bt(ds,e)}function qo(){Xt(ds),Xt(ll),Xt(cl)}function ax(n){Dr(cl.current);var e=Dr(ds.current),t=$f(e,n.type);e!==t&&(Bt(ll,n),Bt(ds,t))}function jp(n){ll.current===n&&(Xt(ds),Xt(ll))}var Jt=vr(0);function wu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Nh=[];function e0(){for(var n=0;n<Nh.length;n++)Nh[n]._workInProgressVersionPrimary=null;Nh.length=0}var Yc=Os.ReactCurrentDispatcher,Uh=Os.ReactCurrentBatchConfig,Hr=0,jt=null,yn=null,Pn=null,Eu=!1,qa=!1,ul=0,JM=0;function Hn(){throw Error(Re(321))}function t0(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!es(n[t],e[t]))return!1;return!0}function n0(n,e,t,i,s,r){if(Hr=r,jt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Yc.current=n===null||n.memoizedState===null?tS:nS,n=t(i,s),qa){r=0;do{if(qa=!1,ul=0,25<=r)throw Error(Re(301));r+=1,Pn=yn=null,e.updateQueue=null,Yc.current=iS,n=t(i,s)}while(qa)}if(Yc.current=Tu,e=yn!==null&&yn.next!==null,Hr=0,Pn=yn=jt=null,Eu=!1,e)throw Error(Re(300));return n}function i0(){var n=ul!==0;return ul=0,n}function as(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Pn===null?jt.memoizedState=Pn=n:Pn=Pn.next=n,Pn}function ki(){if(yn===null){var n=jt.alternate;n=n!==null?n.memoizedState:null}else n=yn.next;var e=Pn===null?jt.memoizedState:Pn.next;if(e!==null)Pn=e,yn=n;else{if(n===null)throw Error(Re(310));yn=n,n={memoizedState:yn.memoizedState,baseState:yn.baseState,baseQueue:yn.baseQueue,queue:yn.queue,next:null},Pn===null?jt.memoizedState=Pn=n:Pn=Pn.next=n}return Pn}function hl(n,e){return typeof e=="function"?e(n):e}function zh(n){var e=ki(),t=e.queue;if(t===null)throw Error(Re(311));t.lastRenderedReducer=n;var i=yn,s=i.baseQueue,r=t.pending;if(r!==null){if(s!==null){var o=s.next;s.next=r.next,r.next=o}i.baseQueue=s=r,t.pending=null}if(s!==null){r=s.next,i=i.baseState;var a=o=null,l=null,c=r;do{var h=c.lane;if((Hr&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var u={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=u,o=i):l=l.next=u,jt.lanes|=h,Vr|=h}c=c.next}while(c!==null&&c!==r);l===null?o=i:l.next=a,es(i,e.memoizedState)||(ui=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){s=n;do r=s.lane,jt.lanes|=r,Vr|=r,s=s.next;while(s!==n)}else s===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Fh(n){var e=ki(),t=e.queue;if(t===null)throw Error(Re(311));t.lastRenderedReducer=n;var i=t.dispatch,s=t.pending,r=e.memoizedState;if(s!==null){t.pending=null;var o=s=s.next;do r=n(r,o.action),o=o.next;while(o!==s);es(r,e.memoizedState)||(ui=!0),e.memoizedState=r,e.baseQueue===null&&(e.baseState=r),t.lastRenderedState=r}return[r,i]}function lx(){}function cx(n,e){var t=jt,i=ki(),s=e(),r=!es(i.memoizedState,s);if(r&&(i.memoizedState=s,ui=!0),i=i.queue,s0(fx.bind(null,t,i,n),[n]),i.getSnapshot!==e||r||Pn!==null&&Pn.memoizedState.tag&1){if(t.flags|=2048,fl(9,hx.bind(null,t,i,s,e),void 0,null),In===null)throw Error(Re(349));Hr&30||ux(t,e,s)}return s}function ux(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=jt.updateQueue,e===null?(e={lastEffect:null,stores:null},jt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function hx(n,e,t,i){e.value=t,e.getSnapshot=i,dx(e)&&px(n)}function fx(n,e,t){return t(function(){dx(e)&&px(n)})}function dx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!es(n,t)}catch{return!0}}function px(n){var e=zs(n,1);e!==null&&ji(e,n,1,-1)}function zm(n){var e=as();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:hl,lastRenderedState:n},e.queue=n,n=n.dispatch=eS.bind(null,jt,n),[e.memoizedState,n]}function fl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=jt.updateQueue,e===null?(e={lastEffect:null,stores:null},jt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function mx(){return ki().memoizedState}function $c(n,e,t,i){var s=as();jt.flags|=n,s.memoizedState=fl(1|e,t,void 0,i===void 0?null:i)}function Ju(n,e,t,i){var s=ki();i=i===void 0?null:i;var r=void 0;if(yn!==null){var o=yn.memoizedState;if(r=o.destroy,i!==null&&t0(i,o.deps)){s.memoizedState=fl(e,t,r,i);return}}jt.flags|=n,s.memoizedState=fl(1|e,t,r,i)}function Fm(n,e){return $c(8390656,8,n,e)}function s0(n,e){return Ju(2048,8,n,e)}function gx(n,e){return Ju(4,2,n,e)}function vx(n,e){return Ju(4,4,n,e)}function xx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function yx(n,e,t){return t=t!=null?t.concat([n]):null,Ju(4,4,xx.bind(null,e,n),t)}function r0(){}function _x(n,e){var t=ki();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&t0(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Mx(n,e){var t=ki();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&t0(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Sx(n,e,t){return Hr&21?(es(t,e)||(t=A1(),jt.lanes|=t,Vr|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,ui=!0),n.memoizedState=t)}function QM(n,e){var t=Lt;Lt=t!==0&&4>t?t:4,n(!0);var i=Uh.transition;Uh.transition={};try{n(!1),e()}finally{Lt=t,Uh.transition=i}}function wx(){return ki().memoizedState}function jM(n,e,t){var i=ur(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Ex(n))Tx(e,t);else if(t=rx(n,e,t,i),t!==null){var s=ti();ji(t,n,i,s),bx(t,e,i)}}function eS(n,e,t){var i=ur(n),s={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ex(n))Tx(e,s);else{var r=n.alternate;if(n.lanes===0&&(r===null||r.lanes===0)&&(r=e.lastRenderedReducer,r!==null))try{var o=e.lastRenderedState,a=r(o,t);if(s.hasEagerState=!0,s.eagerState=a,es(a,o)){var l=e.interleaved;l===null?(s.next=s,Zp(e)):(s.next=l.next,l.next=s),e.interleaved=s;return}}catch{}finally{}t=rx(n,e,s,i),t!==null&&(s=ti(),ji(t,n,i,s),bx(t,e,i))}}function Ex(n){var e=n.alternate;return n===jt||e!==null&&e===jt}function Tx(n,e){qa=Eu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function bx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,zp(n,t)}}var Tu={readContext:Oi,useCallback:Hn,useContext:Hn,useEffect:Hn,useImperativeHandle:Hn,useInsertionEffect:Hn,useLayoutEffect:Hn,useMemo:Hn,useReducer:Hn,useRef:Hn,useState:Hn,useDebugValue:Hn,useDeferredValue:Hn,useTransition:Hn,useMutableSource:Hn,useSyncExternalStore:Hn,useId:Hn,unstable_isNewReconciler:!1},tS={readContext:Oi,useCallback:function(n,e){return as().memoizedState=[n,e===void 0?null:e],n},useContext:Oi,useEffect:Fm,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,$c(4194308,4,xx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return $c(4194308,4,n,e)},useInsertionEffect:function(n,e){return $c(4,2,n,e)},useMemo:function(n,e){var t=as();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=as();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=jM.bind(null,jt,n),[i.memoizedState,n]},useRef:function(n){var e=as();return n={current:n},e.memoizedState=n},useState:zm,useDebugValue:r0,useDeferredValue:function(n){return as().memoizedState=n},useTransition:function(){var n=zm(!1),e=n[0];return n=QM.bind(null,n[1]),as().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=jt,s=as();if(Yt){if(t===void 0)throw Error(Re(407));t=t()}else{if(t=e(),In===null)throw Error(Re(349));Hr&30||ux(i,e,t)}s.memoizedState=t;var r={value:t,getSnapshot:e};return s.queue=r,Fm(fx.bind(null,i,r,n),[n]),i.flags|=2048,fl(9,hx.bind(null,i,r,t,e),void 0,null),t},useId:function(){var n=as(),e=In.identifierPrefix;if(Yt){var t=Rs,i=As;t=(i&~(1<<32-Qi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=ul++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=JM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},nS={readContext:Oi,useCallback:_x,useContext:Oi,useEffect:s0,useImperativeHandle:yx,useInsertionEffect:gx,useLayoutEffect:vx,useMemo:Mx,useReducer:zh,useRef:mx,useState:function(){return zh(hl)},useDebugValue:r0,useDeferredValue:function(n){var e=ki();return Sx(e,yn.memoizedState,n)},useTransition:function(){var n=zh(hl)[0],e=ki().memoizedState;return[n,e]},useMutableSource:lx,useSyncExternalStore:cx,useId:wx,unstable_isNewReconciler:!1},iS={readContext:Oi,useCallback:_x,useContext:Oi,useEffect:s0,useImperativeHandle:yx,useInsertionEffect:gx,useLayoutEffect:vx,useMemo:Mx,useReducer:Fh,useRef:mx,useState:function(){return Fh(hl)},useDebugValue:r0,useDeferredValue:function(n){var e=ki();return yn===null?e.memoizedState=n:Sx(e,yn.memoizedState,n)},useTransition:function(){var n=Fh(hl)[0],e=ki().memoizedState;return[n,e]},useMutableSource:lx,useSyncExternalStore:cx,useId:wx,unstable_isNewReconciler:!1};function qi(n,e){if(n&&n.defaultProps){e=tn({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function md(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:tn({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Qu={isMounted:function(n){return(n=n._reactInternals)?$r(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=ti(),s=ur(n),r=Ps(i,s);r.payload=e,t!=null&&(r.callback=t),e=lr(n,r,s),e!==null&&(ji(e,n,s,i),qc(e,n,s))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=ti(),s=ur(n),r=Ps(i,s);r.tag=1,r.payload=e,t!=null&&(r.callback=t),e=lr(n,r,s),e!==null&&(ji(e,n,s,i),qc(e,n,s))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=ti(),i=ur(n),s=Ps(t,i);s.tag=2,e!=null&&(s.callback=e),e=lr(n,s,i),e!==null&&(ji(e,n,i,t),qc(e,n,i))}};function Om(n,e,t,i,s,r,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,r,o):e.prototype&&e.prototype.isPureReactComponent?!sl(t,i)||!sl(s,r):!0}function Ax(n,e,t){var i=!1,s=pr,r=e.contextType;return typeof r=="object"&&r!==null?r=Oi(r):(s=di(e)?Br:$n.current,i=e.contextTypes,r=(i=i!=null)?Vo(n,s):pr),e=new e(t,r),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Qu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=s,n.__reactInternalMemoizedMaskedChildContext=r),e}function km(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Qu.enqueueReplaceState(e,e.state,null)}function gd(n,e,t,i){var s=n.stateNode;s.props=t,s.state=n.memoizedState,s.refs={},Jp(n);var r=e.contextType;typeof r=="object"&&r!==null?s.context=Oi(r):(r=di(e)?Br:$n.current,s.context=Vo(n,r)),s.state=n.memoizedState,r=e.getDerivedStateFromProps,typeof r=="function"&&(md(n,e,r,t),s.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Qu.enqueueReplaceState(s,s.state,null),Su(n,t,s,i),s.state=n.memoizedState),typeof s.componentDidMount=="function"&&(n.flags|=4194308)}function Yo(n,e){try{var t="",i=e;do t+=I_(i),i=i.return;while(i);var s=t}catch(r){s=`
Error generating stack: `+r.message+`
`+r.stack}return{value:n,source:e,stack:s,digest:null}}function Oh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function vd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var sS=typeof WeakMap=="function"?WeakMap:Map;function Rx(n,e,t){t=Ps(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Au||(Au=!0,Ad=i),vd(n,e)},t}function Cx(n,e,t){t=Ps(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var s=e.value;t.payload=function(){return i(s)},t.callback=function(){vd(n,e)}}var r=n.stateNode;return r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){vd(n,e),typeof i!="function"&&(cr===null?cr=new Set([this]):cr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function Bm(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new sS;var s=new Set;i.set(e,s)}else s=i.get(e),s===void 0&&(s=new Set,i.set(e,s));s.has(t)||(s.add(t),n=xS.bind(null,n,e,t),e.then(n,n))}function Gm(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Hm(n,e,t,i,s){return n.mode&1?(n.flags|=65536,n.lanes=s,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Ps(-1,1),e.tag=2,lr(t,e,1))),t.lanes|=1),n)}var rS=Os.ReactCurrentOwner,ui=!1;function jn(n,e,t,i){e.child=n===null?sx(e,null,t,i):Xo(e,n.child,t,i)}function Vm(n,e,t,i,s){t=t.render;var r=e.ref;return ko(e,s),i=n0(n,e,t,i,r,s),t=i0(),n!==null&&!ui?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~s,Fs(n,e,s)):(Yt&&t&&Wp(e),e.flags|=1,jn(n,e,i,s),e.child)}function Wm(n,e,t,i,s){if(n===null){var r=t.type;return typeof r=="function"&&!d0(r)&&r.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=r,Px(n,e,r,i,s)):(n=Qc(t.type,null,i,e,e.mode,s),n.ref=e.ref,n.return=e,e.child=n)}if(r=n.child,!(n.lanes&s)){var o=r.memoizedProps;if(t=t.compare,t=t!==null?t:sl,t(o,i)&&n.ref===e.ref)return Fs(n,e,s)}return e.flags|=1,n=hr(r,i),n.ref=e.ref,n.return=e,e.child=n}function Px(n,e,t,i,s){if(n!==null){var r=n.memoizedProps;if(sl(r,i)&&n.ref===e.ref)if(ui=!1,e.pendingProps=i=r,(n.lanes&s)!==0)n.flags&131072&&(ui=!0);else return e.lanes=n.lanes,Fs(n,e,s)}return xd(n,e,t,i,s)}function Ix(n,e,t){var i=e.pendingProps,s=i.children,r=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Bt(Do,_i),_i|=t;else{if(!(t&1073741824))return n=r!==null?r.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Bt(Do,_i),_i|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=r!==null?r.baseLanes:t,Bt(Do,_i),_i|=i}else r!==null?(i=r.baseLanes|t,e.memoizedState=null):i=t,Bt(Do,_i),_i|=i;return jn(n,e,s,t),e.child}function Lx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function xd(n,e,t,i,s){var r=di(t)?Br:$n.current;return r=Vo(e,r),ko(e,s),t=n0(n,e,t,i,r,s),i=i0(),n!==null&&!ui?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~s,Fs(n,e,s)):(Yt&&i&&Wp(e),e.flags|=1,jn(n,e,t,s),e.child)}function Xm(n,e,t,i,s){if(di(t)){var r=!0;vu(e)}else r=!1;if(ko(e,s),e.stateNode===null)Kc(n,e),Ax(e,t,i),gd(e,t,i,s),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=Oi(c):(c=di(t)?Br:$n.current,c=Vo(e,c));var h=t.getDerivedStateFromProps,u=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";u||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&km(e,o,i,c),Ks=!1;var d=e.memoizedState;o.state=d,Su(e,i,o,s),l=e.memoizedState,a!==i||d!==l||fi.current||Ks?(typeof h=="function"&&(md(e,t,h,i),l=e.memoizedState),(a=Ks||Om(e,t,a,i,d,l,c))?(u||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,ox(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:qi(e.type,a),o.props=c,u=e.pendingProps,d=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Oi(l):(l=di(t)?Br:$n.current,l=Vo(e,l));var m=t.getDerivedStateFromProps;(h=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==u||d!==l)&&km(e,o,i,l),Ks=!1,d=e.memoizedState,o.state=d,Su(e,i,o,s);var p=e.memoizedState;a!==u||d!==p||fi.current||Ks?(typeof m=="function"&&(md(e,t,m,i),p=e.memoizedState),(c=Ks||Om(e,t,c,i,d,p,l)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,p,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,p,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=p),o.props=i,o.state=p,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return yd(n,e,t,i,r,s)}function yd(n,e,t,i,s,r){Lx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return s&&Pm(e,t,!1),Fs(n,e,r);i=e.stateNode,rS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Xo(e,n.child,null,r),e.child=Xo(e,null,a,r)):jn(n,e,a,r),e.memoizedState=i.state,s&&Pm(e,t,!0),e.child}function Dx(n){var e=n.stateNode;e.pendingContext?Cm(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Cm(n,e.context,!1),Qp(n,e.containerInfo)}function qm(n,e,t,i,s){return Wo(),qp(s),e.flags|=256,jn(n,e,t,i),e.child}var _d={dehydrated:null,treeContext:null,retryLane:0};function Md(n){return{baseLanes:n,cachePool:null,transitions:null}}function Nx(n,e,t){var i=e.pendingProps,s=Jt.current,r=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(s&2)!==0),a?(r=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(s|=1),Bt(Jt,s&1),n===null)return dd(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,r?(i=e.mode,r=e.child,o={mode:"hidden",children:o},!(i&1)&&r!==null?(r.childLanes=0,r.pendingProps=o):r=th(o,i,0,null),n=Fr(n,i,t,null),r.return=e,n.return=e,r.sibling=n,e.child=r,e.child.memoizedState=Md(t),e.memoizedState=_d,n):o0(e,o));if(s=n.memoizedState,s!==null&&(a=s.dehydrated,a!==null))return oS(n,e,o,i,a,s,t);if(r){r=i.fallback,o=e.mode,s=n.child,a=s.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==s?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=hr(s,l),i.subtreeFlags=s.subtreeFlags&14680064),a!==null?r=hr(a,r):(r=Fr(r,o,t,null),r.flags|=2),r.return=e,i.return=e,i.sibling=r,e.child=i,i=r,r=e.child,o=n.child.memoizedState,o=o===null?Md(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},r.memoizedState=o,r.childLanes=n.childLanes&~t,e.memoizedState=_d,i}return r=n.child,n=r.sibling,i=hr(r,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function o0(n,e){return e=th({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function $l(n,e,t,i){return i!==null&&qp(i),Xo(e,n.child,null,t),n=o0(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function oS(n,e,t,i,s,r,o){if(t)return e.flags&256?(e.flags&=-257,i=Oh(Error(Re(422))),$l(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(r=i.fallback,s=e.mode,i=th({mode:"visible",children:i.children},s,0,null),r=Fr(r,s,o,null),r.flags|=2,i.return=e,r.return=e,i.sibling=r,e.child=i,e.mode&1&&Xo(e,n.child,null,o),e.child.memoizedState=Md(o),e.memoizedState=_d,r);if(!(e.mode&1))return $l(n,e,o,null);if(s.data==="$!"){if(i=s.nextSibling&&s.nextSibling.dataset,i)var a=i.dgst;return i=a,r=Error(Re(419)),i=Oh(r,i,void 0),$l(n,e,o,i)}if(a=(o&n.childLanes)!==0,ui||a){if(i=In,i!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(i.suspendedLanes|o)?0:s,s!==0&&s!==r.retryLane&&(r.retryLane=s,zs(n,s),ji(i,n,s,-1))}return f0(),i=Oh(Error(Re(421))),$l(n,e,o,i)}return s.data==="$?"?(e.flags|=128,e.child=n.child,e=yS.bind(null,n),s._reactRetry=e,null):(n=r.treeContext,wi=ar(s.nextSibling),Ei=e,Yt=!0,$i=null,n!==null&&(Li[Di++]=As,Li[Di++]=Rs,Li[Di++]=Gr,As=n.id,Rs=n.overflow,Gr=e),e=o0(e,i.children),e.flags|=4096,e)}function Ym(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),pd(n.return,e,t)}function kh(n,e,t,i,s){var r=n.memoizedState;r===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=t,r.tailMode=s)}function Ux(n,e,t){var i=e.pendingProps,s=i.revealOrder,r=i.tail;if(jn(n,e,i.children,t),i=Jt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Ym(n,t,e);else if(n.tag===19)Ym(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Bt(Jt,i),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(t=e.child,s=null;t!==null;)n=t.alternate,n!==null&&wu(n)===null&&(s=t),t=t.sibling;t=s,t===null?(s=e.child,e.child=null):(s=t.sibling,t.sibling=null),kh(e,!1,s,t,r);break;case"backwards":for(t=null,s=e.child,e.child=null;s!==null;){if(n=s.alternate,n!==null&&wu(n)===null){e.child=s;break}n=s.sibling,s.sibling=t,t=s,s=n}kh(e,!0,t,null,r);break;case"together":kh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Kc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Fs(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Vr|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Re(153));if(e.child!==null){for(n=e.child,t=hr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=hr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function aS(n,e,t){switch(e.tag){case 3:Dx(e),Wo();break;case 5:ax(e);break;case 1:di(e.type)&&vu(e);break;case 4:Qp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,s=e.memoizedProps.value;Bt(_u,i._currentValue),i._currentValue=s;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Bt(Jt,Jt.current&1),e.flags|=128,null):t&e.child.childLanes?Nx(n,e,t):(Bt(Jt,Jt.current&1),n=Fs(n,e,t),n!==null?n.sibling:null);Bt(Jt,Jt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Ux(n,e,t);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Bt(Jt,Jt.current),i)break;return null;case 22:case 23:return e.lanes=0,Ix(n,e,t)}return Fs(n,e,t)}var zx,Sd,Fx,Ox;zx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Sd=function(){};Fx=function(n,e,t,i){var s=n.memoizedProps;if(s!==i){n=e.stateNode,Dr(ds.current);var r=null;switch(t){case"input":s=Wf(n,s),i=Wf(n,i),r=[];break;case"select":s=tn({},s,{value:void 0}),i=tn({},i,{value:void 0}),r=[];break;case"textarea":s=Yf(n,s),i=Yf(n,i),r=[];break;default:typeof s.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=mu)}Kf(t,i);var o;t=null;for(c in s)if(!i.hasOwnProperty(c)&&s.hasOwnProperty(c)&&s[c]!=null)if(c==="style"){var a=s[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ja.hasOwnProperty(c)?r||(r=[]):(r=r||[]).push(c,null));for(c in i){var l=i[c];if(a=s!=null?s[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(r||(r=[]),r.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(r=r||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(r=r||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ja.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Wt("scroll",n),r||a===l||(r=[])):(r=r||[]).push(c,l))}t&&(r=r||[]).push("style",t);var c=r;(e.updateQueue=c)&&(e.flags|=4)}};Ox=function(n,e,t,i){t!==i&&(e.flags|=4)};function ga(n,e){if(!Yt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Vn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var s=n.child;s!==null;)t|=s.lanes|s.childLanes,i|=s.subtreeFlags&14680064,i|=s.flags&14680064,s.return=n,s=s.sibling;else for(s=n.child;s!==null;)t|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=n,s=s.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function lS(n,e,t){var i=e.pendingProps;switch(Xp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Vn(e),null;case 1:return di(e.type)&&gu(),Vn(e),null;case 3:return i=e.stateNode,qo(),Xt(fi),Xt($n),e0(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(ql(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,$i!==null&&(Pd($i),$i=null))),Sd(n,e),Vn(e),null;case 5:jp(e);var s=Dr(cl.current);if(t=e.type,n!==null&&e.stateNode!=null)Fx(n,e,t,i,s),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Re(166));return Vn(e),null}if(n=Dr(ds.current),ql(e)){i=e.stateNode,t=e.type;var r=e.memoizedProps;switch(i[cs]=e,i[al]=r,n=(e.mode&1)!==0,t){case"dialog":Wt("cancel",i),Wt("close",i);break;case"iframe":case"object":case"embed":Wt("load",i);break;case"video":case"audio":for(s=0;s<Ua.length;s++)Wt(Ua[s],i);break;case"source":Wt("error",i);break;case"img":case"image":case"link":Wt("error",i),Wt("load",i);break;case"details":Wt("toggle",i);break;case"input":nm(i,r),Wt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!r.multiple},Wt("invalid",i);break;case"textarea":sm(i,r),Wt("invalid",i)}Kf(t,r),s=null;for(var o in r)if(r.hasOwnProperty(o)){var a=r[o];o==="children"?typeof a=="string"?i.textContent!==a&&(r.suppressHydrationWarning!==!0&&Xl(i.textContent,a,n),s=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(r.suppressHydrationWarning!==!0&&Xl(i.textContent,a,n),s=["children",""+a]):Ja.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Wt("scroll",i)}switch(t){case"input":Fl(i),im(i,r,!0);break;case"textarea":Fl(i),rm(i);break;case"select":case"option":break;default:typeof r.onClick=="function"&&(i.onclick=mu)}i=s,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=f1(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[cs]=e,n[al]=i,zx(n,e,!1,!1),e.stateNode=n;e:{switch(o=Zf(t,i),t){case"dialog":Wt("cancel",n),Wt("close",n),s=i;break;case"iframe":case"object":case"embed":Wt("load",n),s=i;break;case"video":case"audio":for(s=0;s<Ua.length;s++)Wt(Ua[s],n);s=i;break;case"source":Wt("error",n),s=i;break;case"img":case"image":case"link":Wt("error",n),Wt("load",n),s=i;break;case"details":Wt("toggle",n),s=i;break;case"input":nm(n,i),s=Wf(n,i),Wt("invalid",n);break;case"option":s=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},s=tn({},i,{value:void 0}),Wt("invalid",n);break;case"textarea":sm(n,i),s=Yf(n,i),Wt("invalid",n);break;default:s=i}Kf(t,s),a=s;for(r in a)if(a.hasOwnProperty(r)){var l=a[r];r==="style"?m1(n,l):r==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&d1(n,l)):r==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Qa(n,l):typeof l=="number"&&Qa(n,""+l):r!=="suppressContentEditableWarning"&&r!=="suppressHydrationWarning"&&r!=="autoFocus"&&(Ja.hasOwnProperty(r)?l!=null&&r==="onScroll"&&Wt("scroll",n):l!=null&&Pp(n,r,l,o))}switch(t){case"input":Fl(n),im(n,i,!1);break;case"textarea":Fl(n),rm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+dr(i.value));break;case"select":n.multiple=!!i.multiple,r=i.value,r!=null?Uo(n,!!i.multiple,r,!1):i.defaultValue!=null&&Uo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof s.onClick=="function"&&(n.onclick=mu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Vn(e),null;case 6:if(n&&e.stateNode!=null)Ox(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Re(166));if(t=Dr(cl.current),Dr(ds.current),ql(e)){if(i=e.stateNode,t=e.memoizedProps,i[cs]=e,(r=i.nodeValue!==t)&&(n=Ei,n!==null))switch(n.tag){case 3:Xl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Xl(i.nodeValue,t,(n.mode&1)!==0)}r&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[cs]=e,e.stateNode=i}return Vn(e),null;case 13:if(Xt(Jt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Yt&&wi!==null&&e.mode&1&&!(e.flags&128))nx(),Wo(),e.flags|=98560,r=!1;else if(r=ql(e),i!==null&&i.dehydrated!==null){if(n===null){if(!r)throw Error(Re(318));if(r=e.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(Re(317));r[cs]=e}else Wo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Vn(e),r=!1}else $i!==null&&(Pd($i),$i=null),r=!0;if(!r)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Jt.current&1?_n===0&&(_n=3):f0())),e.updateQueue!==null&&(e.flags|=4),Vn(e),null);case 4:return qo(),Sd(n,e),n===null&&rl(e.stateNode.containerInfo),Vn(e),null;case 10:return Kp(e.type._context),Vn(e),null;case 17:return di(e.type)&&gu(),Vn(e),null;case 19:if(Xt(Jt),r=e.memoizedState,r===null)return Vn(e),null;if(i=(e.flags&128)!==0,o=r.rendering,o===null)if(i)ga(r,!1);else{if(_n!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=wu(n),o!==null){for(e.flags|=128,ga(r,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)r=t,n=i,r.flags&=14680066,o=r.alternate,o===null?(r.childLanes=0,r.lanes=n,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=o.childLanes,r.lanes=o.lanes,r.child=o.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=o.memoizedProps,r.memoizedState=o.memoizedState,r.updateQueue=o.updateQueue,r.type=o.type,n=o.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Bt(Jt,Jt.current&1|2),e.child}n=n.sibling}r.tail!==null&&cn()>$o&&(e.flags|=128,i=!0,ga(r,!1),e.lanes=4194304)}else{if(!i)if(n=wu(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),ga(r,!0),r.tail===null&&r.tailMode==="hidden"&&!o.alternate&&!Yt)return Vn(e),null}else 2*cn()-r.renderingStartTime>$o&&t!==1073741824&&(e.flags|=128,i=!0,ga(r,!1),e.lanes=4194304);r.isBackwards?(o.sibling=e.child,e.child=o):(t=r.last,t!==null?t.sibling=o:e.child=o,r.last=o)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=cn(),e.sibling=null,t=Jt.current,Bt(Jt,i?t&1|2:t&1),e):(Vn(e),null);case 22:case 23:return h0(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?_i&1073741824&&(Vn(e),e.subtreeFlags&6&&(e.flags|=8192)):Vn(e),null;case 24:return null;case 25:return null}throw Error(Re(156,e.tag))}function cS(n,e){switch(Xp(e),e.tag){case 1:return di(e.type)&&gu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return qo(),Xt(fi),Xt($n),e0(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return jp(e),null;case 13:if(Xt(Jt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Re(340));Wo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Xt(Jt),null;case 4:return qo(),null;case 10:return Kp(e.type._context),null;case 22:case 23:return h0(),null;case 24:return null;default:return null}}var Kl=!1,qn=!1,uS=typeof WeakSet=="function"?WeakSet:Set,qe=null;function Lo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){rn(n,e,i)}else t.current=null}function wd(n,e,t){try{t()}catch(i){rn(n,e,i)}}var $m=!1;function hS(n,e){if(od=fu,n=V1(),Vp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var s=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{t.nodeType,r.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,h=0,u=n,d=null;t:for(;;){for(var m;u!==t||s!==0&&u.nodeType!==3||(a=o+s),u!==r||i!==0&&u.nodeType!==3||(l=o+i),u.nodeType===3&&(o+=u.nodeValue.length),(m=u.firstChild)!==null;)d=u,u=m;for(;;){if(u===n)break t;if(d===t&&++c===s&&(a=o),d===r&&++h===i&&(l=o),(m=u.nextSibling)!==null)break;u=d,d=u.parentNode}u=m}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(ad={focusedElem:n,selectionRange:t},fu=!1,qe=e;qe!==null;)if(e=qe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,qe=n;else for(;qe!==null;){e=qe;try{var p=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(p!==null){var y=p.memoizedProps,v=p.memoizedState,f=e.stateNode,g=f.getSnapshotBeforeUpdate(e.elementType===e.type?y:qi(e.type,y),v);f.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Re(163))}}catch(M){rn(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,qe=n;break}qe=e.return}return p=$m,$m=!1,p}function Ya(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var s=i=i.next;do{if((s.tag&n)===n){var r=s.destroy;s.destroy=void 0,r!==void 0&&wd(e,t,r)}s=s.next}while(s!==i)}}function ju(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Ed(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function kx(n){var e=n.alternate;e!==null&&(n.alternate=null,kx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[cs],delete e[al],delete e[ud],delete e[YM],delete e[$M])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Bx(n){return n.tag===5||n.tag===3||n.tag===4}function Km(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Bx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Td(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=mu));else if(i!==4&&(n=n.child,n!==null))for(Td(n,e,t),n=n.sibling;n!==null;)Td(n,e,t),n=n.sibling}function bd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(bd(n,e,t),n=n.sibling;n!==null;)bd(n,e,t),n=n.sibling}var Un=null,Yi=!1;function Bs(n,e,t){for(t=t.child;t!==null;)Gx(n,e,t),t=t.sibling}function Gx(n,e,t){if(fs&&typeof fs.onCommitFiberUnmount=="function")try{fs.onCommitFiberUnmount(Xu,t)}catch{}switch(t.tag){case 5:qn||Lo(t,e);case 6:var i=Un,s=Yi;Un=null,Bs(n,e,t),Un=i,Yi=s,Un!==null&&(Yi?(n=Un,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):Un.removeChild(t.stateNode));break;case 18:Un!==null&&(Yi?(n=Un,t=t.stateNode,n.nodeType===8?Lh(n.parentNode,t):n.nodeType===1&&Lh(n,t),nl(n)):Lh(Un,t.stateNode));break;case 4:i=Un,s=Yi,Un=t.stateNode.containerInfo,Yi=!0,Bs(n,e,t),Un=i,Yi=s;break;case 0:case 11:case 14:case 15:if(!qn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){s=i=i.next;do{var r=s,o=r.destroy;r=r.tag,o!==void 0&&(r&2||r&4)&&wd(t,e,o),s=s.next}while(s!==i)}Bs(n,e,t);break;case 1:if(!qn&&(Lo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){rn(t,e,a)}Bs(n,e,t);break;case 21:Bs(n,e,t);break;case 22:t.mode&1?(qn=(i=qn)||t.memoizedState!==null,Bs(n,e,t),qn=i):Bs(n,e,t);break;default:Bs(n,e,t)}}function Zm(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new uS),e.forEach(function(i){var s=_S.bind(null,n,i);t.has(i)||(t.add(i),i.then(s,s))})}}function Hi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var s=t[i];try{var r=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Un=a.stateNode,Yi=!1;break e;case 3:Un=a.stateNode.containerInfo,Yi=!0;break e;case 4:Un=a.stateNode.containerInfo,Yi=!0;break e}a=a.return}if(Un===null)throw Error(Re(160));Gx(r,o,s),Un=null,Yi=!1;var l=s.alternate;l!==null&&(l.return=null),s.return=null}catch(c){rn(s,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Hx(e,n),e=e.sibling}function Hx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Hi(e,n),is(n),i&4){try{Ya(3,n,n.return),ju(3,n)}catch(y){rn(n,n.return,y)}try{Ya(5,n,n.return)}catch(y){rn(n,n.return,y)}}break;case 1:Hi(e,n),is(n),i&512&&t!==null&&Lo(t,t.return);break;case 5:if(Hi(e,n),is(n),i&512&&t!==null&&Lo(t,t.return),n.flags&32){var s=n.stateNode;try{Qa(s,"")}catch(y){rn(n,n.return,y)}}if(i&4&&(s=n.stateNode,s!=null)){var r=n.memoizedProps,o=t!==null?t.memoizedProps:r,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&r.type==="radio"&&r.name!=null&&u1(s,r),Zf(a,o);var c=Zf(a,r);for(o=0;o<l.length;o+=2){var h=l[o],u=l[o+1];h==="style"?m1(s,u):h==="dangerouslySetInnerHTML"?d1(s,u):h==="children"?Qa(s,u):Pp(s,h,u,c)}switch(a){case"input":Xf(s,r);break;case"textarea":h1(s,r);break;case"select":var d=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!r.multiple;var m=r.value;m!=null?Uo(s,!!r.multiple,m,!1):d!==!!r.multiple&&(r.defaultValue!=null?Uo(s,!!r.multiple,r.defaultValue,!0):Uo(s,!!r.multiple,r.multiple?[]:"",!1))}s[al]=r}catch(y){rn(n,n.return,y)}}break;case 6:if(Hi(e,n),is(n),i&4){if(n.stateNode===null)throw Error(Re(162));s=n.stateNode,r=n.memoizedProps;try{s.nodeValue=r}catch(y){rn(n,n.return,y)}}break;case 3:if(Hi(e,n),is(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{nl(e.containerInfo)}catch(y){rn(n,n.return,y)}break;case 4:Hi(e,n),is(n);break;case 13:Hi(e,n),is(n),s=n.child,s.flags&8192&&(r=s.memoizedState!==null,s.stateNode.isHidden=r,!r||s.alternate!==null&&s.alternate.memoizedState!==null||(c0=cn())),i&4&&Zm(n);break;case 22:if(h=t!==null&&t.memoizedState!==null,n.mode&1?(qn=(c=qn)||h,Hi(e,n),qn=c):Hi(e,n),is(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!h&&n.mode&1)for(qe=n,h=n.child;h!==null;){for(u=qe=h;qe!==null;){switch(d=qe,m=d.child,d.tag){case 0:case 11:case 14:case 15:Ya(4,d,d.return);break;case 1:Lo(d,d.return);var p=d.stateNode;if(typeof p.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,p.props=e.memoizedProps,p.state=e.memoizedState,p.componentWillUnmount()}catch(y){rn(i,t,y)}}break;case 5:Lo(d,d.return);break;case 22:if(d.memoizedState!==null){Qm(u);continue}}m!==null?(m.return=d,qe=m):Qm(u)}h=h.sibling}e:for(h=null,u=n;;){if(u.tag===5){if(h===null){h=u;try{s=u.stateNode,c?(r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"):(a=u.stateNode,l=u.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=p1("display",o))}catch(y){rn(n,n.return,y)}}}else if(u.tag===6){if(h===null)try{u.stateNode.nodeValue=c?"":u.memoizedProps}catch(y){rn(n,n.return,y)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===n)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===n)break e;for(;u.sibling===null;){if(u.return===null||u.return===n)break e;h===u&&(h=null),u=u.return}h===u&&(h=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:Hi(e,n),is(n),i&4&&Zm(n);break;case 21:break;default:Hi(e,n),is(n)}}function is(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Bx(t)){var i=t;break e}t=t.return}throw Error(Re(160))}switch(i.tag){case 5:var s=i.stateNode;i.flags&32&&(Qa(s,""),i.flags&=-33);var r=Km(n);bd(n,r,s);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Km(n);Td(n,a,o);break;default:throw Error(Re(161))}}catch(l){rn(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function fS(n,e,t){qe=n,Vx(n)}function Vx(n,e,t){for(var i=(n.mode&1)!==0;qe!==null;){var s=qe,r=s.child;if(s.tag===22&&i){var o=s.memoizedState!==null||Kl;if(!o){var a=s.alternate,l=a!==null&&a.memoizedState!==null||qn;a=Kl;var c=qn;if(Kl=o,(qn=l)&&!c)for(qe=s;qe!==null;)o=qe,l=o.child,o.tag===22&&o.memoizedState!==null?jm(s):l!==null?(l.return=o,qe=l):jm(s);for(;r!==null;)qe=r,Vx(r),r=r.sibling;qe=s,Kl=a,qn=c}Jm(n)}else s.subtreeFlags&8772&&r!==null?(r.return=s,qe=r):Jm(n)}}function Jm(n){for(;qe!==null;){var e=qe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:qn||ju(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!qn)if(t===null)i.componentDidMount();else{var s=e.elementType===e.type?t.memoizedProps:qi(e.type,t.memoizedProps);i.componentDidUpdate(s,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var r=e.updateQueue;r!==null&&Um(e,r,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Um(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var u=h.dehydrated;u!==null&&nl(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Re(163))}qn||e.flags&512&&Ed(e)}catch(d){rn(e,e.return,d)}}if(e===n){qe=null;break}if(t=e.sibling,t!==null){t.return=e.return,qe=t;break}qe=e.return}}function Qm(n){for(;qe!==null;){var e=qe;if(e===n){qe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,qe=t;break}qe=e.return}}function jm(n){for(;qe!==null;){var e=qe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{ju(4,e)}catch(l){rn(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var s=e.return;try{i.componentDidMount()}catch(l){rn(e,s,l)}}var r=e.return;try{Ed(e)}catch(l){rn(e,r,l)}break;case 5:var o=e.return;try{Ed(e)}catch(l){rn(e,o,l)}}}catch(l){rn(e,e.return,l)}if(e===n){qe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,qe=a;break}qe=e.return}}var dS=Math.ceil,bu=Os.ReactCurrentDispatcher,a0=Os.ReactCurrentOwner,Fi=Os.ReactCurrentBatchConfig,Mt=0,In=null,pn=null,Fn=0,_i=0,Do=vr(0),_n=0,dl=null,Vr=0,eh=0,l0=0,$a=null,li=null,c0=0,$o=1/0,Ts=null,Au=!1,Ad=null,cr=null,Zl=!1,tr=null,Ru=0,Ka=0,Rd=null,Zc=-1,Jc=0;function ti(){return Mt&6?cn():Zc!==-1?Zc:Zc=cn()}function ur(n){return n.mode&1?Mt&2&&Fn!==0?Fn&-Fn:ZM.transition!==null?(Jc===0&&(Jc=A1()),Jc):(n=Lt,n!==0||(n=window.event,n=n===void 0?16:N1(n.type)),n):1}function ji(n,e,t,i){if(50<Ka)throw Ka=0,Rd=null,Error(Re(185));El(n,t,i),(!(Mt&2)||n!==In)&&(n===In&&(!(Mt&2)&&(eh|=t),_n===4&&Qs(n,Fn)),pi(n,i),t===1&&Mt===0&&!(e.mode&1)&&($o=cn()+500,Zu&&xr()))}function pi(n,e){var t=n.callbackNode;Z_(n,e);var i=hu(n,n===In?Fn:0);if(i===0)t!==null&&lm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&lm(t),e===1)n.tag===0?KM(eg.bind(null,n)):j1(eg.bind(null,n)),XM(function(){!(Mt&6)&&xr()}),t=null;else{switch(R1(i)){case 1:t=Up;break;case 4:t=T1;break;case 16:t=uu;break;case 536870912:t=b1;break;default:t=uu}t=Jx(t,Wx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Wx(n,e){if(Zc=-1,Jc=0,Mt&6)throw Error(Re(327));var t=n.callbackNode;if(Bo()&&n.callbackNode!==t)return null;var i=hu(n,n===In?Fn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Cu(n,i);else{e=i;var s=Mt;Mt|=2;var r=qx();(In!==n||Fn!==e)&&(Ts=null,$o=cn()+500,zr(n,e));do try{gS();break}catch(a){Xx(n,a)}while(!0);$p(),bu.current=r,Mt=s,pn!==null?e=0:(In=null,Fn=0,e=_n)}if(e!==0){if(e===2&&(s=td(n),s!==0&&(i=s,e=Cd(n,s))),e===1)throw t=dl,zr(n,0),Qs(n,i),pi(n,cn()),t;if(e===6)Qs(n,i);else{if(s=n.current.alternate,!(i&30)&&!pS(s)&&(e=Cu(n,i),e===2&&(r=td(n),r!==0&&(i=r,e=Cd(n,r))),e===1))throw t=dl,zr(n,0),Qs(n,i),pi(n,cn()),t;switch(n.finishedWork=s,n.finishedLanes=i,e){case 0:case 1:throw Error(Re(345));case 2:Cr(n,li,Ts);break;case 3:if(Qs(n,i),(i&130023424)===i&&(e=c0+500-cn(),10<e)){if(hu(n,0)!==0)break;if(s=n.suspendedLanes,(s&i)!==i){ti(),n.pingedLanes|=n.suspendedLanes&s;break}n.timeoutHandle=cd(Cr.bind(null,n,li,Ts),e);break}Cr(n,li,Ts);break;case 4:if(Qs(n,i),(i&4194240)===i)break;for(e=n.eventTimes,s=-1;0<i;){var o=31-Qi(i);r=1<<o,o=e[o],o>s&&(s=o),i&=~r}if(i=s,i=cn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*dS(i/1960))-i,10<i){n.timeoutHandle=cd(Cr.bind(null,n,li,Ts),i);break}Cr(n,li,Ts);break;case 5:Cr(n,li,Ts);break;default:throw Error(Re(329))}}}return pi(n,cn()),n.callbackNode===t?Wx.bind(null,n):null}function Cd(n,e){var t=$a;return n.current.memoizedState.isDehydrated&&(zr(n,e).flags|=256),n=Cu(n,e),n!==2&&(e=li,li=t,e!==null&&Pd(e)),n}function Pd(n){li===null?li=n:li.push.apply(li,n)}function pS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var s=t[i],r=s.getSnapshot;s=s.value;try{if(!es(r(),s))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Qs(n,e){for(e&=~l0,e&=~eh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Qi(e),i=1<<t;n[t]=-1,e&=~i}}function eg(n){if(Mt&6)throw Error(Re(327));Bo();var e=hu(n,0);if(!(e&1))return pi(n,cn()),null;var t=Cu(n,e);if(n.tag!==0&&t===2){var i=td(n);i!==0&&(e=i,t=Cd(n,i))}if(t===1)throw t=dl,zr(n,0),Qs(n,e),pi(n,cn()),t;if(t===6)throw Error(Re(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Cr(n,li,Ts),pi(n,cn()),null}function u0(n,e){var t=Mt;Mt|=1;try{return n(e)}finally{Mt=t,Mt===0&&($o=cn()+500,Zu&&xr())}}function Wr(n){tr!==null&&tr.tag===0&&!(Mt&6)&&Bo();var e=Mt;Mt|=1;var t=Fi.transition,i=Lt;try{if(Fi.transition=null,Lt=1,n)return n()}finally{Lt=i,Fi.transition=t,Mt=e,!(Mt&6)&&xr()}}function h0(){_i=Do.current,Xt(Do)}function zr(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,WM(t)),pn!==null)for(t=pn.return;t!==null;){var i=t;switch(Xp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&gu();break;case 3:qo(),Xt(fi),Xt($n),e0();break;case 5:jp(i);break;case 4:qo();break;case 13:Xt(Jt);break;case 19:Xt(Jt);break;case 10:Kp(i.type._context);break;case 22:case 23:h0()}t=t.return}if(In=n,pn=n=hr(n.current,null),Fn=_i=e,_n=0,dl=null,l0=eh=Vr=0,li=$a=null,Lr!==null){for(e=0;e<Lr.length;e++)if(t=Lr[e],i=t.interleaved,i!==null){t.interleaved=null;var s=i.next,r=t.pending;if(r!==null){var o=r.next;r.next=s,i.next=o}t.pending=i}Lr=null}return n}function Xx(n,e){do{var t=pn;try{if($p(),Yc.current=Tu,Eu){for(var i=jt.memoizedState;i!==null;){var s=i.queue;s!==null&&(s.pending=null),i=i.next}Eu=!1}if(Hr=0,Pn=yn=jt=null,qa=!1,ul=0,a0.current=null,t===null||t.return===null){_n=1,dl=e,pn=null;break}e:{var r=n,o=t.return,a=t,l=e;if(e=Fn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=a,u=h.tag;if(!(h.mode&1)&&(u===0||u===11||u===15)){var d=h.alternate;d?(h.updateQueue=d.updateQueue,h.memoizedState=d.memoizedState,h.lanes=d.lanes):(h.updateQueue=null,h.memoizedState=null)}var m=Gm(o);if(m!==null){m.flags&=-257,Hm(m,o,a,r,e),m.mode&1&&Bm(r,c,e),e=m,l=c;var p=e.updateQueue;if(p===null){var y=new Set;y.add(l),e.updateQueue=y}else p.add(l);break e}else{if(!(e&1)){Bm(r,c,e),f0();break e}l=Error(Re(426))}}else if(Yt&&a.mode&1){var v=Gm(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Hm(v,o,a,r,e),qp(Yo(l,a));break e}}r=l=Yo(l,a),_n!==4&&(_n=2),$a===null?$a=[r]:$a.push(r),r=o;do{switch(r.tag){case 3:r.flags|=65536,e&=-e,r.lanes|=e;var f=Rx(r,l,e);Nm(r,f);break e;case 1:a=l;var g=r.type,x=r.stateNode;if(!(r.flags&128)&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(cr===null||!cr.has(x)))){r.flags|=65536,e&=-e,r.lanes|=e;var M=Cx(r,a,e);Nm(r,M);break e}}r=r.return}while(r!==null)}$x(t)}catch(E){e=E,pn===t&&t!==null&&(pn=t=t.return);continue}break}while(!0)}function qx(){var n=bu.current;return bu.current=Tu,n===null?Tu:n}function f0(){(_n===0||_n===3||_n===2)&&(_n=4),In===null||!(Vr&268435455)&&!(eh&268435455)||Qs(In,Fn)}function Cu(n,e){var t=Mt;Mt|=2;var i=qx();(In!==n||Fn!==e)&&(Ts=null,zr(n,e));do try{mS();break}catch(s){Xx(n,s)}while(!0);if($p(),Mt=t,bu.current=i,pn!==null)throw Error(Re(261));return In=null,Fn=0,_n}function mS(){for(;pn!==null;)Yx(pn)}function gS(){for(;pn!==null&&!G_();)Yx(pn)}function Yx(n){var e=Zx(n.alternate,n,_i);n.memoizedProps=n.pendingProps,e===null?$x(n):pn=e,a0.current=null}function $x(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=cS(t,e),t!==null){t.flags&=32767,pn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{_n=6,pn=null;return}}else if(t=lS(t,e,_i),t!==null){pn=t;return}if(e=e.sibling,e!==null){pn=e;return}pn=e=n}while(e!==null);_n===0&&(_n=5)}function Cr(n,e,t){var i=Lt,s=Fi.transition;try{Fi.transition=null,Lt=1,vS(n,e,t,i)}finally{Fi.transition=s,Lt=i}return null}function vS(n,e,t,i){do Bo();while(tr!==null);if(Mt&6)throw Error(Re(327));t=n.finishedWork;var s=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Re(177));n.callbackNode=null,n.callbackPriority=0;var r=t.lanes|t.childLanes;if(J_(n,r),n===In&&(pn=In=null,Fn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Zl||(Zl=!0,Jx(uu,function(){return Bo(),null})),r=(t.flags&15990)!==0,t.subtreeFlags&15990||r){r=Fi.transition,Fi.transition=null;var o=Lt;Lt=1;var a=Mt;Mt|=4,a0.current=null,hS(n,t),Hx(t,n),FM(ad),fu=!!od,ad=od=null,n.current=t,fS(t),H_(),Mt=a,Lt=o,Fi.transition=r}else n.current=t;if(Zl&&(Zl=!1,tr=n,Ru=s),r=n.pendingLanes,r===0&&(cr=null),X_(t.stateNode),pi(n,cn()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)s=e[t],i(s.value,{componentStack:s.stack,digest:s.digest});if(Au)throw Au=!1,n=Ad,Ad=null,n;return Ru&1&&n.tag!==0&&Bo(),r=n.pendingLanes,r&1?n===Rd?Ka++:(Ka=0,Rd=n):Ka=0,xr(),null}function Bo(){if(tr!==null){var n=R1(Ru),e=Fi.transition,t=Lt;try{if(Fi.transition=null,Lt=16>n?16:n,tr===null)var i=!1;else{if(n=tr,tr=null,Ru=0,Mt&6)throw Error(Re(331));var s=Mt;for(Mt|=4,qe=n.current;qe!==null;){var r=qe,o=r.child;if(qe.flags&16){var a=r.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(qe=c;qe!==null;){var h=qe;switch(h.tag){case 0:case 11:case 15:Ya(8,h,r)}var u=h.child;if(u!==null)u.return=h,qe=u;else for(;qe!==null;){h=qe;var d=h.sibling,m=h.return;if(kx(h),h===c){qe=null;break}if(d!==null){d.return=m,qe=d;break}qe=m}}}var p=r.alternate;if(p!==null){var y=p.child;if(y!==null){p.child=null;do{var v=y.sibling;y.sibling=null,y=v}while(y!==null)}}qe=r}}if(r.subtreeFlags&2064&&o!==null)o.return=r,qe=o;else e:for(;qe!==null;){if(r=qe,r.flags&2048)switch(r.tag){case 0:case 11:case 15:Ya(9,r,r.return)}var f=r.sibling;if(f!==null){f.return=r.return,qe=f;break e}qe=r.return}}var g=n.current;for(qe=g;qe!==null;){o=qe;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,qe=x;else e:for(o=g;qe!==null;){if(a=qe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:ju(9,a)}}catch(E){rn(a,a.return,E)}if(a===o){qe=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,qe=M;break e}qe=a.return}}if(Mt=s,xr(),fs&&typeof fs.onPostCommitFiberRoot=="function")try{fs.onPostCommitFiberRoot(Xu,n)}catch{}i=!0}return i}finally{Lt=t,Fi.transition=e}}return!1}function tg(n,e,t){e=Yo(t,e),e=Rx(n,e,1),n=lr(n,e,1),e=ti(),n!==null&&(El(n,1,e),pi(n,e))}function rn(n,e,t){if(n.tag===3)tg(n,n,t);else for(;e!==null;){if(e.tag===3){tg(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(cr===null||!cr.has(i))){n=Yo(t,n),n=Cx(e,n,1),e=lr(e,n,1),n=ti(),e!==null&&(El(e,1,n),pi(e,n));break}}e=e.return}}function xS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=ti(),n.pingedLanes|=n.suspendedLanes&t,In===n&&(Fn&t)===t&&(_n===4||_n===3&&(Fn&130023424)===Fn&&500>cn()-c0?zr(n,0):l0|=t),pi(n,e)}function Kx(n,e){e===0&&(n.mode&1?(e=Bl,Bl<<=1,!(Bl&130023424)&&(Bl=4194304)):e=1);var t=ti();n=zs(n,e),n!==null&&(El(n,e,t),pi(n,t))}function yS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Kx(n,t)}function _S(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,s=n.memoizedState;s!==null&&(t=s.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Re(314))}i!==null&&i.delete(e),Kx(n,t)}var Zx;Zx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||fi.current)ui=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return ui=!1,aS(n,e,t);ui=!!(n.flags&131072)}else ui=!1,Yt&&e.flags&1048576&&ex(e,yu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Kc(n,e),n=e.pendingProps;var s=Vo(e,$n.current);ko(e,t),s=n0(null,e,i,n,s,t);var r=i0();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,di(i)?(r=!0,vu(e)):r=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,Jp(e),s.updater=Qu,e.stateNode=s,s._reactInternals=e,gd(e,i,n,t),e=yd(null,e,i,!0,r,t)):(e.tag=0,Yt&&r&&Wp(e),jn(null,e,s,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Kc(n,e),n=e.pendingProps,s=i._init,i=s(i._payload),e.type=i,s=e.tag=SS(i),n=qi(i,n),s){case 0:e=xd(null,e,i,n,t);break e;case 1:e=Xm(null,e,i,n,t);break e;case 11:e=Vm(null,e,i,n,t);break e;case 14:e=Wm(null,e,i,qi(i.type,n),t);break e}throw Error(Re(306,i,""))}return e;case 0:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:qi(i,s),xd(n,e,i,s,t);case 1:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:qi(i,s),Xm(n,e,i,s,t);case 3:e:{if(Dx(e),n===null)throw Error(Re(387));i=e.pendingProps,r=e.memoizedState,s=r.element,ox(n,e),Su(e,i,null,t);var o=e.memoizedState;if(i=o.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=r,e.memoizedState=r,e.flags&256){s=Yo(Error(Re(423)),e),e=qm(n,e,i,t,s);break e}else if(i!==s){s=Yo(Error(Re(424)),e),e=qm(n,e,i,t,s);break e}else for(wi=ar(e.stateNode.containerInfo.firstChild),Ei=e,Yt=!0,$i=null,t=sx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Wo(),i===s){e=Fs(n,e,t);break e}jn(n,e,i,t)}e=e.child}return e;case 5:return ax(e),n===null&&dd(e),i=e.type,s=e.pendingProps,r=n!==null?n.memoizedProps:null,o=s.children,ld(i,s)?o=null:r!==null&&ld(i,r)&&(e.flags|=32),Lx(n,e),jn(n,e,o,t),e.child;case 6:return n===null&&dd(e),null;case 13:return Nx(n,e,t);case 4:return Qp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Xo(e,null,i,t):jn(n,e,i,t),e.child;case 11:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:qi(i,s),Vm(n,e,i,s,t);case 7:return jn(n,e,e.pendingProps,t),e.child;case 8:return jn(n,e,e.pendingProps.children,t),e.child;case 12:return jn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,s=e.pendingProps,r=e.memoizedProps,o=s.value,Bt(_u,i._currentValue),i._currentValue=o,r!==null)if(es(r.value,o)){if(r.children===s.children&&!fi.current){e=Fs(n,e,t);break e}}else for(r=e.child,r!==null&&(r.return=e);r!==null;){var a=r.dependencies;if(a!==null){o=r.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(r.tag===1){l=Ps(-1,t&-t),l.tag=2;var c=r.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}r.lanes|=t,l=r.alternate,l!==null&&(l.lanes|=t),pd(r.return,t,e),a.lanes|=t;break}l=l.next}}else if(r.tag===10)o=r.type===e.type?null:r.child;else if(r.tag===18){if(o=r.return,o===null)throw Error(Re(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),pd(o,t,e),o=r.sibling}else o=r.child;if(o!==null)o.return=r;else for(o=r;o!==null;){if(o===e){o=null;break}if(r=o.sibling,r!==null){r.return=o.return,o=r;break}o=o.return}r=o}jn(n,e,s.children,t),e=e.child}return e;case 9:return s=e.type,i=e.pendingProps.children,ko(e,t),s=Oi(s),i=i(s),e.flags|=1,jn(n,e,i,t),e.child;case 14:return i=e.type,s=qi(i,e.pendingProps),s=qi(i.type,s),Wm(n,e,i,s,t);case 15:return Px(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:qi(i,s),Kc(n,e),e.tag=1,di(i)?(n=!0,vu(e)):n=!1,ko(e,t),Ax(e,i,s),gd(e,i,s,t),yd(null,e,i,!0,n,t);case 19:return Ux(n,e,t);case 22:return Ix(n,e,t)}throw Error(Re(156,e.tag))};function Jx(n,e){return E1(n,e)}function MS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function zi(n,e,t,i){return new MS(n,e,t,i)}function d0(n){return n=n.prototype,!(!n||!n.isReactComponent)}function SS(n){if(typeof n=="function")return d0(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Lp)return 11;if(n===Dp)return 14}return 2}function hr(n,e){var t=n.alternate;return t===null?(t=zi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Qc(n,e,t,i,s,r){var o=2;if(i=n,typeof n=="function")d0(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case wo:return Fr(t.children,s,r,e);case Ip:o=8,s|=8;break;case Bf:return n=zi(12,t,e,s|2),n.elementType=Bf,n.lanes=r,n;case Gf:return n=zi(13,t,e,s),n.elementType=Gf,n.lanes=r,n;case Hf:return n=zi(19,t,e,s),n.elementType=Hf,n.lanes=r,n;case a1:return th(t,s,r,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case r1:o=10;break e;case o1:o=9;break e;case Lp:o=11;break e;case Dp:o=14;break e;case $s:o=16,i=null;break e}throw Error(Re(130,n==null?n:typeof n,""))}return e=zi(o,t,e,s),e.elementType=n,e.type=i,e.lanes=r,e}function Fr(n,e,t,i){return n=zi(7,n,i,e),n.lanes=t,n}function th(n,e,t,i){return n=zi(22,n,i,e),n.elementType=a1,n.lanes=t,n.stateNode={isHidden:!1},n}function Bh(n,e,t){return n=zi(6,n,null,e),n.lanes=t,n}function Gh(n,e,t){return e=zi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function wS(n,e,t,i,s){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Mh(0),this.expirationTimes=Mh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mh(0),this.identifierPrefix=i,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function p0(n,e,t,i,s,r,o,a,l){return n=new wS(n,e,t,a,l),e===1?(e=1,r===!0&&(e|=8)):e=0,r=zi(3,null,null,e),n.current=r,r.stateNode=n,r.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Jp(r),n}function ES(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:So,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Qx(n){if(!n)return pr;n=n._reactInternals;e:{if($r(n)!==n||n.tag!==1)throw Error(Re(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(di(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Re(171))}if(n.tag===1){var t=n.type;if(di(t))return Q1(n,t,e)}return e}function jx(n,e,t,i,s,r,o,a,l){return n=p0(t,i,!0,n,s,r,o,a,l),n.context=Qx(null),t=n.current,i=ti(),s=ur(t),r=Ps(i,s),r.callback=e??null,lr(t,r,s),n.current.lanes=s,El(n,s,i),pi(n,i),n}function nh(n,e,t,i){var s=e.current,r=ti(),o=ur(s);return t=Qx(t),e.context===null?e.context=t:e.pendingContext=t,e=Ps(r,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=lr(s,e,o),n!==null&&(ji(n,s,o,r),qc(n,s,o)),o}function Pu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function ng(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function m0(n,e){ng(n,e),(n=n.alternate)&&ng(n,e)}function TS(){return null}var ey=typeof reportError=="function"?reportError:function(n){console.error(n)};function g0(n){this._internalRoot=n}ih.prototype.render=g0.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Re(409));nh(n,e,null,null)};ih.prototype.unmount=g0.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Wr(function(){nh(null,n,null,null)}),e[Us]=null}};function ih(n){this._internalRoot=n}ih.prototype.unstable_scheduleHydration=function(n){if(n){var e=I1();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Js.length&&e!==0&&e<Js[t].priority;t++);Js.splice(t,0,n),t===0&&D1(n)}};function v0(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function sh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function ig(){}function bS(n,e,t,i,s){if(s){if(typeof i=="function"){var r=i;i=function(){var c=Pu(o);r.call(c)}}var o=jx(e,i,n,0,null,!1,!1,"",ig);return n._reactRootContainer=o,n[Us]=o.current,rl(n.nodeType===8?n.parentNode:n),Wr(),o}for(;s=n.lastChild;)n.removeChild(s);if(typeof i=="function"){var a=i;i=function(){var c=Pu(l);a.call(c)}}var l=p0(n,0,!1,null,null,!1,!1,"",ig);return n._reactRootContainer=l,n[Us]=l.current,rl(n.nodeType===8?n.parentNode:n),Wr(function(){nh(e,l,t,i)}),l}function rh(n,e,t,i,s){var r=t._reactRootContainer;if(r){var o=r;if(typeof s=="function"){var a=s;s=function(){var l=Pu(o);a.call(l)}}nh(e,o,n,s)}else o=bS(t,e,n,s,i);return Pu(o)}C1=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Na(e.pendingLanes);t!==0&&(zp(e,t|1),pi(e,cn()),!(Mt&6)&&($o=cn()+500,xr()))}break;case 13:Wr(function(){var i=zs(n,1);if(i!==null){var s=ti();ji(i,n,1,s)}}),m0(n,1)}};Fp=function(n){if(n.tag===13){var e=zs(n,134217728);if(e!==null){var t=ti();ji(e,n,134217728,t)}m0(n,134217728)}};P1=function(n){if(n.tag===13){var e=ur(n),t=zs(n,e);if(t!==null){var i=ti();ji(t,n,e,i)}m0(n,e)}};I1=function(){return Lt};L1=function(n,e){var t=Lt;try{return Lt=n,e()}finally{Lt=t}};Qf=function(n,e,t){switch(e){case"input":if(Xf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var s=Ku(i);if(!s)throw Error(Re(90));c1(i),Xf(i,s)}}}break;case"textarea":h1(n,t);break;case"select":e=t.value,e!=null&&Uo(n,!!t.multiple,e,!1)}};x1=u0;y1=Wr;var AS={usingClientEntryPoint:!1,Events:[bl,Ao,Ku,g1,v1,u0]},va={findFiberByHostInstance:Ir,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},RS={bundleType:va.bundleType,version:va.version,rendererPackageName:va.rendererPackageName,rendererConfig:va.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Os.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=S1(n),n===null?null:n.stateNode},findFiberByHostInstance:va.findFiberByHostInstance||TS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Jl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jl.isDisabled&&Jl.supportsFiber)try{Xu=Jl.inject(RS),fs=Jl}catch{}}bi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=AS;bi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v0(e))throw Error(Re(200));return ES(n,e,null,t)};bi.createRoot=function(n,e){if(!v0(n))throw Error(Re(299));var t=!1,i="",s=ey;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=p0(n,1,!1,null,null,t,!1,i,s),n[Us]=e.current,rl(n.nodeType===8?n.parentNode:n),new g0(e)};bi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Re(188)):(n=Object.keys(n).join(","),Error(Re(268,n)));return n=S1(e),n=n===null?null:n.stateNode,n};bi.flushSync=function(n){return Wr(n)};bi.hydrate=function(n,e,t){if(!sh(e))throw Error(Re(200));return rh(null,n,e,!0,t)};bi.hydrateRoot=function(n,e,t){if(!v0(n))throw Error(Re(405));var i=t!=null&&t.hydratedSources||null,s=!1,r="",o=ey;if(t!=null&&(t.unstable_strictMode===!0&&(s=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=jx(e,null,n,1,t??null,s,!1,r,o),n[Us]=e.current,rl(n),i)for(n=0;n<i.length;n++)t=i[n],s=t._getVersion,s=s(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,s]:e.mutableSourceEagerHydrationData.push(t,s);return new ih(e)};bi.render=function(n,e,t){if(!sh(e))throw Error(Re(200));return rh(null,n,e,!1,t)};bi.unmountComponentAtNode=function(n){if(!sh(n))throw Error(Re(40));return n._reactRootContainer?(Wr(function(){rh(null,null,n,!1,function(){n._reactRootContainer=null,n[Us]=null})}),!0):!1};bi.unstable_batchedUpdates=u0;bi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!sh(t))throw Error(Re(200));if(n==null||n._reactInternals===void 0)throw Error(Re(38));return rh(n,e,t,!1,i)};bi.version="18.3.1-next-f1338f8080-20240426";function ty(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ty)}catch(n){console.error(n)}}ty(),t1.exports=bi;var CS=t1.exports,ny,sg=CS;ny=sg.createRoot,sg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const x0="187",PS=0,rg=1,IS=2,jc=1,iy=2,za=3,Xr=0,On=1,mn=2,Or=0,Za=1,un=2,og=3,ag=4,LS=5,Mo=100,DS=101,NS=102,US=103,zS=104,FS=200,OS=201,kS=202,BS=203,sy=204,ry=205,GS=206,HS=207,VS=208,WS=209,XS=210,qS=211,YS=212,$S=213,KS=214,Id=0,Ld=1,Dd=2,pl=3,Nd=4,Ud=5,zd=6,Fd=7,oh=0,ZS=1,JS=2,Is=0,y0=1,_0=2,M0=3,ah=4,S0=5,w0=6,E0=7,oy=300,Ko=301,ml=302,Hh=303,Vh=304,gl=1e3,Cs=1001,Od=1002,zn=1003,QS=1004,Ql=1005,hi=1006,Wh=1007,nr=1008,Mi=1009,ay=1010,ly=1011,vl=1012,T0=1013,ms=1014,Ki=1015,ni=1016,b0=1017,A0=1018,Zo=1020,cy=35902,uy=35899,hy=1021,fy=1022,hs=1023,mr=1026,ir=1027,R0=1028,C0=1029,qr=1030,P0=1031,I0=1033,eu=33776,tu=33777,nu=33778,iu=33779,kd=35840,Bd=35841,Gd=35842,Hd=35843,Vd=36196,Wd=37492,Xd=37496,qd=37488,Yd=37489,Iu=37490,$d=37491,Kd=37808,Zd=37809,Jd=37810,Qd=37811,jd=37812,ep=37813,tp=37814,np=37815,ip=37816,sp=37817,rp=37818,op=37819,ap=37820,lp=37821,cp=36492,up=36494,hp=36495,fp=36283,dp=36284,Lu=36285,pp=36286,jS=3200,Jo=0,e2=1,js="",ei="srgb",Du="srgb-linear",Nu="linear",Rt="srgb",Xh=7680,t2=519,n2=512,i2=513,s2=514,dy=515,r2=516,o2=517,py=518,my=519,gy=35044,kr=35048,lg="300 es",Zi=2e3,xl=2001;function a2(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Uu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function l2(){const n=Uu("canvas");return n.style.display="block",n}const cg={};function zu(...n){const e="THREE."+n.shift();console.log(e,...n)}function vy(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function st(...n){n=vy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Tt(...n){n=vy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function su(...n){const e=n.join(" ");e in cg||(cg[e]=!0,st(...n))}function c2(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const u2={[Id]:Id,[Dd]:zd,[Nd]:Nd,[pl]:Ud,[Ld]:Ld,[zd]:Dd,[Fd]:Fd,[Ud]:pl};class Kr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qh=Math.PI/180,Fu=180/Math.PI;function Zr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]).toLowerCase()}function gt(n,e,t){return Math.max(e,Math.min(t,n))}function h2(n,e){return(n%e+e)%e}function Yh(n,e,t){return(1-t)*n+t*e}function f2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xy(n,e){if(e.constructor===Float32Array)return n;const t=lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function yy(n,e){if(e.constructor===Float32Array)return n;const t=lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const X0=class X0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};X0.prototype.isVector2=!0;let Ve=X0;class gs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],m=r[o+1],p=r[o+2],y=r[o+3];if(u!==y||l!==d||c!==m||h!==p){let v=l*d+c*m+h*p+u*y;v<0&&(d=-d,m=-m,p=-p,y=-y,v=-v);let f=1-a;if(v<.9995){const g=Math.acos(v),x=Math.sin(g);f=Math.sin(f*g)/x,a=Math.sin(a*g)/x,l=l*f+d*a,c=c*f+m*a,h=h*f+p*a,u=u*f+y*a}else{l=l*f+d*a,c=c*f+m*a,h=h*f+p*a,u=u*f+y*a;const g=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=g,c*=g,h*=g,u*=g}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],m=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*m-c*d,e[t+1]=l*p+h*d+c*u-a*m,e[t+2]=c*p+h*m+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),m=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*m*p,this._y=c*m*u-d*h*p,this._z=c*h*p+d*m*u,this._w=c*h*u-d*m*p;break;case"YXZ":this._x=d*h*u+c*m*p,this._y=c*m*u-d*h*p,this._z=c*h*p-d*m*u,this._w=c*h*u+d*m*p;break;case"ZXY":this._x=d*h*u-c*m*p,this._y=c*m*u+d*h*p,this._z=c*h*p+d*m*u,this._w=c*h*u-d*m*p;break;case"ZYX":this._x=d*h*u-c*m*p,this._y=c*m*u+d*h*p,this._z=c*h*p-d*m*u,this._w=c*h*u+d*m*p;break;case"YZX":this._x=d*h*u+c*m*p,this._y=c*m*u+d*h*p,this._z=c*h*p-d*m*u,this._w=c*h*u-d*m*p;break;case"XZY":this._x=d*h*u-c*m*p,this._y=c*m*u-d*h*p,this._z=c*h*p+d*m*u,this._w=c*h*u+d*m*p;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>u){const m=2*Math.sqrt(1+i-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){const m=2*Math.sqrt(1+a-i-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const q0=class q0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ug.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ug.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $h.copy(this).projectOnVector(e),this.sub($h)}reflect(e){return this.sub($h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};q0.prototype.isVector3=!0;let G=q0;const $h=new G,ug=new gs,Y0=class Y0{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],m=i[5],p=i[8],y=s[0],v=s[3],f=s[6],g=s[1],x=s[4],M=s[7],E=s[2],w=s[5],_=s[8];return r[0]=o*y+a*g+l*E,r[3]=o*v+a*x+l*w,r[6]=o*f+a*M+l*_,r[1]=c*y+h*g+u*E,r[4]=c*v+h*x+u*w,r[7]=c*f+h*M+u*_,r[2]=d*y+m*g+p*E,r[5]=d*v+m*x+p*w,r[8]=d*f+m*M+p*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,m=c*r-o*l,p=t*u+i*d+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/p;return e[0]=u*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=m*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return su("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kh.makeScale(e,t)),this}rotate(e){return su("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kh.makeRotation(-e)),this}translate(e,t){return su("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Y0.prototype.isMatrix3=!0;let ot=Y0;const Kh=new ot,hg=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fg=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d2(){const n={enabled:!0,workingColorSpace:Du,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rt&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=Go(s.r),s.g=Go(s.g),s.b=Go(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===js?Nu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Du]:{primaries:e,whitePoint:i,transfer:Nu,toXYZ:hg,fromXYZ:fg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:e,whitePoint:i,transfer:Rt,toXYZ:hg,fromXYZ:fg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),n}const mt=d2();function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Go(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let to;class p2{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{to===void 0&&(to=Uu("canvas")),to.width=e.width,to.height=e.height;const s=to.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=to}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Uu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ls(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ls(t[i]/255)*255):t[i]=Ls(t[i]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let m2=0;class L0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:m2++}),this.uuid=Zr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zh(s[o].image)):r.push(Zh(s[o]))}else r=Zh(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Zh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?p2.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}let g2=0;const Jh=new G;class Yn extends Kr{constructor(e=Yn.DEFAULT_IMAGE,t=Yn.DEFAULT_MAPPING,i=Cs,s=Cs,r=hi,o=nr,a=hs,l=Mi,c=Yn.DEFAULT_ANISOTROPY,h=js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g2++}),this.uuid=Zr(),this.name="",this.source=new L0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jh).x}get height(){return this.source.getSize(Jh).y}get depth(){return this.source.getSize(Jh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gl:e.x=e.x-Math.floor(e.x);break;case Cs:e.x=e.x<0?0:1;break;case Od:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gl:e.y=e.y-Math.floor(e.y);break;case Cs:e.y=e.y<0?0:1;break;case Od:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=oy;Yn.DEFAULT_ANISOTROPY=1;const $0=class $0{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],p=l[9],y=l[2],v=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+v)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,M=(m+1)/2,E=(f+1)/2,w=(h+d)/4,_=(u+y)/4,S=(p+v)/4;return x>M&&x>E?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=w/i,r=_/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=_/r,s=S/r),this.set(i,s,r,t),this}let g=Math.sqrt((v-p)*(v-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(v-p)/g,this.y=(u-y)/g,this.z=(d-h)/g,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$0.prototype.isVector4=!0;let Qt=$0;class v2 extends Kr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Yn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new L0(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends v2{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class _y extends Yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class x2 extends Yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Vu=class Vu{constructor(e,t,i,s,r,o,a,l,c,h,u,d,m,p,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,m,p,y,v)}set(e,t,i,s,r,o,a,l,c,h,u,d,m,p,y,v){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=p,f[11]=y,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/no.setFromMatrixColumn(e,0).length(),r=1/no.setFromMatrixColumn(e,1).length(),o=1/no.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,m=o*u,p=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+p*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=p+m*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,m=l*u,p=c*h,y=c*u;t[0]=d+y*a,t[4]=p*a-m,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-p,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,m=l*u,p=c*h,y=c*u;t[0]=d-y*a,t[4]=-o*u,t[8]=p+m*a,t[1]=m+p*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,m=o*u,p=a*h,y=a*u;t[0]=l*h,t[4]=p*c-m,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=m*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,m=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=y-d*u,t[8]=p*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*u+p,t[10]=d-y*u}else if(e.order==="XZY"){const d=o*l,m=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=o*h,t[9]=m*u-p,t[2]=p*u-m,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y2,e,_2)}lookAt(e,t,i){const s=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Gs.crossVectors(i,gi),Gs.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Gs.crossVectors(i,gi)),Gs.normalize(),jl.crossVectors(gi,Gs),s[0]=Gs.x,s[4]=jl.x,s[8]=gi.x,s[1]=Gs.y,s[5]=jl.y,s[9]=gi.y,s[2]=Gs.z,s[6]=jl.z,s[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],m=i[13],p=i[2],y=i[6],v=i[10],f=i[14],g=i[3],x=i[7],M=i[11],E=i[15],w=s[0],_=s[4],S=s[8],R=s[12],T=s[1],D=s[5],k=s[9],L=s[13],C=s[2],V=s[6],O=s[10],P=s[14],W=s[3],I=s[7],z=s[11],F=s[15];return r[0]=o*w+a*T+l*C+c*W,r[4]=o*_+a*D+l*V+c*I,r[8]=o*S+a*k+l*O+c*z,r[12]=o*R+a*L+l*P+c*F,r[1]=h*w+u*T+d*C+m*W,r[5]=h*_+u*D+d*V+m*I,r[9]=h*S+u*k+d*O+m*z,r[13]=h*R+u*L+d*P+m*F,r[2]=p*w+y*T+v*C+f*W,r[6]=p*_+y*D+v*V+f*I,r[10]=p*S+y*k+v*O+f*z,r[14]=p*R+y*L+v*P+f*F,r[3]=g*w+x*T+M*C+E*W,r[7]=g*_+x*D+M*V+E*I,r[11]=g*S+x*k+M*O+E*z,r[15]=g*R+x*L+M*P+E*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],m=e[14],p=e[3],y=e[7],v=e[11],f=e[15],g=l*m-c*d,x=a*m-c*u,M=a*d-l*u,E=o*m-c*h,w=o*d-l*h,_=o*u-a*h;return t*(y*g-v*x+f*M)-i*(p*g-v*E+f*w)+s*(p*x-y*E+f*_)-r*(p*M-y*w+v*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],m=e[11],p=e[12],y=e[13],v=e[14],f=e[15],g=t*a-i*o,x=t*l-s*o,M=t*c-r*o,E=i*l-s*a,w=i*c-r*a,_=s*c-r*l,S=h*y-u*p,R=h*v-d*p,T=h*f-m*p,D=u*v-d*y,k=u*f-m*y,L=d*f-m*v,C=g*L-x*k+M*D+E*T-w*R+_*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/C;return e[0]=(a*L-l*k+c*D)*V,e[1]=(s*k-i*L-r*D)*V,e[2]=(y*_-v*w+f*E)*V,e[3]=(d*w-u*_-m*E)*V,e[4]=(l*T-o*L-c*R)*V,e[5]=(t*L-s*T+r*R)*V,e[6]=(v*M-p*_-f*x)*V,e[7]=(h*_-d*M+m*x)*V,e[8]=(o*k-a*T+c*S)*V,e[9]=(i*T-t*k-r*S)*V,e[10]=(p*w-y*M+f*g)*V,e[11]=(u*M-h*w-m*g)*V,e[12]=(a*R-o*D-l*S)*V,e[13]=(t*D-i*R+s*S)*V,e[14]=(y*x-p*E-v*g)*V,e[15]=(h*E-u*x+d*g)*V,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,m=r*h,p=r*u,y=o*h,v=o*u,f=a*u,g=l*c,x=l*h,M=l*u,E=i.x,w=i.y,_=i.z;return s[0]=(1-(y+f))*E,s[1]=(m+M)*E,s[2]=(p-x)*E,s[3]=0,s[4]=(m-M)*w,s[5]=(1-(d+f))*w,s[6]=(v+g)*w,s[7]=0,s[8]=(p+x)*_,s[9]=(v-g)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=no.set(s[0],s[1],s[2]).length();const a=no.set(s[4],s[5],s[6]).length(),l=no.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Vi.copy(this);const c=1/o,h=1/a,u=1/l;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=h,Vi.elements[5]*=h,Vi.elements[6]*=h,Vi.elements[8]*=u,Vi.elements[9]*=u,Vi.elements[10]*=u,t.setFromRotationMatrix(Vi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Zi,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),m=(i+s)/(i-s);let p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===Zi)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===xl)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Zi,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),m=-(i+s)/(i-s);let p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===Zi)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===xl)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Vu.prototype.isMatrix4=!0;let St=Vu;const no=new G,Vi=new St,y2=new G(0,0,0),_2=new G(1,1,1),Gs=new G,jl=new G,gi=new G,dg=new St,pg=new gs;class Bi{constructor(e=0,t=0,i=0,s=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pg.setFromEuler(this),this.setFromQuaternion(pg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class My{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let M2=0;const mg=new G,io=new gs,_s=new St,ec=new G,xa=new G,S2=new G,w2=new gs,gg=new G(1,0,0),vg=new G(0,1,0),xg=new G(0,0,1),yg={type:"added"},E2={type:"removed"},so={type:"childadded",child:null},Qh={type:"childremoved",child:null};class an extends Kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M2++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=an.DEFAULT_UP.clone();const e=new G,t=new Bi,i=new gs,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new ot}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=an.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new My,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return io.setFromAxisAngle(e,t),this.quaternion.multiply(io),this}rotateOnWorldAxis(e,t){return io.setFromAxisAngle(e,t),this.quaternion.premultiply(io),this}rotateX(e){return this.rotateOnAxis(gg,e)}rotateY(e){return this.rotateOnAxis(vg,e)}rotateZ(e){return this.rotateOnAxis(xg,e)}translateOnAxis(e,t){return mg.copy(e).applyQuaternion(this.quaternion),this.position.add(mg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gg,e)}translateY(e){return this.translateOnAxis(vg,e)}translateZ(e){return this.translateOnAxis(xg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ec.copy(e):ec.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(xa,ec,this.up):_s.lookAt(ec,xa,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),io.setFromRotationMatrix(_s),this.quaternion.premultiply(io.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yg),so.child=e,this.dispatchEvent(so),so.child=null):Tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(E2),Qh.child=e,this.dispatchEvent(Qh),Qh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_s.multiply(e.parent.matrixWorld)),e.applyMatrix4(_s),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yg),so.child=e,this.dispatchEvent(so),so.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,S2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,w2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}an.DEFAULT_UP=new G(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class on extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}}const T2={type:"move"};class jh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const v=t.getJointPose(y,i),f=this._getHandJoint(c,y);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,p=.005;c.inputState.pinching&&d>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new on;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Sy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hs={h:0,s:0,l:0},tc={h:0,s:0,l:0};function ef(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class We{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=h2(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ef(o,r,e+1/3),this.g=ef(o,r,e),this.b=ef(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=ei){function i(r){r!==void 0&&parseFloat(r)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){const i=Sy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=Go(e.r),this.g=Go(e.g),this.b=Go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return mt.workingToColorSpace(Xn.copy(this),e),Math.round(gt(Xn.r*255,0,255))*65536+Math.round(gt(Xn.g*255,0,255))*256+Math.round(gt(Xn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Xn.copy(this),t);const i=Xn.r,s=Xn.g,r=Xn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=ei){mt.workingToColorSpace(Xn.copy(this),e);const t=Xn.r,i=Xn.g,s=Xn.b;return e!==ei?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Hs),this.setHSL(Hs.h+e,Hs.s+t,Hs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hs),e.getHSL(tc);const i=Yh(Hs.h,tc.h,t),s=Yh(Hs.s,tc.s,t),r=Yh(Hs.l,tc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new We;We.NAMES=Sy;class D0{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new D0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class N0 extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Wi=new G,Ms=new G,tf=new G,Ss=new G,ro=new G,oo=new G,_g=new G,nf=new G,sf=new G,rf=new G,of=new Qt,af=new Qt,lf=new Qt;class Ni{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Wi.subVectors(e,t),s.cross(Wi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Wi.subVectors(s,t),Ms.subVectors(i,t),tf.subVectors(e,t);const o=Wi.dot(Wi),a=Wi.dot(Ms),l=Wi.dot(tf),c=Ms.dot(Ms),h=Ms.dot(tf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,m=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-m-p,p,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ss.x),l.addScaledVector(o,Ss.y),l.addScaledVector(a,Ss.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return of.setScalar(0),af.setScalar(0),lf.setScalar(0),of.fromBufferAttribute(e,t),af.fromBufferAttribute(e,i),lf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(of,r.x),o.addScaledVector(af,r.y),o.addScaledVector(lf,r.z),o}static isFrontFacing(e,t,i,s){return Wi.subVectors(i,t),Ms.subVectors(e,t),Wi.cross(Ms).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Ms.subVectors(this.a,this.b),Wi.cross(Ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Ni.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;ro.subVectors(s,i),oo.subVectors(r,i),nf.subVectors(e,i);const l=ro.dot(nf),c=oo.dot(nf);if(l<=0&&c<=0)return t.copy(i);sf.subVectors(e,s);const h=ro.dot(sf),u=oo.dot(sf);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(ro,o);rf.subVectors(e,r);const m=ro.dot(rf),p=oo.dot(rf);if(p>=0&&m<=p)return t.copy(r);const y=m*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(oo,a);const v=h*p-m*u;if(v<=0&&u-h>=0&&m-p>=0)return _g.subVectors(r,s),a=(u-h)/(u-h+(m-p)),t.copy(s).addScaledVector(_g,a);const f=1/(v+y+d);return o=y*f,a=d*f,t.copy(i).addScaledVector(ro,o).addScaledVector(oo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class yr{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xi):Xi.fromBufferAttribute(r,o),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nc.copy(i.boundingBox)),nc.applyMatrix4(e.matrixWorld),this.union(nc)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),ic.subVectors(this.max,ya),ao.subVectors(e.a,ya),lo.subVectors(e.b,ya),co.subVectors(e.c,ya),Vs.subVectors(lo,ao),Ws.subVectors(co,lo),Mr.subVectors(ao,co);let t=[0,-Vs.z,Vs.y,0,-Ws.z,Ws.y,0,-Mr.z,Mr.y,Vs.z,0,-Vs.x,Ws.z,0,-Ws.x,Mr.z,0,-Mr.x,-Vs.y,Vs.x,0,-Ws.y,Ws.x,0,-Mr.y,Mr.x,0];return!cf(t,ao,lo,co,ic)||(t=[1,0,0,0,1,0,0,0,1],!cf(t,ao,lo,co,ic))?!1:(sc.crossVectors(Vs,Ws),t=[sc.x,sc.y,sc.z],cf(t,ao,lo,co,ic))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ws),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ws=[new G,new G,new G,new G,new G,new G,new G,new G],Xi=new G,nc=new yr,ao=new G,lo=new G,co=new G,Vs=new G,Ws=new G,Mr=new G,ya=new G,ic=new G,sc=new G,Sr=new G;function cf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Sr.fromArray(n,r);const a=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),l=e.dot(Sr),c=t.dot(Sr),h=i.dot(Sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const fn=new G,rc=new Ve;let b2=0;class $t extends Kr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gy,this.updateRanges=[],this.gpuType=Ki,this.version=0,this._normalizationScale=e!==void 0?lh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix3(e),this.setXY(t,rc.x,rc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xy(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):yy(e,this.array)}}class wy extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ey extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ct extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}}const A2=new yr,_a=new G,uf=new G;class sa{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):A2.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);const t=_a.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(_a,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(uf)),this.expandByPoint(_a.copy(e.center).sub(uf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let R2=0;const Pi=new St,hf=new an,uo=new G,vi=new yr,Ma=new yr,Cn=new G;class Ft extends Kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R2++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a2(e)?Ey:wy)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ot().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,i){return Pi.makeTranslation(e,t,i),this.applyMatrix4(Pi),this}scale(e,t,i){return Pi.makeScale(e,t,i),this.applyMatrix4(Pi),this}lookAt(e){return hf.lookAt(e),hf.updateMatrix(),this.applyMatrix4(hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ma.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(vi.min,Ma.min),vi.expandByPoint(Cn),Cn.addVectors(vi.max,Ma.max),vi.expandByPoint(Cn)):(vi.expandByPoint(Ma.min),vi.expandByPoint(Ma.max))}vi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Cn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Cn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Cn.fromBufferAttribute(a,c),l&&(uo.fromBufferAttribute(e,c),Cn.add(uo)),s=Math.max(s,i.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new $t(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new G,l[R]=new G;const h=new G,u=new G,d=new G,m=new Ve,p=new Ve,y=new Ve,v=new G,f=new G;function g(R,T,D){c[R]=c[T]=c[D]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,D),m.fromBufferAttribute(r,R),p.fromBufferAttribute(r,T),y.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(m),y.sub(m);const k=1/(p.x*y.y-y.x*p.y);isFinite(k)&&(v.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(k),f.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(k),a[R].add(v),a[T].add(v),a[D].add(v),l[R].add(f),l[T].add(f),l[D].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,T=x.length;R<T;++R){const D=x[R],k=D.start,L=D.count;for(let C=k,V=k+L;C<V;C+=3)g(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const M=new G,E=new G,w=new G,_=new G;function S(R){w.fromBufferAttribute(s,R),_.copy(w);const T=a[R];M.copy(T),M.sub(w.multiplyScalar(w.dot(T))).normalize(),E.crossVectors(_,T);const k=E.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,k)}for(let R=0,T=i.count;R<T;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(e)for(let d=0,m=e.count;d<m;d+=3){const p=e.getX(d+0),y=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,v),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,v),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let m=0,p=0;for(let y=0,v=l.length;y<v;y++){a.isInterleavedBufferAttribute?m=l[y]*a.data.stride+a.offset:m=l[y]*h;for(let f=0;f<h;f++)d[p++]=c[m++]}return new $t(d,h,u)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],m=e(d,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class C2{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gy,this.updateRanges=[],this.version=0,this.uuid=Zr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Mg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Mg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Mg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Zr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Zn=new G;class Ou{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?lh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix4(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zn.fromBufferAttribute(this,t),Zn.applyNormalMatrix(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zn.fromBufferAttribute(this,t),Zn.transformDirection(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){zu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ou(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){zu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xy(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):yy(e,this.data.array)}}const ff=new G,P2=new G,I2=new ot;class Zs{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ff.subVectors(i,t).cross(P2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(ff),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||I2.getNormalMatrix(e),s=this.coplanarPoint(ff).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let L2=0;class vs extends Kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L2++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=Za,this.side=Xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sy,this.blendDst=ry,this.blendEquation=Mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=pl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=t2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xh,this.stencilZFail=Xh,this.stencilZPass=Xh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Zs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ty extends vs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ho;const Sa=new G,fo=new G,po=new G,mo=new Ve,wa=new Ve,by=new St,oc=new G,Ea=new G,ac=new G,Sg=new Ve,df=new Ve,wg=new Ve;class D2 extends an{constructor(e=new Ty){if(super(),this.isSprite=!0,this.type="Sprite",ho===void 0){ho=new Ft;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new C2(t,5);ho.setIndex([0,1,2,0,2,3]),ho.setAttribute("position",new Ou(i,3,0,!1)),ho.setAttribute("uv",new Ou(i,2,3,!1))}this.geometry=ho,this.material=e,this.center=new Ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fo.setFromMatrixScale(this.matrixWorld),by.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),po.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fo.multiplyScalar(-po.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;lc(oc.set(-.5,-.5,0),po,o,fo,s,r),lc(Ea.set(.5,-.5,0),po,o,fo,s,r),lc(ac.set(.5,.5,0),po,o,fo,s,r),Sg.set(0,0),df.set(1,0),wg.set(1,1);let a=e.ray.intersectTriangle(oc,Ea,ac,!1,Sa);if(a===null&&(lc(Ea.set(-.5,.5,0),po,o,fo,s,r),df.set(0,1),a=e.ray.intersectTriangle(oc,ac,Ea,!1,Sa),a===null))return;const l=e.ray.origin.distanceTo(Sa);l<e.near||l>e.far||t.push({distance:l,point:Sa.clone(),uv:Ni.getInterpolation(Sa,oc,Ea,ac,Sg,df,wg,new Ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function lc(n,e,t,i,s,r){mo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(wa.x=r*mo.x-s*mo.y,wa.y=s*mo.x+r*mo.y):wa.copy(mo),n.copy(e),n.x+=wa.x,n.y+=wa.y,n.applyMatrix4(by)}const Es=new G,pf=new G,cc=new G,uc=new G;class Ay{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Es.copy(this.origin).addScaledVector(this.direction,t),Es.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){pf.copy(e).add(t).multiplyScalar(.5),cc.copy(t).sub(e).normalize(),uc.copy(this.origin).sub(pf);const r=e.distanceTo(t)*.5,o=-this.direction.dot(cc),a=uc.dot(this.direction),l=-uc.dot(cc),c=uc.lengthSq(),h=Math.abs(1-o*o);let u,d,m,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const y=1/h;u*=y,d*=y,m=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(pf).addScaledVector(cc,d),m}intersectSphere(e,t){if(e.radius<0)return null;Es.subVectors(e.center,this.origin);const i=Es.dot(this.direction),s=Es.dot(Es)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Es)!==null}intersectTriangle(e,t,i,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,m=e.z-o.z,p=t.x-o.x,y=t.y-o.y,v=t.z-o.z,f=i.x-o.x,g=i.y-o.y,x=i.z-o.z,M=Math.abs(l),E=Math.abs(c),w=Math.abs(h);let _,S,R,T,D,k,L,C,V,O,P,W;if(M>=E&&M>=w?(R=l,k=u,V=p,W=f,l>=0?(_=c,S=h,T=d,D=m,L=y,C=v,O=g,P=x):(_=h,S=c,T=m,D=d,L=v,C=y,O=x,P=g)):E>=w?(R=c,k=d,V=y,W=g,c>=0?(_=h,S=l,T=m,D=u,L=v,C=p,O=x,P=f):(_=l,S=h,T=u,D=m,L=p,C=v,O=f,P=x)):(R=h,k=m,V=v,W=x,h>=0?(_=l,S=c,T=u,D=d,L=p,C=y,O=f,P=g):(_=c,S=l,T=d,D=u,L=y,C=p,O=g,P=f)),R===0)return null;const I=_/R,z=S/R,F=1/R,K=T-I*k,re=D-z*k,H=L-I*V,Y=C-z*V,B=O-I*W,X=P-z*W,U=B*Y-X*H,j=K*X-re*B,Me=H*re-Y*K;if(s){if(U<0||j<0||Me<0)return null}else if((U<0||j<0||Me<0)&&(U>0||j>0||Me>0))return null;const ve=U+j+Me;if(ve===0)return null;const te=F*(U*k+j*V+Me*W);return(ve>0?te<0:te>0)?null:this.at(te/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en extends vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Eg=new St,wr=new Ay,hc=new sa,Tg=new G,fc=new G,dc=new G,pc=new G,mf=new G,mc=new G,bg=new G,gc=new G;class Ke extends an{constructor(e=new Ft,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){mc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(mf.fromBufferAttribute(u,e),o?mc.addScaledVector(mf,h):mc.addScaledVector(mf.sub(t),h))}t.add(mc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hc.copy(i.boundingSphere),hc.applyMatrix4(r),wr.copy(e.ray).recast(e.near),!(hc.containsPoint(wr.origin)===!1&&(wr.intersectSphere(hc,Tg)===null||wr.origin.distanceToSquared(Tg)>(e.far-e.near)**2))&&(Eg.copy(r).invert(),wr.copy(e.ray).applyMatrix4(Eg),!(i.boundingBox!==null&&wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,wr)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){const v=d[p],f=o[v.materialIndex],g=Math.max(v.start,m.start),x=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let M=g,E=x;M<E;M+=3){const w=a.getX(M),_=a.getX(M+1),S=a.getX(M+2);s=vc(this,f,e,i,c,h,u,w,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const p=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let v=p,f=y;v<f;v+=3){const g=a.getX(v),x=a.getX(v+1),M=a.getX(v+2);s=vc(this,o,e,i,c,h,u,g,x,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){const v=d[p],f=o[v.materialIndex],g=Math.max(v.start,m.start),x=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let M=g,E=x;M<E;M+=3){const w=M,_=M+1,S=M+2;s=vc(this,f,e,i,c,h,u,w,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const p=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let v=p,f=y;v<f;v+=3){const g=v,x=v+1,M=v+2;s=vc(this,o,e,i,c,h,u,g,x,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function N2(n,e,t,i,s,r,o,a){let l;if(e.side===On?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Xr,a),l===null)return null;gc.copy(a),gc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(gc);return c<t.near||c>t.far?null:{distance:c,point:gc.clone(),object:n}}function vc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,fc),n.getVertexPosition(l,dc),n.getVertexPosition(c,pc);const h=N2(n,e,t,i,fc,dc,pc,bg);if(h){const u=new G;Ni.getBarycoord(bg,fc,dc,pc,u),s&&(h.uv=Ni.getInterpolatedAttribute(s,a,l,c,u,new Ve)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,a,l,c,u,new Ve)),o&&(h.normal=Ni.getInterpolatedAttribute(o,a,l,c,u,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new G,materialIndex:0};Ni.getNormal(fc,dc,pc,d.normal),h.face=d,h.barycoord=u}return h}class Ry extends Yn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=zn,h=zn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ku extends $t{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const go=new St,Ag=new St,xc=[],Rg=new yr,U2=new St,Ta=new Ke,ba=new sa;class Ds extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ku(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,U2)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,go),Rg.copy(e.boundingBox).applyMatrix4(go),this.boundingBox.union(Rg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,go),ba.copy(e.boundingSphere).applyMatrix4(go),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(i),e.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,go),Ag.multiplyMatrices(i,go),Ta.matrixWorld=Ag,Ta.raycast(e,xc);for(let o=0,a=xc.length;o<a;o++){const l=xc[o];l.instanceId=r,l.object=this,t.push(l)}xc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ku(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ry(new Float32Array(s*this.count),s,this.count,R0,Ki));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Er=new sa,z2=new Ve(.5,.5),yc=new G;class yl{constructor(e=new Zs,t=new Zs,i=new Zs,s=new Zs,r=new Zs,o=new Zs){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zi,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],m=r[7],p=r[8],y=r[9],v=r[10],f=r[11],g=r[12],x=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,m-h,f-p,E-g).normalize(),s[1].setComponents(c+o,m+h,f+p,E+g).normalize(),s[2].setComponents(c+a,m+u,f+y,E+x).normalize(),s[3].setComponents(c-a,m-u,f-y,E-x).normalize(),i)s[4].setComponents(l,d,v,M).normalize(),s[5].setComponents(c-l,m-d,f-v,E-M).normalize();else if(s[4].setComponents(c-l,m-d,f-v,E-M).normalize(),t===Zi)s[5].setComponents(c+l,m+d,f+v,E+M).normalize();else if(t===xl)s[5].setComponents(l,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(e){Er.center.set(0,0,0);const t=z2.distanceTo(e.center);return Er.radius=.7071067811865476+t,Er.applyMatrix4(e.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(yc.x=s.normal.x>0?e.max.x:e.min.x,yc.y=s.normal.y>0?e.max.y:e.min.y,yc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Cg=new St;class U0{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Cg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new yl),i[s].setFromProjectionMatrix(Cg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new yl),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new U0().copy(this)}}class F2 extends vs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Pg=new St,mp=new Ay,_c=new sa,Mc=new G;class O2 extends an{constructor(e=new Ft,t=new F2){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_c.copy(i.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,e.ray.intersectsSphere(_c)===!1)return;Pg.copy(s).invert(),mp.copy(e.ray).applyMatrix4(Pg);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let p=d,y=m;p<y;p++){const v=c.getX(p);Mc.fromBufferAttribute(u,v),Ig(Mc,v,l,s,e,t,this)}}else{const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let p=d,y=m;p<y;p++)Mc.fromBufferAttribute(u,p),Ig(Mc,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ig(n,e,t,i,s,r,o){const a=mp.distanceSqToPoint(n);if(a<t){const l=new G;mp.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Cy extends Yn{constructor(e=[],t=Ko,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ch extends Yn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qo extends Yn{constructor(e,t,i=ms,s,r,o,a=zn,l=zn,c,h=mr,u=1){if(h!==mr&&h!==ir)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new L0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Py extends Qo{constructor(e,t=ms,i=Ko,s,r,o=zn,a=zn,l,c=mr){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Iy extends Yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class It extends Ft{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,m=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function p(y,v,f,g,x,M,E,w,_,S,R){const T=M/_,D=E/S,k=M/2,L=E/2,C=w/2,V=_+1,O=S+1;let P=0,W=0;const I=new G;for(let z=0;z<O;z++){const F=z*D-L;for(let K=0;K<V;K++){const re=K*T-k;I[y]=re*g,I[v]=F*x,I[f]=C,c.push(I.x,I.y,I.z),I[y]=0,I[v]=0,I[f]=w>0?1:-1,h.push(I.x,I.y,I.z),u.push(K/_),u.push(1-z/S),P+=1}}for(let z=0;z<S;z++)for(let F=0;F<_;F++){const K=d+F+V*z,re=d+F+V*(z+1),H=d+(F+1)+V*(z+1),Y=d+(F+1)+V*z;l.push(K,re,Y),l.push(re,H,Y),W+=6}a.addGroup(m,W,R),m+=W,d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ui extends Ft{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,m=2*u+d,p=i*2+r,y=s+1,v=new G,f=new G;for(let g=0;g<=p;g++){let x=0,M=0,E=0,w=0;if(g<=i){const R=g/i,T=R*Math.PI/2;M=-h-e*Math.cos(T),E=e*Math.sin(T),w=-e*Math.cos(T),x=R*u}else if(g<=i+r){const R=(g-i)/r;M=-h+R*t,E=e,w=0,x=u+R*d}else{const R=(g-i-r)/i,T=R*Math.PI/2;M=h+e*Math.sin(T),E=e*Math.cos(T),w=e*Math.sin(T),x=u+d+R*u}const _=Math.max(0,Math.min(1,x/m));let S=0;g===0?S=.5/s:g===p&&(S=-.5/s);for(let R=0;R<=s;R++){const T=R/s,D=T*Math.PI*2,k=Math.sin(D),L=Math.cos(D);f.x=-E*L,f.y=M,f.z=E*k,a.push(f.x,f.y,f.z),v.set(-E*L,w,E*k),v.normalize(),l.push(v.x,v.y,v.z),c.push(T+S,_)}if(g>0){const R=(g-1)*y;for(let T=0;T<s;T++){const D=R+T,k=R+T+1,L=g*y+T,C=g*y+T+1;o.push(D,k,L),o.push(k,C,L)}}}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class _r extends Ft{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new G,h=new Ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const m=i+u/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ne extends Ft{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],m=[];let p=0;const y=[],v=i/2;let f=0;g(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(m,2));function g(){const M=new G,E=new G;let w=0;const _=(t-e)/i;for(let S=0;S<=r;S++){const R=[],T=S/r,D=T*(t-e)+e;for(let k=0;k<=s;k++){const L=k/s,C=L*l+a,V=Math.sin(C),O=Math.cos(C);E.x=D*V,E.y=-T*i+v,E.z=D*O,u.push(E.x,E.y,E.z),M.set(V,_,O).normalize(),d.push(M.x,M.y,M.z),m.push(L,1-T),R.push(p++)}y.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){const T=y[R][S],D=y[R+1][S],k=y[R+1][S+1],L=y[R][S+1];(e>0||R!==0)&&(h.push(T,D,L),w+=3),(t>0||R!==r-1)&&(h.push(D,k,L),w+=3)}c.addGroup(f,w,0),f+=w}function x(M){const E=p,w=new Ve,_=new G;let S=0;const R=M===!0?e:t,T=M===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,v*T,0),d.push(0,T,0),m.push(.5,.5),p++;const D=p;for(let k=0;k<=s;k++){const C=k/s*l+a,V=Math.cos(C),O=Math.sin(C);_.x=R*O,_.y=v*T,_.z=R*V,u.push(_.x,_.y,_.z),d.push(0,T,0),w.x=V*.5+.5,w.y=O*.5*T+.5,m.push(w.x,w.y),p++}for(let k=0;k<s;k++){const L=E+k,C=D+k;M===!0?h.push(C,C+1,L):h.push(C+1,C,L),S+=3}c.addGroup(f,S,M===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ne(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class mi extends Ne{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new mi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class uh extends Ft{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const x=new G,M=new G,E=new G;for(let w=0;w<t.length;w+=3)m(t[w+0],x),m(t[w+1],M),m(t[w+2],E),l(x,M,E,g)}function l(g,x,M,E){const w=E+1,_=[];for(let S=0;S<=w;S++){_[S]=[];const R=g.clone().lerp(M,S/w),T=x.clone().lerp(M,S/w),D=w-S;for(let k=0;k<=D;k++)k===0&&S===w?_[S][k]=R:_[S][k]=R.clone().lerp(T,k/D)}for(let S=0;S<w;S++)for(let R=0;R<2*(w-S)-1;R++){const T=Math.floor(R/2);R%2===0?(d(_[S][T+1]),d(_[S+1][T]),d(_[S][T])):(d(_[S][T+1]),d(_[S+1][T+1]),d(_[S+1][T]))}}function c(g){const x=new G;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(g),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){const g=new G;for(let x=0;x<r.length;x+=3){g.x=r[x+0],g.y=r[x+1],g.z=r[x+2];const M=v(g)/2/Math.PI+.5,E=f(g)/Math.PI+.5;o.push(M,1-E)}p(),u()}function u(){for(let g=0;g<o.length;g+=6){const x=o[g+0],M=o[g+2],E=o[g+4],w=Math.max(x,M,E),_=Math.min(x,M,E);w>.9&&_<.1&&(x<.2&&(o[g+0]+=1),M<.2&&(o[g+2]+=1),E<.2&&(o[g+4]+=1))}}function d(g){r.push(g.x,g.y,g.z)}function m(g,x){const M=g*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function p(){const g=new G,x=new G,M=new G,E=new G,w=new Ve,_=new Ve,S=new Ve;for(let R=0,T=0;R<r.length;R+=9,T+=6){g.set(r[R+0],r[R+1],r[R+2]),x.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),w.set(o[T+0],o[T+1]),_.set(o[T+2],o[T+3]),S.set(o[T+4],o[T+5]),E.copy(g).add(x).add(M).divideScalar(3);const D=v(E);y(w,T+0,g,D),y(_,T+2,x,D),y(S,T+4,M,D)}}function y(g,x,M,E){E<0&&g.x===1&&(o[x]=g.x-1),M.x===0&&M.z===0&&(o[x]=E/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function f(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uh(e.vertices,e.indices,e.radius,e.detail)}}class z0 extends uh{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new z0(e.radius,e.detail)}}class F0 extends Ft{constructor(e=[new Ve(0,-.5),new Ve(.5,0),new Ve(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=gt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,u=new G,d=new Ve,m=new G,p=new G,y=new G;let v=0,f=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,f=e[g+1].y-e[g].y,m.x=f*1,m.y=-v,m.z=f*0,y.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:v=e[g+1].x-e[g].x,f=e[g+1].y-e[g].y,m.x=f*1,m.y=-v,m.z=f*0,p.copy(m),m.x+=y.x,m.y+=y.y,m.z+=y.z,m.normalize(),l.push(m.x,m.y,m.z),y.copy(p)}for(let g=0;g<=t;g++){const x=i+g*h*s,M=Math.sin(x),E=Math.cos(x);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*M,u.y=e[w].y,u.z=e[w].x*E,o.push(u.x,u.y,u.z),d.x=g/t,d.y=w/(e.length-1),a.push(d.x,d.y);const _=l[3*w+0]*M,S=l[3*w+1],R=l[3*w+0]*E;c.push(_,S,R)}}for(let g=0;g<t;g++)for(let x=0;x<e.length-1;x++){const M=x+g*e.length,E=M,w=M+e.length,_=M+e.length+1,S=M+1;r.push(E,w,S),r.push(_,S,w)}this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new F0(e.points,e.segments,e.phiStart,e.phiLength)}}class fr extends uh{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fr(e.radius,e.detail)}}class si extends Ft{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,m=[],p=[],y=[],v=[];for(let f=0;f<h;f++){const g=f*d-o;for(let x=0;x<c;x++){const M=x*u-r;p.push(M,-g,0),y.push(0,0,1),v.push(x/a),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let g=0;g<a;g++){const x=g+c*f,M=g+c*(f+1),E=g+1+c*(f+1),w=g+1+c*f;m.push(x,M,w),m.push(M,E,w)}this.setIndex(m),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new si(e.width,e.height,e.widthSegments,e.heightSegments)}}class Rl extends Ft{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=e;const d=(t-e)/s,m=new G,p=new Ve;for(let y=0;y<=s;y++){for(let v=0;v<=i;v++){const f=r+v/i*o;m.x=u*Math.cos(f),m.y=u*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),p.x=(m.x/t+1)/2,p.y=(m.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let y=0;y<s;y++){const v=y*(i+1);for(let f=0;f<i;f++){const g=f+v,x=g,M=g+i+1,E=g+i+2,w=g+1;a.push(x,M,w),a.push(M,E,w)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class zt extends Ft{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new G,d=new G,m=[],p=[],y=[],v=[];for(let f=0;f<=i;f++){const g=[],x=f/i,M=o+x*a,E=e*Math.cos(M),w=Math.sqrt(e*e-E*E);let _=0;f===0&&o===0?_=.5/t:f===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const R=S/t,T=s+R*r;u.x=-w*Math.cos(T),u.y=E,u.z=w*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),v.push(R+_,1-x),g.push(c++)}h.push(g)}for(let f=0;f<i;f++)for(let g=0;g<t;g++){const x=h[f][g+1],M=h[f][g],E=h[f+1][g],w=h[f+1][g+1];(f!==0||o>0)&&m.push(x,M,w),(f!==i-1||l<Math.PI)&&m.push(M,E,w)}this.setIndex(m),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(y,3)),this.setAttribute("uv",new ct(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class dn extends Ft{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],h=[],u=[],d=new G,m=new G,p=new G;for(let y=0;y<=i;y++){const v=o+y/i*a;for(let f=0;f<=s;f++){const g=f/s*r;m.x=(e+t*Math.cos(v))*Math.cos(g),m.y=(e+t*Math.cos(v))*Math.sin(g),m.z=t*Math.sin(v),c.push(m.x,m.y,m.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),p.subVectors(m,d).normalize(),h.push(p.x,p.y,p.z),u.push(f/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let v=1;v<=s;v++){const f=(s+1)*y+v-1,g=(s+1)*(y-1)+v-1,x=(s+1)*(y-1)+v,M=(s+1)*y+v;l.push(f,g,M),l.push(g,x,M)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function jo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Lg(s))s.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Lg(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Qn(n){const e={};for(let t=0;t<n.length;t++){const i=jo(n[t]);for(const s in i)e[s]=i[s]}return e}function Lg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function k2(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ly(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const _l={clone:jo,merge:Qn};var B2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B2,this.fragmentShader=G2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jo(e.uniforms),this.uniformsGroups=k2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new St().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Dy extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vt extends vs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class H2 extends vs{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new We(16777215),this.specular=new We(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=oh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Dg extends vs{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new We(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class V2 extends vs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=oh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class W2 extends vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class X2 extends vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Cl extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ny extends Cl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const gf=new St,Ng=new G,Ug=new G;class O0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yl,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ng.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ng),Ug.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ug),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gf,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===xl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Sc=new G,wc=new gs,ss=new G;class Uy extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sc,wc,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sc,wc,ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Sc,wc,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sc,wc,ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Xs=new G,zg=new Ve,Fg=new Ve;class ci extends Uy{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fu*2*Math.atan(Math.tan(qh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z)}getViewSize(e,t){return this.getViewBounds(e,zg,Fg),t.subVectors(Fg,zg)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class q2 extends O0{constructor(){super(new ci(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Fu*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class zy extends Cl{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new q2}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Y2 extends O0{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0}}class k0 extends Cl{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Y2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class B0 extends Uy{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $2 extends O0{constructor(){super(new B0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gp extends Cl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new $2}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class K2 extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const vo=-90,xo=1;class vp extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ci(vo,xo,e,t);s.layers=this.layers,this.add(s);const r=new ci(vo,xo,e,t);r.layers=this.layers,this.add(r);const o=new ci(vo,xo,e,t);o.layers=this.layers,this.add(o);const a=new ci(vo,xo,e,t);a.layers=this.layers,this.add(a);const l=new ci(vo,xo,e,t);l.layers=this.layers,this.add(l);const c=new ci(vo,xo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Z2 extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class J2{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Q2.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Q2(){this._document.hidden===!1&&this.reset()}function Og(n,e,t,i){const s=j2(i);switch(t){case hy:return n*e;case R0:return n*e/s.components*s.byteLength;case C0:return n*e/s.components*s.byteLength;case qr:return n*e*2/s.components*s.byteLength;case P0:return n*e*2/s.components*s.byteLength;case fy:return n*e*3/s.components*s.byteLength;case hs:return n*e*4/s.components*s.byteLength;case I0:return n*e*4/s.components*s.byteLength;case eu:case tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nu:case iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bd:case Hd:return Math.max(n,16)*Math.max(e,8)/4;case kd:case Gd:return Math.max(n,8)*Math.max(e,8)/2;case Vd:case Wd:case qd:case Yd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xd:case Iu:case $d:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ep:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case tp:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case np:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ip:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sp:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case rp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case op:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ap:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case lp:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case cp:case up:case hp:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fp:case dp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Lu:case pp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function j2(n){switch(n){case Mi:case ay:return{byteLength:1,components:1};case vl:case ly:case ni:return{byteLength:2,components:1};case b0:case A0:return{byteLength:2,components:4};case ms:case T0:case Ki:return{byteLength:4,components:1};case cy:case uy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:x0}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=x0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fy(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ew(n){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((m,p)=>m.start-p.start);let d=0;for(let m=1;m<u.length;m++){const p=u[d],y=u[m];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,u[d]=y)}u.length=d+1;for(let m=0,p=u.length;m<p;m++){const y=u[m];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var tw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nw=`#ifdef USE_ALPHAHASH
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
#endif`,iw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ow=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aw=`#ifdef USE_AOMAP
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
#endif`,lw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cw=`#ifdef USE_BATCHING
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
#endif`,uw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pw=`#ifdef USE_IRIDESCENCE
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
#endif`,mw=`#ifdef USE_BUMPMAP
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
#endif`,gw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_w=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ww=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ew=`#define PI 3.141592653589793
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
} // validated`,Tw=`vec3 transformedNormal = objectNormal;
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
#endif`,bw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Aw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lw=`#ifdef USE_ENVMAP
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
#endif`,Dw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nw=`#ifdef USE_ENVMAP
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
#endif`,Uw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zw=`#ifdef USE_ENVMAP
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
#endif`,Fw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ow=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gw=`#ifdef USE_GRADIENTMAP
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
}`,Hw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ww=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qw=`#ifdef USE_ENVMAP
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
#endif`,Yw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$w=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jw=`PhysicalMaterial material;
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
#endif`,Qw=`uniform sampler2D dfgLUT;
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
}`,jw=`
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
#endif`,eE=`#if defined( RE_IndirectDiffuse )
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
#endif`,tE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,iE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,aE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uE=`#if defined( USE_POINTS_UV )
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
#endif`,hE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pE=`#if defined( USE_MORPHCOLORS )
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
#endif`,mE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gE=`#ifdef USE_MORPHTARGETS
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
#endif`,vE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_E=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ME=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wE=`#ifdef USE_NORMALMAP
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
#endif`,EE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,AE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,PE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,LE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,NE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,UE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,FE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kE=`float getShadowMask() {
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
}`,BE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GE=`#ifdef USE_SKINNING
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
#endif`,HE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VE=`#ifdef USE_SKINNING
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
#endif`,WE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,XE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,YE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$E=`#ifdef USE_TRANSMISSION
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
#endif`,KE=`#ifdef USE_TRANSMISSION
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
#endif`,ZE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tT=`uniform sampler2D t2D;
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
}`,nT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iT=`uniform float backgroundBlurriness;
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
}`,sT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oT=`#include <common>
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
}`,aT=`#if DEPTH_PACKING == 3200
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
}`,lT=`#define DISTANCE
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
}`,cT=`#define DISTANCE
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
}`,uT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fT=`uniform float scale;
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
}`,dT=`uniform vec3 diffuse;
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
}`,pT=`#include <common>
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
}`,mT=`uniform vec3 diffuse;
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
}`,gT=`#define LAMBERT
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
}`,vT=`#define LAMBERT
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
}`,xT=`#define MATCAP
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
}`,yT=`#define MATCAP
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
}`,_T=`#define NORMAL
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
}`,MT=`#define NORMAL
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
}`,ST=`#define PHONG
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
}`,wT=`#define PHONG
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
}`,ET=`#define STANDARD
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
}`,TT=`#define STANDARD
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
}`,bT=`#define TOON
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
}`,AT=`#define TOON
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
}`,RT=`uniform float size;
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
}`,CT=`uniform vec3 diffuse;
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
}`,PT=`#include <common>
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
}`,IT=`uniform vec3 color;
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
}`,LT=`uniform float rotation;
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
}`,DT=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:tw,alphahash_pars_fragment:nw,alphamap_fragment:iw,alphamap_pars_fragment:sw,alphatest_fragment:rw,alphatest_pars_fragment:ow,aomap_fragment:aw,aomap_pars_fragment:lw,batching_pars_vertex:cw,batching_vertex:uw,begin_vertex:hw,beginnormal_vertex:fw,bsdfs:dw,iridescence_fragment:pw,bumpmap_pars_fragment:mw,clipping_planes_fragment:gw,clipping_planes_pars_fragment:vw,clipping_planes_pars_vertex:xw,clipping_planes_vertex:yw,color_fragment:_w,color_pars_fragment:Mw,color_pars_vertex:Sw,color_vertex:ww,common:Ew,defaultnormal_vertex:Tw,displacementmap_pars_vertex:bw,displacementmap_vertex:Aw,emissivemap_fragment:Rw,emissivemap_pars_fragment:Cw,colorspace_fragment:Pw,colorspace_pars_fragment:Iw,envmap_fragment:Lw,envmap_common_pars_fragment:Dw,envmap_pars_fragment:Nw,envmap_pars_vertex:Uw,envmap_physical_pars_fragment:qw,envmap_vertex:zw,fog_vertex:Fw,fog_pars_vertex:Ow,fog_fragment:kw,fog_pars_fragment:Bw,gradientmap_pars_fragment:Gw,lightmap_pars_fragment:Hw,lights_lambert_fragment:Vw,lights_lambert_pars_fragment:Ww,lights_pars_begin:Xw,lights_toon_fragment:Yw,lights_toon_pars_fragment:$w,lights_phong_fragment:Kw,lights_phong_pars_fragment:Zw,lights_physical_fragment:Jw,lights_physical_pars_fragment:Qw,lights_fragment_begin:jw,lights_fragment_maps:eE,lights_fragment_end:tE,lightprobes_pars_fragment:nE,logdepthbuf_fragment:iE,logdepthbuf_pars_fragment:sE,logdepthbuf_pars_vertex:rE,logdepthbuf_vertex:oE,map_fragment:aE,map_pars_fragment:lE,map_particle_fragment:cE,map_particle_pars_fragment:uE,metalnessmap_fragment:hE,metalnessmap_pars_fragment:fE,morphinstance_vertex:dE,morphcolor_vertex:pE,morphnormal_vertex:mE,morphtarget_pars_vertex:gE,morphtarget_vertex:vE,normal_fragment_begin:xE,normal_fragment_maps:yE,normal_pars_fragment:_E,normal_pars_vertex:ME,normal_vertex:SE,normalmap_pars_fragment:wE,clearcoat_normal_fragment_begin:EE,clearcoat_normal_fragment_maps:TE,clearcoat_pars_fragment:bE,iridescence_pars_fragment:AE,opaque_fragment:RE,packing:CE,premultiplied_alpha_fragment:PE,project_vertex:IE,dithering_fragment:LE,dithering_pars_fragment:DE,roughnessmap_fragment:NE,roughnessmap_pars_fragment:UE,shadowmap_pars_fragment:zE,shadowmap_pars_vertex:FE,shadowmap_vertex:OE,shadowmask_pars_fragment:kE,skinbase_vertex:BE,skinning_pars_vertex:GE,skinning_vertex:HE,skinnormal_vertex:VE,specularmap_fragment:WE,specularmap_pars_fragment:XE,tonemapping_fragment:qE,tonemapping_pars_fragment:YE,transmission_fragment:$E,transmission_pars_fragment:KE,uv_pars_fragment:ZE,uv_pars_vertex:JE,uv_vertex:QE,worldpos_vertex:jE,background_vert:eT,background_frag:tT,backgroundCube_vert:nT,backgroundCube_frag:iT,cube_vert:sT,cube_frag:rT,depth_vert:oT,depth_frag:aT,distance_vert:lT,distance_frag:cT,equirect_vert:uT,equirect_frag:hT,linedashed_vert:fT,linedashed_frag:dT,meshbasic_vert:pT,meshbasic_frag:mT,meshlambert_vert:gT,meshlambert_frag:vT,meshmatcap_vert:xT,meshmatcap_frag:yT,meshnormal_vert:_T,meshnormal_frag:MT,meshphong_vert:ST,meshphong_frag:wT,meshphysical_vert:ET,meshphysical_frag:TT,meshtoon_vert:bT,meshtoon_frag:AT,points_vert:RT,points_frag:CT,shadow_vert:PT,shadow_frag:IT,sprite_vert:LT,sprite_frag:DT},Oe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},ls={basic:{uniforms:Qn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Qn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Qn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Qn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Qn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new We(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Qn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Qn([Oe.points,Oe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Qn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Qn([Oe.common,Oe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Qn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Qn([Oe.sprite,Oe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Qn([Oe.common,Oe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Qn([Oe.lights,Oe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};ls.physical={uniforms:Qn([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};const Ec={r:0,b:0,g:0},NT=new St,Oy=new ot;Oy.set(-1,0,0,0,1,0,0,0,1);function UT(n,e,t,i,s,r){const o=new We(0);let a=s===!0?0:1,l,c,h=null,u=0,d=null;function m(g){let x=g.isScene===!0?g.background:null;if(x&&x.isTexture){const M=g.backgroundBlurriness>0;x=e.get(x,M)}return x}function p(g){let x=!1;const M=m(g);M===null?v(o,a):M&&M.isColor&&(v(M,1),x=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(g,x){const M=m(x);M&&M.isCubeTexture?(c===void 0&&(c=new Ke(new It(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:jo(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(NT.makeRotationFromEuler(x.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Oy),c.material.toneMapped=mt.getTransfer(M.colorSpace)!==Rt,(h!==M||u!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ke(new si(2,2),new Mn({name:"BackgroundMaterial",uniforms:jo(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:Xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=mt.getTransfer(M.colorSpace)!==Rt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,x){g.getRGB(Ec,Ly(n)),t.buffers.color.setClear(Ec.r,Ec.g,Ec.b,x,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,x=1){o.set(g),a=x,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:p,addToRenderList:y,dispose:f}}function zT(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(D,k,L,C,V){let O=!1;const P=u(D,C,L,k);r!==P&&(r=P,c(r.object)),O=m(D,C,L,V),O&&p(D,C,L,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(D,k,L,C),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,k,L,C){const V=C.wireframe===!0;let O=i[k.id];O===void 0&&(O={},i[k.id]=O);const P=D.isInstancedMesh===!0?D.id:0;let W=O[P];W===void 0&&(W={},O[P]=W);let I=W[L.id];I===void 0&&(I={},W[L.id]=I);let z=I[V];return z===void 0&&(z=d(l()),I[V]=z),z}function d(D){const k=[],L=[],C=[];for(let V=0;V<t;V++)k[V]=0,L[V]=0,C[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:L,attributeDivisors:C,object:D,attributes:{},index:null}}function m(D,k,L,C){const V=r.attributes,O=k.attributes;let P=0;const W=L.getAttributes();for(const I in W)if(W[I].location>=0){const F=V[I];let K=O[I];if(K===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),F===void 0||F.attribute!==K||K&&F.data!==K.data)return!0;P++}return r.attributesNum!==P||r.index!==C}function p(D,k,L,C){const V={},O=k.attributes;let P=0;const W=L.getAttributes();for(const I in W)if(W[I].location>=0){let F=O[I];F===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(F=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(F=D.instanceColor));const K={};K.attribute=F,F&&F.data&&(K.data=F.data),V[I]=K,P++}r.attributes=V,r.attributesNum=P,r.index=C}function y(){const D=r.newAttributes;for(let k=0,L=D.length;k<L;k++)D[k]=0}function v(D){f(D,0)}function f(D,k){const L=r.newAttributes,C=r.enabledAttributes,V=r.attributeDivisors;L[D]=1,C[D]===0&&(n.enableVertexAttribArray(D),C[D]=1),V[D]!==k&&(n.vertexAttribDivisor(D,k),V[D]=k)}function g(){const D=r.newAttributes,k=r.enabledAttributes;for(let L=0,C=k.length;L<C;L++)k[L]!==D[L]&&(n.disableVertexAttribArray(L),k[L]=0)}function x(D,k,L,C,V,O,P){P===!0?n.vertexAttribIPointer(D,k,L,V,O):n.vertexAttribPointer(D,k,L,C,V,O)}function M(D,k,L,C){y();const V=C.attributes,O=L.getAttributes(),P=k.defaultAttributeValues;for(const W in O){const I=O[W];if(I.location>=0){let z=V[W];if(z===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(z=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(z=D.instanceColor)),z!==void 0){const F=z.normalized,K=z.itemSize,re=e.get(z);if(re===void 0)continue;const H=re.buffer,Y=re.type,B=re.bytesPerElement,X=Y===n.INT||Y===n.UNSIGNED_INT||z.gpuType===T0;if(z.isInterleavedBufferAttribute){const U=z.data,j=U.isInterleavedBuffer===!0?U.stride:U.itemSize,Me=z.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let ve=0;ve<I.locationSize;ve++)f(I.location+ve,U.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ve=0;ve<I.locationSize;ve++)v(I.location+ve);n.bindBuffer(n.ARRAY_BUFFER,H);for(let ve=0;ve<I.locationSize;ve++)x(I.location+ve,K/I.locationSize,Y,F,j*B,(Me+K/I.locationSize*ve)*B,X)}else{if(z.isInstancedBufferAttribute){for(let U=0;U<I.locationSize;U++)f(I.location+U,z.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let U=0;U<I.locationSize;U++)v(I.location+U);n.bindBuffer(n.ARRAY_BUFFER,H);for(let U=0;U<I.locationSize;U++)x(I.location+U,K/I.locationSize,Y,F,K*B,K/I.locationSize*U*B,X)}}else if(P!==void 0){const F=P[W];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(I.location,F);break;case 3:n.vertexAttrib3fv(I.location,F);break;case 4:n.vertexAttrib4fv(I.location,F);break;default:n.vertexAttrib1fv(I.location,F)}}}}g()}function E(){R();for(const D in i){const k=i[D];for(const L in k){const C=k[L];for(const V in C){const O=C[V];for(const P in O)h(O[P].object),delete O[P];delete C[V]}}delete i[D]}}function w(D){if(i[D.id]===void 0)return;const k=i[D.id];for(const L in k){const C=k[L];for(const V in C){const O=C[V];for(const P in O)h(O[P].object),delete O[P];delete C[V]}}delete i[D.id]}function _(D){for(const k in i){const L=i[k];for(const C in L){const V=L[C];if(V[D.id]===void 0)continue;const O=V[D.id];for(const P in O)h(O[P].object),delete O[P];delete V[D.id]}}}function S(D){for(const k in i){const L=i[k],C=D.isInstancedMesh===!0?D.id:0,V=L[C];if(V!==void 0){for(const O in V){const P=V[O];for(const W in P)h(P[W].object),delete P[W];delete V[O]}delete L[C],Object.keys(L).length===0&&delete i[k]}}}function R(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:v,disableUnusedAttributes:g}}function FT(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function OT(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==hs&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Mi&&_!==Ki&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(st("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:M,maxSamples:E,samples:w}}function kT(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Zs,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){const p=u.clippingPlanes,y=u.clipIntersection,v=u.clipShadows,f=n.get(u);if(!s||p===null||p.length===0||r&&!v)r?h(null):c();else{const g=r?0:i,x=g*4;let M=f.clippingState||null;l.value=M,M=h(p,d,x,m);for(let E=0;E!==x;++E)M[E]=t[E];f.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,m,p){const y=u!==null?u.length:0;let v=null;if(y!==0){if(v=l.value,p!==!0||v===null){const f=m+y*4,g=d.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let x=0,M=m;x!==y;++x,M+=4)o.copy(u[x]).applyMatrix4(g,a),o.normal.toArray(v,M),v[M+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}class G0 extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Cy(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new It(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:jo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:Or});r.uniforms.tEquirect.value=t;const o=new Ke(s,r),a=t.minFilter;return t.minFilter===nr&&(t.minFilter=hi),new vp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const kg=256,BT=3,GT=20,ky=256,By=16,HT=3,VT=new G,WT=new We;class Ml{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vp(1,10,null),this._boxMesh=new Ke(new It(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=VT}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(WT));const v=new vp(i,s,h);return v.position.copy(a),v.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kg,f2(e))}_fromTexture(e,t){e.mapping===Ko||e.mapping===ml?this._setSize(e.image.length===0?kg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Bg(e,!1,!1),i=Math.log2(e)-BT;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ko||e.mapping===ml?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=XT(),this._integrationMaterial=qT());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/By);for(let o=0;o<=i;o++){const a=Ml.lodToRoughness(o,i);if(o>i-HT)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(ky*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=YT());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function Bg(n,e,t){return new G0(n,{minFilter:nr,generateMipmaps:e,type:ni,colorSpace:Du,depthBuffer:t})}function Pl(n,e,t){return new Mn({name:n,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:On,blending:Or,depthTest:!1,depthWrite:!1})}function XT(){return Pl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ky}u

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
	`)}function qT(){return Pl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:By}},`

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
	`)}function YT(){return Pl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${GT}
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
	`)}function Gg(){return Pl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hg(){return Pl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $T(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){const m=d.mapping;if(m===Hh||m===Vh)if(e.has(d)){const p=e.get(d).texture;return a(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const y=new G0(p.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const m=d.mapping,p=m===Hh||m===Vh,y=m===Ko||m===ml;if(p||y){let v=t.get(d);const f=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Ml(n)),v=p?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),v.texture;if(v!==void 0)return v.texture;{const g=d.image;return p&&g&&g.height>0||y&&g&&l(g)?(i===null&&(i=new Ml(n)),v=p?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),d.addEventListener("dispose",h),v.texture):null}}}return d}function a(d,m){return m===Hh?d.mapping=Ko:m===Vh&&(d.mapping=ml),d}function l(d){let m=0;const p=6;for(let y=0;y<p;y++)d[y]!==void 0&&m++;return m===p}function c(d){const m=d.target;m.removeEventListener("dispose",c);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(d){const m=d.target;m.removeEventListener("dispose",h);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function KT(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&su("WebGLRenderer: "+i+" extension not supported."),s}}}function ZT(n,e,t,i){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const v in p.attributes)e.remove(p.attributes[v]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const y=r.get(p);y&&(e.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(p){const y=p.attributes;for(const v in y)e.update(y[v],n.ARRAY_BUFFER)}function u(p){const y=p.index,v=p.attributes.position;let f=0;if(v===void 0)return;const g=y!==null?y.array.length:v.array.length/3-1,x=v.count>=65535?Ey:wy,M=new x(Math.ceil(g/3)*6,1),E=M.array;if(y!==null){const _=y.array;f=y.version;for(let S=0,R=0;S<g;S+=3){const T=_[S+0],D=_[S+1],k=_[S+2];E[R++]=T,E[R++]=D,E[R++]=D,E[R++]=k,E[R++]=k,E[R++]=T}}else{f=v.version;for(let _=0,S=0;_<g;_+=3){const R=_+0,T=_+1,D=_+2;E[S++]=R,E[S++]=T,E[S++]=T,E[S++]=D,E[S++]=D,E[S++]=R}}M.version=f;const w=r.get(p);w&&e.remove(w),r.set(p,M)}function d(p){const y=r.get(p);if(y){const v=p.index;v!==null&&y.version<v.version&&u(p)}else u(p);return r.get(p)}function m(){for(const p in s){const y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function JT(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*o,m),t.update(d,i,m))}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let y=0;for(let v=0;v<m;v++)y+=d[v];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function QT(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Tt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function jT(n,e,t){const i=new WeakMap,s=new Qt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let T=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",T)};var m=T;d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),y===!0&&(M=2),v===!0&&(M=3);let E=a.attributes.position.count*M,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const _=new Float32Array(E*w*4*u),S=new _y(_,E,w,u);S.type=Ki,S.needsUpdate=!0;const R=M*4;for(let D=0;D<u;D++){const k=f[D],L=g[D],C=x[D],V=E*w*4*D;for(let O=0;O<k.count;O++){const P=O*R;p===!0&&(s.fromBufferAttribute(k,O),_[V+P+0]=s.x,_[V+P+1]=s.y,_[V+P+2]=s.z,_[V+P+3]=0),y===!0&&(s.fromBufferAttribute(L,O),_[V+P+4]=s.x,_[V+P+5]=s.y,_[V+P+6]=s.z,_[V+P+7]=0),v===!0&&(s.fromBufferAttribute(C,O),_[V+P+8]=s.x,_[V+P+9]=s.y,_[V+P+10]=s.z,_[V+P+11]=C.itemSize===4?s.w:1)}}d={count:u,texture:S,size:new Ve(E,w)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const y=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function e3(n,e,t,i,s){let r=new WeakMap;function o(c){const h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}const t3={[y0]:"LINEAR_TONE_MAPPING",[_0]:"REINHARD_TONE_MAPPING",[M0]:"CINEON_TONE_MAPPING",[ah]:"ACES_FILMIC_TONE_MAPPING",[w0]:"AGX_TONE_MAPPING",[E0]:"NEUTRAL_TONE_MAPPING",[S0]:"CUSTOM_TONE_MAPPING"};function n3(n,e,t,i,s,r){const o=new ii(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new Ft;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));const u=new Dy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ke(h,u),m=new B0(-1,1,1,-1,0,1);let p=null,y=null,v=!1,f,g=null,x=[],M=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let _=0;_<x.length;_++){const S=x[_];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){x=E,M=x.length>0&&x[0].isRenderPass===!0;const w=o.width,_=o.height;x.length>0&&a===null&&(a=new ii(w,_,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new ii(w,_,{type:ni,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&x.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Qo(w,_),r===!0&&(c.format=ir,c.type=Zo)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<x.length;R++){const T=x[R];T.setSize&&T.setSize(w,_),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(E,w){if(v||E.toneMapping===Is&&x.length===0)return!1;if(g=w,w!==null){const _=w.width,S=w.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return M===!1&&E.setRenderTarget(o),f=E.toneMapping,E.toneMapping=Is,!0},this.hasRenderPass=function(){return M},this.end=function(E,w){E.toneMapping=f,v=!0;let _=o,S=a;for(let R=0;R<x.length;R++){const T=x[R];T.enabled!==!1&&(T.render(E,S,_,w),T.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(p!==E.outputColorSpace||y!==E.toneMapping){p=E.outputColorSpace,y=E.toneMapping,u.defines={},mt.getTransfer(p)===Rt&&(u.defines.SRGB_TRANSFER="");const R=t3[y];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(g),E.render(d,m),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Gy=new Yn,Hy=new Qo(1,1),Vy=new Py(1),Wy=new _y,Xy=new x2,qy=new Cy,Vg=[],Wg=[],Xg=new Float32Array(16),qg=new Float32Array(9),Yg=new Float32Array(4);function ra(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Vg[s];if(r===void 0&&(r=new Float32Array(s),Vg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function En(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hh(n,e){let t=Wg[e];t===void 0&&(t=new Int32Array(e),Wg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function i3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function s3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2fv(this.addr,e),Tn(t,e)}}function r3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;n.uniform3fv(this.addr,e),Tn(t,e)}}function o3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4fv(this.addr,e),Tn(t,e)}}function a3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,i))return;Yg.set(i),n.uniformMatrix2fv(this.addr,!1,Yg),Tn(t,i)}}function l3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,i))return;qg.set(i),n.uniformMatrix3fv(this.addr,!1,qg),Tn(t,i)}}function c3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,i))return;Xg.set(i),n.uniformMatrix4fv(this.addr,!1,Xg),Tn(t,i)}}function u3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function h3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2iv(this.addr,e),Tn(t,e)}}function f3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3iv(this.addr,e),Tn(t,e)}}function d3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4iv(this.addr,e),Tn(t,e)}}function p3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function m3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2uiv(this.addr,e),Tn(t,e)}}function g3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3uiv(this.addr,e),Tn(t,e)}}function v3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4uiv(this.addr,e),Tn(t,e)}}function fh(n){return n.version===0&&(n.compareFunction=my,n.needsUpdate=!0),n}function x3(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=fh(Hy):r=Gy,t.setTexture2D(e||r,s)}function y3(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Xy,s)}function _3(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=fh(Vy):r=qy,t.setTextureCube(e||r,s)}function M3(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Wy,s)}function S3(n){switch(n){case 5126:return i3;case 35664:return s3;case 35665:return r3;case 35666:return o3;case 35674:return a3;case 35675:return l3;case 35676:return c3;case 5124:case 35670:return u3;case 35667:case 35671:return h3;case 35668:case 35672:return f3;case 35669:case 35673:return d3;case 5125:return p3;case 36294:return m3;case 36295:return g3;case 36296:return v3;case 35678:case 36198:case 36298:case 36306:case 35682:return x3;case 35679:case 36299:case 36307:return y3;case 35680:case 36300:case 36308:case 36293:return _3;case 36289:case 36303:case 36311:case 36292:return M3}}function w3(n,e){n.uniform1fv(this.addr,e)}function E3(n,e){const t=ra(e,this.size,2);n.uniform2fv(this.addr,t)}function T3(n,e){const t=ra(e,this.size,3);n.uniform3fv(this.addr,t)}function b3(n,e){const t=ra(e,this.size,4);n.uniform4fv(this.addr,t)}function A3(n,e){const t=ra(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function R3(n,e){const t=ra(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function C3(n,e){const t=ra(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function P3(n,e){n.uniform1iv(this.addr,e)}function I3(n,e){n.uniform2iv(this.addr,e)}function L3(n,e){n.uniform3iv(this.addr,e)}function D3(n,e){n.uniform4iv(this.addr,e)}function N3(n,e){n.uniform1uiv(this.addr,e)}function U3(n,e){n.uniform2uiv(this.addr,e)}function z3(n,e){n.uniform3uiv(this.addr,e)}function F3(n,e){n.uniform4uiv(this.addr,e)}function O3(n,e,t){const i=this.cache,s=e.length,r=hh(t,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=fh(Hy):o=Gy;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function k3(n,e,t){const i=this.cache,s=e.length,r=hh(t,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xy,r[o])}function B3(n,e,t){const i=this.cache,s=e.length,r=hh(t,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=fh(Vy):o=qy;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function G3(n,e,t){const i=this.cache,s=e.length,r=hh(t,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wy,r[o])}function H3(n){switch(n){case 5126:return w3;case 35664:return E3;case 35665:return T3;case 35666:return b3;case 35674:return A3;case 35675:return R3;case 35676:return C3;case 5124:case 35670:return P3;case 35667:case 35671:return I3;case 35668:case 35672:return L3;case 35669:case 35673:return D3;case 5125:return N3;case 36294:return U3;case 36295:return z3;case 36296:return F3;case 35678:case 36198:case 36298:case 36306:case 35682:return O3;case 35679:case 36299:case 36307:return k3;case 35680:case 36300:case 36308:case 36293:return B3;case 36289:case 36303:case 36311:case 36292:return G3}}class V3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=S3(t.type)}}class W3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H3(t.type)}}class X3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const vf=/(\w+)(\])?(\[|\.)?/g;function $g(n,e){n.seq.push(e),n.map[e.id]=e}function q3(n,e,t){const i=n.name,s=i.length;for(vf.lastIndex=0;;){const r=vf.exec(i),o=vf.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$g(t,c===void 0?new V3(a,n,e):new W3(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new X3(a),$g(t,u)),t=u}}}class ru{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);q3(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Kg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Y3=37297;let $3=0;function K3(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Zg=new ot;function Z3(n){mt._getMatrix(Zg,mt.workingColorSpace,n);const e=`mat3( ${Zg.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case Nu:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+K3(n.getShaderSource(e),a)}else return r}function J3(n,e){const t=Z3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Q3={[y0]:"Linear",[_0]:"Reinhard",[M0]:"Cineon",[ah]:"ACESFilmic",[w0]:"AgX",[E0]:"Neutral",[S0]:"Custom"};function j3(n,e){const t=Q3[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Tc=new G;function eb(){mt.getLuminanceCoefficients(Tc);const n=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function nb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ib(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Fa(n){return n!==""}function Qg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function xp(n){return n.replace(sb,rb)}function rb(n,e){const t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xp(t)}const ob=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ev(n){return n.replace(ob,ab)}function ab(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tv(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const lb={[jc]:"SHADOWMAP_TYPE_PCF",[za]:"SHADOWMAP_TYPE_VSM"};function cb(n){return lb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ub={[ml]:"ENVMAP_MODE_REFRACTION"};function hb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ub[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const fb={[oh]:"ENVMAP_BLENDING_MULTIPLY",[ZS]:"ENVMAP_BLENDING_MIX",[JS]:"ENVMAP_BLENDING_ADD"};function db(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":fb[n.combine]||"ENVMAP_BLENDING_NONE"}function pb(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=cb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hb(t),u=db(t),d=tb(t),m=nb(r),p=s.createProgram();let y,v,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fa).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fa).join(`
`),v.length>0&&(v+=`
`)):(y=[tv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),v=[tv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Is?"#define TONE_MAPPING":"",t.toneMapping!==Is?ft.tonemapping_pars_fragment:"",t.toneMapping!==Is?j3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,J3("linearToOutputTexel",t.outputColorSpace),eb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),o=xp(o),o=Qg(o,t),o=jg(o,t),a=xp(a),a=Qg(a,t),a=jg(a,t),o=ev(o),a=ev(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",t.glslVersion===lg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=f+y+o,x=f+v+a,M=Kg(s,s.VERTEX_SHADER,g),E=Kg(s,s.FRAGMENT_SHADER,x);s.attachShader(p,M),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(T){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(E)||"",C=D.trim(),V=k.trim(),O=L.trim();let P=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,E);else{const I=Jg(s,M,"vertex"),z=Jg(s,E,"fragment");Tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+I+`
`+z)}else C!==""?st("WebGLProgram: Program Info Log:",C):(V===""||O==="")&&(W=!1);W&&(T.diagnostics={runnable:P,programLog:C,vertexShader:{log:V,prefix:y},fragmentShader:{log:O,prefix:v}})}s.deleteShader(M),s.deleteShader(E),_=new ru(s,p),S=ib(s,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Y3)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$3++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}let mb=0;class gb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new vb(e),t.set(e,i)),i}}class vb{constructor(e){this.id=mb++,this.code=e,this.usedTimes=0}}function xb(n){return n===qr||n===Iu||n===Lu}function yb(n,e,t,i,s,r){const o=new My,a=new gb,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,R,T,D,k){const L=T.fog,C=D.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,P=e.get(_.envMap||V,O),W=d[_.type];let I=i.precision;_.precision!==null&&(I=i.getMaxPrecision(_.precision),I!==_.precision&&st("WebGLProgram.getParameters:",_.precision,"not supported, using",I,"instead."));const z=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,F=z!==void 0?z.length:0;let K=0;C.morphAttributes.position!==void 0&&(K=1),C.morphAttributes.normal!==void 0&&(K=2),C.morphAttributes.color!==void 0&&(K=3);let re,H,Y,B;if(W){const we=ls[W];re=we.vertexShader,H=we.fragmentShader}else{re=_.vertexShader,H=_.fragmentShader;const we=a.getVertexShaderStage(_),at=a.getFragmentShaderStage(_);a.update(_,we,at),Y=we.id,B=at.id}const X=n.getRenderTarget(),U=n.state.buffers.depth.getReversed(),j=D.isInstancedMesh===!0,Me=D.isBatchedMesh===!0,ve=!!_.map,te=!!_.matcap,de=!!P,_e=de&&P.isPMREMTexture===!0,ke=!!_.aoMap,Qe=!!_.lightMap,Ze=!!_.bumpMap&&_.wireframe===!1,ut=!!_.normalMap,wt=!!_.displacementMap,nt=!!_.emissiveMap,At=!!_.metalnessMap,Gt=!!_.roughnessMap,Kt=_.anisotropy>0,Q=_.clearcoat>0,qt=_.diffuseRoughness>0,ht=_.dispersion>0,yt=_.retroreflectivity>0,Le=_.iridescence>0,bt=_.sheen>0,Be=_.transmission>0,je=Kt&&!!_.anisotropyMap,N=Q&&!!_.clearcoatMap,b=Q&&!!_.clearcoatNormalMap,ne=Q&&!!_.clearcoatRoughnessMap,ye=qt&&!!_.diffuseRoughnessMap,me=Le&&!!_.iridescenceMap,Ae=Le&&!!_.iridescenceThicknessMap,Pe=bt&&!!_.sheenColorMap,ce=bt&&!!_.sheenRoughnessMap,fe=!!_.specularMap,Ee=!!_.specularColorMap,$=!!_.specularIntensityMap,pe=Be&&!!_.transmissionMap,he=Be&&!!_.thicknessMap,Ce=!!_.gradientMap,Te=!!_.alphaMap,Z=_.alphaTest>0,se=!!_.alphaHash,xe=!!_.extensions;let ee=Is;_.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ee=n.toneMapping);const Se=_e?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,be={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:H,defines:_.defines,customVertexShaderID:Y,customFragmentShaderID:B,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:I,batching:Me,batchingColor:Me&&D._colorsTexture!==null,instancing:j,instancingColor:j&&D.instanceColor!==null,instancingMorph:j&&D.morphTexture!==null,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ve,matcap:te,envMap:de,envMapMode:de&&P.mapping,envMapPMREM:_e,envMapMaxLod:_e?Se.length-1:null,envMapSize:_e?Se[0].width:null,aoMap:ke,lightMap:Qe,bumpMap:Ze,normalMap:ut,displacementMap:wt,emissiveMap:nt,normalMapObjectSpace:ut&&_.normalMapType===e2,normalMapTangentSpace:ut&&_.normalMapType===Jo,packedNormalMap:ut&&_.normalMapType===Jo&&xb(_.normalMap.format),metalnessMap:At,roughnessMap:Gt,anisotropy:Kt,anisotropyMap:je,clearcoat:Q,clearcoatMap:N,clearcoatNormalMap:b,clearcoatRoughnessMap:ne,diffuseRoughness:qt,diffuseRoughnessMap:ye,dispersion:ht,retroreflection:yt,iridescence:Le,iridescenceMap:me,iridescenceThicknessMap:Ae,sheen:bt,sheenColorMap:Pe,sheenRoughnessMap:ce,specularMap:fe,specularColorMap:Ee,specularIntensityMap:$,transmission:Be,transmissionMap:pe,thicknessMap:he,gradientMap:Ce,opaque:_.transparent===!1&&_.blending===Za&&_.alphaToCoverage===!1,alphaMap:Te,alphaTest:Z,alphaHash:se,combine:_.combine,mapUv:ve&&m(_.map.channel),aoMapUv:ke&&m(_.aoMap.channel),lightMapUv:Qe&&m(_.lightMap.channel),bumpMapUv:Ze&&m(_.bumpMap.channel),normalMapUv:ut&&m(_.normalMap.channel),displacementMapUv:wt&&m(_.displacementMap.channel),emissiveMapUv:nt&&m(_.emissiveMap.channel),metalnessMapUv:At&&m(_.metalnessMap.channel),roughnessMapUv:Gt&&m(_.roughnessMap.channel),anisotropyMapUv:je&&m(_.anisotropyMap.channel),clearcoatMapUv:N&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:me&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:ce&&m(_.sheenRoughnessMap.channel),specularMapUv:fe&&m(_.specularMap.channel),specularColorMapUv:Ee&&m(_.specularColorMap.channel),specularIntensityMapUv:$&&m(_.specularIntensityMap.channel),transmissionMapUv:pe&&m(_.transmissionMap.channel),thicknessMapUv:he&&m(_.thicknessMap.channel),alphaMapUv:Te&&m(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ut||Kt),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(ve||Te),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&ut===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:U,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:K,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:k.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ee,decodeVideoTexture:ve&&_.map.isVideoTexture===!0&&mt.getTransfer(_.map.colorSpace)===Rt,decodeVideoTextureEmissive:nt&&_.emissiveMap.isVideoTexture===!0&&mt.getTransfer(_.emissiveMap.colorSpace)===Rt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mn,flipSided:_.side===On,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:xe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&_.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function y(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(v(S,_),f(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function f(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function g(_){const S=d[_.type];let R;if(S){const T=ls[S];R=_l.clone(T.uniforms)}else R=_.uniforms;return R}function x(_,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new pb(n,S,_,s),c.push(R),h.set(S,R)),R}function M(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:g,acquireProgram:x,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:w}}function _b(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Mb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function nv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function iv(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,p,y,v,f){let g=n[e];return g===void 0?(g={id:d.id,object:d,geometry:m,material:p,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:v,group:f},n[e]=g):(g.id=d.id,g.object=d,g.geometry=m,g.material=p,g.materialVariant=o(d),g.groupOrder=y,g.renderOrder=d.renderOrder,g.z=v,g.group=f),e++,g}function l(d,m,p,y,v,f,g){g.reversedDepth===!0&&(v=-v);const x=a(d,m,p,y,v,f);p.transmission>0?i.push(x):p.transparent===!0?s.push(x):t.push(x)}function c(d,m,p,y,v,f){const g=a(d,m,p,y,v,f);p.transmission>0?i.unshift(g):p.transparent===!0?s.unshift(g):t.unshift(g)}function h(d,m){t.length>1&&t.sort(d||Mb),i.length>1&&i.sort(m||nv),s.length>1&&s.sort(m||nv)}function u(){for(let d=e,m=n.length;d<m;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Sb(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new iv,n.set(i,[o])):s>=r.length?(o=new iv,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function wb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new We};break;case"SpotLight":t={position:new G,direction:new G,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function Eb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Tb=0;function bb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ab(n){const e=new wb,t=Eb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);const s=new G,r=new St,o=new St;function a(c){let h=0,u=0,d=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let m=0,p=0,y=0,v=0,f=0,g=0,x=0,M=0,E=0,w=0,_=0,S=0,R=0,T=0;c.sort(bb);for(let k=0,L=c.length;k<L;k++){const C=c[k],V=C.color,O=C.intensity,P=C.distance;let W=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===qr?W=C.shadow.map.texture:W=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=V.r*O,u+=V.g*O,d+=V.b*O;else if(C.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(C.sh.coefficients[I],O);T++}else if(C.isSunLight){const I=e.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const z=C.shadow,F=t.get(C);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[p]=F,i.sunShadowMap[p]=W;const K=z.getViewportCount();for(let re=0;re<K;re++)i.sunShadowMatrix[y+re]=z.getMatrix(re),i.sunShadowCascade[y+re]=z._cascadeData[re];y+=K,p++}i.sun[m]=I,m++}else if(C.isDirectionalLight){const I=e.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const z=C.shadow,F=t.get(C);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,i.directionalShadow[v]=F,i.directionalShadowMap[v]=W,i.directionalShadowMatrix[v]=C.shadow.matrix,E++}i.directional[v]=I,v++}else if(C.isSpotLight){const I=e.get(C);I.position.setFromMatrixPosition(C.matrixWorld),I.color.copy(V).multiplyScalar(O),I.distance=P,I.coneCos=Math.cos(C.angle),I.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),I.decay=C.decay,i.spot[g]=I;const z=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,z.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[g]=z.matrix,C.castShadow){const F=t.get(C);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=W,_++}g++}else if(C.isRectAreaLight){const I=e.get(C);I.color.copy(V).multiplyScalar(O),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),i.rectArea[x]=I,x++}else if(C.isPointLight){const I=e.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),I.distance=C.distance,I.decay=C.decay,C.castShadow){const z=C.shadow,F=t.get(C);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,F.shadowCameraNear=z.camera.near,F.shadowCameraFar=z.camera.far,i.pointShadow[f]=F,i.pointShadowMap[f]=W,i.pointShadowMatrix[f]=C.shadow.matrix,w++}i.point[f]=I,f++}else if(C.isHemisphereLight){const I=e.get(C);I.skyColor.copy(C.color).multiplyScalar(O),I.groundColor.copy(C.groundColor).multiplyScalar(O),i.hemi[M]=I,M++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const D=i.hash;(D.sunLength!==m||D.directionalLength!==v||D.pointLength!==f||D.spotLength!==g||D.rectAreaLength!==x||D.hemiLength!==M||D.numSunShadows!==p||D.numDirectionalShadows!==E||D.numPointShadows!==w||D.numSpotShadows!==_||D.numSpotMaps!==S||D.numLightProbes!==T)&&(i.sun.length=m,i.directional.length=v,i.spot.length=g,i.rectArea.length=x,i.point.length=f,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=T,D.sunLength=m,D.directionalLength=v,D.pointLength=f,D.spotLength=g,D.rectAreaLength=x,D.hemiLength=M,D.numSunShadows=p,D.numDirectionalShadows=E,D.numPointShadows=w,D.numSpotShadows=_,D.numSpotMaps=S,D.numLightProbes=T,i.version=Tb++)}function l(c,h){let u=0,d=0,m=0,p=0,y=0,v=0;const f=h.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){const M=c[g];if(M.isSunLight){const E=i.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),u++}else if(M.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),d++}else if(M.isSpotLight){const E=i.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),p++}else if(M.isRectAreaLight){const E=i.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),o.identity(),r.copy(M.matrixWorld),r.premultiply(f),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){const E=i.point[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),m++}else if(M.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),v++}}}return{setup:a,setupView:l,state:i}}function sv(n){const e=new Ab(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Rb(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new sv(n),e.set(s,[a])):r>=o.length?(a=new sv(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pb=`uniform sampler2D shadow_pass;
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
}`,Ib=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Lb=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],rv=new St,Aa=new G,xf=new G;function Db(n,e,t){let i=new yl;const s=new Ve,r=new Ve,o=new Qt,a=new W2,l=new X2,c={},h=t.maxTextureSize,u={[Xr]:On,[On]:Xr,[mn]:mn},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Cb,fragmentShader:Pb}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const p=new Ft;p.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ke(p,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jc;let f=this.type;this.render=function(w,_,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===iy&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jc);const R=n.getRenderTarget(),T=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Or),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const L=f!==this.type;L&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(V=>V.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,V=w.length;C<V;C++){const O=w[C],P=O.shadow;if(P===void 0){st("WebGLShadowMap:",O,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);const W=P.getFrameExtents();s.multiply(W),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,P.mapSize.y=r.y));const I=n.state.buffers.depth.getReversed();if(P.camera._reversedDepth=I,P.map===null||L===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===za){if(O.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new ii(s.x,s.y,{format:qr,type:ni,minFilter:hi,magFilter:hi,generateMipmaps:!1}),P.map.texture.name=O.name+".shadowMap",P.map.depthTexture=new Qo(s.x,s.y,Ki),P.map.depthTexture.name=O.name+".shadowMapDepth",P.map.depthTexture.format=mr,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=zn,P.map.depthTexture.magFilter=zn}else O.isPointLight?(P.map=new G0(s.x),P.map.depthTexture=new Py(s.x,ms)):(P.map=new ii(s.x,s.y),P.map.depthTexture=new Qo(s.x,s.y,ms)),P.map.depthTexture.name=O.name+".shadowMap",P.map.depthTexture.format=mr,this.type===jc?(P.map.depthTexture.compareFunction=I?py:dy,P.map.depthTexture.minFilter=hi,P.map.depthTexture.magFilter=hi):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=zn,P.map.depthTexture.magFilter=zn);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);const z=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();O.isPointLight!==!0&&P.updateMatrices(O,S);const F=P.camera.layers.mask&4294967294?P.camera.layers:S.layers;for(let K=0;K<z;K++){const re=P.getCamera(K);if(O.isPointLight){const H=P.camera,Y=P.matrix,B=O.distance||H.far;B!==H.far&&(H.far=B,H.updateProjectionMatrix()),Aa.setFromMatrixPosition(O.matrixWorld),H.position.copy(Aa),xf.copy(H.position),xf.add(Ib[K]),H.up.copy(Lb[K]),H.lookAt(xf),H.updateMatrixWorld(),Y.makeTranslation(-Aa.x,-Aa.y,-Aa.z),rv.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),P._frustum.setFromProjectionMatrix(rv,H.coordinateSystem,H.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)n.setRenderTarget(P.map,K),n.clear();else{K===0&&(n.setRenderTarget(P.map),n.clear());const H=P.getViewport(K);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),k.viewport(o)}i=P.getFrustum(K),M(_,S,re,O,F,this.type)}P.isPointLightShadow!==!0&&this.type===za&&g(P,S),P.needsUpdate=!1}f=this.type,v.needsUpdate=!1,n.setRenderTarget(R,T,D)};function g(w,_){const S=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new ii(s.x,s.y,{format:qr,type:ni}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,S,d,y,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,S,m,y,null)}function x(w,_,S,R){let T=null;const D=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)T=D;else if(T=S.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const k=T.uuid,L=_.uuid;let C=c[k];C===void 0&&(C={},c[k]=C);let V=C[L];V===void 0&&(V=T.clone(),C[L]=V,_.addEventListener("dispose",E)),T=V}if(T.visible=_.visible,T.wireframe=_.wireframe,R===za?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:u[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const k=n.properties.get(T);k.light=S}return T}function M(w,_,S,R,T,D){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===za)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const C=e.update(w),V=w.material;if(Array.isArray(V)){const O=C.groups;for(let P=0,W=O.length;P<W;P++){const I=O[P],z=V[I.materialIndex];if(z&&z.visible){const F=x(w,z,R,D);w.onBeforeShadow(n,w,_,S,C,F,I),n.renderBufferDirect(S,null,C,F,w,I),w.onAfterShadow(n,w,_,S,C,F,I)}}}else if(V.visible){const O=x(w,V,R,D);w.onBeforeShadow(n,w,_,S,C,O,null),n.renderBufferDirect(S,null,C,O,w,null),w.onAfterShadow(n,w,_,S,C,O,null)}}const L=w.children;for(let C=0,V=L.length;C<V;C++)M(L[C],_,S,R,T,D)}function E(w){w.target.removeEventListener("dispose",E);for(const S in c){const R=c[S],T=w.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function Nb(n,e){function t(){let $=!1;const pe=new Qt;let he=null;const Ce=new Qt(0,0,0,0);return{setMask:function(Te){he!==Te&&!$&&(n.colorMask(Te,Te,Te,Te),he=Te)},setLocked:function(Te){$=Te},setClear:function(Te,Z,se,xe,ee){ee===!0&&(Te*=xe,Z*=xe,se*=xe),pe.set(Te,Z,se,xe),Ce.equals(pe)===!1&&(n.clearColor(Te,Z,se,xe),Ce.copy(pe))},reset:function(){$=!1,he=null,Ce.set(-1,0,0,0)}}}function i(){let $=!1,pe=!1,he=null,Ce=null,Te=null;return{setReversed:function(Z){if(pe!==Z){const se=e.get("EXT_clip_control");Z?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),pe=Z;const xe=Te;Te=null,this.setClear(xe)}},getReversed:function(){return pe},setTest:function(Z){Z?U(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(Z){he!==Z&&!$&&(n.depthMask(Z),he=Z)},setFunc:function(Z){if(pe&&(Z=u2[Z]),Ce!==Z){switch(Z){case Id:n.depthFunc(n.NEVER);break;case Ld:n.depthFunc(n.ALWAYS);break;case Dd:n.depthFunc(n.LESS);break;case pl:n.depthFunc(n.LEQUAL);break;case Nd:n.depthFunc(n.EQUAL);break;case Ud:n.depthFunc(n.GEQUAL);break;case zd:n.depthFunc(n.GREATER);break;case Fd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=Z}},setLocked:function(Z){$=Z},setClear:function(Z){Te!==Z&&(Te=Z,pe&&(Z=1-Z),n.clearDepth(Z))},reset:function(){$=!1,he=null,Ce=null,Te=null,pe=!1}}}function s(){let $=!1,pe=null,he=null,Ce=null,Te=null,Z=null,se=null,xe=null,ee=null;return{setTest:function(Se){$||(Se?U(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(Se){pe!==Se&&!$&&(n.stencilMask(Se),pe=Se)},setFunc:function(Se,be,we){(he!==Se||Ce!==be||Te!==we)&&(n.stencilFunc(Se,be,we),he=Se,Ce=be,Te=we)},setOp:function(Se,be,we){(Z!==Se||se!==be||xe!==we)&&(n.stencilOp(Se,be,we),Z=Se,se=be,xe=we)},setLocked:function(Se){$=Se},setClear:function(Se){ee!==Se&&(n.clearStencil(Se),ee=Se)},reset:function(){$=!1,pe=null,he=null,Ce=null,Te=null,Z=null,se=null,xe=null,ee=null}}}const r=new t,o=new i,a=new s;let l={};const c=new WeakMap;let h={},u={},d={},m=new WeakMap,p=[],y=null,v=!1,f=null,g=null,x=null,M=null,E=null,w=null,_=null,S=new We(0,0,0),R=0,T=!1,D=null,k=null,L=null,C=null,V=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,W=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(I)[1]),P=W>=1):I.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),P=W>=2);let z=null,F={};const K=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),H=new Qt().fromArray(K),Y=new Qt().fromArray(re);function B($,pe,he,Ce){const Te=new Uint8Array(4),Z=n.createTexture();n.bindTexture($,Z),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let se=0;se<he;se++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(pe+se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Z}const X={};X[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),U(n.DEPTH_TEST),o.setFunc(pl),Ze(!1),ut(rg),U(n.CULL_FACE),ke(Or);function U($){h[$]!==!0&&(n.enable($),h[$]=!0)}function j($){h[$]!==!1&&(n.disable($),h[$]=!1)}function Me($,pe){return d[$]!==pe?(n.bindFramebuffer($,pe),d[$]=pe,$===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=pe),$===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function ve($,pe){let he=p,Ce=!1;if($){he=m.get(pe),he===void 0&&(he=[],m.set(pe,he));const Te=$.textures;if(he.length!==Te.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,se=Te.length;Z<se;Z++)he[Z]=n.COLOR_ATTACHMENT0+Z;he.length=Te.length,Ce=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(he)}function te($){return y!==$?(n.useProgram($),y=$,!0):!1}const de={[Mo]:n.FUNC_ADD,[DS]:n.FUNC_SUBTRACT,[NS]:n.FUNC_REVERSE_SUBTRACT};de[US]=n.MIN,de[zS]=n.MAX;const _e={[FS]:n.ZERO,[OS]:n.ONE,[kS]:n.SRC_COLOR,[sy]:n.SRC_ALPHA,[XS]:n.SRC_ALPHA_SATURATE,[VS]:n.DST_COLOR,[GS]:n.DST_ALPHA,[BS]:n.ONE_MINUS_SRC_COLOR,[ry]:n.ONE_MINUS_SRC_ALPHA,[WS]:n.ONE_MINUS_DST_COLOR,[HS]:n.ONE_MINUS_DST_ALPHA,[qS]:n.CONSTANT_COLOR,[YS]:n.ONE_MINUS_CONSTANT_COLOR,[$S]:n.CONSTANT_ALPHA,[KS]:n.ONE_MINUS_CONSTANT_ALPHA};function ke($,pe,he,Ce,Te,Z,se,xe,ee,Se){if($===Or){v===!0&&(j(n.BLEND),v=!1);return}if(v===!1&&(U(n.BLEND),v=!0),$!==LS){if($!==f||Se!==T){if((g!==Mo||E!==Mo)&&(n.blendEquation(n.FUNC_ADD),g=Mo,E=Mo),Se)switch($){case Za:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case un:n.blendFunc(n.ONE,n.ONE);break;case og:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ag:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Tt("WebGLState: Invalid blending: ",$);break}else switch($){case Za:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case un:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case og:Tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ag:Tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Tt("WebGLState: Invalid blending: ",$);break}x=null,M=null,w=null,_=null,S.set(0,0,0),R=0,f=$,T=Se}return}Te=Te||pe,Z=Z||he,se=se||Ce,(pe!==g||Te!==E)&&(n.blendEquationSeparate(de[pe],de[Te]),g=pe,E=Te),(he!==x||Ce!==M||Z!==w||se!==_)&&(n.blendFuncSeparate(_e[he],_e[Ce],_e[Z],_e[se]),x=he,M=Ce,w=Z,_=se),(xe.equals(S)===!1||ee!==R)&&(n.blendColor(xe.r,xe.g,xe.b,ee),S.copy(xe),R=ee),f=$,T=!1}function Qe($,pe){$.side===mn?j(n.CULL_FACE):U(n.CULL_FACE);let he=$.side===On;pe&&(he=!he),Ze(he),$.blending===Za&&$.transparent===!1?ke(Or):ke($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);const Ce=$.stencilWrite;a.setTest(Ce),Ce&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),nt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?U(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze($){D!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),D=$)}function ut($){$!==PS?(U(n.CULL_FACE),$!==k&&($===rg?n.cullFace(n.BACK):$===IS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),k=$}function wt($){$!==L&&(P&&n.lineWidth($),L=$)}function nt($,pe,he){$?(U(n.POLYGON_OFFSET_FILL),(C!==pe||V!==he)&&(C=pe,V=he,o.getReversed()&&(pe=-pe,he=-he),n.polygonOffset(pe,he))):j(n.POLYGON_OFFSET_FILL)}function At($){$?U(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function Gt($){$===void 0&&($=n.TEXTURE0+O-1),z!==$&&(n.activeTexture($),z=$)}function Kt($,pe,he){he===void 0&&(z===null?he=n.TEXTURE0+O-1:he=z);let Ce=F[he];Ce===void 0&&(Ce={type:void 0,texture:void 0},F[he]=Ce),(Ce.type!==$||Ce.texture!==pe)&&(z!==he&&(n.activeTexture(he),z=he),n.bindTexture($,pe||X[$]),Ce.type=$,Ce.texture=pe)}function Q(){const $=F[z];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function qt(){try{n.compressedTexImage2D(...arguments)}catch($){Tt("WebGLState:",$)}}function ht(){try{n.compressedTexImage3D(...arguments)}catch($){Tt("WebGLState:",$)}}function yt(){try{n.texSubImage2D(...arguments)}catch($){Tt("WebGLState:",$)}}function Le(){try{n.texSubImage3D(...arguments)}catch($){Tt("WebGLState:",$)}}function bt(){try{n.compressedTexSubImage2D(...arguments)}catch($){Tt("WebGLState:",$)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch($){Tt("WebGLState:",$)}}function je(){try{n.texStorage2D(...arguments)}catch($){Tt("WebGLState:",$)}}function N(){try{n.texStorage3D(...arguments)}catch($){Tt("WebGLState:",$)}}function b(){try{n.texImage2D(...arguments)}catch($){Tt("WebGLState:",$)}}function ne(){try{n.texImage3D(...arguments)}catch($){Tt("WebGLState:",$)}}function ye($){return u[$]!==void 0?u[$]:n.getParameter($)}function me($,pe){u[$]!==pe&&(n.pixelStorei($,pe),u[$]=pe)}function Ae($){H.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),H.copy($))}function Pe($){Y.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),Y.copy($))}function ce($,pe){let he=c.get(pe);he===void 0&&(he=new WeakMap,c.set(pe,he));let Ce=he.get($);Ce===void 0&&(Ce=n.getUniformBlockIndex(pe,$.name),n.uniformBlockBinding(pe,Ce,Ce),he.set($,Ce))}function fe($,pe,he){const Te=c.get(pe).get($);l[Te]!==he&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,he),l[Te]=he)}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,F={},d={},l={},m=new WeakMap,p=[],y=null,v=!1,f=null,g=null,x=null,M=null,E=null,w=null,_=null,S=new We(0,0,0),R=0,T=!1,D=null,k=null,L=null,C=null,V=null,H.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:U,disable:j,bindFramebuffer:Me,drawBuffers:ve,useProgram:te,setBlending:ke,setMaterial:Qe,setFlipSided:Ze,setCullFace:ut,setLineWidth:wt,setPolygonOffset:nt,setScissorTest:At,activeTexture:Gt,bindTexture:Kt,unbindTexture:Q,compressedTexImage2D:qt,compressedTexImage3D:ht,texImage2D:b,texImage3D:ne,pixelStorei:me,getParameter:ye,updateUBOMapping:ce,uniformBlockBinding:fe,texStorage2D:je,texStorage3D:N,texSubImage2D:yt,texSubImage3D:Le,compressedTexSubImage2D:bt,compressedTexSubImage3D:Be,scissor:Ae,viewport:Pe,reset:Ee}}function Ub(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap,u=new Set;let d;const m=new WeakMap,p=new Set,y=new FinalizationRegistry(N=>p.delete(N));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(N,b){return v?new OffscreenCanvas(N,b):Uu("canvas")}function g(N,b,ne){let ye=1;const me=je(N);if((me.width>ne||me.height>ne)&&(ye=ne/Math.max(me.width,me.height)),ye<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const Ae=Math.floor(ye*me.width),Pe=Math.floor(ye*me.height);d===void 0&&(d=f(Ae,Pe));const ce=b?f(Ae,Pe):d;return ce.width=Ae,ce.height=Pe,ce.getContext("2d").drawImage(N,0,0,Ae,Pe),st("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ae+"x"+Pe+")."),ce}else return"data"in N&&st("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),N;return N}function x(N){return N.generateMipmaps}function M(N){n.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(N,b,ne,ye,me,Ae=!1){if(N!==null){if(n[N]!==void 0)return n[N];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Pe;ye&&(Pe=e.get("EXT_texture_norm16"),Pe||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=b;if(b===n.RED&&(ne===n.FLOAT&&(ce=n.R32F),ne===n.HALF_FLOAT&&(ce=n.R16F),ne===n.UNSIGNED_BYTE&&(ce=n.R8),ne===n.UNSIGNED_SHORT&&Pe&&(ce=Pe.R16_EXT),ne===n.SHORT&&Pe&&(ce=Pe.R16_SNORM_EXT)),b===n.RED_INTEGER&&(ne===n.UNSIGNED_BYTE&&(ce=n.R8UI),ne===n.UNSIGNED_SHORT&&(ce=n.R16UI),ne===n.UNSIGNED_INT&&(ce=n.R32UI),ne===n.BYTE&&(ce=n.R8I),ne===n.SHORT&&(ce=n.R16I),ne===n.INT&&(ce=n.R32I)),b===n.RG&&(ne===n.FLOAT&&(ce=n.RG32F),ne===n.HALF_FLOAT&&(ce=n.RG16F),ne===n.UNSIGNED_BYTE&&(ce=n.RG8),ne===n.UNSIGNED_SHORT&&Pe&&(ce=Pe.RG16_EXT),ne===n.SHORT&&Pe&&(ce=Pe.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(ne===n.UNSIGNED_BYTE&&(ce=n.RG8UI),ne===n.UNSIGNED_SHORT&&(ce=n.RG16UI),ne===n.UNSIGNED_INT&&(ce=n.RG32UI),ne===n.BYTE&&(ce=n.RG8I),ne===n.SHORT&&(ce=n.RG16I),ne===n.INT&&(ce=n.RG32I)),b===n.RGB_INTEGER&&(ne===n.UNSIGNED_BYTE&&(ce=n.RGB8UI),ne===n.UNSIGNED_SHORT&&(ce=n.RGB16UI),ne===n.UNSIGNED_INT&&(ce=n.RGB32UI),ne===n.BYTE&&(ce=n.RGB8I),ne===n.SHORT&&(ce=n.RGB16I),ne===n.INT&&(ce=n.RGB32I)),b===n.RGBA_INTEGER&&(ne===n.UNSIGNED_BYTE&&(ce=n.RGBA8UI),ne===n.UNSIGNED_SHORT&&(ce=n.RGBA16UI),ne===n.UNSIGNED_INT&&(ce=n.RGBA32UI),ne===n.BYTE&&(ce=n.RGBA8I),ne===n.SHORT&&(ce=n.RGBA16I),ne===n.INT&&(ce=n.RGBA32I)),b===n.RGB&&(ne===n.UNSIGNED_SHORT&&Pe&&(ce=Pe.RGB16_EXT),ne===n.SHORT&&Pe&&(ce=Pe.RGB16_SNORM_EXT),ne===n.UNSIGNED_INT_5_9_9_9_REV&&(ce=n.RGB9_E5),ne===n.UNSIGNED_INT_10F_11F_11F_REV&&(ce=n.R11F_G11F_B10F)),b===n.RGBA){const fe=Ae?Nu:mt.getTransfer(me);ne===n.FLOAT&&(ce=n.RGBA32F),ne===n.HALF_FLOAT&&(ce=n.RGBA16F),ne===n.UNSIGNED_BYTE&&(ce=fe===Rt?n.SRGB8_ALPHA8:n.RGBA8),ne===n.UNSIGNED_SHORT&&Pe&&(ce=Pe.RGBA16_EXT),ne===n.SHORT&&Pe&&(ce=Pe.RGBA16_SNORM_EXT),ne===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),ne===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function _(N,b){let ne;return N?b===null||b===ms||b===Zo?ne=n.DEPTH24_STENCIL8:b===Ki?ne=n.DEPTH32F_STENCIL8:b===vl&&(ne=n.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ms||b===Zo?ne=n.DEPTH_COMPONENT24:b===Ki?ne=n.DEPTH_COMPONENT32F:b===vl&&(ne=n.DEPTH_COMPONENT16),ne}function S(N,b){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==zn&&N.minFilter!==hi?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function R(N){const b=new WeakRef(N);i.get(N).__ref=b,p.add(b),y.register(N,b,b)}function T(N){const b=i.get(N).__ref;b!==void 0&&(p.delete(b),y.unregister(b))}function D(N){L(N.target)}function k(N){C(N.target)}function L(N){N.removeEventListener("dispose",D),T(N),O(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function C(N){N.removeEventListener("dispose",k),T(N),W(N)}function V(){for(const N of p){const b=N.deref();b!==void 0&&(b.isRenderTarget===!0?C(b):L(b))}p.clear(),u.clear()}function O(N){const b=i.get(N);if(b.__webglInit===void 0)return;const ne=N.source,ye=m.get(ne);if(ye){const me=ye[b.__cacheKey];me.usedTimes--,me.usedTimes===0&&P(N),Object.keys(ye).length===0&&m.delete(ne)}i.remove(N)}function P(N){const b=i.get(N);n.deleteTexture(b.__webglTexture);const ne=N.source,ye=m.get(ne);delete ye[b.__cacheKey],o.memory.textures--}function W(N){const b=i.get(N);b.__depthDisposeCallback&&b.__depthDisposeCallback();const ne=N.depthTexture;if(ne&&ne.renderTarget===N&&L(ne),N.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(b.__webglFramebuffer[me]))for(let Ae=0;Ae<b.__webglFramebuffer[me].length;Ae++)n.deleteFramebuffer(b.__webglFramebuffer[me][Ae]);else n.deleteFramebuffer(b.__webglFramebuffer[me]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[me])}else{if(Array.isArray(b.__webglFramebuffer))for(let me=0;me<b.__webglFramebuffer.length;me++)n.deleteFramebuffer(b.__webglFramebuffer[me]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let me=0;me<b.__webglColorRenderbuffer.length;me++)b.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[me]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ye=N.textures;for(let me=0,Ae=ye.length;me<Ae;me++){const Pe=i.get(ye[me]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),o.memory.textures--),i.remove(ye[me])}i.remove(N)}let I=0;function z(){I=0}function F(){return I}function K(N){I=N}function re(){const N=I;return N>=s.maxTextures&&st("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,N}function H(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.mipmapsAutoUpdate),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function Y(N,b){const ne=i.get(N);if(N.isVideoTexture&&bt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&ne.__version!==N.version){const ye=N.image;if(ye===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{Qe(ne,N,b);return}}else N.isExternalTexture&&(ne.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture,n.TEXTURE0+b)}function B(N,b){const ne=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ne.__version!==N.version){Qe(ne,N,b);return}else N.isExternalTexture&&(ne.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ne.__webglTexture,n.TEXTURE0+b)}function X(N,b){const ne=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ne.__version!==N.version){Qe(ne,N,b);return}t.bindTexture(n.TEXTURE_3D,ne.__webglTexture,n.TEXTURE0+b)}function U(N,b){const ne=i.get(N);if(N.version>0&&ne.__version!==N.version){Ze(ne,N,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture,n.TEXTURE0+b)}const j={[gl]:n.REPEAT,[Cs]:n.CLAMP_TO_EDGE,[Od]:n.MIRRORED_REPEAT},Me={[zn]:n.NEAREST,[QS]:n.NEAREST_MIPMAP_NEAREST,[Ql]:n.NEAREST_MIPMAP_LINEAR,[hi]:n.LINEAR,[Wh]:n.LINEAR_MIPMAP_NEAREST,[nr]:n.LINEAR_MIPMAP_LINEAR},ve={[n2]:n.NEVER,[my]:n.ALWAYS,[i2]:n.LESS,[dy]:n.LEQUAL,[s2]:n.EQUAL,[py]:n.GEQUAL,[r2]:n.GREATER,[o2]:n.NOTEQUAL};function te(N,b){if(b.type===Ki&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===hi||b.magFilter===Wh||b.magFilter===Ql||b.magFilter===nr||b.minFilter===hi||b.minFilter===Wh||b.minFilter===Ql||b.minFilter===nr)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,j[b.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,j[b.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,j[b.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Me[b.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Me[b.minFilter]),b.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,ve[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zn||b.minFilter!==Ql&&b.minFilter!==nr||b.type===Ki&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function de(N,b){let ne=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",D),R(b));const ye=b.source;let me=m.get(ye);me===void 0&&(me={},m.set(ye,me));const Ae=H(b);if(Ae!==N.__cacheKey){me[Ae]===void 0&&(me[Ae]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),me[Ae].usedTimes++;const Pe=me[N.__cacheKey];Pe!==void 0&&(me[N.__cacheKey].usedTimes--,Pe.usedTimes===0&&P(b)),N.__cacheKey=Ae,N.__webglTexture=me[Ae].texture}return ne}function _e(N,b,ne){return Math.floor(Math.floor(N/ne)/b)}function ke(N,b,ne,ye){const Ae=N.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,ne,ye,b.data);else{Ae.sort(($,pe)=>$.start-pe.start);let Pe=0;for(let $=1;$<Ae.length;$++){const pe=Ae[Pe],he=Ae[$],Ce=pe.start+pe.count,Te=_e(he.start,b.width,4),Z=_e(pe.start,b.width,4);he.start<=Ce+1&&Te===Z&&_e(he.start+he.count-1,b.width,4)===Te?pe.count=Math.max(pe.count,he.start+he.count-pe.start):(++Pe,Ae[Pe]=he)}Ae.length=Pe+1;const ce=t.getParameter(n.UNPACK_ROW_LENGTH),fe=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let $=0,pe=Ae.length;$<pe;$++){const he=Ae[$],Ce=Math.floor(he.start/4),Te=Math.ceil(he.count/4),Z=Ce%b.width,se=Math.floor(Ce/b.width),xe=Te,ee=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,se),t.texSubImage2D(n.TEXTURE_2D,0,Z,se,xe,ee,ne,ye,b.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ce),t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function Qe(N,b,ne){let ye=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ye=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ye=n.TEXTURE_3D);const me=de(N,b),Ae=b.source;t.bindTexture(ye,N.__webglTexture,n.TEXTURE0+ne);const Pe=i.get(Ae);if(Ae.version!==Pe.__version||me===!0){if(t.activeTexture(n.TEXTURE0+ne),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ee=mt.getPrimaries(mt.workingColorSpace),Se=b.colorSpace===js?null:mt.getPrimaries(b.colorSpace),be=b.colorSpace===js||ee===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let fe=g(b.image,!1,s.maxTextureSize);fe=Be(b,fe);const Ee=r.convert(b.format,b.colorSpace),$=r.convert(b.type);let pe=w(b.internalFormat,Ee,$,b.normalized,b.colorSpace,b.isVideoTexture);te(ye,b);let he;const Ce=b.mipmaps,Te=b.isVideoTexture!==!0,Z=Pe.__version===void 0||me===!0,se=Ae.dataReady,xe=S(b,fe);if(b.isDepthTexture)pe=_(b.format===ir,b.type),Z&&(Te?t.texStorage2D(n.TEXTURE_2D,1,pe,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,pe,fe.width,fe.height,0,Ee,$,null));else if(b.isDataTexture)if(Ce.length>0){Te&&Z&&t.texStorage2D(n.TEXTURE_2D,xe,pe,Ce[0].width,Ce[0].height);for(let ee=0,Se=Ce.length;ee<Se;ee++)he=Ce[ee],Te?se&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,he.width,he.height,Ee,$,he.data):t.texImage2D(n.TEXTURE_2D,ee,pe,he.width,he.height,0,Ee,$,he.data);b.generateMipmaps=!1}else Te?(Z&&t.texStorage2D(n.TEXTURE_2D,xe,pe,fe.width,fe.height),se&&ke(b,fe,Ee,$)):t.texImage2D(n.TEXTURE_2D,0,pe,fe.width,fe.height,0,Ee,$,fe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Te&&Z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,pe,Ce[0].width,Ce[0].height,fe.depth);for(let ee=0,Se=Ce.length;ee<Se;ee++)if(he=Ce[ee],b.format!==hs)if(Ee!==null)if(Te){if(se)if(b.layerUpdates.size>0){const be=Og(he.width,he.height,b.format,b.type);for(const we of b.layerUpdates){const at=he.data.subarray(we*be/he.data.BYTES_PER_ELEMENT,(we+1)*be/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,we,he.width,he.height,1,Ee,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,fe.depth,Ee,he.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,pe,he.width,he.height,fe.depth,0,he.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,fe.depth,Ee,$,he.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,pe,he.width,he.height,fe.depth,0,Ee,$,he.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Te&&Z&&t.texStorage2D(n.TEXTURE_2D,xe,pe,Ce[0].width,Ce[0].height);for(let ee=0,Se=Ce.length;ee<Se;ee++)he=Ce[ee],b.format!==hs?Ee!==null?Te?se&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,he.width,he.height,Ee,he.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,pe,he.width,he.height,0,he.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?se&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,he.width,he.height,Ee,$,he.data):t.texImage2D(n.TEXTURE_2D,ee,pe,he.width,he.height,0,Ee,$,he.data)}else if(b.isDataArrayTexture)if(Te){if(Z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,pe,fe.width,fe.height,fe.depth),se)if(b.layerUpdates.size>0){const ee=Og(fe.width,fe.height,b.format,b.type);for(const Se of b.layerUpdates){const be=fe.data.subarray(Se*ee/fe.data.BYTES_PER_ELEMENT,(Se+1)*ee/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,fe.width,fe.height,1,Ee,$,be)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ee,$,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,pe,fe.width,fe.height,fe.depth,0,Ee,$,fe.data);else if(b.isData3DTexture)Te?(Z&&t.texStorage3D(n.TEXTURE_3D,xe,pe,fe.width,fe.height,fe.depth),se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ee,$,fe.data)):t.texImage3D(n.TEXTURE_3D,0,pe,fe.width,fe.height,fe.depth,0,Ee,$,fe.data);else if(b.isFramebufferTexture){if(Z)if(Te)t.texStorage2D(n.TEXTURE_2D,xe,pe,fe.width,fe.height);else{let ee=fe.width,Se=fe.height;for(let be=0;be<xe;be++)t.texImage2D(n.TEXTURE_2D,be,pe,ee,Se,0,Ee,$,null),ee>>=1,Se>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){const ee=n.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),fe.parentNode!==ee){ee.appendChild(fe),u.add(b),ee.onpaint=Se=>{const be=Se.changedElements;for(const we of u)be.includes(we.image)&&(we.needsUpdate=!0)},ee.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,fe);else{const be=n.RGBA,we=n.RGBA,at=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,be,we,at,fe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Te&&Z){const ee=je(Ce[0]);t.texStorage2D(n.TEXTURE_2D,xe,pe,ee.width,ee.height)}for(let ee=0,Se=Ce.length;ee<Se;ee++)he=Ce[ee],Te?se&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Ee,$,he):t.texImage2D(n.TEXTURE_2D,ee,pe,Ee,$,he);b.generateMipmaps=!1}else if(Te){if(Z){const ee=je(fe);t.texStorage2D(n.TEXTURE_2D,xe,pe,ee.width,ee.height)}se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,$,fe)}else t.texImage2D(n.TEXTURE_2D,0,pe,Ee,$,fe);x(b)&&b.mipmapsAutoUpdate===!0&&M(ye),Pe.__version=Ae.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function Ze(N,b,ne){if(b.image.length!==6)return;const ye=de(N,b),me=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+ne);const Ae=i.get(me);if(me.version!==Ae.__version||ye===!0){t.activeTexture(n.TEXTURE0+ne);const Pe=mt.getPrimaries(mt.workingColorSpace),ce=b.colorSpace===js?null:mt.getPrimaries(b.colorSpace),fe=b.colorSpace===js||Pe===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Ee=b.isCompressedTexture||b.image[0].isCompressedTexture,$=b.image[0]&&b.image[0].isDataTexture,pe=[];for(let we=0;we<6;we++)!Ee&&!$?pe[we]=g(b.image[we],!0,s.maxCubemapSize):pe[we]=$?b.image[we].image:b.image[we],pe[we]=Be(b,pe[we]);const he=pe[0],Ce=r.convert(b.format,b.colorSpace),Te=r.convert(b.type);let Z=w(b.internalFormat,Ce,Te,b.normalized,b.colorSpace);const se=b.isVideoTexture!==!0,xe=Ae.__version===void 0||ye===!0,ee=me.dataReady;let Se=S(b,he);te(n.TEXTURE_CUBE_MAP,b);let be;if(b.isDepthTexture){if(Z=_(b.format===ir,b.type),xe)if(se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Z,he.width,he.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Z,he.width,he.height,0,Ce,Te,null)}else if(Ee){se&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Z,he.width,he.height);for(let we=0;we<6;we++){be=pe[we].mipmaps;for(let at=0;at<be.length;at++){const et=be[at];b.format!==hs?Ce!==null?se?ee&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,0,0,et.width,et.height,Ce,et.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,Z,et.width,et.height,0,et.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,0,0,et.width,et.height,Ce,Te,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,Z,et.width,et.height,0,Ce,Te,et.data)}}}else{if(be=b.mipmaps,se&&xe){be.length>0&&Se++;const we=je(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Z,we.width,we.height)}for(let we=0;we<6;we++)if($){se?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,pe[we].width,pe[we].height,Ce,Te,pe[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Z,pe[we].width,pe[we].height,0,Ce,Te,pe[we].data);for(let at=0;at<be.length;at++){const xt=be[at].image[we].image;se?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,0,0,xt.width,xt.height,Ce,Te,xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,Z,xt.width,xt.height,0,Ce,Te,xt.data)}}else{se?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Ce,Te,pe[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Z,Ce,Te,pe[we]);for(let at=0;at<be.length;at++){const et=be[at];se?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,0,0,Ce,Te,et.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,Z,Ce,Te,et.image[we])}}}x(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Ae.__version=me.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function ut(N,b,ne,ye,me,Ae){const Pe=r.convert(ne.format,ne.colorSpace),ce=r.convert(ne.type),fe=w(ne.internalFormat,Pe,ce,ne.normalized,ne.colorSpace),Ee=i.get(b),$=i.get(ne);if($.__renderTarget=b,!Ee.__hasExternalTextures){const pe=Math.max(1,b.width>>Ae),he=Math.max(1,b.height>>Ae);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,Ae,fe,pe,he,b.depth,0,Pe,ce,null):t.texImage2D(me,Ae,fe,pe,he,0,Pe,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),Le(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,me,$.__webglTexture,0,yt(b)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ye,me,$.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(N,b,ne){if(n.bindRenderbuffer(n.RENDERBUFFER,N),b.depthBuffer){const ye=b.depthTexture,me=ye&&ye.isDepthTexture?ye.type:null,Ae=_(b.stencilBuffer,me),Pe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Le(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(b),Ae,b.width,b.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(b),Ae,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,N)}else{const ye=b.textures;for(let me=0;me<ye.length;me++){const Ae=ye[me],Pe=r.convert(Ae.format,Ae.colorSpace),ce=r.convert(Ae.type),fe=w(Ae.internalFormat,Pe,ce,Ae.normalized,Ae.colorSpace);Le(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(b),fe,b.width,b.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(b),fe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,fe,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nt(N,b,ne){const ye=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=i.get(b.depthTexture);me.__renderTarget=b;const Ae=ye?b.depthTexture.image[0]:b.depthTexture.image;(!me.__webglTexture||Ae.width!==b.width||Ae.height!==b.height)&&(Ae.width=b.width,Ae.height=b.height,b.depthTexture.needsUpdate=!0),ye?U(b.depthTexture,0):Y(b.depthTexture,0);const Pe=me.__webglTexture,ce=yt(b),fe=ye?n.TEXTURE_CUBE_MAP_POSITIVE_X+ne:n.TEXTURE_2D,Ee=b.depthTexture.format===ir?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===mr)Le(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,fe,Pe,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,fe,Pe,0);else if(b.depthTexture.format===ir)Le(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,fe,Pe,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,fe,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(N){const b=i.get(N),ne=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const ye=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ye){const me=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ye.removeEventListener("dispose",me)};ye.addEventListener("dispose",me),b.__depthDisposeCallback=me}b.__boundDepthTexture=ye}if(N.depthTexture&&!b.__autoAllocateDepthBuffer)if(ne)for(let ye=0;ye<6;ye++)nt(b.__webglFramebuffer[ye],N,ye);else N.texture.mipmaps.length>0?nt(b.__webglFramebuffer[0],N,0):nt(b.__webglFramebuffer,N,0);else if(ne){b.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ye]),b.__webglDepthbuffer[ye]===void 0)b.__webglDepthbuffer[ye]=n.createRenderbuffer(),wt(b.__webglDepthbuffer[ye],N,!1);else{const me=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=b.__webglDepthbuffer[ye];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Ae)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),wt(b.__webglDepthbuffer,N,!1);else{const me=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(N,b,ne){const ye=i.get(N);b!==void 0&&ut(ye.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ne!==void 0&&At(N)}function Kt(N){const b=N.texture,ne=i.get(N),ye=i.get(b);N.addEventListener("dispose",k),R(N);const me=N.textures,Ae=N.isWebGLCubeRenderTarget===!0,Pe=me.length>1;if(Pe||(ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture()),ye.__version=b.version,o.memory.textures++),Ae){ne.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(b.mipmaps.length>0){ne.__webglFramebuffer[ce]=[];for(let fe=0;fe<b.mipmaps.length;fe++)ne.__webglFramebuffer[ce][fe]=n.createFramebuffer()}else ne.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(b.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ce=0;ce<b.mipmaps.length;ce++)ne.__webglFramebuffer[ce]=n.createFramebuffer()}else ne.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let ce=0,fe=me.length;ce<fe;ce++){const Ee=i.get(me[ce]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&Le(N)===!1){ne.__webglMultisampledFramebuffer=n.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ce=0;ce<me.length;ce++){const fe=me[ce];ne.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ne.__webglColorRenderbuffer[ce]);const Ee=r.convert(fe.format,fe.colorSpace),$=r.convert(fe.type),pe=w(fe.internalFormat,Ee,$,fe.normalized,fe.colorSpace,N.isXRRenderTarget===!0),he=yt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,he,pe,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,ne.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(ne.__webglDepthRenderbuffer=n.createRenderbuffer(),wt(ne.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,ye.__webglTexture),te(n.TEXTURE_CUBE_MAP,b);for(let ce=0;ce<6;ce++)if(b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)ut(ne.__webglFramebuffer[ce][fe],N,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,fe);else ut(ne.__webglFramebuffer[ce],N,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);x(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ce=0,fe=me.length;ce<fe;ce++){const Ee=me[ce],$=i.get(Ee);let pe=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(pe=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,$.__webglTexture),te(pe,Ee),ut(ne.__webglFramebuffer,N,Ee,n.COLOR_ATTACHMENT0+ce,pe,0),x(Ee)&&M(pe)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ce=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,ye.__webglTexture),te(ce,b),b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)ut(ne.__webglFramebuffer[fe],N,b,n.COLOR_ATTACHMENT0,ce,fe);else ut(ne.__webglFramebuffer,N,b,n.COLOR_ATTACHMENT0,ce,0);x(b)?M(ce):b.mipmaps.length>0&&n.texParameteri(ce,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&At(N)}function Q(N){const b=N.textures;for(let ne=0,ye=b.length;ne<ye;ne++){const me=b[ne];if(x(me)&&me.mipmapsAutoUpdate===!0){const Ae=E(N),Pe=i.get(me).__webglTexture;t.bindTexture(Ae,Pe),M(Ae),t.unbindTexture()}}}const qt=[];function ht(N){if(N.samples>0){if(Le(N)===!1){const b=N.textures,ne=N.width,ye=N.height;let me=n.COLOR_BUFFER_BIT;const Ae=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(N),ce=b.length>1;if(ce)for(let Ee=0;Ee<b.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ee=0;Ee<b.length;Ee++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ee]);const $=i.get(b[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$,0)}n.blitFramebuffer(0,0,ne,ye,0,0,ne,ye,me,n.NEAREST),l===!0&&(qt.length=0,qt.push(n.COLOR_ATTACHMENT0+Ee),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&qt.push(Ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Ee=0;Ee<b.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ee]);const $=i.get(b[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,$,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const b=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function yt(N){return Math.min(s.maxSamples,N.samples)}function Le(N){const b=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function bt(N){const b=o.render.frame;h.get(N)!==b&&(h.set(N,b),N.update())}function Be(N,b){const ne=N.colorSpace,ye=N.format,me=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ne!==Du&&ne!==js&&(mt.getTransfer(ne)===Rt?(ye!==hs||me!==Mi)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Tt("WebGLTextures: Unsupported texture color space:",ne)),b}function je(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=z,this.getTextureUnits=F,this.setTextureUnits=K,this.setTexture2D=Y,this.setTexture2DArray=B,this.setTexture3D=X,this.setTextureCube=U,this.rebindTextures=Gt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Le,this.dispose=V}function zb(n,e){function t(i,s=js){let r;const o=mt.getTransfer(s);if(i===Mi)return n.UNSIGNED_BYTE;if(i===b0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===A0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cy)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uy)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ay)return n.BYTE;if(i===ly)return n.SHORT;if(i===vl)return n.UNSIGNED_SHORT;if(i===T0)return n.INT;if(i===ms)return n.UNSIGNED_INT;if(i===Ki)return n.FLOAT;if(i===ni)return n.HALF_FLOAT;if(i===hy)return n.ALPHA;if(i===fy)return n.RGB;if(i===hs)return n.RGBA;if(i===mr)return n.DEPTH_COMPONENT;if(i===ir)return n.DEPTH_STENCIL;if(i===R0)return n.RED;if(i===C0)return n.RED_INTEGER;if(i===qr)return n.RG;if(i===P0)return n.RG_INTEGER;if(i===I0)return n.RGBA_INTEGER;if(i===eu||i===tu||i===nu||i===iu)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===eu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===iu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===eu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nu)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===iu)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kd||i===Bd||i===Gd||i===Hd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vd||i===Wd||i===Xd||i===qd||i===Yd||i===Iu||i===$d)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vd||i===Wd)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xd)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===qd)return r.COMPRESSED_R11_EAC;if(i===Yd)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Iu)return r.COMPRESSED_RG11_EAC;if(i===$d)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kd||i===Zd||i===Jd||i===Qd||i===jd||i===ep||i===tp||i===np||i===ip||i===sp||i===rp||i===op||i===ap||i===lp)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kd)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zd)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jd)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qd)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jd)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ep)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tp)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===np)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ip)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sp)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rp)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===op)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ap)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lp)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cp||i===up||i===hp)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===cp)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===up)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hp)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fp||i===dp||i===Lu||i===pp)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===fp)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dp)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pp)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ob=`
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

}`;class kb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Iy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Mn({vertexShader:Fb,fragmentShader:Ob,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bb extends Kr{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,p=null;const y=typeof XRWebGLBinding<"u",v=new kb,f={},g=t.getContextAttributes();let x=null,M=null;const E=[],w=[],_=new Ve;let S=null,R=null;const T=new ci;T.viewport=new Qt;const D=new ci;D.viewport=new Qt;const k=[T,D],L=new Z2;let C=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Y=E[H];return Y===void 0&&(Y=new jh,E[H]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(H){let Y=E[H];return Y===void 0&&(Y=new jh,E[H]=Y),Y.getGripSpace()},this.getHand=function(H){let Y=E[H];return Y===void 0&&(Y=new jh,E[H]=Y),Y.getHandSpace()};function O(H){const Y=w.indexOf(H.inputSource);if(Y===-1)return;const B=E[Y];B!==void 0&&(B.update(H.inputSource,H.frame,c||o),B.dispatchEvent({type:H.type,data:H.inputSource}))}function P(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",W);for(let H=0;H<E.length;H++){const Y=w[H];Y!==null&&(w[H]=null,E[H].disconnect(Y))}C=null,V=null,v.reset();for(const H in f)delete f[H];if(e.setRenderTarget(x),m=null,d=null,u=null,s=null,M=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),R!==null){const H=R.camera;H.fov=R.fov,H.zoom=R.zoom,H.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",P),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,X=null,U=null;g.depth&&(U=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=g.stencil?ir:mr,X=g.stencil?Zo:ms);const j={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(j),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new ii(d.textureWidth,d.textureHeight,{format:hs,type:Mi,depthTexture:new Qo(d.textureWidth,d.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const B={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new ii(m.framebufferWidth,m.framebufferHeight,{format:hs,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(H){for(let Y=0;Y<H.removed.length;Y++){const B=H.removed[Y],X=w.indexOf(B);X>=0&&(w[X]=null,E[X].disconnect(B))}for(let Y=0;Y<H.added.length;Y++){const B=H.added[Y];let X=w.indexOf(B);if(X===-1){for(let j=0;j<E.length;j++)if(j>=w.length){w.push(B),X=j;break}else if(w[j]===null){w[j]=B,X=j;break}if(X===-1)break}const U=E[X];U&&U.connect(B)}}function I(H,Y){Y===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Y.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Y=H.near,B=H.far;v.texture!==null&&(v.depthNear>0&&(Y=v.depthNear),v.depthFar>0&&(B=v.depthFar)),L.near=D.near=T.near=Y,L.far=D.far=T.far=B,(C!==L.near||V!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,V=L.far),L.layers.mask=H.layers.mask|6,T.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;const X=H.parent,U=L.cameras;I(L,X);for(let j=0;j<U.length;j++)I(U[j],X);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&H.isPerspectiveCamera&&(R={camera:H,fov:H.fov,zoom:H.zoom}),z(H,L,X)};function z(H,Y,B){B===null?H.matrix.copy(Y.matrixWorld):(H.matrix.copy(B.matrixWorld),H.matrix.invert(),H.matrix.multiply(Y.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Y.projectionMatrix),H.projectionMatrixInverse.copy(Y.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Fu*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(L)},this.getCameraTexture=function(H){return f[H]};let F=null;function K(H,Y){if(h=Y.getViewerPose(c||o),p=Y,h!==null){const B=h.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let X=!1;B.length!==L.cameras.length&&(L.cameras.length=0,X=!0);for(let ve=0;ve<B.length;ve++){const te=B[ve];let de=null;if(m!==null)de=m.getViewport(te);else{const ke=u.getViewSubImage(d,te);de=ke.viewport,ve===0&&(e.setRenderTargetTextures(M,ke.colorTexture,ke.depthStencilTexture),e.setRenderTarget(M))}let _e=k[ve];_e===void 0&&(_e=new ci,_e.layers.enable(ve),_e.viewport=new Qt,k[ve]=_e),_e.matrix.fromArray(te.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(te.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(de.x,de.y,de.width,de.height),ve===0&&(L.matrix.copy(_e.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),X===!0&&L.cameras.push(_e)}const U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();const ve=u.getDepthInformation(B[0]);ve&&ve.isValid&&ve.texture&&v.init(ve,s.renderState)}if(U&&U.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let ve=0;ve<B.length;ve++){const te=B[ve].camera;if(te){let de=f[te];de||(de=new Iy,f[te]=de);const _e=u.getCameraImage(te);de.sourceTexture=_e}}}}for(let B=0;B<E.length;B++){const X=w[B],U=E[B];X!==null&&U!==void 0&&U.update(X,Y,c||o)}F&&F(H,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),p=null}const re=new Fy;re.setAnimationLoop(K),this.setAnimationLoop=function(H){F=H},this.dispose=function(){}}}const Gb=new St,Yy=new ot;Yy.set(-1,0,0,0,1,0,0,0,1);function Hb(n,e){function t(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,Ly(n)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function s(v,f,g,x,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(v,f):f.isMeshLambertMaterial?(r(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(v,f),u(v,f)):f.isMeshPhongMaterial?(r(v,f),h(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(v,f),d(v,f),f.isMeshPhysicalMaterial&&m(v,f,M)):f.isMeshMatcapMaterial?(r(v,f),p(v,f)):f.isMeshDepthMaterial?r(v,f):f.isMeshDistanceMaterial?(r(v,f),y(v,f)):f.isMeshNormalMaterial?r(v,f):f.isLineBasicMaterial?(o(v,f),f.isLineDashedMaterial&&a(v,f)):f.isPointsMaterial?l(v,f,g,x):f.isSpriteMaterial?c(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,t(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,t(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===On&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,t(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===On&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,t(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,t(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const g=e.get(f),x=g.envMap,M=g.envMapRotation;x&&(v.envMap.value=x,v.envMapRotation.value.setFromMatrix4(Gb.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Yy),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,v.aoMapTransform))}function o(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,t(f.map,v.mapTransform))}function a(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,g,x){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*g,v.scale.value=x*.5,f.map&&(v.map.value=f.map,t(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function c(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,t(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function h(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function u(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function d(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function m(v,f,g){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===On&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,f){f.matcap&&(v.matcap.value=f.matcap)}function y(v,f){const g=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Vb(n,e,t,i){let s={},r={};function o(g,x){const M=x.program;i.uniformBlockBinding(g,M,s[g.id])}function a(g,x){let M=s[g.id];M===void 0&&(p(g),M=l(g),s[g.id]=M,g.addEventListener("dispose",v));const E=x.program;i.updateUBOMapping(g,E);const w=e.render.frame;r[g.id]!==w&&(c(g),r[g.id]=w)}function l(g){const x=n.createBuffer(),M=g.__size,E=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function c(g){const x=s[g.id],M=g.uniforms,E=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,_=M.length;w<_;w++){const S=M[w];if(Array.isArray(S))for(let R=0,T=S.length;R<T;R++)h(S[R],w,R,E);else h(S,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(g,x,M,E){if(d(g,x,M,E)===!0){const w=g.__offset,_=g.value;if(Array.isArray(_)){let S=0;for(let R=0;R<_.length;R++){const T=_[R],D=y(T,!0);u(T,g.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,g.__data)}}function u(g,x,M){typeof g=="number"||typeof g=="boolean"?x[M]=g:g.isMatrix3?(x[M]=g.elements[0],x[M+1]=g.elements[1],x[M+2]=g.elements[2],x[M+3]=0,x[M+4]=g.elements[3],x[M+5]=g.elements[4],x[M+6]=g.elements[5],x[M+7]=0,x[M+8]=g.elements[6],x[M+9]=g.elements[7],x[M+10]=g.elements[8],x[M+11]=0):ArrayBuffer.isView(g)?x.set(g.subarray(0,x.length-M),M):g.toArray(x,M)}function d(g,x,M,E){const w=g.value,_=x+"_"+M;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);const S=E[_];let R=!1;for(let T=0;T<w.length;T++)m(w[T],S,T)===!0&&(R=!0);return R}return m(w,E,_)}function m(g,x,M){if(x[M]===void 0)return typeof g=="number"||typeof g=="boolean"?x[M]=g:ArrayBuffer.isView(g)?x[M]=g.slice():x[M]=g.clone(),!0;{const E=x[M];if(typeof g=="number"||typeof g=="boolean"){if(E!==g)return x[M]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(E.equals(g)===!1)return E.copy(g),!0}}return!1}function p(g){const x=g.uniforms;let M=0;const E=16;for(let _=0,S=x.length;_<S;_++){const R=Array.isArray(x[_])?x[_]:[x[_]];for(let T=0,D=R.length;T<D;T++){const k=R[T],L=Array.isArray(k.value)?k.value:[k.value],C=Array.isArray(x[_])||Array.isArray(k.value);let V=M;for(let P=0,W=L.length;P<W;P++){const I=L[P],z=y(I,C),F=M%E,K=F%z.boundary,re=F+K;M+=K,re!==0&&E-re<z.storage&&(M+=E-re),P===0&&(V=M),M+=z.storage}const O=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new O((M-V)/Float32Array.BYTES_PER_ELEMENT),k.__offset=V}}const w=M%E;return w>0&&(M+=E-w),g.__size=M,g.__cache={},this}function y(g,x){const M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=16,M.storage=48):g.isMatrix4?(M.boundary=16,M.storage=64):g.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(M.boundary=16,M.storage=g.byteLength):st("WebGLRenderer: Unsupported uniform value type.",g),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(g){const x=g.target;x.removeEventListener("dispose",v),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(const g in s)n.deleteBuffer(s[g]);s={},r={}}return{bind:o,update:a,dispose:f}}const Wb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let rs=null;function Xb(){return rs===null&&(rs=new Ry(Wb,16,16,qr,ni),rs.name="DFG_LUT",rs.minFilter=hi,rs.magFilter=hi,rs.wrapS=Cs,rs.wrapT=Cs,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}class qb{constructor(e={}){const{canvas:t=l2(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Mi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const y=m,v=new Set([I0,P0,C0]),f=new Set([Mi,ms,vl,Zo,b0,A0]),g=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const _=[],S=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let D=!1,k=null,L=null,C=null,V=null;this._outputColorSpace=ei;let O=0,P=0,W=null,I=-1,z=null;const F=new Qt,K=new Qt;let re=null;const H=new We(0);let Y=0,B=t.width,X=t.height,U=1,j=null,Me=null;const ve=new Qt(0,0,B,X),te=new Qt(0,0,B,X);let de=!1;const _e=new yl,ke=new U0;let Qe=!1,Ze=!1;const ut=new St,wt=new G,nt=new Qt,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function Kt(){return W===null?U:1}let Q=i;function qt(A,J){return t.getContext(A,J)}let ht,yt,Le,bt,Be,je,N,b,ne,ye,me,Ae,Pe,ce,fe,Ee,$,pe,he,Ce,Te,Z,se;try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${x0}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",we,!1),Q===null){const J="webgl2";if(Q=qt(J,A),Q===null)throw qt(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(A){throw t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Tt("WebGLRenderer: "+A.message),A}function xe(){ht=new KT(Q),ht.init(),Te=new zb(Q,ht),yt=new OT(Q,ht,e,Te),Le=new Nb(Q,ht),yt.reversedDepthBuffer&&d&&Le.buffers.depth.setReversed(!0),L=Q.createFramebuffer(),C=Q.createFramebuffer(),V=Q.createFramebuffer(),bt=new QT(Q),Be=new _b,je=new Ub(Q,ht,Le,Be,yt,Te,bt),N=new $T(T),b=new ew(Q),Z=new zT(Q,b),ne=new ZT(Q,b,bt,Z),ye=new e3(Q,ne,b,Z,bt),pe=new jT(Q,yt,je),fe=new kT(Be),me=new yb(T,N,ht,yt,Z,fe),Ae=new Hb(T,Be),Pe=new Sb,ce=new Rb(ht),$=new UT(T,N,Le,ye,p,l),Ee=new Db(T,ye,yt),se=new Vb(Q,bt,yt,Le),he=new FT(Q,ht,bt),Ce=new JT(Q,ht,bt),bt.programs=me.programs,T.capabilities=yt,T.extensions=ht,T.properties=Be,T.renderLists=Pe,T.shadowMap=Ee,T.state=Le,T.info=bt}y!==Mi&&(R=new n3(y,t.width,t.height,a,s,r));const ee=new Bb(T,Q);this.xr=ee,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const A=ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(A){A!==void 0&&(U=A,this.setSize(B,X,!1))},this.getSize=function(A){return A.set(B,X)},this.setSize=function(A,J,ue=!0){if(ee.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}B=A,X=J,t.width=Math.floor(A*U),t.height=Math.floor(J*U),ue===!0&&(t.style.width=A+"px",t.style.height=J+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,J)},this.getDrawingBufferSize=function(A){return A.set(B*U,X*U).floor()},this.setDrawingBufferSize=function(A,J,ue){B=A,X=J,U=ue,t.width=Math.floor(A*ue),t.height=Math.floor(J*ue),this.setViewport(0,0,A,J)},this.setEffects=function(A){if(y===Mi){Tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let J=0;J<A.length;J++)if(A[J].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(F)},this.getViewport=function(A){return A.copy(ve)},this.setViewport=function(A,J,ue,ae){A.isVector4?ve.set(A.x,A.y,A.z,A.w):ve.set(A,J,ue,ae),Le.viewport(F.copy(ve).multiplyScalar(Kt()).round())},this.getScissor=function(A){return A.copy(te)},this.setScissor=function(A,J,ue,ae){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,J,ue,ae),Le.scissor(K.copy(te).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(A){Le.setScissorTest(de=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){Me=A},this.getClearColor=function(A){return A.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor(...arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha(...arguments)},this.clear=function(A=!0,J=!0,ue=!0){let ae=0;if(A){let le=!1;if(W!==null){const Ie=W.texture.format;le=v.has(Ie)}if(le){const Ie=W.texture.type,Xe=f.has(Ie),De=$.getClearColor(),Ue=$.getClearAlpha(),He=De.r,tt=De.g,it=De.b;Xe?(g[0]=He,g[1]=tt,g[2]=it,g[3]=Ue,Q.clearBufferuiv(Q.COLOR,0,g)):(x[0]=He,x[1]=tt,x[2]=it,x[3]=Ue,Q.clearBufferiv(Q.COLOR,0,x))}else ae|=Q.COLOR_BUFFER_BIT}J&&(ae|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(ae|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&Q.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",we,!1),$.dispose(),Pe.dispose(),ce.dispose(),je.dispose(),Be.dispose(),N.dispose(),ye.dispose(),ne.dispose(),Z.dispose(),se.dispose(),me.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",bn),ee.removeEventListener("sessionend",kt),nn.stop()};function Se(A){A.preventDefault(),zu("WebGLRenderer: Context Lost."),D=!0}function be(){zu("WebGLRenderer: Context Restored."),D=!1;const A=bt.autoReset,J=Ee.enabled,ue=Ee.autoUpdate,ae=Ee.needsUpdate,le=Ee.type;xe(),bt.autoReset=A,Ee.enabled=J,Ee.autoUpdate=ue,Ee.needsUpdate=ae,Ee.type=le}function we(A){Tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function at(A){const J=A.target;J.removeEventListener("dispose",at),et(J)}function et(A){xt(A),Be.remove(A)}function xt(A){const J=Be.get(A).programs;J!==void 0&&(J.forEach(function(ue){me.releaseProgram(ue)}),A.isShaderMaterial&&me.releaseShaderCache(A))}this.renderBufferDirect=function(A,J,ue,ae,le,Ie){J===null&&(J=At);const Xe=le.isMesh&&le.matrixWorld.determinantAffine()<0,De=Qr(A,J,ue,ae,le);Le.setMaterial(ae,Xe);let Ue=ue.index,He=1;if(ae.wireframe===!0){if(Ue=ne.getWireframeAttribute(ue),Ue===void 0)return;He=2}const tt=ue.drawRange,it=ue.attributes.position;let Ye=tt.start*He,lt=(tt.start+tt.count)*He;Ie!==null&&(Ye=Math.max(Ye,Ie.start*He),lt=Math.min(lt,(Ie.start+Ie.count)*He)),Ue!==null?(Ye=Math.max(Ye,0),lt=Math.min(lt,Ue.count)):it!=null&&(Ye=Math.max(Ye,0),lt=Math.min(lt,it.count));const Zt=lt-Ye;if(Zt<0||Zt===1/0)return;Z.setup(le,ae,De,ue,Ue);let Nt,Ct=he;if(Ue!==null&&(Nt=b.get(Ue),Ct=Ce,Ct.setIndex(Nt)),le.isMesh)ae.wireframe===!0?(Le.setLineWidth(ae.wireframeLinewidth*Kt()),Ct.setMode(Q.LINES)):Ct.setMode(Q.TRIANGLES);else if(le.isLine){let An=ae.linewidth;An===void 0&&(An=1),Le.setLineWidth(An*Kt()),le.isLineSegments?Ct.setMode(Q.LINES):le.isLineLoop?Ct.setMode(Q.LINE_LOOP):Ct.setMode(Q.LINE_STRIP)}else le.isPoints?Ct.setMode(Q.POINTS):le.isSprite&&Ct.setMode(Q.TRIANGLES);if(le.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))Ct.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{const An=le._multiDrawStarts,$e=le._multiDrawCounts,Nn=le._multiDrawCount,_t=Ue?b.get(Ue).bytesPerElement:1,xs=Be.get(ae).currentProgram.getUniforms();for(let Rn=0;Rn<Nn;Rn++)xs.setValue(Q,"_gl_DrawID",Rn),Ct.render(An[Rn]/_t,$e[Rn])}else if(le.isInstancedMesh)Ct.renderInstances(Ye,Zt,le.count);else if(ue.isInstancedBufferGeometry){const An=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,$e=Math.min(ue.instanceCount,An);Ct.renderInstances(Ye,Zt,$e)}else Ct.render(Ye,Zt)};function Dt(A,J,ue,ae){k!==null&&A.isNodeMaterial&&k.setObject(ae,A),Qe===!0&&fe.setState(A,ue,!1),A.transparent===!0&&A.side===mn&&A.forceSinglePass===!1?(A.side=On,A.needsUpdate=!0,Gi(A,J,ae),A.side=Xr,A.needsUpdate=!0,Gi(A,J,ae),A.side=mn):Gi(A,J,ae)}this.compile=function(A,J,ue=null){ue===null&&(ue=A),k!==null&&k.renderStart(A,J,ue),w=ce.get(ue),w.init(J),S.push(w),ue.traverseVisible(function(le){le.isLight&&le.layers.test(J.layers)&&(w.pushLight(le),le.castShadow&&w.pushShadow(le))}),A!==ue&&A.traverseVisible(function(le){le.isLight&&le.layers.test(J.layers)&&(w.pushLight(le),le.castShadow&&w.pushShadow(le))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),Ze=this.localClippingEnabled,Qe=fe.init(this.clippingPlanes,Ze),Qe===!0&&fe.setGlobalState(this.clippingPlanes,J),k!==null&&Ee.render(w.state.shadowsArray,ue,J);const ae=new Set;return A.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;const Ie=le.material;if(Ie)if(Array.isArray(Ie))for(let Xe=0;Xe<Ie.length;Xe++){const De=Ie[Xe];Dt(De,ue,J,le),ae.add(De)}else Dt(Ie,ue,J,le),ae.add(Ie)}),w=S.pop(),k!==null&&k.renderEnd(),ae},this.compileAsync=function(A,J,ue=null){const ae=this.compile(A,J,ue);return new Promise(le=>{function Ie(){if(ae.forEach(function(Xe){const Ue=Be.get(Xe).currentProgram;(Ue===void 0||Ue.isReady())&&ae.delete(Xe)}),ae.size===0){le(A);return}setTimeout(Ie,10)}ht.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let gn=null;function vn(A){gn&&gn(A)}function bn(){nn.stop()}function kt(){nn.start()}const nn=new Fy;nn.setAnimationLoop(vn),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(A){gn=A,ee.setAnimationLoop(A),A===null?nn.stop():nn.start()},ee.addEventListener("sessionstart",bn),ee.addEventListener("sessionend",kt),this.render=function(A,J){if(J!==void 0&&J.isCamera!==!0){Tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(A,J);const ue=ee.enabled===!0&&ee.isPresenting===!0,ae=R!==null&&(W===null||ue)&&R.begin(T,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(J),J=ee.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,J,W),w=ce.get(A,S.length),w.init(J),w.state.textureUnits=je.getTextureUnits(),S.push(w),ut.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?ke.setFromArrayCamera(J):_e.setFromProjectionMatrix(ut,Zi,J.reversedDepth),Ze=this.localClippingEnabled,Qe=fe.init(this.clippingPlanes,Ze),E=Pe.get(A,_.length),E.init(),_.push(E),this.info.render.frame++,ee.enabled===!0&&ee.isPresenting===!0){const Xe=T.xr.getDepthSensingMesh();Xe!==null&&Bn(Xe,J,-1/0,T.sortObjects)}Bn(A,J,0,T.sortObjects),E.finish(),k!==null&&k.updateLights(w.state.lightsArray),T.sortObjects===!0&&E.sort(j,Me),Gt=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Gt&&$.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),Qe===!0&&fe.beginShadows();const le=w.state.shadowsArray;if(Ee.render(le,A,J),Qe===!0&&fe.endShadows(),(ae&&R.hasRenderPass())===!1){const Xe=E.opaque,De=E.transmissive;if(w.setupLights(),J.isArrayCamera){const Ue=J.cameras;if(De.length>0)for(let He=0,tt=Ue.length;He<tt;He++){const it=Ue[He];xn(Xe,De,A,it)}Gt&&$.render(A);for(let He=0,tt=Ue.length;He<tt;He++){const it=Ue[He];Ln(E,A,it,it.viewport)}}else De.length>0&&xn(Xe,De,A,J),Gt&&$.render(A),Ln(E,A,J)}W!==null&&P===0&&(je.updateMultisampleRenderTarget(W),je.updateRenderTargetMipmap(W)),ae&&R.end(T),A.isScene===!0&&A.onAfterRender(T,A,J),Z.resetDefaultState(),I=-1,z=null,S.pop(),S.length>0?(w=S[S.length-1],je.setTextureUnits(w.state.textureUnits),Qe===!0&&fe.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,k!==null&&k.renderEnd()};function Bn(A,J,ue,ae){if(A.visible===!1)return;if(A.layers.test(J.layers)){if(A.isGroup)ue=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(J);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Xe=J.isArrayCamera?ke:_e;if(!A.frustumCulled||A.intersectsFrustum(Xe)){ae&&nt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ut);const De=ye.update(A),Ue=A.material;Ue.visible&&E.push(A,De,Ue,ue,nt.z,null,J)}}else if(A.isMesh||A.isLine||A.isPoints){const Xe=J.isArrayCamera?ke:_e;if(!A.frustumCulled||A.intersectsFrustum(Xe)){const De=ye.update(A),Ue=A.material;if(ae&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),nt.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),nt.copy(De.boundingSphere.center)),nt.applyMatrix4(A.matrixWorld).applyMatrix4(ut)),Array.isArray(Ue)){const He=De.groups;for(let tt=0,it=He.length;tt<it;tt++){const Ye=He[tt],lt=Ue[Ye.materialIndex];lt&&lt.visible&&E.push(A,De,lt,ue,nt.z,Ye,J)}}else Ue.visible&&E.push(A,De,Ue,ue,nt.z,null,J)}}}const Ie=A.children;for(let Xe=0,De=Ie.length;Xe<De;Xe++)Bn(Ie[Xe],J,ue,ae)}function Ln(A,J,ue,ae){const{opaque:le,transmissive:Ie,transparent:Xe}=A;w.setupLightsView(ue),Qe===!0&&fe.setGlobalState(T.clippingPlanes,ue),ae&&Le.viewport(F.copy(ae)),le.length>0&&Dn(le,J,ue),Ie.length>0&&Dn(Ie,J,ue),Xe.length>0&&Dn(Xe,J,ue),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function xn(A,J,ue,ae){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ae.id]===void 0){const Ye=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ae.id]=new ii(1,1,{generateMipmaps:!0,type:Ye?ni:Mi,minFilter:nr,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const Ie=w.state.transmissionRenderTarget[ae.id],Xe=ae.viewport||F;Ie.setSize(Xe.z*T.transmissionResolutionScale,Xe.w*T.transmissionResolutionScale);const De=T.getRenderTarget(),Ue=T.getActiveCubeFace(),He=T.getActiveMipmapLevel();T.setRenderTarget(Ie),T.getClearColor(H),Y=T.getClearAlpha(),Y<1&&T.setClearColor(16777215,.5),T.clear(),Gt&&$.render(ue);const tt=T.toneMapping;T.toneMapping=Is;const it=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),w.setupLightsView(ae),Qe===!0&&fe.setGlobalState(T.clippingPlanes,ae),Dn(A,ue,ae),je.updateMultisampleRenderTarget(Ie),je.updateRenderTargetMipmap(Ie),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let lt=0,Zt=J.length;lt<Zt;lt++){const Nt=J[lt],{object:Ct,geometry:An,material:$e,group:Nn}=Nt;if($e.side===mn&&Ct.layers.test(ae.layers)){const _t=$e.side;$e.side=On,$e.needsUpdate=!0,ai(Ct,ue,ae,An,$e,Nn),$e.side=_t,$e.needsUpdate=!0,Ye=!0}}Ye===!0&&(je.updateMultisampleRenderTarget(Ie),je.updateRenderTargetMipmap(Ie))}T.setRenderTarget(De,Ue,He),T.setClearColor(H,Y),it!==void 0&&(ae.viewport=it),T.toneMapping=tt}function Dn(A,J,ue){const ae=J.isScene===!0?J.overrideMaterial:null;for(let le=0,Ie=A.length;le<Ie;le++){const Xe=A[le],{object:De,geometry:Ue,group:He}=Xe;let tt=Xe.material;tt.allowOverride===!0&&ae!==null&&(tt=ae),De.layers.test(ue.layers)&&ai(De,J,ue,Ue,tt,He)}}function ai(A,J,ue,ae,le,Ie){k!==null&&le.isNodeMaterial&&k.setObject(A,le),A.onBeforeRender(T,J,ue,ae,le,Ie),A.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),le.onBeforeRender(T,J,ue,ae,A,Ie),le.transparent===!0&&le.side===mn&&le.forceSinglePass===!1?(le.side=On,le.needsUpdate=!0,T.renderBufferDirect(ue,J,ae,le,A,Ie),le.side=Xr,le.needsUpdate=!0,T.renderBufferDirect(ue,J,ae,le,A,Ie),le.side=mn):T.renderBufferDirect(ue,J,ae,le,A,Ie),A.onAfterRender(T,J,ue,ae,le,Ie)}function ie(A){let J=0;for(const ue of A)ue.texture!==null&&J++;return J}function Gi(A,J,ue){J.isScene!==!0&&(J=At);const ae=Be.get(A),le=w.state.lights,Ie=w.state.shadowsArray,Xe=le.state.version,De=me.getParameters(A,le.state,Ie,J,ue,w.state.lightProbeGridArray),Ue=me.getProgramCacheKey(De);let He=ae.programs;ae.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?J.environment:null,ae.fog=J.fog;const tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ae.envMap=N.get(A.envMap||ae.environment,tt),ae.envMapRotation=ae.environment!==null&&A.envMap===null?J.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",at),He=new Map,ae.programs=He,ae.programVariants=new Map);let it=He.get(Ue);if(it!==void 0){if(ae.currentProgram===it&&ae.lightsStateVersion===Xe)return ca(A,De),it}else De.uniforms=me.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,ue,De),A.onBeforeCompile(De,T),it=me.acquireProgram(De,Ue),He.set(Ue,it),ae.uniforms=De.uniforms;const Ye=ae.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ye.clippingPlanes=fe.uniform),ca(A,De),ae.needsLights=ns(A),ae.lightsStateVersion=Xe,ae.needsLights&&(Ye.ambientLightColor.value=le.state.ambient,Ye.lightProbe.value=le.state.probe,Ye.sunLights.value=le.state.sun,Ye.sunLightShadows.value=le.state.sunShadow,Ye.directionalLights.value=le.state.directional,Ye.directionalLightShadows.value=le.state.directionalShadow,Ye.spotLights.value=le.state.spot,Ye.spotLightShadows.value=le.state.spotShadow,Ye.rectAreaLights.value=le.state.rectArea,Ye.ltc_1.value=le.state.rectAreaLTC1,Ye.ltc_2.value=le.state.rectAreaLTC2,Ye.pointLights.value=le.state.point,Ye.pointLightShadows.value=le.state.pointShadow,Ye.hemisphereLights.value=le.state.hemi,Ye.sunShadowMatrix.value=le.state.sunShadowMatrix,Ye.sunShadowCascade.value=le.state.sunShadowCascade,Ye.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Ye.spotLightMatrix.value=le.state.spotLightMatrix,Ye.spotLightMap.value=le.state.spotLightMap,Ye.pointShadowMatrix.value=le.state.pointShadowMatrix),ae.numLightProbeGrids=ie(w.state.lightProbeGridArray),ae.currentProgram=it,ae.uniformsList=null,it}function ks(A,J,ue,ae,le){const Ie=Be.get(A),Xe=Ie.currentProgram.id+","+ae+","+le;let De=Ie.programVariants.get(Xe);return De===void 0?(De=Gi(A,J,ue),Ie.programVariants.set(Xe,De)):(Ie.currentProgram=De,Ie.uniformsList=null,Ie.outputColorSpace=ae,Ie.toneMapping=le),De}function Jr(A){if(A.uniformsList===null){const J=A.currentProgram.getUniforms();A.uniformsList=ru.seqWithValue(J.seq,A.uniforms)}return A.uniformsList}function ca(A,J){const ue=Be.get(A);ue.outputColorSpace=J.outputColorSpace,ue.batching=J.batching,ue.batchingColor=J.batchingColor,ue.instancing=J.instancing,ue.instancingColor=J.instancingColor,ue.instancingMorph=J.instancingMorph,ue.skinning=J.skinning,ue.morphTargets=J.morphTargets,ue.morphNormals=J.morphNormals,ue.morphColors=J.morphColors,ue.morphTargetsCount=J.morphTargetsCount,ue.numClippingPlanes=J.numClippingPlanes,ue.numIntersection=J.numClipIntersection,ue.vertexAlphas=J.vertexAlphas,ue.vertexTangents=J.vertexTangents,ue.toneMapping=J.toneMapping}function Qr(A,J,ue,ae,le){J.isScene!==!0&&(J=At),je.resetTextureUnits();const Ie=J.fog,Xe=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?J.environment:null,De=W===null?T.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:mt.workingColorSpace,Ue=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,He=N.get(ae.envMap||Xe,Ue),tt=ae.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,it=!!ue.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ye=!!ue.morphAttributes.position,lt=!!ue.morphAttributes.normal,Zt=!!ue.morphAttributes.color;let Nt=Is;ae.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Nt=T.toneMapping);const Ct=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,An=Ct!==void 0?Ct.length:0,$e=Be.get(ae),Nn=w.state.lights;if(Qe===!0&&(Ze===!0||A!==z)){const Fe=A===z&&ae.id===I;fe.setState(ae,A,Fe)}let _t=!1,xs=!1;ae.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Nn.state.version||le.isBatchedMesh&&$e.batching===!1||!le.isBatchedMesh&&$e.batching===!0||le.isBatchedMesh&&$e.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&$e.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&$e.instancing===!1||!le.isInstancedMesh&&$e.instancing===!0||le.isSkinnedMesh&&$e.skinning===!1||!le.isSkinnedMesh&&$e.skinning===!0||le.isInstancedMesh&&$e.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&$e.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&$e.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&$e.instancingMorph===!1&&le.morphTexture!==null||$e.envMap!==He||ae.fog===!0&&$e.fog!==Ie||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==fe.numPlanes||$e.numIntersection!==fe.numIntersection)||$e.vertexAlphas!==tt||$e.vertexTangents!==it||$e.morphTargets!==Ye||$e.morphNormals!==lt||$e.morphColors!==Zt||$e.morphTargetsCount!==An||$e.numLightProbeGrids!==ie(w.state.lightProbeGridArray)?_t=!0:($e.outputColorSpace!==De||$e.toneMapping!==Nt)&&(xs=!0):(_t=!0,$e.__version=ae.version);let Rn=$e.currentProgram;(_t===!0||xs===!0)&&(Rn=xs===!0?ks(ae,J,le,De,Nt):Gi(ae,J,le),k&&ae.isNodeMaterial&&k.onUpdateProgram(ae,Rn,$e));let jr=!1,Ri=!1,q=!1;const oe=Rn.getUniforms(),ge=$e.uniforms;if(Le.useProgram(Rn.program)&&(jr=!0,Ri=!0,q=!0),ae.id!==I&&(I=ae.id,Ri=!0),jr||z!==A){Le.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),oe.setValue(Q,"projectionMatrix",A.projectionMatrix),oe.setValue(Q,"viewMatrix",A.matrixWorldInverse);const Je=oe.map.cameraPosition;Je!==void 0&&Je.setValue(Q,wt.setFromMatrixPosition(A.matrixWorld)),yt.logarithmicDepthBuffer&&oe.setValue(Q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&oe.setValue(Q,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,Ri=!0,q=!0)}if($e.needsLights&&(Nn.state.sunShadowMap.length>0&&oe.setValue(Q,"sunShadowMap",Nn.state.sunShadowMap,je),Nn.state.directionalShadowMap.length>0&&oe.setValue(Q,"directionalShadowMap",Nn.state.directionalShadowMap,je),Nn.state.spotShadowMap.length>0&&oe.setValue(Q,"spotShadowMap",Nn.state.spotShadowMap,je),Nn.state.pointShadowMap.length>0&&oe.setValue(Q,"pointShadowMap",Nn.state.pointShadowMap,je)),le.isSkinnedMesh){oe.setOptional(Q,le,"bindMatrix"),oe.setOptional(Q,le,"bindMatrixInverse");const Fe=le.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),oe.setValue(Q,"boneTexture",Fe.boneTexture,je))}le.isBatchedMesh&&(oe.setOptional(Q,le,"batchingTexture"),oe.setValue(Q,"batchingTexture",le._matricesTexture,je),oe.setOptional(Q,le,"batchingIdTexture"),oe.setValue(Q,"batchingIdTexture",le._indirectTexture,je),oe.setOptional(Q,le,"batchingColorTexture"),le._colorsTexture!==null&&oe.setValue(Q,"batchingColorTexture",le._colorsTexture,je));const Ge=ue.morphAttributes;if((Ge.position!==void 0||Ge.normal!==void 0||Ge.color!==void 0)&&pe.update(le,ue,Rn),(Ri||$e.receiveShadow!==le.receiveShadow)&&($e.receiveShadow=le.receiveShadow,oe.setValue(Q,"receiveShadow",le.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&J.environment!==null&&(ge.envMapIntensity.value=J.environmentIntensity),ge.dfgLUT!==void 0&&(ge.dfgLUT.value=Xb()),Ri){if(oe.setValue(Q,"toneMappingExposure",T.toneMappingExposure),$e.needsLights&&mh(ge,q),Ie&&ae.fog===!0&&Ae.refreshFogUniforms(ge,Ie),Ae.refreshMaterialUniforms(ge,ae,U,X,w.state.transmissionRenderTarget[A.id]),$e.needsLights&&$e.numLightProbeGrids>0){const Fe=M;let Je=0;for(const pt of w.state.lightProbeGridArray)pt.texture!==null&&(Fe.textures[Je]=pt.texture,Fe.min[Je]=pt.boundingBox.min,Fe.max[Je]=pt.boundingBox.max,Fe.resolution[Je]=pt.resolution,Je++);for(const pt in Fe)Fe[pt].length=Je;ge.probesSH.value=Fe.textures,ge.probesMin.value=Fe.min,ge.probesMax.value=Fe.max,ge.probesResolution.value=Fe.resolution}ru.upload(Q,Jr($e),ge,je)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(ru.upload(Q,Jr($e),ge,je),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&oe.setValue(Q,"center",le.center),oe.setValue(Q,"modelViewMatrix",le.modelViewMatrix),oe.setValue(Q,"normalMatrix",le.normalMatrix),oe.setValue(Q,"modelMatrix",le.matrixWorld),ae.uniformsGroups!==void 0){const Fe=ae.uniformsGroups;for(let Je=0,pt=Fe.length;Je<pt;Je++){const Ht=Fe[Je];se.update(Ht,Rn),se.bind(Ht,Rn)}}return Rn}function mh(A,J){A.ambientLightColor.needsUpdate=J,A.lightProbe.needsUpdate=J,A.sunLights.needsUpdate=J,A.sunLightShadows.needsUpdate=J,A.directionalLights.needsUpdate=J,A.directionalLightShadows.needsUpdate=J,A.pointLights.needsUpdate=J,A.pointLightShadows.needsUpdate=J,A.spotLights.needsUpdate=J,A.spotLightShadows.needsUpdate=J,A.rectAreaLights.needsUpdate=J,A.hemisphereLights.needsUpdate=J}function ns(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,J,ue){const ae=Be.get(A);ae.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),Be.get(A.texture).__webglTexture=J,Be.get(A.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:ue,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,J){const ue=Be.get(A);ue.__webglFramebuffer=J,ue.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(A,J=0,ue=0){W=A,O=J,P=ue;let ae=null,le=!1,Ie=!1;if(A){const De=Be.get(A);if(De.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(Q.FRAMEBUFFER,De.__webglFramebuffer),F.copy(A.viewport),K.copy(A.scissor),re=A.scissorTest,Le.viewport(F),Le.scissor(K),Le.setScissorTest(re),I=-1;return}else if(De.__webglFramebuffer===void 0)je.setupRenderTarget(A);else if(De.__hasExternalTextures)je.rebindTextures(A,Be.get(A.texture).__webglTexture,Be.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const tt=A.depthTexture;if(De.__boundDepthTexture!==tt){if(tt!==null&&Be.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(A)}}const Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ie=!0);const He=Be.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[J])?ae=He[J][ue]:ae=He[J],le=!0):A.samples>0&&je.useMultisampledRTT(A)===!1?ae=Be.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?ae=He[ue]:ae=He,F.copy(A.viewport),K.copy(A.scissor),re=A.scissorTest}else F.copy(ve).multiplyScalar(U).floor(),K.copy(te).multiplyScalar(U).floor(),re=de;if(ue!==0&&(ae=L),Le.bindFramebuffer(Q.FRAMEBUFFER,ae)&&Le.drawBuffers(A,ae),Le.viewport(F),Le.scissor(K),Le.setScissorTest(re),le){const De=Be.get(A.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+J,De.__webglTexture,ue)}else if(Ie){const De=J;for(let Ue=0;Ue<A.textures.length;Ue++){const He=Be.get(A.textures[Ue]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Ue,He.__webglTexture,ue,De)}}else if(A!==null&&ue!==0){const De=Be.get(A.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,De.__webglTexture,ue)}I=-1};function Ll(A){const J=Be.get(A);return(J.__readFormat!==A.format||J.__readType!==A.type)&&(J.__readFormat=A.format,J.__readType=A.type,J.__formatReadable=yt.textureFormatReadable(A.format),J.__typeReadable=yt.textureTypeReadable(A.type)),J}this.readRenderTargetPixels=function(A,J,ue,ae,le,Ie,Xe,De=0){if(!(A&&A.isWebGLRenderTarget)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ue=Ue[Xe],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Le.bindFramebuffer(Q.FRAMEBUFFER,Ue);try{const He=A.textures[De],tt=He.format,it=He.type;A.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+De);const Ye=Ll(He);if(Ye.__formatReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=A.width-ae&&ue>=0&&ue<=A.height-le&&Q.readPixels(J,ue,ae,le,Te.convert(tt),Te.convert(it),Ie)}finally{const He=W!==null?Be.get(W).__webglFramebuffer:null;Le.bindFramebuffer(Q.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,J,ue,ae,le,Ie,Xe,De=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ue=Ue[Xe],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(J>=0&&J<=A.width-ae&&ue>=0&&ue<=A.height-le){Le.bindFramebuffer(Q.FRAMEBUFFER,Ue);const He=A.textures[De],tt=He.format,it=He.type;A.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+De);const Ye=Ll(He);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,lt),Q.bufferData(Q.PIXEL_PACK_BUFFER,Ie.byteLength,Q.STREAM_READ),Q.readPixels(J,ue,ae,le,Te.convert(tt),Te.convert(it),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);const Zt=W!==null?Be.get(W).__webglFramebuffer:null;Le.bindFramebuffer(Q.FRAMEBUFFER,Zt);const Nt=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await c2(Q,Nt,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,lt),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Ie),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(lt),Q.deleteSync(Nt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,J=null,ue=0){const ae=Math.pow(2,-ue),le=Math.floor(A.image.width*ae),Ie=Math.floor(A.image.height*ae),Xe=J!==null?J.x:0,De=J!==null?J.y:0;je.setTexture2D(A,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,ue,0,0,Xe,De,le,Ie),Le.unbindTexture()},this.copyTextureToTexture=function(A,J,ue=null,ae=null,le=0,Ie=0){let Xe,De,Ue,He,tt,it,Ye,lt,Zt;const Nt=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(ue!==null)Xe=ue.max.x-ue.min.x,De=ue.max.y-ue.min.y,Ue=ue.isBox3?ue.max.z-ue.min.z:1,He=ue.min.x,tt=ue.min.y,it=ue.isBox3?ue.min.z:0;else{const oe=Math.pow(2,-le);Xe=Math.floor(Nt.width*oe),De=Math.floor(Nt.height*oe),A.isDataArrayTexture?Ue=Nt.depth:A.isData3DTexture?Ue=Math.floor(Nt.depth*oe):Ue=1,He=0,tt=0,it=0}ae!==null?(Ye=ae.x,lt=ae.y,Zt=ae.z):(Ye=0,lt=0,Zt=0);const Ct=Te.convert(J.format),An=Te.convert(J.type);let $e;J.isData3DTexture?(je.setTexture3D(J,0),$e=Q.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(je.setTexture2DArray(J,0),$e=Q.TEXTURE_2D_ARRAY):(je.setTexture2D(J,0),$e=Q.TEXTURE_2D),Le.activeTexture(Q.TEXTURE0),Le.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,J.flipY),Le.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Le.pixelStorei(Q.UNPACK_ALIGNMENT,J.unpackAlignment);const Nn=Le.getParameter(Q.UNPACK_ROW_LENGTH),_t=Le.getParameter(Q.UNPACK_IMAGE_HEIGHT),xs=Le.getParameter(Q.UNPACK_SKIP_PIXELS),Rn=Le.getParameter(Q.UNPACK_SKIP_ROWS),jr=Le.getParameter(Q.UNPACK_SKIP_IMAGES);Le.pixelStorei(Q.UNPACK_ROW_LENGTH,Nt.width),Le.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Nt.height),Le.pixelStorei(Q.UNPACK_SKIP_PIXELS,He),Le.pixelStorei(Q.UNPACK_SKIP_ROWS,tt),Le.pixelStorei(Q.UNPACK_SKIP_IMAGES,it);const Ri=A.isDataArrayTexture||A.isData3DTexture,q=J.isDataArrayTexture||J.isData3DTexture;if(A.isDepthTexture){const oe=Be.get(A),ge=Be.get(J),Ge=Be.get(oe.__renderTarget),Fe=Be.get(ge.__renderTarget);Le.bindFramebuffer(Q.READ_FRAMEBUFFER,Ge.__webglFramebuffer),Le.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Je=0;Je<Ue;Je++)Ri&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Be.get(A).__webglTexture,le,it+Je),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Be.get(J).__webglTexture,Ie,Zt+Je)),Q.blitFramebuffer(He,tt,He+Xe,tt+De,Ye,lt,Ye+Xe,lt+De,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Le.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Le.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(le!==0||A.isRenderTargetTexture||Be.has(A)){const oe=Be.get(A),ge=Be.get(J);Le.bindFramebuffer(Q.READ_FRAMEBUFFER,C),Le.bindFramebuffer(Q.DRAW_FRAMEBUFFER,V);for(let Ge=0;Ge<Ue;Ge++)Ri?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,oe.__webglTexture,le,it+Ge):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,oe.__webglTexture,le),q?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ge.__webglTexture,Ie,Zt+Ge):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,ge.__webglTexture,Ie),le!==0?Q.blitFramebuffer(He,tt,He+Xe,tt+De,Ye,lt,Ye+Xe,lt+De,Q.COLOR_BUFFER_BIT,Q.NEAREST):q?Q.copyTexSubImage3D($e,Ie,Ye,lt,Zt+Ge,He,tt,Xe,De):Q.copyTexSubImage2D($e,Ie,Ye,lt,He,tt,Xe,De);Le.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Le.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else q?A.isDataTexture||A.isData3DTexture?Q.texSubImage3D($e,Ie,Ye,lt,Zt,Xe,De,Ue,Ct,An,Nt.data):J.isCompressedArrayTexture?Q.compressedTexSubImage3D($e,Ie,Ye,lt,Zt,Xe,De,Ue,Ct,Nt.data):Q.texSubImage3D($e,Ie,Ye,lt,Zt,Xe,De,Ue,Ct,An,Nt):A.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Ie,Ye,lt,Xe,De,Ct,An,Nt.data):A.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Ie,Ye,lt,Nt.width,Nt.height,Ct,Nt.data):Q.texSubImage2D(Q.TEXTURE_2D,Ie,Ye,lt,Xe,De,Ct,An,Nt);Le.pixelStorei(Q.UNPACK_ROW_LENGTH,Nn),Le.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,_t),Le.pixelStorei(Q.UNPACK_SKIP_PIXELS,xs),Le.pixelStorei(Q.UNPACK_SKIP_ROWS,Rn),Le.pixelStorei(Q.UNPACK_SKIP_IMAGES,jr),Ie===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&Q.generateMipmap($e),Le.unbindTexture()},this.initRenderTarget=function(A){Be.get(A).__webglFramebuffer===void 0&&je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?je.setTextureCube(A,0):A.isData3DTexture?je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?je.setTexture2DArray(A,0):je.setTexture2D(A,0),Le.unbindTexture()},this.resetState=function(){O=0,P=0,W=null,Le.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const ou={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class oa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Yb=new B0(-1,1,1,-1,0,1);class $b extends Ft{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}}const Kb=new $b;class H0{constructor(e){this._mesh=new Ke(Kb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Yb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class V0 extends oa{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Mn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_l.clone(e.uniforms),this.material=new Mn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new H0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ov extends oa{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Zb extends oa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Jb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ve);this._width=i.width,this._height=i.height,t=new ii(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ni}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new V0(ou),this.copyPass.material.blending=Or,this.timer=new J2}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ov!==void 0&&(o instanceof ov?i=!0:o instanceof Zb&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Qb extends oa{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new We}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const jb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ea extends oa{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ve(e.x,e.y):new Ve(256,256),this.clearColor=new We(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ii(r,o,{type:ni,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new ii(r,o,{type:ni,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new ii(r,o,{type:ni,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=jb;this.highPassUniforms=_l.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ve(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_l.clone(ou.uniforms),this.blendMaterial=new Mn({uniforms:this.copyUniforms,vertexShader:ou.vertexShader,fragmentShader:ou.fragmentShader,premultipliedAlpha:!0,blending:un,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new We,this._oldClearAlpha=1,this._basic=new en,this._fsQuad=new H0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ve(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ea.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ea.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const s=[],r=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Mn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ve(.5,.5)},direction:{value:new Ve(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Mn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ea.BlurDirectionX=new Ve(1,0);ea.BlurDirectionY=new Ve(0,1);const bc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class eA extends oa{constructor(){super(),this.isOutputPass=!0,this.uniforms=_l.clone(bc.uniforms),this.material=new Dy({name:bc.name,uniforms:this.uniforms,vertexShader:bc.vertexShader,fragmentShader:bc.fragmentShader}),this._fsQuad=new H0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===Rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===y0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===M0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ah?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===w0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===E0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===S0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const tA=98,Ot=n=>tA*Math.pow(2,n/12),yf=.2,av=16,lv=[{strings:[7,12,15],bass:-12,walk:[0,7,12,10]},{strings:[7,12,15],bass:-4,walk:[0,7,4,7]},{strings:[8,12,15],bass:-7,walk:[0,3,7,3]},{strings:[11,14,17],bass:-5,walk:[0,4,7,4]},{strings:[12,15,19],bass:-12,walk:[0,7,10,12]},{strings:[10,14,19],bass:-9,walk:[0,4,7,4]},{strings:[8,15,19],bass:-7,walk:[0,7,3,7]},{strings:[11,17,20],bass:-5,walk:[0,7,4,-1]}],nA=[{strings:[7,12,16],bass:-12,walk:[0,7,12,7]},{strings:[9,12,16],bass:-7,walk:[0,4,7,4]},{strings:[7,11,16],bass:-8,walk:[0,3,7,3]},{strings:[9,14,18],bass:-5,walk:[0,4,7,4]}],cv=[[0,0,6,19],[0,6,2,20],[0,8,4,19],[0,12,4,15],[1,0,6,17],[1,6,2,15],[1,8,7,12],[2,0,6,20],[2,6,2,22],[2,8,4,20],[2,12,4,17],[3,0,9,19],[3,12,4,14],[4,0,6,24],[4,6,2,22],[4,8,4,19],[4,12,4,22],[5,0,6,27],[5,6,2,26],[5,8,7,22],[6,0,4,17],[6,4,4,20],[6,8,4,24],[6,12,4,27],[7,0,6,26],[7,6,2,23],[7,8,7,19]];function iA(n,e,t,i){const s=n.createBiquadFilter();s.type="lowpass",s.frequency.value=420,s.Q.value=.6;const r=n.createGain();r.gain.value=0,s.connect(r),r.connect(e),r.connect(t);const o=lv[0].strings.map(g=>[-7,7].map(x=>{const M=n.createOscillator();return M.type="sawtooth",M.frequency.value=Ot(g),M.detune.value=x,M.connect(s),M.start(),M})),a=n.createOscillator();a.frequency.value=.13;const l=n.createGain();l.gain.value=110,a.connect(l).connect(s.frequency),a.start();const c=n.createOscillator();c.type="sawtooth";const h=n.createOscillator();h.type="triangle";const u=n.createBiquadFilter();u.type="bandpass",u.frequency.value=820,u.Q.value=.9;const d=n.createGain();d.gain.value=0;const m=n.createOscillator();m.frequency.value=5.1;const p=n.createGain();p.gain.value=7,m.connect(p),p.connect(c.detune),p.connect(h.detune),c.connect(u),h.connect(u),u.connect(d),d.connect(e),d.connect(t);for(const g of[c,h,m])g.start();const y=(g,x,M,E=1.5)=>{const w=Ot(g);i.tone("sine",w,w,x,E,M,.9,.004),i.tone("sine",w*4,w*4,x,E*.35,M*.22,.5,.002)};let v=0,f=0;return{update(g,x){for(s.frequency.setTargetAtTime(420+x.lit*1500+x.danger*260+x.dawn*700,g,.8),r.gain.setTargetAtTime(.036+x.lit*.02,g,1.2),f<g-1&&(f=g+.03);f<g+.14;){const M=x.dawn>.5?nA:lv,E=v%av,w=Math.floor(v/av),_=w%M.length,S=M[_],R=Math.floor(w/M.length),T=f+(E%2===1?.025:E%4===2?.012:0),D=Ot(S.bass);E===0&&o.forEach((O,P)=>O.forEach(W=>W.frequency.setTargetAtTime(Ot(S.strings[P]),T,.35)));const k=x.lit>.2||x.danger>.25||x.peak>.2;if(k?E%4===0:E===0||E===10){const O=k?Ot(S.bass+S.walk[E/4]):D;i.tone("triangle",O,O,T,k?.62:1.1,.17,.08,.012),i.tone("sine",O*2,O*2,T,.3,.05,.05,.006)}const L=.012+x.lit*.016+x.danger*.016;(E%4===2||x.lit>.5&&E%4===3)&&i.hush("highpass",6400,7400,T,.07,L,.1,.004),x.lit>.2&&(E===4||E===12)&&i.hush("bandpass",2300,1500,T,.2,.034,.35,.03);const C=x.dawn>.5||x.lit>.6?2:x.lit>.25?4:0;if(C>0&&E%C===0&&x.peak<.6){const O=[0,1,2,1,0,2,1,2];y(S.strings[O[(E/2+_)%8]]+12,T,E%8===0?.034:.022)}if(x.lit<.2&&x.dawn<.5&&R%2===0&&_<2)for(const[O,P,,W]of cv)O===_&&P===E&&y(W+12,T+Math.random()*.03,.026,1.8);if(x.dawn<.5&&x.peak<.5&&R%2===(x.lit>.6?0:1)&&(x.lit>.6||x.lit>.25&&_<4)){for(const[O,P,W,I]of cv)if(O===_&&P===E){const z=Ot(I);c.frequency.setTargetAtTime(z,T,.022),h.frequency.setTargetAtTime(z,T,.022),d.gain.setTargetAtTime(.075,T,.05),d.gain.setTargetAtTime(.03,T+W*yf*.4,.25),d.gain.setTargetAtTime(0,T+W*yf*.86,.07)}}if(x.peak>.15){(E%4===0||E===7||E===11||E===14)&&i.tone("sine",E%8===0?98:130,48,T,.2,.22*x.peak,.15,.003),E%8===4&&i.hush("bandpass",1900,1200,T,.13,.1*x.peak,.3,.002);const O=Ot(S.strings[E%3]+(E>7?12:0));E%2===0&&i.tone("sawtooth",O,O,T,.15,.028*x.peak,.4,.008)}v+=1,f+=yf}}}}function sA(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=10,i.ratio.value=9,i.attack.value=.004,i.release.value=.22;const s=e.createGain();s.gain.value=.72,i.connect(s).connect(t);const r=e.createGain();r.gain.value=.9,r.connect(i);let o=r;const a=e.createBuffer(2,Math.floor(e.sampleRate*2.1),e.sampleRate);for(let Y=0;Y<2;Y+=1){const B=a.getChannelData(Y);for(let X=0;X<B.length;X+=1)B[X]=(Math.random()*2-1)*Math.pow(1-X/B.length,3)}const l=e.createConvolver();l.buffer=a;const c=e.createGain();c.gain.value=.3,l.connect(c).connect(i);const h=e.createGain();h.connect(l);const u=e.createBuffer(1,e.sampleRate*2,e.sampleRate),d=u.getChannelData(0);for(let Y=0;Y<d.length;Y+=1)d[Y]=Math.random()*2-1;const m=()=>{const Y=e.createBufferSource();return Y.buffer=u,Y.loop=!0,Y.start(),Y},p=e.createBiquadFilter();p.type="bandpass",p.frequency.value=320,p.Q.value=.6;const y=e.createGain();y.gain.value=.08,m().connect(p).connect(y).connect(r);const v=e.createBiquadFilter();v.type="bandpass",v.frequency.value=1100,v.Q.value=5;const f=e.createGain();f.gain.value=0,m().connect(v).connect(f).connect(r);const g=(Y,B,X)=>{const U=e.createBiquadFilter();U.type=Y,U.frequency.value=B,U.Q.value=X;const j=e.createGain();return j.gain.value=0,m().connect(U).connect(j).connect(r),{gain:j,filter:U}},x=g("highpass",3600,.4),M=g("bandpass",950,.8),E=g("bandpass",5200,1.6),w=g("lowpass",260,.5),_=e.createGain();_.gain.value=0;const S=e.createBiquadFilter();S.type="lowpass",S.frequency.value=320,S.connect(_).connect(r);for(const Y of[61,64.5,122.6]){const B=e.createOscillator();B.type="sawtooth",B.frequency.value=Y,B.connect(S),B.start()}const R=e.createGain();R.gain.value=0,R.connect(r);const T=[50,100,150.5],D=T.map((Y,B)=>{const X=e.createOscillator();X.type=B===0?"sine":"triangle",X.frequency.value=Y;const U=e.createGain();return U.gain.value=[.5,.35,.16][B],X.connect(U).connect(R),X.start(),X}),k=e.createOscillator();k.type="sawtooth";const L=e.createBiquadFilter();L.type="lowpass",L.frequency.value=900;const C=e.createGain();C.gain.value=0,k.connect(L).connect(C).connect(r),C.connect(h),k.start();const V=(Y,B)=>{if(B<=0)return;const X=e.createGain();X.gain.value=B,Y.connect(X).connect(h)},O=(Y,B,X,U,j,Me,ve=.3,te=.008)=>{const de=e.createOscillator(),_e=e.createGain();de.type=Y,de.frequency.setValueAtTime(B,U),X!==B&&de.frequency.exponentialRampToValueAtTime(Math.max(20,X),U+j),_e.gain.setValueAtTime(1e-4,U),_e.gain.exponentialRampToValueAtTime(Me,U+te),_e.gain.exponentialRampToValueAtTime(1e-4,U+j),de.connect(_e).connect(o),V(_e,ve),de.start(U),de.stop(U+j+.05)},P=(Y,B,X,U,j,Me,ve=.2,te=.01,de=.8)=>{const _e=e.createBufferSource();_e.buffer=u,_e.loop=!0;const ke=e.createBiquadFilter();ke.type=Y,ke.Q.value=de,ke.frequency.setValueAtTime(B,U),X!==B&&ke.frequency.exponentialRampToValueAtTime(X,U+j);const Qe=e.createGain();Qe.gain.setValueAtTime(1e-4,U),Qe.gain.exponentialRampToValueAtTime(Me,U+te),Qe.gain.exponentialRampToValueAtTime(1e-4,U+j),_e.connect(ke).connect(Qe).connect(o),V(Qe,ve),_e.start(U,Math.random()),_e.stop(U+j+.05)},W=(Y,B,X)=>{for(let U=0;U<6;U+=1){const j=B*(1-U*.06)*(1+(Math.random()-.5)*.05);O("sawtooth",j*1.25,j*.86,Y+U*.105,.09,X*(1-U*.1),.5,.012),O("sine",j*2.5,j*1.9,Y+U*.105,.08,X*.6,.4,.01)}},I=iA(e,r,h,{tone:O,hush:P}),z={x:0,y:0,z:0,rightX:1,rightZ:0};let F=0,K=1,re=0,H=12;return{update(Y,B){F+=Y;const X=e.currentTime;if(p.frequency.setTargetAtTime(280+Math.sin(F*.21)*90+B.rush*620,X,.15),y.gain.setTargetAtTime(.07+Math.sin(F*.33)*.025+B.rush*.32,X,.12),v.frequency.setTargetAtTime(800+B.rush*1500,X,.15),f.gain.setTargetAtTime(Math.max(0,B.rush-.35)*.16,X,.12),R.gain.setTargetAtTime(B.hum*(B.running?.26:.07),X,.2),D.forEach((U,j)=>U.frequency.setTargetAtTime(T[j]*(B.running?1.12:1),X,.6)),x.gain.gain.setTargetAtTime(B.rain*(.05+Math.sin(F*.4)*.008),X,.5),M.gain.gain.setTargetAtTime(B.rain*.06,X,.5),E.gain.gain.setTargetAtTime(B.gas*B.gas*.06,X,.3),w.gain.gain.setTargetAtTime(B.lit*(.12+Math.sin(F*.27)*.03),X,.8),_.gain.setTargetAtTime(Math.max(0,B.drone)*.16*(.85+Math.sin(F*7)*.15),X,.15),o=r,K-=Y,K<=0&&(K=.15+Math.random()*.9,B.rain>.1||Math.random()<.15)){const U=900+Math.random()*1500;O("sine",U,U*1.5,X,.06,.012+Math.random()*.012,.9,.003)}H-=Y,H<=0&&(H=17+Math.random()*18,B.lit>.4&&Math.random()<.6?[0,.34].forEach(U=>O("sine",1318,1312,X+U,.9,.018,1,.003)):[0,.02].forEach((U,j)=>O("sawtooth",73+j*37,72+j*36.5,X+U,2.6,.03,1,.5))),B.playing&&B.health<.34?(re-=Y,re<=0&&(re=.62+B.health,O("sine",62,40,X,.14,.34,0,.006),O("sine",56,38,X+.17,.13,.22,0,.006))):re=0,I.update(X,B)},crank(Y){const B=e.currentTime;C.gain.setTargetAtTime(Y>0?.05:0,B,.05),k.frequency.setTargetAtTime(60+Y*260+Math.sin(F*22)*6,B,.05),L.frequency.setTargetAtTime(400+Y*1800,B,.05)},listen(Y,B,X){z.x=Y.x,z.y=Y.y,z.z=Y.z,z.rightX=B,z.rightZ=X},play(Y,B=1,X){const U=e.currentTime+.004;if(o=r,X){const j=X.x-z.x,Me=X.z-z.z,ve=Math.hypot(j,X.y-z.y,Me),te=e.createStereoPanner();te.pan.value=ve<1?0:Math.max(-.85,Math.min(.85,(j*z.rightX+Me*z.rightZ)/ve*Math.min(1,ve/8)));const de=e.createGain();de.gain.value=1/(1+Math.pow(Math.max(0,ve-9)/22,1.4)),de.connect(te).connect(r),o=de}if(Y==="jump")P("bandpass",500,1300,U,.14,.12,.1),O("sine",190,300,U,.12,.06,0);else if(Y==="step")P("lowpass",620+Math.random()*260,200,U,.06,.13*B,.05,.003),P("bandpass",2600+Math.random()*900,1700,U+.012,.05,.05*B,.1,.006,1.2);else if(Y==="land")O("sine",110,42,U,.2,.1+.28*B,.1),P("lowpass",900,160,U,.18,.1+.25*B,.15,.004);else if(Y==="open")P("bandpass",300,1500,U,.26,.4,.25,.03,.9),O("triangle",150,240,U+.05,.18,.09,.2),P("lowpass",420,120,U+.14,.12,.35,.2,.004);else if(Y==="fold")P("bandpass",1300,300,U,.18,.24,.15,.02);else if(Y==="dash")P("bandpass",420,2900,U,.24,.42,.2,.015,1.2),O("sine",240,90,U,.2,.12,.1);else if(Y==="fire")P("highpass",2400,5200,U,.09,.24,.3,.002),O("square",760,220,U,.1,.06,.3,.002),O("triangle",1450,1380,U+.1,.32,.12,.8,.002),P("bandpass",700,1900,U+.1,.5,.14,.2,.05,3);else if(Y==="refused")O("square",180,130,U,.09,.05,0);else if(Y==="arrive")O("sine",150,60,U,.14,.2,.1),O("triangle",900,700,U,.09,.07,.4,.002);else if(Y==="pop")P("bandpass",1500,400,U,.12,.7,.4,.001,.5),O("square",420,90,U,.08,.16,.3,.001),P("highpass",3e3,5200,U+.05,.9,.09,.3,.06);else if(Y==="giggle")W(U+.06,330,.05);else if(Y==="loosed")W(U,520,.022);else if(Y==="noticed")O("square",280,420,U,.14,.1,.4,.01),O("square",420,400,U+.15,.2,.1,.4,.01);else if(Y==="throw")P("bandpass",900,500,U,.18,.18,.1,.05,1.4);else if(Y==="burst")O("triangle",1250,700,U,.1,.16,.4,.001),P("highpass",1600,4200,U,.7,.22,.3,.01);else if(Y==="hurt")O("sawtooth",170,55,U,.25,.26,.2),P("lowpass",700,150,U,.26,.5,.2,.003);else if(Y==="down")O("sine",130,38,U,.24,.5,.2,.003),P("lowpass",1500,200,U,.16,.5,.2,.002),O("triangle",620,300,U+.03,.22,.1,.5,.003);else if(Y==="power")O("sine",44,88,U,1.7,.5,.2,.1),P("lowpass",260,2600,U,1.5,.3,.5,.5),[0,7,12,15,19,24].forEach((j,Me)=>O("sawtooth",Ot(j+12),Ot(j+12),U+.3+Me*.12,1.9,.045,1,.03)),[24,31,36].forEach((j,Me)=>O("triangle",Ot(j),Ot(j),U+1.1+Me*.1,2.2,.06,1,.01));else if(Y==="ready")O("sine",Ot(31),Ot(31),U,.16,.035,.4);else if(Y==="skim")P("bandpass",700,3200,U,.22,.34,.25,.05,2.2),[19,26].forEach((j,Me)=>O("triangle",Ot(j+12),Ot(j+12),U+Me*.06,.24,.07*B,.6,.004));else if(Y==="flash")P("highpass",900,6400,U,.5,.6,.6,.003),O("sine",1700,120,U,.42,.3,.6,.002),[24,31,38].forEach((j,Me)=>O("triangle",Ot(j+12),Ot(j+12),U+Me*.025,.7,.06,1,.003));else if(Y==="clang")[410,633,1010,1490].forEach((j,Me)=>O("triangle",j,j*.985,U,.55-Me*.09,.15,.7,.001)),P("bandpass",2600,1500,U,.1,.5,.3,.001);else if(Y==="beat")O("sine",105,34,U,.5,.62,.4,.003),P("lowpass",900,120,U,.24,.5,.4,.002);else if(Y==="spotted")[0,.16,.32].forEach(j=>{O("square",620,640,U+j,.11,.1,.5,.004),O("square",466,470,U+j,.11,.08,.5,.004)});else if(Y==="rocket")O("sine",620,2300,U,.75,.1,.4,.03),P("bandpass",900,2600,U,.6,.24,.2,.02,1.6);else if(Y==="boom"){O("sine",150,36,U,.45,.42*B,.3,.002),P("lowpass",2600,220,U,.5,.6*B,.5,.002);for(let j=0;j<5;j+=1)P("highpass",4200,6e3,U+.12+Math.random()*.5,.05,.12,.4,.001)}else if(Y==="fuse")[12,19,24,31].forEach((j,Me)=>O("triangle",Ot(j+12),Ot(j+12),U+Me*.07,.6,.11,.8,.004)),O("sine",98,98,U,.5,.16,.3,.02);else if(Y==="shot")P("highpass",2400,5200,U,.09,.26,.3,.002),[880,1320,2210].forEach((j,Me)=>O("triangle",j,j*.7,U+.06,.36-Me*.07,.12,.6,.001)),P("highpass",3600,2400,U+.06,.45,.32,.5,.002);else if(Y==="crash")O("sine",120,24,U,1.4,.66,.5,.004),P("lowpass",3200,120,U,1.5,.85,.7,.006),P("bandpass",900,300,U+.2,1.1,.35,.6,.05);else if(Y==="drop")O("sine",1250,560,U,.7,.08,.5,.02),W(U+.25,420,.03);else if(Y==="full")[24,28,31].forEach((j,Me)=>O("sine",Ot(j+12),Ot(j+12),U+Me*.05,.4,.06,.6,.004));else if(Y==="cough")P("bandpass",520,260,U,.16,.42,.2,.01,1.6),P("bandpass",460,220,U+.2,.18,.36,.2,.01,1.6);else if(Y==="thunder"){P("lowpass",170,60,U,3.4,.75*B,.7,.25,.4),P("lowpass",420,90,U+.12,1.1,.34*B,.6,.05,.4);for(let j=0;j<4;j+=1)P("lowpass",240,70,U+.5+Math.random()*1.7,.7,.32*B,.7,.1,.5)}else if(Y==="flutter"){for(let j=0;j<15;j+=1)P("bandpass",900+Math.random()*900,600,U+j*.055+Math.random()*.03,.045,.2*(1-j/17),.25,.008,1.1);for(let j=0;j<3;j+=1)O("sine",430+Math.random()*60,350,U+.1+j*.2,.13,.03,.3,.02)}else if(Y==="firework"){O("sine",120,40,U,.5,.3*B,.6,.004),P("lowpass",1800,200,U,.6,.34*B,.8,.004);for(let j=0;j<9;j+=1)P("highpass",5200,7400,U+.25+Math.random()*.8,.04,.09*B,.5,.001)}else Y==="win"?([0,4,7,12,16,19,24,28].forEach((j,Me)=>O("triangle",Ot(j+12),Ot(j+12),U+Me*.13,2.6,.11,1,.02)),[0,7,12,16].forEach(j=>O("sawtooth",Ot(j),Ot(j),U+1.1,3.6,.05,1,.35)),P("lowpass",200,3200,U,2.2,.26,.5,1.2)):([12,11,8,3,0].forEach((j,Me)=>O("triangle",Ot(j),Ot(j-.4),U+Me*.28,1.6,.13,.9,.03)),W(U+1.5,260,.05))}}}function ts(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ps(n,e,t,i){const s=new Float32Array(n*n),r=ts(i);let o=.5,a=0,l=e;for(let c=0;c<t;c+=1){const h=new Float32Array(l*l);for(let d=0;d<h.length;d+=1)h[d]=r();const u=n/l;for(let d=0;d<n;d+=1){const m=d/u,p=Math.floor(m)%l,y=(p+1)%l;let v=m-Math.floor(m);v=v*v*(3-2*v);for(let f=0;f<n;f+=1){const g=f/u,x=Math.floor(g)%l,M=(x+1)%l;let E=g-Math.floor(g);E=E*E*(3-2*E);const w=h[p*l+x],_=h[p*l+M],S=h[y*l+x],R=h[y*l+M];s[d*n+f]+=o*(w+(_-w)*E+(S-w)*v+(w-_-S+R)*E*v)}}a+=o,o*=.5,l*=2}for(let c=0;c<s.length;c+=1)s[c]/=a;return s}function Sn(n,e,t){const i=new ch(n);return e&&(i.wrapS=gl,i.wrapT=gl),t&&(i.colorSpace=ei),i.anisotropy=8,i.needsUpdate=!0,i}function wn(n){return n.getContext("2d",{willReadFrequently:!0})}function aa(n){const t=n.canvas2d(128,128),i=wn(t),s=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return s.addColorStop(0,"rgba(255, 255, 255, 1)"),s.addColorStop(.25,"rgba(255, 255, 255, 0.55)"),s.addColorStop(.6,"rgba(255, 255, 255, 0.12)"),s.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=s,i.fillRect(0,0,128,128),Sn(t,!1,!0)}function $y(n,e){const i=n.canvas2d(256,256),s=wn(i),r=s.createImageData(256,256),o=ps(256,3,5,e);for(let a=0;a<256;a+=1)for(let l=0;l<256;l+=1){const c=a*256+l,h=(l-256/2)/(256/2),u=(a-256/2)/(256/2),d=Math.max(0,1-Math.sqrt(h*h+u*u)),m=Math.max(0,o[c]-.3)*1.6*d*d;r.data[c*4]=255,r.data[c*4+1]=255,r.data[c*4+2]=255,r.data[c*4+3]=Math.min(255,m*255)}return s.putImageData(r,0,0),Sn(i,!1,!0)}function Sl(n,e,t,i=!0){const s=n.canvas2d(e,e),r=wn(s),o=r.createImageData(e,e);for(let a=0;a<e*e;a+=1){const l=Math.max(0,Math.min(255,t[a]*255));o.data[a*4]=l,o.data[a*4+1]=l,o.data[a*4+2]=l,o.data[a*4+3]=255}return r.putImageData(o,0,0),Sn(s,i,!1)}function uv(n,e,t){const r=ts(t),o=n.canvas2d(1024,1024),a=wn(o),l=n.canvas2d(1024,1024),c=wn(l),h=n.canvas2d(1024,1024),u=wn(h),d=n.canvas2d(1024/2,1024/2),m=wn(d);if(m.scale(.5,.5),a.fillStyle=e===0?"#8d6d66":"#a8a397",a.fillRect(0,0,1024,1024),c.fillStyle="#9a9a9a",c.fillRect(0,0,1024,1024),u.fillStyle="#000000",u.fillRect(0,0,1024,1024),m.fillStyle="#e6e6e6",m.fillRect(0,0,1024,1024),e===0)for(let y=0;y<1024;y+=8){const v=y/8%2===0?0:8;for(let f=-8;f<1024;f+=16){const g=Math.floor(r()*46)-23;a.fillStyle=`rgb(${141+g}, ${102+g}, ${92+g})`,a.fillRect(f+v+1,y+1,14,6),c.fillStyle="#b4b4b4",c.fillRect(f+v+1,y+1,14,6)}}else for(let y=0;y<1024;y+=32)for(let v=0;v<1024;v+=64){const f=Math.floor(r()*26)-13;a.fillStyle=`rgb(${170+f}, ${165+f}, ${152+f})`,a.fillRect(v+1,y+1,62,30)}const p=["#ffc56e","#ffb14f","#ffd694","#ffe6bd","#9fd4ff","#ff9d5c"];for(let y=0;y<8;y+=1)for(let v=0;v<8;v+=1){const f=v*128,g=y*128,x=e===0?62:70,M=e===0?84:94,E=f+(128-x)/2,w=g+(e===0?22:12);a.fillStyle=e===0?"#c0b3a0":"#7a6748",a.fillRect(E-7,w-7,x+14,M+14),c.fillStyle="#d8d8d8",c.fillRect(E-7,w-7,x+14,M+14),a.fillStyle="#141c28",a.fillRect(E,w,x,M);const _=a.createLinearGradient(E,w,E+x,w+M);if(_.addColorStop(0,"rgba(120, 160, 205, 0.55)"),_.addColorStop(.45,"rgba(60, 88, 124, 0.25)"),_.addColorStop(1,"rgba(20, 30, 50, 0.1)"),a.fillStyle=_,a.fillRect(E,w,x,M),c.fillStyle="#303030",c.fillRect(E,w,x,M),m.fillStyle="#2c2c2c",m.fillRect(E,w,x,M),r()<.62){u.globalAlpha=.55+r()*.45,u.fillStyle=p[Math.floor(r()*p.length)],u.fillRect(E,w,x,M),u.globalAlpha=1;const R=u.createLinearGradient(0,w,0,w+M);R.addColorStop(0,"rgba(0, 0, 0, 0)"),R.addColorStop(1,"rgba(0, 0, 0, 0.5)"),u.fillStyle=R,u.fillRect(E,w,x,M),r()<.4&&(u.fillStyle="rgba(30, 10, 4, 0.75)",u.fillRect(E,w,x,M*(.2+r()*.35))),r()<.3&&(u.fillStyle="rgba(30, 10, 4, 0.6)",u.fillRect(E,w,x*.22,M),u.fillRect(E+x*.78,w,x*.22,M))}const S=e===0?"#d6ccba":"#5b4c36";for(const R of[a,u])R.fillStyle=R===a?S:"#000000",R.fillRect(E+x/2-2,w,4,M),R.fillRect(E,w+M*(e===0?.48:.3),x,4);a.fillStyle=e===0?"#cfc4b2":"#8d7a58",a.fillRect(E-11,w+M+5,x+22,8),c.fillStyle="#ffffff",c.fillRect(E-11,w+M+5,x+22,8);for(let R=0;R<4;R+=1)a.fillStyle=`rgba(18, 20, 28, ${.08+r()*.14})`,a.fillRect(E-8+r()*(x+12),w+M+13,2+r()*5,20+r()*30)}if(e===1)for(let y=0;y<=8;y+=1){const v=y*128-11,f=a.createLinearGradient(v,0,v+22,0);f.addColorStop(0,"#d8d2c2"),f.addColorStop(1,"#8f897c"),a.fillStyle=f,a.fillRect(v,0,22,1024),c.fillStyle="#ffffff",c.fillRect(v,0,22,1024)}return{map:Sn(o,!0,!0),bump:Sn(l,!0,!1),glow:Sn(h,!0,!0),rough:Sn(d,!0,!1)}}function rA(n,e){const i=ps(512,4,6,e),s=ps(512,128,2,e+3),r=ps(512,3,3,e+9),o=n.canvas2d(512,512),a=wn(o),l=a.createImageData(512,512),c=new Float32Array(512*512),h=new Float32Array(512*512);for(let u=0;u<512;u+=1)for(let d=0;d<512;d+=1){const m=u*512+d,p=d%128<4||(u+Math.floor(d/128)%2*128)%256<4?1:0,y=Math.min(1,Math.max(0,(r[m]-.5)*7.5)),v=y*y*(3-2*y),f=(.62+(i[m]-.5)*.7+(s[m]-.5)*.28)*(1-p*.35)*(1-v*.45);l.data[m*4]=Math.min(255,128*f),l.data[m*4+1]=Math.min(255,136*f),l.data[m*4+2]=Math.min(255,150*f),l.data[m*4+3]=255,c[m]=.5+((s[m]-.5)*.6+(i[m]-.5)*.2+p*.26)*(1-v),h[m]=.86-(i[m]-.5)*.3-v*.58}return a.putImageData(l,0,0),{map:Sn(o,!0,!0),bump:Sl(n,512,c),rough:Sl(n,512,h)}}function la(n,e){const i=ps(256,3,6,e),s=n.canvas2d(256,256),r=wn(s),o=r.createImageData(256,256),a=new Float32Array(256*256);for(let l=0;l<256;l+=1)for(let c=0;c<256;c+=1){const h=l*256+c,u=Math.min(1,Math.max(0,(i[h]-.6)*9)),d=205+(i[h]-.5)*110,m=l%64<2?.62:1;o.data[h*4]=Math.min(255,(d-u*50)*m),o.data[h*4+1]=Math.min(255,(d-u*95)*m),o.data[h*4+2]=Math.min(255,(d-u*125)*m),o.data[h*4+3]=255;const p=Math.hypot(c%32-16,l%64-9)<2.6?.4:0;a[h]=.4+(i[h]-.5)*.3+p-(l%64<2?.3:0)}return r.putImageData(o,0,0),{map:Sn(s,!0,!0),bump:Sl(n,256,a)}}function Il(n,e){const i=ps(256,5,4,e),s=n.canvas2d(256,256),r=wn(s),o=r.createImageData(256,256),a=new Float32Array(256*256);for(let l=0;l<256;l+=1)for(let c=0;c<256;c+=1){const h=l*256+c,u=.5+.25*Math.sin(c*Math.PI/4)+.25*Math.sin(l*Math.PI/4),d=170+i[h]*90+u*24;for(let m=0;m<3;m+=1)o.data[h*4+m]=Math.min(255,d);o.data[h*4+3]=255,a[h]=u*.6+i[h]*.4}return r.putImageData(o,0,0),{map:Sn(s,!0,!0),bump:Sl(n,256,a)}}function oA(n){const t=n.canvas2d(512,512),i=wn(t);i.fillStyle="#f4e4c4",i.fillRect(0,0,512,512);for(let r=0;r<4;r+=1)i.fillStyle=r%2===0?"#ef6b46":"#f3b24d",i.fillRect(60+r*118,0,56,512);i.strokeStyle="rgba(70, 40, 30, 0.55)",i.lineWidth=3,i.setLineDash([9,7]);for(let r=0;r<5;r+=1)i.beginPath(),i.moveTo(56+r*118,0),i.lineTo(56+r*118,512),i.stroke();i.setLineDash([]);const s=ps(128,8,3,91);for(let r=0;r<128;r+=1)for(let o=0;o<128;o+=1)i.fillStyle=`rgba(60, 40, 40, ${(s[r*128+o]*.2).toFixed(3)})`,i.fillRect(o*4,r*4,4,4);return Sn(t,!1,!0)}function aA(n){const e=n.canvas2d(512,256),t=wn(e);for(let i=0;i<12;i+=1)t.fillStyle=i%2===0?"#ffffff":"#c9a7b4",t.fillRect(i*512/12,0,512/12+1,256);for(const i of[128,384]){t.strokeStyle="#3a1626",t.fillStyle="#3a1626",t.lineWidth=9,t.lineCap="round",t.beginPath(),t.arc(i,118,30,0,Math.PI),t.closePath(),t.fill();for(const s of[-1,1])t.beginPath(),t.arc(i+s*26,98,13,Math.PI+.2,-.2),t.stroke();t.fillStyle="#ff8f7a",t.beginPath(),t.arc(i,138,13,0,Math.PI*2),t.fill()}return Sn(e,!0,!0)}const hv=6;function lA(n){const e=n.canvas2d(1024,1152),t=wn(e);t.fillStyle="#000000",t.fillRect(0,0,1024,1152);const i=[["HOTEL ORLO","#ff7a59"],["VESPER ELECTRIC","#ffd27a"],["MOTH & SONS","#63e0d0"],["THE LARK","#ff9fbe"],["NIGHT FERRY","#8fc4ff"],["PELLA TEA","#ffc05c"]];return t.textAlign="center",t.textBaseline="middle",i.forEach(([s,r],o)=>{const a=o*192;t.strokeStyle=r,t.lineWidth=7,t.strokeRect(18,a+18,988,156),t.fillStyle=r,t.font="700 112px Georgia, serif",t.fillText(s,512,a+100,920)}),Sn(e,!1,!0)}function cA(n,e){const i=n.canvas2d(512,512),s=wn(i),r=n.canvas2d(512,512),o=wn(r),a=ps(512,8,5,e),l=s.createImageData(512,512);for(let c=0;c<512*512;c+=1){const h=34+a[c]*44;l.data[c*4]=h,l.data[c*4+1]=h+4,l.data[c*4+2]=h+11,l.data[c*4+3]=255}s.putImageData(l,0,0),s.fillStyle="rgba(210, 205, 180, 0.7)";for(let c=0;c<8;c+=1)s.fillRect(c*64+12,509,34,3),s.fillRect(c*64+12,0,34,3),s.fillRect(0,c*64+12,3,34),s.fillRect(509,c*64+12,3,34);o.fillStyle="#000000",o.fillRect(0,0,512,512);for(const[c,h]of[[40,40],[256,34],[472,40],[34,256],[478,256],[40,472],[256,478],[472,472]]){const u=o.createRadialGradient(c,h,2,c,h,80);u.addColorStop(0,"rgba(255, 196, 116, 1)"),u.addColorStop(.4,"rgba(255, 150, 70, 0.4)"),u.addColorStop(1,"rgba(255, 120, 40, 0)"),o.fillStyle=u,o.fillRect(c-80,h-80,160,160)}return{map:Sn(i,!0,!0),glow:Sn(r,!0,!0)}}function dh(n){const e=n.canvas2d(8,256),t=wn(e),i=t.createLinearGradient(0,0,0,256);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.35,"rgba(255, 255, 255, 0.42)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,8,256),Sn(e,!1,!0)}function uA(n){const e=n.canvas2d(256,256),t=wn(e);t.fillStyle="#8fa3ad",t.fillRect(0,0,256,256);for(let i=9;i>0;i-=1){const s=128*Math.sqrt(i/9),r=t.createRadialGradient(128,128,s*.8,128,128,s);r.addColorStop(0,"#eef6f8"),r.addColorStop(.86,"#a9c0ca"),r.addColorStop(1,"#4d626e"),t.fillStyle=r,t.beginPath(),t.arc(128,128,s,0,Math.PI*2),t.fill()}return Sn(e,!1,!0)}function hA(n,e){const i=ps(256,4,4,e),s=ps(256,16,3,e+5),r=new Float32Array(256*256),o=n.canvas2d(256,256),a=wn(o),l=a.createImageData(256,256);for(let c=0;c<r.length;c+=1){const h=1-Math.abs(i[c]*2-1);r[c]=h*.6+(1-Math.abs(s[c]*2-1))*.4;const u=120+r[c]*130;l.data[c*4]=u*.86,l.data[c*4+1]=u*.95,l.data[c*4+2]=u,l.data[c*4+3]=255}return a.putImageData(l,0,0),{map:Sn(o,!0,!0),bump:Sl(n,256,r)}}function fA(n){const e=n.canvas2d(512,512),t=wn(e),i=t.createRadialGradient(256,256,40,256,256,256);i.addColorStop(0,"rgba(255, 214, 140, 0.55)"),i.addColorStop(.8,"rgba(255, 170, 90, 0.18)"),i.addColorStop(1,"rgba(255, 150, 70, 0)"),t.fillStyle=i,t.fillRect(0,0,512,512),t.fillStyle="#fff1cf",t.strokeStyle="#fff1cf",t.lineCap="round",t.beginPath(),t.arc(256,280,74,Math.PI,0),t.fill(),t.lineWidth=16;for(let s=0;s<7;s+=1){const r=Math.PI+s/6*Math.PI;t.beginPath(),t.moveTo(256+Math.cos(r)*100,280+Math.sin(r)*100),t.lineTo(256+Math.cos(r)*148,280+Math.sin(r)*148),t.stroke()}t.lineWidth=12;for(let s=0;s<3;s+=1){t.beginPath();for(let r=-110+s*22;r<=110-s*22;r+=5){const o=310+s*26+Math.sin(r*.1)*6;r===-110+s*22?t.moveTo(256+r,o):t.lineTo(256+r,o)}t.stroke()}return Sn(e,!1,!0)}const Ra=1.25,dA=8,Ac=4.8,fv=[16765503,16740241,6283440];class pA{constructor(e,t,i,s,r){this.plan=i,this.particles=s,this.all=[],this.matrix=new St,this.turn=new gs,this.scale=new G,this.at=new G,this.way=new G,this.up=new G(0,1,0),this.rand=ts(4711),this.fast=!1;const o=[],a=ts(99);for(const p of i.towers){if(p.row===0&&(p.col===3||p.col===2||p.col===4))continue;const y=i.towers.find(f=>f.row===p.row&&f.col===p.col+1),v=i.towers.find(f=>f.col===p.col&&f.row===p.row+1);for(const f of[y,v]){if(!f||a()>.3+p.district*.08)continue;const g=.5,x=Math.min(p.top,f.top)+1+a()*9,M=a()<.45?2:1;for(let E=0;E<M;E+=1){const w=(a()-.5)*12,_=f.x-p.x,S=f.z-p.z,R=p.x+_*g+(Math.abs(S)>Math.abs(_)?w:0),T=p.z+S*g+(Math.abs(_)>Math.abs(S)?w:0),D=p.top<f.top?p:f,k=new G(Math.max(D.x0,Math.min(D.x1,R)),D.top+.3,Math.max(D.z0,Math.min(D.z1,T)));o.push({x:R,y:x+E*3.2,z:T,tie:k})}}}const l=o.filter(p=>i.fuses.every(y=>!y.hung||Math.hypot(p.x-y.x,p.z-y.z)>8||Math.abs(p.y-y.y)>10));this.tied=l.length+i.fuses.filter(p=>p.hung).length*2;for(const p of l)this.all.push(this.make(p.x,p.y,p.z,p.tie,!1));i.fuses.forEach((p,y)=>{if(p.hung)for(const v of[-1,1]){const f=this.make(p.x+v*1.7,p.y+5.2+v*.7,p.z+v*.5,r[y],!1);f.fuse=y,this.all.push(f)}});for(let p=0;p<dA;p+=1)this.all.push(this.make(0,-50,0,new G(0,-50,0),!0));const c=this.all.length,h=Il(e,63),u=aA(e),d=new zt(Ra,18,12);this.shells=new Ds(d,new vt({map:u,bumpMap:h.bump,bumpScale:.12,roughness:.22,metalness:0,emissive:16777215,emissiveMap:u,emissiveIntensity:.16}),c),this.knots=new Ds(new Ne(.16,.22,.62,10).translate(0,-Ra-.42,0),new vt({color:12946237,bumpMap:h.bump,roughness:.35,metalness:.7}),c),this.strings=new Ds(new Ne(.025,.025,1,5).translate(0,.5,0),new vt({color:14208952,map:h.map,roughness:.9}),c);const m=new We;this.all.forEach((p,y)=>this.shells.setColorAt(y,m.setHex(p.loose?16734794:fv[y%fv.length])));for(const p of[this.shells,this.knots,this.strings])p.frustumCulled=!1,p.castShadow=p!==this.strings,t.add(p)}make(e,t,i,s,r){return{position:new G(e,t,i),home:new G(e,t,i),tie:s,loose:r,live:!r,grown:r?0:1,back:0,age:0,speed:0,phase:this.rand()*9,fuse:-1,freed:!1,close:99,rest:0}}get chasing(){let e=0;for(let t=this.tied;t<this.all.length;t+=1)this.all[t].live&&(e+=1);return e}nearest(e){let t=1/0;for(let i=this.tied;i<this.all.length;i+=1)this.all[i].live&&(t=Math.min(t,this.all[i].position.distanceTo(e)));return t}reset(){for(const e of this.all)e.live=!e.loose,e.grown=e.loose?0:1,e.back=0,e.position.copy(e.home),e.freed=!1,e.close=99,e.rest=0}holding(e){let t=0;for(const i of this.all)i.fuse===e&&i.live&&!i.freed&&(t+=1);return t}free(e){for(const t of this.all)t.fuse===e&&(t.freed=!0)}popNear(e,t){let i=0;for(const s of this.all)s.live&&s.grown>.4&&s.position.distanceTo(e)<t&&(this.pop(s),i+=1);return i}release(e,t,i,s=null){for(let r=this.tied;r<this.all.length;r+=1){const o=this.all[r];if(o.live)continue;const a=Math.random()*Math.PI*2;o.position.set(e.x+Math.cos(a)*30,e.y+6+Math.random()*6,e.z+Math.sin(a)*30),s&&o.position.set(s.x+Math.cos(a)*3,s.y-5,s.z+Math.sin(a)*3),o.live=!0,o.grown=0,o.age=0,o.speed=t,i.loosed();return}}hurry(e){for(let t=this.tied;t<this.all.length;t+=1)this.all[t].speed=Math.max(this.all[t].speed,e)}inSight(e,t,i,s){let r=null,o=s;for(const a of this.all){if(!a.live||a.grown<.5)continue;this.way.copy(a.position).sub(e);const l=this.way.dot(t);l<i||l>o||this.way.addScaledVector(t,-l).length()>Ra+.35+l*.012||this.plan.clear(e,a.position,!1)&&(r=a,o=l)}return r}pop(e){e.live=!1,e.back=40;const{x:t,y:i,z:s}=e.position,r=e.loose?[1.4,.4,.35]:[1.2,1,.4];this.particles.burst(t,i,s,26,9,.7,.28,r[0],r[1],r[2],-4);for(let o=0;o<26;o+=1){const a=Math.random()*Math.PI*2,l=Math.random()*1.6;this.particles.emit({x:t+Math.cos(a)*l,y:i+(Math.random()-.5)*2,z:s+Math.sin(a)*l,vx:Math.cos(a)*1.6,vy:.4,vz:Math.sin(a)*1.6,life:1.6+Math.random(),size:2.2,r:.1,g:.2,b:.12,lift:.2,drag:1})}}update(e,t,i,s){this.all.forEach((r,o)=>{if(!r.live){!r.loose&&r.fuse<0&&(r.back-=e,r.back<=0&&(!i||r.home.distanceTo(i)>45)&&(r.live=!0,r.grown=0,r.position.copy(r.home))),this.matrix.makeScale(0,0,0),this.shells.setMatrixAt(o,this.matrix),this.knots.setMatrixAt(o,this.matrix),this.strings.setMatrixAt(o,this.matrix);return}if(r.grown=Math.min(1,r.grown+e*1.4),r.freed)r.position.y+=e*7,r.position.y>r.home.y+70&&(r.live=!1);else if(r.loose){if(r.age+=e,i){this.way.copy(i).sub(r.position);const m=this.way.length();if(m>95||r.age>45){r.live=!1;return}this.way.multiplyScalar(r.speed*e/Math.max(.1,m)),this.at.copy(r.position).add(this.way),this.plan.floor(this.at.x,this.at.z,400,.9,0)>this.at.y-Ra-.1&&m>3&&this.at.set(r.position.x+this.way.x*.35,r.position.y+e*6,r.position.z+this.way.z*.35),r.position.copy(this.at)}r.position.y+=Math.sin(t*2+r.phase)*e*.5,Math.random()<e*7&&this.particles.emit({x:r.position.x,y:r.position.y-1.9,z:r.position.z,vx:0,vy:-.6,vz:0,life:1.4,size:.9,r:.09,g:.17,b:.1})}else r.position.x=r.home.x+Math.sin(t*.6+r.phase)*.7,r.position.y=r.home.y+Math.sin(t*.9+r.phase*2)*.55,r.position.z=r.home.z+Math.cos(t*.5+r.phase)*.7;const{x:a,y:l,z:c}=r.position,h=i?Math.atan2(i.x-a,i.z-c):t*.2+r.phase;this.turn.setFromAxisAngle(this.up,h);const u=1+Math.sin(t*3+r.phase)*.025;this.scale.set(r.grown*u,r.grown*1.12/u,r.grown*u),this.matrix.compose(r.position,this.turn,this.scale),this.shells.setMatrixAt(o,this.matrix),this.knots.setMatrixAt(o,this.matrix),this.at.set(a,l-1.9*r.grown,c),r.loose||r.freed?this.way.set(a+Math.sin(t*1.4+r.phase)*.5,l-5,c+Math.cos(t*1.2)*.5):this.way.copy(r.tie),this.way.sub(this.at);const d=Math.max(.1,this.way.length());if(this.turn.setFromUnitVectors(this.up,this.way.divideScalar(d)),this.matrix.compose(this.at,this.turn,this.scale.set(1,d,1)),this.strings.setMatrixAt(o,this.matrix),i&&s&&r.grown>.6){r.rest=Math.max(0,r.rest-e);const m=r.position.distanceTo(i);this.fast?m<Ac&&m<r.close?r.close=m:r.close<Ac&&m>r.close+.8&&(r.rest<=0&&(r.rest=6,s.skimmed(r,Math.max(0,Math.min(1,(Ac-r.close)/(Ac-1.9))))),r.close=99):r.close=99;const p=Math.max(0,Math.abs(l-i.y)-.6);Math.hypot(a-i.x,p,c-i.z)<Ra+.35&&(this.pop(r),s.touched(r))}}),this.shells.instanceMatrix.needsUpdate=!0,this.knots.instanceMatrix.needsUpdate=!0,this.strings.instanceMatrix.needsUpdate=!0}}function mA(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ft;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let d=0,m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const u=[];for(let d=0;d<n.length;++d){const m=n[d].index;for(let p=0;p<m.count;++p)u.push(m.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=dv(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const m=[];for(let y=0;y<o[h].length;++y)m.push(o[h][y][d]);const p=dv(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function dv(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new $t(o,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,m=h.count;d<m;d++)for(let p=0;p<t;p++){const y=h.getComponent(d,p);a.setComponent(d+u,p,y)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}const Rc=new We,pv=new Bi,mv=new gs,gv=new G,vv=new G,Cc=new St;class rt{constructor(){this.parts=[]}add(e,t,i={}){const s=e.index?e.toNonIndexed():e.clone();return Cc.compose(gv.set(i.x??0,i.y??0,i.z??0),mv.setFromEuler(pv.set(i.rx??0,i.ry??0,i.rz??0)),vv.set(i.sx??1,i.sy??1,i.sz??1)),s.applyMatrix4(Cc),this.paint(s,t),this.parts.push(s),this}box(e,t,i,s,r,o,a,l=2,c=0){const h=new It(r,o,a).toNonIndexed(),u=h.getAttribute("uv"),d=h.getAttribute("normal");for(let m=0;m<u.count;m+=1){const p=Math.abs(d.getX(m)),y=Math.abs(d.getY(m)),v=p>.5?a:r,f=y>.5?a:o;u.setXY(m,u.getX(m)*v/l,u.getY(m)*f/l)}return Cc.compose(gv.set(t,i+o/2,s),mv.setFromEuler(pv.set(0,c,0)),vv.set(1,1,1)),h.applyMatrix4(Cc),this.paint(h,e),this.parts.push(h),this}walls(e,t,i,s,r,o,a,l,c,h,u){const d=[],m=[],p=[],y=(f,g,x,M,E,w)=>{const _=Math.hypot(x-f,M-g),S=h,R=h+Math.max(1,Math.round(_/l*8))/8,T=u,D=u-(a-o)/c;d.push(f,o,g,x,o,M,x,a,M,f,o,g,x,a,M,f,a,g);for(let k=0;k<6;k+=1)m.push(E,0,w);p.push(S,D,R,D,R,T,S,D,R,T,S,T)};y(t,r,i,r,0,1),y(i,r,i,s,1,0),y(i,s,t,s,0,-1),y(t,s,t,r,-1,0);const v=new Ft;return v.setAttribute("position",new ct(d,3)),v.setAttribute("normal",new ct(m,3)),v.setAttribute("uv",new ct(p,2)),this.paint(v,e),this.parts.push(v),this}slab(e,t,i,s,r,o,a){const l=new si(i-t,r-s).rotateX(-Math.PI/2).translate((t+i)/2,o,(s+r)/2).toNonIndexed(),c=l.getAttribute("uv"),h=l.getAttribute("position");for(let u=0;u<c.count;u+=1)c.setXY(u,h.getX(u)/a,h.getZ(u)/a);return this.paint(l,e),this.parts.push(l),this}build(){const e=this.parts.length>0?mA(this.parts,!1):new Ft;for(const t of this.parts)t.dispose();return this.parts=[],e}paint(e,t){Rc.setHex(t);const i=e.getAttribute("position").count,s=new Float32Array(i*3);for(let r=0;r<i;r+=1)s[r*3]=Rc.r,s[r*3+1]=Rc.g,s[r*3+2]=Rc.b;e.setAttribute("color",new $t(s,3))}}const yi=7,us=15,Si=36,ln=["Dockside","Copperworks","Crown Hill"],Pc=1.4,gA=[[0,3],[6,7],[0,11]],vA=[[2,2],[2,5],[4,6],[4,9],[2,10],[2,13]],xv=[{district:0,hung:!0,col:3,row:1.5},{district:0,hung:!1,col:5,row:3},{district:0,hung:!0,col:2,row:3.5},{district:1,hung:!0,col:2,row:5},{district:1,hung:!1,col:3,row:8},{district:1,hung:!0,col:4.5,row:7},{district:1,hung:!1,col:5,row:5},{district:2,hung:!1,col:5,row:10},{district:2,hung:!0,col:4.5,row:12},{district:2,hung:!1,col:2,row:12},{district:2,hung:!0,col:2,row:10}],xA={tank:{w:3.4,d:3.4,h:6.4},cooler:{w:2.6,d:1.8,h:1.5},shed:{w:3.4,d:3,h:2.9},stack:{w:1.1,d:1.1,h:3.4},skylight:{w:3.6,d:2.4,h:1}},Bu=n=>n<=4?0:n<=8?1:2,Ky=n=>(n-(yi-1)/2)*Si,Ji=n=>((us-1)/2-n)*Si;function yA(n){const e=ts(n),t=[],i=[],s=[];for(let p=0;p<us;p+=1)for(let y=0;y<yi;y+=1){const v=Bu(p);let f="plain";p===0&&y===3&&(f="start"),p===us-1&&y===3&&(f="lamp"),gA.some(([z,F])=>z===y&&F===p)&&(f="generator"),vA.some(([z,F])=>z===y&&F===p)&&(f="vent");const g=Ky(y)+(e()-.5)*3,x=Ji(p)+(e()-.5)*3,M=f==="generator"||f==="lamp",E=M?26:21+e()*5,w=M?26:21+e()*5,_=[15,21,28][v],S=[27,31,34][v],R=e();let T=_+(R*.55+R*R*.45)*S;p===1&&y>=2&&y<=4&&(T=Math.min(T,22)),f==="start"&&(T=34),f==="generator"&&(T=[26,36,47][v]),f==="lamp"&&(T=62),f==="vent"&&(T=_+6);const D=xv.findIndex(z=>!z.hung&&z.col===y&&z.row===p);D>=0&&(T=[25,36,45][v]),T=Math.round(T*2)/2;const k=f==="plain"&&e()<.42&&D<0,L={x0:g-E/2,x1:g+E/2,z0:x-w/2,z1:x+w/2},C=k?3.4:0,V={col:y,row:p,x:g,z:x,district:v,kind:f,x0:L.x0+C,x1:L.x1-C,z0:L.z0+C,z1:L.z1-C,top:T,shoulder:k?{...L,top:Math.round(T*(.62+e()*.16))}:null,style:e()<.5?0:1,seed:Math.floor(e()*1e6),props:[],fuse:D},O=[{x0:V.x0,x1:V.x1,z0:V.z0,z1:V.z1,y0:0,y1:T,prop:!1}];V.shoulder&&O.push({x0:L.x0,x1:L.x1,z0:L.z0,z1:L.z1,y0:0,y1:V.shoulder.top,prop:!1});const P=[[-.62,-.62],[.62,-.62],[-.62,.62],[.62,.62],[0,-.66],[.66,0]],W=f==="start"?2:f==="lamp"?0:f==="generator"?4:f==="vent"?3:2+Math.floor(e()*4),I=["tank","cooler","shed","stack","skylight","cooler"];for(let z=0;z<W;z+=1){const F=P.splice(Math.floor(e()*P.length),1)[0],K=f==="generator"?z%2===0?"cooler":"stack":I[Math.floor(e()*I.length)],re=xA[K],H=(V.x0+V.x1)/2+F[0]*(V.x1-V.x0)/2,Y=(V.z0+V.z1)/2+F[1]*(V.z1-V.z0)/2,B=e()<.5,X={x:(B?re.d:re.w)/2,z:(B?re.w:re.d)/2};V.props.push({kind:K,x:H,z:Y,y:T,turn:B?Math.PI/2:0,scale:1}),O.push({x0:H-X.x,x1:H+X.x,z0:Y-X.z,z1:Y+X.z,y0:T,y1:T+re.h,prop:!0})}f==="generator"&&O.push({x0:g-2.3,x1:g+2.3,z0:x-1.5,z1:x+1.5,y0:T,y1:T+2.9,prop:!0}),f==="lamp"&&O.push({x0:g-1.7,x1:g+1.7,z0:x-1.7,z1:x+1.7,y0:T,y1:T+1.6,prop:!0}),t.push(V),i.push(O),s.push(...O)}const r=i.map((p,y)=>{const v=Math.floor(y/yi),f=y%yi,g=[];for(let x=v-1;x<=v+1;x+=1)for(let M=f-1;M<=f+1;M+=1)x>=0&&x<us&&M>=0&&M<yi&&g.push(...i[x*yi+M]);return g}),o=(p,y)=>{const v=Math.max(0,Math.min(yi-1,Math.round(p/Si+(yi-1)/2))),f=Math.max(0,Math.min(us-1,Math.round((us-1)/2-y/Si)));return r[f*yi+v]},a=(p,y,v,f,g=0)=>{let x=v,M=null,E=0;const w=1/(Math.abs(y.x)<1e-6?1e-6:y.x),_=1/(Math.abs(y.y)<1e-6?1e-6:y.y),S=1/(Math.abs(y.z)<1e-6?1e-6:y.z);for(const R of s){if(R.prop&&!f)continue;const T=(R.x0-p.x)*w,D=(R.x1-p.x)*w,k=(R.y0-p.y)*_,L=(R.y1-p.y)*_,C=(R.z0-p.z)*S,V=(R.z1-p.z)*S,O=Math.min(T,D),P=Math.min(k,L),W=Math.min(C,V),I=Math.max(O,P,W);Math.min(Math.max(T,D),Math.max(k,L),Math.max(C,V))<I||I<g||I>=x||(x=I,M=R,E=I===O?0:I===P?1:2)}return M?{distance:x,box:M,nx:E===0?-Math.sign(y.x):0,ny:E===1?-Math.sign(y.y):0,nz:E===2?-Math.sign(y.z):0}:null},l=new G,c=(p,y,v)=>{l.copy(y).sub(p);const f=l.length();return f<.01?!0:(l.divideScalar(f),a(p,l,f-.35,v)===null)},h=(p,y,v,f,g)=>{let x=-1;for(const M of o(p,y))M.y1>v+g||M.y1<=x||p<M.x0-f||p>M.x1+f||y<M.z0-f||y>M.z1+f||(x=M.y1);return x},u=p=>t.filter(y=>y.kind===p),d=(p,y)=>t[y*yi+p],m=xv.map(p=>{if(Number.isInteger(p.col)&&Number.isInteger(p.row)){const f=d(p.col,p.row);return{district:p.district,hung:p.hung,x:f.x,y:f.top+(p.hung?13:3),z:f.z}}const y=d(Math.floor(p.col),Math.floor(p.row)),v=d(Math.ceil(p.col),Math.ceil(p.row));return{district:p.district,hung:!0,x:(y.x+v.x)/2,y:Math.max(27,Math.min(y.top,v.top)+5),z:(y.z+v.z)/2}});return{towers:t,fuses:m,start:u("start")[0],generators:u("generator"),lamp:u("lamp")[0],vents:u("vent"),near:o,ray:a,clear:c,floor:h}}function Nr(n,e,t,i,s){let r=!1;for(const o of n.near(e.x,e.z)){if(e.y>=o.y1-.02||e.y+i<=o.y0)continue;const a=Math.max(o.x0,Math.min(o.x1,e.x)),l=Math.max(o.z0,Math.min(o.z1,e.z)),c=e.x-a,h=e.z-l,u=Math.hypot(c,h);if(u>=t)continue;if(o.y1-e.y<=s){e.y=o.y1;continue}if(r=!0,u>1e-4){e.x=a+c/u*t,e.z=l+h/u*t;continue}const d=e.x-o.x0,m=o.x1-e.x,p=e.z-o.z0,y=o.z1-e.z,v=Math.min(d,m,p,y);v===d?e.x=o.x0-t:v===m?e.x=o.x1+t:v===p?e.z=o.z0-t:e.z=o.z1+t}return r}const yp={x:-190,z:Ji(3.9),clear:48},Pr={x:198,z:Ji(6.6),clear:48},Zy={x:-192,z:Ji(10.6),clear:34},_A=[yp,Pr,Zy],xi=27,_f=42,Tr=14,Mf=27;function MA(n){const e=n.canvas2d(512,512),t=e.getContext("2d");if(t){t.fillStyle="#efe3c4",t.fillRect(0,0,512,512);const s=t.createRadialGradient(256,256,60,256,256,256);s.addColorStop(0,"rgba(255, 246, 214, 0.9)"),s.addColorStop(1,"rgba(176, 128, 66, 0.75)"),t.fillStyle=s,t.fillRect(0,0,512,512),t.strokeStyle="#2a2230",t.lineWidth=16,t.beginPath(),t.arc(256,256,236,0,Math.PI*2),t.stroke(),t.lineWidth=4,t.beginPath(),t.arc(256,256,168,0,Math.PI*2),t.stroke();for(let r=0;r<60;r+=1){const o=r/60*Math.PI*2,a=r%5===0;t.lineWidth=r%15===0?20:a?12:3,t.beginPath(),t.moveTo(256+Math.cos(o)*(a?178:208),256+Math.sin(o)*(a?178:208)),t.lineTo(256+Math.cos(o)*222,256+Math.sin(o)*222),t.stroke()}t.fillStyle="#b8743a",t.beginPath(),t.arc(256,256,34,0,Math.PI*2),t.fill();for(let r=0;r<12;r+=1)t.save(),t.translate(256,256),t.rotate(r/12*Math.PI*2),t.beginPath(),t.moveTo(-9,-44),t.lineTo(0,-78),t.lineTo(9,-44),t.fill(),t.restore()}const i=new ch(e);return i.colorSpace=ei,i.anisotropy=4,i}function SA(n,e,t){const i=(I,z,F)=>{const K=new Ke(I,z);return F.add(K),K},s=new on;s.position.set(yp.x,0,yp.z),s.rotation.y=.7,e.add(s);const r=new rt;r.box(5851199,0,0,0,62,9,26,3).box(9256764,0,9,0,63,.8,27,3);for(let I=-5;I<=5;I+=1)r.box(I%2===0?15260864:11028543,I*5.4,9.8,11,5.2,3.2,4,2);for(const I of[-1,1])for(const z of[-1,1])r.add(new Ne(.55,.9,37,8),7174788,{x:z*8,y:26,z:I*4.2,rz:z*.45});for(const I of[-1,1])r.box(7174788,0,24,I*4.2,16,.8,.8,2);r.add(new Ne(1.7,1.7,11,18),13672528,{y:_f,rx:Math.PI/2}),i(r.build(),t.solid,s);const o=new on;o.position.y=_f,s.add(o);const a=new rt,l=new rt;for(const I of[-1,1])a.add(new dn(xi,.42,6,72),14212576,{z:I*2.3}),a.add(new dn(xi*.62,.22,6,56),11055802,{z:I*2.3});for(let I=0;I<Tr;I+=1){const z=I/Tr*Math.PI*2;for(const F of[-1,1])a.add(new Ne(.16,.2,xi,6),13159888,{x:Math.cos(z)*xi*.5,y:Math.sin(z)*xi*.5,z:F*2.3,rz:z-Math.PI/2});a.add(new Ne(.14,.14,4.6,6),13159888,{x:Math.cos(z)*xi,y:Math.sin(z)*xi,rx:Math.PI/2});for(let F=0;F<5;F+=1){const K=z+F/5*(Math.PI*2/Tr);l.add(new fr(.62),16764807,{x:Math.cos(K)*(xi+.4),y:Math.sin(K)*(xi+.4),z:2.8}),F>0&&l.add(new fr(.42),16764807,{x:Math.cos(z)*xi*(F/5),y:Math.sin(z)*xi*(F/5),z:2.7})}}i(a.build(),t.solid,o),i(l.build(),t.bulbs[0],o);const c=new rt().add(new Ne(1.5,1.1,1.7,10),16777215,{y:-2.6}).add(new mi(1.8,1,10),15260864,{y:-.6}).add(new Ne(.1,.1,1.6,5),7174788,{x:1.1,y:-1.5}).add(new Ne(.1,.1,1.6,5),7174788,{x:-1.1,y:-1.5}).build(),h=new Ds(c,t.solid,Tr),u=new We,d=[13059132,3116168,14721084,8146822];for(let I=0;I<Tr;I+=1)h.setColorAt(I,u.setHex(d[I%d.length]));h.frustumCulled=!1,s.add(h);const m=new rt;m.box(8675407,Pr.x,0,Pr.z,40,17,74,3);for(let I=0;I<6;I+=1)m.add(new Ne(5.6,5.6,40,12,1,!1,0,Math.PI),4148055,{x:Pr.x,y:17,z:Pr.z-30+I*12,rz:Math.PI/2,rx:0,sx:.7});const p=new rt,y=[];[82,97,88].forEach((I,z)=>{const F=Pr.z+(z-1)*23,K=Pr.x+10;m.add(new Ne(3.1,4.8,I,20),11034698,{x:K,y:I/2,z:F});for(const re of[.62,.8,.97])m.add(new Ne(4.2-re*.75,4.35-re*.75,2.6,20),re>.9?2896442:14866109,{x:K,y:I*re,z:F});for(let re=0;re<6;re+=1){const H=re/6*Math.PI*2;p.add(new fr(.75),16738890,{x:K+Math.cos(H)*3.8,y:I*.97+1.6,z:F+Math.sin(H)*3.8})}y.push(new G(K,I+1,F))}),i(m.build(),t.solid,e),i(p.build(),t.bulbs[1],e);const v=new en({map:$y(n,51),color:16777215,transparent:!0,opacity:.8,blending:un,depthWrite:!1,fog:!1}),f=new Ds(new si(1,1),v,Mf);f.frustumCulled=!1,f.renderOrder=1,e.add(f);const g=new rt,{x,z:M}=Zy;g.box(12168080,x,0,M,25,78,25,5);for(const I of[-1,1])for(const z of[-1,1])g.box(14208176,x+I*11.6,0,M+z*11.6,3.4,106,3.4,4),g.add(new mi(2.8,9,8),4151904,{x:x+I*11.6,y:110,z:M+z*11.6});for(let I=0;I<5;I+=1)for(const z of[-1,1])g.box(5195580,x+(I-2)*4,12,M+z*12.5,1.4,58,.3,3),g.box(5195580,x+z*12.5,12,M+(I-2)*4,.3,58,1.4,3);g.box(14208176,x,78,M,28,2,28,4).box(12891800,x,80,M,22.6,22,22.6,4).box(14208176,x,102,M,27,2,27,4),g.add(new mi(17.5,25,4,1),4151904,{x,y:116.5,z:M,ry:Math.PI/4}),g.add(new zt(1.5,12,8),14858074,{x,y:130,z:M}),g.add(new Ne(.12,.3,11,6),14858074,{x,y:136,z:M}),i(g.build(),t.solid,e);const E=MA(n),w=t.wait(new vt({color:12103320,map:E,bumpMap:t.solid.bumpMap,bumpScale:.2,roughness:.5,emissive:16769710,emissiveMap:E,emissiveIntensity:1.55}),2),_=(I,z)=>new rt().add(new It(z,I,.4),2366760,{y:I*.38}).build(),S=_(5.4,.95),R=_(8.6,.6),T=[];for(let I=0;I<4;I+=1){const z=new on;z.position.set(x+Math.sin(I*Math.PI/2)*11.5,91,M+Math.cos(I*Math.PI/2)*11.5),z.rotation.y=I*Math.PI/2,i(new _r(9.2,40),w,z);const F={hour:i(S,t.solid,z),minute:i(R,t.solid,z)};F.hour.position.z=.4,F.minute.position.z=.7,T.push(F),e.add(z)}const D=new St,k=new G,L=new gs,C=new G(1,1,1);let V=0,O=0,P=0,W=0;return{update(I,z,F,K){O+=((F[0]>.6?.16:0)-O)*Math.min(1,I*.35),V+=O*I,o.rotation.z=V;for(let H=0;H<Tr;H+=1){const Y=H/Tr*Math.PI*2+V;L.setFromAxisAngle(k.set(0,0,1),Math.sin(z*1.1+H*1.7)*(.03+O*.4)),h.setMatrixAt(H,D.compose(k.set(Math.cos(Y)*xi,_f+Math.sin(Y)*xi,0),L,C.setScalar(1)))}h.instanceMatrix.needsUpdate=!0;const re=Math.max(0,F[1]-.35)/.65;if(f.visible=re>.01,f.visible){for(let H=0;H<Mf;H+=1){const Y=y[H%3],B=(z*.05+H/Mf+H%3*.11)%1,X=9+B*46;D.compose(k.set(Y.x+B*B*70+Math.sin(H*2.4)*3*B,Y.y+4+B*62,Y.z+B*26),K.quaternion,C.set(X,X,1)),f.setMatrixAt(H,D);const U=Math.min(1,B*6)*(1-B)*re*.55;f.setColorAt(H,u.setRGB(U*.72,U*.56,U*.48))}f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0)}W+=((F[2]>.5?1:0)-W)*Math.min(1,I*.6),P+=I*W*.35;for(const H of T)H.minute.rotation.z=-2.2-P,H.hour.rotation.z=.9-P/12}}}const wA=62,EA=620;function yo(n,e,t){n.onBeforeCompile=i=>{i.uniforms.uGen=e.uGen,i.uniforms.uWave=e.uWave,i.uniforms.uTime=e.uTime,i.vertexShader=`varying vec3 vCity;
${i.vertexShader}`.replace("#include <fog_vertex>",`#include <fog_vertex>
  vCity = (modelMatrix * vec4(transformed, 1.0)).xyz;`);const s=t?`vec2 pane = floor(vEmissiveMapUv * 8.0);
  float pick = fract(sin(dot(pane, vec2(12.9898, 78.233))) * 43758.5453);
  float candle = step(0.982, pick) * (0.3 + 0.08 * sin(uTime * 9.0 + pick * 400.0));`:"float candle = 0.0;",r=t?"1.0":"mix(0.22, 1.0, smoothstep(2.0, 18.0, length(vViewPosition)))";i.fragmentShader=`varying vec3 vCity;
uniform vec2 uGen;
uniform float uWave;
uniform float uTime;
${i.fragmentShader}`.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  {
  ${s}
  float reach = distance(vCity.xz, uGen);
  float on = 1.0 - smoothstep(uWave - 10.0, uWave, reach);
  float front = on * (1.0 - smoothstep(0.0, 34.0, uWave - reach));
  float stutter = front > 0.02 ? 0.65 + 0.35 * sin(uTime * 40.0 + floor(vCity.y / 3.6) * 2.1) : 1.0;
  totalEmissiveRadiance *= max(candle, on * stutter * (1.0 + front * 1.6)) * ${r};
  }`)},n.customProgramCacheKey=()=>t?"powered-windows":"powered-plain"}const Ca=[[12159608,10255732,9211799,11113852],[11187384,12759439,9412774,11898228],[13222580,10726845,12101518,10135458]],Oa=5661551,Gu=12170148;function TA(n,e,t){for(const i of t.props){const{x:s,z:r,y:o,turn:a}=i;if(i.kind==="tank"){for(const l of[-1,1])for(const c of[-1,1])n.box(4866104,s+l*1.15,o,r+c*1.15,.22,2.4,.22,1);n.box(4866104,s,o+2.2,r,3,.25,3,1),n.add(new Ne(1.55,1.65,3,16),10120008,{x:s,y:o+3.9,z:r});for(const l of[2.9,3.9,4.9])n.add(new Ne(1.67,1.67,.1,16),3817286,{x:s,y:o+l,z:r});n.add(new mi(1.85,1.1,16),4148055,{x:s,y:o+5.95,z:r})}else if(i.kind==="cooler")n.box(9148317,s,o,r,2.6,1.3,1.8,1.4,a),n.add(new Ne(.7,.7,.2,14),3752524,{x:s,y:o+1.4,z:r}),n.add(new dn(.7,.07,6,16),13025456,{x:s,y:o+1.5,z:r,rx:Math.PI/2});else if(i.kind==="shed"){n.box(8346188,s,o,r,3.4,2.6,3,1.6,a),n.box(4148055,s,o+2.6,r,3.8,.28,3.4,1.6,a);const l=Math.sin(a),c=Math.cos(a);n.box(2898498,s+l*1.52,o,r+c*1.52,a?.12:1.1,2,a?1.1:.12,2),e.box(16760938,s+l*1.62,o+2.12,r+c*1.62,.26,.26,.26,1)}else if(i.kind==="stack")n.add(new Ne(.42,.5,3,12),10510149,{x:s,y:o+1.5,z:r}),n.add(new mi(.78,.5,12),3752524,{x:s,y:o+3.35,z:r}),n.box(5851199,s,o,r,1.1,.5,1.1,1);else{n.box(5069411,s,o,r,3.6,.55,2.4,1.5,a);for(const l of[-1,1])e.add(new It(3.3,.06,1.2),16758629,{x:s+Math.sin(a)*l*.53,y:o+.78,z:r+Math.cos(a)*l*.53,ry:a,rx:a?0:l*.4,rz:a?-l*.4:0})}}}function yv(n,e,t,i,s,r,o,a,l,c){if(c%4===3)return;const h=o*.3,u=a+6+c%5*4;n.walls(l,s-h,s+h,r-h,r+h,a,u,25.6,28.8,c%7/8,c%3/8),e.slab(10133420,s-h,s+h,r-h,r+h,u,9),t.box(Gu,s,a-.4,r,o+1.2,1.1,o+1.2,3).box(Gu,s,u-.4,r,h*2+1,1,h*2+1,3),c%3===0?(t.add(new mi(h*1.1,11,4),5007980,{x:s,y:u+5.5,z:r,ry:Math.PI/4}),t.add(new Ne(.12,.3,12,6),Oa,{x:s,y:u+15,z:r}),i.add(new fr(.7),16734780,{x:s,y:u+21,z:r})):c%3===1&&t.add(new Ne(3.2,3.4,5,14),10120008,{x:s+h*.2,y:u+3.4,z:r}).add(new mi(3.7,2.2,14),4148055,{x:s+h*.2,y:u+7,z:r})}function bA(n,e,t){const i=ts(808),s=[uv(n,0,5),uv(n,1,17)],r=rA(n,31),o=la(n,47),a=cA(n,53);for(const x of[a.map,a.glow])x.offset.set(.5,.5);const l=lA(n),c=t.generators.map(x=>({uGen:{value:new Ve(x.x,x.z)},uWave:{value:0},uTime:{value:0}})),h=ln.map(()=>0),u=ln.map(()=>!1),d=new vt({map:r.map,bumpMap:r.bump,bumpScale:1.6,roughnessMap:r.rough,roughness:1,vertexColors:!0}),m=new vt({map:o.map,bumpMap:o.bump,bumpScale:.8,roughness:.58,metalness:.25,vertexColors:!0}),p=(x,M,E)=>{if(!x.getAttribute("position"))return;const w=new Ke(x,M);w.castShadow=E,w.receiveShadow=!0,w.matrixAutoUpdate=!1,e.add(w)};ln.forEach((x,M)=>{const E=c[M],w=[new rt,new rt],_=new rt,S=new rt,R=new rt,T=new rt;let D=0;const k=(F,K,re,H,Y)=>{const B=(F+K)/2,X=(re+H)/2,U=K-F,j=H-re;for(const Me of[-1,1])S.box(Gu,B,Y-.5,X+Me*(j/2+.05),U+.9,.78,.8,1.6),S.box(Gu,B+Me*(U/2+.05),Y-.5,X,.8,.78,j-.7,1.6),S.box(8222312,B,Y-1.5,X+Me*(j/2+.05),U+.5,.35,.5,1.6),S.box(8222312,B+Me*(U/2+.05),Y-1.5,X,.5,.35,j-.4,1.6)};for(const F of t.towers){if(F.district!==M)continue;const K=Ca[M],re=K[F.seed%K.length],H=F.seed%8/8,Y=Math.floor(F.seed/8)%8/8,{x0:B,x1:X,z0:U,z1:j,top:Me}=F,ve=F.shoulder?F.shoulder.top:0;if(w[F.style].walls(re,B,X,U,j,ve,Me,25.6,28.8,H,Y),_.slab(14212068,B,X,U,j,Me,9),k(B,X,U,j,Me),F.shoulder){const te=F.shoulder;w[F.style].walls(re,te.x0,te.x1,te.z0,te.z1,0,te.top,25.6,28.8,H,Y),_.slab(12896466,te.x0,te.x1,te.z0,te.z1,te.top,9),k(te.x0,te.x1,te.z0,te.z1,te.top)}if(TA(S,R,F),F.seed%3!==0){const te=F.seed%2===0;for(let de=0;de<=8;de+=1){const _e=de/8,ke=2.3-Math.sin(_e*Math.PI)*.8,Qe=te?B+.5+(X-B-1)*_e:B+.5,Ze=te?j-.5:U+.5+(j-U-1)*_e;R.add(new fr(.17),16764807,{x:Qe,y:Me+ke,z:Ze}),(de===0||de===8)&&S.add(new Ne(.05,.07,2.5,6),Oa,{x:Qe,y:Me+1.25,z:Ze})}}if(F.kind==="plain"&&D<5&&F.col>=1&&F.col<=5&&i()<.45){const te=(D+M*2)%hv;D+=1;const de=new si(13,2.44),_e=de.getAttribute("uv");for(let ke=0;ke<_e.count;ke+=1)_e.setY(ke,1-(te+1-_e.getY(ke))/hv);T.add(de,16777215,{x:F.x,y:Me+4.4,z:U+1.2}),S.box(2107182,F.x,Me+3.1,U+1.05,13.3,2.7,.16,2);for(const ke of[-5,0,5])S.box(Oa,F.x+ke,Me,U+.95,.18,4,.18,1)}if(F.kind==="plain"&&F.seed%5===0){S.add(new Ne(.05,.16,9,6),Oa,{x:X-2,y:Me+4.5,z:U+2});for(const te of[4,6,7.6])S.box(Oa,X-2,Me+te,U+2,1.6-te*.12,.06,.06,1);R.add(new fr(.24),16734780,{x:X-2,y:Me+9.1,z:U+2})}}for(let F=0;F<34;F+=1){const re=(F%2===0?-1:1)*(178+i()*250),H=Ji([2,6,11.5][M])+(i()-.5)*230,Y=20+i()*26,B=14+i()*(34+M*16),X=i()<.5?0:1;_A.some(U=>Math.hypot(U.x-re,U.z-H)<U.clear)||(w[X].walls(Ca[M][F%4],re-Y/2,re+Y/2,H-Y/2,H+Y/2,0,B,25.6,28.8,F%8/8,F%5/8),_.slab(10133420,re-Y/2,re+Y/2,H-Y/2,H+Y/2,B,9),yv(w[X],_,S,R,re,H,Y,B,Ca[M][(F+1)%4],F))}if(M===2)for(let F=0;F<24;F+=1){const K=(F-11.5)*34,re=Ji(us-1)-95-i()*160,H=20+i()*14,Y=30+i()*60;w[F%2].walls(Ca[2][F%4],K-H/2,K+H/2,re-H/2,re+H/2,0,Y,25.6,28.8,F%8/8,F%5/8),_.slab(10133420,K-H/2,K+H/2,re-H/2,re+H/2,Y,9),yv(w[F%2],_,S,R,K,re,H,Y,Ca[2][(F+1)%4],F)}s.forEach((F,K)=>{const re=new vt({map:F.map,bumpMap:F.bump,bumpScale:2.4,roughnessMap:F.rough,roughness:1,metalness:.05,emissive:16777215,emissiveMap:F.glow,emissiveIntensity:1.35,vertexColors:!0});yo(re,E,!0),p(w[K].build(),re,!0)}),p(_.build(),d,!0),p(S.build(),m,!0);const L=new vt({color:9075302,map:o.map,roughness:.25,emissive:16757854,emissiveIntensity:3.2,vertexColors:!0});yo(L,E,!1),p(R.build(),L,!1);const C=new vt({color:10134700,map:l,bumpMap:o.bump,bumpScale:.3,roughness:.5,emissive:16777215,emissiveMap:l,emissiveIntensity:2.1,vertexColors:!0});yo(C,E,!1),p(T.build(),C,!1);const V=Array.from({length:us},(F,K)=>K).filter(F=>Bu(F)===M),O=Ji(V[0])+Si/2,P=Ji(V[V.length-1])-Si/2,W=new rt,I=(yi/2+1)*Si;W.slab(16777215,-I,I,P,O,0,Si);const z=new vt({map:a.map,bumpMap:r.bump,bumpScale:.6,roughness:.55,emissive:16777215,emissiveMap:a.glow,emissiveIntensity:1.5,vertexColors:!0});yo(z,E,!1),p(W.build(),z,!1)});const y=hA(n,67);for(const x of[y.map,y.bump])x.repeat.set(90,90);const v=new Ke(new _r(1100,48).rotateX(-Math.PI/2),new vt({color:2769494,map:y.map,bumpMap:y.bump,bumpScale:2.2,roughness:.3,metalness:.15}));v.position.y=-.4,e.add(v);const f=c.map((x,M)=>{const E=new vt({color:9075302,map:o.map,bumpMap:o.bump,bumpScale:.1,roughness:.25,emissive:[16757854,16734778,16767130][M],emissiveIntensity:3.4,vertexColors:!0});return yo(E,x,!1),E}),g=SA(n,e,{solid:m,bulbs:f,wait(x,M){return yo(x,c[M],!1),x}});return{lit:h,power(x){u[x]=!0},reset(){c.forEach((x,M)=>{x.uWave.value=0,h[M]=0,u[M]=!1})},update(x,M,E){y.map.offset.set(M*.006,M*.004),y.bump.offset.copy(y.map.offset),c.forEach((w,_)=>{w.uTime.value=M,u[_]&&(w.uWave.value=Math.min(EA,w.uWave.value+x*wA*(1+w.uWave.value/160))),h[_]=Math.min(1,w.uWave.value/180)}),g.update(x,M,h,E)}}}const AA={jump:"tap Jump",primary:"tap Hook",secondary:"tap Flash",use:"hold Crank",dash:"tap Dash"},RA={jump:"press A",primary:"pull the right trigger",secondary:"pull the left trigger",use:"hold X",dash:"press B"},CA={jump:"press Space",primary:"click or press F",secondary:"right-click or press G",use:"hold E",dash:"press Shift"};class PA{constructor(e){this.kit=e,this.device="keyboard",this.queue=[],this.left=0,this.told=new Set}reset(){this.queue.length=0,this.left=0,this.told.clear()}how(e){return this.device==="touch"?AA[e]:this.device==="gamepad"?RA[e]:CA[e]}How(e){const t=this.how(e);return t.charAt(0).toUpperCase()+t.slice(1)}say(e,t=5){this.queue.length>1&&this.queue.shift(),this.queue.push({text:e,seconds:t})}now(e,t=5){this.queue.length=0,this.left=t,this.kit.hud.say(e,t)}once(e,t,i=6,s=!1){return this.told.has(e)?!1:(this.told.add(e),s?this.now(t,i):this.say(t,i),!0)}update(e){if(this.left-=e,this.left>0)return;const t=this.queue.shift();t&&(this.left=t.seconds+.25,this.kit.hud.say(t.text,t.seconds))}}const Sf=new G;function Jy(n,e,t,i,s,r){Sf.copy(t).sub(n);const o=Sf.dot(e);return o<s||o>r||Sf.addScaledVector(e,-o).length()>i+o*.012?1/0:o}function ph(n,e,t){return n.onBeforeCompile=i=>{i.vertexShader=`varying vec3 vBeamN;
varying vec3 vBeamV;
${i.vertexShader}`.replace("#include <project_vertex>",`#include <project_vertex>
  vBeamN = normalMatrix * normal;
  vBeamV = -vec3(mvPosition);`),i.fragmentShader=`varying vec3 vBeamN;
varying vec3 vBeamV;
${i.fragmentShader}`.replace("#include <opaque_fragment>",`float beamFace = abs(dot(normalize(vBeamN), normalize(vBeamV)));
  diffuseColor.a *= pow(beamFace, ${e.toFixed(2)}) * smoothstep(0.2, ${Math.max(.3,t).toFixed(2)}, length(vBeamV));
  #include <opaque_fragment>`)},n.customProgramCacheKey=()=>`beam-${e.toFixed(2)}-${t.toFixed(2)}`,n}const IA=21,LA=.55,DA=2,NA=10,UA=6,zA=4,FA=14,OA=13;class kA{constructor(e,t,i,s){this.plan=i,this.particles=s,this.hands=[],this.cans=[],this.waves=[],this.beats=1,this.turnIn=0,this.lights=[],this.rand=ts(2024),this.way=new G,this.eye=new G,this.chest=new G,this.order=[];const r=Il(e,77),o=new vt({map:r.map,bumpMap:r.bump,bumpScale:.8,roughness:.72,metalness:.12,vertexColors:!0}),a=new vt({color:10481856,roughness:.15,emissive:6942888,emissiveIntensity:1.7,bumpMap:r.bump,bumpScale:.05}),l=9060178,c=new rt().add(new Ui(.34,.5,6,14),l,{y:1.22,sz:.86}).add(new Ne(.36,.5,.55,14,1),l,{y:.84,sz:.86}).add(new dn(.36,.05,6,18),2894387,{y:1.04,rx:Math.PI/2,sy:.86});for(let T=0;T<4;T+=1)c.add(new dn(.345,.028,5,18),14858074,{y:1.18+T*.13,rx:Math.PI/2,sy:.87});c.add(new zt(.25,18,14),12157496,{y:1.86}).add(new dn(.14,.035,8,18),15321479,{y:1.88,z:.2}).add(new Ne(.09,.11,.16,12),3752524,{y:1.72,z:.26,rx:Math.PI/2}).add(new Ne(.42,.42,.05,20),2894387,{y:2.04}).add(new Ne(.24,.27,.26,18),2894387,{y:2.18}).add(new Ne(.275,.275,.07,18),14858074,{y:2.1}).add(new Ne(.13,.13,.6,12),13059132,{x:.16,y:1.3,z:-.36}).add(new Ne(.13,.13,.6,12),13059132,{x:-.16,y:1.3,z:-.36});const h=c.build(),u=new rt().add(new Ui(.13,.46,4,10),3881543,{y:-.34}).add(new It(.22,.15,.38),2170662,{y:-.68,z:.06}).build(),d=new rt().add(new Ui(.105,.46,4,10),l,{y:-.28}).add(new zt(.12,10,8),14858074,{y:-.6}).build(),m=new rt().add(new Ne(.05,.05,.4,10),2894387,{y:-.62,z:.2,rx:Math.PI/2}).add(new Ne(.11,.06,.14,12),14858074,{y:-.62,z:.44,rx:Math.PI/2}).build(),p=new _r(.125,18),y=new mi(Math.tan(.3)*15,15,22,1,!0).translate(0,-7.5,0).rotateX(-Math.PI/2),v=ph(new en({map:dh(e),color:16766346,transparent:!0,opacity:.26,blending:un,depthWrite:!1}),1.6,5),f=3099256,g=new rt().add(new Ui(.44,.52,6,16),f,{y:1.4,sz:.9}).add(new Ne(.46,.56,.6,16),f,{y:.98,sz:.9}).add(new dn(.48,.06,6,20),15786692,{y:1.12,rx:Math.PI/2,sy:.9}).add(new It(.13,.95,.06),15786692,{y:1.5,z:-.42,rz:.55}).add(new It(.13,.95,.06),15786692,{y:1.5,z:-.42,rz:-.55}).add(new zt(.28,18,14),9278620,{y:2.16}).add(new Ne(.1,.13,.2,12),3752524,{y:2.02,z:.28,rx:Math.PI/2}).add(new Ne(.34,.29,.44,18),15786692,{y:2.56}).add(new Ne(.36,.36,.07,18),14858074,{y:2.36}).add(new mi(.13,.62,10),13059132,{y:3.06}).add(new Ne(.72,.72,.56,28),13059132,{y:1.36,z:.78,rx:Math.PI/2}).add(new Ne(.66,.66,.6,28),15984847,{y:1.36,z:.78,rx:Math.PI/2}).add(new dn(.72,.055,8,28),14858074,{y:1.36,z:1.07}).add(new dn(.72,.055,8,28),14858074,{y:1.36,z:.5}).add(new Ne(.28,.28,.62,20),3099256,{y:1.36,z:.78,rx:Math.PI/2});for(let T=0;T<8;T+=1)g.add(new It(.05,.05,.54),14858074,{x:Math.cos(T/8*Math.PI*2)*.74,y:1.36+Math.sin(T/8*Math.PI*2)*.74,z:.78});const x=g.build(),M=new rt().add(new Ui(.14,.42,4,10),f,{y:-.28}).add(new zt(.15,10,8),15786692,{y:-.6}).add(new Ne(.035,.035,.75,8),9068339,{y:-.7,z:.34,rx:Math.PI/2}).add(new zt(.17,14,10),15984847,{y:-.7,z:.76}).build(),E=new rt().add(new zt(1.15,20,14),16777215,{y:5.2,sy:1.15}).add(new Ne(.16,.24,.4,10),14858074,{y:3.8}).add(new Ne(.02,.02,1.6,5),14208952,{y:2.9}).build(),w=new vt({color:16738904,map:r.map,bumpMap:r.bump,bumpScale:.12,roughness:.25,emissive:9051156,emissiveIntensity:.7,vertexColors:!0}),_=[];for(const T of i.towers){let D=0;T.kind==="generator"?D=2+(T.district>0?1:0):T.kind==="lamp"?D=2:T.kind==="plain"&&T.row>0&&this.rand()<.16+T.district*.05&&(D=1);for(let k=0;k<D;k+=1)_.push({tower:T,drummer:!1,spare:!1});(T.fuse>=0||T.kind==="lamp")&&_.push({tower:T,drummer:!0,spare:!1})}for(let T=0;T<UA;T+=1)_.push({tower:i.start,drummer:!1,spare:!0});for(const{tower:T,drummer:D,spare:k}of _){const L=new on;L.name=D?"drummer":"guard";const C=new Ke(D?x:h,o),V=new Ke(p,a);V.position.set(0,D?2.2:1.88,D?.27:.235);const O=[-1,1].map(z=>{const F=new Ke(u,o);return F.position.set(z*(D?.24:.17),.76,0),D&&F.scale.set(1.35,1,1.35),F}),P=[-1,1].map(z=>{const F=new on;return F.position.set(z*(D?.56:.42),D?1.76:1.52,0),F.add(new Ke(D?M:d,o)),z<0&&!D&&F.add(new Ke(m,o)),F}),W=new Ke(y,v);W.position.set(-.42,1,.6),W.renderOrder=4,L.add(C,V,...O,...P,W),D&&(W.scale.setScalar(0),L.scale.setScalar(1.12));let I=null;k&&(I=new Ke(E,w),L.add(I)),L.traverse(z=>{z instanceof Ke&&z!==W&&z!==V&&(z.castShadow=!0,z.receiveShadow=!0)}),t.add(L),this.hands.push({drummer:D,spare:k,lift:I,dazed:0,fuse:D?T.fuse:-1,beats:0,chest:new G,tower:T,group:L,body:C,legs:O,arms:P,cone:W,position:new G,facing:0,mood:"patrol",clock:0,rest:0,goal:new G,stride:0,seen:0,fall:new G,struck:!1})}const S=new rt().add(new Ne(.17,.17,.42,12),13059132).add(new Ne(.175,.175,.08,12),15784360).add(new Ne(.07,.07,.12,8),12157496,{y:.26}).build();for(let T=0;T<NA;T+=1){const D=new Ke(S,o);D.castShadow=!0,D.visible=!1,t.add(D),this.cans.push({mesh:D,velocity:new G,live:!1,age:0})}const R=new Rl(.86,1,56).rotateX(-Math.PI/2);for(let T=0;T<zA;T+=1){const D=new en({color:16752752,transparent:!0,opacity:0,blending:un,depthWrite:!1,side:mn,fog:!1}),k=new Ke(R,D);k.visible=!1,k.renderOrder=5,t.add(k),this.waves.push({mesh:k,material:D,live:!1,radius:0,y:0,struck:!1})}for(let T=0;T<DA;T+=1){const D=new zy(16765066,0,26,.36,.6,1.4);t.add(D,D.target),this.lights.push(D)}this.reset()}reset(){this.rand=ts(2024),this.hands.forEach((e,t)=>{const{tower:i}=e;this.pick(e),e.position.copy(e.goal),i.kind==="generator"&&e.position.set(i.x+(t%2===0?7:-7),i.top,i.z+(t%3===0?5:-5)),Nr(this.plan,e.position,.5,1.8,0),this.pick(e),e.facing=this.rand()*Math.PI*2,e.mood="patrol",e.clock=0,e.rest=0,e.seen=0,e.group.rotation.set(0,0,0),e.group.visible=!e.spare,e.dazed=0,e.fuse=e.drummer?i.fuse:-1,e.spare&&(e.mood="away"),e.drummer&&(e.position.set(i.x,i.top,i.z-(i.fuse>=0?0:6)),Nr(this.plan,e.position,.6,1.8,0))});for(const e of this.waves)e.live=!1,e.mesh.visible=!1;for(const e of this.cans)e.live=!1,e.mesh.visible=!1}feet(e){for(const t of this.hands)t.group.visible&&e(t.position.x,t.tower.top,t.position.z,t.mood==="down"?1.2:t.drummer?1.15:.8)}carrier(e){for(const t of this.hands)if(t.fuse===e&&t.mood!=="down")return t.position;return null}drop(e,t,i){let s=t;for(const r of this.hands){if(s<=0)break;if(!r.spare||r.mood!=="away"&&r.mood!=="down")continue;const o=Math.atan2(i.x-e.x,i.z-e.z)+Math.PI+(s-(t+1)/2)*1.1;r.tower=e,r.position.set(e.x+Math.sin(o)*8.5,e.top+20+s*3,e.z+Math.cos(o)*8.5),r.mood="descend",r.clock=0,r.rest=0,r.dazed=0,r.facing=o+Math.PI,r.fall.set(0,0,0),s-=1}return t-s}inSight(e,t,i,s){let r=null;for(const o of this.hands){if(o.mood!=="descend")continue;o.chest.set(o.position.x,o.position.y+4,o.position.z);const a=Jy(e,t,o.chest,2,i,s);a<(r?r.distance:1/0)&&(r={hand:o,distance:a})}return r}dazzle(e,t,i){let s=0;for(const r of this.hands)r.mood==="down"||r.mood==="away"||r.position.distanceTo(e)>t||(r.dazed=i,s+=1);return s}blast(e,t,i){for(const s of this.hands)s.mood!=="down"&&s.mood!=="away"&&s.position.distanceTo(e)<t&&this.fell(s,e,"blast",i)}shoot(e,t){this.fell(e,e.position,"shot",t)}fell(e,t,i,s){const r=e.mood==="descend";e.mood="down",e.clock=0,e.dazed=0,e.fall.set(e.position.x-t.x,0,e.position.z-t.z),e.fall.lengthSq()<.01&&e.fall.set(Math.sin(e.facing),0,Math.cos(e.facing)),e.fall.normalize().multiplyScalar(r?1:e.drummer?6:9),e.facing=Math.atan2(-e.fall.x,-e.fall.z),s.downed(e,i),e.fuse=-1}stir(e){for(const t of this.hands)t.mood==="patrol"&&t.position.distanceTo(e)<22&&(t.mood="chase",t.clock=0,t.rest=.8,t.goal.copy(e))}alarm(e,t){for(const i of this.hands)i.tower===e&&(i.mood==="patrol"||i.mood==="search")&&(i.mood="chase",i.clock=0,i.rest=.6,i.goal.copy(t))}pick(e){const{tower:t}=e;e.goal.set(t.x0+2.2+this.rand()*(t.x1-t.x0-4.4),t.top,t.z0+2.2+this.rand()*(t.z1-t.z0-4.4))}sees(e,t){this.way.copy(t.position).sub(e.position);const i=Math.hypot(this.way.x,this.way.z);if(e.drummer)return i<OA&&Math.abs(this.way.y)<3;if(i>IA||this.way.y>9||this.way.y<-2.5)return!1;let s=Math.atan2(this.way.x,this.way.z)-e.facing;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return Math.abs(s)>LA&&i>3.2?!1:(this.eye.set(e.position.x,e.position.y+1.9,e.position.z),this.chest.set(t.position.x,t.position.y+1.2,t.position.z),this.plan.clear(this.eye,this.chest,!0))}walk(e,t,i){this.way.copy(e.goal).sub(e.position);const s=Math.hypot(this.way.x,this.way.z);if(s<.5)return!0;const r=e.position.x,o=e.position.z;e.position.x+=this.way.x/s*t*i,e.position.z+=this.way.z/s*t*i;const{tower:a}=e;e.position.x=Math.max(a.x0+.8,Math.min(a.x1-.8,e.position.x)),e.position.z=Math.max(a.z0+.8,Math.min(a.z1-.8,e.position.z));const l=Nr(this.plan,e.position,.5,1.8,0);return e.position.y=a.top,this.face(e,Math.atan2(this.way.x,this.way.z),i*5),e.stride+=i*t*2.6,l&&Math.hypot(e.position.x-r,e.position.z-o)<t*i*.4}face(e,t,i){let s=t-e.facing;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;e.facing+=s*Math.min(1,i)}beat(e){const t=this.waves.find(i=>!i.live);t&&(t.live=!0,t.struck=!1,t.radius=1,t.y=e.tower.top,t.mesh.visible=!0,t.mesh.position.set(e.position.x,e.tower.top+.16,e.position.z))}hurl(e,t){const i=this.cans.find(r=>!r.live);if(!i)return;i.live=!0,i.age=0,i.mesh.visible=!0,i.mesh.position.set(e.position.x+Math.sin(e.facing)*.5,e.position.y+2,e.position.z+Math.cos(e.facing)*.5),this.way.copy(t.position).sub(i.mesh.position);const s=Math.max(.45,Math.hypot(this.way.x,this.way.z)/15);i.velocity.set(this.way.x/s+t.velocity.x*.45,(this.way.y+.9)/s+.5*14*s,this.way.z/s+t.velocity.z*.45)}update(e,t,i,s,r,o){this.turnIn=Math.max(0,this.turnIn-e);for(const a of this.hands){if(a.mood==="away"){a.group.visible=!1;continue}const l=Math.hypot(a.position.x-s.x,a.position.z-s.z);if(a.group.visible=l<150,a.lift&&(a.lift.visible=a.mood==="descend"),a.mood==="down"){a.clock+=e;const p=Math.min(1,a.clock*3);a.group.rotation.set(-p*1.5,a.facing,0,"YXZ"),a.position.addScaledVector(a.fall,e*Math.max(0,1-a.clock*2)),a.position.y=Math.max(a.tower.top,a.position.y-e*(6+a.clock*22)),a.position.x=Math.max(a.tower.x0+1,Math.min(a.tower.x1-1,a.position.x)),a.position.z=Math.max(a.tower.z0+1,Math.min(a.tower.z1-1,a.position.z)),a.group.position.set(a.position.x,a.position.y+p*.25,a.position.z),a.cone.visible=!1,a.clock>7&&(a.group.visible=!1),a.group.position.distanceTo(s)<2.6&&(a.group.visible=!1);continue}if(a.group.visible&&Math.hypot(l,a.position.y+1.3-s.y)<1.7&&(a.group.visible=!1),a.mood==="descend"){a.position.y-=e*5.2*r,a.cone.visible=!1,i&&this.face(a,Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z),e*3),a.position.y<=a.tower.top&&(a.position.y=a.tower.top,Nr(this.plan,a.position,.5,1.8,0),a.position.y=a.tower.top,a.mood="chase",a.clock=0,a.rest=.7,i&&a.goal.copy(i.position)),a.group.position.copy(a.position),a.group.rotation.set(0,a.facing,Math.sin(t*1.9+a.position.x)*.1,"YXZ"),a.legs[0].rotation.x=-.5+Math.sin(t*5)*.2,a.legs[1].rotation.x=.3-Math.sin(t*5)*.2,a.arms[0].rotation.x=-2.9,a.arms[1].rotation.x=-2.9;continue}if(l>150)continue;a.cone.visible=!0,a.clock+=e,a.rest=Math.max(0,a.rest-e);let c=0,h=0;const u=i?a.position.distanceTo(i.position):1/0,d=i?this.sees(a,i):!1;if(i&&u<(a.drummer?2.3:1.95)&&(i.dashing||i.dropping||i.arriving||i.diving||a.dazed>0)){let p=Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z)-a.facing;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;const y=i.dropping||i.arriving;if(a.drummer&&a.dazed<=0&&!y&&Math.abs(p)<1.2)i.dashing=!1,a.rest=Math.max(a.rest,.5),this.way.set(a.position.x+Math.sin(a.facing)*.9,a.position.y+1.4,a.position.z+Math.cos(a.facing)*.9),o.clanged(this.way);else{this.fell(a,i.position,a.dazed>0?"dazed":i.arriving?"hook":i.dropping?"drop":i.diving?"glide":"dash",o);continue}}if(a.dazed>0){if(a.dazed-=e,a.mood="chase",a.clock=0,a.rest=.5,a.facing+=Math.sin(t*4+a.tower.seed)*e*1.6,a.group.position.copy(a.position),a.group.rotation.set(-.12,a.facing,Math.sin(t*6+a.tower.seed)*.16,"YXZ"),a.arms[0].rotation.x=-2.5,a.arms[1].rotation.x=-2.5,a.legs[0].rotation.x=Math.sin(t*6)*.3,a.legs[1].rotation.x=-Math.sin(t*6)*.3,Math.random()<e*14){const p=t*5+Math.random();this.particles.emit({x:a.position.x+Math.cos(p)*.55,y:a.position.y+(a.drummer?3:2.5),z:a.position.z+Math.sin(p)*.55,vx:0,vy:.3,vz:0,life:.5,size:.2,r:1.6,g:2,b:2.4})}continue}a.mood==="patrol"?(a.rest<=0?(c=1.5,this.walk(a,1.5,e)&&(this.pick(a),a.rest=1+this.rand()*2)):a.facing+=Math.sin(t*1.3+a.tower.seed)*e*.8,a.seen=d?a.seen+e*r:Math.max(0,a.seen-e),a.seen>.35&&(a.mood="notice",a.clock=0,a.seen=0,o.noticed(a.position))):a.mood==="notice"?(i&&this.face(a,Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z),e*(a.drummer?3:9)),a.clock>.55&&(a.mood="chase",a.clock=0,a.rest=.35)):a.mood==="chase"&&i?(d&&(a.clock=0,a.goal.copy(i.position)),this.face(a,Math.atan2(a.goal.x-a.position.x,a.goal.z-a.position.z),e*(a.drummer?2.1:7)),a.drummer?d&&u<11&&a.rest<=0?(a.mood="beat",a.clock=0,a.struck=!1,a.beats=1):u>4&&(c=2.6,this.walk(a,2.6*r,e)):u<2.1&&a.rest<=0?(a.mood="swing",a.clock=0,a.struck=!1):d&&u>5&&a.rest<=0&&this.turnIn<=0?(this.turnIn=1.7/r,a.mood="throw",a.clock=0,a.struck=!1):u>1.7&&(c=4.4,this.walk(a,4.4*r,e)),a.clock>3.5&&(a.mood="patrol",this.pick(a),a.rest=1.2)):a.mood==="beat"?(h=a.clock<.7?a.clock/.7:Math.max(0,1-(a.clock-.7)*12),a.clock>.75&&!a.struck&&(a.struck=!0,this.beat(a),o.beat(a.position)),a.clock>1.25&&(a.beats<this.beats?(a.beats+=1,a.clock=.25,a.struck=!1):(a.mood="chase",a.clock=0,a.rest=1.9/r))):a.mood==="throw"&&i?(this.face(a,Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z),e*8),h=Math.min(1,a.clock/.45),a.clock>.55&&!a.struck&&(a.struck=!0,this.hurl(a,i),o.threw()),a.clock>.8&&(a.mood="chase",a.clock=0,a.rest=1.9/r)):a.mood==="swing"&&i?(this.face(a,Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z),e*5),h=a.clock<.4?a.clock/.4:Math.max(-.6,1-(a.clock-.4)*9),a.clock>.48&&!a.struck&&(a.struck=!0,u<2.5&&o.hurt(.15,a.position)),a.clock>.85&&(a.mood="chase",a.clock=0,a.rest=.7/r)):i||(a.mood="patrol"),a.group.position.copy(a.position),a.group.rotation.set(0,a.facing,0,"YXZ");const m=c>0?Math.sin(a.stride)*(c>3?.85:.45):0;if(a.legs[0].rotation.x=m,a.legs[1].rotation.x=-m,a.body.position.y=Math.abs(m)*.05+Math.sin(t*2+a.tower.seed)*.012,a.arms[0].rotation.x=a.mood==="swing"?-1-h*1.9:-.95,a.arms[1].rotation.x=a.mood==="throw"?-h*2.9:-m*.8,a.drummer){const p=a.mood==="patrol"?Math.max(0,Math.sin(t*3+a.tower.seed))*.25:.15;a.arms[0].rotation.x=-.7-h*2-p,a.arms[1].rotation.x=-.7-h*2-(.25-p)}a.cone.rotation.x=.1}for(const a of this.waves){if(!a.live)continue;a.radius+=e*11;const l=a.radius/FA;if(l>=1){a.live=!1,a.mesh.visible=!1;continue}a.mesh.scale.set(a.radius,1,a.radius),a.material.opacity=Math.min(1,(1-l)*1.6);const c=a.mesh.position;if(Math.random()<.9){const h=Math.random()*Math.PI*2;this.particles.emit({x:c.x+Math.cos(h)*a.radius,y:a.y+.15,z:c.z+Math.sin(h)*a.radius,vx:Math.cos(h)*3,vy:1.5,vz:Math.sin(h)*3,life:.5,size:.5,r:.7,g:.36,b:.2,drag:2})}!i||a.struck||!i.grounded||Math.abs(i.position.y-a.y)>.8||Math.abs(Math.hypot(i.position.x-c.x,i.position.z-c.z)-a.radius)<.75&&(a.struck=!0,o.hurt(.16,c))}this.order.length=0;for(const a of this.hands)a.group.visible&&!a.drummer&&a.mood!=="down"&&a.mood!=="descend"&&a.mood!=="away"&&this.order.push(a);this.order.sort((a,l)=>a.position.distanceToSquared(s)-l.position.distanceToSquared(s)),this.lights.forEach((a,l)=>{const c=this.order[l];if(!c){a.intensity=0;return}const h=Math.sin(c.facing),u=Math.cos(c.facing);a.position.set(c.position.x+h*.6-u*.4,c.position.y+1.1,c.position.z+u*.6+h*.4),a.target.position.set(c.position.x+h*10,c.position.y+.1,c.position.z+u*10),a.intensity=c.mood==="patrol"?48:72});for(const a of this.cans){if(!a.live)continue;a.age+=e,a.velocity.y-=14*e,a.mesh.position.addScaledVector(a.velocity,e),a.mesh.rotation.x+=e*9,a.mesh.rotation.z+=e*5;const l=a.mesh.position;this.particles.emit({x:l.x,y:l.y,z:l.z,vx:0,vy:.2,vz:0,life:.5,size:.35,r:.25,g:.6,b:.3});const c=this.plan.floor(l.x,l.z,l.y+1,0,0);let h=l.y<=c+.2||a.age>5;if(i&&(this.chest.set(i.position.x,i.position.y+.9,i.position.z),this.chest.distanceTo(l)<1&&(h=!0),h&&this.chest.distanceTo(l)<2.3&&o.hurt(.1,l)),!!h){a.live=!1,a.mesh.visible=!1,o.burst(l);for(let u=0;u<22;u+=1){const d=Math.random()*Math.PI*2;this.particles.emit({x:l.x,y:l.y+.3,z:l.z,vx:Math.cos(d)*3,vy:.6+Math.random(),vz:Math.sin(d)*3,life:.9+Math.random()*.7,size:1.4,r:.12,g:.3,b:.15,drag:2.4})}}}}}const _v=40;class BA{constructor(e,t){this.count=0,this.matrix=new St;const i=new si(2,2).rotateX(-Math.PI/2);this.patches=new Ds(i,new en({map:aa(e),color:132362,transparent:!0,opacity:e.quality==="low"?.85:.6,depthWrite:!1}),_v),this.patches.frustumCulled=!1,this.patches.renderOrder=1,this.ringMaterial=new en({color:16767392,transparent:!0,opacity:0,blending:un,depthWrite:!1,side:mn,fog:!1}),this.ring=new Ke(new Rl(.86,1,40).rotateX(-Math.PI/2),this.ringMaterial),this.ring.renderOrder=3,t.add(this.patches,this.ring)}begin(){this.count=0}add(e,t,i,s){this.count>=_v||(this.matrix.makeScale(s,1,s).setPosition(e,t+.05,i),this.patches.setMatrixAt(this.count,this.matrix),this.count+=1)}finish(e,t,i,s){this.patches.count=this.count,this.patches.instanceMatrix.needsUpdate=!0;const r=t>2&&s>2;this.ring.visible=r,r&&(this.ring.position.set(e,t+.09,i),this.ring.scale.setScalar(.8+Math.min(1.6,s*.045)),this.ringMaterial.opacity=Math.min(.75,(s-2)*.3))}}class GA{constructor(e,t,i,s){this.plan=i,this.particles=s,this.all=[],this.way=new G,this.halos=[];const r=la(e,88),o=new vt({map:r.map,bumpMap:r.bump,bumpScale:.6,roughness:.3,metalness:.75,vertexColors:!0}),a=new vt({color:16769184,map:r.map,roughness:.08,metalness:.1,emissive:16757820,emissiveIntensity:2.6}),l=new rt().add(new Ne(.4,.4,.34,18),14131786,{y:.72}).add(new Ne(.4,.4,.34,18),14131786,{y:-.72}).add(new Ne(.16,.2,.3,12),9068339,{y:1.02}).add(new Ne(.2,.16,.3,12),9068339,{y:-1.02}).add(new dn(.2,.05,8,18),15325614,{y:1.28}).build(),c=new Ne(.29,.29,1.2,18),h=new en({map:aa(e),color:16758096,transparent:!0,opacity:.55,blending:un,depthWrite:!1,fog:!1}),u=ph(new en({map:dh(e),color:16762976,transparent:!0,opacity:.42,blending:un,depthWrite:!1,side:mn,fog:!1}),1.8,9),d=new Ne(.9,.35,70,14,1,!0).translate(0,35,0),m=d.getAttribute("uv");for(let p=0;p<m.count;p+=1)m.setY(p,1-m.getY(p));i.fuses.forEach((p,y)=>{const v=new on,f=new Ke(l,o);f.castShadow=!0;const g=new Ke(new si(6,6),h);g.renderOrder=5;const x=new Ke(d,u);x.renderOrder=3,v.add(f,new Ke(c,a),g),t.add(v,x),this.halos.push(g);const M=new G(p.x,p.y,p.z);this.all.push({index:y,district:p.district,hung:p.hung,state:p.hung?"waiting":"carried",home:M,position:M.clone(),group:v,beam:x,speed:0})})}reset(){for(const e of this.all)e.state=e.hung?"waiting":"carried",e.position.copy(e.home),e.speed=0}held(e){let t=0;for(const i of this.all)i.district===e&&i.state==="held"&&(t+=1);return t}needed(e){let t=0;for(const i of this.all)i.district===e&&(t+=1);return t}update(e,t,i,s,r,o,a,l){this.all.forEach((c,h)=>{if(c.group.visible=c.state!=="held",c.beam.visible=c.state!=="held"&&c.state!=="reeling"&&c.district===s,c.state==="held")return;const u=i?i.distanceTo(c.position):1/0;if(c.state==="waiting"){c.position.set(c.home.x+Math.sin(t*.6+h)*.4,c.home.y+Math.sin(t*1.1+h*2)*.35,c.home.z);const m=o(h);if(l&&u<2.5){this.take(c,m>=2,l);return}l&&m===0&&(c.state="reeling")}else if(c.state==="carried"){const m=a(h);m?c.position.set(m.x,m.y+3.7+Math.sin(t*2.4)*.12,m.z):l&&(c.state="loose",c.position.y=this.plan.floor(c.position.x,c.position.z,c.position.y,0,0)+1.2,l.dropped(c))}else if(c.state==="loose")u<9&&(c.state="reeling");else if(i&&l){c.speed=Math.min(60,c.speed+e*70),this.way.copy(i).sub(c.position);const m=this.way.length();if(m<1.2||c.speed*e>=m){this.take(c,!1,l);return}c.position.addScaledVector(this.way,c.speed*e/m),this.particles.emit({x:c.position.x,y:c.position.y,z:c.position.z,vx:0,vy:0,vz:0,life:.45,size:.5,r:1.6,g:1,b:.35})}c.group.position.copy(c.position),c.group.rotation.set(0,t*1.4+h,Math.sin(t*1.2+h)*.16),c.beam.position.copy(c.position),this.halos[h].quaternion.copy(c.group.quaternion).invert().multiply(r.quaternion),Math.random()<e*5&&this.particles.emit({x:c.position.x,y:c.position.y-1,z:c.position.z,vx:(Math.random()-.5)*2,vy:-1,vz:(Math.random()-.5)*2,life:.7,size:.13,r:2,g:1.2,b:.4,lift:-5})})}take(e,t,i){e.state="held",e.group.visible=!1,e.beam.visible=!1,i.taken(e,t)}}const wf=3,HA=9,VA=72,Ef=.125,Tf=70;function Mv(n,e,t){const i=n.canvas2d(512,256),s=i.getContext("2d");if(s){for(let o=0;o<16;o+=1)s.fillStyle=o%2===0?e:t,s.fillRect(o*32,0,32,256);s.strokeStyle="rgba(30, 18, 26, 0.45)",s.lineWidth=1.5;for(let o=0;o<=16;o+=1)s.beginPath(),s.moveTo(o*32,0),s.lineTo(o*32,256),s.stroke();for(let o=1;o<6;o+=1)s.beginPath(),s.moveTo(0,o*43),s.lineTo(512,o*43),s.stroke();s.fillStyle="rgba(214, 166, 80, 0.95)",s.fillRect(0,122,512,9);for(let o=0;o<260;o+=1)s.fillStyle=`rgba(20, 14, 22, ${(.02+Math.random()*.06).toFixed(3)})`,s.beginPath(),s.arc(Math.random()*512,Math.random()*256,3+Math.random()*16,0,Math.PI*2),s.fill()}const r=new ch(i);return r.colorSpace=ei,r.anisotropy=4,r}class WA{constructor(e,t,i,s){this.plan=i,this.particles=s,this.ships=[],this.lock=0,this.locked=!1,this.rockets=[],this.light=new zy(16773320,0,95,Ef*1.15,.45,1.2),this.way=new G,this.want=new G,this.beam=new G,this.forward=new G(0,0,1);const r=Il(e,41),o=la(e,42),a=new vt({map:o.map,bumpMap:o.bump,bumpScale:.7,roughness:.45,metalness:.5,vertexColors:!0}),l=[];for(let w=0;w<=22;w+=1){const _=w/22;l.push(new Ve(Math.max(.001,Math.pow(Math.sin(Math.PI*Math.pow(_,.78)),.72)*2.1),(_-.5)*9.5))}const c=new F0(l,28).rotateX(-Math.PI/2),h=new rt;h.box(7027244,0,-3.25,.2,1.3,.85,3.4,1.5),h.box(14067280,0,-2.42,.2,1.42,.12,3.55,1.5);for(const w of[-1,1]){for(const _ of[-1.2,1.4])h.add(new Ne(.05,.05,1.3,6),2894387,{x:w*.6,y:-2,z:_,rz:w*-.35});h.add(new It(2.1,.09,1.5),13059132,{x:w*1.45,y:0,z:-4.1,ry:w*.3})}h.add(new It(.09,2.2,1.5),13059132,{y:1.35,z:-4.1}),h.add(new It(.09,1.7,1.2),13059132,{y:-1.2,z:-4.2}),h.add(new Ne(.62,.42,.8,18),14067280,{y:-3.2,z:2.3,rx:.9}),h.add(new Ne(.09,.09,1,8),3752524,{y:-2.9,z:-1.9,rx:Math.PI/2});const u=h.build(),d=new rt().add(new It(1.9,.22,.05),15325614).add(new It(.22,1.9,.05),15325614).add(new zt(.17,10,8),14067280).build(),m=new rt;for(const w of[-1,1])for(let _=0;_<4;_+=1)m.add(new _r(.2,12),16777215,{x:w*.66,y:-2.8,z:-.9+_*.72,ry:w*Math.PI/2});const p=m.build(),y=new vt({color:16767392,map:o.map,emissive:8257456,emissiveIntensity:1.8,roughness:.3}),v=new mi(Math.tan(Ef)*Tf,Tf,26,1,!0).translate(0,-Tf/2,0).rotateX(-Math.PI/2),f=dh(e),g=aa(e),x=Mv(e,"#7c3f63","#e8d9bb"),M=Mv(e,"#a8382f","#f0dfae");for(let w=0;w<=wf;w+=1){const _=w===wf,S=_?2.6:1,R=new on;R.name=_?"big top":"glare";const T=new Ke(c,new vt({map:_?M:x,bumpMap:r.bump,bumpScale:.5,roughness:.62,emissive:16777215,emissiveMap:_?M:x,emissiveIntensity:.16})),D=new Ke(u,a),k=new Ke(d,a);k.position.set(0,-2.9,-2.5);const L=new vt({color:16773840,map:o.map,roughness:.1,emissive:16771512,emissiveIntensity:5}),C=new Ke(new zt(.58,18,12),L);C.position.set(0,-3.5,2.65);const V=new D2(new Ty({map:g,color:16769704,transparent:!0,opacity:0,blending:un,depthWrite:!1,fog:!1}));V.position.set(0,-3.7,3.4),V.scale.setScalar(5.5),R.add(V,T,D,k,C,new Ke(p,y)),T.castShadow=!0,D.castShadow=!0,R.scale.setScalar(S),R.visible=!1;const O=ph(new en({map:f,color:16773320,transparent:!0,opacity:.2,blending:un,depthWrite:!1,fog:!1}),1.5,14),P=new Ke(v,O);P.renderOrder=4,P.visible=!1,P.frustumCulled=!1,t.add(R,P),this.ships.push({boss:_,size:S,state:"away",group:R,screw:k,lens:C,lensMaterial:L,halo:V,cone:P,coneMaterial:O,position:new G(0,200,0),velocity:new G,lamp:new G,aim:new G,facing:0,phase:w*2.1,hearts:0,lock:0,locked:!1,dark:0,reload:0,shed:0,jolt:0})}const E=new rt().add(new Ne(.16,.16,.8,12).rotateX(Math.PI/2),13059132).add(new Ne(.17,.17,.12,12).rotateX(Math.PI/2),15785902,{z:.1}).add(new mi(.2,.42,12).rotateX(Math.PI/2),14067280,{z:.6}).add(new It(.62,.04,.26),15785902,{z:-.36}).add(new It(.04,.62,.26),15785902,{z:-.36}).build();for(let w=0;w<HA;w+=1){const _=new Ke(E,a);_.visible=!1,t.add(_),this.rockets.push({mesh:_,velocity:new G,live:!1,age:0,speed:14})}t.add(this.light,this.light.target)}reset(){for(const e of this.ships)e.state="away",e.lock=0,e.locked=!1,e.dark=0;for(const e of this.rockets)e.live=!1,e.mesh.visible=!1;this.lock=0,this.locked=!1}send(e,t,i){let s=e;for(const r of this.ships){if(s<=0)return;if(r.boss!==t||r.state!=="away")continue;s-=1;const o=r.phase*1.9;r.state="hunting",r.position.set(i.x+Math.cos(o)*120,i.y+42,i.z+Math.sin(o)*120),r.velocity.set(0,0,0),r.facing=Math.atan2(i.x-r.position.x,i.z-r.position.z),r.aim.copy(i),r.hearts=t?4:2,r.lock=0,r.locked=!1,r.dark=0,r.reload=2,r.shed=7}}dismiss(){for(const e of this.ships)e.state==="hunting"&&(e.state="leaving",e.lock=0,e.locked=!1)}get boss(){const e=this.ships[wf];return e.state==="hunting"?e:null}drone(e){let t=0;for(const i of this.ships)i.state!=="away"&&(t=Math.max(t,1-i.position.distanceTo(e)/(i.boss?110:70)));return t}get flying(){let e=0;for(const t of this.ships)t.state==="hunting"&&(e+=1);return e}inSight(e,t,i,s){let r=null;for(const o of this.ships){if(o.state!=="hunting"||o.dark>0)continue;const a=Jy(e,t,o.lamp,1.5+o.size*.6,i,s);a<(r?r.distance:1/0)&&this.plan.clear(e,o.lamp,!1)&&(r={ship:o,distance:a})}return r}strike(e){return e.hearts-=1,e.dark=e.boss?7:5,e.lock=0,e.locked=!1,e.jolt=1,this.particles.burst(e.lamp.x,e.lamp.y,e.lamp.z,40,13,.8,.22,2.6,2,1,-9),e.hearts>0?!1:(e.state="falling",e.velocity.set(e.velocity.x*.5,2,e.velocity.z*.5),!0)}dazzle(e,t,i){let s=0;for(const r of this.ships)r.state==="hunting"&&r.position.distanceTo(e)<t&&(r.dark=Math.max(r.dark,i),r.lock=0,r.locked=!1,s+=1);return s}douse(e,t){let i=0;for(const s of this.rockets)s.live&&s.mesh.position.distanceTo(e)<t&&(s.live=!1,s.mesh.visible=!1,i+=1,this.particles.burst(s.mesh.position.x,s.mesh.position.y,s.mesh.position.z,16,6,.5,.2,1.6,1.4,1,-4));return i}launch(e,t,i,s){const r=this.rockets.find(o=>!o.live);r&&(r.live=!0,r.age=0,r.speed=(e.boss?14.5:13)*Math.sqrt(s),r.mesh.visible=!0,r.mesh.position.copy(e.lamp),this.way.copy(t).sub(e.lamp).normalize(),r.velocity.set(this.way.x-this.way.z*i,this.way.y+.25,this.way.z+this.way.x*i).normalize().multiplyScalar(r.speed))}update(e,t,i,s,r,o,a,l){this.lock=0,this.locked=!1;let c=null,h=1/0;for(const u of this.ships){if(u.group.visible=u.state!=="away",u.cone.visible=!1,u.state==="away")continue;if(u.jolt=Math.max(0,u.jolt-e*1.6),u.screw.rotation.z+=e*18,u.state==="falling"){this.fall(u,e,l);continue}const d=u.boss||!i?s:i,m=u.boss?27:23,p=t*(u.boss?.2:.15)+u.phase;if(this.want.set(d.x+Math.cos(p)*m,d.y+(u.boss?19:17),d.z+Math.sin(p)*m),this.want.y=Math.max(this.want.y,this.plan.floor(u.position.x,u.position.z,400,6*u.size,0)+8*u.size),u.state==="leaving"&&(this.want.set(u.position.x+Math.cos(u.phase)*60,u.position.y+40,u.position.z+Math.sin(u.phase)*60),u.position.y>190)){u.state="away";continue}this.way.copy(this.want).sub(u.position);const y=this.way.length(),v=u.state==="leaving"?22:y>70?24:7.5*r;if(this.way.multiplyScalar(Math.min(v,y)/Math.max(.01,y)),u.velocity.lerp(this.way,Math.min(1,e*.9)),u.position.addScaledVector(u.velocity,e),Math.hypot(u.velocity.x,u.velocity.z)>.6){let w=Math.atan2(u.velocity.x,u.velocity.z)-u.facing;for(;w>Math.PI;)w-=Math.PI*2;for(;w<-Math.PI;)w+=Math.PI*2;u.facing+=w*Math.min(1,e*1.1)}u.group.position.copy(u.position),u.group.position.y+=Math.sin(t*.9+u.phase)*.4,u.group.rotation.set(Math.sin(t*.7+u.phase)*.04+u.jolt*.3,u.facing,Math.sin(t*.5)*.05+Math.sin(u.jolt*14)*u.jolt*.22,"YXZ"),u.group.updateMatrixWorld(!0),u.lens.getWorldPosition(u.lamp),u.dark=Math.max(0,u.dark-e);const f=u.dark<=0&&u.state==="hunting";if(u.lensMaterial.emissiveIntensity+=((f?u.locked?8:5:.05)-u.lensMaterial.emissiveIntensity)*Math.min(1,e*9),u.halo.material.opacity=Math.min(.6,u.lensMaterial.emissiveIntensity*.1),u.lensMaterial.emissive.setHex(u.locked?16747100:16771512),!f){u.dark>0&&Math.random()<e*22&&this.particles.emit({x:u.lamp.x,y:u.lamp.y,z:u.lamp.z,vx:(Math.random()-.5)*3,vy:.5,vz:(Math.random()-.5)*3,life:.8,size:.16,r:2.2,g:1.4,b:.6,lift:-7});continue}const g=u.locked?.4:13;i?this.want.set(i.x+Math.sin(t*.62+u.phase)*g,i.y-1,i.z+Math.cos(t*.47+u.phase*2)*g):this.want.set(d.x+Math.sin(t*.3+u.phase)*40,20,d.z+Math.cos(t*.23+u.phase)*40),this.way.copy(this.want).sub(u.aim);const x=(u.locked?12.5:9.5)*r*e,M=this.way.length();if(M>60?u.aim.copy(this.want):M>.01&&u.aim.addScaledVector(this.way,Math.min(1,x/M)),this.beam.copy(u.aim).sub(u.lamp).normalize(),u.cone.visible=!0,u.cone.position.copy(u.lamp),u.cone.quaternion.setFromUnitVectors(this.forward,this.beam),u.coneMaterial.opacity=u.locked?.46:.38+u.lock*.08,u.coneMaterial.color.setHex(u.locked?16749672:16773320),i){this.way.copy(i).sub(u.lamp);const w=this.way.length(),_=w<VA&&this.way.dot(this.beam)>Math.cos(Ef*1.05)*w&&this.plan.clear(u.lamp,i,!0);if(u.lock=Math.max(0,Math.min(1,u.lock+(_?e/o:-e/(u.locked?1.9:1.1)))),!u.locked&&u.lock>=1&&(u.locked=!0,u.reload=Math.min(u.reload,.7),l==null||l.spotted(u)),u.locked&&u.lock<=0&&(u.locked=!1),u.reload-=e,u.locked&&_&&u.reload<=0){u.reload=(u.boss?4.5:3.6)/r;for(const S of this.ships)S!==u&&(S.reload=Math.max(S.reload,1.9/r));for(const S of u.boss?[-.8,.8]:[Math.sin(t*9)*.5])this.launch(u,i,S,r);l==null||l.fired(u.lamp)}u.boss&&(u.shed-=e,u.shed<=0&&(u.shed=9/r,l==null||l.shed(u.position))),this.lock=Math.max(this.lock,u.lock),u.locked&&(this.locked=!0)}const E=u.position.distanceTo(a);E<h&&(h=E,c=u)}c?(this.light.position.copy(c.lamp),this.light.target.position.copy(c.aim),this.light.target.updateMatrixWorld(),this.light.color.setHex(c.locked?16754812:16773320),this.light.intensity=c.locked?190:170):this.light.intensity=0;for(const u of this.rockets){if(!u.live)continue;u.age+=e;const d=u.mesh.position;i&&u.age>.35&&u.age<4.2&&(this.way.copy(i).sub(d).normalize().multiplyScalar(u.speed),u.velocity.lerp(this.way,Math.min(1,e*1.9)).setLength(u.speed)),d.addScaledVector(u.velocity,e),this.want.copy(d).add(u.velocity),u.mesh.lookAt(this.want);for(let p=0;p<2;p+=1)this.particles.emit({x:d.x,y:d.y,z:d.z,vx:(Math.random()-.5)*1.5,vy:(Math.random()-.5)*1.5,vz:(Math.random()-.5)*1.5,life:.5,size:.26,r:2.2,g:1.1,b:.35,lift:-2});!(this.plan.floor(d.x,d.z,400,0,0)>d.y)&&u.age<6&&!(i&&d.distanceTo(i)<1.3)&&d.y>1||(u.live=!1,u.mesh.visible=!1,this.particles.burst(d.x,d.y,d.z,34,11,.8,.26,2.4,1.2,.5,-6),this.particles.burst(d.x,d.y,d.z,14,5,1.1,1.3,.14,.34,.18,0),l==null||l.boomed(d))}}fall(e,t,i){e.velocity.y-=(e.boss?5:9)*t,e.position.addScaledVector(e.velocity,t),e.facing+=t*1.6,e.group.position.copy(e.position),e.group.rotation.set(Math.min(.9,-e.velocity.y*.05),e.facing,Math.sin(e.facing*2)*.3,"YXZ"),e.lensMaterial.emissiveIntensity=.05,e.halo.material.opacity=0;for(let s=0;s<4;s+=1){const r=e.size*2;this.particles.emit({x:e.position.x+(Math.random()-.5)*r*2,y:e.position.y+(Math.random()-.5)*r,z:e.position.z+(Math.random()-.5)*r*2,vx:0,vy:3,vz:0,life:.9,size:.9*e.size,r:1.5,g:.6,b:.18})}e.position.y>Math.max(1,this.plan.floor(e.position.x,e.position.z,e.position.y+6,0,0))+e.size*1.5||(e.state="away",e.group.visible=!1,this.particles.burst(e.position.x,e.position.y,e.position.z,120,20,1.5,.5,2.6,1.3,.45,-8),i==null||i.crashed(e))}}const Qy=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,XA=`
varying vec2 vUv;
uniform sampler2D tDiffuse;
uniform float uWeak;
uniform float uRush;
uniform float uTime;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 q = vUv - 0.5;
  float r2 = dot(q, q);
  vec2 part = q * r2 * uRush * 0.009;
  vec3 c = vec3(texture2D(tDiffuse, vUv - part).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + part).b);
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(l), c, 1.12 - uWeak * 0.6);
  c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
  c += vec3(-0.006, 0.004, 0.02) * (1.0 - l) + vec3(0.03, 0.012, -0.018) * l;
  c *= 1.03 - r2 * 0.3;
  c += (hash(vUv * 811.0 + fract(uTime)) - 0.5) * 0.02;
  gl_FragColor = vec4(c, 1.0);
}`,qA=`
varying vec2 vUv;
uniform sampler2D tDiffuse;
bool sound(vec3 c) { return c.r >= 0.0 && c.g >= 0.0 && c.b >= 0.0 && c.r < 1000.0 && c.g < 1000.0 && c.b < 1000.0; }
void main() {
  vec3 c = texture2D(tDiffuse, vUv).rgb;
  if (!sound(c)) {
    vec2 rise = vec2(0.0, 2.0 / float(textureSize(tDiffuse, 0).y));
    vec3 up = texture2D(tDiffuse, vUv + rise).rgb;
    vec3 down = texture2D(tDiffuse, vUv - rise).rgb;
    c = sound(up) ? up : sound(down) ? down : vec3(0.0);
  }
  gl_FragColor = vec4(c, 1.0);
}`;function YA(){return new V0(new Mn({uniforms:{tDiffuse:{value:null}},vertexShader:Qy,fragmentShader:qA,depthTest:!1,depthWrite:!1}),"tDiffuse")}function $A(){const n={tDiffuse:{value:null},uWeak:{value:0},uRush:{value:0},uTime:{value:0}};return{pass:new V0(new Mn({uniforms:n,vertexShader:Qy,fragmentShader:XA,depthTest:!1,depthWrite:!1}),"tDiffuse"),set(t,i,s){n.uWeak.value=t,n.uRush.value=i,n.uTime.value=s}}}const Ic=2854026,Lc=2113871,os=8014382,Sv=14262908,qs=14131786,br=9;function KA(n){const e=Il(n,21),t=new vt({map:e.map,bumpMap:e.bump,bumpScale:.7,roughness:.74,metalness:.05,vertexColors:!0}),i=new vt({map:e.map,bumpMap:e.bump,bumpScale:.15,roughness:.28,metalness:.75,vertexColors:!0}),s=new vt({color:16757844,bumpMap:e.bump,bumpScale:.05,roughness:.1,emissive:16753724,emissiveIntensity:1.5}),r=new vt({map:oA(n),bumpMap:e.bump,bumpScale:.6,roughness:.66,side:mn,emissive:5253148,emissiveIntensity:.55}),o=(K,re=t)=>{const H=new Ke(K,re);return H.castShadow=!0,H.receiveShadow=!0,H},a=new on;a.name="hero";const l=new on;l.position.y=.92,a.add(l);const c=new on;l.add(c),c.add(o(new rt().add(new Ui(.2,.34,6,14),Ic,{y:.32,sx:1.12,sz:.82}).add(new Ne(.21,.27,.22,14),Ic,{y:.02,sz:.85}).add(new dn(.215,.032,6,18),os,{y:.1,rx:Math.PI/2,sy:.85}).add(new It(.05,.42,.03),15784360,{y:.34,z:.168}).add(new It(.075,.5,.36),os,{x:.13,y:.34,rz:.1,sx:.6}).add(new It(.075,.5,.36),os,{x:-.13,y:.34,rz:-.1,sx:.6}).add(new It(.34,.42,.16),Lc,{y:.34,z:-.22}).build())),c.add(o(new rt().add(new Ne(.06,.06,.4,10),qs,{x:.12,y:.34,z:-.33}).add(new Ne(.06,.06,.4,10),qs,{x:-.12,y:.34,z:-.33}).add(new Ne(.1,.1,.08,16),qs,{x:.27,y:.02,rz:Math.PI/2}).add(new zt(.035,8,6),qs,{y:.1,z:.21}).build(),i));const h=new on;h.position.y=.72,c.add(h),h.add(o(new rt().add(new zt(.155,18,14),Sv,{y:.03,sy:1.1}).add(new zt(.175,18,12,0,Math.PI*2,0,Math.PI*.56),os,{y:.06,z:-.012}).add(new zt(.06,10,8),os,{x:.155,y:-.01,sx:.6,sy:1.5}).add(new zt(.06,10,8),os,{x:-.155,y:-.01,sx:.6,sy:1.5}).add(new zt(.03,8,6),13208166,{y:0,z:.16}).add(new Ne(.07,.09,.12,10),Sv,{y:-.14}).add(new dn(.13,.065,8,16),15770938,{y:-.17,rx:Math.PI/2}).build())),h.add(o(new rt().add(new dn(.058,.017,8,18),qs,{x:.066,y:.07,z:.148}).add(new dn(.058,.017,8,18),qs,{x:-.066,y:.07,z:.148}).build(),i));for(const K of[-1,1]){const re=new Ke(new zt(.052,12,8),s);re.scale.z=.4,re.position.set(K*.066,.07,.147),h.add(re)}const u=(K,re,H,Y,B,X)=>{const U=new on;U.position.set(re,H,0),U.add(o(Y));const j=new on;return j.position.y=-X,j.add(o(B)),U.add(j),K.add(U),{top:U,low:j}},d=()=>new rt().add(new Ui(.07,.2,4,10),Ic,{y:-.13}).add(new zt(.09,10,8),Lc,{y:0}).build(),m=()=>new rt().add(new Ui(.058,.18,4,10),Ic,{y:-.12}).add(new Ne(.075,.065,.14,10),os,{y:-.2}).add(new zt(.066,10,8),os,{y:-.3}).build(),p=()=>new rt().add(new Ui(.095,.28,4,10),Lc,{y:-.2}).build(),y=()=>new rt().add(new Ui(.075,.26,4,10),Lc,{y:-.16}).add(new Ne(.1,.088,.26,12),os,{y:-.28}).add(new It(.15,.09,.28),os,{y:-.425,z:.05}).build(),v=u(c,.28,.52,d(),m(),.28),f=u(c,-.28,.52,d(),m(),.28),g=u(l,.11,-.02,p(),y(),.42),x=u(l,-.11,-.02,p(),y(),.42),M=[],E=[];for(const K of[-1,1]){const re=new on;re.name="wing";const H=[],Y=[],B=de=>{const _e=Math.sin(Math.min(1,de[0]/2.6)*Math.PI)*.16;H.push(K*de[0],_e,de[1]),Y.push(de[0]/2.65,(de[1]+1.2)/1.8)},X=de=>[de*2.5,.55-de*.25-de*de*.1],U=de=>[de*2.6,de<.52?-1.15+de/.52*.53:-.62+(de-.52)/.48*.5],j=10;for(let de=0;de<j;de+=1){const _e=de/j,ke=(de+1)/j;for(const Qe of[X(_e),U(_e),X(ke),X(ke),U(_e),U(ke)])B(Qe)}const Me=new Ft;Me.setAttribute("position",new ct(H,3)),Me.setAttribute("uv",new ct(Y,2)),Me.computeVertexNormals(),re.add(o(Me,r));const ve=new rt;ve.add(new Ne(.022,.034,2.45,8),qs,{x:K*1.2,y:.06,z:.42,rz:Math.PI/2,ry:K*.13});for(const de of[.2,.52,.84]){const _e=X(de),ke=U(de),Qe=_e[1]-ke[1];ve.add(new Ne(.014,.014,Qe,6),qs,{x:K*_e[0],y:Math.sin(de*Math.PI)*.16+.02,z:(_e[1]+ke[1])/2,rx:Math.PI/2})}re.add(o(ve.build(),i)),re.position.set(K*.1,.5,-.24),c.add(re);const te=new an;te.position.set(K*2.6,0,-.1),re.add(te),M.push(re),E.push(te)}const w=new Float32Array(br*2*3),_=[],S=new Float32Array(br*2*2);for(let K=0;K<br;K+=1)S[K*4]=0,S[K*4+1]=K*.4,S[K*4+2]=.4,S[K*4+3]=K*.4,K>0&&_.push(K*2-2,K*2-1,K*2,K*2,K*2-1,K*2+1);const R=new Ft,T=new $t(w,3).setUsage(kr);R.setAttribute("position",T),R.setAttribute("uv",new $t(S,2)),R.setIndex(_);const D=new Ke(R,new vt({color:15770938,map:e.map,bumpMap:e.bump,roughness:.8,side:mn,emissive:6960136,emissiveIntensity:.8}));D.frustumCulled=!1,D.castShadow=!0;const k=Array.from({length:br},()=>new G),L=new G,C=new G,V=new G;let O=!0,P=0,W=0,I=0,z=0;const F=(K,re,H)=>K+(re-K)*H;return{group:a,scarf:D,hand(K){return f.low.localToWorld(K.set(0,-.32,0))},wingTip(K,re){return E[K<0?0:1].getWorldPosition(re)},update(K,re,H){const Y=Math.min(1,K*14),B=Math.min(1,K*7),X=H.pose==="glide";P=F(P,X?1:0,Math.min(1,K*11)),W+=K*(4+H.run*9.5);const U=Math.sin(W)*H.run,j=Math.cos(W)*H.run,Me=H.fallen?1.35:X?1.18+H.dive*.75:H.pose==="zip"?.5:H.pose==="air"?.16:H.pose==="crank"?.42:H.run*.24+H.dash*.5;I=F(I,Me,B),z=F(z,H.bank,B),l.rotation.set(I,0,0),l.position.y=H.fallen?F(l.position.y,.25,B):.92+Math.abs(U)*.05+(X?.25:0)+(H.pose==="ground"&&H.run<.1?Math.sin(re*2)*.012:0)-H.crouch*.3,s.emissiveIntensity=1.5+H.flash*9,a.rotation.z=X?-z*.75:-z*.12,h.rotation.x=F(h.rotation.x,X?-.85:-I*.6,Y),c.rotation.y=F(c.rotation.y,H.pose==="ground"?U*.16:0,Y);const ve=(te,de,_e,ke)=>{te.top.rotation.x=F(te.top.rotation.x,de,Y),te.top.rotation.z=F(te.top.rotation.z,_e,Y),te.low.rotation.x=F(te.low.rotation.x,ke,Y)};if(H.flash>.15&&!X)ve(f,-3,-.15,-.05),ve(v,.6,.6,-.5),ve(g,-.35,.16,.3),ve(x,.3,-.16,.2);else if(X)ve(v,-2.5,.75,-.25),ve(f,-2.5,-.75,-.25),ve(g,.12+Math.sin(re*3)*.05,.05,.15),ve(x,.05-Math.sin(re*3)*.05,-.05,.2);else if(H.pose==="zip")ve(f,-2.9,-.1,-.05),ve(v,.5,.35,-.7),ve(g,-.9,.05,1.5),ve(x,.35,-.05,.6);else if(H.pose==="crank"){const te=re*7;ve(f,-1.35+Math.sin(te)*.45,.15,-.5+Math.cos(te)*.4),ve(v,-1.35+Math.sin(te)*.45,-.15,-.5+Math.cos(te)*.4),ve(g,-.75,.12,.6),ve(x,.1,-.12,.35)}else if(H.pose==="air"){const te=H.rising>0?1:0;ve(v,te?-1.2:-.5,.75,-.6),ve(f,te?.4:-.5,-.75,-.6),ve(g,te?-.95:-.35,.05,te?1.25:.55),ve(x,te?.25:.1,-.05,.55)}else{const te=1-H.run;ve(v,-U*1.05+te*Math.sin(re*2)*.04,.12,-.35-H.run*.85),ve(f,U*1.05-te*Math.sin(re*2)*.04,-.12,-.35-H.run*.85),ve(g,U*1-I*.6,.03,.08+Math.max(0,-j)*1.35),ve(x,-U*1-I*.6,-.03,.08+Math.max(0,j)*1.35)}if(M.forEach((te,de)=>{const _e=de===0?-1:1,ke=n.reducedMotion?0:Math.sin(re*17+de)*.018*P;te.scale.set(.09+P*.91,.5+P*.5,.34+P*.66),te.rotation.set(F(-1.35,-1.42,P),0,_e*(ke+P*.13))}),a.updateWorldMatrix(!0,!0),h.localToWorld(L.set(-.05,-.17,-.13)),O||L.distanceToSquared(k[0])>60){for(const te of k)te.copy(L);O=!1}k[0].copy(L);for(let te=1;te<br;te+=1){const de=k[te];de.y-=K*1.6,de.x+=Math.sin(re*5+te*.8)*K*.35,de.z+=Math.cos(re*4.1+te*.9)*K*.25,C.copy(de).sub(k[te-1]);const _e=C.length();_e>.15&&de.copy(k[te-1]).addScaledVector(C,.15/_e)}for(let te=0;te<br;te+=1){C.copy(k[Math.min(br-1,te+1)]).sub(k[Math.max(0,te-1)]),V.set(C.z,0,-C.x),V.lengthSq()<1e-4&&V.set(1,0,0),V.normalize().multiplyScalar(.07+te*.004);const de=k[te];w[te*6]=de.x-V.x,w[te*6+1]=de.y,w[te*6+2]=de.z-V.z,w[te*6+3]=de.x+V.x,w[te*6+4]=de.y+.02,w[te*6+5]=de.z+V.z}T.needsUpdate=!0,R.computeVertexNormals()}}}const wv=10;class ZA{constructor(e,t){this.words=[],this.rings=[],this.shellAge=9,this.shellReach=1,this.light=new k0(16777215,0,60,1.5),this.fade=6,this.next=0,this.calm=e.reducedMotion;const i=new Rl(.7,1,56,4).rotateX(-Math.PI/2),s=i.getAttribute("position"),r=new Float32Array(s.count*3);for(let o=0;o<s.count;o+=1){const a=(Math.hypot(s.getX(o),s.getZ(o))-.7)/.3;r.fill(a<.76?Math.pow(Math.max(0,a)/.75,2):Math.max(0,(1-a)/.25),o*3,o*3+3)}i.setAttribute("color",new $t(r,3));for(let o=0;o<wv;o+=1){const a=new en({color:16777215,vertexColors:!0,transparent:!0,opacity:0,blending:un,depthWrite:!1,side:mn,fog:!1}),l=new Ke(i,a);l.visible=!1,l.renderOrder=6,t.add(l),this.rings.push({mesh:l,material:a,age:9,life:1,from:0,to:1,strength:1})}this.shellMaterial=new en({color:12577279,transparent:!0,opacity:0,blending:un,depthWrite:!1,side:On,fog:!1}),this.shell=new Ke(new z0(1,4),this.shellMaterial),this.haloMaterial=new en({map:aa(e),color:16777215,transparent:!0,opacity:0,blending:un,depthWrite:!1,fog:!1}),this.halo=new Ke(new si(2,2),this.haloMaterial);for(const o of[this.shell,this.halo])o.visible=!1,o.renderOrder=6,t.add(o);t.add(this.light)}glow(e,t,i,s=6){const r=this.calm?i*.4:i;this.light.intensity>r||(this.light.position.copy(e),this.light.color.setHex(t),this.light.intensity=r,this.fade=s)}ring(e,t,i,s=.45,r=1,o=null){const a=this.rings[this.next];this.next=(this.next+1)%wv,a.mesh.position.copy(e),a.mesh.quaternion.identity(),o&&(a.mesh.quaternion.copy(o),a.mesh.rotateX(Math.PI/2)),a.material.color.setHex(t),a.age=0,a.life=s,a.to=i,a.from=i*.15,a.strength=r}flash(e,t){this.shell.position.copy(e),this.halo.position.copy(e),this.shellAge=0,this.shellReach=t,this.light.intensity=0,this.glow(e,13496063,170,5)}say(e,t,i,s,r="good"){this.words.length>5&&this.words.shift();for(const o of this.words)o.age<.3&&Math.hypot(o.x-t,o.y-i,o.z-s)<3&&(i+=1.1);this.words.push({text:e,x:t,y:i,z:s,age:0,tone:r})}clear(){this.words.length=0,this.light.intensity=0,this.shellAge=9;for(const e of this.rings)e.age=9}update(e,t){this.light.intensity*=Math.max(0,1-e*this.fade),this.light.intensity<.05&&(this.light.intensity=0);for(const s of this.rings){s.age+=e;const r=s.age/s.life;s.mesh.visible=r<1,!(r>=1)&&(s.mesh.scale.setScalar(s.from+(s.to-s.from)*(1-(1-r)*(1-r))),s.material.opacity=(1-r)*s.strength*(this.calm?.35:.6))}this.shellAge+=e;const i=this.shellAge/.42;if(this.shell.visible=i<1,this.halo.visible=i<1,i<1){const s=this.shellReach*(.1+.9*(1-(1-i)*(1-i)));this.shell.scale.setScalar(s),this.shellMaterial.opacity=(1-i)*(this.calm?.07:.15),this.halo.scale.setScalar(this.shellReach*.24),this.halo.quaternion.copy(t.quaternion),this.haloMaterial.opacity=(1-i)*(1-i)*(this.calm?.15:.42)}for(const s of this.words)s.age+=e,s.y+=e*1.3;for(;this.words.length>0&&this.words[0].age>1.3;)this.words.shift()}}const bf=7,JA=75;function QA(n,e,t){const i=ts(77),s=Il(n,88),r=la(n,89),o={value:0},a=new St,l=new G,c=new gs,h=new Bi(0,0,0,"YXZ"),u=new G(1,1,1),d=new We,m=t.towers.filter(B=>B.kind==="plain"||B.kind==="vent"||B.kind==="start"),p=[],y=n.quality==="low"?7:16;for(let B=0;B<y;B+=1){const X=B===0?t.start:m[Math.floor((B+i()*.8)/y*m.length)%m.length],U=i()*Math.PI*2,j=new G((X.x0+X.x1)/2+Math.cos(U)*6.5,X.top,(X.z0+X.z1)/2+Math.sin(U)*6.5),Me=[];for(let ve=0;ve<bf;ve+=1){const te=new G(j.x+(i()-.5)*4.6,X.top,j.z+(i()-.5)*4.6);Nr(t,te,.4,.4,0),te.y=X.top,Me.push({home:te,facing:i()*Math.PI*2,phase:i()*9,away:new G,pace:.85+i()*.4})}p.push({at:j,birds:Me,up:0})}const v=new rt().add(new zt(.1,10,8),12174548,{y:.15,sz:1.75}).add(new zt(.058,8,6),5203056,{y:.27,z:.15}).add(new mi(.018,.06,5),14723168,{y:.265,z:.22,rx:Math.PI/2}).add(new It(.1,.02,.18),6055542,{y:.15,z:-.22}).add(new Ne(.01,.01,.09,4),13662816,{x:.035,y:.045}).add(new Ne(.01,.01,.09,4),13662816,{x:-.035,y:.045}).build(),f=v.getAttribute("position").count,g=new rt;for(const B of[-1,1])g.add(new It(.42,.012,.2,2,1,1),13950440,{x:B*.29,y:.2,z:-.02}).add(new It(.16,.014,.13),4410716,{x:B*.5,y:.2,z:-.05});const x=g.build(),M=new Ft;for(const B of["position","normal","color"]){const X=new Float32Array((f+x.getAttribute("position").count)*3);X.set(v.getAttribute(B).array,0),X.set(x.getAttribute(B).array,f*3),M.setAttribute(B,new $t(X,3))}const E=M.getAttribute("position").count,w=new Float32Array(E*2),_=new Float32Array(E);for(let B=0;B<E;B+=1)w[B*2]=M.getAttribute("position").getX(B)*2,w[B*2+1]=M.getAttribute("position").getZ(B)*2,_[B]=B>=f?1:0;M.setAttribute("uv",new $t(w,2)),M.setAttribute("aWing",new $t(_,1));const S=new ku(new Float32Array(p.length*bf*2),2).setUsage(kr);M.setAttribute("aBeat",S);const R=new vt({map:s.map,bumpMap:s.bump,bumpScale:.3,roughness:.62,vertexColors:!0});R.onBeforeCompile=B=>{B.vertexShader=`attribute float aWing;
attribute vec2 aBeat;
${B.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  if (aWing > 0.5) {
    float side = sign(position.x);
    float out0 = abs(position.x) - 0.08;
    transformed.x = side * (0.08 + out0 * mix(0.06, cos(aBeat.y), aBeat.x));
    transformed.y += out0 * sin(aBeat.y) * aBeat.x - (1.0 - aBeat.x) * 0.02;
    transformed.z -= out0 * (1.0 - aBeat.x) * 0.45;
  }`)},R.customProgramCacheKey=()=>"pigeon";const T=new Ds(M,R,p.length*bf);T.frustumCulled=!1,T.receiveShadow=!0,e.add(T);const D=new rt,k=new rt,L=[15261642,4165516,14182730,15261642,14723144,9071252,13161688];for(const B of m){if(B.kind!=="plain"||B.seed%3!==0||B.fuse>=0)continue;const X=B.z0+(B.z1-B.z0)*(.3+B.seed%5*.08),U=B.x0+1.4,j=8.5;for(const Me of[U,U+j])k.box(5851199,Me,B.top,X,.13,2.7,.13,1).box(5851199,Me,B.top+2.5,X,.12,.1,1.5,1);for(const Me of[-.6,.6]){k.add(new Ne(.018,.018,j,4),14208952,{x:U+j/2,y:B.top+2.6,z:X+Me,rz:Math.PI/2});let ve=U+.5;for(let te=0;ve<U+j-1.4;te+=1){const de=.7+(B.seed>>te%8)%4*.22,_e=.9+(B.seed>>te%6)%3*.35;D.add(new si(de,_e,3,5),L[(B.seed+te*3+(Me>0?2:0))%L.length],{x:ve+de/2,y:B.top+2.6-_e/2,z:X+Me}),ve+=de+.22}}}const C=new Ke(k.build(),new vt({map:r.map,bumpMap:r.bump,bumpScale:.6,roughness:.8,vertexColors:!0}));C.castShadow=!0;const V=new vt({map:s.map,bumpMap:s.bump,bumpScale:.6,roughness:.86,side:mn,vertexColors:!0});V.onBeforeCompile=B=>{B.uniforms.uTime=o,B.vertexShader=`uniform float uTime;
${B.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
  float hang = 1.0 - uv.y;
  float gust = sin(uTime * 1.3 + position.x * 0.35 + position.z * 0.2) * 0.5 + 0.7;
  transformed.z += hang * (0.34 * gust + sin(uTime * 5.2 + position.x * 2.6) * 0.1);
  transformed.y += hang * hang * 0.1 * gust;`)},V.customProgramCacheKey=()=>"linen";const O=new Ke(D.build(),V);O.castShadow=!0,O.receiveShadow=!0,e.add(C,O);const P=[],W=n.quality==="low"?26:72,I=yi/2*Si+30;for(let B=0;B<W;B+=1){const X=B%3!==0,U=i()<.5?-1:1,j=Math.floor((B+i())/W*(us-1)),Me=Bu(j),ve=Array.from({length:us},(ke,Qe)=>Qe).filter(ke=>Bu(ke)===Me),te=X?-I:Ji(ve[ve.length-1])-Si/2+4,de=X?I:Ji(ve[0])+Si/2-4,_e=X?Ji(j)-Si/2+U*2.6:Ky(Math.floor(i()*(yi-1)))+Si/2-U*2.6;P.push({along:X,line:_e,from:te,to:de,place:te+i()*(de-te),pace:8+i()*6,way:U,district:Me,on:0})}const z=new rt().box(16777215,0,.45,0,1.9,.62,4.5,2).box(15132390,0,1.05,-.25,1.6,.58,2.2,2).add(new Ne(.95,.95,1.5,12,1,!1,0,Math.PI),16053492,{y:.95,z:1.35,rx:-Math.PI/2,rz:0,sy:1,sx:.9,sz:.35}).box(1712168,0,1.12,-.25,1.64,.36,2.24,2).box(2763826,0,.35,2.3,1.9,.24,.2,2).box(2763826,0,.35,-2.3,1.9,.24,.2,2);for(const B of[-.86,.86])for(const X of[-1.45,1.45])z.add(new Ne(.4,.4,.26,12),1381914,{x:B,y:.4,z:X,rz:Math.PI/2});const F=new Ds(z.build(),new vt({map:r.map,bumpMap:r.bump,bumpScale:.1,roughness:.3,metalness:.55,vertexColors:!0}),W),K=[9187120,2050652,3817288,12886618,3103304,6969976,12106944];for(let B=0;B<W;B+=1)F.setColorAt(B,d.setHex(K[B%K.length]));const re=new Ds(new si(1,1).rotateX(-Math.PI/2),new en({map:aa(n),transparent:!0,blending:un,depthWrite:!1,fog:!1}),W*2);for(const B of[F,re])B.frustumCulled=!1,e.add(B);re.renderOrder=1;const H={reset(){for(const B of p)B.up=0;for(const B of P)B.on=0},startle(B,X){for(const U of p)U.up<=0&&U.at.distanceTo(B)<X&&Y(U,B)},update(B,X,U,j,Me){o.value=X;let ve=0;for(const te of p){const de=te.at.distanceTo(U);if(te.up<=0&&de<7.5&&Me&&(Y(te,U),Me(te.at)),te.up>0&&(te.up+=B,te.up>11&&de>45&&(te.up=0)),!(de>JA))for(const _e of te.birds){const ke=te.up;if(ke>0){const Qe=Math.min(1,ke*.5),Ze=ke*.9*_e.pace+_e.phase,ut=7+ke*2.4,wt=Math.min(1,ke*.7);l.set(_e.home.x+_e.away.x*wt*9+Math.sin(Ze)*ut*Qe*.7,_e.home.y+Math.min(26,ke*5.5*_e.pace)+Math.sin(X*2+_e.phase)*.5,_e.home.z+_e.away.z*wt*9+Math.cos(Ze)*ut*Qe*.7),h.set(-.25+Qe*.15,Ze+Math.PI/2,-.3*Qe),u.setScalar(ke>9?Math.max(.001,1-(ke-9)*.5)*1.25:1.25),S.setXY(ve,Math.min(1,ke*6),Math.sin(X*21*_e.pace+_e.phase)*.95)}else{const Qe=Math.sin(X*.7+_e.phase*3),Ze=Math.max(0,Math.sin(X*5+_e.phase*2))*(Qe>.35?.7:0);l.set(_e.home.x+Math.sin(X*.23+_e.phase)*.35,_e.home.y,_e.home.z+Math.cos(X*.19+_e.phase)*.35),h.set(Ze,_e.facing+Math.sin(X*.4+_e.phase)*.9,0),u.setScalar(1.25),S.setXY(ve,0,0)}T.setMatrixAt(ve,a.compose(l,c.setFromEuler(h),u)),ve+=1}}T.count=ve,S.needsUpdate=!0,T.instanceMatrix.needsUpdate=!0,P.forEach((te,de)=>{const _e=j[te.district]>.25?1:0;te.on+=(_e-te.on)*Math.min(1,B*.8),te.place+=te.way*te.pace*te.on*B,te.place>te.to?te.place=te.from:te.place<te.from&&(te.place=te.to);const ke=te.along?te.way>0?Math.PI/2:-Math.PI/2:te.way>0?0:Math.PI,Qe=Math.min(1,Math.min(te.place-te.from,te.to-te.place)/6),Ze=te.along?te.place:te.line,ut=te.along?te.line:te.place;c.setFromEuler(h.set(0,ke,0)),F.setMatrixAt(de,a.compose(l.set(Ze,0,ut),c,u.setScalar(Math.max(.001,Qe))));const wt=Math.sin(ke),nt=Math.cos(ke);re.setMatrixAt(de*2,a.compose(l.set(Ze+wt*6.4,.25,ut+nt*6.4),c,u.set(5.4,1,9.5))),re.setMatrixAt(de*2+1,a.compose(l.set(Ze-wt*2.9,.8,ut-nt*2.9),c,u.set(3.2,1,3.4)));const At=te.on<.5&&de%4===0&&(n.reducedMotion||Math.sin(X*5+de)>0)?.5:0;re.setColorAt(de*2,d.setRGB(1.5*te.on*Qe,1.25*te.on*Qe,.8*te.on*Qe)),re.setColorAt(de*2+1,d.setRGB((1.6*te.on+At)*Qe,(.12*te.on+At*.45)*Qe,.06*te.on*Qe))}),u.setScalar(1),F.instanceMatrix.needsUpdate=!0,re.instanceMatrix.needsUpdate=!0,re.instanceColor&&(re.instanceColor.needsUpdate=!0)}},Y=(B,X)=>{B.up=.001;for(const U of B.birds)U.away.set(U.home.x-X.x,0,U.home.z-X.z),U.away.lengthSq()<.01&&U.away.set(1,0,0),U.away.normalize()};return H}function jA(n,e,t){const i=la(n,71),s=new vt({map:i.map,bumpMap:i.bump,bumpScale:.9,roughness:.42,metalness:.45,vertexColors:!0}),r=dh(n),o=aa(n),a=new We(16738874),l=new We(16764538),c=(P,W,I,z=9)=>{const F=ph(new en({map:r,transparent:!0,opacity:I,blending:un,depthWrite:!1,side:mn,fog:!1}),1.8,z),K=new Ne(P*2.4,P,W,20,1,!0).translate(0,W/2,0),re=K.getAttribute("uv");for(let Y=0;Y<re.count;Y+=1)re.setY(Y,1-re.getY(Y));const H=new Ke(K,F);return H.renderOrder=3,{mesh:H,material:F}},h=new rt;h.box(3112312,0,.35,0,4,1.7,2.3,2),h.box(2306106,0,0,0,4.6,.38,3,2);for(let P=0;P<6;P+=1)h.box(2449244,-1.6+P*.64,.5,0,.12,1.4,2.5,1);h.add(new Ne(.62,.62,2.6,18),12155199,{x:-.7,y:2.3,rz:Math.PI/2});for(let P=0;P<5;P+=1)h.add(new dn(.66,.07,8,20),14721884,{x:-1.7+P*.5,y:2.3,ry:Math.PI/2});h.add(new Ne(.14,.2,2.6,10),3818573,{x:1.5,y:3.2,z:-.7}),h.add(new Ne(.14,.2,2.2,10),3818573,{x:1,y:3,z:-.7});for(const P of[-.5,0,.5]){h.add(new Ne(.09,.09,1.1,8),15327952,{x:1.35,y:2.55,z:P+.35});for(const W of[2.3,2.55,2.8])h.add(new dn(.13,.05,6,12),15327952,{x:1.35,y:W,z:P+.35,rx:Math.PI/2})}h.box(15261640,1.1,.9,1.16,1.1,.8,.08,2);const u=h.build(),d=new rt;d.add(new dn(.82,.15,10,28),14263361);for(let P=0;P<4;P+=1)d.box(14263361,0,-.78,0,.12,1.56,.1,1,0).add(new It(1.56,.12,.1),14263361);d.add(new Ne(.2,.2,.34,12),3818573,{rx:Math.PI/2});const m=d.build(),p=t.generators.map(P=>{const W=new on;W.position.set(P.x,P.top,P.z);const I=new Ke(u,s);I.castShadow=!0,I.receiveShadow=!0;const z=new Ke(m,s);z.position.set(-1.1,1.25,1.42),z.castShadow=!0;const F=new vt({color:5581340,map:i.map,roughness:.3,emissive:16734768,emissiveIntensity:2}),K=new Ke(new zt(.3,16,12),F);K.position.set(-.7,3.2,0);const re=c(.55,120,.3);re.mesh.position.y=3,re.material.color.copy(a),W.add(I,z,K,re.mesh),e.add(W);let H=0;const Y={x:P.x,y:P.top,z:P.z,running:!1,charge:0,wanted:!1,beam:1,update(B,X,U){const j=Y.running?9:Y.charge*7;H+=(j-H)*Math.min(1,B*2.5),z.rotation.z-=H*B,I.position.x=n.reducedMotion?0:Math.sin(X*47)*.012*H*.2;const Me=n.reducedMotion?.7:.55+.45*Math.sin(X*3.2);F.emissive.copy(Y.running?l:a),F.emissiveIntensity=Y.running?3.4:Y.wanted?1+Me*1.8+Y.charge*2:.35,re.material.color.copy(Y.running?l:a),re.material.opacity=Y.beam*(Y.running?.2:Y.wanted?.2+Me*.2:.05),Y.running&&Math.random()<B*14&&U.emit({x:P.x+1.4,y:P.top+4.6,z:P.z-.7,vx:(Math.random()-.5)*.7,vy:2.4,vz:(Math.random()-.5)*.7,life:1.7,size:.9,r:.16,g:.15,b:.14,lift:.4})}};return Y}),{lamp:y}=t,v=new on;v.position.set(y.x,y.top,y.z);const f=new rt;f.add(new Ne(1.5,1.7,.7,24),3424845,{y:.35}),f.add(new Ne(.9,1.1,.9,20),12618309,{y:1.1});for(const P of[-1,1])f.box(3424845,P*1.65,1.2,0,.32,2.5,.7,1);f.box(3424845,0,1.2,0,3.6,.3,.7,1);const g=new Ke(f.build(),s),x=new rt;x.add(new Ne(1.5,1.2,1.7,28),12618309),x.add(new dn(1.5,.14,10,32),15325614,{y:.85,rx:Math.PI/2}),x.add(new zt(1.2,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2),9068339,{y:-.85});for(let P=0;P<6;P+=1)x.add(new It(.1,1.6,.14),15325614,{x:Math.cos(P/6*Math.PI*2)*1.42,z:Math.sin(P/6*Math.PI*2)*1.42,ry:-(P/6)*Math.PI*2});const M=new Ke(x.build(),s);M.position.y=3.1,M.rotation.x=1.39;const E=uA(n),w=new vt({color:11847890,map:E,bumpMap:E,bumpScale:1.2,emissiveMap:E,roughness:.12,metalness:.2,emissive:16766346,emissiveIntensity:.05}),_=new Ke(new Ne(1.4,1.4,.12,28),w);_.position.y=.84,M.add(_);const S=c(1.35,260,0,90);S.material.color.copy(l),M.add(S.mesh),g.castShadow=!0,M.castShadow=!0,v.add(g,M),e.add(v);const R=new en({map:fA(n),transparent:!0,opacity:0,blending:un,depthWrite:!1,fog:!1}),T=new Ke(new si(116,116),R);T.position.set(y.x,y.top+132,y.z+188),T.renderOrder=2,e.add(T);const D=new en({map:o,color:16764538,transparent:!0,opacity:0,blending:un,depthWrite:!1}),k=new Ke(new _r(6,40).rotateX(-Math.PI/2),D);k.position.set(y.x,y.top+.08,y.z),e.add(k);const L=new k0(16747082,0,30,1.6);e.add(L);let C="off",V=0;const O={x:y.x,y:y.top,z:y.z,charge:0};return{generators:p,lamp:O,setLamp(P){C=P},reset(){C="off",V=0,O.charge=0;for(const P of p)P.running=!1,P.charge=0,P.wanted=!1},update(P,W,I,z){let F=1/0;for(const re of p){const H=Math.hypot(re.x-I.x,re.z-I.z);re.beam=Math.max(.2,Math.min(1,(H-8)/40)),re.update(P,W,z),H<F&&(F=H,L.position.set(re.x-.7,re.y+5.4,re.z+3.4),L.color.copy(re.running?l:a),L.intensity=re.running?70:32+re.charge*40)}Math.hypot(y.x-I.x,y.z-I.z)<F&&(L.position.set(y.x,y.top+6.5,y.z+4),L.color.copy(l),L.intensity=20+V*70);const K=C==="burning"?1:C==="ready"?.2+O.charge*.2:0;V+=(K-V)*Math.min(1,P*(C==="burning"?1.6:1)),S.material.opacity=V*.4*(C==="burning"?1:O.charge*.6),w.emissiveIntensity=.05+V*(C==="burning"?1.9:3),M.rotation.x=.97+(1-O.charge)*.42,M.rotation.y=n.reducedMotion?0:Math.sin(W*9)*.012*O.charge,R.opacity=C==="burning"?Math.max(0,V-.35)*1.9:0,T.lookAt(I.x,I.y,I.z),D.opacity=C==="off"?0:.35+(n.reducedMotion?0:.15*Math.sin(W*3))}}}function Af(n,e,t){return n?{l:n.left,t:n.top,r:n.right,b:n.bottom}:{l:e,t,r:e,b:t}}let Ev=null,Dc=null;function eR(n){if(Dc&&n===Ev)return Dc;const{width:e,height:t,inset:i,free:s}=n,r=e-i.right,o=Af(n.objective,i.left,i.top),a=Af(n.pause,r,i.top),l=Af(n.actions,r,t-i.bottom);let c=r;for(const u of[n.pause,n.counters])u&&u.top+u.bottom<t&&u.left>o.r&&(c=Math.min(c,u.left));const h=n.shape==="upright";return Ev=n,Dc={shape:h?"upright":n.shape==="short"?"side":"wide",touch:n.touch,objective:o,pause:a,buttons:l,clear:{l:s.left+(h?12:20),t:s.top+8,r:s.right-(s.right<r?8:12),b:s.bottom-8},slot:{l:o.r+8,t:i.top+8,r:c-8,b:Math.max(i.top+8,s.top)},tight:!h&&n.shape==="short"&&s.bottom-s.top<150},Dc}const Vt=new G,Rf=new G,Cf="600 12px system-ui, -apple-system, Segoe UI, sans-serif",Tv="700 17px system-ui, -apple-system, Segoe UI, sans-serif",Ys=[];function bv(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function tR(n,e,t){const i=n.getContext("2d");if(!i)return;const s=n.width,r=n.height;i.clearRect(0,0,s,r);const o=i.createRadialGradient(s/2,r/2,Math.min(s,r)*.35,s/2,r/2,Math.hypot(s,r)*.56);o.addColorStop(0,"rgba(0, 0, 0, 0)"),o.addColorStop(1,"rgba(0, 0, 0, 0.5)"),i.fillStyle=o,i.fillRect(0,0,s,r);const a=Math.max(0,.55-t.health)/.55,l=t.reducedMotion?.8:.7+.3*Math.sin(t.time*5),c=Math.min(.75,a*.4*l+(t.reducedMotion?0:t.hurt*.5));if(c>.01){const L=i.createRadialGradient(s/2,r/2,Math.min(s,r)*.3,s/2,r/2,Math.hypot(s,r)*.55);L.addColorStop(0,"rgba(190, 30, 20, 0)"),L.addColorStop(1,`rgba(190, 30, 20, ${c.toFixed(3)})`),i.fillStyle=L,i.fillRect(0,0,s,r)}if(t.gassed>.01){const L=i.createRadialGradient(s/2,r/2,Math.min(s,r)*.15,s/2,r/2,Math.hypot(s,r)*.55);L.addColorStop(0,"rgba(70, 170, 90, 0)"),L.addColorStop(1,`rgba(60, 150, 80, ${(t.gassed*.6).toFixed(3)})`),i.fillStyle=L,i.fillRect(0,0,s,r)}t.flash>.01&&!t.reducedMotion&&(i.fillStyle=`rgba(214, 240, 255, ${(t.flash*t.flash*.14).toFixed(3)})`,i.fillRect(0,0,s,r));const h=t.camera;h.getWorldDirection(Rf);const u=Math.atan2(Rf.x,-Rf.z),d=eR(e),m=d.shape!=="wide";let p=Math.min(360,s*.5),y=s/2,v=18,f=0,g=s,x=0,M=r;if(m){const L=d.slot.r-d.slot.l;d.shape==="side"&&L>=150?(p=Math.min(360,L),y=(d.slot.l+d.slot.r)/2,v=d.slot.t+10,x=d.clear.t):(p=Math.min(360,d.clear.r-d.clear.l),y=(d.clear.l+d.clear.r)/2,v=d.clear.t+10,x=v+24),g=d.shape==="side"?d.clear.r:s,M=Math.max(x+60,d.clear.b)}if(!m&&e.objective){const L=(s/2-e.objective.right-14)*2;L>=200?p=Math.min(p,L):v=e.objective.bottom+20}i.font=Cf,i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(8, 12, 20, 0.45)",i.fillRect(y-p/2,v-10,p,20);const E=Math.PI*.6,w=L=>{let C=L-u;for(;C>Math.PI;)C-=Math.PI*2;for(;C<-Math.PI;)C+=Math.PI*2;return Math.abs(C)>E?null:y+C/E*(p/2-8)},_=[["N",0],["E",Math.PI/2],["S",Math.PI],["W",-Math.PI/2]];for(const[L,C]of _){const V=w(C);V!==null&&(i.fillStyle=L==="N"?"rgba(255, 230, 190, 0.95)":"rgba(210, 220, 240, 0.6)",i.fillText(L,V,v))}for(let L=0;L<8;L+=1){const C=w(L/8*Math.PI*2+Math.PI/8);C!==null&&(i.fillStyle="rgba(210, 220, 240, 0.3)",i.fillRect(C-.5,v-4,1,8))}i.fillStyle="rgba(255, 230, 190, 0.9)",i.beginPath(),i.moveTo(y,v+15),i.lineTo(y-5,v+21),i.lineTo(y+5,v+21),i.closePath(),i.fill();const S=m?34:46;Ys.length=0;const R=Math.tan(h.fov*Math.PI/360);if(m)for(const L of t.markers){if(L.quiet||Math.hypot(L.x-t.playerX,L.z-t.playerZ)<6||(Vt.set(L.x,L.y,L.z).applyMatrix4(h.matrixWorldInverse),Vt.z>=-.1))continue;const C=s/2+Vt.x/(-Vt.z*R*h.aspect)*(s/2),V=r/2-Vt.y/(-Vt.z*R)*(r/2);C>f+S&&C<g-S&&V>x+12&&V<M-26&&Ys.push(C,V+9,24,16)}const T=(L,C,V,O)=>{for(let P=0;P<Ys.length;P+=4)if(Math.abs(Ys[P]-L)<Ys[P+2]+V&&Math.abs(Ys[P+1]-C)<Ys[P+3]+O)return!0;return!1};for(const L of t.markers){const C=Math.hypot(L.x-t.playerX,L.z-t.playerZ),V=Math.atan2(L.x-h.position.x,-(L.z-h.position.z)),O=w(V);i.fillStyle=L.color,O!==null&&(i.beginPath(),i.arc(O,v+6,3,0,Math.PI*2),i.fill()),Vt.set(L.x,L.y,L.z).applyMatrix4(h.matrixWorldInverse);const P=-Vt.z;let W=0,I=0,z=!1;if(P>.1&&(W=s/2+Vt.x/(P*R*h.aspect)*(s/2),I=r/2-Vt.y/(P*R)*(r/2),z=m?W>f+S&&W<g-S&&I>x+12&&I<M-26:W>S&&W<s-S&&I>S+30&&I<r-S),C<6||L.quiet)continue;const F=L.urgent&&!t.reducedMotion?1+.15*Math.sin(t.time*6):1;if(z){const K=6*F;i.globalAlpha=Math.min(1,.35+C/40),i.beginPath(),i.moveTo(W,I-K),i.lineTo(W+K,I),i.lineTo(W,I+K),i.lineTo(W-K,I),i.closePath(),i.fill(),i.fillStyle="rgba(240, 236, 226, 0.9)",i.fillText(`${Math.round(C)} m`,W,I+K+11),i.globalAlpha=1}else{let K=Vt.x,re=-Vt.y;P<=.1&&(re=Math.abs(re)+Math.abs(Vt.z)*.5+.001,Math.abs(K)<.001&&(K=.001));const H=Math.atan2(re,K),Y=m?(g-f)/2-S:s/2-S,B=m?Math.max(20,(M-x)/2-18):r/2-S-10,X=1/Math.max(Math.abs(Math.cos(H))/Y,Math.abs(Math.sin(H))/B);let U=(m?(f+g)/2:s/2)+Math.cos(H)*X,j=m?(x+M)/2+Math.sin(H)*X:Math.min(r-124,r/2+10+Math.sin(H)*X);!m&&d.touch&&U>d.buttons.l-30&&j>d.buttons.t-24&&j<d.buttons.b+24&&(U=d.buttons.l-30);const Me=`${Math.round(C)} m`,ve=U-Math.cos(H)*34,te=-Math.sin(H)*20;let de=!0;if(m){const _e=i.measureText(Me).width/2+3;de=!1;for(let ke=0;ke<28&&!de;ke+=1)for(const Qe of ke===0?[1]:[1,-1]){const Ze=j+Qe*ke*8;if(!(Ze<x+10||Ze>M-10)&&!(T(U,Ze,13,10)||T(ve,Ze+te,_e,9))){j=Ze,de=!0;break}}de&&Ys.push(U,j,13,10,ve,j+te,_e,9)}i.save(),i.translate(U,j),i.rotate(H),i.beginPath(),i.moveTo(11*F,0),i.lineTo(-6,-7*F),i.lineTo(-2,0),i.lineTo(-6,7*F),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(240, 236, 226, 0.85)",de&&i.fillText(Me,ve,j+te)}}if(t.hook){Vt.set(t.hook.x,t.hook.y,t.hook.z).applyMatrix4(h.matrixWorldInverse);const L=-Vt.z;if(L>.1){const C=s/2+Vt.x/(L*R*h.aspect)*(s/2),V=r/2-Vt.y/(L*R)*(r/2);if(C>f+20&&C<g-20&&V>x+14&&V<M-14){const O=t.hook.pop,P=O?15:11;i.lineCap="round";for(const W of[!0,!1]){if(i.lineWidth=W?5:2.4,i.strokeStyle=W?"rgba(6, 12, 20, 0.6)":O?"rgba(255, 138, 120, 1)":"rgba(122, 240, 220, 1)",i.beginPath(),O)for(let I=0;I<4;I+=1){const z=I*Math.PI/2+.35;i.moveTo(C+Math.cos(z)*P,V+Math.sin(z)*P),i.arc(C,V,P,z,z+.87)}else for(const I of[-1,1])for(const z of[-1,1])i.moveTo(C+I*P,V+z*(P-6)),i.lineTo(C+I*P,V+z*P),i.lineTo(C+I*(P-6),V+z*P);i.stroke()}}}}const D=s/2,k=r/2;if(t.lock>.03){i.lineCap="butt";for(const C of[!0,!1]){i.lineWidth=C?6:3,i.strokeStyle=C?"rgba(6, 12, 20, 0.55)":t.locked?"rgba(255, 138, 120, 1)":"rgba(255, 232, 170, 0.95)",i.beginPath();for(const V of[-1,1]){const O=V<0?Math.PI:0,P=Math.PI/2*t.lock;i.moveTo(D+Math.cos(O-P)*30,k+Math.sin(O-P)*30),i.arc(D,k,30,O-P,O+P)}i.stroke()}}if(t.hurt>.05){const L=Math.atan2(t.hurtX-t.playerX,-(t.hurtZ-t.playerZ))-u-Math.PI/2;i.lineWidth=7,i.lineCap="round",i.strokeStyle=`rgba(255, 96, 78, ${Math.min(1,t.hurt*1.3).toFixed(3)})`,i.beginPath(),i.arc(D,k,Math.min(s,r)*.17,L-.3,L+.3),i.stroke()}i.font=Tv;for(const L of t.words){Vt.set(L.x,L.y,L.z).applyMatrix4(h.matrixWorldInverse);const C=-Vt.z;if(C<.5)continue;const V=i.measureText(L.text).width/2+4,O=Vt.x/(C*R*h.aspect);if(Math.abs(O)>1.1)continue;const P=Math.max(x,e.free.top,v+24)+14,W=Math.min(m?M:r-130,e.free.bottom)-16,I=Math.max(Math.max(f,e.free.left)+V+8,Math.min(Math.min(g,e.free.right)-V-8,s/2+O*(s/2))),z=Math.max(P,Math.min(W,r/2-Vt.y/(C*R)*(r/2)));i.globalAlpha=Math.min(1,L.age*12)*Math.min(1,(1.3-L.age)*3),i.lineWidth=4,i.lineJoin="round",i.strokeStyle="rgba(6, 12, 20, 0.75)",i.strokeText(L.text,I,z),i.fillStyle=L.tone==="good"?"#ffdf9a":"#ffb0a0",i.fillText(L.text,I,z)}if(i.globalAlpha=1,i.font=Cf,t.street>.02){const L=t.reducedMotion?1:.75+.25*Math.sin(t.time*14),C=m?(f+g)/2:s/2,V=Math.min(M-24,m?(x+M)/2+54:r*.64);i.font=Tv;const O=i.measureText(t.streetWords).width/2+14;i.globalAlpha=Math.min(1,t.street*2)*L,i.fillStyle="rgba(120, 22, 16, 0.92)",i.fillRect(C-O,V-16,O*2,32),i.fillStyle="#fff3e2",i.fillText(t.streetWords,C,V+1),i.globalAlpha=1,i.font=Cf}if(t.channel){Vt.set(t.channel.x,t.channel.y,t.channel.z).applyMatrix4(h.matrixWorldInverse);const L=-Vt.z;if(L>.1){const C=s/2+Vt.x/(L*R*h.aspect)*(s/2),V=r/2-Vt.y/(L*R)*(r/2);i.lineWidth=5,i.lineCap="round",i.strokeStyle="rgba(10, 14, 22, 0.6)",i.beginPath(),i.arc(C,V,20,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(255, 198, 104, 0.98)",i.beginPath(),i.arc(C,V,20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,t.channel.progress)),i.stroke()}}}const nR=`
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
}`,iR=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,No=class No{constructor(e){this.count=0,this.geometry=new Ft,this.capacity=e,this.data=new Float32Array(e*No.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new $t(this.positions,3).setUsage(kr)),this.geometry.setAttribute("aColor",new $t(this.colors,4).setUsage(kr)),this.geometry.setAttribute("aSize",new $t(this.sizes,1).setUsage(kr)),this.material=new Mn({vertexShader:nR,fragmentShader:iR,uniforms:{uScale:{value:600}},blending:un,depthWrite:!1,transparent:!0}),this.points=new O2(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*No.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,s,r,o,a,l,c,h,u=0){for(let d=0;d<s;d+=1){const m=Math.random()*Math.PI*2,p=Math.random()*2-1,y=Math.sqrt(1-p*p),v=r*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(m)*y*v,vy:p*v*.6+r*.2,vz:Math.sin(m)*y*v,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:c,b:h,lift:u,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const s=this.data,r=No.STRIDE;let o=0;for(;o<this.count;){const a=o*r;if(s[a+6]-=e,s[a+6]<=0){this.count-=1;const u=this.count*r;if(u!==a)for(let d=0;d<r;d+=1)s[a+d]=s[u+d];continue}const l=Math.max(0,1-s[a+13]*e);s[a+3]*=l,s[a+4]=s[a+4]*l+s[a+12]*e,s[a+5]*=l,s[a]+=s[a+3]*e,s[a+1]+=s[a+4]*e,s[a+2]+=s[a+5]*e;const c=s[a+6]/s[a+7],h=Math.min(1,c*2.5)*Math.min(1,(1-c)*8);this.positions[o*3]=s[a],this.positions[o*3+1]=s[a+1],this.positions[o*3+2]=s[a+2],this.colors[o*4]=s[a+9],this.colors[o*4+1]=s[a+10],this.colors[o*4+2]=s[a+11],this.colors[o*4+3]=h,this.sizes[o]=s[a+8]*(.6+.4*c),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}};No.STRIDE=14;let _p=No;const Hu=9,jy=10.4,sR=25,Mp=42,Sp=14,Av=23,rR=.2,e_=1.5,Pf=.42,Rv=1.7,Nc=31,oR=[[0,0],[0,.05],[.05,0],[-.05,0],[0,-.05],[0,.1],[.09,.04],[-.09,.04],[.12,0],[-.12,0],[0,.17],[0,-.11],[.14,.1],[-.14,.1],[.19,.02],[-.19,.02],[0,.25]];class aR{constructor(e,t){this.plan=e,this.events=t,this.position=new G,this.velocity=new G,this.mode="ground",this.facing=Math.PI,this.dashTimer=0,this.dashReady=1,this.bank=0,this.dive=0,this.aloft=0,this.zipFrom=new G,this.anchor={hook:new G,stand:new G},this.inDraft=!1,this.planted=!1,this.airspeed=0,this.jumpAsked=0,this.grappleRest=0,this.mantle=0,this.zipLength=1,this.zipDone=0,this.dashWay=new G,this.rayWay=new G,this.right=new G,this.up=new G,this.chest=new G,this.lip=new G,this.step=new G}reset(e,t,i){this.position.set(e,t,i),this.velocity.set(0,0,0),this.mode="ground",this.facing=Math.PI,this.dashTimer=0,this.dashReady=1,this.bank=0,this.dive=0,this.aloft=0,this.airspeed=0,this.jumpAsked=0,this.grappleRest=0,this.mantle=0,this.planted=!1}aim(e,t,i,s){this.chest.set(this.position.x,this.position.y+1.3,this.position.z),this.right.set(-t.z,0,t.x).normalize(),this.up.crossVectors(this.right,t).normalize();for(const[r,o]of oR){this.rayWay.copy(t).addScaledVector(this.right,r).addScaledVector(this.up,o).normalize();const a=this.plan.ray(e,this.rayWay,Mp+i,!1,i);if(!a)continue;const l=a.box,c=e.x+this.rayWay.x*a.distance,h=e.z+this.rayWay.z*a.distance;if(a.ny>.5)s.hook.set(c,l.y1+.1,h),s.stand.set(Math.max(l.x0+.8,Math.min(l.x1-.8,c)),l.y1,Math.max(l.z0+.8,Math.min(l.z1-.8,h)));else if(s.hook.set(c+a.nx*.5,l.y1+.3,h+a.nz*.5),s.stand.set(Math.max(l.x0+1,Math.min(l.x1-1,c)),l.y1,Math.max(l.z0+1,Math.min(l.z1-1,h))),this.plan.floor(s.stand.x,s.stand.z,500,0,0)>l.y1+.5)continue;const u=s.hook.distanceTo(this.chest);if(!(u>Mp||u<5)&&!(this.mode==="ground"&&Math.abs(l.y1-this.position.y)<.6&&this.position.x>l.x0&&this.position.x<l.x1&&this.position.z>l.z0&&this.position.z<l.z1)&&this.plan.clear(this.chest,s.hook,!1))return!0}return!1}update(e,t,i,s,r,o){if(this.dashReady=Math.min(1,this.dashReady+e/e_),this.grappleRest=Math.max(0,this.grappleRest-e),this.jumpAsked=t.pressed("jump")?.14:Math.max(0,this.jumpAsked-e),t.pressed("primary")&&this.mode!=="zip"&&this.mode!=="mantle"&&!this.planted&&(r&&this.grappleRest<=0?this.fire(r):this.events.refused()),this.mode==="zip"){this.zip(e,t);return}if(this.mode==="mantle"){this.climb(e);return}const a=Math.sin(i),l=Math.cos(i),c=-a*t.move.y+l*t.move.x,h=-l*t.move.y-a*t.move.x,u=Math.hypot(c,h);t.pressed("dash")&&this.dashReady>=1&&!this.planted&&(this.dashReady=0,this.dashTimer=rR,u>.2&&this.mode!=="glide"?this.dashWay.set(c/u,0,h/u):this.dashWay.set(Math.sin(this.facing),0,Math.cos(this.facing)),this.mode==="glide"&&(this.airspeed=Math.min(32,this.airspeed+9),this.dashTimer=.12),this.events.dashed()),this.mode==="glide"?this.glide(e,t,i,s,o):this.walk(e,c,h,u,o);const d=this.velocity.length()*e,m=Math.max(1,Math.ceil(d/.35));let p=!1;for(let y=0;y<m;y+=1){this.step.copy(this.velocity).multiplyScalar(e/m);const v=this.position.y;this.position.add(this.step);const f=this.mode==="ground"?.7:this.velocity.y<5?1.25:.2;if(Nr(this.plan,this.position,Pf,Rv,f)&&(p=!0),this.velocity.y<=.01||this.position.y>v+.2){const g=this.plan.floor(this.position.x,this.position.z,Math.max(v,this.position.y),Pf*.7,.05),x=this.mode==="ground";g>0&&this.position.y<=g+(x?.12:.01)?(this.position.y=g,x||this.land(),this.velocity.y=0,this.aloft=0):x&&this.position.y>g+.12&&(this.mode="air")}}p&&this.mode==="glide"&&(this.airspeed>17&&(this.mode="air",this.velocity.x*=.1,this.velocity.z*=.1,this.events.folded()),this.airspeed=Math.min(this.airspeed,7)),this.mode!=="ground"&&(this.aloft+=e)}land(){const e=-this.velocity.y,t=this.mode==="glide";this.mode="ground",this.bank=0,t&&this.events.folded(),this.events.landed(e)}turnTo(e,t){let i=e-this.facing;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return this.facing+=i*Math.min(1,t),i}lifted(e){this.inDraft=!1;for(const t of e){if(this.position.y<t.from-1||this.position.y>t.to)continue;const i=Math.hypot(this.position.x-t.x,this.position.z-t.z);if(i<t.radius)return this.inDraft=!0,1-i/t.radius*.5}return 0}walk(e,t,i,s,r){const o=this.mode==="ground";if(this.dashTimer>0)this.dashTimer-=e,this.velocity.x=this.dashWay.x*Av,this.velocity.z=this.dashWay.z*Av,this.velocity.y=Math.max(this.velocity.y,0),this.dashTimer<=0&&(this.velocity.x*=.45,this.velocity.z*=.45);else{const a=this.planted?0:1,l=Math.min(1,e*(o?13:3.6));this.velocity.x+=(t*Hu*a-this.velocity.x)*l,this.velocity.z+=(i*Hu*a-this.velocity.z)*l}s>.15&&!this.planted&&this.turnTo(Math.atan2(this.velocity.x,this.velocity.z),e*13),this.inDraft=!1,o?this.velocity.y=0:this.dashTimer<=0&&(this.velocity.y=Math.max(-42,this.velocity.y-sR*e)),this.lifted(r),this.jumpAsked>0&&!this.planted&&(o||this.aloft<.13&&this.velocity.y<=0?(this.jumpAsked=0,this.mode="air",this.aloft=.2,this.velocity.y=jy,this.position.y+=.03,this.events.jumped()):this.mode==="air"&&this.aloft>.2&&(this.jumpAsked=0,this.open()))}open(){this.mode="glide";const e=Math.hypot(this.velocity.x,this.velocity.z);this.airspeed=Math.max(9,Math.min(30,e+Math.max(0,-this.velocity.y)*.55)),e>2&&(this.facing=Math.atan2(this.velocity.x,this.velocity.z)),this.velocity.y=Math.max(this.velocity.y,-7),this.events.opened()}glide(e,t,i,s,r){if(this.jumpAsked>0){this.jumpAsked=0,this.mode="air",this.events.folded();return}this.dashTimer=Math.max(0,this.dashTimer-e);const o=Math.max(-.85,Math.min(.5,s+.14-(t.move.y<-.3?t.move.y*.35:0)));this.airspeed+=(-Math.sin(o)*21-(this.airspeed-Sp)*(this.airspeed>Sp?.34:.6))*e,this.airspeed=Math.max(5,Math.min(34,this.airspeed));const a=this.turnTo(i+Math.PI-t.move.x*.5,e*3.4);this.bank+=(Math.max(-1,Math.min(1,-a*1.3+t.move.x*.5))-this.bank)*Math.min(1,e*6),this.dive+=(-o-this.dive)*Math.min(1,e*6);const l=Math.cos(o)*this.airspeed,c=2.3+Math.max(0,10-this.airspeed)*1.1,h=this.lifted(r),u=Math.sin(o)*this.airspeed-c+h*17;this.velocity.x+=(Math.sin(this.facing)*l-this.velocity.x)*Math.min(1,e*7),this.velocity.z+=(Math.cos(this.facing)*l-this.velocity.z)*Math.min(1,e*7),this.velocity.y+=(u-this.velocity.y)*Math.min(1,e*5)}fire(e){this.mode==="glide"&&this.events.folded(),this.anchor.hook.copy(e.hook),this.anchor.stand.copy(e.stand),this.zipFrom.copy(this.position),this.lip.set(e.hook.x,e.stand.y+.25,e.hook.z),this.zipLength=Math.max(1,this.zipFrom.distanceTo(this.lip)),this.zipDone=-.09*Nc,this.mode="zip",this.dashTimer=0,this.bank=0,this.events.fired()}get line(){return this.mode==="zip"?Math.min(1,1+this.zipDone/(.09*Nc)):0}zip(e,t){if(this.zipDone+=e*Nc,this.step.copy(this.lip).sub(this.zipFrom),this.turnTo(Math.atan2(this.step.x,this.step.z),e*16),this.zipDone<=0)return;const i=Math.min(1,this.zipDone/this.zipLength);if(this.velocity.copy(this.step).multiplyScalar(Nc/this.zipLength),this.jumpAsked>0&&i>.25&&t.pressed("jump")){this.jumpAsked=0,this.mode="air",this.aloft=.25,this.grappleRest=.35,this.velocity.multiplyScalar(.62),this.velocity.y=Math.max(this.velocity.y,5)+3,this.events.jumped();return}this.position.lerpVectors(this.zipFrom,this.lip,i),i>=1&&(this.mode="mantle",this.mantle=0,this.zipFrom.copy(this.position))}climb(e){this.mantle=Math.min(1,this.mantle+e/.16),this.position.lerpVectors(this.zipFrom,this.anchor.stand,this.mantle),this.position.y=this.anchor.stand.y+Math.sin(this.mantle*Math.PI)*.35+(1-this.mantle)*.25,!(this.mantle<1)&&(this.position.copy(this.anchor.stand),this.mode="ground",this.aloft=0,this.grappleRest=.25,this.velocity.multiplyScalar(.12),this.velocity.y=0,Nr(this.plan,this.position,Pf,Rv,.2),this.events.arrived())}}const lR={id:"standard",harm:1,temper:1,tide:5,spark:1,mend:.5,crank:17,lock:.8,glares:[0,1,2],drops:[1,1,2,2],beats:1,worth:1},cR={id:"gentle",harm:.62,temper:.75,tide:3,spark:1.4,mend:.7,crank:13,lock:1.3,glares:[0,1,1],drops:[1,1,1,1],beats:1,worth:.75},uR={id:"fierce",harm:1.3,temper:1.3,tide:7,spark:.85,mend:.35,crank:18,lock:.5,glares:[1,1,2],drops:[1,2,2,3],beats:2,worth:1.5},hR={id:"difficulty",label:"Difficulty",choices:[{id:"standard",label:"Normal"},{id:"gentle",label:"Easy"},{id:"fierce",label:"Hard"}]};function Cv(n){return n==="gentle"?cR:n==="fierce"?uR:lR}const fR=13,dR=40,pR=36,Uc=.5,_o=15,Pv=.12,Ur=new G(-.42,.5,-.62).normalize(),mR=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,gR=`
varying vec3 vDir;
uniform float uTime;
uniform float uWarm;
uniform vec3 uMoon;
uniform float uRain;
uniform float uBolt;
uniform float uDawn;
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
  vec3 high = mix(vec3(0.012, 0.022, 0.065), vec3(0.07, 0.10, 0.27), uDawn);
  // Morning comes from behind the lamp, low and broad.
  float east = 0.5 + 0.5 * dot(normalize(d.xz + vec2(0.0001)), vec2(0.35, 0.94));
  low = mix(low, mix(vec3(0.42, 0.20, 0.27), vec3(1.05, 0.46, 0.2), east), uDawn);
  vec3 c = mix(low, high, pow(up, mix(0.42, 0.34, uWarm)));
  float m = max(dot(d, uMoon), 0.0);
  c += vec3(0.32, 0.42, 0.55) * pow(m, 9.0) * 0.32;
  vec2 field = d.xz / (0.35 + up) * 130.0;
  vec2 cell = floor(field);
  float star = step(0.9955, hash(cell)) * smoothstep(0.08, 0.35, up) * smoothstep(0.42, 0.06, length(fract(field) - 0.5)) * (1.0 - uRain * 0.8) * (1.0 - uDawn * 0.8);
  c += vec3(0.75, 0.85, 1.0) * star * (0.5 + 0.5 * sin(uTime * 1.5 + hash(cell + 3.0) * 60.0));
  float disc = smoothstep(0.99885, 0.9992, m);
  c += vec3(1.7, 1.65, 1.45) * disc * (0.78 + 0.22 * noise(d.xy * 90.0));
  vec2 q = d.xz / (0.18 + up) * 1.15 + vec2(uTime * 0.006, uTime * 0.002);
  float body = cloud(q);
  float k = smoothstep(0.5 - uRain * 0.16, 0.8 - uRain * 0.08, body) * smoothstep(0.02, 0.2, up);
  vec3 lit = mix(vec3(0.05, 0.075, 0.12), vec3(0.42, 0.5, 0.6), pow(m, 4.0)) + vec3(0.15, 0.075, 0.04) * uWarm * (1.0 - up) + vec3(0.55, 0.26, 0.2) * uDawn * (1.0 - up * 0.7);
  // Lightning is inside the cloud: its edges catch first.
  lit += vec3(0.42, 0.52, 0.8) * uBolt * (0.35 + body);
  c += vec3(0.10, 0.13, 0.2) * uBolt;
  c = mix(c, lit, k * 0.78);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function vR(n){const e=new N0,t=new zt(20,24,12),i=t.getAttribute("position"),s=new Float32Array(i.count*3);for(let l=0;l<i.count;l+=1){const c=Math.min(1,Math.max(0,i.getY(l)/40+.5));s[l*3]=.03+c*.12,s[l*3+1]=.045+c*.19,s[l*3+2]=.07+c*.32}t.setAttribute("color",new $t(s,3)),e.add(new Ke(t,new en({side:On,vertexColors:!0})));const r=(l,c,h,u,d,m,p)=>{const y=new Ke(new zt(u,12,8),new en({color:new We(d,m,p)}));y.position.set(l,c,h),e.add(y)};r(Ur.x*15,Ur.y*15,Ur.z*15,3,4,5,7),r(9,1,11,2.6,6,3.2,1.4);const o=new Ml(n.renderer),a=o.fromScene(e,.05).texture;return o.dispose(),a}function xR(n,e){e.environment=vR(n),e.environmentIntensity=.55;const t=new We(1782598),i=new We(4864570),s=new We(10119772),r=new We(12374770),o=new We(16762010),a=new D0(1782598,n.quality==="low"?.0052:.0042);e.fog=a;const l={uTime:{value:0},uWarm:{value:0},uMoon:{value:Ur},uRain:{value:1},uBolt:{value:0},uDawn:{value:0}},c=new Ke(new zt(1e3,32,20),new Mn({uniforms:l,vertexShader:mR,fragmentShader:gR,side:On,depthWrite:!1}));c.frustumCulled=!1,c.renderOrder=-10,e.add(c);const h=new Ny(8365004,2762547,.85);e.add(h);const u=new gp(12374770,2.1);u.castShadow=!0;const d=n.quality==="high"?2048:1024;u.shadow.mapSize.set(d,d);const m=62;u.shadow.camera.left=-m,u.shadow.camera.right=m,u.shadow.camera.top=m,u.shadow.camera.bottom=-m,u.shadow.camera.near=10,u.shadow.camera.far=330,u.shadow.bias=-6e-4,u.shadow.normalBias=.12,e.add(u,u.target);const p=$y(n,12),y=[],v=new en({map:p,color:6259350,transparent:!0,opacity:.34,depthWrite:!1,fog:!1}),f=n.quality==="low"?10:22;for(let E=0;E<f;E+=1){const w=new Ke(new si(170,170).rotateX(-Math.PI/2),v),_=E*73%300-150,S=E*191%640-320;w.position.set(_,3+E%5*2.4,S),w.rotation.y=E*1.7,w.renderOrder=1,e.add(w),y.push({mesh:w,x:_,z:S,drift:.02+E%4*.012})}const g=new We(6259350),x=new We(12618332);let M=0;return{update(E,w,_,S,R,T){l.uRain.value=T.rain,l.uBolt.value=T.bolt,l.uDawn.value=T.dawn,M+=(R-M)*Math.min(1,E*.8),l.uTime.value=w,l.uWarm.value=M,c.position.copy(S.position),a.color.copy(t).lerp(i,M*.6).lerp(s,T.dawn*.75),a.density=(n.quality==="low"?.0052:.0038)+T.rain*7e-4,u.color.copy(r).lerp(o,T.dawn),u.intensity=2.1+(1-T.rain)*.5+T.bolt*2.4,v.color.copy(g).lerp(x,M*.85),h.intensity=.85+M*.5+T.bolt*1.1+T.dawn*.5;const D=Math.round(_.x/2)*2,k=Math.round(_.y/2)*2,L=Math.round(_.z/2)*2;u.target.position.set(D,k,L),u.position.set(D+Ur.x*160,k+Ur.y*160,L+Ur.z*160);for(const C of y)C.mesh.position.x=C.x+Math.sin(w*C.drift)*26,C.mesh.position.z=C.z+Math.cos(w*C.drift*.8)*20}}}const yR=`
varying vec3 vWorld;
varying float vDepth;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,_R=`
varying vec3 vWorld;
varying float vDepth;
uniform float uTime;
uniform float uStrength;
uniform float uLayer;
uniform vec3 uFog;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec2 p = vWorld.xz * 0.055 + uLayer * 7.3;
  vec2 drift = vec2(uTime * 0.05, -uTime * 0.035);
  float swirl = noise(p * 0.6 + drift);
  float n = noise(p + drift + swirl * 1.6) * 0.6 + noise(p * 2.3 - drift * 1.7 + swirl) * 0.28 + noise(p * 5.1 + drift) * 0.12;
  float body = smoothstep(0.26 + uLayer * 0.12, 0.72, n);
  vec3 c = mix(vec3(0.035, 0.11, 0.075), vec3(0.24, 0.62, 0.3), body * body);
  float far = 1.0 - exp(-0.0000145 * vDepth * vDepth);
  c = mix(c, uFog, far);
  float a = (0.3 + body * 0.6) * uStrength * (1.0 - uLayer * 0.28);
  gl_FragColor = vec4(c, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function MR(n,e){const t=[],i={value:0},s={value:0},r={value:new We(1782598)},o=n.quality==="low"?1:3;for(let l=0;l<o;l+=1){const c=new Mn({uniforms:{uTime:s,uStrength:i,uLayer:{value:l/2},uFog:r},vertexShader:yR,fragmentShader:_R,transparent:!0,depthWrite:!1}),h=new Ke(new si(1e3,1e3).rotateX(-Math.PI/2),c);h.renderOrder=2,h.frustumCulled=!1,e.add(h),t.push({mesh:h,lift:l*.7})}const a={level:0,reset(){a.level=0},update(l,c,h,u,d){a.level+=(h-a.level)*Math.min(1,l*(h<a.level?.7:2)),s.value=c,r.value.copy(d),i.value=Math.min(1,a.level/2.5);for(const m of t)m.mesh.visible=a.level>.15,m.mesh.position.set(u.x,a.level-.9+m.lift+Math.sin(c*.6+m.lift*3)*.12,u.z)}};return a}const Ii=26;function SR(n){const e=n.canvas2d(64,4),t=e.getContext("2d");if(t){const i=t.createLinearGradient(0,0,64,0);i.addColorStop(0,"#000000"),i.addColorStop(.3,"#3a3a3a"),i.addColorStop(.5,"#ffffff"),i.addColorStop(.7,"#3a3a3a"),i.addColorStop(1,"#000000"),t.fillStyle=i,t.fillRect(0,0,64,4)}return new ch(e)}class Iv{constructor(e,t,i,s,r){this.colour=i,this.width=s,this.life=r,this.points=Array.from({length:Ii},()=>new G),this.ages=new Float32Array(Ii).fill(9),this.position=new Float32Array(Ii*6),this.shade=new Float32Array(Ii*6),this.geometry=new Ft,this.along=new G,this.side=new G,this.started=!1;const o=[];for(let l=1;l<Ii;l+=1)o.push(l*2-2,l*2-1,l*2,l*2,l*2-1,l*2+1);this.geometry.setAttribute("position",new $t(this.position,3).setUsage(kr)),this.geometry.setAttribute("color",new $t(this.shade,3).setUsage(kr));const a=new Float32Array(Ii*4);for(let l=0;l<Ii;l+=1)a[l*4+1]=.5,a[l*4+2]=1,a[l*4+3]=.5;this.geometry.setAttribute("uv",new $t(a,2)),this.geometry.setIndex(o),this.mesh=new Ke(this.geometry,new en({map:SR(e),vertexColors:!0,transparent:!0,blending:un,depthWrite:!1,side:mn,fog:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,t.add(this.mesh)}clear(){this.ages.fill(9),this.started=!1}update(e,t,i,s){let r=!1;for(let o=0;o<Ii;o+=1)this.ages[o]+=e/this.life,this.ages[o]<1&&(r=!0);if(t){if(!this.started){for(const o of this.points)o.copy(t);this.ages.fill(9),this.started=!0}if(this.points[1].distanceToSquared(t)>.16)for(let o=Ii-1;o>0;o-=1)this.points[o].copy(this.points[o-1]),this.ages[o]=this.ages[o-1];this.points[0].copy(t),this.ages[0]=0,r=!0}else this.started=!1;if(this.mesh.visible=r,!!r){for(let o=0;o<Ii;o+=1){const a=this.points[o];this.along.copy(this.points[Math.max(0,o-1)]).sub(this.points[Math.min(Ii-1,o+1)]),this.side.copy(i).sub(a).cross(this.along);const l=this.side.length(),c=Math.max(0,1-this.ages[o])*(1-o/Ii);this.side.multiplyScalar(l>1e-5?this.width*(.25+c*.75)/l:0),this.position[o*6]=a.x-this.side.x,this.position[o*6+1]=a.y-this.side.y,this.position[o*6+2]=a.z-this.side.z,this.position[o*6+3]=a.x+this.side.x,this.position[o*6+4]=a.y+this.side.y,this.position[o*6+5]=a.z+this.side.z;const h=c*c*s;for(let u=0;u<2;u+=1)this.shade[o*6+u*3]=this.colour.r*h,this.shade[o*6+u*3+1]=this.colour.g*h,this.shade[o*6+u*3+2]=this.colour.b*h}this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.getAttribute("color").needsUpdate=!0}}}const wR=`
attribute vec4 aSeed;
uniform float uTime;
uniform float uAmount;
uniform vec3 uEye;
uniform vec3 uMove;
varying float vFade;
void main() {
  vec3 room = vec3(46.0, 32.0, 46.0);
  vec3 fall = vec3(3.4, -25.0 - aSeed.w * 9.0, 1.6);
  vec3 p = mod(aSeed.xyz * room + fall * uTime - uEye, room) - room * 0.5 + uEye;
  vec3 way = normalize(fall - uMove * 0.55);
  vec3 seen = cameraPosition - p;
  float away = length(seen);
  vec3 side = normalize(cross(way, seen));
  p += way * position.y * (0.5 + aSeed.w * 0.5) + side * position.x * (0.004 + away * 0.0007);
  float on = step(fract(aSeed.w * 7.31), uAmount);
  vFade = on * smoothstep(23.0, 9.0, away) * smoothstep(0.7, 2.6, away) * (1.0 - position.y * 0.75);
  gl_Position = on > 0.5 ? projectionMatrix * viewMatrix * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,ER=`
varying float vFade;
uniform vec3 uTint;
void main() {
  gl_FragColor = vec4(uTint, vFade * 0.24);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Lv=3;function TR(n){const e=ts(n),t=[],i=(r,o,a,l,c,h)=>{let u=r,d=o,m=l;for(;d>a;){const p=u+(e()-.5)*26+c,y=d-9-e()*15,v=m*.93;t.push(u-m,d,0,u+m,d,0,p-v,y,0,p-v,y,0,u+m,d,0,p+v,y,0),h>0&&e()<.3&&i(p,y,y-50-e()*40,v*.5,(e()<.5?-1:1)*9,h-1),u=p,d=y,m=v}};i(0,260,0,1.5,0,2);const s=new Ft;return s.setAttribute("position",new ct(t,3)),s}function bR(n,e,t,i){const s=n.quality==="low"?420:n.quality==="medium"?1300:2200,r=ts(4711),o=new K2;o.setAttribute("position",new ct([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]);const a=new Float32Array(s*4);for(let v=0;v<a.length;v+=1)a[v]=r();o.setAttribute("aSeed",new ku(a,4)),o.instanceCount=s;const l={uTime:{value:0},uAmount:{value:1},uEye:{value:new G},uMove:{value:new G},uTint:{value:new We(.62,.76,.95)}},c=new Ke(o,new Mn({uniforms:l,vertexShader:wR,fragmentShader:ER,transparent:!0,depthWrite:!1,side:mn}));c.frustumCulled=!1,c.renderOrder=7,e.add(c);const h=new en({color:new We(5,6,9),transparent:!0,opacity:0,depthWrite:!1,fog:!1,side:mn,blending:un}),u=Array.from({length:Lv},(v,f)=>{const g=new Ke(TR(31+f*7),h);return g.visible=!1,g.frustumCulled=!1,g.renderOrder=-5,e.add(g),g});let d=9,m=9,p=0;const y={bolt:0,rain:1,reset(){y.rain=1,y.bolt=0,d=9,m=9,p=0},update(v,f,g,x,M,E){y.rain+=(f-y.rain)*Math.min(1,v*.35),l.uTime.value+=v,l.uAmount.value=y.rain,l.uEye.value.copy(M.position),l.uMove.value.lerp(x,Math.min(1,v*6)),c.visible=y.rain>.02;const w=y.rain*v*(n.quality==="low"?30:110);for(let S=0;S<Math.floor(w+Math.random());S+=1){const R=Math.random()*Math.PI*2,T=1+Math.sqrt(Math.random())*13,D=g.x+Math.cos(R)*T,k=g.z+Math.sin(R)*T,L=t.floor(D,k,g.y+4,0,0);if(!(L<2||g.y-L>12))for(let C=0;C<2;C+=1)i.emit({x:D,y:L+.05,z:k,vx:(Math.random()-.5)*1.6,vy:1.1+Math.random()*.9,vz:(Math.random()-.5)*1.6,life:.2,size:.07,r:.4,g:.52,b:.66,lift:-9})}if(m+=v,d-=v,p>0&&(p-=v,p<=0&&E&&E()),d<=0&&y.rain>.3){d=13+Math.random()*16,m=0,p=1.4+Math.random()*1.6;const S=Math.atan2(M.position.x-g.x,M.position.z-g.z)+Math.PI+(Math.random()-.5)*1.5,R=Math.floor(Math.random()*Lv);u.forEach((D,k)=>{D.visible=k===R});const T=u[R];T.position.set(M.position.x+Math.sin(S)*620,10,M.position.z+Math.cos(S)*620),T.rotation.y=S+Math.PI}const _=n.reducedMotion?Math.max(0,1-Math.abs(m-.7)/.7)*.22:Math.max(0,1-m*7)+Math.max(0,1-Math.abs(m-.24)*9)*.6;if(y.bolt=Math.min(1,_),h.opacity=n.reducedMotion?0:y.bolt,m>.6)for(const S of u)S.visible=!1}};return y}const AR=5.2,Dv=.18,RR=13,CR=14,PR=9,Nv=168,Uv=300,If=50,IR=6,LR=[[.45],[.25,.65],[.25,.65]],DR=[.34,.67],NR=[.12,.45,.78],zv=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;function UR(n){const e=new N0,t=new ci(62,16/9,.1,1300);n.renderer.toneMappingExposure=1.2;const i=yA(1931),s=xR(n,e),r=bA(n,e,i),o=new _p(n.quality==="low"?700:2e3);e.add(o.points);const a=jA(n,e,i),l=new GA(n,e,i,o),c=new pA(n,e,i,o,l.all.map(q=>q.position)),h=new kA(n,e,i,o),u=KA(n);e.add(u.group,u.scarf);const d=new WA(n,e,i,o),m=MR(n,e),p=new ZA(n,e),y=new PA(n),v=sA(n),f=bR(n,e,i,o),g=QA(n,e,i),x=new BA(n,e),M=$A(),E=[-1,1].map(()=>new Iv(n,e,new We(.7,1,1.25),.085,.75)),w=new Iv(n,e,new We(1.25,.55,.16),.5,.4),_=new k0(16763274,6,15,1.7);e.add(_);const S=new vt({map:la(n,5).map,color:16769704,roughness:.4,emissive:16762986,emissiveIntensity:1.6}),R=new Ke(new Ne(.03,.03,1,6).translate(0,.5,0),S);R.visible=!1,R.frustumCulled=!1,e.add(R);const T=[],D=()=>{T.length=0;for(const q of i.vents)T.push({x:q.x,z:q.z,from:q.top,to:q.top+34,radius:5.4});a.generators.forEach(q=>{q.running&&T.push({x:q.x+8,z:q.z-8,from:q.y,to:q.y+40,radius:4.6})})};D();let k=0,L=0,C=0,V=0,O=1,P=0,W=0,I=0,z=!1,F=!1,K=0,re=0,H=0,Y=0,B=0,X=-1,U=-1,j=0,Me=-.12,ve=6.2,te=6.2,de=0,_e=20,ke=0,Qe=0,Ze=!0,ut=!1,wt=null,nt=Cv(void 0),At=0,Gt=0,Kt=0,Q=0,qt=0,ht=0,yt=0,Le=0,bt=0,Be=0,je=0,N=0,b=0,ne=0,ye=0,me=0,Ae=!1,Pe=!1,ce=!1,fe=!1,Ee=!1,$=!1,pe=-1,he=0,Ce=0,Te=0,Z=1.2,se=null;const xe={rain:1,bolt:0,dawn:0},ee=new G,Se=new G,be=new G,we=new G(i.lamp.x,i.lamp.top,i.lamp.z),at=new G,et=new G,xt=new G,Dt=new G(0,0,-1),gn=new G,vn=new G,bn=new G,kt=new G,nn=new G(0,1,0),Bn=new Ve,Ln={hook:new G,stand:new G},xn=[],Dn=q=>{n.reducedMotion||(ht=Math.max(ht,q))},ai=q=>{n.reducedMotion||(I=Math.max(I,q))},ie=new aR(i,{jumped(){v.play("jump"),be.copy(ie.position).setY(ie.position.y+.1),p.ring(be,10470616,1.6,.3,.45)},landed(q){const oe=Math.min(1,q/26);v.play("land",oe),ai(oe*.16),qt=Math.max(qt,oe),be.copy(ie.position).setY(ie.position.y+.1),oe>.3&&p.ring(be,12374754,1.5+oe*3,.4,.5);const{x:ge,y:Ge,z:Fe}=ie.position;for(let Je=0;Je<6+oe*18;Je+=1){const pt=Math.random()*Math.PI*2,Ht=2+oe*3;o.emit({x:ge,y:Ge+.15,z:Fe,vx:Math.cos(pt)*Ht,vy:.5,vz:Math.sin(pt)*Ht,life:.7,size:.7,r:.1,g:.12,b:.15,drag:3})}},opened(){v.play("open"),be.copy(ie.position).setY(ie.position.y+1.4),p.ring(be,16764554,3.2,.3,.5,t.quaternion)},folded(){v.play("fold"),B=Math.max(B,Y),Y=0},dashed(){v.play("dash"),be.copy(ie.position).setY(ie.position.y+1),p.ring(be,16754002,2.4,.28,.8,t.quaternion),p.glow(be,16754002,60,9)},fired(){v.play("fire"),p.ring(ie.anchor.hook,8057052,1.6,.35,.9,t.quaternion),p.glow(ie.anchor.hook,8057052,50,7)},refused(){v.play("refused")},arrived(){v.play("arrive"),Qe=.22,qt=.8,be.copy(ie.position).setY(ie.position.y+.1),p.ring(be,16764554,3,.35,.7),o.burst(ie.position.x,ie.position.y+.2,ie.position.z,10,3,.4,.14,1.4,1,.5,-5)}}),Gi=q=>{const oe=At;At=Math.min(1,At+q*nt.spark),oe<Uc&&At>=Uc&&(v.play("full"),p.say("Flash ready",et.x,et.y+2.2,et.z),y.once("flash",`Spark for a flash. ${y.How("secondary")}: it stuns guards, pops balloons and blinds a Glare.`,6.5))},ks=(q,oe,ge)=>{yt+=1,Le=IR;const Ge=Math.min(5,1+Math.floor((yt-1)/2)),Fe=Math.round(q*Ge*nt.worth);C+=Fe,p.say(Ge>1?`${oe} +${Fe} (x${Ge})`:`${oe} +${Fe}`,ge.x,ge.y,ge.z)},Jr=(q,oe,ge,Ge)=>{if(z||P>0)return;O=Math.max(0,O-q*nt.harm),O<.005&&(O=0),P=1.2,W=1,yt=0,Se.set(oe,0,ge),ai(.3),Dn(.06),qt=.7,v.play("hurt"),p.glow(et,16734780,120,7);const Fe=Math.hypot(ie.position.x-oe,ie.position.z-ge)||1;(ie.mode==="ground"||ie.mode==="air")&&(ie.velocity.x+=(ie.position.x-oe)/Fe*Ge,ie.velocity.z+=(ie.position.z-ge)/Fe*Ge)},ca=q=>{p.glow(q.position,q.loose?16743002:16769146,130,8),p.ring(q.position,q.loose?16747114:16770442,3.6,.35,.9,t.quaternion)},Qr={touched(q){v.play("pop",1,q.position),v.play("giggle",1,q.position),g.startle(q.position,16),ca(q),Jr(Dv,q.position.x,q.position.z,3)},loosed(){v.play("loosed")},skimmed(q,oe){bt+=1,v.play("skim",.6+oe*.6,q.position),p.glow(q.position,10479871,60,8),ks(20+Math.round(oe*6)*5,oe>.7?"Hair's breadth":"Near miss",q.position),Gi(.12+oe*.12),y.once("skim","Flying close past a balloon earns Spark. So does knocking guards down.",5)}},mh={dash:"Knocked flat",drop:"From above",hook:"Hooked in",glide:"Fly-by",dazed:"Out cold",blast:"Own fireworks",shot:"Shot down"},ns={hurt(q,oe){ie.dashTimer<=0&&Jr(q,oe.x,oe.z,7)},noticed(q){v.play("noticed",1,q)},threw(){v.play("throw")},burst(q){v.play("burst",1,q),p.glow(q,8257440,60,7)},beat(q){v.play("beat",1,q),g.startle(q,18),ai(q.distanceTo(ie.position)<16?.14:0),p.glow(be.set(q.x,q.y+.6,q.z),16752752,90,7)},clanged(q){v.play("clang",1,q),Dn(.05),ai(.16),ie.dashTimer=0;const oe=Math.hypot(ie.position.x-q.x,ie.position.z-q.z)||1;ie.velocity.set((ie.position.x-q.x)/oe*11,0,(ie.position.z-q.z)/oe*11),p.glow(q,16769696,160,9),p.ring(q,16769696,2.8,.3,1,t.quaternion),o.burst(q.x,q.y,q.z,18,8,.4,.14,2.6,2,1,-9),p.say("Blocked: get behind",q.x,q.y+1.6,q.z,"bad")},downed(q,oe){re+=1,be.set(q.position.x,q.position.y+1.3,q.position.z),ks(q.drummer?150:75,mh[oe],be),Gi(q.drummer?.3:.2),O>0&&(O=Math.min(1,O+(q.drummer?.08:.04))),v.play("down",1,be),Dn(q.drummer?.09:.06),ai(.18),p.glow(be,16761466,150,8),p.ring(be,16767392,q.drummer?5:3.6,.35,.9,t.quaternion),o.burst(be.x,be.y,be.z,q.drummer?40:22,7,.5,.2,2,1.4,.6,-6)}},Ll={spotted(q){v.play("spotted",1,q.position),me=2.2,h.stir(ie.position),y.once("spotted",`A Glare has you. Put a wall between you, outrun it, or aim at its lamp and ${y.how("primary")}.`,6.5,!0)},fired(q){v.play("rocket",1,q)},boomed(q){const oe=q.distanceTo(et);v.play("boom",1,q),g.startle(q,24),p.glow(q,16752720,150,6),p.ring(q,16760960,6,.4,1,t.quaternion),ai(Math.max(0,.3-oe*.02)),oe<2.7&&ie.dashTimer<=0&&Jr(.13,q.x,q.z,8),h.blast(q,3.4,ns),c.popNear(q,3.4)},shed(q){v.play("giggle",.8,q),c.release(ie.position,5.4,Qr,q)},crashed(q){v.play("crash",1,q.position),g.startle(q.position,40),p.glow(q.position,16751178,1200,2.4),p.ring(q.position,16756848,16*q.size,.9,1),ai(.5),h.blast(q.position,6*q.size,ns)}},A={taken(q,oe){c.free(q.index),v.play("fuse"),p.glow(q.position,16760912,80,4),p.ring(q.position,16765040,3,.5,.8,t.quaternion),o.burst(q.position.x,q.position.y,q.position.z,40,9,.9,.2,2.6,1.7,.6,-3),O=Math.min(1,O+.06),ks(oe?250:120,oe?"Clean catch":"Fuse",q.position),Gi(oe?.35:.12);const ge=l.needed(q.district)-l.held(q.district),Ge=ln[q.district];q.district!==K?y.say(`A fuse for ${Ge}, for later.`,3.5):ge===0?y.now(`That is every fuse for ${Ge}. Take them to its generator, under the amber beam.`,5.5):q.index===0?y.now(`A drummer has the next one. Jump his beat. His drum stops a dash: ${y.how("dash")} from behind, or drop on him.`,7.5):y.say(`${ge} more for ${Ge}.`,3)},dropped(q){p.glow(q.position,16760912,140,4)}},J={position:ie.position,velocity:ie.velocity,dashing:!1,dropping:!1,arriving:!1,diving:!1,grounded:!0},ue=(q,oe,ge)=>{if(z)return;z=!0,F=q,v.crank(0),q||v.play("lose"),B=Math.max(B,Y);let Ge=zv(k);if(q){const Fe=`quickest-${nt.id}`,Je=n.store.get(Fe),pt=typeof Je=="number"&&Je>0?Je:1/0;k<pt?(n.store.set(Fe,Math.round(k)),Ge+=pt<1/0?" (new best)":""):Ge+=` (best ${zv(pt)})`}n.end({won:q,title:oe,reason:ge,results:[{label:"Time",value:Ge},{label:"Districts lit",value:`${K}/${ln.length}`},{label:"Guards knocked down",value:String(re)},{label:"Glares brought down",value:String(Be)},{label:"Near misses",value:String(bt)},{label:"Longest glide",value:`${Math.round(B)} m`}]})},ae=(q,oe,ge,Ge)=>{z||se||(se={left:Ge,win:q,title:oe,reason:ge},F=q,X=-1,ce=!1,v.crank(0),n.hud.crosshair(!1),n.hud.say(""),n.hud.objective(""),q&&v.play("win"))},le=q=>{const oe=a.generators[q];oe.running=!0,oe.charge=1,ne=0,d.dismiss(),ye=7,je=Math.max(0,je-4.5),h.blast(be.set(oe.x,oe.y,oe.z),16,ns),p.glow(be.set(oe.x,oe.y+4,oe.z),16767120,900,1.6),p.ring(be,16767120,40,1.3,1),Dn(.12),r.power(q),K+=1,C+=Math.round((500+Math.max(0,Math.round(300-k)))*nt.worth),O=Math.min(1,O+nt.mend),D(),v.play("power"),g.startle(be.set(oe.x,oe.y,oe.z),45),ai(.35),o.burst(oe.x,oe.y+3,oe.z,90,14,1.4,.24,2.4,1.7,.7,-3),_e=Math.max(_e,9),de=0,K===ln.length?(a.setLamp("ready"),y.now("The whole city is lit. Now for the Dawn Lamp, on the tall north tower.",6)):(y.now(`${ln[q]} is lit, and its fans push the gas back. ${ln[K]} needs ${l.needed(K)} fuses.`,5.5),y.once("steam","Glide into the steam over a vent and it lifts you. The next fuse hangs in one.",5.5))},Ie=(q,oe)=>{Dt.set(-Math.sin(j)*Math.cos(Me),Math.sin(Me),-Math.cos(j)*Math.cos(Me));const ge=ie.mode==="glide",Ge=t.aspect<.8,Fe=ge?0:Ge?.45:.85;if(vn.set(ie.position.x+Math.cos(j)*Fe,ie.position.y+(ge?2.5:2.05),ie.position.z-Math.sin(j)*Fe),oe)xt.copy(vn);else{const Et=1-Math.exp(-q*22);xt.x+=(vn.x-xt.x)*Et,xt.z+=(vn.z-xt.z)*Et,xt.y+=(vn.y-xt.y)*(1-Math.exp(-q*15))}const Je=ge?8.8:ie.mode==="zip"?7.4:6.2;te+=(Je-te)*(oe?1:Math.min(1,q*4)),gn.copy(Dt).negate();const pt=i.ray(xt,gn,te+.4,!0),Ht=pt?Math.max(1.1,pt.distance-.35):te;ve=oe||Ht<ve?Ht:ve+(Ht-ve)*Math.min(1,q*5),t.position.copy(xt).addScaledVector(gn,ve),t.position.y=Math.max(1.5,t.position.y),I>.002&&(t.position.x+=(Math.random()-.5)*I,t.position.y+=(Math.random()-.5)*I,I*=Math.max(0,1-q*7)),kt.copy(t.position).add(Dt),t.lookAt(kt);const Ci=(Ge?72:62)+(n.reducedMotion?0:Math.max(0,Math.min(1,(ie.velocity.length()-12)/22))*13);t.fov+=(Ci-t.fov)*(oe?1:Math.min(1,q*5)),t.updateProjectionMatrix(),t.updateMatrixWorld(!0)},Xe=q=>{const oe=n.reducedMotion?.42:Math.sin((L-Te)*.16+.75)*.62;let ge=Math.PI+oe-j;for(;ge>Math.PI;)ge-=Math.PI*2;for(;ge<-Math.PI;)ge+=Math.PI*2;if(j+=ge*Math.min(1,q*1.4),Me+=(.27-Me)*Math.min(1,q*1.1),Z-=q,Z>0)return;Z=(n.reducedMotion?1.6:.55)+Math.random()*.8;const Ge=j+Math.PI+(Math.random()-.5)*1.5,Fe=48+Math.random()*34;ee.set(t.position.x+Math.sin(Ge)*Fe,t.position.y+13+Math.random()*17,t.position.z+Math.cos(Ge)*Fe);const[Je,pt,Ht]=[[2.4,1,.12],[.12,1.7,1.3],[2.4,.26,.3],[1,.42,2.3]][Math.floor(Math.random()*4)];o.burst(ee.x,ee.y,ee.z,130,23,2,1.25,Je,pt,Ht,-5),o.burst(ee.x,ee.y,ee.z,24,9,1.3,.9,2,1.7,1.2,-3),n.reducedMotion||p.glow(ee,16767392,500,3),v.play("firework",.8,ee)},De=q=>{const oe=ie.position;if(ie.mode==="glide"&&!z)for(const ge of[-1,1])Math.random()>q*14*f.rain||(u.wingTip(ge,kt),o.emit({x:kt.x,y:kt.y,z:kt.z,vx:(Math.random()-.5)*2,vy:.4,vz:(Math.random()-.5)*2,life:.4,size:.1,r:.4,g:.52,b:.62,lift:-9}));if(ie.dashTimer>0)for(let ge=0;ge<3;ge+=1)o.emit({x:oe.x+(Math.random()-.5)*.6,y:oe.y+.3+Math.random()*1.4,z:oe.z+(Math.random()-.5)*.6,vx:0,vy:.2,vz:0,life:.4,size:.32,r:1.1,g:.65,b:.25});for(const ge of T){if(Math.hypot(ge.x-t.position.x,ge.z-t.position.z)>120||Math.random()>q*20)continue;const Ge=Math.random()*Math.PI*2,Fe=Math.random()*ge.radius*.7;o.emit({x:ge.x+Math.cos(Ge)*Fe,y:ge.from+.3,z:ge.z+Math.sin(Ge)*Fe,vx:0,vy:9+Math.random()*5,vz:0,life:2.4,size:2,r:.1,g:.12,b:.13})}if((X>=0||ce)&&Math.random()<q*40){const ge=ce?a.lamp:a.generators[X];o.emit({x:ge.x-1.1+(Math.random()-.5),y:ge.y+1.3+(Math.random()-.5),z:ge.z+1.6,vx:(Math.random()-.5)*4,vy:2+Math.random()*2,vz:1+Math.random()*2,life:.6,size:.13,r:2.6,g:1.7,b:.6,lift:-9})}if(Math.random()<q*8){const ge=Math.random()*Math.PI*2,Ge=4+Math.random()*16;o.emit({x:oe.x+Math.cos(ge)*Ge,y:oe.y+Math.random()*8-2,z:oe.z+Math.sin(ge)*Ge,vx:1.2,vy:.1,vz:.6,life:4,size:.11,r:.3,g:.36,b:.45})}},Ue=q=>{L+=q,W=Math.max(0,W-q*2.4),Gt=Math.max(0,Gt-q*2.6),qt=Math.max(0,qt-q*4.5),p.update(q,t),e.fog&&m.update(q,L,je,ie.position,e.fog.color);const oe=Math.hypot(ie.velocity.x,ie.velocity.z),ge=X>=0||ce?"crank":ie.mode==="mantle"?"zip":ie.mode;u.group.position.copy(ie.position),u.group.rotation.y=ie.facing;const Ge=P>0&&!z&&!n.reducedMotion&&Math.floor(L*15)%2===0;if(u.group.visible=ve>1.6&&!Ge,u.scarf.visible=u.group.visible,u.update(q,L,{pose:ge,run:Math.min(1,oe/Hu),rising:ie.velocity.y,bank:ie.bank,dive:ie.dive,dash:ie.dashTimer>0?1:0,fallen:(z||se!==null)&&!F&&O<=0,flash:Gt,crouch:qt}),_.position.set(ie.position.x+Math.sin(ie.facing)*.5,ie.position.y+3.4,ie.position.z+Math.cos(ie.facing)*.5),R.visible=ie.mode==="zip",R.visible){u.hand(bn),kt.copy(ie.anchor.hook).sub(bn).multiplyScalar(ie.line);const sn=Math.max(.05,kt.length());R.position.copy(bn),R.quaternion.setFromUnitVectors(nn,kt.divideScalar(sn)),R.scale.set(1,sn,1)}De(q);const Fe=ie.mode==="glide"&&!z,Je=ie.velocity.length();E.forEach((sn,ys)=>sn.update(q,Fe?u.wingTip(ys===0?-1:1,kt):null,t.position,Math.min(1,.25+Je/26))),w.update(q,ie.dashTimer>0||ie.mode==="zip"&&ie.line>=1?kt.copy(ie.position).setY(ie.position.y+.95):null,t.position,.6);const pt=(r.lit[0]+r.lit[1]+r.lit[2])/3;r.update(q,L,t),a.update(q,L,ie.position,o),f.update(q,Math.max(0,1-pt*1.15),ie.position,ie.velocity,t,()=>v.play("thunder",.55+Math.random()*.35)),Ce+=((F?.72:0)-Ce)*Math.min(1,q*(F?.3:4)),xe.rain=f.rain,xe.bolt=f.bolt,xe.dawn=Ce,s.update(q,L,ie.position,t,pt,xe),g.update(q,L,ie.position,r.lit,z?null:sn=>v.play("flutter",1,sn)),x.begin();const Ht=i.floor(ie.position.x,ie.position.z,ie.position.y+.3,0,0),Kn=Ht>0?ie.position.y-Ht:-1;Ht>0&&Kn<24&&x.add(ie.position.x,Ht,ie.position.z,.72+Kn*.03),h.feet((sn,ys,Dl,Nl)=>x.add(sn,ys,Dl,Nl)),x.finish(ie.position.x,Ht,ie.position.z,z?-1:Kn),n.renderer.getDrawingBufferSize(Bn),o.update(q,Bn.y,t.fov);let Ci=0,Et=!1;for(const sn of a.generators){const ys=Math.max(0,1-Math.hypot(sn.x-ie.position.x,sn.y-ie.position.y,sn.z-ie.position.z)/40);ys>Ci&&(Ci=ys,Et=sn.running)}const hn=z?0:Math.max(0,1-c.nearest(et)/26),Ut=z?0:Math.min(1,Math.max(0,ie.velocity.length()-7)/24),Pt=z?0:ce?1:X>=0?.85:d.boss?.8:d.locked?.6:0;he+=(Pt-he)*Math.min(1,q*(Pt>he?3:.7)),v.listen(t.position,Math.cos(j),-Math.sin(j)),v.update(q,{lit:pt,rush:Ut,hum:Ci,running:Et,danger:hn,peak:he,rain:f.rain,drone:d.drone(et),dawn:Ce,health:O,playing:!z&&!se&&k>0,gas:m.level>.5?Math.max(0,1-(ie.position.y-m.level)/14):0}),M.set(z?0:Math.max(0,.4-O)*2+(n.reducedMotion?0:W*.3),n.reducedMotion?0:Ut,L)};let He=null,tt="";const it=new Ve,Ye=q=>{if(n.quality==="low"){q.render(e,t);return}q.getDrawingBufferSize(it),He||(He=new Jb(q,new ii(it.x,it.y,{type:ni,samples:n.quality==="high"?4:2})),He.addPass(new Qb(e,t)),He.addPass(YA()),He.addPass(new ea(new Ve(it.x/2,it.y/2),.46,.7,1)),He.addPass(new eA),He.addPass(M.pass));const oe=`${it.x}x${it.y}`;oe!==tt&&(tt=oe,He.setSize(it.x,it.y)),He.render()},lt=q=>Math.hypot(q.x-ie.position.x,q.z-ie.position.z),Zt=q=>{const oe=n.hud,ge=K===ln.length,Ge=ge?0:l.needed(K),Fe=ge?0:l.held(K);oe.objective(ge?$?"Hook the Big Top searchlight":Ee?"Wind the Dawn Lamp":"Reach the Dawn Lamp":Fe<Ge?`${ln[K]}: find the fuses`:`${ln[K]}: restart the generator`),oe.meter("health","Health",O),oe.meter("spark","Spark",At),oe.meter("dash","Dash",ie.dashReady),oe.meter("boss","Big Top",d.boss?d.boss.hearts/4:null),oe.counter("districts","Districts lit",`${K} / ${ln.length}`),oe.counter("fuses","Fuses",ge?null:`${Fe} / ${Ge}`),oe.counter("score","Score",String(Math.floor(C))),oe.crosshair(!z),xn.length=0;let Je=null;if(!ge&&Fe>=Ge){const Pt=a.generators[K];Je={x:Pt.x,y:Pt.y+4.6,z:Pt.z,color:"rgba(255, 158, 96, 0.98)",quiet:!0},xn.push(Je)}else for(const Pt of l.all){if(Pt.district!==K||Pt.state==="held"||Pt.state==="reeling")continue;const sn={x:Pt.position.x,y:Pt.position.y+1.8,z:Pt.position.z,color:"rgba(255, 208, 104, 1)",quiet:!0};xn.push(sn),(!Je||lt(sn)<lt(Je))&&(Je=sn)}Je&&(Je.quiet=!1);for(const Pt of d.ships)Pt.state==="hunting"&&xn.push({x:Pt.position.x,y:Pt.position.y,z:Pt.position.z,color:"rgba(255, 138, 120, 1)",quiet:!0});ge&&xn.push({x:a.lamp.x,y:a.lamp.y+6,z:a.lamp.z,color:"rgba(255, 222, 140, 1)",urgent:!0});const pt=X>=0?X:U,Ht=ce||fe&&a.lamp.charge>0,Kn=Ht?a.lamp:pt>=0&&!a.generators[pt].running&&(X>=0||a.generators[pt].charge>0)?a.generators[pt]:null,hn=(ie.mode==="glide"||ie.mode==="air")&&ie.velocity.y<1&&i.floor(ie.position.x,ie.position.z,ie.position.y,0,.1)<0?Math.max(0,1-(ie.position.y-Math.max(Pc,m.level))/15):0;let Ut=null;if(wt){const Pt=wt.kind==="balloon"?wt.balloon.position:wt.kind==="ship"?wt.ship.lamp:wt.hand.chest;Ut={x:Pt.x,y:Pt.y,z:Pt.z,pop:!0}}else ut&&(Ut={x:Ln.hook.x,y:Ln.hook.y,z:Ln.hook.z,pop:!1});tR(oe.canvas,oe.layout(),{camera:t,markers:xn,playerX:ie.position.x,playerZ:ie.position.z,health:O,hurt:W,hurtX:Se.x,hurtZ:Se.z,hook:Ut,lock:d.lock,locked:d.locked,words:p.words,gassed:N,flash:Gt,street:N>.1?1:hn>.02?hn:me>0?Math.min(1,me):0,streetWords:N>.1?"In the gas: climb out":hn>.02?"Too low: grapple a roof":"Spotted: break the beam",channel:Kn?{x:Kn.x,y:Kn.y+(Ht?5.6:3.6),z:Kn.z,progress:Kn.charge}:null,reducedMotion:n.reducedMotion,time:L})},Nt=()=>{k>.4&&y.once("start",`Fly to the gold beam. ${y.How("jump")} at the edge, then again in the air to open your wing.`,6.5,!0),l.all[0].state==="waiting"&&ie.position.distanceTo(l.all[0].position)<46&&y.once("fuse",`Fly through the fuse, under its balloons. Or aim at them and ${y.how("primary")} to pop both.`,6.5),k>17&&y.once("climb",`To climb, aim at a roof edge until the brackets show, then ${y.how("primary")}.`,5.5),je>.8&&y.once("gas","Laughing gas is filling the streets, and it climbs. Lighting a district pushes it back.",5.5)},Ct=()=>{if(Kt>0)return;if(At<Uc){Kt=.4,v.play("refused"),p.say("Not enough Spark",et.x,et.y+1.6,et.z,"bad");return}At-=Uc,Kt=.7,Gt=1,v.play("flash"),ai(.12),p.flash(et,_o),be.copy(ie.position).setY(ie.position.y+.15),p.ring(be,12577279,_o,.5,1),o.burst(et.x,et.y,et.z,60,17,.7,.2,1.6,2,2.6,-2);const q=h.dazzle(ie.position,_o,4),oe=c.popNear(et,_o*.8),ge=d.dazzle(ie.position,46,5);if(d.douse(et,_o),H+=oe,oe>0&&v.play("pop"),q+oe+ge>0&&ks(15*(q+oe+ge),"Flash",et),X>=0||ce){const Ge=ce?a.lamp:a.generators[X];$||(Ge.charge=Math.min(.999,Ge.charge+(ce?Pv*.4:Pv))),p.say($?"Still jammed":"Kicked on",Ge.x,Ge.y+5,Ge.z)}},An=(q,oe)=>{const ge=ie.mode==="ground",Ge=Et=>ge&&lt(Et)<AR&&Math.abs(ie.position.y-Et.y)<1.2;let Fe=-1,Je=-1;if(a.generators.forEach((Et,hn)=>{Et.wanted=hn===K,!(Et.running||!Ge(Et))&&(hn===K&&l.held(hn)>=l.needed(hn)?Fe=hn:Je=hn)}),Je>=0&&Je!==pe){const Et=l.needed(Je)-l.held(Je);y.now(Je!==K?`The current runs north: light ${ln[K]} first.`:`This one is missing ${Et} ${Et===1?"fuse":"fuses"}. Follow the gold beams.`,4)}pe=Je,Fe>=0&&Fe!==U&&y.once(`crank${Fe}`,`${y.How("use")} to restart the ${ln[Fe]} generator. The noise will bring them.`,4,!0),U=Fe;const pt=K===ln.length,Ht=fe;fe=pt&&Ge(a.lamp),fe&&(Ee=!0),fe&&!Ht&&y.once("lamp",`${y.How("use")} to wind the Dawn Lamp. Bring the Big Top down and it winds twice as fast.`,7,!0);const Kn=X>=0||ce,Ci=oe.held("use")&&W<.5;if(X=Fe>=0&&Ci?Fe:-1,ce=fe&&Ci,ie.planted=X>=0||ce,X>=0||ce){const Et=ce?a.lamp:a.generators[X],hn=ce?i.lamp:i.generators[X];if(!Kn&&(h.alarm(hn,ie.position),Et.charge<.02))for(let Nl=0;Nl<=Math.min(2,K);Nl+=1)c.release(ie.position,4.6+K*.5,Qr);const Ut=ce?pR/(Pe?2:1):nt.crank,Pt=d.boss,sn=ce&&Pt?DR[4-Pt.hearts]??1:1;Et.charge<sn&&(Et.charge=Math.min(sn,Et.charge+q/Ut));const ys=Et.charge>=sn&&sn<1;ys&&!$&&(v.play("clang"),ai(.15),p.say("Jammed",Et.x,Et.y+5,Et.z,"bad"),y.now(`The Big Top has jammed the lamp. Aim at its searchlight and ${y.how("primary")} to free it.`,6)),$=ys;const Dl=ce?NR:LR[X];ne<Dl.length&&Et.charge>=Dl[ne]&&(ne+=1,h.drop(hn,nt.drops[K],ie.position)>0&&(v.play("drop"),y.once("drop","Guards, coming down by balloon. Keep cranking, and flash: it stuns them and kicks the machine on.",6,!0))),ie.facing=Math.atan2(Et.x-ie.position.x,Et.z-ie.position.z),X>=0&&Et.charge>=1&&(le(X),X=-1,ie.planted=!1)}v.crank(ce?a.lamp.charge+.02:X>=0?a.generators[X].charge+.02:0)},$e=q=>{let oe=null,ge=1/0;const Ge=c.inSight(t.position,Dt,q,If);Ge&&(oe={kind:"balloon",balloon:Ge},ge=Ge.position.distanceTo(t.position));const Fe=d.inSight(t.position,Dt,q,If+4);Fe&&Fe.distance<ge&&(oe={kind:"ship",ship:Fe.ship},ge=Fe.distance);const Je=h.inSight(t.position,Dt,q,If);return Je&&Je.distance<ge&&(oe={kind:"hand",hand:Je.hand}),oe},Nn=q=>{Q=.28,v.play("fire");const oe=q.kind==="balloon"?q.balloon.position:q.kind==="ship"?q.ship.lamp:q.hand.chest;u.hand(bn),kt.copy(oe).sub(bn);for(let ge=0;ge<18;ge+=1)o.emit({x:bn.x+kt.x*ge/18,y:bn.y+kt.y*ge/18,z:bn.z+kt.z*ge/18,vx:0,vy:0,vz:0,life:.28,size:.24,r:1.6,g:1.1,b:.5});if(q.kind==="balloon")c.pop(q.balloon),H+=1,v.play("pop"),ca(q.balloon),ks(25,"Pop",q.balloon.position),Gi(.07);else if(q.kind==="hand")v.play("pop"),p.ring(oe,16747114,4,.35,.9,t.quaternion),h.shoot(q.hand,ns);else{const{ship:ge}=q;v.play("shot"),Dn(.07),ai(.12),p.glow(ge.lamp,16773312,420,6),p.ring(ge.lamp,16773312,4*ge.size,.4,1,t.quaternion);const Ge=d.strike(ge);if(ks(Ge?ge.boss?800:250:80,Ge?ge.boss?"Big Top down":"Glare down":"Lamp out",ge.lamp),Gi(Ge?.4:.15),!Ge)return;Be+=1,ge.boss?(Pe=!0,y.now("The Big Top is down. The Dawn Lamp winds twice as fast now.",5)):ye=34}},_t=q=>{if(K===ln.length)!Ae&&lt(a.lamp)<105&&(Ae=!0,d.send(1,!0,we),nt.id==="fierce"&&d.send(1,!1,ie.position),v.play("spotted"),y.now("The Big Top, over the Dawn Lamp. Hook its lamp whenever it is lit, or wind under fire.",6.5));else{ye-=q;const oe=nt.glares[K];ye<=0&&d.flying<oe&&(ye=34,d.send(oe-d.flying,!1,ie.position),y.once("glare","A Glare: an airship with a searchlight. Stay out of the beam, or hook its lamp twice to bring it down.",6.5))}d.update(q,L,et,we,nt.temper*(1+K*.06),nt.lock,t.position,Ll)},xs=q=>{k>dR&&(je=Math.min(fR,je+nt.tide/60*q));const oe=m.level>.5&&ie.position.y<m.level+.2;N+=((oe?1:0)-N)*Math.min(1,q*(oe?6:2.5)),oe&&(O=Math.max(0,O-.13*nt.harm*q),b-=q,b<=0&&(b=1.3,v.play("cough")))},Rn=q=>{if(!se)return;const{win:oe,title:ge,reason:Ge}=se,Fe=oe?q:q*.45;if(ie.velocity.multiplyScalar(Math.max(0,1-Fe*5)),ie.mode!=="ground"){const Je=i.floor(ie.position.x,ie.position.z,ie.position.y+.1,.2,.1);ie.position.y=Math.max(Je>0?Je:Pc,ie.position.y-Fe*9),ie.position.y<=Math.max(Je,Pc)+.05&&(ie.mode="ground")}P=0,oe&&Xe(q),c.update(Fe,L,null,null),h.update(Fe,L,null,t.position,1,ns),l.update(Fe,L,null,K,t,Je=>c.holding(Je),Je=>h.carrier(Je),null),d.update(Fe,L,null,we,1,1,t.position,null),Ie(Fe,!1),Ue(Fe),bv(n.hud.canvas),n.hud.meter("health","Health",O),se.left-=q,!(se.left>0)&&(se=null,ue(oe,ge,Ge))},jr={scene:e,camera:t,render:Ye,start(q){nt=Cv(q.difficulty),h.beats=nt.beats;const{start:oe}=i;ie.reset(oe.x,oe.top,oe.z-3),k=0,C=0,V=0,O=1,P=0,W=0,I=0,z=!1,F=!1,K=0,re=0,H=0,Y=0,B=0,X=-1,U=-1,de=0,_e=20,ke=0,Qe=0,Ze=!0,At=0,Gt=0,Kt=0,Q=0,qt=0,ht=0,yt=0,Le=0,bt=0,Be=0,je=0,N=0,b=0,ne=0,ye=25,me=0,Ae=!1,Pe=!1,ce=!1,fe=!1,Ee=!1,$=!1,pe=-1,he=0,ut=!1,wt=null,at.copy(ie.position),j=0,Me=-.1,r.reset(),a.reset(),c.reset(),h.reset(),l.reset(),d.reset(),m.reset(),p.clear(),y.reset(),f.reset(),g.reset();for(const ge of[...E,w])ge.clear();Ce=0,Z=1.2,se=null,o.clear(),D(),v.crank(0),Ie(1,!0),n.reducedMotion||(te=13,ve=13)},update(q,oe){if(se){Rn(q);return}k+=q;const ge=ht>0?q*.1:q;ht=Math.max(0,ht-q),y.device=oe.device,y.update(q),Kt=Math.max(0,Kt-ge),Q=Math.max(0,Q-ge),me=Math.max(0,me-ge),Le-=ge,Le<=0&&(yt=0),P=Math.max(0,P-ge),Qe=Math.max(0,Qe-ge),j-=oe.look.x,ie.mode==="glide"&&(j-=oe.move.x*1.25*ge),Me=Math.max(-1.25,Math.min(1.1,Me+oe.look.y)),An(ge,oe),oe.pressed("secondary")&&Ct();const Ge=ve+.6,Fe=ie.mode!=="zip"&&ie.mode!=="mantle",Je=Fe&&!ie.planted;wt=Fe?$e(Ge):null,ut=Je&&ie.aim(t.position,Dt,Ge,Ln),wt&&oe.pressed("primary")?(Q<=0&&Nn(wt),wt=null,ie.update(ge,{move:oe.move,look:oe.look,device:oe.device,held:Ut=>oe.held(Ut),pressed:Ut=>Ut!=="primary"&&oe.pressed(Ut)},j,Me,null,T)):ie.update(ge,oe,j,Me,ut?Ln:null,T),ie.dashReady>=1&&!Ze&&v.play("ready"),Ze=ie.dashReady>=1,ie.position.x=Math.max(-Nv,Math.min(Nv,ie.position.x)),ie.position.z=Math.max(-Uv,Math.min(Uv,ie.position.z));const pt=Math.hypot(ie.velocity.x,ie.velocity.z);ie.mode==="glide"&&(Y+=pt*ge),ie.mode==="ground"&&pt>2&&(ke+=pt*ge,ke>2.1&&(ke=0,v.play("step",.7))),et.set(ie.position.x,ie.position.y+1,ie.position.z),ie.position.distanceTo(at)>RR?(at.copy(ie.position),de=0):de+=ge;const Ht=de>CR,Kn=21-K*3;_e-=ge*(Ht?Kn/PR:1),Ht&&c.hurry(6.5),_e<=0&&(_e=Kn,c.chasing<3+K&&c.release(ie.position,4.2+K*.6,Qr));const Ci=ie.velocity.length();c.fast=ie.mode!=="ground"&&Ci>10,c.update(ge,L,et,Qr),l.update(ge,L,et,K,t,Ut=>c.holding(Ut),Ut=>h.carrier(Ut),A),_t(ge),xs(ge),J.grounded=ie.mode==="ground",J.diving=ie.mode==="glide"&&Ci>13,J.dashing=ie.dashTimer>0,J.dropping=ie.mode==="air"&&ie.velocity.y<-5,J.arriving=Qe>0||ie.mode==="mantle",h.update(ge,L,J,t.position,nt.temper*(1+K*.12),ns),Ie(ge,!1),Ue(ge),Nt();let Et=0,hn=0;for(let Ut=0;Ut<ln.length;Ut+=1)Et+=Math.min(Ut<K||Ut===K?9:0,l.held(Ut))+(Ut<K?1.5:0);if(K===ln.length)hn=Math.max(0,1-lt(a.lamp)/260)*.6+a.lamp.charge*1.8;else if(l.held(K)>=l.needed(K))hn=Math.max(0,1-lt(a.generators[K])/260)*.3+a.generators[K].charge*1.1;else{let Ut=260;for(const Pt of l.all)Pt.district===K&&Pt.state!=="held"&&(Ut=Math.min(Ut,lt(Pt.position)));hn=Math.max(0,1-Ut/260)*.7}if(V=Math.max(V,Math.min(.99,(Et+hn)/(l.all.length+ln.length*1.5+2.5))),a.lamp.charge>=1){V=1,h.blast(we,30,ns),C+=Math.round((1e3+Math.max(0,Math.round((480-k)*3))+Math.round(O*400))*nt.worth),a.setLamp("burning"),d.dismiss(),p.glow(be.set(a.lamp.x,a.lamp.y+5,a.lamp.z),16769184,520,.9),p.ring(be,16769184,60,1.8,1),Zt(),Te=L,ae(!0,"Dawn over Vesper",Pe?"Three districts lit, the Big Top brought down, and the Dawn Lamp burns on the clouds.":"Three districts lit, and the Dawn Lamp burns on the clouds for the whole city to see.",4.2);return}Zt(),ie.position.y<=Pc?ue(!1,"Lost to the street",K===0?"You fell between the towers. Aim at a roof edge and use the hook before you drop too low.":`You fell between the towers with ${K} of ${ln.length} districts lit.`):O<=0&&(ae(!1,"The gas got you",K===0?"Laughing too hard to stand, and the city is still dark. Balloons gather when you stop: keep moving.":`Laughing too hard to stand, with ${K} of ${ln.length} districts lit.`,1.3),v.play("giggle"))},idle(q){F||(j+=q*(n.reducedMotion?.015:.06),Me+=(-.1-Me)*Math.min(1,q*.8)),ie.velocity.set(0,0,0),ie.dashTimer=0,(!z||F)&&(ie.mode="ground"),X=-1,ce=!1,N=0,P=0,c.update(q,L,null,null),h.update(q,L,null,t.position,1,ns),l.update(q,L,null,z?K:0,t,oe=>c.holding(oe),oe=>h.carrier(oe),null),d.update(q,L,null,z?ie.position:we,1,1,t.position,null),Ie(q,!1),F&&Xe(q),Ue(q),bv(n.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(C)),progress:V,health:O,stats:{runSpeed:Hu,jumpSpeed:jy,glideSpeed:Sp,grappleRange:Mp,dashRecharge:e_,crankSeconds:nt.crank,hitsToFall:Math.ceil(1/(Dv*nt.harm)),districtsLit:K,guardsDowned:re,balloonsPopped:H,spark:Math.round(At*100)/100,flashRange:_o,fusesHeld:l.all.filter(q=>q.state==="held").length,gasLevel:Math.round(m.level*10)/10,glaresDowned:Be,nearMisses:bt}}}},{start:Ri}=i;return ie.reset(Ri.x,Ri.top,Ri.z-3),j=.55,Ie(1,!0),jr}const zR={title:"Vesper Blackout",tagline:"Bring the lights back, roof by roof",briefing:"Doctor Giggle has cut the power to Vesper and hung laughing-gas balloons over its roofs. Glide and grapple to each district's fuses, restart its generator, then light the Dawn Lamp. Do not touch the balloons, and do not fall.",theme:{accent:"#ffc268",ink:"#f1ece0",surface:"#0b1822"},actions:{primary:"Hook",secondary:"Flash",jump:"Jump",dash:"Dash",use:"Crank"},options:[hR],setup:UR},FR=["primary","secondary","jump","dash","use"],Fv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Ov={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},zc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},OR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Lf=56,kR=.16;class BR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",s=>{if(s.code==="Escape"||s.code==="KeyP"){e.onPause();return}this.keys.add(s.code),this.tapped.add(s.code),this.device="keyboard",(s.code.startsWith("Arrow")||s.code==="Space")&&s.preventDefault()}),window.addEventListener("keyup",s=>this.keys.delete(s.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",s=>s.preventDefault()),window.addEventListener("pointerdown",s=>{s.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",s=>{if(s.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const r=t.getBoundingClientRect();this.stickId===null&&s.clientX-r.left<r.width*.45?(this.stickId=s.pointerId,this.stickOrigin={x:s.clientX,y:s.clientY},this.stickVector={x:0,y:0},e.onStick({x:s.clientX-r.left,y:s.clientY-r.top,dx:0,dy:0})):this.lookTouches.set(s.pointerId,{x:s.clientX,y:s.clientY})}else this.device="keyboard",this.mouseButtons.add(s.button);try{t.setPointerCapture(s.pointerId)}catch{}}),t.addEventListener("pointermove",s=>{if(s.pointerType==="touch")if(s.pointerId===this.stickId){const r=s.clientX-this.stickOrigin.x,o=s.clientY-this.stickOrigin.y,a=Math.hypot(r,o)||1,l=Math.min(a,Lf);this.stickVector={x:r/a*(l/Lf),y:-o/a*(l/Lf)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:r/a*l,dy:o/a*l})}else{const r=this.lookTouches.get(s.pointerId);r&&(this.lookPending.x+=(s.clientX-r.x)*.006,this.lookPending.y-=(s.clientY-r.y)*.006,this.lookTouches.set(s.pointerId,{x:s.clientX,y:s.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=s.movementX*.0024,this.lookPending.y-=s.movementY*.0024)});const i=s=>{s.pointerType==="touch"?(s.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(s.pointerId)):this.mouseButtons.delete(s.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,m;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),s=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),r=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const p of t)zc[p]&&a.add(zc[p]);for(const p of this.tapped)zc[p]&&a.add(zc[p]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,s+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const p of l){if(!p||!p.connected)continue;const y=E=>Math.abs(p.axes[E]??0)>kR?p.axes[E]:0,v=y(0),f=y(1),g=y(2),x=y(3);let M=v!==0||f!==0||g!==0||x!==0;i+=v,s-=f,r+=g*2.6*e,o-=x*1.8*e;for(const[E,w]of Object.entries(OR))(d=p.buttons[Number(E)])!=null&&d.pressed&&(a.add(w),M=!0);(m=p.buttons[9])!=null&&m.pressed&&(c=!0),M&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const h=Math.hypot(i,s);h>1&&(i/=h,s/=h);const u=this.options.sensitivity();this.move={x:i,y:s},this.look={x:r*u,y:o*u*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const GR=[],Df={items:GR},kv=Df==null?void 0:Df.items,W0=(Array.isArray(kv)?kv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),HR=new Set(W0.map(n=>n.id)),Bv=W0.some(n=>n.kind==="coin"),Fc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},VR={low:1,medium:1.5,high:2},WR={low:1e6,medium:16e5,high:16e5},wp=new Set,Jn=n=>(n&&wp.size<4e3&&wp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...wp],writable:!1,configurable:!1});function ze(n,e={},t=[]){const i=document.createElement(n);for(const[s,r]of Object.entries(e))s==="text"?i.textContent=String(r):s==="onclick"?i.addEventListener("click",r):s==="oninput"?i.addEventListener("input",r):r!==!1&&r!==null&&r!==void 0&&i.setAttribute(s,r===!0?"":String(r));for(const s of t)s&&i.append(s);return i}async function XR(n,e){var Te;await E_();let t={...Fc},i={},s=0;try{const Z=JSON.parse(Gn.loadSaved()||"{}");if(Z&&typeof Z=="object"){const se=Z.settings||{};t={volume:typeof se.volume=="number"?Math.min(1,Math.max(0,se.volume)):Fc.volume,sensitivity:typeof se.sensitivity=="number"?Math.min(3,Math.max(.2,se.sensitivity)):Fc.sensitivity,invertY:se.invertY===!0,quality:["low","medium","high"].includes(se.quality)?se.quality:Fc.quality,reducedMotion:typeof se.reducedMotion=="boolean"?se.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},Z.store&&typeof Z.store=="object"&&(i=Z.store),typeof Z.best=="number"&&Number.isFinite(Z.best)&&(s=Math.max(0,Math.floor(Z.best)))}}catch{}const r=()=>Gn.save(JSON.stringify({settings:t,store:i,best:s})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=ze("canvas",{id:"toki-view",tabindex:0}),h=ze("canvas",{id:"toki-hud-canvas"}),u=ze("div",{class:"toki-objective"}),d=ze("div",{class:"toki-meters"}),m=ze("div",{class:"toki-counters"}),p=ze("div",{class:"toki-say",role:"status"}),y=ze("div",{class:"toki-crosshair",hidden:!0}),v=ze("div",{class:"toki-say-room"},[p]),f=ze("div",{id:"toki-hud"},[u,d,m,v,y]),g=ze("div",{class:"toki-safe"}),x=ze("div",{class:"toki-stick",hidden:!0},[ze("div",{class:"toki-knob"})]),M=ze("div",{class:"toki-touch-buttons",hidden:!0}),E=ze("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Gt()}),w=ze("div",{id:"toki-screen",hidden:!0}),_=ze("div",{id:"toki-shell"},[c,h,f,x,M,E,w,g]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const S=new qb({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=iy,S.toneMapping=ah,S.info.autoReset=!1;let R=1,T=0,D=!1;const k=()=>{const Z=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),se=Math.sqrt(WR[t.quality]/Z),xe=Math.min(window.devicePixelRatio||1,VR[t.quality],se)*R;Math.abs(xe-S.getPixelRatio())>.01&&S.setPixelRatio(xe)};k();const L=new AudioContext,C=L.createGain(),V=L.createAnalyser();V.fftSize=512,C.gain.value=t.volume,C.connect(V),V.connect(L.destination);const O=new Float32Array(V.fftSize);let P=0;const W=new Map,I=new Map;let z=0,F=null,K=!1;const re=[],H=()=>{const Z=_.getBoundingClientRect(),se=e.clientWidth||1,xe=e.clientHeight||1,ee=xn=>{const Dn=xn.getBoundingClientRect();return Dn.width<1||Dn.height<1?null:Object.freeze({left:Math.floor(Dn.left-Z.left),top:Math.floor(Dn.top-Z.top),right:Math.ceil(Dn.right-Z.left),bottom:Math.ceil(Dn.bottom-Z.top)})},Se=window.getComputedStyle(g),be=xn=>Math.max(0,Math.round(parseFloat(xn)||0)),we=Object.freeze({top:be(Se.paddingTop),right:be(Se.paddingRight),bottom:be(Se.paddingBottom),left:be(Se.paddingLeft)}),at=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),et=ee(u),xt=ee(d),Dt=ee(m),gn=ee(v),vn=ee(M),bn=ee(E);let kt=we.left,nn=we.top,Bn=se-we.right,Ln=xe-we.bottom;for(const xn of[et,bn,Dt,xt,gn])xn&&(xn.top+xn.bottom<xe?nn=Math.max(nn,xn.bottom):Ln=Math.min(Ln,xn.top));return vn&&vn.top<Ln&&vn.bottom>nn&&((vn.left-kt)*(Ln-nn)>=(Bn-kt)*(vn.top-nn)?Bn=Math.min(Bn,vn.left):Ln=vn.top),Bn=Math.max(kt,Bn),Ln=Math.max(nn,Ln),Object.freeze({width:se,height:xe,shape:at==="upright"||at==="short"?at:"wide",touch:!E.hidden,inset:we,objective:et,meters:xt,counters:Dt,say:gn,actions:vn,pause:bn,free:Object.freeze({left:kt,top:nn,right:Bn,bottom:Ln})})},Y={layout(){return F??(F=H())},onLayout(Z){typeof Z=="function"&&re.length<8&&re.push(Z)},objective(Z){u.textContent!==Z&&(F=null),u.textContent=Jn(Z),u.hidden=!Z},meter(Z,se,xe){let ee=W.get(Z);if(xe===null){ee==null||ee.row.remove(),W.delete(Z),F=null;return}if(!ee){F=null;const Se=ze("div",{class:"toki-meter-fill"}),be=ze("div",{class:"toki-meter"},[ze("span",{text:Jn(se)}),ze("div",{class:"toki-meter-track"},[Se])]);d.append(be),ee={row:be,fill:Se},W.set(Z,ee)}ee.fill.style.width=`${Math.round(Math.min(1,Math.max(0,xe))*100)}%`},counter(Z,se,xe){let ee=I.get(Z);if(xe===null){ee==null||ee.row.remove(),I.delete(Z),F=null;return}if(!ee){F=null;const Se=ze("strong"),be=ze("div",{class:"toki-counter"},[ze("span",{text:Jn(se)}),Se]);m.append(be),ee={row:be,value:Se},I.set(Z,ee)}ee.value.textContent!==xe&&((ee.value.textContent||"").length!==xe.length&&(F=null),ee.value.textContent=Jn(xe))},say(Z,se=4){p.textContent=Jn(Z),p.hidden=!Z,F=null,window.clearTimeout(z),Z&&(z=window.setTimeout(()=>{p.hidden=!0,F=null},se*1e3))},crosshair(Z){y.hidden=!Z},canvas:h},B=()=>{var Z;Y.objective("");for(const se of[...W.keys()])Y.meter(se,"",null);for(const se of[...I.keys()])Y.counter(se,"",null);Y.say(""),Y.crosshair(!1),(Z=h.getContext("2d"))==null||Z.clearRect(0,0,h.width,h.height)};let X=a?"preview":"title",U=!1,j={title:"",reason:"",results:[],newBest:!1};const Me=(Z,se)=>typeof Z=="string"||typeof Z=="number"?String(Z).replace(/\s+/g," ").trim().slice(0,se):"",ve={renderer:S,audio:{ctx:L,out:C},hud:Y,owns:Z=>HR.has(Z)&&Gn.owns(Z),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(Z,se){const xe=document.createElement("canvas");return xe.width=Math.max(1,Math.min(4096,Math.floor(Z))),xe.height=Math.max(1,Math.min(4096,Math.floor(se))),xe},end(Z){if(X!=="playing")return;X="ended",U=!!(Z!=null&&Z.won),de.releaseAll(),Qe();const se=Math.max(0,Math.floor(Ze.snapshot().score||0)),xe=(Array.isArray(Z==null?void 0:Z.results)?Z.results:[]).slice(0,6).map(Se=>({label:Me(Se==null?void 0:Se.label,24),value:Me(Se==null?void 0:Se.value,24)})).filter(Se=>Se.label&&Se.value),ee=se>s;ee&&(s=se,r()),j={title:Me(Z==null?void 0:Z.title,40),reason:Me(Z==null?void 0:Z.reason,160),results:xe,newBest:ee},Gn.gameOver(se,U),ye("ended")},store:{get:Z=>i[Z],set(Z,se){Z.length>32||Object.keys(i).length>=16&&!(Z in i)||(i[Z]=typeof se=="string"?se.slice(0,120):se,r())}}};if(a){const Z=(o.get("preview")||"").split(",").filter(Boolean);Gn.setOwnedForPreview(Z),f.hidden=!0;const se=new N0;se.background=new We(1645345),se.add(new Ny(14673663,2105898,1.1));const xe=new gp(16777215,2.4);xe.position.set(3,5,4),xe.castShadow=!0,se.add(xe);const ee=new gp(10467327,1.2);ee.position.set(-4,2,-3),se.add(ee);const Se=new Ke(new _r(1.6,48),new vt({color:2369070,roughness:.9}));Se.rotation.x=-Math.PI/2,Se.receiveShadow=!0,se.add(Se);const be=n.preview?n.preview(ve,Z):new on,we=new yr().setFromObject(be),at=we.getSize(new G),et=we.getCenter(new G),xt=1.5/Math.max(at.x,at.y,at.z,.001),Dt=new on;be.position.sub(et),Dt.add(be),Dt.scale.setScalar(xt),Dt.position.y=at.y*xt/2+.02,se.add(Dt);const gn=new ci(38,1,.1,50);gn.position.set(2.1,1.5,2.6),gn.lookAt(0,.7,0);const vn=()=>{const nn=e.clientWidth||1,Bn=e.clientHeight||1;S.setSize(nn,Bn,!1),gn.aspect=nn/Bn,gn.updateProjectionMatrix()};new ResizeObserver(vn).observe(e),vn();let bn=0;const kt=nn=>{l||(Dt.rotation.y=nn*6e-4),S.info.reset(),S.render(se,gn),bn+=1,Gn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:bn,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Bc,audioPeak:0,camera:[gn.position.x,gn.position.y,gn.position.z],yaw:0,pitch:0,device:"keyboard"}),bn===3&&Gn.ready(),window.requestAnimationFrame(kt)};window.requestAnimationFrame(kt);return}const te=FR.filter(Z=>typeof n.actions[Z]=="string"),de=new BR({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{X==="playing"?Gt():X==="paused"&&ht==="pause"&&Kt()},onTouch:()=>{yt=!0,Le()},onStick:Z=>{x.hidden=!Z,Z&&(x.style.left=`${Z.x}px`,x.style.top=`${Z.y}px`,x.firstElementChild.style.transform=`translate(${Z.dx}px, ${Z.dy}px)`)}});for(const Z of te){const se=ze("button",{type:"button",class:`toki-touch toki-touch-${Z}`,text:Jn(n.actions[Z])}),xe=ee=>Se=>{Se.preventDefault(),de.setTouchAction(Z,ee)};se.addEventListener("pointerdown",xe(!0));for(const ee of["pointerup","pointercancel","pointerleave"])se.addEventListener(ee,xe(!1));M.append(se)}let _e=!1;const ke=()=>{var Z;if(de.device==="keyboard")try{const se=c.requestPointerLock();(Z=se==null?void 0:se.catch)==null||Z.call(se,()=>{})}catch{}},Qe=()=>{document.pointerLockElement&&document.exitPointerLock(),_e=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?_e=!0:_e&&X==="playing"&&(_e=!1,Gt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&X==="playing"&&Gt()}),c.addEventListener("pointerdown",Z=>{window.focus(),X==="playing"&&Z.pointerType==="mouse"&&ke()});const Ze=n.setup(ve),ut={};for(const Z of n.options||[])ut[Z.id]=((Te=Z.choices[0])==null?void 0:Te.id)??"";let wt=0,nt=0;const At=()=>{B(),de.releaseAll(),Ze.start({...ut}),wt=0,nt=0,P=0,X="playing",ye(null),L.resume(),Gn.gameplayStart(),ke(),D=!1,T=0},Gt=()=>{X==="playing"&&(X="paused",de.releaseAll(),Qe(),L.suspend(),ye("pause"))},Kt=()=>{X==="paused"&&(X="playing",ye(null),L.resume(),ke())},Q=()=>{B(),X="title",L.resume(),ye("title")};Gn.onPause(()=>Gt()),Gn.onContinue(()=>{X!=="ended"||U||!Bv||!Ze.resume||(de.releaseAll(),Ze.resume(),X="playing",ye(null),L.resume())}),window.addEventListener("keydown",Z=>{Z.code!=="Enter"||Z.repeat||ht!=="title"&&ht!=="ended"&&ht!=="pause"||(Z.preventDefault(),ht==="pause"?Kt():At())});const qt=Z=>{var se;Z&&(window.parent===window||(se=navigator.userActivation)!=null&&se.hasBeenActive)&&Z.focus({preventScroll:!0})};let ht=null,yt=!1;function Le(){const Z=yt&&ht===null;M.hidden===Z&&(F=null,K=!0),M.hidden=!Z,E.hidden=!Z}let bt="title";const Be=(Z,se,xe,ee=!1)=>ze("button",{id:Z,type:"button",class:ee?"toki-button toki-primary":"toki-button",text:se,onclick:xe}),je=(Z,se,xe,ee)=>ze("div",{class:"toki-field"},[ze("span",{class:"toki-label",text:Z}),ze("div",{class:"toki-segmented",role:"group","aria-label":Z},se.map(Se=>ze("button",{type:"button",class:"toki-segment","aria-pressed":String(xe()===Se.id),text:Se.label,onclick:()=>{ee(Se.id),ye(ht)}})))]),N=(Z,se,xe,ee,Se,be)=>{const we=ze("input",{type:"range",min:se,max:xe,step:ee,value:Se,"aria-label":Z,oninput:()=>{be(Number(we.value)),r()}});return ze("label",{class:"toki-field"},[ze("span",{class:"toki-label",text:Z}),we])},b=(Z,se,xe)=>{const ee=ze("input",{type:"checkbox","aria-label":Z,oninput:()=>{xe(ee.checked),r()}});return ee.checked=se,ze("label",{class:"toki-field toki-toggle"},[ze("span",{class:"toki-label",text:Z}),ee])},ne=()=>W0.length>0&&Gn.hasStore()?Be("toki-store","Store",()=>Gn.openStore()):null;function ye(Z){if(ht=Z,Le(),w.hidden=Z===null,w.dataset.screen=Z??"",f.hidden=X!=="playing"&&X!=="paused",F=null,Z===null){w.replaceChildren(),qt(c);return}let se;if(Z==="title")se=ze("div",{class:"toki-panel toki-title"},[ze("h1",{text:Jn(n.title)}),ze("p",{class:"toki-tagline",text:Jn(n.tagline)}),ze("p",{class:"toki-briefing",text:Jn(n.briefing)}),...(n.options||[]).map(xe=>je(Jn(xe.label),xe.choices.map(ee=>({id:ee.id,label:Jn(ee.label)})),()=>ut[xe.id],ee=>{ut[xe.id]=ee})),ze("div",{class:"toki-row"},[Be("toki-play","Play",At,!0),ne(),Be("toki-settings","Settings",()=>{bt="title",ye("settings")}),Be("toki-controls","Controls",()=>{bt="title",ye("controls")})])]);else if(Z==="pause")se=ze("div",{class:"toki-panel"},[ze("h2",{text:"Paused"}),ze("div",{class:"toki-column"},[Be("toki-resume","Resume",Kt,!0),ne(),Be("toki-settings","Settings",()=>{bt="pause",ye("settings")}),Be("toki-controls","Controls",()=>{bt="pause",ye("controls")}),Be("toki-restart","Restart",At),Be("toki-title","Quit to title",Q)])]);else if(Z==="ended"){const xe=Math.max(0,Math.floor(Ze.snapshot().score||0)),ee=Se=>Se.toLocaleString("en-US");se=ze("div",{class:`toki-panel toki-ended ${U?"toki-won":"toki-lost"}`},[ze("p",{class:"toki-tagline",text:U?"Run complete":"Run over"}),ze("h2",{text:Jn(j.title)||(U?"You made it":"Not this time")}),j.reason?ze("p",{class:"toki-briefing",text:Jn(j.reason)}):null,ze("div",{class:"toki-scoreline"},[ze("div",{class:"toki-score"},[ze("span",{class:"toki-label",text:"Score"}),ze("strong",{text:ee(xe)})]),ze("div",{class:"toki-score toki-best"},[ze("span",{class:"toki-label",text:j.newBest?"New best":"Best"}),ze("strong",{text:ee(Math.max(s,xe))})])]),j.results.length?ze("dl",{class:"toki-results"},j.results.flatMap(Se=>[ze("dt",{text:Jn(Se.label)}),ze("dd",{text:Jn(Se.value)})])):null,ze("div",{class:"toki-row"},[Be("toki-again","Play again",At,!0),!U&&Bv&&Ze.resume&&Gn.hasContinue()?Be("toki-continue","Continue",()=>Gn.offerContinue()):null,ne(),Be("toki-title","Title",Q)])])}else if(Z==="settings")se=ze("div",{class:"toki-panel"},[ze("h2",{text:"Settings"}),N("Volume",0,1,.05,t.volume,xe=>{t.volume=xe,C.gain.value=xe}),N("Look sensitivity",.2,3,.1,t.sensitivity,xe=>{t.sensitivity=xe}),b("Invert look up and down",t.invertY,xe=>{t.invertY=xe}),je("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,xe=>{t.quality=xe,S.shadowMap.enabled=xe!=="low",R=1,D=!1,T=0,k(),r()}),b("Reduce motion",t.reducedMotion,xe=>{t.reducedMotion=xe}),ze("div",{class:"toki-row"},[Be("toki-back","Back",()=>ye(bt),!0)])]);else{const xe=[["Move",Fv[0][1],"Left stick"],["Look",Fv[1][1],"Right stick"],...te.map(ee=>[n.actions[ee],Ov[ee].keyboard,Ov[ee].controller]),["Pause","Esc or P","Start"]];se=ze("div",{class:"toki-panel"},[ze("h2",{text:"Controls"}),ze("table",{class:"toki-table"},[ze("thead",{},[ze("tr",{},[ze("th",{text:""}),ze("th",{text:"Keyboard and mouse"}),ze("th",{text:"Controller"})])]),ze("tbody",{},xe.map(([ee,Se,be])=>ze("tr",{},[ze("th",{text:ee}),ze("td",{text:Se}),ze("td",{text:be})])))]),ze("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),ze("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),ze("div",{class:"toki-row"},[Be("toki-back","Back",()=>ye(bt),!0)])])}w.replaceChildren(se),w.scrollTop=0,qt(se.querySelector(".toki-primary"))}const me=()=>{var xe;const Z=e.clientWidth||1,se=e.clientHeight||1;k(),S.setSize(Z,se,!1),Ze.camera.aspect=Z/se,Ze.camera.updateProjectionMatrix(),h.width=Z,h.height=se,F=null,K=!0,(xe=Ze.resize)==null||xe.call(Ze,Z,se)};new ResizeObserver(me).observe(e),me();const Ae=new G,Pe=new G;let ce=Bc;const fe=()=>{const Z=Ze.scene,se={...Bc,environment:Z.environment!==null,fog:Z.fog!==null,post:typeof Ze.render=="function"};return Z.traverseVisible(xe=>{if(xe instanceof Cl){se.lights+=1,xe.castShadow&&(se.shadowLights+=1);return}if(!(xe instanceof Ke))return;se.meshes+=1,xe.castShadow&&(se.casters+=1);const ee=Array.isArray(xe.material)?xe.material[0]:xe.material;ee&&(ee instanceof vt?(se.lit+=1,(ee.map||ee.bumpMap||ee.normalMap||ee.roughnessMap)&&(se.textured+=1),(ee.bumpMap||ee.normalMap)&&(se.relief+=1),(se.environment||ee.envMap)&&(se.reflecting+=1)):ee instanceof V2||ee instanceof H2||ee instanceof Dg?(se.lit+=1,(ee.map||ee.bumpMap||ee.normalMap)&&(se.textured+=1),(ee.bumpMap||ee.normalMap)&&(se.relief+=1),!(ee instanceof Dg)&&ee.envMap&&(se.reflecting+=1)):ee instanceof en?se.unlit+=1:se.custom+=1)}),se},Ee=[];let $=performance.now(),pe=0,he=0;const Ce=Z=>{var et;const se=(Z-$)/1e3;$=Z;const xe=Math.min(Math.max(se,0),1/20);if(he+=1,K){K=!1;const xt=Y.layout();for(const Dt of re)Dt(xt)}X==="playing"?(de.beginFrame(xe),Ze.update(xe,de),wt+=1,nt+=xe):(X==="title"||X==="ended")&&((et=Ze.idle)==null||et.call(Ze,xe)),S.info.reset(),Ze.render?Ze.render(S):S.render(Ze.scene,Ze.camera);const ee=se>.25;X!=="paused"&&!ee&&(Ee.push(se),Ee.length>90&&Ee.shift());const Se=Ee.reduce((xt,Dt)=>xt+Dt,0)/Math.max(1,Ee.length),be=Se>0?1/Se:0;if(he%6===0&&L.state==="running"){V.getFloatTimeDomainData(O);let xt=0;for(let Dt=0;Dt<O.length;Dt+=1)xt+=O[Dt]*O[Dt];P=Math.max(P,Math.sqrt(xt/O.length))}if(ee)pe=0;else if(X!=="paused"&&Ee.length>=45&&!D){if(T>0)be<T*1.1&&(D=!0,R=1,k(),Ee.length=0),T=0,pe=0;else if(pe=be<50?pe+se:0,pe>1.5&&R>.5){const xt=R===1;xt&&(T=be),R=Math.max(.5,R*(xt?.7:.85)),k(),pe=0,Ee.length=0}}(he===2||he%60===0)&&(ce=fe());const we=Ze.snapshot();Ze.camera.getWorldPosition(Pe),Ze.camera.getWorldDirection(Ae);const at={phase:X,score:Math.max(0,Math.floor(we.score||0)),progress:Math.min(1,Math.max(0,we.progress||0)),health:Math.min(1,Math.max(0,we.health??1)),stats:we.stats||{},tick:wt,runSeconds:nt,fps:be,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ce,audioPeak:P,camera:[Pe.x,Pe.y,Pe.z],yaw:Math.atan2(Ae.x,Ae.z),pitch:Math.asin(Math.max(-1,Math.min(1,Ae.y))),device:de.device};Gn.report(at),he===2&&Gn.ready(),window.requestAnimationFrame(Ce)};ye("title"),window.requestAnimationFrame(Ce)}function qR(){const n=ka.useRef(null),e=ka.useRef(!1);return ka.useEffect(()=>{e.current||!n.current||(e.current=!0,XR(zR,n.current))},[]),Qv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}ny(document.getElementById("root")).render(Qv.jsx(qR,{}));
