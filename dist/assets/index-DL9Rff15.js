(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Zg={exports:{}},ou={},Qg={exports:{}},lt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xa=Symbol.for("react.element"),i1=Symbol.for("react.portal"),r1=Symbol.for("react.fragment"),s1=Symbol.for("react.strict_mode"),o1=Symbol.for("react.profiler"),a1=Symbol.for("react.provider"),l1=Symbol.for("react.context"),c1=Symbol.for("react.forward_ref"),u1=Symbol.for("react.suspense"),f1=Symbol.for("react.memo"),h1=Symbol.for("react.lazy"),um=Symbol.iterator;function d1(n){return n===null||typeof n!="object"?null:(n=um&&n[um]||n["@@iterator"],typeof n=="function"?n:null)}var Jg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},jg=Object.assign,ev={};function Co(n,e,t){this.props=n,this.context=e,this.refs=ev,this.updater=t||Jg}Co.prototype.isReactComponent={};Co.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Co.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function tv(){}tv.prototype=Co.prototype;function zd(n,e,t){this.props=n,this.context=e,this.refs=ev,this.updater=t||Jg}var Od=zd.prototype=new tv;Od.constructor=zd;jg(Od,Co.prototype);Od.isPureReactComponent=!0;var fm=Array.isArray,nv=Object.prototype.hasOwnProperty,kd={current:null},iv={key:!0,ref:!0,__self:!0,__source:!0};function rv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)nv.call(e,i)&&!iv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Xa,type:n,key:s,ref:o,props:r,_owner:kd.current}}function p1(n,e){return{$$typeof:Xa,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Bd(n){return typeof n=="object"&&n!==null&&n.$$typeof===Xa}function m1(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var hm=/\/+/g;function Du(n,e){return typeof n=="object"&&n!==null&&n.key!=null?m1(""+n.key):e.toString(36)}function nc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Xa:case i1:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Du(o,0):i,fm(r)?(t="",n!=null&&(t=n.replace(hm,"$&/")+"/"),nc(r,e,t,"",function(c){return c})):r!=null&&(Bd(r)&&(r=p1(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(hm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",fm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Du(s,a);o+=nc(s,e,t,l,r)}else if(l=d1(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Du(s,a++),o+=nc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function tl(n,e,t){if(n==null)return n;var i=[],r=0;return nc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function g1(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Xn={current:null},ic={transition:null},v1={ReactCurrentDispatcher:Xn,ReactCurrentBatchConfig:ic,ReactCurrentOwner:kd};function sv(){throw Error("act(...) is not supported in production builds of React.")}lt.Children={map:tl,forEach:function(n,e,t){tl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return tl(n,function(){e++}),e},toArray:function(n){return tl(n,function(e){return e})||[]},only:function(n){if(!Bd(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};lt.Component=Co;lt.Fragment=r1;lt.Profiler=o1;lt.PureComponent=zd;lt.StrictMode=s1;lt.Suspense=u1;lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=v1;lt.act=sv;lt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=jg({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=kd.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)nv.call(e,l)&&!iv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Xa,type:n.type,key:r,ref:s,props:i,_owner:o}};lt.createContext=function(n){return n={$$typeof:l1,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:a1,_context:n},n.Consumer=n};lt.createElement=rv;lt.createFactory=function(n){var e=rv.bind(null,n);return e.type=n,e};lt.createRef=function(){return{current:null}};lt.forwardRef=function(n){return{$$typeof:c1,render:n}};lt.isValidElement=Bd;lt.lazy=function(n){return{$$typeof:h1,_payload:{_status:-1,_result:n},_init:g1}};lt.memo=function(n,e){return{$$typeof:f1,type:n,compare:e===void 0?null:e}};lt.startTransition=function(n){var e=ic.transition;ic.transition={};try{n()}finally{ic.transition=e}};lt.unstable_act=sv;lt.useCallback=function(n,e){return Xn.current.useCallback(n,e)};lt.useContext=function(n){return Xn.current.useContext(n)};lt.useDebugValue=function(){};lt.useDeferredValue=function(n){return Xn.current.useDeferredValue(n)};lt.useEffect=function(n,e){return Xn.current.useEffect(n,e)};lt.useId=function(){return Xn.current.useId()};lt.useImperativeHandle=function(n,e,t){return Xn.current.useImperativeHandle(n,e,t)};lt.useInsertionEffect=function(n,e){return Xn.current.useInsertionEffect(n,e)};lt.useLayoutEffect=function(n,e){return Xn.current.useLayoutEffect(n,e)};lt.useMemo=function(n,e){return Xn.current.useMemo(n,e)};lt.useReducer=function(n,e,t){return Xn.current.useReducer(n,e,t)};lt.useRef=function(n){return Xn.current.useRef(n)};lt.useState=function(n){return Xn.current.useState(n)};lt.useSyncExternalStore=function(n,e,t){return Xn.current.useSyncExternalStore(n,e,t)};lt.useTransition=function(){return Xn.current.useTransition()};lt.version="18.3.1";Qg.exports=lt;var la=Qg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x1=la,_1=Symbol.for("react.element"),y1=Symbol.for("react.fragment"),M1=Object.prototype.hasOwnProperty,S1=x1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,w1={key:!0,ref:!0,__self:!0,__source:!0};function ov(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)M1.call(e,i)&&!w1.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:_1,type:n,key:s,ref:o,props:r,_owner:S1.current}}ou.Fragment=y1;ou.jsx=ov;ou.jsxs=ov;Zg.exports=ou;var av=Zg.exports;const rc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},E1="arcade-sdk",T1="arcade-host",lv=2,$f=/^[a-z][a-z0-9-]{1,23}$/,cv=4096;let sc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:rc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},dm=!1,Kf=new Set,Zf="",Qf=null,ca=!1,Jf=null,jo=!1,oc="",ea=null;function us(n){window.parent!==window&&window.parent.postMessage({ns:E1,v:lv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==T1||e.v!==lv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Kf=new Set(e.owned.filter(t=>typeof t=="string"&&$f.test(t))),typeof e.saved=="string"&&e.saved.length<=cv&&(Zf=e.saved),jo=e.store===!0,oc=typeof e.coin=="string"&&$f.test(e.coin)?e.coin:"",ea==null||ea(),ea=null):e.type==="continue"&&ca&&Qf?(ca=!1,Qf()):e.type==="pause"&&Jf&&Jf())});function b1(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);ea=()=>{window.clearTimeout(t),e()},us({type:"hello"})})}const bn={ready(){dm||(dm=!0,us({type:"ready"}))},gameplayStart(){ca=!1,us({type:"gameplayStart"})},gameOver(n,e){ca=!e,us({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){sc=n},owns(n){return Kf.has(n)},setOwnedForPreview(n){Kf=new Set(n.filter(e=>$f.test(e)))},onContinue(n){Qf=n},onPause(n){Jf=n},hasStore(){return jo},hasContinue(){return jo&&oc!==""},openStore(){jo&&us({type:"store"})},offerContinue(){jo&&oc&&ca&&us({type:"store",item:oc})},loadSaved(){return Zf},save(n){n.length>cv||(Zf=n,us({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...sc,stats:{...sc.stats},camera:[...sc.camera]}),writable:!1,configurable:!1});var uv={exports:{}},ui={},fv={exports:{}},hv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(P,A){var I=P.length;P.push(A);e:for(;0<I;){var F=I-1>>>1,q=P[F];if(0<r(q,A))P[F]=A,P[I]=q,I=F;else break e}}function t(P){return P.length===0?null:P[0]}function i(P){if(P.length===0)return null;var A=P[0],I=P.pop();if(I!==A){P[0]=I;e:for(var F=0,q=P.length,ae=q>>>1;F<ae;){var X=2*(F+1)-1,le=P[X],pe=X+1,ce=P[pe];if(0>r(le,I))pe<q&&0>r(ce,le)?(P[F]=ce,P[pe]=I,F=pe):(P[F]=le,P[X]=I,F=X);else if(pe<q&&0>r(ce,I))P[F]=ce,P[pe]=I,F=pe;else break e}}return A}function r(P,A){var I=P.sortIndex-A.sortIndex;return I!==0?I:P.id-A.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],f=1,u=null,d=3,m=!1,p=!1,x=!1,v=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(P){for(var A=t(c);A!==null;){if(A.callback===null)i(c);else if(A.startTime<=P)i(c),A.sortIndex=A.expirationTime,e(l,A);else break;A=t(c)}}function M(P){if(x=!1,y(P),!p)if(t(l)!==null)p=!0,O(E);else{var A=t(c);A!==null&&D(M,A.startTime-P)}}function E(P,A){p=!1,x&&(x=!1,h(S),S=-1),m=!0;var I=d;try{for(y(A),u=t(l);u!==null&&(!(u.expirationTime>A)||P&&!N());){var F=u.callback;if(typeof F=="function"){u.callback=null,d=u.priorityLevel;var q=F(u.expirationTime<=A);A=n.unstable_now(),typeof q=="function"?u.callback=q:u===t(l)&&i(l),y(A)}else i(l);u=t(l)}if(u!==null)var ae=!0;else{var X=t(c);X!==null&&D(M,X.startTime-A),ae=!1}return ae}finally{u=null,d=I,m=!1}}var w=!1,_=null,S=-1,C=5,T=-1;function N(){return!(n.unstable_now()-T<C)}function k(){if(_!==null){var P=n.unstable_now();T=P;var A=!0;try{A=_(!0,P)}finally{A?z():(w=!1,_=null)}}else w=!1}var z;if(typeof g=="function")z=function(){g(k)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,B=L.port2;L.port1.onmessage=k,z=function(){B.postMessage(null)}}else z=function(){v(k,0)};function O(P){_=P,w||(w=!0,z())}function D(P,A){S=v(function(){P(n.unstable_now())},A)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(P){P.callback=null},n.unstable_continueExecution=function(){p||m||(p=!0,O(E))},n.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<P?Math.floor(1e3/P):5},n.unstable_getCurrentPriorityLevel=function(){return d},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(P){switch(d){case 1:case 2:case 3:var A=3;break;default:A=d}var I=d;d=A;try{return P()}finally{d=I}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(P,A){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var I=d;d=P;try{return A()}finally{d=I}},n.unstable_scheduleCallback=function(P,A,I){var F=n.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?F+I:F):I=F,P){case 1:var q=-1;break;case 2:q=250;break;case 5:q=1073741823;break;case 4:q=1e4;break;default:q=5e3}return q=I+q,P={id:f++,callback:A,priorityLevel:P,startTime:I,expirationTime:q,sortIndex:-1},I>F?(P.sortIndex=I,e(c,P),t(l)===null&&P===t(c)&&(x?(h(S),S=-1):x=!0,D(M,I-F))):(P.sortIndex=q,e(l,P),p||m||(p=!0,O(E))),P},n.unstable_shouldYield=N,n.unstable_wrapCallback=function(P){var A=d;return function(){var I=d;d=A;try{return P.apply(this,arguments)}finally{d=I}}}})(hv);fv.exports=hv;var A1=fv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var R1=la,ci=A1;function be(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var dv=new Set,ya={};function As(n,e){go(n,e),go(n+"Capture",e)}function go(n,e){for(ya[n]=e,n=0;n<e.length;n++)dv.add(e[n])}var pr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),jf=Object.prototype.hasOwnProperty,C1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,pm={},mm={};function P1(n){return jf.call(mm,n)?!0:jf.call(pm,n)?!1:C1.test(n)?mm[n]=!0:(pm[n]=!0,!1)}function L1(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function I1(n,e,t,i){if(e===null||typeof e>"u"||L1(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Yn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Tn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){Tn[n]=new Yn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];Tn[e]=new Yn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){Tn[n]=new Yn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){Tn[n]=new Yn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){Tn[n]=new Yn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){Tn[n]=new Yn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){Tn[n]=new Yn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){Tn[n]=new Yn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){Tn[n]=new Yn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Gd=/[\-:]([a-z])/g;function Hd(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Gd,Hd);Tn[e]=new Yn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Gd,Hd);Tn[e]=new Yn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Gd,Hd);Tn[e]=new Yn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){Tn[n]=new Yn(n,1,!1,n.toLowerCase(),null,!1,!1)});Tn.xlinkHref=new Yn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){Tn[n]=new Yn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Vd(n,e,t,i){var r=Tn.hasOwnProperty(e)?Tn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(I1(e,t,r,i)&&(t=null),i||r===null?P1(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var xr=R1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,nl=Symbol.for("react.element"),$s=Symbol.for("react.portal"),Ks=Symbol.for("react.fragment"),Wd=Symbol.for("react.strict_mode"),eh=Symbol.for("react.profiler"),pv=Symbol.for("react.provider"),mv=Symbol.for("react.context"),Xd=Symbol.for("react.forward_ref"),th=Symbol.for("react.suspense"),nh=Symbol.for("react.suspense_list"),Yd=Symbol.for("react.memo"),Rr=Symbol.for("react.lazy"),gv=Symbol.for("react.offscreen"),gm=Symbol.iterator;function Fo(n){return n===null||typeof n!="object"?null:(n=gm&&n[gm]||n["@@iterator"],typeof n=="function"?n:null)}var Xt=Object.assign,Nu;function ta(n){if(Nu===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Nu=e&&e[1]||""}return`
`+Nu+n}var Uu=!1;function Fu(n,e){if(!n||Uu)return"";Uu=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Uu=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?ta(n):""}function D1(n){switch(n.tag){case 5:return ta(n.type);case 16:return ta("Lazy");case 13:return ta("Suspense");case 19:return ta("SuspenseList");case 0:case 2:case 15:return n=Fu(n.type,!1),n;case 11:return n=Fu(n.type.render,!1),n;case 1:return n=Fu(n.type,!0),n;default:return""}}function ih(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Ks:return"Fragment";case $s:return"Portal";case eh:return"Profiler";case Wd:return"StrictMode";case th:return"Suspense";case nh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case mv:return(n.displayName||"Context")+".Consumer";case pv:return(n._context.displayName||"Context")+".Provider";case Xd:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Yd:return e=n.displayName||null,e!==null?e:ih(n.type)||"Memo";case Rr:e=n._payload,n=n._init;try{return ih(n(e))}catch{}}return null}function N1(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ih(e);case 8:return e===Wd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Kr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function vv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function U1(n){var e=vv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function il(n){n._valueTracker||(n._valueTracker=U1(n))}function xv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=vv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function bc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function rh(n,e){var t=e.checked;return Xt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function vm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Kr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function _v(n,e){e=e.checked,e!=null&&Vd(n,"checked",e,!1)}function sh(n,e){_v(n,e);var t=Kr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?oh(n,e.type,t):e.hasOwnProperty("defaultValue")&&oh(n,e.type,Kr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function xm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function oh(n,e,t){(e!=="number"||bc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var na=Array.isArray;function lo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Kr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function ah(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(be(91));return Xt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function _m(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(be(92));if(na(t)){if(1<t.length)throw Error(be(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Kr(t)}}function yv(n,e){var t=Kr(e.value),i=Kr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function ym(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Mv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function lh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Mv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var rl,Sv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(rl=rl||document.createElement("div"),rl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=rl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Ma(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ua={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},F1=["Webkit","ms","Moz","O"];Object.keys(ua).forEach(function(n){F1.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),ua[e]=ua[n]})});function wv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||ua.hasOwnProperty(n)&&ua[n]?(""+e).trim():e+"px"}function Ev(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=wv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var z1=Xt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ch(n,e){if(e){if(z1[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(be(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(be(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(be(61))}if(e.style!=null&&typeof e.style!="object")throw Error(be(62))}}function uh(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var fh=null;function qd(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var hh=null,co=null,uo=null;function Mm(n){if(n=$a(n)){if(typeof hh!="function")throw Error(be(280));var e=n.stateNode;e&&(e=fu(e),hh(n.stateNode,n.type,e))}}function Tv(n){co?uo?uo.push(n):uo=[n]:co=n}function bv(){if(co){var n=co,e=uo;if(uo=co=null,Mm(n),e)for(n=0;n<e.length;n++)Mm(e[n])}}function Av(n,e){return n(e)}function Rv(){}var zu=!1;function Cv(n,e,t){if(zu)return n(e,t);zu=!0;try{return Av(n,e,t)}finally{zu=!1,(co!==null||uo!==null)&&(Rv(),bv())}}function Sa(n,e){var t=n.stateNode;if(t===null)return null;var i=fu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(be(231,e,typeof t));return t}var dh=!1;if(pr)try{var zo={};Object.defineProperty(zo,"passive",{get:function(){dh=!0}}),window.addEventListener("test",zo,zo),window.removeEventListener("test",zo,zo)}catch{dh=!1}function O1(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(f){this.onError(f)}}var fa=!1,Ac=null,Rc=!1,ph=null,k1={onError:function(n){fa=!0,Ac=n}};function B1(n,e,t,i,r,s,o,a,l){fa=!1,Ac=null,O1.apply(k1,arguments)}function G1(n,e,t,i,r,s,o,a,l){if(B1.apply(this,arguments),fa){if(fa){var c=Ac;fa=!1,Ac=null}else throw Error(be(198));Rc||(Rc=!0,ph=c)}}function Rs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Pv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Sm(n){if(Rs(n)!==n)throw Error(be(188))}function H1(n){var e=n.alternate;if(!e){if(e=Rs(n),e===null)throw Error(be(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Sm(r),n;if(s===i)return Sm(r),e;s=s.sibling}throw Error(be(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(be(189))}}if(t.alternate!==i)throw Error(be(190))}if(t.tag!==3)throw Error(be(188));return t.stateNode.current===t?n:e}function Lv(n){return n=H1(n),n!==null?Iv(n):null}function Iv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Iv(n);if(e!==null)return e;n=n.sibling}return null}var Dv=ci.unstable_scheduleCallback,wm=ci.unstable_cancelCallback,V1=ci.unstable_shouldYield,W1=ci.unstable_requestPaint,jt=ci.unstable_now,X1=ci.unstable_getCurrentPriorityLevel,$d=ci.unstable_ImmediatePriority,Nv=ci.unstable_UserBlockingPriority,Cc=ci.unstable_NormalPriority,Y1=ci.unstable_LowPriority,Uv=ci.unstable_IdlePriority,au=null,Qi=null;function q1(n){if(Qi&&typeof Qi.onCommitFiberRoot=="function")try{Qi.onCommitFiberRoot(au,n,void 0,(n.current.flags&128)===128)}catch{}}var Ni=Math.clz32?Math.clz32:Z1,$1=Math.log,K1=Math.LN2;function Z1(n){return n>>>=0,n===0?32:31-($1(n)/K1|0)|0}var sl=64,ol=4194304;function ia(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Pc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ia(a):(s&=o,s!==0&&(i=ia(s)))}else o=t&~r,o!==0?i=ia(o):s!==0&&(i=ia(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ni(e),r=1<<t,i|=n[t],e&=~r;return i}function Q1(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function J1(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ni(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=Q1(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function mh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Fv(){var n=sl;return sl<<=1,!(sl&4194240)&&(sl=64),n}function Ou(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Ya(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ni(e),n[e]=t}function j1(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ni(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Kd(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ni(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Tt=0;function zv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Ov,Zd,kv,Bv,Gv,gh=!1,al=[],Br=null,Gr=null,Hr=null,wa=new Map,Ea=new Map,Lr=[],ey="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Em(n,e){switch(n){case"focusin":case"focusout":Br=null;break;case"dragenter":case"dragleave":Gr=null;break;case"mouseover":case"mouseout":Hr=null;break;case"pointerover":case"pointerout":wa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ea.delete(e.pointerId)}}function Oo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=$a(e),e!==null&&Zd(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function ty(n,e,t,i,r){switch(e){case"focusin":return Br=Oo(Br,n,e,t,i,r),!0;case"dragenter":return Gr=Oo(Gr,n,e,t,i,r),!0;case"mouseover":return Hr=Oo(Hr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return wa.set(s,Oo(wa.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ea.set(s,Oo(Ea.get(s)||null,n,e,t,i,r)),!0}return!1}function Hv(n){var e=ds(n.target);if(e!==null){var t=Rs(e);if(t!==null){if(e=t.tag,e===13){if(e=Pv(t),e!==null){n.blockedOn=e,Gv(n.priority,function(){kv(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ac(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=vh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);fh=i,t.target.dispatchEvent(i),fh=null}else return e=$a(t),e!==null&&Zd(e),n.blockedOn=t,!1;e.shift()}return!0}function Tm(n,e,t){ac(n)&&t.delete(e)}function ny(){gh=!1,Br!==null&&ac(Br)&&(Br=null),Gr!==null&&ac(Gr)&&(Gr=null),Hr!==null&&ac(Hr)&&(Hr=null),wa.forEach(Tm),Ea.forEach(Tm)}function ko(n,e){n.blockedOn===e&&(n.blockedOn=null,gh||(gh=!0,ci.unstable_scheduleCallback(ci.unstable_NormalPriority,ny)))}function Ta(n){function e(r){return ko(r,n)}if(0<al.length){ko(al[0],n);for(var t=1;t<al.length;t++){var i=al[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Br!==null&&ko(Br,n),Gr!==null&&ko(Gr,n),Hr!==null&&ko(Hr,n),wa.forEach(e),Ea.forEach(e),t=0;t<Lr.length;t++)i=Lr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Lr.length&&(t=Lr[0],t.blockedOn===null);)Hv(t),t.blockedOn===null&&Lr.shift()}var fo=xr.ReactCurrentBatchConfig,Lc=!0;function iy(n,e,t,i){var r=Tt,s=fo.transition;fo.transition=null;try{Tt=1,Qd(n,e,t,i)}finally{Tt=r,fo.transition=s}}function ry(n,e,t,i){var r=Tt,s=fo.transition;fo.transition=null;try{Tt=4,Qd(n,e,t,i)}finally{Tt=r,fo.transition=s}}function Qd(n,e,t,i){if(Lc){var r=vh(n,e,t,i);if(r===null)$u(n,e,i,Ic,t),Em(n,i);else if(ty(r,n,e,t,i))i.stopPropagation();else if(Em(n,i),e&4&&-1<ey.indexOf(n)){for(;r!==null;){var s=$a(r);if(s!==null&&Ov(s),s=vh(n,e,t,i),s===null&&$u(n,e,i,Ic,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else $u(n,e,i,null,t)}}var Ic=null;function vh(n,e,t,i){if(Ic=null,n=qd(i),n=ds(n),n!==null)if(e=Rs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Pv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Ic=n,null}function Vv(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(X1()){case $d:return 1;case Nv:return 4;case Cc:case Y1:return 16;case Uv:return 536870912;default:return 16}default:return 16}}var Ur=null,Jd=null,lc=null;function Wv(){if(lc)return lc;var n,e=Jd,t=e.length,i,r="value"in Ur?Ur.value:Ur.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return lc=r.slice(n,1<i?1-i:void 0)}function cc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function ll(){return!0}function bm(){return!1}function fi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ll:bm,this.isPropagationStopped=bm,this}return Xt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ll)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ll)},persist:function(){},isPersistent:ll}),e}var Po={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jd=fi(Po),qa=Xt({},Po,{view:0,detail:0}),sy=fi(qa),ku,Bu,Bo,lu=Xt({},qa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ep,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Bo&&(Bo&&n.type==="mousemove"?(ku=n.screenX-Bo.screenX,Bu=n.screenY-Bo.screenY):Bu=ku=0,Bo=n),ku)},movementY:function(n){return"movementY"in n?n.movementY:Bu}}),Am=fi(lu),oy=Xt({},lu,{dataTransfer:0}),ay=fi(oy),ly=Xt({},qa,{relatedTarget:0}),Gu=fi(ly),cy=Xt({},Po,{animationName:0,elapsedTime:0,pseudoElement:0}),uy=fi(cy),fy=Xt({},Po,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),hy=fi(fy),dy=Xt({},Po,{data:0}),Rm=fi(dy),py={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},my={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},gy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vy(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=gy[n])?!!e[n]:!1}function ep(){return vy}var xy=Xt({},qa,{key:function(n){if(n.key){var e=py[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=cc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?my[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ep,charCode:function(n){return n.type==="keypress"?cc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?cc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),_y=fi(xy),yy=Xt({},lu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Cm=fi(yy),My=Xt({},qa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ep}),Sy=fi(My),wy=Xt({},Po,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ey=fi(wy),Ty=Xt({},lu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),by=fi(Ty),Ay=[9,13,27,32],tp=pr&&"CompositionEvent"in window,ha=null;pr&&"documentMode"in document&&(ha=document.documentMode);var Ry=pr&&"TextEvent"in window&&!ha,Xv=pr&&(!tp||ha&&8<ha&&11>=ha),Pm=" ",Lm=!1;function Yv(n,e){switch(n){case"keyup":return Ay.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qv(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Zs=!1;function Cy(n,e){switch(n){case"compositionend":return qv(e);case"keypress":return e.which!==32?null:(Lm=!0,Pm);case"textInput":return n=e.data,n===Pm&&Lm?null:n;default:return null}}function Py(n,e){if(Zs)return n==="compositionend"||!tp&&Yv(n,e)?(n=Wv(),lc=Jd=Ur=null,Zs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Xv&&e.locale!=="ko"?null:e.data;default:return null}}var Ly={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Im(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!Ly[n.type]:e==="textarea"}function $v(n,e,t,i){Tv(i),e=Dc(e,"onChange"),0<e.length&&(t=new jd("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var da=null,ba=null;function Iy(n){sx(n,0)}function cu(n){var e=js(n);if(xv(e))return n}function Dy(n,e){if(n==="change")return e}var Kv=!1;if(pr){var Hu;if(pr){var Vu="oninput"in document;if(!Vu){var Dm=document.createElement("div");Dm.setAttribute("oninput","return;"),Vu=typeof Dm.oninput=="function"}Hu=Vu}else Hu=!1;Kv=Hu&&(!document.documentMode||9<document.documentMode)}function Nm(){da&&(da.detachEvent("onpropertychange",Zv),ba=da=null)}function Zv(n){if(n.propertyName==="value"&&cu(ba)){var e=[];$v(e,ba,n,qd(n)),Cv(Iy,e)}}function Ny(n,e,t){n==="focusin"?(Nm(),da=e,ba=t,da.attachEvent("onpropertychange",Zv)):n==="focusout"&&Nm()}function Uy(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return cu(ba)}function Fy(n,e){if(n==="click")return cu(e)}function zy(n,e){if(n==="input"||n==="change")return cu(e)}function Oy(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Fi=typeof Object.is=="function"?Object.is:Oy;function Aa(n,e){if(Fi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!jf.call(e,r)||!Fi(n[r],e[r]))return!1}return!0}function Um(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Fm(n,e){var t=Um(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Um(t)}}function Qv(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Qv(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Jv(){for(var n=window,e=bc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=bc(n.document)}return e}function np(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function ky(n){var e=Jv(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Qv(t.ownerDocument.documentElement,t)){if(i!==null&&np(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Fm(t,s);var o=Fm(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var By=pr&&"documentMode"in document&&11>=document.documentMode,Qs=null,xh=null,pa=null,_h=!1;function zm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;_h||Qs==null||Qs!==bc(i)||(i=Qs,"selectionStart"in i&&np(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),pa&&Aa(pa,i)||(pa=i,i=Dc(xh,"onSelect"),0<i.length&&(e=new jd("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Qs)))}function cl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Js={animationend:cl("Animation","AnimationEnd"),animationiteration:cl("Animation","AnimationIteration"),animationstart:cl("Animation","AnimationStart"),transitionend:cl("Transition","TransitionEnd")},Wu={},jv={};pr&&(jv=document.createElement("div").style,"AnimationEvent"in window||(delete Js.animationend.animation,delete Js.animationiteration.animation,delete Js.animationstart.animation),"TransitionEvent"in window||delete Js.transitionend.transition);function uu(n){if(Wu[n])return Wu[n];if(!Js[n])return n;var e=Js[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in jv)return Wu[n]=e[t];return n}var ex=uu("animationend"),tx=uu("animationiteration"),nx=uu("animationstart"),ix=uu("transitionend"),rx=new Map,Om="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function es(n,e){rx.set(n,e),As(e,[n])}for(var Xu=0;Xu<Om.length;Xu++){var Yu=Om[Xu],Gy=Yu.toLowerCase(),Hy=Yu[0].toUpperCase()+Yu.slice(1);es(Gy,"on"+Hy)}es(ex,"onAnimationEnd");es(tx,"onAnimationIteration");es(nx,"onAnimationStart");es("dblclick","onDoubleClick");es("focusin","onFocus");es("focusout","onBlur");es(ix,"onTransitionEnd");go("onMouseEnter",["mouseout","mouseover"]);go("onMouseLeave",["mouseout","mouseover"]);go("onPointerEnter",["pointerout","pointerover"]);go("onPointerLeave",["pointerout","pointerover"]);As("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));As("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));As("onBeforeInput",["compositionend","keypress","textInput","paste"]);As("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));As("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));As("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ra="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Vy=new Set("cancel close invalid load scroll toggle".split(" ").concat(ra));function km(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,G1(i,e,void 0,n),n.currentTarget=null}function sx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;km(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;km(r,a,c),s=l}}}if(Rc)throw n=ph,Rc=!1,ph=null,n}function It(n,e){var t=e[Eh];t===void 0&&(t=e[Eh]=new Set);var i=n+"__bubble";t.has(i)||(ox(e,n,2,!1),t.add(i))}function qu(n,e,t){var i=0;e&&(i|=4),ox(t,n,i,e)}var ul="_reactListening"+Math.random().toString(36).slice(2);function Ra(n){if(!n[ul]){n[ul]=!0,dv.forEach(function(t){t!=="selectionchange"&&(Vy.has(t)||qu(t,!1,n),qu(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[ul]||(e[ul]=!0,qu("selectionchange",!1,e))}}function ox(n,e,t,i){switch(Vv(e)){case 1:var r=iy;break;case 4:r=ry;break;default:r=Qd}t=r.bind(null,e,t,n),r=void 0,!dh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function $u(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ds(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Cv(function(){var c=s,f=qd(t),u=[];e:{var d=rx.get(n);if(d!==void 0){var m=jd,p=n;switch(n){case"keypress":if(cc(t)===0)break e;case"keydown":case"keyup":m=_y;break;case"focusin":p="focus",m=Gu;break;case"focusout":p="blur",m=Gu;break;case"beforeblur":case"afterblur":m=Gu;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=ay;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Sy;break;case ex:case tx:case nx:m=uy;break;case ix:m=Ey;break;case"scroll":m=sy;break;case"wheel":m=by;break;case"copy":case"cut":case"paste":m=hy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Cm}var x=(e&4)!==0,v=!x&&n==="scroll",h=x?d!==null?d+"Capture":null:d;x=[];for(var g=c,y;g!==null;){y=g;var M=y.stateNode;if(y.tag===5&&M!==null&&(y=M,h!==null&&(M=Sa(g,h),M!=null&&x.push(Ca(g,M,y)))),v)break;g=g.return}0<x.length&&(d=new m(d,p,null,t,f),u.push({event:d,listeners:x}))}}if(!(e&7)){e:{if(d=n==="mouseover"||n==="pointerover",m=n==="mouseout"||n==="pointerout",d&&t!==fh&&(p=t.relatedTarget||t.fromElement)&&(ds(p)||p[mr]))break e;if((m||d)&&(d=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,m?(p=t.relatedTarget||t.toElement,m=c,p=p?ds(p):null,p!==null&&(v=Rs(p),p!==v||p.tag!==5&&p.tag!==6)&&(p=null)):(m=null,p=c),m!==p)){if(x=Am,M="onMouseLeave",h="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(x=Cm,M="onPointerLeave",h="onPointerEnter",g="pointer"),v=m==null?d:js(m),y=p==null?d:js(p),d=new x(M,g+"leave",m,t,f),d.target=v,d.relatedTarget=y,M=null,ds(f)===c&&(x=new x(h,g+"enter",p,t,f),x.target=y,x.relatedTarget=v,M=x),v=M,m&&p)t:{for(x=m,h=p,g=0,y=x;y;y=Is(y))g++;for(y=0,M=h;M;M=Is(M))y++;for(;0<g-y;)x=Is(x),g--;for(;0<y-g;)h=Is(h),y--;for(;g--;){if(x===h||h!==null&&x===h.alternate)break t;x=Is(x),h=Is(h)}x=null}else x=null;m!==null&&Bm(u,d,m,x,!1),p!==null&&v!==null&&Bm(u,v,p,x,!0)}}e:{if(d=c?js(c):window,m=d.nodeName&&d.nodeName.toLowerCase(),m==="select"||m==="input"&&d.type==="file")var E=Dy;else if(Im(d))if(Kv)E=zy;else{E=Uy;var w=Ny}else(m=d.nodeName)&&m.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(E=Fy);if(E&&(E=E(n,c))){$v(u,E,t,f);break e}w&&w(n,d,c),n==="focusout"&&(w=d._wrapperState)&&w.controlled&&d.type==="number"&&oh(d,"number",d.value)}switch(w=c?js(c):window,n){case"focusin":(Im(w)||w.contentEditable==="true")&&(Qs=w,xh=c,pa=null);break;case"focusout":pa=xh=Qs=null;break;case"mousedown":_h=!0;break;case"contextmenu":case"mouseup":case"dragend":_h=!1,zm(u,t,f);break;case"selectionchange":if(By)break;case"keydown":case"keyup":zm(u,t,f)}var _;if(tp)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Zs?Yv(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(Xv&&t.locale!=="ko"&&(Zs||S!=="onCompositionStart"?S==="onCompositionEnd"&&Zs&&(_=Wv()):(Ur=f,Jd="value"in Ur?Ur.value:Ur.textContent,Zs=!0)),w=Dc(c,S),0<w.length&&(S=new Rm(S,n,null,t,f),u.push({event:S,listeners:w}),_?S.data=_:(_=qv(t),_!==null&&(S.data=_)))),(_=Ry?Cy(n,t):Py(n,t))&&(c=Dc(c,"onBeforeInput"),0<c.length&&(f=new Rm("onBeforeInput","beforeinput",null,t,f),u.push({event:f,listeners:c}),f.data=_))}sx(u,e)})}function Ca(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Dc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Sa(n,t),s!=null&&i.unshift(Ca(n,s,r)),s=Sa(n,e),s!=null&&i.push(Ca(n,s,r))),n=n.return}return i}function Is(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Bm(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Sa(t,s),l!=null&&o.unshift(Ca(t,l,a))):r||(l=Sa(t,s),l!=null&&o.push(Ca(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var Wy=/\r\n?/g,Xy=/\u0000|\uFFFD/g;function Gm(n){return(typeof n=="string"?n:""+n).replace(Wy,`
`).replace(Xy,"")}function fl(n,e,t){if(e=Gm(e),Gm(n)!==e&&t)throw Error(be(425))}function Nc(){}var yh=null,Mh=null;function Sh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var wh=typeof setTimeout=="function"?setTimeout:void 0,Yy=typeof clearTimeout=="function"?clearTimeout:void 0,Hm=typeof Promise=="function"?Promise:void 0,qy=typeof queueMicrotask=="function"?queueMicrotask:typeof Hm<"u"?function(n){return Hm.resolve(null).then(n).catch($y)}:wh;function $y(n){setTimeout(function(){throw n})}function Ku(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ta(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ta(e)}function Vr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Vm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Lo=Math.random().toString(36).slice(2),Ki="__reactFiber$"+Lo,Pa="__reactProps$"+Lo,mr="__reactContainer$"+Lo,Eh="__reactEvents$"+Lo,Ky="__reactListeners$"+Lo,Zy="__reactHandles$"+Lo;function ds(n){var e=n[Ki];if(e)return e;for(var t=n.parentNode;t;){if(e=t[mr]||t[Ki]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Vm(n);n!==null;){if(t=n[Ki])return t;n=Vm(n)}return e}n=t,t=n.parentNode}return null}function $a(n){return n=n[Ki]||n[mr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function js(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(be(33))}function fu(n){return n[Pa]||null}var Th=[],eo=-1;function ts(n){return{current:n}}function Ut(n){0>eo||(n.current=Th[eo],Th[eo]=null,eo--)}function Ct(n,e){eo++,Th[eo]=n.current,n.current=e}var Zr={},Un=ts(Zr),jn=ts(!1),ys=Zr;function vo(n,e){var t=n.type.contextTypes;if(!t)return Zr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function ei(n){return n=n.childContextTypes,n!=null}function Uc(){Ut(jn),Ut(Un)}function Wm(n,e,t){if(Un.current!==Zr)throw Error(be(168));Ct(Un,e),Ct(jn,t)}function ax(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(be(108,N1(n)||"Unknown",r));return Xt({},t,i)}function Fc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Zr,ys=Un.current,Ct(Un,n),Ct(jn,jn.current),!0}function Xm(n,e,t){var i=n.stateNode;if(!i)throw Error(be(169));t?(n=ax(n,e,ys),i.__reactInternalMemoizedMergedChildContext=n,Ut(jn),Ut(Un),Ct(Un,n)):Ut(jn),Ct(jn,t)}var ar=null,hu=!1,Zu=!1;function lx(n){ar===null?ar=[n]:ar.push(n)}function Qy(n){hu=!0,lx(n)}function ns(){if(!Zu&&ar!==null){Zu=!0;var n=0,e=Tt;try{var t=ar;for(Tt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}ar=null,hu=!1}catch(r){throw ar!==null&&(ar=ar.slice(n+1)),Dv($d,ns),r}finally{Tt=e,Zu=!1}}return null}var to=[],no=0,zc=null,Oc=0,pi=[],mi=0,Ms=null,lr=1,cr="";function fs(n,e){to[no++]=Oc,to[no++]=zc,zc=n,Oc=e}function cx(n,e,t){pi[mi++]=lr,pi[mi++]=cr,pi[mi++]=Ms,Ms=n;var i=lr;n=cr;var r=32-Ni(i)-1;i&=~(1<<r),t+=1;var s=32-Ni(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,lr=1<<32-Ni(e)+r|t<<r|i,cr=s+n}else lr=1<<s|t<<r|i,cr=n}function ip(n){n.return!==null&&(fs(n,1),cx(n,1,0))}function rp(n){for(;n===zc;)zc=to[--no],to[no]=null,Oc=to[--no],to[no]=null;for(;n===Ms;)Ms=pi[--mi],pi[mi]=null,cr=pi[--mi],pi[mi]=null,lr=pi[--mi],pi[mi]=null}var li=null,ai=null,Ft=!1,Pi=null;function ux(n,e){var t=vi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Ym(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,li=n,ai=Vr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,li=n,ai=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Ms!==null?{id:lr,overflow:cr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=vi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,li=n,ai=null,!0):!1;default:return!1}}function bh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Ah(n){if(Ft){var e=ai;if(e){var t=e;if(!Ym(n,e)){if(bh(n))throw Error(be(418));e=Vr(t.nextSibling);var i=li;e&&Ym(n,e)?ux(i,t):(n.flags=n.flags&-4097|2,Ft=!1,li=n)}}else{if(bh(n))throw Error(be(418));n.flags=n.flags&-4097|2,Ft=!1,li=n}}}function qm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;li=n}function hl(n){if(n!==li)return!1;if(!Ft)return qm(n),Ft=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Sh(n.type,n.memoizedProps)),e&&(e=ai)){if(bh(n))throw fx(),Error(be(418));for(;e;)ux(n,e),e=Vr(e.nextSibling)}if(qm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(be(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ai=Vr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ai=null}}else ai=li?Vr(n.stateNode.nextSibling):null;return!0}function fx(){for(var n=ai;n;)n=Vr(n.nextSibling)}function xo(){ai=li=null,Ft=!1}function sp(n){Pi===null?Pi=[n]:Pi.push(n)}var Jy=xr.ReactCurrentBatchConfig;function Go(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(be(309));var i=t.stateNode}if(!i)throw Error(be(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(be(284));if(!t._owner)throw Error(be(290,n))}return n}function dl(n,e){throw n=Object.prototype.toString.call(e),Error(be(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function $m(n){var e=n._init;return e(n._payload)}function hx(n){function e(h,g){if(n){var y=h.deletions;y===null?(h.deletions=[g],h.flags|=16):y.push(g)}}function t(h,g){if(!n)return null;for(;g!==null;)e(h,g),g=g.sibling;return null}function i(h,g){for(h=new Map;g!==null;)g.key!==null?h.set(g.key,g):h.set(g.index,g),g=g.sibling;return h}function r(h,g){return h=qr(h,g),h.index=0,h.sibling=null,h}function s(h,g,y){return h.index=y,n?(y=h.alternate,y!==null?(y=y.index,y<g?(h.flags|=2,g):y):(h.flags|=2,g)):(h.flags|=1048576,g)}function o(h){return n&&h.alternate===null&&(h.flags|=2),h}function a(h,g,y,M){return g===null||g.tag!==6?(g=rf(y,h.mode,M),g.return=h,g):(g=r(g,y),g.return=h,g)}function l(h,g,y,M){var E=y.type;return E===Ks?f(h,g,y.props.children,M,y.key):g!==null&&(g.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Rr&&$m(E)===g.type)?(M=r(g,y.props),M.ref=Go(h,g,y),M.return=h,M):(M=gc(y.type,y.key,y.props,null,h.mode,M),M.ref=Go(h,g,y),M.return=h,M)}function c(h,g,y,M){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=sf(y,h.mode,M),g.return=h,g):(g=r(g,y.children||[]),g.return=h,g)}function f(h,g,y,M,E){return g===null||g.tag!==7?(g=xs(y,h.mode,M,E),g.return=h,g):(g=r(g,y),g.return=h,g)}function u(h,g,y){if(typeof g=="string"&&g!==""||typeof g=="number")return g=rf(""+g,h.mode,y),g.return=h,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case nl:return y=gc(g.type,g.key,g.props,null,h.mode,y),y.ref=Go(h,null,g),y.return=h,y;case $s:return g=sf(g,h.mode,y),g.return=h,g;case Rr:var M=g._init;return u(h,M(g._payload),y)}if(na(g)||Fo(g))return g=xs(g,h.mode,y,null),g.return=h,g;dl(h,g)}return null}function d(h,g,y,M){var E=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return E!==null?null:a(h,g,""+y,M);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case nl:return y.key===E?l(h,g,y,M):null;case $s:return y.key===E?c(h,g,y,M):null;case Rr:return E=y._init,d(h,g,E(y._payload),M)}if(na(y)||Fo(y))return E!==null?null:f(h,g,y,M,null);dl(h,y)}return null}function m(h,g,y,M,E){if(typeof M=="string"&&M!==""||typeof M=="number")return h=h.get(y)||null,a(g,h,""+M,E);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case nl:return h=h.get(M.key===null?y:M.key)||null,l(g,h,M,E);case $s:return h=h.get(M.key===null?y:M.key)||null,c(g,h,M,E);case Rr:var w=M._init;return m(h,g,y,w(M._payload),E)}if(na(M)||Fo(M))return h=h.get(y)||null,f(g,h,M,E,null);dl(g,M)}return null}function p(h,g,y,M){for(var E=null,w=null,_=g,S=g=0,C=null;_!==null&&S<y.length;S++){_.index>S?(C=_,_=null):C=_.sibling;var T=d(h,_,y[S],M);if(T===null){_===null&&(_=C);break}n&&_&&T.alternate===null&&e(h,_),g=s(T,g,S),w===null?E=T:w.sibling=T,w=T,_=C}if(S===y.length)return t(h,_),Ft&&fs(h,S),E;if(_===null){for(;S<y.length;S++)_=u(h,y[S],M),_!==null&&(g=s(_,g,S),w===null?E=_:w.sibling=_,w=_);return Ft&&fs(h,S),E}for(_=i(h,_);S<y.length;S++)C=m(_,h,S,y[S],M),C!==null&&(n&&C.alternate!==null&&_.delete(C.key===null?S:C.key),g=s(C,g,S),w===null?E=C:w.sibling=C,w=C);return n&&_.forEach(function(N){return e(h,N)}),Ft&&fs(h,S),E}function x(h,g,y,M){var E=Fo(y);if(typeof E!="function")throw Error(be(150));if(y=E.call(y),y==null)throw Error(be(151));for(var w=E=null,_=g,S=g=0,C=null,T=y.next();_!==null&&!T.done;S++,T=y.next()){_.index>S?(C=_,_=null):C=_.sibling;var N=d(h,_,T.value,M);if(N===null){_===null&&(_=C);break}n&&_&&N.alternate===null&&e(h,_),g=s(N,g,S),w===null?E=N:w.sibling=N,w=N,_=C}if(T.done)return t(h,_),Ft&&fs(h,S),E;if(_===null){for(;!T.done;S++,T=y.next())T=u(h,T.value,M),T!==null&&(g=s(T,g,S),w===null?E=T:w.sibling=T,w=T);return Ft&&fs(h,S),E}for(_=i(h,_);!T.done;S++,T=y.next())T=m(_,h,S,T.value,M),T!==null&&(n&&T.alternate!==null&&_.delete(T.key===null?S:T.key),g=s(T,g,S),w===null?E=T:w.sibling=T,w=T);return n&&_.forEach(function(k){return e(h,k)}),Ft&&fs(h,S),E}function v(h,g,y,M){if(typeof y=="object"&&y!==null&&y.type===Ks&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case nl:e:{for(var E=y.key,w=g;w!==null;){if(w.key===E){if(E=y.type,E===Ks){if(w.tag===7){t(h,w.sibling),g=r(w,y.props.children),g.return=h,h=g;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Rr&&$m(E)===w.type){t(h,w.sibling),g=r(w,y.props),g.ref=Go(h,w,y),g.return=h,h=g;break e}t(h,w);break}else e(h,w);w=w.sibling}y.type===Ks?(g=xs(y.props.children,h.mode,M,y.key),g.return=h,h=g):(M=gc(y.type,y.key,y.props,null,h.mode,M),M.ref=Go(h,g,y),M.return=h,h=M)}return o(h);case $s:e:{for(w=y.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){t(h,g.sibling),g=r(g,y.children||[]),g.return=h,h=g;break e}else{t(h,g);break}else e(h,g);g=g.sibling}g=sf(y,h.mode,M),g.return=h,h=g}return o(h);case Rr:return w=y._init,v(h,g,w(y._payload),M)}if(na(y))return p(h,g,y,M);if(Fo(y))return x(h,g,y,M);dl(h,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,g!==null&&g.tag===6?(t(h,g.sibling),g=r(g,y),g.return=h,h=g):(t(h,g),g=rf(y,h.mode,M),g.return=h,h=g),o(h)):t(h,g)}return v}var _o=hx(!0),dx=hx(!1),kc=ts(null),Bc=null,io=null,op=null;function ap(){op=io=Bc=null}function lp(n){var e=kc.current;Ut(kc),n._currentValue=e}function Rh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function ho(n,e){Bc=n,op=io=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Qn=!0),n.firstContext=null)}function _i(n){var e=n._currentValue;if(op!==n)if(n={context:n,memoizedValue:e,next:null},io===null){if(Bc===null)throw Error(be(308));io=n,Bc.dependencies={lanes:0,firstContext:n}}else io=io.next=n;return e}var ps=null;function cp(n){ps===null?ps=[n]:ps.push(n)}function px(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,cp(e)):(t.next=r.next,r.next=t),e.interleaved=t,gr(n,i)}function gr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Cr=!1;function up(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function mx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function fr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Wr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,vt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,gr(n,t)}return r=i.interleaved,r===null?(e.next=e,cp(i)):(e.next=r.next,r.next=e),i.interleaved=e,gr(n,t)}function uc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Kd(n,t)}}function Km(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Gc(n,e,t,i){var r=n.updateQueue;Cr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var f=n.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=c:a.next=c,f.lastBaseUpdate=l))}if(s!==null){var u=r.baseState;o=0,f=c=l=null,a=s;do{var d=a.lane,m=a.eventTime;if((i&d)===d){f!==null&&(f=f.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var p=n,x=a;switch(d=e,m=t,x.tag){case 1:if(p=x.payload,typeof p=="function"){u=p.call(m,u,d);break e}u=p;break e;case 3:p.flags=p.flags&-65537|128;case 0:if(p=x.payload,d=typeof p=="function"?p.call(m,u,d):p,d==null)break e;u=Xt({},u,d);break e;case 2:Cr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else m={eventTime:m,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(c=f=m,l=u):f=f.next=m,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(f===null&&(l=u),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ws|=o,n.lanes=o,n.memoizedState=u}}function Zm(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(be(191,r));r.call(i)}}}var Ka={},Ji=ts(Ka),La=ts(Ka),Ia=ts(Ka);function ms(n){if(n===Ka)throw Error(be(174));return n}function fp(n,e){switch(Ct(Ia,e),Ct(La,n),Ct(Ji,Ka),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:lh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=lh(e,n)}Ut(Ji),Ct(Ji,e)}function yo(){Ut(Ji),Ut(La),Ut(Ia)}function gx(n){ms(Ia.current);var e=ms(Ji.current),t=lh(e,n.type);e!==t&&(Ct(La,n),Ct(Ji,t))}function hp(n){La.current===n&&(Ut(Ji),Ut(La))}var Ht=ts(0);function Hc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Qu=[];function dp(){for(var n=0;n<Qu.length;n++)Qu[n]._workInProgressVersionPrimary=null;Qu.length=0}var fc=xr.ReactCurrentDispatcher,Ju=xr.ReactCurrentBatchConfig,Ss=0,Wt=null,sn=null,dn=null,Vc=!1,ma=!1,Da=0,jy=0;function An(){throw Error(be(321))}function pp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Fi(n[t],e[t]))return!1;return!0}function mp(n,e,t,i,r,s){if(Ss=s,Wt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,fc.current=n===null||n.memoizedState===null?iM:rM,n=t(i,r),ma){s=0;do{if(ma=!1,Da=0,25<=s)throw Error(be(301));s+=1,dn=sn=null,e.updateQueue=null,fc.current=sM,n=t(i,r)}while(ma)}if(fc.current=Wc,e=sn!==null&&sn.next!==null,Ss=0,dn=sn=Wt=null,Vc=!1,e)throw Error(be(300));return n}function gp(){var n=Da!==0;return Da=0,n}function qi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?Wt.memoizedState=dn=n:dn=dn.next=n,dn}function yi(){if(sn===null){var n=Wt.alternate;n=n!==null?n.memoizedState:null}else n=sn.next;var e=dn===null?Wt.memoizedState:dn.next;if(e!==null)dn=e,sn=n;else{if(n===null)throw Error(be(310));sn=n,n={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},dn===null?Wt.memoizedState=dn=n:dn=dn.next=n}return dn}function Na(n,e){return typeof e=="function"?e(n):e}function ju(n){var e=yi(),t=e.queue;if(t===null)throw Error(be(311));t.lastRenderedReducer=n;var i=sn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var f=c.lane;if((Ss&f)===f)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var u={lane:f,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=u,o=i):l=l.next=u,Wt.lanes|=f,ws|=f}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Fi(i,e.memoizedState)||(Qn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Wt.lanes|=s,ws|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function ef(n){var e=yi(),t=e.queue;if(t===null)throw Error(be(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Fi(s,e.memoizedState)||(Qn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function vx(){}function xx(n,e){var t=Wt,i=yi(),r=e(),s=!Fi(i.memoizedState,r);if(s&&(i.memoizedState=r,Qn=!0),i=i.queue,vp(Mx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||dn!==null&&dn.memoizedState.tag&1){if(t.flags|=2048,Ua(9,yx.bind(null,t,i,r,e),void 0,null),mn===null)throw Error(be(349));Ss&30||_x(t,e,r)}return r}function _x(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Wt.updateQueue,e===null?(e={lastEffect:null,stores:null},Wt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function yx(n,e,t,i){e.value=t,e.getSnapshot=i,Sx(e)&&wx(n)}function Mx(n,e,t){return t(function(){Sx(e)&&wx(n)})}function Sx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Fi(n,t)}catch{return!0}}function wx(n){var e=gr(n,1);e!==null&&Ui(e,n,1,-1)}function Qm(n){var e=qi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Na,lastRenderedState:n},e.queue=n,n=n.dispatch=nM.bind(null,Wt,n),[e.memoizedState,n]}function Ua(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Wt.updateQueue,e===null?(e={lastEffect:null,stores:null},Wt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Ex(){return yi().memoizedState}function hc(n,e,t,i){var r=qi();Wt.flags|=n,r.memoizedState=Ua(1|e,t,void 0,i===void 0?null:i)}function du(n,e,t,i){var r=yi();i=i===void 0?null:i;var s=void 0;if(sn!==null){var o=sn.memoizedState;if(s=o.destroy,i!==null&&pp(i,o.deps)){r.memoizedState=Ua(e,t,s,i);return}}Wt.flags|=n,r.memoizedState=Ua(1|e,t,s,i)}function Jm(n,e){return hc(8390656,8,n,e)}function vp(n,e){return du(2048,8,n,e)}function Tx(n,e){return du(4,2,n,e)}function bx(n,e){return du(4,4,n,e)}function Ax(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Rx(n,e,t){return t=t!=null?t.concat([n]):null,du(4,4,Ax.bind(null,e,n),t)}function xp(){}function Cx(n,e){var t=yi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&pp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Px(n,e){var t=yi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&pp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Lx(n,e,t){return Ss&21?(Fi(t,e)||(t=Fv(),Wt.lanes|=t,ws|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Qn=!0),n.memoizedState=t)}function eM(n,e){var t=Tt;Tt=t!==0&&4>t?t:4,n(!0);var i=Ju.transition;Ju.transition={};try{n(!1),e()}finally{Tt=t,Ju.transition=i}}function Ix(){return yi().memoizedState}function tM(n,e,t){var i=Yr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Dx(n))Nx(e,t);else if(t=px(n,e,t,i),t!==null){var r=Gn();Ui(t,n,i,r),Ux(t,e,i)}}function nM(n,e,t){var i=Yr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Dx(n))Nx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Fi(a,o)){var l=e.interleaved;l===null?(r.next=r,cp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=px(n,e,r,i),t!==null&&(r=Gn(),Ui(t,n,i,r),Ux(t,e,i))}}function Dx(n){var e=n.alternate;return n===Wt||e!==null&&e===Wt}function Nx(n,e){ma=Vc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Ux(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Kd(n,t)}}var Wc={readContext:_i,useCallback:An,useContext:An,useEffect:An,useImperativeHandle:An,useInsertionEffect:An,useLayoutEffect:An,useMemo:An,useReducer:An,useRef:An,useState:An,useDebugValue:An,useDeferredValue:An,useTransition:An,useMutableSource:An,useSyncExternalStore:An,useId:An,unstable_isNewReconciler:!1},iM={readContext:_i,useCallback:function(n,e){return qi().memoizedState=[n,e===void 0?null:e],n},useContext:_i,useEffect:Jm,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,hc(4194308,4,Ax.bind(null,e,n),t)},useLayoutEffect:function(n,e){return hc(4194308,4,n,e)},useInsertionEffect:function(n,e){return hc(4,2,n,e)},useMemo:function(n,e){var t=qi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=qi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=tM.bind(null,Wt,n),[i.memoizedState,n]},useRef:function(n){var e=qi();return n={current:n},e.memoizedState=n},useState:Qm,useDebugValue:xp,useDeferredValue:function(n){return qi().memoizedState=n},useTransition:function(){var n=Qm(!1),e=n[0];return n=eM.bind(null,n[1]),qi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Wt,r=qi();if(Ft){if(t===void 0)throw Error(be(407));t=t()}else{if(t=e(),mn===null)throw Error(be(349));Ss&30||_x(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,Jm(Mx.bind(null,i,s,n),[n]),i.flags|=2048,Ua(9,yx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=qi(),e=mn.identifierPrefix;if(Ft){var t=cr,i=lr;t=(i&~(1<<32-Ni(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Da++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=jy++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},rM={readContext:_i,useCallback:Cx,useContext:_i,useEffect:vp,useImperativeHandle:Rx,useInsertionEffect:Tx,useLayoutEffect:bx,useMemo:Px,useReducer:ju,useRef:Ex,useState:function(){return ju(Na)},useDebugValue:xp,useDeferredValue:function(n){var e=yi();return Lx(e,sn.memoizedState,n)},useTransition:function(){var n=ju(Na)[0],e=yi().memoizedState;return[n,e]},useMutableSource:vx,useSyncExternalStore:xx,useId:Ix,unstable_isNewReconciler:!1},sM={readContext:_i,useCallback:Cx,useContext:_i,useEffect:vp,useImperativeHandle:Rx,useInsertionEffect:Tx,useLayoutEffect:bx,useMemo:Px,useReducer:ef,useRef:Ex,useState:function(){return ef(Na)},useDebugValue:xp,useDeferredValue:function(n){var e=yi();return sn===null?e.memoizedState=n:Lx(e,sn.memoizedState,n)},useTransition:function(){var n=ef(Na)[0],e=yi().memoizedState;return[n,e]},useMutableSource:vx,useSyncExternalStore:xx,useId:Ix,unstable_isNewReconciler:!1};function Ri(n,e){if(n&&n.defaultProps){e=Xt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Ch(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Xt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var pu={isMounted:function(n){return(n=n._reactInternals)?Rs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Gn(),r=Yr(n),s=fr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Wr(n,s,r),e!==null&&(Ui(e,n,r,i),uc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Gn(),r=Yr(n),s=fr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Wr(n,s,r),e!==null&&(Ui(e,n,r,i),uc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Gn(),i=Yr(n),r=fr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Wr(n,r,i),e!==null&&(Ui(e,n,i,t),uc(e,n,i))}};function jm(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Aa(t,i)||!Aa(r,s):!0}function Fx(n,e,t){var i=!1,r=Zr,s=e.contextType;return typeof s=="object"&&s!==null?s=_i(s):(r=ei(e)?ys:Un.current,i=e.contextTypes,s=(i=i!=null)?vo(n,r):Zr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=pu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function e0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&pu.enqueueReplaceState(e,e.state,null)}function Ph(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},up(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=_i(s):(s=ei(e)?ys:Un.current,r.context=vo(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Ch(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&pu.enqueueReplaceState(r,r.state,null),Gc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Mo(n,e){try{var t="",i=e;do t+=D1(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function tf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Lh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var oM=typeof WeakMap=="function"?WeakMap:Map;function zx(n,e,t){t=fr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Yc||(Yc=!0,Gh=i),Lh(n,e)},t}function Ox(n,e,t){t=fr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Lh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Lh(n,e),typeof i!="function"&&(Xr===null?Xr=new Set([this]):Xr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function t0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new oM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=yM.bind(null,n,e,t),e.then(n,n))}function n0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function i0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=fr(-1,1),e.tag=2,Wr(t,e,1))),t.lanes|=1),n)}var aM=xr.ReactCurrentOwner,Qn=!1;function kn(n,e,t,i){e.child=n===null?dx(e,null,t,i):_o(e,n.child,t,i)}function r0(n,e,t,i,r){t=t.render;var s=e.ref;return ho(e,r),i=mp(n,e,t,i,s,r),t=gp(),n!==null&&!Qn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,vr(n,e,r)):(Ft&&t&&ip(e),e.flags|=1,kn(n,e,i,r),e.child)}function s0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!bp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,kx(n,e,s,i,r)):(n=gc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Aa,t(o,i)&&n.ref===e.ref)return vr(n,e,r)}return e.flags|=1,n=qr(s,i),n.ref=e.ref,n.return=e,e.child=n}function kx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Aa(s,i)&&n.ref===e.ref)if(Qn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Qn=!0);else return e.lanes=n.lanes,vr(n,e,r)}return Ih(n,e,t,i,r)}function Bx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ct(so,si),si|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Ct(so,si),si|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Ct(so,si),si|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Ct(so,si),si|=i;return kn(n,e,r,t),e.child}function Gx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Ih(n,e,t,i,r){var s=ei(t)?ys:Un.current;return s=vo(e,s),ho(e,r),t=mp(n,e,t,i,s,r),i=gp(),n!==null&&!Qn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,vr(n,e,r)):(Ft&&i&&ip(e),e.flags|=1,kn(n,e,t,r),e.child)}function o0(n,e,t,i,r){if(ei(t)){var s=!0;Fc(e)}else s=!1;if(ho(e,r),e.stateNode===null)dc(n,e),Fx(e,t,i),Ph(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=_i(c):(c=ei(t)?ys:Un.current,c=vo(e,c));var f=t.getDerivedStateFromProps,u=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";u||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&e0(e,o,i,c),Cr=!1;var d=e.memoizedState;o.state=d,Gc(e,i,o,r),l=e.memoizedState,a!==i||d!==l||jn.current||Cr?(typeof f=="function"&&(Ch(e,t,f,i),l=e.memoizedState),(a=Cr||jm(e,t,a,i,d,l,c))?(u||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,mx(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:Ri(e.type,a),o.props=c,u=e.pendingProps,d=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=_i(l):(l=ei(t)?ys:Un.current,l=vo(e,l));var m=t.getDerivedStateFromProps;(f=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==u||d!==l)&&e0(e,o,i,l),Cr=!1,d=e.memoizedState,o.state=d,Gc(e,i,o,r);var p=e.memoizedState;a!==u||d!==p||jn.current||Cr?(typeof m=="function"&&(Ch(e,t,m,i),p=e.memoizedState),(c=Cr||jm(e,t,c,i,d,p,l)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,p,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,p,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=p),o.props=i,o.state=p,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return Dh(n,e,t,i,s,r)}function Dh(n,e,t,i,r,s){Gx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Xm(e,t,!1),vr(n,e,s);i=e.stateNode,aM.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=_o(e,n.child,null,s),e.child=_o(e,null,a,s)):kn(n,e,a,s),e.memoizedState=i.state,r&&Xm(e,t,!0),e.child}function Hx(n){var e=n.stateNode;e.pendingContext?Wm(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Wm(n,e.context,!1),fp(n,e.containerInfo)}function a0(n,e,t,i,r){return xo(),sp(r),e.flags|=256,kn(n,e,t,i),e.child}var Nh={dehydrated:null,treeContext:null,retryLane:0};function Uh(n){return{baseLanes:n,cachePool:null,transitions:null}}function Vx(n,e,t){var i=e.pendingProps,r=Ht.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Ct(Ht,r&1),n===null)return Ah(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=vu(o,i,0,null),n=xs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Uh(t),e.memoizedState=Nh,n):_p(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return lM(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=qr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=qr(a,s):(s=xs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Uh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Nh,i}return s=n.child,n=s.sibling,i=qr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function _p(n,e){return e=vu({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function pl(n,e,t,i){return i!==null&&sp(i),_o(e,n.child,null,t),n=_p(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function lM(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=tf(Error(be(422))),pl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=vu({mode:"visible",children:i.children},r,0,null),s=xs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&_o(e,n.child,null,o),e.child.memoizedState=Uh(o),e.memoizedState=Nh,s);if(!(e.mode&1))return pl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(be(419)),i=tf(s,i,void 0),pl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Qn||a){if(i=mn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,gr(n,r),Ui(i,n,r,-1))}return Tp(),i=tf(Error(be(421))),pl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=MM.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ai=Vr(r.nextSibling),li=e,Ft=!0,Pi=null,n!==null&&(pi[mi++]=lr,pi[mi++]=cr,pi[mi++]=Ms,lr=n.id,cr=n.overflow,Ms=e),e=_p(e,i.children),e.flags|=4096,e)}function l0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Rh(n.return,e,t)}function nf(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Wx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(kn(n,e,i.children,t),i=Ht.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&l0(n,t,e);else if(n.tag===19)l0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Ct(Ht,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Hc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),nf(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Hc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}nf(e,!0,t,null,s);break;case"together":nf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function dc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function vr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ws|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(be(153));if(e.child!==null){for(n=e.child,t=qr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=qr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function cM(n,e,t){switch(e.tag){case 3:Hx(e),xo();break;case 5:gx(e);break;case 1:ei(e.type)&&Fc(e);break;case 4:fp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ct(kc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ct(Ht,Ht.current&1),e.flags|=128,null):t&e.child.childLanes?Vx(n,e,t):(Ct(Ht,Ht.current&1),n=vr(n,e,t),n!==null?n.sibling:null);Ct(Ht,Ht.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Wx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ct(Ht,Ht.current),i)break;return null;case 22:case 23:return e.lanes=0,Bx(n,e,t)}return vr(n,e,t)}var Xx,Fh,Yx,qx;Xx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Fh=function(){};Yx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ms(Ji.current);var s=null;switch(t){case"input":r=rh(n,r),i=rh(n,i),s=[];break;case"select":r=Xt({},r,{value:void 0}),i=Xt({},i,{value:void 0}),s=[];break;case"textarea":r=ah(n,r),i=ah(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Nc)}ch(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(ya.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(ya.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&It("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};qx=function(n,e,t,i){t!==i&&(e.flags|=4)};function Ho(n,e){if(!Ft)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Rn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function uM(n,e,t){var i=e.pendingProps;switch(rp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Rn(e),null;case 1:return ei(e.type)&&Uc(),Rn(e),null;case 3:return i=e.stateNode,yo(),Ut(jn),Ut(Un),dp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(hl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Pi!==null&&(Wh(Pi),Pi=null))),Fh(n,e),Rn(e),null;case 5:hp(e);var r=ms(Ia.current);if(t=e.type,n!==null&&e.stateNode!=null)Yx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(be(166));return Rn(e),null}if(n=ms(Ji.current),hl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Ki]=e,i[Pa]=s,n=(e.mode&1)!==0,t){case"dialog":It("cancel",i),It("close",i);break;case"iframe":case"object":case"embed":It("load",i);break;case"video":case"audio":for(r=0;r<ra.length;r++)It(ra[r],i);break;case"source":It("error",i);break;case"img":case"image":case"link":It("error",i),It("load",i);break;case"details":It("toggle",i);break;case"input":vm(i,s),It("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},It("invalid",i);break;case"textarea":_m(i,s),It("invalid",i)}ch(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&fl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&fl(i.textContent,a,n),r=["children",""+a]):ya.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&It("scroll",i)}switch(t){case"input":il(i),xm(i,s,!0);break;case"textarea":il(i),ym(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Nc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Mv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Ki]=e,n[Pa]=i,Xx(n,e,!1,!1),e.stateNode=n;e:{switch(o=uh(t,i),t){case"dialog":It("cancel",n),It("close",n),r=i;break;case"iframe":case"object":case"embed":It("load",n),r=i;break;case"video":case"audio":for(r=0;r<ra.length;r++)It(ra[r],n);r=i;break;case"source":It("error",n),r=i;break;case"img":case"image":case"link":It("error",n),It("load",n),r=i;break;case"details":It("toggle",n),r=i;break;case"input":vm(n,i),r=rh(n,i),It("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Xt({},i,{value:void 0}),It("invalid",n);break;case"textarea":_m(n,i),r=ah(n,i),It("invalid",n);break;default:r=i}ch(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Ev(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Sv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Ma(n,l):typeof l=="number"&&Ma(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ya.hasOwnProperty(s)?l!=null&&s==="onScroll"&&It("scroll",n):l!=null&&Vd(n,s,l,o))}switch(t){case"input":il(n),xm(n,i,!1);break;case"textarea":il(n),ym(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Kr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?lo(n,!!i.multiple,s,!1):i.defaultValue!=null&&lo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Nc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Rn(e),null;case 6:if(n&&e.stateNode!=null)qx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(be(166));if(t=ms(Ia.current),ms(Ji.current),hl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Ki]=e,(s=i.nodeValue!==t)&&(n=li,n!==null))switch(n.tag){case 3:fl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&fl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Ki]=e,e.stateNode=i}return Rn(e),null;case 13:if(Ut(Ht),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ft&&ai!==null&&e.mode&1&&!(e.flags&128))fx(),xo(),e.flags|=98560,s=!1;else if(s=hl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(be(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(be(317));s[Ki]=e}else xo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Rn(e),s=!1}else Pi!==null&&(Wh(Pi),Pi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ht.current&1?an===0&&(an=3):Tp())),e.updateQueue!==null&&(e.flags|=4),Rn(e),null);case 4:return yo(),Fh(n,e),n===null&&Ra(e.stateNode.containerInfo),Rn(e),null;case 10:return lp(e.type._context),Rn(e),null;case 17:return ei(e.type)&&Uc(),Rn(e),null;case 19:if(Ut(Ht),s=e.memoizedState,s===null)return Rn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Ho(s,!1);else{if(an!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Hc(n),o!==null){for(e.flags|=128,Ho(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Ct(Ht,Ht.current&1|2),e.child}n=n.sibling}s.tail!==null&&jt()>So&&(e.flags|=128,i=!0,Ho(s,!1),e.lanes=4194304)}else{if(!i)if(n=Hc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Ho(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Ft)return Rn(e),null}else 2*jt()-s.renderingStartTime>So&&t!==1073741824&&(e.flags|=128,i=!0,Ho(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=jt(),e.sibling=null,t=Ht.current,Ct(Ht,i?t&1|2:t&1),e):(Rn(e),null);case 22:case 23:return Ep(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?si&1073741824&&(Rn(e),e.subtreeFlags&6&&(e.flags|=8192)):Rn(e),null;case 24:return null;case 25:return null}throw Error(be(156,e.tag))}function fM(n,e){switch(rp(e),e.tag){case 1:return ei(e.type)&&Uc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return yo(),Ut(jn),Ut(Un),dp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return hp(e),null;case 13:if(Ut(Ht),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(be(340));xo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ut(Ht),null;case 4:return yo(),null;case 10:return lp(e.type._context),null;case 22:case 23:return Ep(),null;case 24:return null;default:return null}}var ml=!1,Ln=!1,hM=typeof WeakSet=="function"?WeakSet:Set,Ge=null;function ro(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Kt(n,e,i)}else t.current=null}function zh(n,e,t){try{t()}catch(i){Kt(n,e,i)}}var c0=!1;function dM(n,e){if(yh=Lc,n=Jv(),np(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,f=0,u=n,d=null;t:for(;;){for(var m;u!==t||r!==0&&u.nodeType!==3||(a=o+r),u!==s||i!==0&&u.nodeType!==3||(l=o+i),u.nodeType===3&&(o+=u.nodeValue.length),(m=u.firstChild)!==null;)d=u,u=m;for(;;){if(u===n)break t;if(d===t&&++c===r&&(a=o),d===s&&++f===i&&(l=o),(m=u.nextSibling)!==null)break;u=d,d=u.parentNode}u=m}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Mh={focusedElem:n,selectionRange:t},Lc=!1,Ge=e;Ge!==null;)if(e=Ge,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ge=n;else for(;Ge!==null;){e=Ge;try{var p=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(p!==null){var x=p.memoizedProps,v=p.memoizedState,h=e.stateNode,g=h.getSnapshotBeforeUpdate(e.elementType===e.type?x:Ri(e.type,x),v);h.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(be(163))}}catch(M){Kt(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,Ge=n;break}Ge=e.return}return p=c0,c0=!1,p}function ga(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&zh(e,t,s)}r=r.next}while(r!==i)}}function mu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Oh(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function $x(n){var e=n.alternate;e!==null&&(n.alternate=null,$x(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Ki],delete e[Pa],delete e[Eh],delete e[Ky],delete e[Zy])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Kx(n){return n.tag===5||n.tag===3||n.tag===4}function u0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Kx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function kh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Nc));else if(i!==4&&(n=n.child,n!==null))for(kh(n,e,t),n=n.sibling;n!==null;)kh(n,e,t),n=n.sibling}function Bh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Bh(n,e,t),n=n.sibling;n!==null;)Bh(n,e,t),n=n.sibling}var xn=null,Ci=!1;function yr(n,e,t){for(t=t.child;t!==null;)Zx(n,e,t),t=t.sibling}function Zx(n,e,t){if(Qi&&typeof Qi.onCommitFiberUnmount=="function")try{Qi.onCommitFiberUnmount(au,t)}catch{}switch(t.tag){case 5:Ln||ro(t,e);case 6:var i=xn,r=Ci;xn=null,yr(n,e,t),xn=i,Ci=r,xn!==null&&(Ci?(n=xn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):xn.removeChild(t.stateNode));break;case 18:xn!==null&&(Ci?(n=xn,t=t.stateNode,n.nodeType===8?Ku(n.parentNode,t):n.nodeType===1&&Ku(n,t),Ta(n)):Ku(xn,t.stateNode));break;case 4:i=xn,r=Ci,xn=t.stateNode.containerInfo,Ci=!0,yr(n,e,t),xn=i,Ci=r;break;case 0:case 11:case 14:case 15:if(!Ln&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&zh(t,e,o),r=r.next}while(r!==i)}yr(n,e,t);break;case 1:if(!Ln&&(ro(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Kt(t,e,a)}yr(n,e,t);break;case 21:yr(n,e,t);break;case 22:t.mode&1?(Ln=(i=Ln)||t.memoizedState!==null,yr(n,e,t),Ln=i):yr(n,e,t);break;default:yr(n,e,t)}}function f0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new hM),e.forEach(function(i){var r=SM.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function wi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:xn=a.stateNode,Ci=!1;break e;case 3:xn=a.stateNode.containerInfo,Ci=!0;break e;case 4:xn=a.stateNode.containerInfo,Ci=!0;break e}a=a.return}if(xn===null)throw Error(be(160));Zx(s,o,r),xn=null,Ci=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Kt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Qx(e,n),e=e.sibling}function Qx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(wi(e,n),Vi(n),i&4){try{ga(3,n,n.return),mu(3,n)}catch(x){Kt(n,n.return,x)}try{ga(5,n,n.return)}catch(x){Kt(n,n.return,x)}}break;case 1:wi(e,n),Vi(n),i&512&&t!==null&&ro(t,t.return);break;case 5:if(wi(e,n),Vi(n),i&512&&t!==null&&ro(t,t.return),n.flags&32){var r=n.stateNode;try{Ma(r,"")}catch(x){Kt(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&_v(r,s),uh(a,o);var c=uh(a,s);for(o=0;o<l.length;o+=2){var f=l[o],u=l[o+1];f==="style"?Ev(r,u):f==="dangerouslySetInnerHTML"?Sv(r,u):f==="children"?Ma(r,u):Vd(r,f,u,c)}switch(a){case"input":sh(r,s);break;case"textarea":yv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?lo(r,!!s.multiple,m,!1):d!==!!s.multiple&&(s.defaultValue!=null?lo(r,!!s.multiple,s.defaultValue,!0):lo(r,!!s.multiple,s.multiple?[]:"",!1))}r[Pa]=s}catch(x){Kt(n,n.return,x)}}break;case 6:if(wi(e,n),Vi(n),i&4){if(n.stateNode===null)throw Error(be(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){Kt(n,n.return,x)}}break;case 3:if(wi(e,n),Vi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ta(e.containerInfo)}catch(x){Kt(n,n.return,x)}break;case 4:wi(e,n),Vi(n);break;case 13:wi(e,n),Vi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Sp=jt())),i&4&&f0(n);break;case 22:if(f=t!==null&&t.memoizedState!==null,n.mode&1?(Ln=(c=Ln)||f,wi(e,n),Ln=c):wi(e,n),Vi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!f&&n.mode&1)for(Ge=n,f=n.child;f!==null;){for(u=Ge=f;Ge!==null;){switch(d=Ge,m=d.child,d.tag){case 0:case 11:case 14:case 15:ga(4,d,d.return);break;case 1:ro(d,d.return);var p=d.stateNode;if(typeof p.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,p.props=e.memoizedProps,p.state=e.memoizedState,p.componentWillUnmount()}catch(x){Kt(i,t,x)}}break;case 5:ro(d,d.return);break;case 22:if(d.memoizedState!==null){d0(u);continue}}m!==null?(m.return=d,Ge=m):d0(u)}f=f.sibling}e:for(f=null,u=n;;){if(u.tag===5){if(f===null){f=u;try{r=u.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=u.stateNode,l=u.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=wv("display",o))}catch(x){Kt(n,n.return,x)}}}else if(u.tag===6){if(f===null)try{u.stateNode.nodeValue=c?"":u.memoizedProps}catch(x){Kt(n,n.return,x)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===n)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===n)break e;for(;u.sibling===null;){if(u.return===null||u.return===n)break e;f===u&&(f=null),u=u.return}f===u&&(f=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:wi(e,n),Vi(n),i&4&&f0(n);break;case 21:break;default:wi(e,n),Vi(n)}}function Vi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Kx(t)){var i=t;break e}t=t.return}throw Error(be(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ma(r,""),i.flags&=-33);var s=u0(n);Bh(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=u0(n);kh(n,a,o);break;default:throw Error(be(161))}}catch(l){Kt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function pM(n,e,t){Ge=n,Jx(n)}function Jx(n,e,t){for(var i=(n.mode&1)!==0;Ge!==null;){var r=Ge,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||ml;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Ln;a=ml;var c=Ln;if(ml=o,(Ln=l)&&!c)for(Ge=r;Ge!==null;)o=Ge,l=o.child,o.tag===22&&o.memoizedState!==null?p0(r):l!==null?(l.return=o,Ge=l):p0(r);for(;s!==null;)Ge=s,Jx(s),s=s.sibling;Ge=r,ml=a,Ln=c}h0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ge=s):h0(n)}}function h0(n){for(;Ge!==null;){var e=Ge;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Ln||mu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Ln)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ri(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Zm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Zm(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var f=c.memoizedState;if(f!==null){var u=f.dehydrated;u!==null&&Ta(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(be(163))}Ln||e.flags&512&&Oh(e)}catch(d){Kt(e,e.return,d)}}if(e===n){Ge=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ge=t;break}Ge=e.return}}function d0(n){for(;Ge!==null;){var e=Ge;if(e===n){Ge=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ge=t;break}Ge=e.return}}function p0(n){for(;Ge!==null;){var e=Ge;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{mu(4,e)}catch(l){Kt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Kt(e,r,l)}}var s=e.return;try{Oh(e)}catch(l){Kt(e,s,l)}break;case 5:var o=e.return;try{Oh(e)}catch(l){Kt(e,o,l)}}}catch(l){Kt(e,e.return,l)}if(e===n){Ge=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ge=a;break}Ge=e.return}}var mM=Math.ceil,Xc=xr.ReactCurrentDispatcher,yp=xr.ReactCurrentOwner,xi=xr.ReactCurrentBatchConfig,vt=0,mn=null,rn=null,Sn=0,si=0,so=ts(0),an=0,Fa=null,ws=0,gu=0,Mp=0,va=null,Kn=null,Sp=0,So=1/0,or=null,Yc=!1,Gh=null,Xr=null,gl=!1,Fr=null,qc=0,xa=0,Hh=null,pc=-1,mc=0;function Gn(){return vt&6?jt():pc!==-1?pc:pc=jt()}function Yr(n){return n.mode&1?vt&2&&Sn!==0?Sn&-Sn:Jy.transition!==null?(mc===0&&(mc=Fv()),mc):(n=Tt,n!==0||(n=window.event,n=n===void 0?16:Vv(n.type)),n):1}function Ui(n,e,t,i){if(50<xa)throw xa=0,Hh=null,Error(be(185));Ya(n,t,i),(!(vt&2)||n!==mn)&&(n===mn&&(!(vt&2)&&(gu|=t),an===4&&Ir(n,Sn)),ti(n,i),t===1&&vt===0&&!(e.mode&1)&&(So=jt()+500,hu&&ns()))}function ti(n,e){var t=n.callbackNode;J1(n,e);var i=Pc(n,n===mn?Sn:0);if(i===0)t!==null&&wm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&wm(t),e===1)n.tag===0?Qy(m0.bind(null,n)):lx(m0.bind(null,n)),qy(function(){!(vt&6)&&ns()}),t=null;else{switch(zv(i)){case 1:t=$d;break;case 4:t=Nv;break;case 16:t=Cc;break;case 536870912:t=Uv;break;default:t=Cc}t=o_(t,jx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function jx(n,e){if(pc=-1,mc=0,vt&6)throw Error(be(327));var t=n.callbackNode;if(po()&&n.callbackNode!==t)return null;var i=Pc(n,n===mn?Sn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=$c(n,i);else{e=i;var r=vt;vt|=2;var s=t_();(mn!==n||Sn!==e)&&(or=null,So=jt()+500,vs(n,e));do try{xM();break}catch(a){e_(n,a)}while(!0);ap(),Xc.current=s,vt=r,rn!==null?e=0:(mn=null,Sn=0,e=an)}if(e!==0){if(e===2&&(r=mh(n),r!==0&&(i=r,e=Vh(n,r))),e===1)throw t=Fa,vs(n,0),Ir(n,i),ti(n,jt()),t;if(e===6)Ir(n,i);else{if(r=n.current.alternate,!(i&30)&&!gM(r)&&(e=$c(n,i),e===2&&(s=mh(n),s!==0&&(i=s,e=Vh(n,s))),e===1))throw t=Fa,vs(n,0),Ir(n,i),ti(n,jt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(be(345));case 2:hs(n,Kn,or);break;case 3:if(Ir(n,i),(i&130023424)===i&&(e=Sp+500-jt(),10<e)){if(Pc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Gn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=wh(hs.bind(null,n,Kn,or),e);break}hs(n,Kn,or);break;case 4:if(Ir(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ni(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=jt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*mM(i/1960))-i,10<i){n.timeoutHandle=wh(hs.bind(null,n,Kn,or),i);break}hs(n,Kn,or);break;case 5:hs(n,Kn,or);break;default:throw Error(be(329))}}}return ti(n,jt()),n.callbackNode===t?jx.bind(null,n):null}function Vh(n,e){var t=va;return n.current.memoizedState.isDehydrated&&(vs(n,e).flags|=256),n=$c(n,e),n!==2&&(e=Kn,Kn=t,e!==null&&Wh(e)),n}function Wh(n){Kn===null?Kn=n:Kn.push.apply(Kn,n)}function gM(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Fi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ir(n,e){for(e&=~Mp,e&=~gu,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ni(e),i=1<<t;n[t]=-1,e&=~i}}function m0(n){if(vt&6)throw Error(be(327));po();var e=Pc(n,0);if(!(e&1))return ti(n,jt()),null;var t=$c(n,e);if(n.tag!==0&&t===2){var i=mh(n);i!==0&&(e=i,t=Vh(n,i))}if(t===1)throw t=Fa,vs(n,0),Ir(n,e),ti(n,jt()),t;if(t===6)throw Error(be(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,hs(n,Kn,or),ti(n,jt()),null}function wp(n,e){var t=vt;vt|=1;try{return n(e)}finally{vt=t,vt===0&&(So=jt()+500,hu&&ns())}}function Es(n){Fr!==null&&Fr.tag===0&&!(vt&6)&&po();var e=vt;vt|=1;var t=xi.transition,i=Tt;try{if(xi.transition=null,Tt=1,n)return n()}finally{Tt=i,xi.transition=t,vt=e,!(vt&6)&&ns()}}function Ep(){si=so.current,Ut(so)}function vs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,Yy(t)),rn!==null)for(t=rn.return;t!==null;){var i=t;switch(rp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Uc();break;case 3:yo(),Ut(jn),Ut(Un),dp();break;case 5:hp(i);break;case 4:yo();break;case 13:Ut(Ht);break;case 19:Ut(Ht);break;case 10:lp(i.type._context);break;case 22:case 23:Ep()}t=t.return}if(mn=n,rn=n=qr(n.current,null),Sn=si=e,an=0,Fa=null,Mp=gu=ws=0,Kn=va=null,ps!==null){for(e=0;e<ps.length;e++)if(t=ps[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}ps=null}return n}function e_(n,e){do{var t=rn;try{if(ap(),fc.current=Wc,Vc){for(var i=Wt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Vc=!1}if(Ss=0,dn=sn=Wt=null,ma=!1,Da=0,yp.current=null,t===null||t.return===null){an=1,Fa=e,rn=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=Sn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,f=a,u=f.tag;if(!(f.mode&1)&&(u===0||u===11||u===15)){var d=f.alternate;d?(f.updateQueue=d.updateQueue,f.memoizedState=d.memoizedState,f.lanes=d.lanes):(f.updateQueue=null,f.memoizedState=null)}var m=n0(o);if(m!==null){m.flags&=-257,i0(m,o,a,s,e),m.mode&1&&t0(s,c,e),e=m,l=c;var p=e.updateQueue;if(p===null){var x=new Set;x.add(l),e.updateQueue=x}else p.add(l);break e}else{if(!(e&1)){t0(s,c,e),Tp();break e}l=Error(be(426))}}else if(Ft&&a.mode&1){var v=n0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),i0(v,o,a,s,e),sp(Mo(l,a));break e}}s=l=Mo(l,a),an!==4&&(an=2),va===null?va=[s]:va.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=zx(s,l,e);Km(s,h);break e;case 1:a=l;var g=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Xr===null||!Xr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=Ox(s,a,e);Km(s,M);break e}}s=s.return}while(s!==null)}i_(t)}catch(E){e=E,rn===t&&t!==null&&(rn=t=t.return);continue}break}while(!0)}function t_(){var n=Xc.current;return Xc.current=Wc,n===null?Wc:n}function Tp(){(an===0||an===3||an===2)&&(an=4),mn===null||!(ws&268435455)&&!(gu&268435455)||Ir(mn,Sn)}function $c(n,e){var t=vt;vt|=2;var i=t_();(mn!==n||Sn!==e)&&(or=null,vs(n,e));do try{vM();break}catch(r){e_(n,r)}while(!0);if(ap(),vt=t,Xc.current=i,rn!==null)throw Error(be(261));return mn=null,Sn=0,an}function vM(){for(;rn!==null;)n_(rn)}function xM(){for(;rn!==null&&!V1();)n_(rn)}function n_(n){var e=s_(n.alternate,n,si);n.memoizedProps=n.pendingProps,e===null?i_(n):rn=e,yp.current=null}function i_(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=fM(t,e),t!==null){t.flags&=32767,rn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{an=6,rn=null;return}}else if(t=uM(t,e,si),t!==null){rn=t;return}if(e=e.sibling,e!==null){rn=e;return}rn=e=n}while(e!==null);an===0&&(an=5)}function hs(n,e,t){var i=Tt,r=xi.transition;try{xi.transition=null,Tt=1,_M(n,e,t,i)}finally{xi.transition=r,Tt=i}return null}function _M(n,e,t,i){do po();while(Fr!==null);if(vt&6)throw Error(be(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(be(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(j1(n,s),n===mn&&(rn=mn=null,Sn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||gl||(gl=!0,o_(Cc,function(){return po(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=xi.transition,xi.transition=null;var o=Tt;Tt=1;var a=vt;vt|=4,yp.current=null,dM(n,t),Qx(t,n),ky(Mh),Lc=!!yh,Mh=yh=null,n.current=t,pM(t),W1(),vt=a,Tt=o,xi.transition=s}else n.current=t;if(gl&&(gl=!1,Fr=n,qc=r),s=n.pendingLanes,s===0&&(Xr=null),q1(t.stateNode),ti(n,jt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Yc)throw Yc=!1,n=Gh,Gh=null,n;return qc&1&&n.tag!==0&&po(),s=n.pendingLanes,s&1?n===Hh?xa++:(xa=0,Hh=n):xa=0,ns(),null}function po(){if(Fr!==null){var n=zv(qc),e=xi.transition,t=Tt;try{if(xi.transition=null,Tt=16>n?16:n,Fr===null)var i=!1;else{if(n=Fr,Fr=null,qc=0,vt&6)throw Error(be(331));var r=vt;for(vt|=4,Ge=n.current;Ge!==null;){var s=Ge,o=s.child;if(Ge.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Ge=c;Ge!==null;){var f=Ge;switch(f.tag){case 0:case 11:case 15:ga(8,f,s)}var u=f.child;if(u!==null)u.return=f,Ge=u;else for(;Ge!==null;){f=Ge;var d=f.sibling,m=f.return;if($x(f),f===c){Ge=null;break}if(d!==null){d.return=m,Ge=d;break}Ge=m}}}var p=s.alternate;if(p!==null){var x=p.child;if(x!==null){p.child=null;do{var v=x.sibling;x.sibling=null,x=v}while(x!==null)}}Ge=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ge=o;else e:for(;Ge!==null;){if(s=Ge,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ga(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,Ge=h;break e}Ge=s.return}}var g=n.current;for(Ge=g;Ge!==null;){o=Ge;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,Ge=y;else e:for(o=g;Ge!==null;){if(a=Ge,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:mu(9,a)}}catch(E){Kt(a,a.return,E)}if(a===o){Ge=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Ge=M;break e}Ge=a.return}}if(vt=r,ns(),Qi&&typeof Qi.onPostCommitFiberRoot=="function")try{Qi.onPostCommitFiberRoot(au,n)}catch{}i=!0}return i}finally{Tt=t,xi.transition=e}}return!1}function g0(n,e,t){e=Mo(t,e),e=zx(n,e,1),n=Wr(n,e,1),e=Gn(),n!==null&&(Ya(n,1,e),ti(n,e))}function Kt(n,e,t){if(n.tag===3)g0(n,n,t);else for(;e!==null;){if(e.tag===3){g0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Xr===null||!Xr.has(i))){n=Mo(t,n),n=Ox(e,n,1),e=Wr(e,n,1),n=Gn(),e!==null&&(Ya(e,1,n),ti(e,n));break}}e=e.return}}function yM(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Gn(),n.pingedLanes|=n.suspendedLanes&t,mn===n&&(Sn&t)===t&&(an===4||an===3&&(Sn&130023424)===Sn&&500>jt()-Sp?vs(n,0):Mp|=t),ti(n,e)}function r_(n,e){e===0&&(n.mode&1?(e=ol,ol<<=1,!(ol&130023424)&&(ol=4194304)):e=1);var t=Gn();n=gr(n,e),n!==null&&(Ya(n,e,t),ti(n,t))}function MM(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),r_(n,t)}function SM(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(be(314))}i!==null&&i.delete(e),r_(n,t)}var s_;s_=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||jn.current)Qn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Qn=!1,cM(n,e,t);Qn=!!(n.flags&131072)}else Qn=!1,Ft&&e.flags&1048576&&cx(e,Oc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;dc(n,e),n=e.pendingProps;var r=vo(e,Un.current);ho(e,t),r=mp(null,e,i,n,r,t);var s=gp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ei(i)?(s=!0,Fc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,up(e),r.updater=pu,e.stateNode=r,r._reactInternals=e,Ph(e,i,n,t),e=Dh(null,e,i,!0,s,t)):(e.tag=0,Ft&&s&&ip(e),kn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(dc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=EM(i),n=Ri(i,n),r){case 0:e=Ih(null,e,i,n,t);break e;case 1:e=o0(null,e,i,n,t);break e;case 11:e=r0(null,e,i,n,t);break e;case 14:e=s0(null,e,i,Ri(i.type,n),t);break e}throw Error(be(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),Ih(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),o0(n,e,i,r,t);case 3:e:{if(Hx(e),n===null)throw Error(be(387));i=e.pendingProps,s=e.memoizedState,r=s.element,mx(n,e),Gc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Mo(Error(be(423)),e),e=a0(n,e,i,t,r);break e}else if(i!==r){r=Mo(Error(be(424)),e),e=a0(n,e,i,t,r);break e}else for(ai=Vr(e.stateNode.containerInfo.firstChild),li=e,Ft=!0,Pi=null,t=dx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(xo(),i===r){e=vr(n,e,t);break e}kn(n,e,i,t)}e=e.child}return e;case 5:return gx(e),n===null&&Ah(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Sh(i,r)?o=null:s!==null&&Sh(i,s)&&(e.flags|=32),Gx(n,e),kn(n,e,o,t),e.child;case 6:return n===null&&Ah(e),null;case 13:return Vx(n,e,t);case 4:return fp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=_o(e,null,i,t):kn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),r0(n,e,i,r,t);case 7:return kn(n,e,e.pendingProps,t),e.child;case 8:return kn(n,e,e.pendingProps.children,t),e.child;case 12:return kn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Ct(kc,i._currentValue),i._currentValue=o,s!==null)if(Fi(s.value,o)){if(s.children===r.children&&!jn.current){e=vr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=fr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var f=c.pending;f===null?l.next=l:(l.next=f.next,f.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Rh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(be(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Rh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}kn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ho(e,t),r=_i(r),i=i(r),e.flags|=1,kn(n,e,i,t),e.child;case 14:return i=e.type,r=Ri(i,e.pendingProps),r=Ri(i.type,r),s0(n,e,i,r,t);case 15:return kx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),dc(n,e),e.tag=1,ei(i)?(n=!0,Fc(e)):n=!1,ho(e,t),Fx(e,i,r),Ph(e,i,r,t),Dh(null,e,i,!0,n,t);case 19:return Wx(n,e,t);case 22:return Bx(n,e,t)}throw Error(be(156,e.tag))};function o_(n,e){return Dv(n,e)}function wM(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vi(n,e,t,i){return new wM(n,e,t,i)}function bp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function EM(n){if(typeof n=="function")return bp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Xd)return 11;if(n===Yd)return 14}return 2}function qr(n,e){var t=n.alternate;return t===null?(t=vi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function gc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")bp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Ks:return xs(t.children,r,s,e);case Wd:o=8,r|=8;break;case eh:return n=vi(12,t,e,r|2),n.elementType=eh,n.lanes=s,n;case th:return n=vi(13,t,e,r),n.elementType=th,n.lanes=s,n;case nh:return n=vi(19,t,e,r),n.elementType=nh,n.lanes=s,n;case gv:return vu(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case pv:o=10;break e;case mv:o=9;break e;case Xd:o=11;break e;case Yd:o=14;break e;case Rr:o=16,i=null;break e}throw Error(be(130,n==null?n:typeof n,""))}return e=vi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function xs(n,e,t,i){return n=vi(7,n,i,e),n.lanes=t,n}function vu(n,e,t,i){return n=vi(22,n,i,e),n.elementType=gv,n.lanes=t,n.stateNode={isHidden:!1},n}function rf(n,e,t){return n=vi(6,n,null,e),n.lanes=t,n}function sf(n,e,t){return e=vi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function TM(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ou(0),this.expirationTimes=Ou(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ou(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Ap(n,e,t,i,r,s,o,a,l){return n=new TM(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=vi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},up(s),n}function bM(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:$s,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function a_(n){if(!n)return Zr;n=n._reactInternals;e:{if(Rs(n)!==n||n.tag!==1)throw Error(be(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ei(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(be(171))}if(n.tag===1){var t=n.type;if(ei(t))return ax(n,t,e)}return e}function l_(n,e,t,i,r,s,o,a,l){return n=Ap(t,i,!0,n,r,s,o,a,l),n.context=a_(null),t=n.current,i=Gn(),r=Yr(t),s=fr(i,r),s.callback=e??null,Wr(t,s,r),n.current.lanes=r,Ya(n,r,i),ti(n,i),n}function xu(n,e,t,i){var r=e.current,s=Gn(),o=Yr(r);return t=a_(t),e.context===null?e.context=t:e.pendingContext=t,e=fr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Wr(r,e,o),n!==null&&(Ui(n,r,o,s),uc(n,r,o)),o}function Kc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function v0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Rp(n,e){v0(n,e),(n=n.alternate)&&v0(n,e)}function AM(){return null}var c_=typeof reportError=="function"?reportError:function(n){console.error(n)};function Cp(n){this._internalRoot=n}_u.prototype.render=Cp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(be(409));xu(n,e,null,null)};_u.prototype.unmount=Cp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Es(function(){xu(null,n,null,null)}),e[mr]=null}};function _u(n){this._internalRoot=n}_u.prototype.unstable_scheduleHydration=function(n){if(n){var e=Bv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Lr.length&&e!==0&&e<Lr[t].priority;t++);Lr.splice(t,0,n),t===0&&Hv(n)}};function Pp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function yu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function x0(){}function RM(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Kc(o);s.call(c)}}var o=l_(e,i,n,0,null,!1,!1,"",x0);return n._reactRootContainer=o,n[mr]=o.current,Ra(n.nodeType===8?n.parentNode:n),Es(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Kc(l);a.call(c)}}var l=Ap(n,0,!1,null,null,!1,!1,"",x0);return n._reactRootContainer=l,n[mr]=l.current,Ra(n.nodeType===8?n.parentNode:n),Es(function(){xu(e,l,t,i)}),l}function Mu(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Kc(o);a.call(l)}}xu(e,o,n,r)}else o=RM(t,e,n,r,i);return Kc(o)}Ov=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ia(e.pendingLanes);t!==0&&(Kd(e,t|1),ti(e,jt()),!(vt&6)&&(So=jt()+500,ns()))}break;case 13:Es(function(){var i=gr(n,1);if(i!==null){var r=Gn();Ui(i,n,1,r)}}),Rp(n,1)}};Zd=function(n){if(n.tag===13){var e=gr(n,134217728);if(e!==null){var t=Gn();Ui(e,n,134217728,t)}Rp(n,134217728)}};kv=function(n){if(n.tag===13){var e=Yr(n),t=gr(n,e);if(t!==null){var i=Gn();Ui(t,n,e,i)}Rp(n,e)}};Bv=function(){return Tt};Gv=function(n,e){var t=Tt;try{return Tt=n,e()}finally{Tt=t}};hh=function(n,e,t){switch(e){case"input":if(sh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=fu(i);if(!r)throw Error(be(90));xv(i),sh(i,r)}}}break;case"textarea":yv(n,t);break;case"select":e=t.value,e!=null&&lo(n,!!t.multiple,e,!1)}};Av=wp;Rv=Es;var CM={usingClientEntryPoint:!1,Events:[$a,js,fu,Tv,bv,wp]},Vo={findFiberByHostInstance:ds,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},PM={bundleType:Vo.bundleType,version:Vo.version,rendererPackageName:Vo.rendererPackageName,rendererConfig:Vo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:xr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Lv(n),n===null?null:n.stateNode},findFiberByHostInstance:Vo.findFiberByHostInstance||AM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vl.isDisabled&&vl.supportsFiber)try{au=vl.inject(PM),Qi=vl}catch{}}ui.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=CM;ui.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Pp(e))throw Error(be(200));return bM(n,e,null,t)};ui.createRoot=function(n,e){if(!Pp(n))throw Error(be(299));var t=!1,i="",r=c_;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Ap(n,1,!1,null,null,t,!1,i,r),n[mr]=e.current,Ra(n.nodeType===8?n.parentNode:n),new Cp(e)};ui.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(be(188)):(n=Object.keys(n).join(","),Error(be(268,n)));return n=Lv(e),n=n===null?null:n.stateNode,n};ui.flushSync=function(n){return Es(n)};ui.hydrate=function(n,e,t){if(!yu(e))throw Error(be(200));return Mu(null,n,e,!0,t)};ui.hydrateRoot=function(n,e,t){if(!Pp(n))throw Error(be(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=c_;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=l_(e,null,n,1,t??null,r,!1,s,o),n[mr]=e.current,Ra(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new _u(e)};ui.render=function(n,e,t){if(!yu(e))throw Error(be(200));return Mu(null,n,e,!1,t)};ui.unmountComponentAtNode=function(n){if(!yu(n))throw Error(be(40));return n._reactRootContainer?(Es(function(){Mu(null,null,n,!1,function(){n._reactRootContainer=null,n[mr]=null})}),!0):!1};ui.unstable_batchedUpdates=wp;ui.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!yu(t))throw Error(be(200));if(n==null||n._reactInternals===void 0)throw Error(be(38));return Mu(n,e,t,!1,i)};ui.version="18.3.1-next-f1338f8080-20240426";function u_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u_)}catch(n){console.error(n)}}u_(),uv.exports=ui;var LM=uv.exports,f_,_0=LM;f_=_0.createRoot,_0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lp="187",IM=0,y0=1,DM=2,vc=1,h_=2,sa=3,Ts=0,wn=1,Bn=2,_s=0,_a=1,Hn=2,M0=3,S0=4,NM=5,qs=100,UM=101,FM=102,zM=103,OM=104,kM=200,BM=201,GM=202,HM=203,d_=204,p_=205,VM=206,WM=207,XM=208,YM=209,qM=210,$M=211,KM=212,ZM=213,QM=214,Xh=0,Yh=1,qh=2,za=3,$h=4,Kh=5,Zh=6,Qh=7,Su=0,JM=1,jM=2,hr=0,Ip=1,Dp=2,Np=3,wu=4,Up=5,Fp=6,zp=7,m_=300,wo=301,Oa=302,of=303,af=304,ka=1e3,ur=1001,Jh=1002,_n=1003,eS=1004,xl=1005,Jn=1006,lf=1007,zr=1008,oi=1009,g_=1010,v_=1011,Ba=1012,Op=1013,ji=1014,Ii=1015,Vn=1016,kp=1017,Bp=1018,Eo=1020,x_=35902,__=35899,y_=1021,M_=1022,Zi=1023,Qr=1026,Or=1027,Gp=1028,Hp=1029,bs=1030,Vp=1031,Wp=1033,xc=33776,_c=33777,yc=33778,Mc=33779,jh=35840,ed=35841,td=35842,nd=35843,id=36196,rd=37492,sd=37496,od=37488,ad=37489,Zc=37490,ld=37491,cd=37808,ud=37809,fd=37810,hd=37811,dd=37812,pd=37813,md=37814,gd=37815,vd=37816,xd=37817,_d=37818,yd=37819,Md=37820,Sd=37821,wd=36492,Ed=36494,Td=36495,bd=36283,Ad=36284,Qc=36285,Rd=36286,tS=3200,To=0,nS=1,Dr="",$n="srgb",Jc="srgb-linear",jc="linear",Mt="srgb",cf=7680,iS=519,rS=512,sS=513,oS=514,S_=515,aS=516,lS=517,w_=518,E_=519,cS=35044,Sc=35048,w0="300 es",Di=2e3,Ga=2001;function uS(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function eu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fS(){const n=eu("canvas");return n.style.display="block",n}const E0={};function T0(...n){const e="THREE."+n.shift();console.log(e,...n)}function T_(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=T_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function yt(...n){n=T_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function wc(...n){const e=n.join(" ");e in E0||(E0[e]=!0,tt(...n))}function hS(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const dS={[Xh]:Xh,[qh]:Zh,[$h]:$h,[za]:Kh,[Yh]:Yh,[Zh]:qh,[Qh]:Qh,[Kh]:za};class Cs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=Math.PI/180,tu=180/Math.PI;function Za(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function pS(n,e){return(n%e+e)%e}function ff(n,e,t){return(1-t)*n+t*e}function mS(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gS(n,e){if(e.constructor===Float32Array)return n;const t=Xp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function vS(n,e){if(e.constructor===Float32Array)return n;const t=Xp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const sm=class sm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sm.prototype.isVector2=!0;let Xe=sm;class is{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],f=i[r+2],u=i[r+3],d=s[o+0],m=s[o+1],p=s[o+2],x=s[o+3];if(u!==x||l!==d||c!==m||f!==p){let v=l*d+c*m+f*p+u*x;v<0&&(d=-d,m=-m,p=-p,x=-x,v=-v);let h=1-a;if(v<.9995){const g=Math.acos(v),y=Math.sin(g);h=Math.sin(h*g)/y,a=Math.sin(a*g)/y,l=l*h+d*a,c=c*h+m*a,f=f*h+p*a,u=u*h+x*a}else{l=l*h+d*a,c=c*h+m*a,f=f*h+p*a,u=u*h+x*a;const g=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=g,c*=g,f*=g,u*=g}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],f=i[r+3],u=s[o],d=s[o+1],m=s[o+2],p=s[o+3];return e[t]=a*p+f*u+l*m-c*d,e[t+1]=l*p+f*d+c*u-a*m,e[t+2]=c*p+f*m+a*d-l*u,e[t+3]=f*p-a*u-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(r/2),u=a(s/2),d=l(i/2),m=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=d*f*u+c*m*p,this._y=c*m*u-d*f*p,this._z=c*f*p+d*m*u,this._w=c*f*u-d*m*p;break;case"YXZ":this._x=d*f*u+c*m*p,this._y=c*m*u-d*f*p,this._z=c*f*p-d*m*u,this._w=c*f*u+d*m*p;break;case"ZXY":this._x=d*f*u-c*m*p,this._y=c*m*u+d*f*p,this._z=c*f*p+d*m*u,this._w=c*f*u-d*m*p;break;case"ZYX":this._x=d*f*u-c*m*p,this._y=c*m*u+d*f*p,this._z=c*f*p-d*m*u,this._w=c*f*u+d*m*p;break;case"YZX":this._x=d*f*u+c*m*p,this._y=c*m*u+d*f*p,this._z=c*f*p-d*m*u,this._w=c*f*u-d*m*p;break;case"XZY":this._x=d*f*u-c*m*p,this._y=c*m*u-d*f*p,this._z=c*f*p+d*m*u,this._w=c*f*u+d*m*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],u=t[10],d=i+a+u;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(f-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>u){const m=2*Math.sqrt(1+i-a-u);this._w=(f-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>u){const m=2*Math.sqrt(1+a-i-u);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+f)/m}else{const m=2*Math.sqrt(1+u-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-i*c,this._z=s*f+o*c+i*l-r*a,this._w=o*f-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const om=class om{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(b0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(b0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),f=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+l*c+o*u-a*f,this.y=i+l*f+a*c-s*u,this.z=r+l*u+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return hf.copy(this).projectOnVector(e),this.sub(hf)}reflect(e){return this.sub(hf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};om.prototype.isVector3=!0;let G=om;const hf=new G,b0=new is,am=class am{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],u=i[7],d=i[2],m=i[5],p=i[8],x=r[0],v=r[3],h=r[6],g=r[1],y=r[4],M=r[7],E=r[2],w=r[5],_=r[8];return s[0]=o*x+a*g+l*E,s[3]=o*v+a*y+l*w,s[6]=o*h+a*M+l*_,s[1]=c*x+f*g+u*E,s[4]=c*v+f*y+u*w,s[7]=c*h+f*M+u*_,s[2]=d*x+m*g+p*E,s[5]=d*v+m*y+p*w,s[8]=d*h+m*M+p*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*s*f+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=f*o-a*c,d=a*l-f*s,m=c*s-o*l,p=t*u+i*d+r*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=u*x,e[1]=(r*c-f*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(f*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=m*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return wc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(df.makeScale(e,t)),this}rotate(e){return wc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(df.makeRotation(-e)),this}translate(e,t){return wc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(df.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};am.prototype.isMatrix3=!0;let nt=am;const df=new nt,A0=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),R0=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xS(){const n={enabled:!0,workingColorSpace:Jc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mt&&(r.r=dr(r.r),r.g=dr(r.g),r.b=dr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(r.r=mo(r.r),r.g=mo(r.g),r.b=mo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Dr?jc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Jc]:{primaries:e,whitePoint:i,transfer:jc,toXYZ:A0,fromXYZ:R0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:A0,fromXYZ:R0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),n}const ut=xS();function dr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ds;class _S{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ds===void 0&&(Ds=eu("canvas")),Ds.width=e.width,Ds.height=e.height;const r=Ds.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ds}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=eu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=dr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(dr(t[i]/255)*255):t[i]=dr(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yS=0;class Yp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yS++}),this.uuid=Za(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(pf(r[o].image)):s.push(pf(r[o]))}else s=pf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function pf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_S.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}let MS=0;const mf=new G;class Dn extends Cs{constructor(e=Dn.DEFAULT_IMAGE,t=Dn.DEFAULT_MAPPING,i=ur,r=ur,s=Jn,o=zr,a=Zi,l=oi,c=Dn.DEFAULT_ANISOTROPY,f=Dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:MS++}),this.uuid=Za(),this.name="",this.source=new Yp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mf).x}get height(){return this.source.getSize(mf).y}get depth(){return this.source.getSize(mf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==m_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ka:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case Jh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ka:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case Jh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=m_;Dn.DEFAULT_ANISOTROPY=1;const lm=class lm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],f=l[4],u=l[8],d=l[1],m=l[5],p=l[9],x=l[2],v=l[6],h=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-v)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+v)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(m+1)/2,E=(h+1)/2,w=(f+d)/4,_=(u+x)/4,S=(p+v)/4;return y>M&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=w/i,s=_/i):M>E?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=S/s),this.set(i,r,s,t),this}let g=Math.sqrt((v-p)*(v-p)+(u-x)*(u-x)+(d-f)*(d-f));return Math.abs(g)<.001&&(g=1),this.x=(v-p)/g,this.y=(u-x)/g,this.z=(d-f)/g,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lm.prototype.isVector4=!0;let Vt=lm;class SS extends Cs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Dn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Yp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends SS{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class b_ extends Dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wS extends Dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const su=class su{constructor(e,t,i,r,s,o,a,l,c,f,u,d,m,p,x,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,f,u,d,m,p,x,v)}set(e,t,i,r,s,o,a,l,c,f,u,d,m,p,x,v){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=f,h[10]=u,h[14]=d,h[3]=m,h[7]=p,h[11]=x,h[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new su().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ns.setFromMatrixColumn(e,0).length(),s=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=o*f,m=o*u,p=a*f,x=a*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=m+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+m*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*f,m=l*u,p=c*f,x=c*u;t[0]=d+x*a,t[4]=p*a-m,t[8]=o*c,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=m*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*f,m=l*u,p=c*f,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=p+m*a,t[1]=m+p*a,t[5]=o*f,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*f,m=o*u,p=a*f,x=a*u;t[0]=l*f,t[4]=p*c-m,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=m*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,m=o*c,p=a*l,x=a*c;t[0]=l*f,t[4]=x-d*u,t[8]=p*u+m,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=m*u+p,t[10]=d-x*u}else if(e.order==="XZY"){const d=o*l,m=o*c,p=a*l,x=a*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=d*u+x,t[5]=o*f,t[9]=m*u-p,t[2]=p*u-m,t[6]=a*f,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ES,e,TS)}lookAt(e,t,i){const r=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Mr.crossVectors(i,ii),Mr.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Mr.crossVectors(i,ii)),Mr.normalize(),_l.crossVectors(ii,Mr),r[0]=Mr.x,r[4]=_l.x,r[8]=ii.x,r[1]=Mr.y,r[5]=_l.y,r[9]=ii.y,r[2]=Mr.z,r[6]=_l.z,r[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],u=i[5],d=i[9],m=i[13],p=i[2],x=i[6],v=i[10],h=i[14],g=i[3],y=i[7],M=i[11],E=i[15],w=r[0],_=r[4],S=r[8],C=r[12],T=r[1],N=r[5],k=r[9],z=r[13],L=r[2],B=r[6],O=r[10],D=r[14],P=r[3],A=r[7],I=r[11],F=r[15];return s[0]=o*w+a*T+l*L+c*P,s[4]=o*_+a*N+l*B+c*A,s[8]=o*S+a*k+l*O+c*I,s[12]=o*C+a*z+l*D+c*F,s[1]=f*w+u*T+d*L+m*P,s[5]=f*_+u*N+d*B+m*A,s[9]=f*S+u*k+d*O+m*I,s[13]=f*C+u*z+d*D+m*F,s[2]=p*w+x*T+v*L+h*P,s[6]=p*_+x*N+v*B+h*A,s[10]=p*S+x*k+v*O+h*I,s[14]=p*C+x*z+v*D+h*F,s[3]=g*w+y*T+M*L+E*P,s[7]=g*_+y*N+M*B+E*A,s[11]=g*S+y*k+M*O+E*I,s[15]=g*C+y*z+M*D+E*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],u=e[6],d=e[10],m=e[14],p=e[3],x=e[7],v=e[11],h=e[15],g=l*m-c*d,y=a*m-c*u,M=a*d-l*u,E=o*m-c*f,w=o*d-l*f,_=o*u-a*f;return t*(x*g-v*y+h*M)-i*(p*g-v*E+h*w)+r*(p*y-x*E+h*_)-s*(p*M-x*w+v*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(o*f-a*c)-i*(s*f-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=e[9],d=e[10],m=e[11],p=e[12],x=e[13],v=e[14],h=e[15],g=t*a-i*o,y=t*l-r*o,M=t*c-s*o,E=i*l-r*a,w=i*c-s*a,_=r*c-s*l,S=f*x-u*p,C=f*v-d*p,T=f*h-m*p,N=u*v-d*x,k=u*h-m*x,z=d*h-m*v,L=g*z-y*k+M*N+E*T-w*C+_*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/L;return e[0]=(a*z-l*k+c*N)*B,e[1]=(r*k-i*z-s*N)*B,e[2]=(x*_-v*w+h*E)*B,e[3]=(d*w-u*_-m*E)*B,e[4]=(l*T-o*z-c*C)*B,e[5]=(t*z-r*T+s*C)*B,e[6]=(v*M-p*_-h*y)*B,e[7]=(f*_-d*M+m*y)*B,e[8]=(o*k-a*T+c*S)*B,e[9]=(i*T-t*k-s*S)*B,e[10]=(p*w-x*M+h*g)*B,e[11]=(u*M-f*w-m*g)*B,e[12]=(a*C-o*N-l*S)*B,e[13]=(t*N-i*C+r*S)*B,e[14]=(x*y-p*E-v*g)*B,e[15]=(f*E-u*y+d*g)*B,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+i,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,f=o+o,u=a+a,d=s*c,m=s*f,p=s*u,x=o*f,v=o*u,h=a*u,g=l*c,y=l*f,M=l*u,E=i.x,w=i.y,_=i.z;return r[0]=(1-(x+h))*E,r[1]=(m+M)*E,r[2]=(p-y)*E,r[3]=0,r[4]=(m-M)*w,r[5]=(1-(d+h))*w,r[6]=(v+g)*w,r[7]=0,r[8]=(p+y)*_,r[9]=(v-g)*_,r[10]=(1-(d+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ns.set(r[0],r[1],r[2]).length();const a=Ns.set(r[4],r[5],r[6]).length(),l=Ns.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ei.copy(this);const c=1/o,f=1/a,u=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=f,Ei.elements[5]*=f,Ei.elements[6]*=f,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,t.setFromRotationMatrix(Ei),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Di,l=!1){const c=this.elements,f=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),m=(i+r)/(i-r);let p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===Di)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ga)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Di,l=!1){const c=this.elements,f=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),m=-(i+r)/(i-r);let p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===Di)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ga)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};su.prototype.isMatrix4=!0;let bt=su;const Ns=new G,Ei=new bt,ES=new G(0,0,0),TS=new G(1,1,1),Mr=new G,_l=new G,ii=new G,C0=new bt,P0=new is;class zi{constructor(e=0,t=0,i=0,r=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],u=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,m),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return C0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(C0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return P0.setFromEuler(this),this.setFromQuaternion(P0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class A_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let bS=0;const L0=new G,Us=new is,tr=new bt,yl=new G,Wo=new G,AS=new G,RS=new is,I0=new G(1,0,0),D0=new G(0,1,0),N0=new G(0,0,1),U0={type:"added"},CS={type:"removed"},Fs={type:"childadded",child:null},gf={type:"childremoved",child:null};class en extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bS++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const e=new G,t=new zi,i=new is,r=new G(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new nt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new A_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(I0,e)}rotateY(e){return this.rotateOnAxis(D0,e)}rotateZ(e){return this.rotateOnAxis(N0,e)}translateOnAxis(e,t){return L0.copy(e).applyQuaternion(this.quaternion),this.position.add(L0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(I0,e)}translateY(e){return this.translateOnAxis(D0,e)}translateZ(e){return this.translateOnAxis(N0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yl.copy(e):yl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(Wo,yl,this.up):tr.lookAt(yl,Wo,this.up),this.quaternion.setFromRotationMatrix(tr),r&&(tr.extractRotation(r.matrixWorld),Us.setFromRotationMatrix(tr),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(U0),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(CS),gf.child=e,this.dispatchEvent(gf),gf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(U0),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,AS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,RS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}en.DEFAULT_UP=new G(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class on extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const PS={type:"move"};class vf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const v=t.getJointPose(x,i),h=this._getHandJoint(c,x);v!==null&&(h.matrix.fromArray(v.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=v.radius),h.visible=v!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),m=.02,p=.005;c.inputState.pinching&&d>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(PS)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new on;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const R_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Ml={h:0,s:0,l:0};function xf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ut.workingColorSpace){if(e=pS(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=xf(o,s,e+1/3),this.g=xf(o,s,e),this.b=xf(o,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=$n){function i(s){s!==void 0&&parseFloat(s)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$n){const i=R_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return ut.workingToColorSpace(Pn.copy(this),e),Math.round(ft(Pn.r*255,0,255))*65536+Math.round(ft(Pn.g*255,0,255))*256+Math.round(ft(Pn.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Pn.copy(this),t);const i=Pn.r,r=Pn.g,s=Pn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=$n){ut.workingToColorSpace(Pn.copy(this),e);const t=Pn.r,i=Pn.g,r=Pn.b;return e!==$n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(Ml);const i=ff(Sr.h,Ml.h,t),r=ff(Sr.s,Ml.s,t),s=ff(Sr.l,Ml.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new qe;qe.NAMES=R_;class qp{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new qp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class $p extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ti=new G,nr=new G,_f=new G,ir=new G,zs=new G,Os=new G,F0=new G,yf=new G,Mf=new G,Sf=new G,wf=new Vt,Ef=new Vt,Tf=new Vt;class Li{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ti.subVectors(e,t),r.cross(Ti);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ti.subVectors(r,t),nr.subVectors(i,t),_f.subVectors(e,t);const o=Ti.dot(Ti),a=Ti.dot(nr),l=Ti.dot(_f),c=nr.dot(nr),f=nr.dot(_f),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,m=(c*l-a*f)*d,p=(o*f-a*l)*d;return s.set(1-m-p,p,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ir.x),l.addScaledVector(o,ir.y),l.addScaledVector(a,ir.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return wf.setScalar(0),Ef.setScalar(0),Tf.setScalar(0),wf.fromBufferAttribute(e,t),Ef.fromBufferAttribute(e,i),Tf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(wf,s.x),o.addScaledVector(Ef,s.y),o.addScaledVector(Tf,s.z),o}static isFrontFacing(e,t,i,r){return Ti.subVectors(i,t),nr.subVectors(e,t),Ti.cross(nr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),Ti.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Li.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;zs.subVectors(r,i),Os.subVectors(s,i),yf.subVectors(e,i);const l=zs.dot(yf),c=Os.dot(yf);if(l<=0&&c<=0)return t.copy(i);Mf.subVectors(e,r);const f=zs.dot(Mf),u=Os.dot(Mf);if(f>=0&&u<=f)return t.copy(r);const d=l*u-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(i).addScaledVector(zs,o);Sf.subVectors(e,s);const m=zs.dot(Sf),p=Os.dot(Sf);if(p>=0&&m<=p)return t.copy(s);const x=m*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Os,a);const v=f*p-m*u;if(v<=0&&u-f>=0&&m-p>=0)return F0.subVectors(s,r),a=(u-f)/(u-f+(m-p)),t.copy(r).addScaledVector(F0,a);const h=1/(v+x+d);return o=x*h,a=d*h,t.copy(i).addScaledVector(zs,o).addScaledVector(Os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class rs{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(s,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sl.copy(i.boundingBox)),Sl.applyMatrix4(e.matrixWorld),this.union(Sl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),wl.subVectors(this.max,Xo),ks.subVectors(e.a,Xo),Bs.subVectors(e.b,Xo),Gs.subVectors(e.c,Xo),wr.subVectors(Bs,ks),Er.subVectors(Gs,Bs),ss.subVectors(ks,Gs);let t=[0,-wr.z,wr.y,0,-Er.z,Er.y,0,-ss.z,ss.y,wr.z,0,-wr.x,Er.z,0,-Er.x,ss.z,0,-ss.x,-wr.y,wr.x,0,-Er.y,Er.x,0,-ss.y,ss.x,0];return!bf(t,ks,Bs,Gs,wl)||(t=[1,0,0,0,1,0,0,0,1],!bf(t,ks,Bs,Gs,wl))?!1:(El.crossVectors(wr,Er),t=[El.x,El.y,El.z],bf(t,ks,Bs,Gs,wl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const rr=[new G,new G,new G,new G,new G,new G,new G,new G],bi=new G,Sl=new rs,ks=new G,Bs=new G,Gs=new G,wr=new G,Er=new G,ss=new G,Xo=new G,wl=new G,El=new G,os=new G;function bf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){os.fromArray(n,s);const a=r.x*Math.abs(os.x)+r.y*Math.abs(os.y)+r.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),f=i.dot(os);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const nn=new G,Tl=new Xe;let LS=0;class Nn extends Cs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:LS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cS,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=e!==void 0?Xp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Tl.fromBufferAttribute(this,t),Tl.applyMatrix3(e),this.setXY(t,Tl.x,Tl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gS(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):vS(e,this.array)}}class C_ extends Nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class P_ extends Nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ot extends Nn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const IS=new rs,Yo=new G,Af=new G;class Io{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):IS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);const t=Yo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Yo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Af.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(Af)),this.expandByPoint(Yo.copy(e.center).sub(Af))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let DS=0;const di=new bt,Rf=new en,Hs=new G,ri=new rs,qo=new rs,hn=new G;class Yt extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:DS++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uS(e)?P_:C_)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,i){return di.makeTranslation(e,t,i),this.applyMatrix4(di),this}scale(e,t,i){return di.makeScale(e,t,i),this.applyMatrix4(di),this}lookAt(e){return Rf.lookAt(e),Rf.updateMatrix(),this.applyMatrix4(Rf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Io);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(ri.min,qo.min),ri.expandByPoint(hn),hn.addVectors(ri.max,qo.max),ri.expandByPoint(hn)):(ri.expandByPoint(qo.min),ri.expandByPoint(qo.max))}ri.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)hn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(hn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)hn.fromBufferAttribute(a,c),l&&(Hs.fromBufferAttribute(e,c),hn.add(Hs)),r=Math.max(r,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new G,l[C]=new G;const f=new G,u=new G,d=new G,m=new Xe,p=new Xe,x=new Xe,v=new G,h=new G;function g(C,T,N){c[C]=c[T]=c[N]=1,f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,N),m.fromBufferAttribute(s,C),p.fromBufferAttribute(s,T),x.fromBufferAttribute(s,N),u.sub(f),d.sub(f),p.sub(m),x.sub(m);const k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(k),h.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(k),a[C].add(v),a[T].add(v),a[N].add(v),l[C].add(h),l[T].add(h),l[N].add(h))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,T=y.length;C<T;++C){const N=y[C],k=N.start,z=N.count;for(let L=k,B=k+z;L<B;L+=3)g(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new G,E=new G,w=new G,_=new G;function S(C){w.fromBufferAttribute(r,C),_.copy(w);const T=a[C];M.copy(T),M.sub(w.multiplyScalar(w.dot(T))).normalize(),E.crossVectors(_,T);const k=E.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,k)}for(let C=0,T=i.count;C<T;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const r=new G,s=new G,o=new G,a=new G,l=new G,c=new G,f=new G,u=new G;if(e)for(let d=0,m=e.count;d<m;d+=3){const p=e.getX(d+0),x=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,v),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),a.add(f),l.add(f),c.add(f),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,u=a.normalized,d=new c.constructor(l.length*f);let m=0,p=0;for(let x=0,v=l.length;x<v;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*f;for(let h=0;h<f;h++)d[p++]=c[m++]}return new Nn(d,f,u)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let f=0,u=c.length;f<u;f++){const d=c[f],m=e(d,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){const m=c[u];f.push(m.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(t))}const s=e.morphAttributes;for(const c in s){const f=[],u=s[c];for(let d=0,m=u.length;d<m;d++)f.push(u[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cf=new G,NS=new G,US=new nt;class Pr{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Cf.subVectors(i,t).cross(NS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Cf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||US.getNormalMatrix(e),r=this.coplanarPoint(Cf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let FS=0;class _r extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:FS++}),this.uuid=Za(),this.name="",this.type="Material",this.blending=_a,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=d_,this.blendDst=p_,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cf,this.stencilZFail=cf,this.stencilZPass=cf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Pr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const sr=new G,Pf=new G,bl=new G,Al=new G;class L_{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Pf.copy(e).add(t).multiplyScalar(.5),bl.copy(t).sub(e).normalize(),Al.copy(this.origin).sub(Pf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(bl),a=Al.dot(this.direction),l=-Al.dot(bl),c=Al.lengthSq(),f=Math.abs(1-o*o);let u,d,m,p;if(f>0)if(u=o*l-a,d=o*a-l,p=s*f,u>=0)if(d>=-p)if(d<=p){const x=1/f;u*=x,d*=x,m=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Pf).addScaledVector(bl,d),m}intersectSphere(e,t){if(e.radius<0)return null;sr.subVectors(e.center,this.origin);const i=sr.dot(this.direction),r=sr.dot(sr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),f>=0?(s=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,u=e.x-o.x,d=e.y-o.y,m=e.z-o.z,p=t.x-o.x,x=t.y-o.y,v=t.z-o.z,h=i.x-o.x,g=i.y-o.y,y=i.z-o.z,M=Math.abs(l),E=Math.abs(c),w=Math.abs(f);let _,S,C,T,N,k,z,L,B,O,D,P;if(M>=E&&M>=w?(C=l,k=u,B=p,P=h,l>=0?(_=c,S=f,T=d,N=m,z=x,L=v,O=g,D=y):(_=f,S=c,T=m,N=d,z=v,L=x,O=y,D=g)):E>=w?(C=c,k=d,B=x,P=g,c>=0?(_=f,S=l,T=m,N=u,z=v,L=p,O=y,D=h):(_=l,S=f,T=u,N=m,z=p,L=v,O=h,D=y)):(C=f,k=m,B=v,P=y,f>=0?(_=l,S=c,T=u,N=d,z=p,L=x,O=h,D=g):(_=c,S=l,T=d,N=u,z=x,L=p,O=g,D=h)),C===0)return null;const A=_/C,I=S/C,F=1/C,q=T-A*k,ae=N-I*k,X=z-A*B,le=L-I*B,pe=O-A*P,ce=D-I*P,de=pe*le-ce*X,ge=q*ce-ae*pe,Je=X*ae-le*q;if(r){if(de<0||ge<0||Je<0)return null}else if((de<0||ge<0||Je<0)&&(de>0||ge>0||Je>0))return null;const Me=de+ge+Je;if(Me===0)return null;const ve=F*(de*k+ge*B+Je*P);return(Me>0?ve<0:ve>0)?null:this.at(ve/Me,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class En extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const z0=new bt,as=new L_,Rl=new Io,O0=new G,Cl=new G,Pl=new G,Ll=new G,Lf=new G,Il=new G,k0=new G,Dl=new G;class $e extends en{constructor(e=new Yt,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Il.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=a[l],u=s[l];f!==0&&(Lf.fromBufferAttribute(u,e),o?Il.addScaledVector(Lf,f):Il.addScaledVector(Lf.sub(t),f))}t.add(Il)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(s),as.copy(e.ray).recast(e.near),!(Rl.containsPoint(as.origin)===!1&&(as.intersectSphere(Rl,O0)===null||as.origin.distanceToSquared(O0)>(e.far-e.near)**2))&&(z0.copy(s).invert(),as.copy(e.ray).applyMatrix4(z0),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const v=d[p],h=o[v.materialIndex],g=Math.max(v.start,m.start),y=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let M=g,E=y;M<E;M+=3){const w=a.getX(M),_=a.getX(M+1),S=a.getX(M+2);r=Nl(this,h,e,i,c,f,u,w,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const p=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let v=p,h=x;v<h;v+=3){const g=a.getX(v),y=a.getX(v+1),M=a.getX(v+2);r=Nl(this,o,e,i,c,f,u,g,y,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const v=d[p],h=o[v.materialIndex],g=Math.max(v.start,m.start),y=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let M=g,E=y;M<E;M+=3){const w=M,_=M+1,S=M+2;r=Nl(this,h,e,i,c,f,u,w,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const p=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let v=p,h=x;v<h;v+=3){const g=v,y=v+1,M=v+2;r=Nl(this,o,e,i,c,f,u,g,y,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function zS(n,e,t,i,r,s,o,a){let l;if(e.side===wn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ts,a),l===null)return null;Dl.copy(a),Dl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Dl);return c<t.near||c>t.far?null:{distance:c,point:Dl.clone(),object:n}}function Nl(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Cl),n.getVertexPosition(l,Pl),n.getVertexPosition(c,Ll);const f=zS(n,e,t,i,Cl,Pl,Ll,k0);if(f){const u=new G;Li.getBarycoord(k0,Cl,Pl,Ll,u),r&&(f.uv=Li.getInterpolatedAttribute(r,a,l,c,u,new Xe)),s&&(f.uv1=Li.getInterpolatedAttribute(s,a,l,c,u,new Xe)),o&&(f.normal=Li.getInterpolatedAttribute(o,a,l,c,u,new G),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new G,materialIndex:0};Li.getNormal(Cl,Pl,Ll,d.normal),f.face=d,f.barycoord=u}return f}class I_ extends Dn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=_n,f=_n,u,d){super(null,o,a,l,c,f,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class B0 extends Nn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Vs=new bt,G0=new bt,Ul=[],H0=new rs,OS=new bt,$o=new $e,Ko=new Io;class If extends $e{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new B0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,OS)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vs),H0.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(H0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Io),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vs),Ko.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(i),e.ray.intersectsSphere(Ko)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Vs),G0.multiplyMatrices(i,Vs),$o.matrixWorld=G0,$o.raycast(e,Ul);for(let o=0,a=Ul.length;o<a;o++){const l=Ul[o];l.instanceId=s,l.object=this,t.push(l)}Ul.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new B0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new I_(new Float32Array(r*this.count),r,this.count,Gp,Ii));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ls=new Io,kS=new Xe(.5,.5),Fl=new G;class Ha{constructor(e=new Pr,t=new Pr,i=new Pr,r=new Pr,s=new Pr,o=new Pr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],u=s[5],d=s[6],m=s[7],p=s[8],x=s[9],v=s[10],h=s[11],g=s[12],y=s[13],M=s[14],E=s[15];if(r[0].setComponents(c-o,m-f,h-p,E-g).normalize(),r[1].setComponents(c+o,m+f,h+p,E+g).normalize(),r[2].setComponents(c+a,m+u,h+x,E+y).normalize(),r[3].setComponents(c-a,m-u,h-x,E-y).normalize(),i)r[4].setComponents(l,d,v,M).normalize(),r[5].setComponents(c-l,m-d,h-v,E-M).normalize();else if(r[4].setComponents(c-l,m-d,h-v,E-M).normalize(),t===Di)r[5].setComponents(c+l,m+d,h+v,E+M).normalize();else if(t===Ga)r[5].setComponents(l,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);const t=kS.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Fl.x=r.normal.x>0?e.max.x:e.min.x,Fl.y=r.normal.y>0?e.max.y:e.min.y,Fl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const V0=new bt;class Kp{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];V0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ha),i[r].setFromProjectionMatrix(V0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ha),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Kp().copy(this)}}class BS extends _r{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const W0=new bt,Cd=new L_,zl=new Io,Ol=new G;class GS extends en{constructor(e=new Yt,t=new BS){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zl.copy(i.boundingSphere),zl.applyMatrix4(r),zl.radius+=s,e.ray.intersectsSphere(zl)===!1)return;W0.copy(r).invert(),Cd.copy(e.ray).applyMatrix4(W0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let p=d,x=m;p<x;p++){const v=c.getX(p);Ol.fromBufferAttribute(u,v),X0(Ol,v,l,r,e,t,this)}}else{const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let p=d,x=m;p<x;p++)Ol.fromBufferAttribute(u,p),X0(Ol,p,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function X0(n,e,t,i,r,s,o){const a=Cd.distanceSqToPoint(n);if(a<t){const l=new G;Cd.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class D_ extends Dn{constructor(e=[],t=wo,i,r,s,o,a,l,c,f){super(e,t,i,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class N_ extends Dn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bo extends Dn{constructor(e,t,i=ji,r,s,o,a=_n,l=_n,c,f=Qr,u=1){if(f!==Qr&&f!==Or)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,r,s,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class U_ extends bo{constructor(e,t=ji,i=wo,r,s,o=_n,a=_n,l,c=Qr){const f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,i,r,s,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class F_ extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Nt extends Yt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],f=[],u=[];let d=0,m=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,r,o,2),p("x","z","y",1,-1,e,i,-t,r,o,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(u,2));function p(x,v,h,g,y,M,E,w,_,S,C){const T=M/_,N=E/S,k=M/2,z=E/2,L=w/2,B=_+1,O=S+1;let D=0,P=0;const A=new G;for(let I=0;I<O;I++){const F=I*N-z;for(let q=0;q<B;q++){const ae=q*T-k;A[x]=ae*g,A[v]=F*y,A[h]=L,c.push(A.x,A.y,A.z),A[x]=0,A[v]=0,A[h]=w>0?1:-1,f.push(A.x,A.y,A.z),u.push(q/_),u.push(1-I/S),D+=1}}for(let I=0;I<S;I++)for(let F=0;F<_;F++){const q=d+F+B*I,ae=d+F+B*(I+1),X=d+(F+1)+B*(I+1),le=d+(F+1)+B*I;l.push(q,ae,le),l.push(ae,X,le),P+=6}a.addGroup(m,P,C),m+=P,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class gi extends Yt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],f=t/2,u=Math.PI/2*e,d=t,m=2*u+d,p=i*2+s,x=r+1,v=new G,h=new G;for(let g=0;g<=p;g++){let y=0,M=0,E=0,w=0;if(g<=i){const C=g/i,T=C*Math.PI/2;M=-f-e*Math.cos(T),E=e*Math.sin(T),w=-e*Math.cos(T),y=C*u}else if(g<=i+s){const C=(g-i)/s;M=-f+C*t,E=e,w=0,y=u+C*d}else{const C=(g-i-s)/i,T=C*Math.PI/2;M=f+e*Math.sin(T),E=e*Math.cos(T),w=e*Math.sin(T),y=u+d+C*u}const _=Math.max(0,Math.min(1,y/m));let S=0;g===0?S=.5/r:g===p&&(S=-.5/r);for(let C=0;C<=r;C++){const T=C/r,N=T*Math.PI*2,k=Math.sin(N),z=Math.cos(N);h.x=-E*z,h.y=M,h.z=E*k,a.push(h.x,h.y,h.z),v.set(-E*z,w,E*k),v.normalize(),l.push(v.x,v.y,v.z),c.push(T+S,_)}if(g>0){const C=(g-1)*x;for(let T=0;T<r;T++){const N=C+T,k=C+T+1,z=g*x+T,L=g*x+T+1;o.push(N,k,z),o.push(k,L,z)}}}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ps extends Yt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new G,f=new Xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const m=i+u/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/e+1)/2,f.y=(o[d+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ve extends Yt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],u=[],d=[],m=[];let p=0;const x=[],v=i/2;let h=0;g(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(m,2));function g(){const M=new G,E=new G;let w=0;const _=(t-e)/i;for(let S=0;S<=s;S++){const C=[],T=S/s,N=T*(t-e)+e;for(let k=0;k<=r;k++){const z=k/r,L=z*l+a,B=Math.sin(L),O=Math.cos(L);E.x=N*B,E.y=-T*i+v,E.z=N*O,u.push(E.x,E.y,E.z),M.set(B,_,O).normalize(),d.push(M.x,M.y,M.z),m.push(z,1-T),C.push(p++)}x.push(C)}for(let S=0;S<r;S++)for(let C=0;C<s;C++){const T=x[C][S],N=x[C+1][S],k=x[C+1][S+1],z=x[C][S+1];(e>0||C!==0)&&(f.push(T,N,z),w+=3),(t>0||C!==s-1)&&(f.push(N,k,z),w+=3)}c.addGroup(h,w,0),h+=w}function y(M){const E=p,w=new Xe,_=new G;let S=0;const C=M===!0?e:t,T=M===!0?1:-1;for(let k=1;k<=r;k++)u.push(0,v*T,0),d.push(0,T,0),m.push(.5,.5),p++;const N=p;for(let k=0;k<=r;k++){const L=k/r*l+a,B=Math.cos(L),O=Math.sin(L);_.x=C*O,_.y=v*T,_.z=C*B,u.push(_.x,_.y,_.z),d.push(0,T,0),w.x=B*.5+.5,w.y=O*.5*T+.5,m.push(w.x,w.y),p++}for(let k=0;k<r;k++){const z=E+k,L=N+k;M===!0?f.push(L,L+1,z):f.push(L+1,L,z),S+=3}c.addGroup(h,S,M===!0?1:2),h+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ve(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jr extends Ve{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Jr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Eu extends Yt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),f(),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(s.slice(),3)),this.setAttribute("uv",new ot(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const y=new G,M=new G,E=new G;for(let w=0;w<t.length;w+=3)m(t[w+0],y),m(t[w+1],M),m(t[w+2],E),l(y,M,E,g)}function l(g,y,M,E){const w=E+1,_=[];for(let S=0;S<=w;S++){_[S]=[];const C=g.clone().lerp(M,S/w),T=y.clone().lerp(M,S/w),N=w-S;for(let k=0;k<=N;k++)k===0&&S===w?_[S][k]=C:_[S][k]=C.clone().lerp(T,k/N)}for(let S=0;S<w;S++)for(let C=0;C<2*(w-S)-1;C++){const T=Math.floor(C/2);C%2===0?(d(_[S][T+1]),d(_[S+1][T]),d(_[S][T])):(d(_[S][T+1]),d(_[S+1][T+1]),d(_[S+1][T]))}}function c(g){const y=new G;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(g),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function f(){const g=new G;for(let y=0;y<s.length;y+=3){g.x=s[y+0],g.y=s[y+1],g.z=s[y+2];const M=v(g)/2/Math.PI+.5,E=h(g)/Math.PI+.5;o.push(M,1-E)}p(),u()}function u(){for(let g=0;g<o.length;g+=6){const y=o[g+0],M=o[g+2],E=o[g+4],w=Math.max(y,M,E),_=Math.min(y,M,E);w>.9&&_<.1&&(y<.2&&(o[g+0]+=1),M<.2&&(o[g+2]+=1),E<.2&&(o[g+4]+=1))}}function d(g){s.push(g.x,g.y,g.z)}function m(g,y){const M=g*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function p(){const g=new G,y=new G,M=new G,E=new G,w=new Xe,_=new Xe,S=new Xe;for(let C=0,T=0;C<s.length;C+=9,T+=6){g.set(s[C+0],s[C+1],s[C+2]),y.set(s[C+3],s[C+4],s[C+5]),M.set(s[C+6],s[C+7],s[C+8]),w.set(o[T+0],o[T+1]),_.set(o[T+2],o[T+3]),S.set(o[T+4],o[T+5]),E.copy(g).add(y).add(M).divideScalar(3);const N=v(E);x(w,T+0,g,N),x(_,T+2,y,N),x(S,T+4,M,N)}}function x(g,y,M,E){E<0&&g.x===1&&(o[y]=g.x-1),M.x===0&&M.z===0&&(o[y]=E/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function h(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eu(e.vertices,e.indices,e.radius,e.detail)}}class Zp extends Eu{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zp(e.radius,e.detail)}}class Qp extends Yt{constructor(e=[new Xe(0,-.5),new Xe(.5,0),new Xe(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ft(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],f=1/t,u=new G,d=new Xe,m=new G,p=new G,x=new G;let v=0,h=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,h=e[g+1].y-e[g].y,m.x=h*1,m.y=-v,m.z=h*0,x.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:v=e[g+1].x-e[g].x,h=e[g+1].y-e[g].y,m.x=h*1,m.y=-v,m.z=h*0,p.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),l.push(m.x,m.y,m.z),x.copy(p)}for(let g=0;g<=t;g++){const y=i+g*f*r,M=Math.sin(y),E=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*M,u.y=e[w].y,u.z=e[w].x*E,o.push(u.x,u.y,u.z),d.x=g/t,d.y=w/(e.length-1),a.push(d.x,d.y);const _=l[3*w+0]*M,S=l[3*w+1],C=l[3*w+0]*E;c.push(_,S,C)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){const M=y+g*e.length,E=M,w=M+e.length,_=M+e.length+1,S=M+1;s.push(E,w,S),s.push(_,S,w)}this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("uv",new ot(a,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qp(e.points,e.segments,e.phiStart,e.phiLength)}}class nu extends Eu{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nu(e.radius,e.detail)}}class Oi extends Yt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,f=l+1,u=e/a,d=t/l,m=[],p=[],x=[],v=[];for(let h=0;h<f;h++){const g=h*d-o;for(let y=0;y<c;y++){const M=y*u-s;p.push(M,-g,0),x.push(0,0,1),v.push(y/a),v.push(1-h/l)}}for(let h=0;h<l;h++)for(let g=0;g<a;g++){const y=g+c*h,M=g+c*(h+1),E=g+1+c*(h+1),w=g+1+c*h;m.push(y,M,w),m.push(M,E,w)}this.setIndex(m),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Tu extends Yt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],f=[];let u=e;const d=(t-e)/r,m=new G,p=new Xe;for(let x=0;x<=r;x++){for(let v=0;v<=i;v++){const h=s+v/i*o;m.x=u*Math.cos(h),m.y=u*Math.sin(h),l.push(m.x,m.y,m.z),c.push(0,0,1),p.x=(m.x/t+1)/2,p.y=(m.y/t+1)/2,f.push(p.x,p.y)}u+=d}for(let x=0;x<r;x++){const v=x*(i+1);for(let h=0;h<i;h++){const g=h+v,y=g,M=g+i+1,E=g+i+2,w=g+1;a.push(y,M,w),a.push(M,E,w)}}this.setIndex(a),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Dt extends Yt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const f=[],u=new G,d=new G,m=[],p=[],x=[],v=[];for(let h=0;h<=i;h++){const g=[],y=h/i,M=o+y*a,E=e*Math.cos(M),w=Math.sqrt(e*e-E*E);let _=0;h===0&&o===0?_=.5/t:h===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const C=S/t,T=r+C*s;u.x=-w*Math.cos(T),u.y=E,u.z=w*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),v.push(C+_,1-y),g.push(c++)}f.push(g)}for(let h=0;h<i;h++)for(let g=0;g<t;g++){const y=f[h][g+1],M=f[h][g],E=f[h+1][g],w=f[h+1][g+1];(h!==0||o>0)&&m.push(y,M,w),(h!==i-1||l<Math.PI)&&m.push(M,E,w)}this.setIndex(m),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pn extends Yt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],f=[],u=[],d=new G,m=new G,p=new G;for(let x=0;x<=i;x++){const v=o+x/i*a;for(let h=0;h<=r;h++){const g=h/r*s;m.x=(e+t*Math.cos(v))*Math.cos(g),m.y=(e+t*Math.cos(v))*Math.sin(g),m.z=t*Math.sin(v),c.push(m.x,m.y,m.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),p.subVectors(m,d).normalize(),f.push(p.x,p.y,p.z),u.push(h/r),u.push(x/i)}}for(let x=1;x<=i;x++)for(let v=1;v<=r;v++){const h=(r+1)*x+v-1,g=(r+1)*(x-1)+v-1,y=(r+1)*(x-1)+v,M=(r+1)*x+v;l.push(h,g,M),l.push(g,y,M)}this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ao(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Y0(r))r.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Y0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function On(n){const e={};for(let t=0;t<n.length;t++){const i=Ao(n[t]);for(const r in i)e[r]=i[r]}return e}function Y0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function HS(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function z_(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const Va={clone:Ao,merge:On};var VS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,WS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=VS,this.fragmentShader=WS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=HS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new G().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Vt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class O_ extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class St extends _r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class XS extends _r{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new qe(16777215),this.specular=new qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Su,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class q0 extends _r{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new qe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class YS extends _r{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Su,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qS extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $S extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Qa extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class k_ extends Qa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Df=new bt,$0=new G,K0=new G;class Jp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;$0.setFromMatrixPosition(e.matrixWorld),t.position.copy($0),K0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(K0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Df.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Df,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ga||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Df)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const kl=new G,Bl=new is,Wi=new G;class B_ extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kl,Bl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Bl,Wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(kl,Bl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Bl,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Tr=new G,Z0=new Xe,Q0=new Xe;class Zn extends B_{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(uf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tu*2*Math.atan(Math.tan(uf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,Z0,Q0),t.subVectors(Q0,Z0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(uf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class KS extends Jp{constructor(){super(new Zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=tu*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class G_ extends Qa{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new KS}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class ZS extends Jp{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0}}class jp extends Qa{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new ZS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class em extends B_{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class QS extends Jp{constructor(){super(new em(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pd extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new QS}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ws=-90,Xs=1;class Ld extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Zn(Ws,Xs,e,t);r.layers=this.layers,this.add(r);const s=new Zn(Ws,Xs,e,t);s.layers=this.layers,this.add(s);const o=new Zn(Ws,Xs,e,t);o.layers=this.layers,this.add(o);const a=new Zn(Ws,Xs,e,t);a.layers=this.layers,this.add(a);const l=new Zn(Ws,Xs,e,t);l.layers=this.layers,this.add(l);const c=new Zn(Ws,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,d,m),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class JS extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class jS{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ew.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function ew(){this._document.hidden===!1&&this.reset()}function J0(n,e,t,i){const r=tw(i);switch(t){case y_:return n*e;case Gp:return n*e/r.components*r.byteLength;case Hp:return n*e/r.components*r.byteLength;case bs:return n*e*2/r.components*r.byteLength;case Vp:return n*e*2/r.components*r.byteLength;case M_:return n*e*3/r.components*r.byteLength;case Zi:return n*e*4/r.components*r.byteLength;case Wp:return n*e*4/r.components*r.byteLength;case xc:case _c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yc:case Mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ed:case nd:return Math.max(n,16)*Math.max(e,8)/4;case jh:case td:return Math.max(n,8)*Math.max(e,8)/2;case id:case rd:case od:case ad:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sd:case Zc:case ld:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ud:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case pd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case md:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _d:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Md:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Sd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wd:case Ed:case Td:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bd:case Ad:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Qc:case Rd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tw(n){switch(n){case oi:case g_:return{byteLength:1,components:1};case Ba:case v_:case Vn:return{byteLength:2,components:1};case kp:case Bp:return{byteLength:2,components:4};case ji:case Op:case Ii:return{byteLength:4,components:1};case x_:case __:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lp}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function H_(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function nw(n){const e=new WeakMap;function t(a,l){const c=a.array,f=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,f),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const f=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,f);else{u.sort((m,p)=>m.start-p.start);let d=0;for(let m=1;m<u.length;m++){const p=u[d],x=u[m];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let m=0,p=u.length;m<p;m++){const x=u[m];n.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var iw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rw=`#ifdef USE_ALPHAHASH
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
#endif`,sw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ow=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cw=`#ifdef USE_AOMAP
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
#endif`,uw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fw=`#ifdef USE_BATCHING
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
#endif`,hw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gw=`#ifdef USE_IRIDESCENCE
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
#endif`,vw=`#ifdef USE_BUMPMAP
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
#endif`,xw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_w=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ww=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ew=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bw=`#define PI 3.141592653589793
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
} // validated`,Aw=`vec3 transformedNormal = objectNormal;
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
#endif`,Rw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nw=`#ifdef USE_ENVMAP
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
#endif`,Uw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fw=`#ifdef USE_ENVMAP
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
#endif`,zw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ow=`#ifdef USE_ENVMAP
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
#endif`,kw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vw=`#ifdef USE_GRADIENTMAP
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
}`,Ww=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$w=`#ifdef USE_ENVMAP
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
#endif`,Kw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jw=`PhysicalMaterial material;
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
#endif`,e2=`uniform sampler2D dfgLUT;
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
}`,t2=`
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
#endif`,n2=`#if defined( RE_IndirectDiffuse )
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
#endif`,i2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,s2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h2=`#if defined( USE_POINTS_UV )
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
#endif`,d2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g2=`#if defined( USE_MORPHCOLORS )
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
#endif`,v2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x2=`#ifdef USE_MORPHTARGETS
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
#endif`,_2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T2=`#ifdef USE_NORMALMAP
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
#endif`,b2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G2=`float getShadowMask() {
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
}`,H2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V2=`#ifdef USE_SKINNING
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
#endif`,W2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X2=`#ifdef USE_SKINNING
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
#endif`,Y2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z2=`#ifdef USE_TRANSMISSION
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
#endif`,Q2=`#ifdef USE_TRANSMISSION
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
#endif`,J2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iE=`uniform sampler2D t2D;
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
}`,rE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sE=`uniform float backgroundBlurriness;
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
}`,oE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lE=`#include <common>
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
}`,cE=`#if DEPTH_PACKING == 3200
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
}`,uE=`#define DISTANCE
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
}`,fE=`#define DISTANCE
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
}`,hE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pE=`uniform float scale;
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
}`,mE=`uniform vec3 diffuse;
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
}`,gE=`#include <common>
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
}`,vE=`uniform vec3 diffuse;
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
}`,xE=`#define LAMBERT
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
}`,_E=`#define LAMBERT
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
}`,yE=`#define MATCAP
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
}`,ME=`#define MATCAP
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
}`,SE=`#define NORMAL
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
}`,wE=`#define NORMAL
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
}`,EE=`#define PHONG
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
}`,TE=`#define PHONG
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
}`,bE=`#define STANDARD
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
}`,AE=`#define STANDARD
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
}`,RE=`#define TOON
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
}`,CE=`#define TOON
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
}`,PE=`uniform float size;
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
}`,LE=`uniform vec3 diffuse;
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
}`,IE=`#include <common>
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
}`,DE=`uniform vec3 color;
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
}`,NE=`uniform float rotation;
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
}`,UE=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:iw,alphahash_pars_fragment:rw,alphamap_fragment:sw,alphamap_pars_fragment:ow,alphatest_fragment:aw,alphatest_pars_fragment:lw,aomap_fragment:cw,aomap_pars_fragment:uw,batching_pars_vertex:fw,batching_vertex:hw,begin_vertex:dw,beginnormal_vertex:pw,bsdfs:mw,iridescence_fragment:gw,bumpmap_pars_fragment:vw,clipping_planes_fragment:xw,clipping_planes_pars_fragment:_w,clipping_planes_pars_vertex:yw,clipping_planes_vertex:Mw,color_fragment:Sw,color_pars_fragment:ww,color_pars_vertex:Ew,color_vertex:Tw,common:bw,defaultnormal_vertex:Aw,displacementmap_pars_vertex:Rw,displacementmap_vertex:Cw,emissivemap_fragment:Pw,emissivemap_pars_fragment:Lw,colorspace_fragment:Iw,colorspace_pars_fragment:Dw,envmap_fragment:Nw,envmap_common_pars_fragment:Uw,envmap_pars_fragment:Fw,envmap_pars_vertex:zw,envmap_physical_pars_fragment:$w,envmap_vertex:Ow,fog_vertex:kw,fog_pars_vertex:Bw,fog_fragment:Gw,fog_pars_fragment:Hw,gradientmap_pars_fragment:Vw,lightmap_pars_fragment:Ww,lights_lambert_fragment:Xw,lights_lambert_pars_fragment:Yw,lights_pars_begin:qw,lights_toon_fragment:Kw,lights_toon_pars_fragment:Zw,lights_phong_fragment:Qw,lights_phong_pars_fragment:Jw,lights_physical_fragment:jw,lights_physical_pars_fragment:e2,lights_fragment_begin:t2,lights_fragment_maps:n2,lights_fragment_end:i2,lightprobes_pars_fragment:r2,logdepthbuf_fragment:s2,logdepthbuf_pars_fragment:o2,logdepthbuf_pars_vertex:a2,logdepthbuf_vertex:l2,map_fragment:c2,map_pars_fragment:u2,map_particle_fragment:f2,map_particle_pars_fragment:h2,metalnessmap_fragment:d2,metalnessmap_pars_fragment:p2,morphinstance_vertex:m2,morphcolor_vertex:g2,morphnormal_vertex:v2,morphtarget_pars_vertex:x2,morphtarget_vertex:_2,normal_fragment_begin:y2,normal_fragment_maps:M2,normal_pars_fragment:S2,normal_pars_vertex:w2,normal_vertex:E2,normalmap_pars_fragment:T2,clearcoat_normal_fragment_begin:b2,clearcoat_normal_fragment_maps:A2,clearcoat_pars_fragment:R2,iridescence_pars_fragment:C2,opaque_fragment:P2,packing:L2,premultiplied_alpha_fragment:I2,project_vertex:D2,dithering_fragment:N2,dithering_pars_fragment:U2,roughnessmap_fragment:F2,roughnessmap_pars_fragment:z2,shadowmap_pars_fragment:O2,shadowmap_pars_vertex:k2,shadowmap_vertex:B2,shadowmask_pars_fragment:G2,skinbase_vertex:H2,skinning_pars_vertex:V2,skinning_vertex:W2,skinnormal_vertex:X2,specularmap_fragment:Y2,specularmap_pars_fragment:q2,tonemapping_fragment:$2,tonemapping_pars_fragment:K2,transmission_fragment:Z2,transmission_pars_fragment:Q2,uv_pars_fragment:J2,uv_pars_vertex:j2,uv_vertex:eE,worldpos_vertex:tE,background_vert:nE,background_frag:iE,backgroundCube_vert:rE,backgroundCube_frag:sE,cube_vert:oE,cube_frag:aE,depth_vert:lE,depth_frag:cE,distance_vert:uE,distance_frag:fE,equirect_vert:hE,equirect_frag:dE,linedashed_vert:pE,linedashed_frag:mE,meshbasic_vert:gE,meshbasic_frag:vE,meshlambert_vert:xE,meshlambert_frag:_E,meshmatcap_vert:yE,meshmatcap_frag:ME,meshnormal_vert:SE,meshnormal_frag:wE,meshphong_vert:EE,meshphong_frag:TE,meshphysical_vert:bE,meshphysical_frag:AE,meshtoon_vert:RE,meshtoon_frag:CE,points_vert:PE,points_frag:LE,shadow_vert:IE,shadow_frag:DE,sprite_vert:NE,sprite_frag:UE},Fe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},$i={basic:{uniforms:On([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:On([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:On([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:On([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:On([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new qe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:On([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:On([Fe.points,Fe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:On([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:On([Fe.common,Fe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:On([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:On([Fe.sprite,Fe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:On([Fe.common,Fe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:On([Fe.lights,Fe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};$i.physical={uniforms:On([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Gl={r:0,b:0,g:0},FE=new bt,V_=new nt;V_.set(-1,0,0,0,1,0,0,0,1);function zE(n,e,t,i,r,s){const o=new qe(0);let a=r===!0?0:1,l,c,f=null,u=0,d=null;function m(g){let y=g.isScene===!0?g.background:null;if(y&&y.isTexture){const M=g.backgroundBlurriness>0;y=e.get(y,M)}return y}function p(g){let y=!1;const M=m(g);M===null?v(o,a):M&&M.isColor&&(v(M,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(g,y){const M=m(y);M&&M.isCubeTexture?(c===void 0&&(c=new $e(new Nt(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ao($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(FE.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(V_),c.material.toneMapped=ut.getTransfer(M.colorSpace)!==Mt,(f!==M||u!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=M,u=M.version,d=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new $e(new Oi(2,2),new In({name:"BackgroundMaterial",uniforms:Ao($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(M.colorSpace)!==Mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,d=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,y){g.getRGB(Gl,z_(n)),t.buffers.color.setClear(Gl.r,Gl.g,Gl.b,y,s)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,y=1){o.set(g),a=y,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:p,addToRenderList:x,dispose:h}}function OE(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(N,k,z,L,B){let O=!1;const D=u(N,L,z,k);s!==D&&(s=D,c(s.object)),O=m(N,L,z,B),O&&p(N,L,z,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(N,k,z,L),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function f(N){return n.deleteVertexArray(N)}function u(N,k,z,L){const B=L.wireframe===!0;let O=i[k.id];O===void 0&&(O={},i[k.id]=O);const D=N.isInstancedMesh===!0?N.id:0;let P=O[D];P===void 0&&(P={},O[D]=P);let A=P[z.id];A===void 0&&(A={},P[z.id]=A);let I=A[B];return I===void 0&&(I=d(l()),A[B]=I),I}function d(N){const k=[],z=[],L=[];for(let B=0;B<t;B++)k[B]=0,z[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:z,attributeDivisors:L,object:N,attributes:{},index:null}}function m(N,k,z,L){const B=s.attributes,O=k.attributes;let D=0;const P=z.getAttributes();for(const A in P)if(P[A].location>=0){const F=B[A];let q=O[A];if(q===void 0&&(A==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),A==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),F===void 0||F.attribute!==q||q&&F.data!==q.data)return!0;D++}return s.attributesNum!==D||s.index!==L}function p(N,k,z,L){const B={},O=k.attributes;let D=0;const P=z.getAttributes();for(const A in P)if(P[A].location>=0){let F=O[A];F===void 0&&(A==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),A==="instanceColor"&&N.instanceColor&&(F=N.instanceColor));const q={};q.attribute=F,F&&F.data&&(q.data=F.data),B[A]=q,D++}s.attributes=B,s.attributesNum=D,s.index=L}function x(){const N=s.newAttributes;for(let k=0,z=N.length;k<z;k++)N[k]=0}function v(N){h(N,0)}function h(N,k){const z=s.newAttributes,L=s.enabledAttributes,B=s.attributeDivisors;z[N]=1,L[N]===0&&(n.enableVertexAttribArray(N),L[N]=1),B[N]!==k&&(n.vertexAttribDivisor(N,k),B[N]=k)}function g(){const N=s.newAttributes,k=s.enabledAttributes;for(let z=0,L=k.length;z<L;z++)k[z]!==N[z]&&(n.disableVertexAttribArray(z),k[z]=0)}function y(N,k,z,L,B,O,D){D===!0?n.vertexAttribIPointer(N,k,z,B,O):n.vertexAttribPointer(N,k,z,L,B,O)}function M(N,k,z,L){x();const B=L.attributes,O=z.getAttributes(),D=k.defaultAttributeValues;for(const P in O){const A=O[P];if(A.location>=0){let I=B[P];if(I===void 0&&(P==="instanceMatrix"&&N.instanceMatrix&&(I=N.instanceMatrix),P==="instanceColor"&&N.instanceColor&&(I=N.instanceColor)),I!==void 0){const F=I.normalized,q=I.itemSize,ae=e.get(I);if(ae===void 0)continue;const X=ae.buffer,le=ae.type,pe=ae.bytesPerElement,ce=le===n.INT||le===n.UNSIGNED_INT||I.gpuType===Op;if(I.isInterleavedBufferAttribute){const de=I.data,ge=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Je=I.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Me=0;Me<A.locationSize;Me++)h(A.location+Me,de.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Me=0;Me<A.locationSize;Me++)v(A.location+Me);n.bindBuffer(n.ARRAY_BUFFER,X);for(let Me=0;Me<A.locationSize;Me++)y(A.location+Me,q/A.locationSize,le,F,ge*pe,(Je+q/A.locationSize*Me)*pe,ce)}else{if(I.isInstancedBufferAttribute){for(let de=0;de<A.locationSize;de++)h(A.location+de,I.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let de=0;de<A.locationSize;de++)v(A.location+de);n.bindBuffer(n.ARRAY_BUFFER,X);for(let de=0;de<A.locationSize;de++)y(A.location+de,q/A.locationSize,le,F,q*pe,q/A.locationSize*de*pe,ce)}}else if(D!==void 0){const F=D[P];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(A.location,F);break;case 3:n.vertexAttrib3fv(A.location,F);break;case 4:n.vertexAttrib4fv(A.location,F);break;default:n.vertexAttrib1fv(A.location,F)}}}}g()}function E(){C();for(const N in i){const k=i[N];for(const z in k){const L=k[z];for(const B in L){const O=L[B];for(const D in O)f(O[D].object),delete O[D];delete L[B]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;const k=i[N.id];for(const z in k){const L=k[z];for(const B in L){const O=L[B];for(const D in O)f(O[D].object),delete O[D];delete L[B]}}delete i[N.id]}function _(N){for(const k in i){const z=i[k];for(const L in z){const B=z[L];if(B[N.id]===void 0)continue;const O=B[N.id];for(const D in O)f(O[D].object),delete O[D];delete B[N.id]}}}function S(N){for(const k in i){const z=i[k],L=N.isInstancedMesh===!0?N.id:0,B=z[L];if(B!==void 0){for(const O in B){const D=B[O];for(const P in D)f(D[P].object),delete D[P];delete B[O]}delete z[L],Object.keys(z).length===0&&delete i[k]}}}function C(){T(),o=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:v,disableUnusedAttributes:g}}function kE(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let d=0;for(let m=0;m<f;m++)d+=c[m];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function BE(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Zi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==oi&&_!==Ii&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(tt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:v,maxAttributes:h,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:M,maxSamples:E,samples:w}}function GE(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Pr,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const m=u.length!==0||d||i!==0||r;return r=d,i=u.length,m},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,m){const p=u.clippingPlanes,x=u.clipIntersection,v=u.clipShadows,h=n.get(u);if(!r||p===null||p.length===0||s&&!v)s?f(null):c();else{const g=s?0:i,y=g*4;let M=h.clippingState||null;l.value=M,M=f(p,d,y,m);for(let E=0;E!==y;++E)M[E]=t[E];h.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,m,p){const x=u!==null?u.length:0;let v=null;if(x!==0){if(v=l.value,p!==!0||v===null){const h=m+x*4,g=d.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<h)&&(v=new Float32Array(h));for(let y=0,M=m;y!==x;++y,M+=4)o.copy(u[y]).applyMatrix4(g,a),o.normal.toArray(v,M),v[M+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}class tm extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new D_(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Nt(5,5,5),s=new In({name:"CubemapFromEquirect",uniforms:Ao(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:_s});s.uniforms.tEquirect.value=t;const o=new $e(r,s),a=t.minFilter;return t.minFilter===zr&&(t.minFilter=Jn),new Ld(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const j0=256,HE=3,VE=20,W_=256,X_=16,WE=3,XE=new G,YE=new qe;class Wa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ld(1,10,null),this._boxMesh=new $e(new Nt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=XE}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(YE));const v=new Ld(i,r,f);return v.position.copy(a),v.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=p,e.background=x,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ng(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(j0,mS(e))}_fromTexture(e,t){e.mapping===wo||e.mapping===Oa?this._setSize(e.image.length===0?j0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=eg(e,!1,!1),i=Math.log2(e)-HE;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=eg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===wo||e.mapping===Oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=ng()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qE(),this._integrationMaterial=$E());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/X_);for(let o=0;o<=i;o++){const a=Wa.lodToRoughness(o,i);if(o>i-WE)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(W_*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=KE());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function eg(n,e,t){return new tm(n,{minFilter:zr,generateMipmaps:e,type:Vn,colorSpace:Jc,depthBuffer:t})}function Ja(n,e,t){return new In({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:wn,blending:_s,depthTest:!1,depthWrite:!1})}function qE(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${W_}u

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
	`)}function $E(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:X_}},`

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
	`)}function KE(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${VE}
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
	`)}function tg(){return Ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ng(){return Ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ZE(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,m=!1){return d==null?null:m?o(d):s(d)}function s(d){if(d&&d.isTexture){const m=d.mapping;if(m===of||m===af)if(e.has(d)){const p=e.get(d).texture;return a(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const x=new tm(p.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const m=d.mapping,p=m===of||m===af,x=m===wo||m===Oa;if(p||x){let v=t.get(d);const h=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==h)return i===null&&(i=new Wa(n)),v=p?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),v.texture;if(v!==void 0)return v.texture;{const g=d.image;return p&&g&&g.height>0||x&&g&&l(g)?(i===null&&(i=new Wa(n)),v=p?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),d.addEventListener("dispose",f),v.texture):null}}}return d}function a(d,m){return m===of?d.mapping=wo:m===af&&(d.mapping=Oa),d}function l(d){let m=0;const p=6;for(let x=0;x<p;x++)d[x]!==void 0&&m++;return m===p}function c(d){const m=d.target;m.removeEventListener("dispose",c);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function f(d){const m=d.target;m.removeEventListener("dispose",f);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function QE(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&wc("WebGLRenderer: "+i+" extension not supported."),r}}}function JE(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const v in p.attributes)e.remove(p.attributes[v]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);const x=s.get(p);x&&(e.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function f(p){const x=p.attributes;for(const v in x)e.update(x[v],n.ARRAY_BUFFER)}function u(p){const x=p.index,v=p.attributes.position;let h=0;if(v===void 0)return;const g=x!==null?x.array.length:v.array.length/3-1,y=v.count>=65535?P_:C_,M=new y(Math.ceil(g/3)*6,1),E=M.array;if(x!==null){const _=x.array;h=x.version;for(let S=0,C=0;S<g;S+=3){const T=_[S+0],N=_[S+1],k=_[S+2];E[C++]=T,E[C++]=N,E[C++]=N,E[C++]=k,E[C++]=k,E[C++]=T}}else{h=v.version;for(let _=0,S=0;_<g;_+=3){const C=_+0,T=_+1,N=_+2;E[S++]=C,E[S++]=T,E[S++]=T,E[S++]=N,E[S++]=N,E[S++]=C}}M.version=h;const w=s.get(p);w&&e.remove(w),s.set(p,M)}function d(p){const x=s.get(p);if(x){const v=p.index;v!==null&&x.version<v.version&&u(p)}else u(p);return s.get(p)}function m(){for(const p in r){const x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:d,dispose:m}}function jE(n,e,t){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,s,u*o),t.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,u*o,m),t.update(d,i,m))}function f(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,m);let x=0;for(let v=0;v<m;v++)x+=d[v];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function eT(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:yt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function tT(n,e,t){const i=new WeakMap,r=new Vt;function s(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let T=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",T)};var m=T;d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),x===!0&&(M=2),v===!0&&(M=3);let E=a.attributes.position.count*M,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const _=new Float32Array(E*w*4*u),S=new b_(_,E,w,u);S.type=Ii,S.needsUpdate=!0;const C=M*4;for(let N=0;N<u;N++){const k=h[N],z=g[N],L=y[N],B=E*w*4*N;for(let O=0;O<k.count;O++){const D=O*C;p===!0&&(r.fromBufferAttribute(k,O),_[B+D+0]=r.x,_[B+D+1]=r.y,_[B+D+2]=r.z,_[B+D+3]=0),x===!0&&(r.fromBufferAttribute(z,O),_[B+D+4]=r.x,_[B+D+5]=r.y,_[B+D+6]=r.z,_[B+D+7]=0),v===!0&&(r.fromBufferAttribute(L,O),_[B+D+8]=r.x,_[B+D+9]=r.y,_[B+D+10]=r.z,_[B+D+11]=L.itemSize===4?r.w:1)}}d={count:u,texture:S,size:new Xe(E,w)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function nT(n,e,t,i,r){let s=new WeakMap;function o(c){const f=r.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==f&&(e.update(d),s.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){const m=c.skeleton;s.get(m)!==f&&(m.update(),s.set(m,f))}return d}function a(){s=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const iT={[Ip]:"LINEAR_TONE_MAPPING",[Dp]:"REINHARD_TONE_MAPPING",[Np]:"CINEON_TONE_MAPPING",[wu]:"ACES_FILMIC_TONE_MAPPING",[Fp]:"AGX_TONE_MAPPING",[zp]:"NEUTRAL_TONE_MAPPING",[Up]:"CUSTOM_TONE_MAPPING"};function rT(n,e,t,i,r,s){const o=new Wn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const f=new Yt;f.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ot([0,2,0,0,2,0],2));const u=new O_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $e(f,u),m=new em(-1,1,1,-1,0,1);let p=null,x=null,v=!1,h,g=null,y=[],M=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let _=0;_<y.length;_++){const S=y[_];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){y=E,M=y.length>0&&y[0].isRenderPass===!0;const w=o.width,_=o.height;y.length>0&&a===null&&(a=new Wn(w,_,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(w,_,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&y.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new bo(w,_),s===!0&&(c.format=Or,c.type=Eo)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<y.length;C++){const T=y[C];T.setSize&&T.setSize(w,_),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(E,w){if(v||E.toneMapping===hr&&y.length===0)return!1;if(g=w,w!==null){const _=w.width,S=w.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return M===!1&&E.setRenderTarget(o),h=E.toneMapping,E.toneMapping=hr,!0},this.hasRenderPass=function(){return M},this.end=function(E,w){E.toneMapping=h,v=!0;let _=o,S=a;for(let C=0;C<y.length;C++){const T=y[C];T.enabled!==!1&&(T.render(E,S,_,w),T.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,u.defines={},ut.getTransfer(p)===Mt&&(u.defines.SRGB_TRANSFER="");const C=iT[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(g),E.render(d,m),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),u.dispose()}}const Y_=new Dn,q_=new bo(1,1),$_=new U_(1),K_=new b_,Z_=new wS,Q_=new D_,ig=[],rg=[],sg=new Float32Array(16),og=new Float32Array(9),ag=new Float32Array(4);function Do(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=ig[r];if(s===void 0&&(s=new Float32Array(r),ig[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bu(n,e){let t=rg[e];t===void 0&&(t=new Int32Array(e),rg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function oT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function aT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function lT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function cT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;ag.set(i),n.uniformMatrix2fv(this.addr,!1,ag),cn(t,i)}}function uT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;og.set(i),n.uniformMatrix3fv(this.addr,!1,og),cn(t,i)}}function fT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;sg.set(i),n.uniformMatrix4fv(this.addr,!1,sg),cn(t,i)}}function hT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function dT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function pT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function mT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function gT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function xT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function _T(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function Au(n){return n.version===0&&(n.compareFunction=E_,n.needsUpdate=!0),n}function yT(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Au(q_):s=Y_,t.setTexture2D(e||s,r)}function MT(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Z_,r)}function ST(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Au($_):s=Q_,t.setTextureCube(e||s,r)}function wT(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||K_,r)}function ET(n){switch(n){case 5126:return sT;case 35664:return oT;case 35665:return aT;case 35666:return lT;case 35674:return cT;case 35675:return uT;case 35676:return fT;case 5124:case 35670:return hT;case 35667:case 35671:return dT;case 35668:case 35672:return pT;case 35669:case 35673:return mT;case 5125:return gT;case 36294:return vT;case 36295:return xT;case 36296:return _T;case 35678:case 36198:case 36298:case 36306:case 35682:return yT;case 35679:case 36299:case 36307:return MT;case 35680:case 36300:case 36308:case 36293:return ST;case 36289:case 36303:case 36311:case 36292:return wT}}function TT(n,e){n.uniform1fv(this.addr,e)}function bT(n,e){const t=Do(e,this.size,2);n.uniform2fv(this.addr,t)}function AT(n,e){const t=Do(e,this.size,3);n.uniform3fv(this.addr,t)}function RT(n,e){const t=Do(e,this.size,4);n.uniform4fv(this.addr,t)}function CT(n,e){const t=Do(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function PT(n,e){const t=Do(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function LT(n,e){const t=Do(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function IT(n,e){n.uniform1iv(this.addr,e)}function DT(n,e){n.uniform2iv(this.addr,e)}function NT(n,e){n.uniform3iv(this.addr,e)}function UT(n,e){n.uniform4iv(this.addr,e)}function FT(n,e){n.uniform1uiv(this.addr,e)}function zT(n,e){n.uniform2uiv(this.addr,e)}function OT(n,e){n.uniform3uiv(this.addr,e)}function kT(n,e){n.uniform4uiv(this.addr,e)}function BT(n,e,t){const i=this.cache,r=e.length,s=bu(t,r);ln(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Au(q_):o=Y_;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function GT(n,e,t){const i=this.cache,r=e.length,s=bu(t,r);ln(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Z_,s[o])}function HT(n,e,t){const i=this.cache,r=e.length,s=bu(t,r);ln(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Au($_):o=Q_;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function VT(n,e,t){const i=this.cache,r=e.length,s=bu(t,r);ln(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||K_,s[o])}function WT(n){switch(n){case 5126:return TT;case 35664:return bT;case 35665:return AT;case 35666:return RT;case 35674:return CT;case 35675:return PT;case 35676:return LT;case 5124:case 35670:return IT;case 35667:case 35671:return DT;case 35668:case 35672:return NT;case 35669:case 35673:return UT;case 5125:return FT;case 36294:return zT;case 36295:return OT;case 36296:return kT;case 35678:case 36198:case 36298:case 36306:case 35682:return BT;case 35679:case 36299:case 36307:return GT;case 35680:case 36300:case 36308:case 36293:return HT;case 36289:case 36303:case 36311:case 36292:return VT}}class XT{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ET(t.type)}}class YT{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WT(t.type)}}class qT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Nf=/(\w+)(\])?(\[|\.)?/g;function lg(n,e){n.seq.push(e),n.map[e.id]=e}function $T(n,e,t){const i=n.name,r=i.length;for(Nf.lastIndex=0;;){const s=Nf.exec(i),o=Nf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){lg(t,c===void 0?new XT(a,n,e):new YT(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new qT(a),lg(t,u)),t=u}}}class Ec{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);$T(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function cg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const KT=37297;let ZT=0;function QT(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const ug=new nt;function JT(n){ut._getMatrix(ug,ut.workingColorSpace,n);const e=`mat3( ${ug.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case jc:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+QT(n.getShaderSource(e),a)}else return s}function jT(n,e){const t=JT(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const eb={[Ip]:"Linear",[Dp]:"Reinhard",[Np]:"Cineon",[wu]:"ACESFilmic",[Fp]:"AgX",[zp]:"Neutral",[Up]:"Custom"};function tb(n,e){const t=eb[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hl=new G;function nb(){ut.getLuminanceCoefficients(Hl);const n=Hl.x.toFixed(4),e=Hl.y.toFixed(4),t=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ib(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function rb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function oa(n){return n!==""}function hg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ob=/^[ \t]*#include +<([\w\d./]+)>/gm;function Id(n){return n.replace(ob,ab)}function ab(n,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Id(t)}const lb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pg(n){return n.replace(lb,cb)}function cb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function mg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const ub={[vc]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};function fb(n){return ub[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const hb={[Oa]:"ENVMAP_MODE_REFRACTION"};function db(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":hb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const pb={[Su]:"ENVMAP_BLENDING_MULTIPLY",[JM]:"ENVMAP_BLENDING_MIX",[jM]:"ENVMAP_BLENDING_ADD"};function mb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":pb[n.combine]||"ENVMAP_BLENDING_NONE"}function gb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=fb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=db(t),u=mb(t),d=ib(t),m=rb(s),p=r.createProgram();let x,v,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oa).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oa).join(`
`),v.length>0&&(v+=`
`)):(x=[mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),v=[mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hr?"#define TONE_MAPPING":"",t.toneMapping!==hr?st.tonemapping_pars_fragment:"",t.toneMapping!==hr?tb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,jT("linearToOutputTexel",t.outputColorSpace),nb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),o=Id(o),o=hg(o,t),o=dg(o,t),a=Id(a),a=hg(a,t),a=dg(a,t),o=pg(o),a=pg(a),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",t.glslVersion===w0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===w0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=h+x+o,y=h+v+a,M=cg(r,r.VERTEX_SHADER,g),E=cg(r,r.FRAGMENT_SHADER,y);r.attachShader(p,M),r.attachShader(p,E),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function w(T){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(p)||"",k=r.getShaderInfoLog(M)||"",z=r.getShaderInfoLog(E)||"",L=N.trim(),B=k.trim(),O=z.trim();let D=!0,P=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,M,E);else{const A=fg(r,M,"vertex"),I=fg(r,E,"fragment");yt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+A+`
`+I)}else L!==""?tt("WebGLProgram: Program Info Log:",L):(B===""||O==="")&&(P=!1);P&&(T.diagnostics={runnable:D,programLog:L,vertexShader:{log:B,prefix:x},fragmentShader:{log:O,prefix:v}})}r.deleteShader(M),r.deleteShader(E),_=new Ec(r,p),S=sb(r,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(p,KT)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ZT++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=E,this}let vb=0;class xb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new _b(e),t.set(e,i)),i}}class _b{constructor(e){this.id=vb++,this.code=e,this.usedTimes=0}}function yb(n){return n===bs||n===Zc||n===Qc}function Mb(n,e,t,i,r,s){const o=new A_,a=new xb,l=new Set,c=[],f=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,C,T,N,k){const z=T.fog,L=N.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=e.get(_.envMap||B,O),P=d[_.type];let A=i.precision;_.precision!==null&&(A=i.getMaxPrecision(_.precision),A!==_.precision&&tt("WebGLProgram.getParameters:",_.precision,"not supported, using",A,"instead."));const I=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,F=I!==void 0?I.length:0;let q=0;L.morphAttributes.position!==void 0&&(q=1),L.morphAttributes.normal!==void 0&&(q=2),L.morphAttributes.color!==void 0&&(q=3);let ae,X,le,pe;if(P){const ye=$i[P];ae=ye.vertexShader,X=ye.fragmentShader}else{ae=_.vertexShader,X=_.fragmentShader;const ye=a.getVertexShaderStage(_),et=a.getFragmentShaderStage(_);a.update(_,ye,et),le=ye.id,pe=et.id}const ce=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),ge=N.isInstancedMesh===!0,Je=N.isBatchedMesh===!0,Me=!!_.map,ve=!!_.matcap,xe=!!D,Pe=xe&&D.isPMREMTexture===!0,je=!!_.aoMap,ht=!!_.lightMap,Ke=!!_.bumpMap&&_.wireframe===!1,dt=!!_.normalMap,zt=!!_.displacementMap,wt=!!_.emissiveMap,Ot=!!_.metalnessMap,kt=!!_.roughnessMap,Zt=_.anisotropy>0,$=_.clearcoat>0,Bt=_.diffuseRoughness>0,rt=_.dispersion>0,xt=_.retroreflectivity>0,Ce=_.iridescence>0,pt=_.sheen>0,ze=_.transmission>0,Ze=Zt&&!!_.anisotropyMap,U=$&&!!_.clearcoatMap,b=$&&!!_.clearcoatNormalMap,Z=$&&!!_.clearcoatRoughnessMap,me=Bt&&!!_.diffuseRoughnessMap,he=Ce&&!!_.iridescenceMap,Te=Ce&&!!_.iridescenceThicknessMap,Ae=pt&&!!_.sheenColorMap,ue=pt&&!!_.sheenRoughnessMap,ie=!!_.specularMap,Se=!!_.specularColorMap,V=!!_.specularIntensityMap,se=ze&&!!_.transmissionMap,re=ze&&!!_.thicknessMap,Ee=!!_.gradientMap,we=!!_.alphaMap,W=_.alphaTest>0,Q=!!_.alphaHash,fe=!!_.extensions;let K=hr;_.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(K=n.toneMapping);const _e=Pe?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Oe={shaderID:P,shaderType:_.type,shaderName:_.name,vertexShader:ae,fragmentShader:X,defines:_.defines,customVertexShaderID:le,customFragmentShaderID:pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:A,batching:Je,batchingColor:Je&&N._colorsTexture!==null,instancing:ge,instancingColor:ge&&N.instanceColor!==null,instancingMorph:ge&&N.morphTexture!==null,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Me,matcap:ve,envMap:xe,envMapMode:xe&&D.mapping,envMapPMREM:Pe,envMapMaxLod:Pe?_e.length-1:null,envMapSize:Pe?_e[0].width:null,aoMap:je,lightMap:ht,bumpMap:Ke,normalMap:dt,displacementMap:zt,emissiveMap:wt,normalMapObjectSpace:dt&&_.normalMapType===nS,normalMapTangentSpace:dt&&_.normalMapType===To,packedNormalMap:dt&&_.normalMapType===To&&yb(_.normalMap.format),metalnessMap:Ot,roughnessMap:kt,anisotropy:Zt,anisotropyMap:Ze,clearcoat:$,clearcoatMap:U,clearcoatNormalMap:b,clearcoatRoughnessMap:Z,diffuseRoughness:Bt,diffuseRoughnessMap:me,dispersion:rt,retroreflection:xt,iridescence:Ce,iridescenceMap:he,iridescenceThicknessMap:Te,sheen:pt,sheenColorMap:Ae,sheenRoughnessMap:ue,specularMap:ie,specularColorMap:Se,specularIntensityMap:V,transmission:ze,transmissionMap:se,thicknessMap:re,gradientMap:Ee,opaque:_.transparent===!1&&_.blending===_a&&_.alphaToCoverage===!1,alphaMap:we,alphaTest:W,alphaHash:Q,combine:_.combine,mapUv:Me&&m(_.map.channel),aoMapUv:je&&m(_.aoMap.channel),lightMapUv:ht&&m(_.lightMap.channel),bumpMapUv:Ke&&m(_.bumpMap.channel),normalMapUv:dt&&m(_.normalMap.channel),displacementMapUv:zt&&m(_.displacementMap.channel),emissiveMapUv:wt&&m(_.emissiveMap.channel),metalnessMapUv:Ot&&m(_.metalnessMap.channel),roughnessMapUv:kt&&m(_.roughnessMap.channel),anisotropyMapUv:Ze&&m(_.anisotropyMap.channel),clearcoatMapUv:U&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:he&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:ue&&m(_.sheenRoughnessMap.channel),specularMapUv:ie&&m(_.specularMap.channel),specularColorMapUv:Se&&m(_.specularColorMap.channel),specularIntensityMapUv:V&&m(_.specularIntensityMap.channel),transmissionMapUv:se&&m(_.transmissionMap.channel),thicknessMapUv:re&&m(_.thicknessMap.channel),alphaMapUv:we&&m(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(dt||Zt),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Me||we),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:k.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:K,decodeVideoTexture:Me&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:wt&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Bn,flipSided:_.side===wn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:fe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&_.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function x(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(v(S,_),h(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function h(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function g(_){const S=d[_.type];let C;if(S){const T=$i[S];C=Va.clone(T.uniforms)}else C=_.uniforms;return C}function y(_,S){let C=f.get(S);return C!==void 0?++C.usedTimes:(C=new gb(n,S,_,r),c.push(C),f.set(S,C)),C}function M(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:g,acquireProgram:y,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:w}}function Sb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function wb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function gg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,p,x,v,h){let g=n[e];return g===void 0?(g={id:d.id,object:d,geometry:m,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:v,group:h},n[e]=g):(g.id=d.id,g.object=d,g.geometry=m,g.material=p,g.materialVariant=o(d),g.groupOrder=x,g.renderOrder=d.renderOrder,g.z=v,g.group=h),e++,g}function l(d,m,p,x,v,h,g){g.reversedDepth===!0&&(v=-v);const y=a(d,m,p,x,v,h);p.transmission>0?i.push(y):p.transparent===!0?r.push(y):t.push(y)}function c(d,m,p,x,v,h){const g=a(d,m,p,x,v,h);p.transmission>0?i.unshift(g):p.transparent===!0?r.unshift(g):t.unshift(g)}function f(d,m){t.length>1&&t.sort(d||wb),i.length>1&&i.sort(m||gg),r.length>1&&r.sort(m||gg)}function u(){for(let d=e,m=n.length;d<m;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:f}}function Eb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new vg,n.set(i,[o])):r>=s.length?(o=new vg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Tb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new qe};break;case"SpotLight":t={position:new G,direction:new G,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function bb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Ab=0;function Rb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Cb(n){const e=new Tb,t=bb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);const r=new G,s=new bt,o=new bt;function a(c){let f=0,u=0,d=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let m=0,p=0,x=0,v=0,h=0,g=0,y=0,M=0,E=0,w=0,_=0,S=0,C=0,T=0;c.sort(Rb);for(let k=0,z=c.length;k<z;k++){const L=c[k],B=L.color,O=L.intensity,D=L.distance;let P=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===bs?P=L.shadow.map.texture:P=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=B.r*O,u+=B.g*O,d+=B.b*O;else if(L.isLightProbe){for(let A=0;A<9;A++)i.probe[A].addScaledVector(L.sh.coefficients[A],O);T++}else if(L.isSunLight){const A=e.get(L);if(A.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const I=L.shadow,F=t.get(L);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),i.sunShadow[p]=F,i.sunShadowMap[p]=P;const q=I.getViewportCount();for(let ae=0;ae<q;ae++)i.sunShadowMatrix[x+ae]=I.getMatrix(ae),i.sunShadowCascade[x+ae]=I._cascadeData[ae];x+=q,p++}i.sun[m]=A,m++}else if(L.isDirectionalLight){const A=e.get(L);if(A.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const I=L.shadow,F=t.get(L);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,i.directionalShadow[v]=F,i.directionalShadowMap[v]=P,i.directionalShadowMatrix[v]=L.shadow.matrix,E++}i.directional[v]=A,v++}else if(L.isSpotLight){const A=e.get(L);A.position.setFromMatrixPosition(L.matrixWorld),A.color.copy(B).multiplyScalar(O),A.distance=D,A.coneCos=Math.cos(L.angle),A.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),A.decay=L.decay,i.spot[g]=A;const I=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,I.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[g]=I.matrix,L.castShadow){const F=t.get(L);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=P,_++}g++}else if(L.isRectAreaLight){const A=e.get(L);A.color.copy(B).multiplyScalar(O),A.halfWidth.set(L.width*.5,0,0),A.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=A,y++}else if(L.isPointLight){const A=e.get(L);if(A.color.copy(L.color).multiplyScalar(L.intensity),A.distance=L.distance,A.decay=L.decay,L.castShadow){const I=L.shadow,F=t.get(L);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,F.shadowCameraNear=I.camera.near,F.shadowCameraFar=I.camera.far,i.pointShadow[h]=F,i.pointShadowMap[h]=P,i.pointShadowMatrix[h]=L.shadow.matrix,w++}i.point[h]=A,h++}else if(L.isHemisphereLight){const A=e.get(L);A.skyColor.copy(L.color).multiplyScalar(O),A.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[M]=A,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;const N=i.hash;(N.sunLength!==m||N.directionalLength!==v||N.pointLength!==h||N.spotLength!==g||N.rectAreaLength!==y||N.hemiLength!==M||N.numSunShadows!==p||N.numDirectionalShadows!==E||N.numPointShadows!==w||N.numSpotShadows!==_||N.numSpotMaps!==S||N.numLightProbes!==T)&&(i.sun.length=m,i.directional.length=v,i.spot.length=g,i.rectArea.length=y,i.point.length=h,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,N.sunLength=m,N.directionalLength=v,N.pointLength=h,N.spotLength=g,N.rectAreaLength=y,N.hemiLength=M,N.numSunShadows=p,N.numDirectionalShadows=E,N.numPointShadows=w,N.numSpotShadows=_,N.numSpotMaps=S,N.numLightProbes=T,i.version=Ab++)}function l(c,f){let u=0,d=0,m=0,p=0,x=0,v=0;const h=f.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){const M=c[g];if(M.isSunLight){const E=i.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(h),u++}else if(M.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),d++}else if(M.isSpotLight){const E=i.spot[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),p++}else if(M.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),o.identity(),s.copy(M.matrixWorld),s.premultiply(h),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){const E=i.point[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),m++}else if(M.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(h),v++}}}return{setup:a,setupView:l,state:i}}function xg(n){const e=new Cb(n),t=[],i=[],r=[];function s(u){f.camera=u,t.length=0,i.length=0,r.length=0}function o(u){u.isLightProbeGrid?r.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Pb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new xg(n),e.set(r,[a])):s>=o.length?(a=new xg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Lb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ib=`uniform sampler2D shadow_pass;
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
}`,Db=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Nb=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],_g=new bt,Zo=new G,Uf=new G;function Ub(n,e,t){let i=new Ha;const r=new Xe,s=new Xe,o=new Vt,a=new qS,l=new $S,c={},f=t.maxTextureSize,u={[Ts]:wn,[wn]:Ts,[Bn]:Bn},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:Lb,fragmentShader:Ib}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const p=new Yt;p.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new $e(p,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vc;let h=this.type;this.render=function(w,_,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===h_&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vc);const C=n.getRenderTarget(),T=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),k=n.state;k.setBlending(_s),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const z=h!==this.type;z&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=w.length;L<B;L++){const O=w[L],D=O.shadow;if(D===void 0){tt("WebGLShadowMap:",O,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);const P=D.getFrameExtents();r.multiply(P),s.copy(D.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/P.x),r.x=s.x*P.x,D.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/P.y),r.y=s.y*P.y,D.mapSize.y=s.y));const A=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=A,D.map===null||z===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===sa){if(O.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Wn(r.x,r.y,{format:bs,type:Vn,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),D.map.texture.name=O.name+".shadowMap",D.map.depthTexture=new bo(r.x,r.y,Ii),D.map.depthTexture.name=O.name+".shadowMapDepth",D.map.depthTexture.format=Qr,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=_n,D.map.depthTexture.magFilter=_n}else O.isPointLight?(D.map=new tm(r.x),D.map.depthTexture=new U_(r.x,ji)):(D.map=new Wn(r.x,r.y),D.map.depthTexture=new bo(r.x,r.y,ji)),D.map.depthTexture.name=O.name+".shadowMap",D.map.depthTexture.format=Qr,this.type===vc?(D.map.depthTexture.compareFunction=A?w_:S_,D.map.depthTexture.minFilter=Jn,D.map.depthTexture.magFilter=Jn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=_n,D.map.depthTexture.magFilter=_n);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==r.x||D.map.height!==r.y)&&D.map.setSize(r.x,r.y);const I=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();O.isPointLight!==!0&&D.updateMatrices(O,S);const F=D.camera.layers.mask&4294967294?D.camera.layers:S.layers;for(let q=0;q<I;q++){const ae=D.getCamera(q);if(O.isPointLight){const X=D.camera,le=D.matrix,pe=O.distance||X.far;pe!==X.far&&(X.far=pe,X.updateProjectionMatrix()),Zo.setFromMatrixPosition(O.matrixWorld),X.position.copy(Zo),Uf.copy(X.position),Uf.add(Db[q]),X.up.copy(Nb[q]),X.lookAt(Uf),X.updateMatrixWorld(),le.makeTranslation(-Zo.x,-Zo.y,-Zo.z),_g.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),D._frustum.setFromProjectionMatrix(_g,X.coordinateSystem,X.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,q),n.clear();else{q===0&&(n.setRenderTarget(D.map),n.clear());const X=D.getViewport(q);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),k.viewport(o)}i=D.getFrustum(q),M(_,S,ae,O,F,this.type)}D.isPointLightShadow!==!0&&this.type===sa&&g(D,S),D.needsUpdate=!1}h=this.type,v.needsUpdate=!1,n.setRenderTarget(C,T,N)};function g(w,_){const S=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new Wn(r.x,r.y,{format:bs,type:Vn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,S,d,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,S,m,x,null)}function y(w,_,S,C){let T=null;const N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)T=N;else if(T=S.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const k=T.uuid,z=_.uuid;let L=c[k];L===void 0&&(L={},c[k]=L);let B=L[z];B===void 0&&(B=T.clone(),L[z]=B,_.addEventListener("dispose",E)),T=B}if(T.visible=_.visible,T.wireframe=_.wireframe,C===sa?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:u[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const k=n.properties.get(T);k.light=S}return T}function M(w,_,S,C,T,N){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===sa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const L=e.update(w),B=w.material;if(Array.isArray(B)){const O=L.groups;for(let D=0,P=O.length;D<P;D++){const A=O[D],I=B[A.materialIndex];if(I&&I.visible){const F=y(w,I,C,N);w.onBeforeShadow(n,w,_,S,L,F,A),n.renderBufferDirect(S,null,L,F,w,A),w.onAfterShadow(n,w,_,S,L,F,A)}}}else if(B.visible){const O=y(w,B,C,N);w.onBeforeShadow(n,w,_,S,L,O,null),n.renderBufferDirect(S,null,L,O,w,null),w.onAfterShadow(n,w,_,S,L,O,null)}}const z=w.children;for(let L=0,B=z.length;L<B;L++)M(z[L],_,S,C,T,N)}function E(w){w.target.removeEventListener("dispose",E);for(const S in c){const C=c[S],T=w.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function Fb(n,e){function t(){let V=!1;const se=new Vt;let re=null;const Ee=new Vt(0,0,0,0);return{setMask:function(we){re!==we&&!V&&(n.colorMask(we,we,we,we),re=we)},setLocked:function(we){V=we},setClear:function(we,W,Q,fe,K){K===!0&&(we*=fe,W*=fe,Q*=fe),se.set(we,W,Q,fe),Ee.equals(se)===!1&&(n.clearColor(we,W,Q,fe),Ee.copy(se))},reset:function(){V=!1,re=null,Ee.set(-1,0,0,0)}}}function i(){let V=!1,se=!1,re=null,Ee=null,we=null;return{setReversed:function(W){if(se!==W){const Q=e.get("EXT_clip_control");W?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),se=W;const fe=we;we=null,this.setClear(fe)}},getReversed:function(){return se},setTest:function(W){W?de(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(W){re!==W&&!V&&(n.depthMask(W),re=W)},setFunc:function(W){if(se&&(W=dS[W]),Ee!==W){switch(W){case Xh:n.depthFunc(n.NEVER);break;case Yh:n.depthFunc(n.ALWAYS);break;case qh:n.depthFunc(n.LESS);break;case za:n.depthFunc(n.LEQUAL);break;case $h:n.depthFunc(n.EQUAL);break;case Kh:n.depthFunc(n.GEQUAL);break;case Zh:n.depthFunc(n.GREATER);break;case Qh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=W}},setLocked:function(W){V=W},setClear:function(W){we!==W&&(we=W,se&&(W=1-W),n.clearDepth(W))},reset:function(){V=!1,re=null,Ee=null,we=null,se=!1}}}function r(){let V=!1,se=null,re=null,Ee=null,we=null,W=null,Q=null,fe=null,K=null;return{setTest:function(_e){V||(_e?de(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(_e){se!==_e&&!V&&(n.stencilMask(_e),se=_e)},setFunc:function(_e,Oe,ye){(re!==_e||Ee!==Oe||we!==ye)&&(n.stencilFunc(_e,Oe,ye),re=_e,Ee=Oe,we=ye)},setOp:function(_e,Oe,ye){(W!==_e||Q!==Oe||fe!==ye)&&(n.stencilOp(_e,Oe,ye),W=_e,Q=Oe,fe=ye)},setLocked:function(_e){V=_e},setClear:function(_e){K!==_e&&(n.clearStencil(_e),K=_e)},reset:function(){V=!1,se=null,re=null,Ee=null,we=null,W=null,Q=null,fe=null,K=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let f={},u={},d={},m=new WeakMap,p=[],x=null,v=!1,h=null,g=null,y=null,M=null,E=null,w=null,_=null,S=new qe(0,0,0),C=0,T=!1,N=null,k=null,z=null,L=null,B=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,P=0;const A=n.getParameter(n.VERSION);A.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(A)[1]),D=P>=1):A.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),D=P>=2);let I=null,F={};const q=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),X=new Vt().fromArray(q),le=new Vt().fromArray(ae);function pe(V,se,re,Ee){const we=new Uint8Array(4),W=n.createTexture();n.bindTexture(V,W),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Q=0;Q<re;Q++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(se+Q,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return W}const ce={};ce[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(n.DEPTH_TEST),o.setFunc(za),Ke(!1),dt(y0),de(n.CULL_FACE),je(_s);function de(V){f[V]!==!0&&(n.enable(V),f[V]=!0)}function ge(V){f[V]!==!1&&(n.disable(V),f[V]=!1)}function Je(V,se){return d[V]!==se?(n.bindFramebuffer(V,se),d[V]=se,V===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=se),V===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Me(V,se){let re=p,Ee=!1;if(V){re=m.get(se),re===void 0&&(re=[],m.set(se,re));const we=V.textures;if(re.length!==we.length||re[0]!==n.COLOR_ATTACHMENT0){for(let W=0,Q=we.length;W<Q;W++)re[W]=n.COLOR_ATTACHMENT0+W;re.length=we.length,Ee=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(re)}function ve(V){return x!==V?(n.useProgram(V),x=V,!0):!1}const xe={[qs]:n.FUNC_ADD,[UM]:n.FUNC_SUBTRACT,[FM]:n.FUNC_REVERSE_SUBTRACT};xe[zM]=n.MIN,xe[OM]=n.MAX;const Pe={[kM]:n.ZERO,[BM]:n.ONE,[GM]:n.SRC_COLOR,[d_]:n.SRC_ALPHA,[qM]:n.SRC_ALPHA_SATURATE,[XM]:n.DST_COLOR,[VM]:n.DST_ALPHA,[HM]:n.ONE_MINUS_SRC_COLOR,[p_]:n.ONE_MINUS_SRC_ALPHA,[YM]:n.ONE_MINUS_DST_COLOR,[WM]:n.ONE_MINUS_DST_ALPHA,[$M]:n.CONSTANT_COLOR,[KM]:n.ONE_MINUS_CONSTANT_COLOR,[ZM]:n.CONSTANT_ALPHA,[QM]:n.ONE_MINUS_CONSTANT_ALPHA};function je(V,se,re,Ee,we,W,Q,fe,K,_e){if(V===_s){v===!0&&(ge(n.BLEND),v=!1);return}if(v===!1&&(de(n.BLEND),v=!0),V!==NM){if(V!==h||_e!==T){if((g!==qs||E!==qs)&&(n.blendEquation(n.FUNC_ADD),g=qs,E=qs),_e)switch(V){case _a:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hn:n.blendFunc(n.ONE,n.ONE);break;case M0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case S0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:yt("WebGLState: Invalid blending: ",V);break}else switch(V){case _a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case M0:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case S0:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",V);break}y=null,M=null,w=null,_=null,S.set(0,0,0),C=0,h=V,T=_e}return}we=we||se,W=W||re,Q=Q||Ee,(se!==g||we!==E)&&(n.blendEquationSeparate(xe[se],xe[we]),g=se,E=we),(re!==y||Ee!==M||W!==w||Q!==_)&&(n.blendFuncSeparate(Pe[re],Pe[Ee],Pe[W],Pe[Q]),y=re,M=Ee,w=W,_=Q),(fe.equals(S)===!1||K!==C)&&(n.blendColor(fe.r,fe.g,fe.b,K),S.copy(fe),C=K),h=V,T=!1}function ht(V,se){V.side===Bn?ge(n.CULL_FACE):de(n.CULL_FACE);let re=V.side===wn;se&&(re=!re),Ke(re),V.blending===_a&&V.transparent===!1?je(_s):je(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);const Ee=V.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),wt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(V){N!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),N=V)}function dt(V){V!==IM?(de(n.CULL_FACE),V!==k&&(V===y0?n.cullFace(n.BACK):V===DM?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),k=V}function zt(V){V!==z&&(D&&n.lineWidth(V),z=V)}function wt(V,se,re){V?(de(n.POLYGON_OFFSET_FILL),(L!==se||B!==re)&&(L=se,B=re,o.getReversed()&&(se=-se,re=-re),n.polygonOffset(se,re))):ge(n.POLYGON_OFFSET_FILL)}function Ot(V){V?de(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function kt(V){V===void 0&&(V=n.TEXTURE0+O-1),I!==V&&(n.activeTexture(V),I=V)}function Zt(V,se,re){re===void 0&&(I===null?re=n.TEXTURE0+O-1:re=I);let Ee=F[re];Ee===void 0&&(Ee={type:void 0,texture:void 0},F[re]=Ee),(Ee.type!==V||Ee.texture!==se)&&(I!==re&&(n.activeTexture(re),I=re),n.bindTexture(V,se||ce[V]),Ee.type=V,Ee.texture=se)}function $(){const V=F[I];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Bt(){try{n.compressedTexImage2D(...arguments)}catch(V){yt("WebGLState:",V)}}function rt(){try{n.compressedTexImage3D(...arguments)}catch(V){yt("WebGLState:",V)}}function xt(){try{n.texSubImage2D(...arguments)}catch(V){yt("WebGLState:",V)}}function Ce(){try{n.texSubImage3D(...arguments)}catch(V){yt("WebGLState:",V)}}function pt(){try{n.compressedTexSubImage2D(...arguments)}catch(V){yt("WebGLState:",V)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(V){yt("WebGLState:",V)}}function Ze(){try{n.texStorage2D(...arguments)}catch(V){yt("WebGLState:",V)}}function U(){try{n.texStorage3D(...arguments)}catch(V){yt("WebGLState:",V)}}function b(){try{n.texImage2D(...arguments)}catch(V){yt("WebGLState:",V)}}function Z(){try{n.texImage3D(...arguments)}catch(V){yt("WebGLState:",V)}}function me(V){return u[V]!==void 0?u[V]:n.getParameter(V)}function he(V,se){u[V]!==se&&(n.pixelStorei(V,se),u[V]=se)}function Te(V){X.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),X.copy(V))}function Ae(V){le.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),le.copy(V))}function ue(V,se){let re=c.get(se);re===void 0&&(re=new WeakMap,c.set(se,re));let Ee=re.get(V);Ee===void 0&&(Ee=n.getUniformBlockIndex(se,V.name),n.uniformBlockBinding(se,Ee,Ee),re.set(V,Ee))}function ie(V,se,re){const we=c.get(se).get(V);l[we]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,we,re),l[we]=re)}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},I=null,F={},d={},l={},m=new WeakMap,p=[],x=null,v=!1,h=null,g=null,y=null,M=null,E=null,w=null,_=null,S=new qe(0,0,0),C=0,T=!1,N=null,k=null,z=null,L=null,B=null,X.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:de,disable:ge,bindFramebuffer:Je,drawBuffers:Me,useProgram:ve,setBlending:je,setMaterial:ht,setFlipSided:Ke,setCullFace:dt,setLineWidth:zt,setPolygonOffset:wt,setScissorTest:Ot,activeTexture:kt,bindTexture:Zt,unbindTexture:$,compressedTexImage2D:Bt,compressedTexImage3D:rt,texImage2D:b,texImage3D:Z,pixelStorei:he,getParameter:me,updateUBOMapping:ue,uniformBlockBinding:ie,texStorage2D:Ze,texStorage3D:U,texSubImage2D:xt,texSubImage3D:Ce,compressedTexSubImage2D:pt,compressedTexSubImage3D:ze,scissor:Te,viewport:Ae,reset:Se}}function zb(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,f=new WeakMap,u=new Set;let d;const m=new WeakMap,p=new Set,x=new FinalizationRegistry(U=>p.delete(U));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(U,b){return v?new OffscreenCanvas(U,b):eu("canvas")}function g(U,b,Z){let me=1;const he=Ze(U);if((he.width>Z||he.height>Z)&&(me=Z/Math.max(he.width,he.height)),me<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const Te=Math.floor(me*he.width),Ae=Math.floor(me*he.height);d===void 0&&(d=h(Te,Ae));const ue=b?h(Te,Ae):d;return ue.width=Te,ue.height=Ae,ue.getContext("2d").drawImage(U,0,0,Te,Ae),tt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Te+"x"+Ae+")."),ue}else return"data"in U&&tt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),U;return U}function y(U){return U.generateMipmaps}function M(U){n.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(U,b,Z,me,he,Te=!1){if(U!==null){if(n[U]!==void 0)return n[U];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ae;me&&(Ae=e.get("EXT_texture_norm16"),Ae||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=b;if(b===n.RED&&(Z===n.FLOAT&&(ue=n.R32F),Z===n.HALF_FLOAT&&(ue=n.R16F),Z===n.UNSIGNED_BYTE&&(ue=n.R8),Z===n.UNSIGNED_SHORT&&Ae&&(ue=Ae.R16_EXT),Z===n.SHORT&&Ae&&(ue=Ae.R16_SNORM_EXT)),b===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ue=n.R8UI),Z===n.UNSIGNED_SHORT&&(ue=n.R16UI),Z===n.UNSIGNED_INT&&(ue=n.R32UI),Z===n.BYTE&&(ue=n.R8I),Z===n.SHORT&&(ue=n.R16I),Z===n.INT&&(ue=n.R32I)),b===n.RG&&(Z===n.FLOAT&&(ue=n.RG32F),Z===n.HALF_FLOAT&&(ue=n.RG16F),Z===n.UNSIGNED_BYTE&&(ue=n.RG8),Z===n.UNSIGNED_SHORT&&Ae&&(ue=Ae.RG16_EXT),Z===n.SHORT&&Ae&&(ue=Ae.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ue=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ue=n.RG16UI),Z===n.UNSIGNED_INT&&(ue=n.RG32UI),Z===n.BYTE&&(ue=n.RG8I),Z===n.SHORT&&(ue=n.RG16I),Z===n.INT&&(ue=n.RG32I)),b===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ue=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ue=n.RGB16UI),Z===n.UNSIGNED_INT&&(ue=n.RGB32UI),Z===n.BYTE&&(ue=n.RGB8I),Z===n.SHORT&&(ue=n.RGB16I),Z===n.INT&&(ue=n.RGB32I)),b===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ue=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ue=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ue=n.RGBA32UI),Z===n.BYTE&&(ue=n.RGBA8I),Z===n.SHORT&&(ue=n.RGBA16I),Z===n.INT&&(ue=n.RGBA32I)),b===n.RGB&&(Z===n.UNSIGNED_SHORT&&Ae&&(ue=Ae.RGB16_EXT),Z===n.SHORT&&Ae&&(ue=Ae.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ue=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ue=n.R11F_G11F_B10F)),b===n.RGBA){const ie=Te?jc:ut.getTransfer(he);Z===n.FLOAT&&(ue=n.RGBA32F),Z===n.HALF_FLOAT&&(ue=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ue=ie===Mt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Ae&&(ue=Ae.RGBA16_EXT),Z===n.SHORT&&Ae&&(ue=Ae.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function _(U,b){let Z;return U?b===null||b===ji||b===Eo?Z=n.DEPTH24_STENCIL8:b===Ii?Z=n.DEPTH32F_STENCIL8:b===Ba&&(Z=n.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ji||b===Eo?Z=n.DEPTH_COMPONENT24:b===Ii?Z=n.DEPTH_COMPONENT32F:b===Ba&&(Z=n.DEPTH_COMPONENT16),Z}function S(U,b){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==_n&&U.minFilter!==Jn?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function C(U){const b=new WeakRef(U);i.get(U).__ref=b,p.add(b),x.register(U,b,b)}function T(U){const b=i.get(U).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function N(U){z(U.target)}function k(U){L(U.target)}function z(U){U.removeEventListener("dispose",N),T(U),O(U),U.isVideoTexture&&f.delete(U),U.isHTMLTexture&&u.delete(U)}function L(U){U.removeEventListener("dispose",k),T(U),P(U)}function B(){for(const U of p){const b=U.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):z(b))}p.clear(),u.clear()}function O(U){const b=i.get(U);if(b.__webglInit===void 0)return;const Z=U.source,me=m.get(Z);if(me){const he=me[b.__cacheKey];he.usedTimes--,he.usedTimes===0&&D(U),Object.keys(me).length===0&&m.delete(Z)}i.remove(U)}function D(U){const b=i.get(U);n.deleteTexture(b.__webglTexture);const Z=U.source,me=m.get(Z);delete me[b.__cacheKey],o.memory.textures--}function P(U){const b=i.get(U);b.__depthDisposeCallback&&b.__depthDisposeCallback();const Z=U.depthTexture;if(Z&&Z.renderTarget===U&&z(Z),U.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(b.__webglFramebuffer[he]))for(let Te=0;Te<b.__webglFramebuffer[he].length;Te++)n.deleteFramebuffer(b.__webglFramebuffer[he][Te]);else n.deleteFramebuffer(b.__webglFramebuffer[he]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[he])}else{if(Array.isArray(b.__webglFramebuffer))for(let he=0;he<b.__webglFramebuffer.length;he++)n.deleteFramebuffer(b.__webglFramebuffer[he]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let he=0;he<b.__webglColorRenderbuffer.length;he++)b.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[he]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const me=U.textures;for(let he=0,Te=me.length;he<Te;he++){const Ae=i.get(me[he]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),o.memory.textures--),i.remove(me[he])}i.remove(U)}let A=0;function I(){A=0}function F(){return A}function q(U){A=U}function ae(){const U=A;return U>=r.maxTextures&&tt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+r.maxTextures),A+=1,U}function X(U){const b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.mipmapsAutoUpdate),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function le(U,b){const Z=i.get(U);if(U.isVideoTexture&&pt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Z.__version!==U.version){const me=U.image;if(me===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(Z,U,b);return}}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+b)}function pe(U,b){const Z=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){ht(Z,U,b);return}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+b)}function ce(U,b){const Z=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){ht(Z,U,b);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+b)}function de(U,b){const Z=i.get(U);if(U.version>0&&Z.__version!==U.version){Ke(Z,U,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+b)}const ge={[ka]:n.REPEAT,[ur]:n.CLAMP_TO_EDGE,[Jh]:n.MIRRORED_REPEAT},Je={[_n]:n.NEAREST,[eS]:n.NEAREST_MIPMAP_NEAREST,[xl]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[lf]:n.LINEAR_MIPMAP_NEAREST,[zr]:n.LINEAR_MIPMAP_LINEAR},Me={[rS]:n.NEVER,[E_]:n.ALWAYS,[sS]:n.LESS,[S_]:n.LEQUAL,[oS]:n.EQUAL,[w_]:n.GEQUAL,[aS]:n.GREATER,[lS]:n.NOTEQUAL};function ve(U,b){if(b.type===Ii&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Jn||b.magFilter===lf||b.magFilter===xl||b.magFilter===zr||b.minFilter===Jn||b.minFilter===lf||b.minFilter===xl||b.minFilter===zr)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,ge[b.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,ge[b.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,ge[b.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Je[b.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Je[b.minFilter]),b.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Me[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===_n||b.minFilter!==xl&&b.minFilter!==zr||b.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function xe(U,b){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",N),C(b));const me=b.source;let he=m.get(me);he===void 0&&(he={},m.set(me,he));const Te=X(b);if(Te!==U.__cacheKey){he[Te]===void 0&&(he[Te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),he[Te].usedTimes++;const Ae=he[U.__cacheKey];Ae!==void 0&&(he[U.__cacheKey].usedTimes--,Ae.usedTimes===0&&D(b)),U.__cacheKey=Te,U.__webglTexture=he[Te].texture}return Z}function Pe(U,b,Z){return Math.floor(Math.floor(U/Z)/b)}function je(U,b,Z,me){const Te=U.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,Z,me,b.data);else{Te.sort((V,se)=>V.start-se.start);let Ae=0;for(let V=1;V<Te.length;V++){const se=Te[Ae],re=Te[V],Ee=se.start+se.count,we=Pe(re.start,b.width,4),W=Pe(se.start,b.width,4);re.start<=Ee+1&&we===W&&Pe(re.start+re.count-1,b.width,4)===we?se.count=Math.max(se.count,re.start+re.count-se.start):(++Ae,Te[Ae]=re)}Te.length=Ae+1;const ue=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),Se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let V=0,se=Te.length;V<se;V++){const re=Te[V],Ee=Math.floor(re.start/4),we=Math.ceil(re.count/4),W=Ee%b.width,Q=Math.floor(Ee/b.width),fe=we,K=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,W),t.pixelStorei(n.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(n.TEXTURE_2D,0,W,Q,fe,K,Z,me,b.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ue),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function ht(U,b,Z){let me=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(me=n.TEXTURE_3D);const he=xe(U,b),Te=b.source;t.bindTexture(me,U.__webglTexture,n.TEXTURE0+Z);const Ae=i.get(Te);if(Te.version!==Ae.__version||he===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const K=ut.getPrimaries(ut.workingColorSpace),_e=b.colorSpace===Dr?null:ut.getPrimaries(b.colorSpace),Oe=b.colorSpace===Dr||K===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let ie=g(b.image,!1,r.maxTextureSize);ie=ze(b,ie);const Se=s.convert(b.format,b.colorSpace),V=s.convert(b.type);let se=w(b.internalFormat,Se,V,b.normalized,b.colorSpace,b.isVideoTexture);ve(me,b);let re;const Ee=b.mipmaps,we=b.isVideoTexture!==!0,W=Ae.__version===void 0||he===!0,Q=Te.dataReady,fe=S(b,ie);if(b.isDepthTexture)se=_(b.format===Or,b.type),W&&(we?t.texStorage2D(n.TEXTURE_2D,1,se,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,se,ie.width,ie.height,0,Se,V,null));else if(b.isDataTexture)if(Ee.length>0){we&&W&&t.texStorage2D(n.TEXTURE_2D,fe,se,Ee[0].width,Ee[0].height);for(let K=0,_e=Ee.length;K<_e;K++)re=Ee[K],we?Q&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,re.width,re.height,Se,V,re.data):t.texImage2D(n.TEXTURE_2D,K,se,re.width,re.height,0,Se,V,re.data);b.generateMipmaps=!1}else we?(W&&t.texStorage2D(n.TEXTURE_2D,fe,se,ie.width,ie.height),Q&&je(b,ie,Se,V)):t.texImage2D(n.TEXTURE_2D,0,se,ie.width,ie.height,0,Se,V,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){we&&W&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,se,Ee[0].width,Ee[0].height,ie.depth);for(let K=0,_e=Ee.length;K<_e;K++)if(re=Ee[K],b.format!==Zi)if(Se!==null)if(we){if(Q)if(b.layerUpdates.size>0){const Oe=J0(re.width,re.height,b.format,b.type);for(const ye of b.layerUpdates){const et=re.data.subarray(ye*Oe/re.data.BYTES_PER_ELEMENT,(ye+1)*Oe/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,ye,re.width,re.height,1,Se,et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,re.width,re.height,ie.depth,Se,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,se,re.width,re.height,ie.depth,0,re.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,re.width,re.height,ie.depth,Se,V,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,se,re.width,re.height,ie.depth,0,Se,V,re.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{we&&W&&t.texStorage2D(n.TEXTURE_2D,fe,se,Ee[0].width,Ee[0].height);for(let K=0,_e=Ee.length;K<_e;K++)re=Ee[K],b.format!==Zi?Se!==null?we?Q&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,re.width,re.height,Se,re.data):t.compressedTexImage2D(n.TEXTURE_2D,K,se,re.width,re.height,0,re.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Q&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,re.width,re.height,Se,V,re.data):t.texImage2D(n.TEXTURE_2D,K,se,re.width,re.height,0,Se,V,re.data)}else if(b.isDataArrayTexture)if(we){if(W&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,se,ie.width,ie.height,ie.depth),Q)if(b.layerUpdates.size>0){const K=J0(ie.width,ie.height,b.format,b.type);for(const _e of b.layerUpdates){const Oe=ie.data.subarray(_e*K/ie.data.BYTES_PER_ELEMENT,(_e+1)*K/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,ie.width,ie.height,1,Se,V,Oe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Se,V,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,ie.width,ie.height,ie.depth,0,Se,V,ie.data);else if(b.isData3DTexture)we?(W&&t.texStorage3D(n.TEXTURE_3D,fe,se,ie.width,ie.height,ie.depth),Q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Se,V,ie.data)):t.texImage3D(n.TEXTURE_3D,0,se,ie.width,ie.height,ie.depth,0,Se,V,ie.data);else if(b.isFramebufferTexture){if(W)if(we)t.texStorage2D(n.TEXTURE_2D,fe,se,ie.width,ie.height);else{let K=ie.width,_e=ie.height;for(let Oe=0;Oe<fe;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,se,K,_e,0,Se,V,null),K>>=1,_e>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){const K=n.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),ie.parentNode!==K){K.appendChild(ie),u.add(b),K.onpaint=_e=>{const Oe=_e.changedElements;for(const ye of u)Oe.includes(ye.image)&&(ye.needsUpdate=!0)},K.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{const Oe=n.RGBA,ye=n.RGBA,et=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Oe,ye,et,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(we&&W){const K=Ze(Ee[0]);t.texStorage2D(n.TEXTURE_2D,fe,se,K.width,K.height)}for(let K=0,_e=Ee.length;K<_e;K++)re=Ee[K],we?Q&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Se,V,re):t.texImage2D(n.TEXTURE_2D,K,se,Se,V,re);b.generateMipmaps=!1}else if(we){if(W){const K=Ze(ie);t.texStorage2D(n.TEXTURE_2D,fe,se,K.width,K.height)}Q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,V,ie)}else t.texImage2D(n.TEXTURE_2D,0,se,Se,V,ie);y(b)&&b.mipmapsAutoUpdate===!0&&M(me),Ae.__version=Te.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function Ke(U,b,Z){if(b.image.length!==6)return;const me=xe(U,b),he=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Z);const Te=i.get(he);if(he.version!==Te.__version||me===!0){t.activeTexture(n.TEXTURE0+Z);const Ae=ut.getPrimaries(ut.workingColorSpace),ue=b.colorSpace===Dr?null:ut.getPrimaries(b.colorSpace),ie=b.colorSpace===Dr||Ae===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);const Se=b.isCompressedTexture||b.image[0].isCompressedTexture,V=b.image[0]&&b.image[0].isDataTexture,se=[];for(let ye=0;ye<6;ye++)!Se&&!V?se[ye]=g(b.image[ye],!0,r.maxCubemapSize):se[ye]=V?b.image[ye].image:b.image[ye],se[ye]=ze(b,se[ye]);const re=se[0],Ee=s.convert(b.format,b.colorSpace),we=s.convert(b.type);let W=w(b.internalFormat,Ee,we,b.normalized,b.colorSpace);const Q=b.isVideoTexture!==!0,fe=Te.__version===void 0||me===!0,K=he.dataReady;let _e=S(b,re);ve(n.TEXTURE_CUBE_MAP,b);let Oe;if(b.isDepthTexture){if(W=_(b.format===Or,b.type),fe)if(Q)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,W,re.width,re.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,W,re.width,re.height,0,Ee,we,null)}else if(Se){Q&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,W,re.width,re.height);for(let ye=0;ye<6;ye++){Oe=se[ye].mipmaps;for(let et=0;et<Oe.length;et++){const at=Oe[et];b.format!==Zi?Ee!==null?Q?K&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et,0,0,at.width,at.height,Ee,at.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et,W,at.width,at.height,0,at.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et,0,0,at.width,at.height,Ee,we,at.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et,W,at.width,at.height,0,Ee,we,at.data)}}}else{if(Oe=b.mipmaps,Q&&fe){Oe.length>0&&_e++;const ye=Ze(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,W,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(V){Q?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,se[ye].width,se[ye].height,Ee,we,se[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,W,se[ye].width,se[ye].height,0,Ee,we,se[ye].data);for(let et=0;et<Oe.length;et++){const J=Oe[et].image[ye].image;Q?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et+1,0,0,J.width,J.height,Ee,we,J.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et+1,W,J.width,J.height,0,Ee,we,J.data)}}else{Q?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Ee,we,se[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,W,Ee,we,se[ye]);for(let et=0;et<Oe.length;et++){const at=Oe[et];Q?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et+1,0,0,Ee,we,at.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,et+1,W,Ee,we,at.image[ye])}}}y(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Te.__version=he.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function dt(U,b,Z,me,he,Te){const Ae=s.convert(Z.format,Z.colorSpace),ue=s.convert(Z.type),ie=w(Z.internalFormat,Ae,ue,Z.normalized,Z.colorSpace),Se=i.get(b),V=i.get(Z);if(V.__renderTarget=b,!Se.__hasExternalTextures){const se=Math.max(1,b.width>>Te),re=Math.max(1,b.height>>Te);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Te,ie,se,re,b.depth,0,Ae,ue,null):t.texImage2D(he,Te,ie,se,re,0,Ae,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Ce(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,he,V.__webglTexture,0,xt(b)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,he,V.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(U,b,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,U),b.depthBuffer){const me=b.depthTexture,he=me&&me.isDepthTexture?me.type:null,Te=_(b.stencilBuffer,he),Ae=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ce(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt(b),Te,b.width,b.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt(b),Te,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Te,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,U)}else{const me=b.textures;for(let he=0;he<me.length;he++){const Te=me[he],Ae=s.convert(Te.format,Te.colorSpace),ue=s.convert(Te.type),ie=w(Te.internalFormat,Ae,ue,Te.normalized,Te.colorSpace);Ce(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt(b),ie,b.width,b.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt(b),ie,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ie,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(U,b,Z){const me=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=i.get(b.depthTexture);he.__renderTarget=b;const Te=me?b.depthTexture.image[0]:b.depthTexture.image;(!he.__webglTexture||Te.width!==b.width||Te.height!==b.height)&&(Te.width=b.width,Te.height=b.height,b.depthTexture.needsUpdate=!0),me?de(b.depthTexture,0):le(b.depthTexture,0);const Ae=he.__webglTexture,ue=xt(b),ie=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,Se=b.depthTexture.format===Or?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Qr)Ce(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,ie,Ae,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,Se,ie,Ae,0);else if(b.depthTexture.format===Or)Ce(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,ie,Ae,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,Se,ie,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(U){const b=i.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){const me=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),me){const he=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,me.removeEventListener("dispose",he)};me.addEventListener("dispose",he),b.__depthDisposeCallback=he}b.__boundDepthTexture=me}if(U.depthTexture&&!b.__autoAllocateDepthBuffer)if(Z)for(let me=0;me<6;me++)wt(b.__webglFramebuffer[me],U,me);else U.texture.mipmaps.length>0?wt(b.__webglFramebuffer[0],U,0):wt(b.__webglFramebuffer,U,0);else if(Z){b.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[me]),b.__webglDepthbuffer[me]===void 0)b.__webglDepthbuffer[me]=n.createRenderbuffer(),zt(b.__webglDepthbuffer[me],U,!1);else{const he=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=b.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Te)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),zt(b.__webglDepthbuffer,U,!1);else{const he=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(U,b,Z){const me=i.get(U);b!==void 0&&dt(me.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Ot(U)}function Zt(U){const b=U.texture,Z=i.get(U),me=i.get(b);U.addEventListener("dispose",k),C(U);const he=U.textures,Te=U.isWebGLCubeRenderTarget===!0,Ae=he.length>1;if(Ae||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=b.version,o.memory.textures++),Te){Z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(b.mipmaps.length>0){Z.__webglFramebuffer[ue]=[];for(let ie=0;ie<b.mipmaps.length;ie++)Z.__webglFramebuffer[ue][ie]=n.createFramebuffer()}else Z.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(b.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)Z.__webglFramebuffer[ue]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let ue=0,ie=he.length;ue<ie;ue++){const Se=i.get(he[ue]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&Ce(U)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ue=0;ue<he.length;ue++){const ie=he[ue];Z.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[ue]);const Se=s.convert(ie.format,ie.colorSpace),V=s.convert(ie.type),se=w(ie.internalFormat,Se,V,ie.normalized,ie.colorSpace,U.isXRRenderTarget===!0),re=xt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,se,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,Z.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),zt(Z.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),ve(n.TEXTURE_CUBE_MAP,b);for(let ue=0;ue<6;ue++)if(b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)dt(Z.__webglFramebuffer[ue][ie],U,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ie);else dt(Z.__webglFramebuffer[ue],U,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);y(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let ue=0,ie=he.length;ue<ie;ue++){const Se=he[ue],V=i.get(Se);let se=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(se=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,V.__webglTexture),ve(se,Se),dt(Z.__webglFramebuffer,U,Se,n.COLOR_ATTACHMENT0+ue,se,0),y(Se)&&M(se)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ue=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,me.__webglTexture),ve(ue,b),b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)dt(Z.__webglFramebuffer[ie],U,b,n.COLOR_ATTACHMENT0,ue,ie);else dt(Z.__webglFramebuffer,U,b,n.COLOR_ATTACHMENT0,ue,0);y(b)?M(ue):b.mipmaps.length>0&&n.texParameteri(ue,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Ot(U)}function $(U){const b=U.textures;for(let Z=0,me=b.length;Z<me;Z++){const he=b[Z];if(y(he)&&he.mipmapsAutoUpdate===!0){const Te=E(U),Ae=i.get(he).__webglTexture;t.bindTexture(Te,Ae),M(Te),t.unbindTexture()}}}const Bt=[];function rt(U){if(U.samples>0){if(Ce(U)===!1){const b=U.textures,Z=U.width,me=U.height;let he=n.COLOR_BUFFER_BIT;const Te=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(U),ue=b.length>1;if(ue)for(let Se=0;Se<b.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Se=0;Se<b.length;Se++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);const V=i.get(b[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,V,0)}n.blitFramebuffer(0,0,Z,me,0,0,Z,me,he,n.NEAREST),l===!0&&(Bt.length=0,Bt.push(n.COLOR_ATTACHMENT0+Se),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Bt.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Bt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Se=0;Se<b.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);const V=i.get(b[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,V,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){const b=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function xt(U){return Math.min(r.maxSamples,U.samples)}function Ce(U){const b=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function pt(U){const b=o.render.frame;f.get(U)!==b&&(f.set(U,b),U.update())}function ze(U,b){const Z=U.colorSpace,me=U.format,he=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==Jc&&Z!==Dr&&(ut.getTransfer(Z)===Mt?(me!==Zi||he!==oi)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",Z)),b}function Ze(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=I,this.getTextureUnits=F,this.setTextureUnits=q,this.setTexture2D=le,this.setTexture2DArray=pe,this.setTexture3D=ce,this.setTextureCube=de,this.rebindTextures=kt,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Ce,this.dispose=B}function Ob(n,e){function t(i,r=Dr){let s;const o=ut.getTransfer(r);if(i===oi)return n.UNSIGNED_BYTE;if(i===kp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===x_)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===__)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===g_)return n.BYTE;if(i===v_)return n.SHORT;if(i===Ba)return n.UNSIGNED_SHORT;if(i===Op)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===y_)return n.ALPHA;if(i===M_)return n.RGB;if(i===Zi)return n.RGBA;if(i===Qr)return n.DEPTH_COMPONENT;if(i===Or)return n.DEPTH_STENCIL;if(i===Gp)return n.RED;if(i===Hp)return n.RED_INTEGER;if(i===bs)return n.RG;if(i===Vp)return n.RG_INTEGER;if(i===Wp)return n.RGBA_INTEGER;if(i===xc||i===_c||i===yc||i===Mc)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===xc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_c)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===xc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_c)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jh||i===ed||i===td||i===nd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===jh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ed)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===td)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===id||i===rd||i===sd||i===od||i===ad||i===Zc||i===ld)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===id||i===rd)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===sd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===od)return s.COMPRESSED_R11_EAC;if(i===ad)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Zc)return s.COMPRESSED_RG11_EAC;if(i===ld)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cd||i===ud||i===fd||i===hd||i===dd||i===pd||i===md||i===gd||i===vd||i===xd||i===_d||i===yd||i===Md||i===Sd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===cd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ud)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===md)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_d)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Md)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sd)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wd||i===Ed||i===Td)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===wd)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ed)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Td)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bd||i===Ad||i===Qc||i===Rd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===bd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ad)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Eo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const kb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bb=`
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

}`;class Gb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new F_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new In({vertexShader:kb,fragmentShader:Bb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hb extends Cs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,d=null,m=null,p=null;const x=typeof XRWebGLBinding<"u",v=new Gb,h={},g=t.getContextAttributes();let y=null,M=null;const E=[],w=[],_=new Xe;let S=null,C=null;const T=new Zn;T.viewport=new Vt;const N=new Zn;N.viewport=new Vt;const k=[T,N],z=new JS;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let le=E[X];return le===void 0&&(le=new vf,E[X]=le),le.getTargetRaySpace()},this.getControllerGrip=function(X){let le=E[X];return le===void 0&&(le=new vf,E[X]=le),le.getGripSpace()},this.getHand=function(X){let le=E[X];return le===void 0&&(le=new vf,E[X]=le),le.getHandSpace()};function O(X){const le=w.indexOf(X.inputSource);if(le===-1)return;const pe=E[le];pe!==void 0&&(pe.update(X.inputSource,X.frame,c||o),pe.dispatchEvent({type:X.type,data:X.inputSource}))}function D(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",P);for(let X=0;X<E.length;X++){const le=w[X];le!==null&&(w[X]=null,E[X].disconnect(le))}L=null,B=null,v.reset();for(const X in h)delete h[X];if(e.setRenderTarget(y),m=null,d=null,u=null,r=null,M=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),C!==null){const X=C.camera;X.fov=C.fov,X.zoom=C.zoom,X.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",D),r.addEventListener("inputsourceschange",P),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,ce=null,de=null;g.depth&&(de=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=g.stencil?Or:Qr,ce=g.stencil?Eo:ji);const ge={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ge),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Wn(d.textureWidth,d.textureHeight,{format:Zi,type:oi,depthTexture:new bo(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const pe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Wn(m.framebufferWidth,m.framebufferHeight,{format:Zi,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ae.setContext(r),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function P(X){for(let le=0;le<X.removed.length;le++){const pe=X.removed[le],ce=w.indexOf(pe);ce>=0&&(w[ce]=null,E[ce].disconnect(pe))}for(let le=0;le<X.added.length;le++){const pe=X.added[le];let ce=w.indexOf(pe);if(ce===-1){for(let ge=0;ge<E.length;ge++)if(ge>=w.length){w.push(pe),ce=ge;break}else if(w[ge]===null){w[ge]=pe,ce=ge;break}if(ce===-1)break}const de=E[ce];de&&de.connect(pe)}}function A(X,le){le===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(le.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let le=X.near,pe=X.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(pe=v.depthFar)),z.near=N.near=T.near=le,z.far=N.far=T.far=pe,(L!==z.near||B!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,B=z.far),z.layers.mask=X.layers.mask|6,T.layers.mask=z.layers.mask&-5,N.layers.mask=z.layers.mask&-3;const ce=X.parent,de=z.cameras;A(z,ce);for(let ge=0;ge<de.length;ge++)A(de[ge],ce);z.projectionMatrix.copy(T.projectionMatrix),z.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&X.isPerspectiveCamera&&(C={camera:X,fov:X.fov,zoom:X.zoom}),I(X,z,ce)};function I(X,le,pe){pe===null?X.matrix.copy(le.matrixWorld):(X.matrix.copy(pe.matrixWorld),X.matrix.invert(),X.matrix.multiply(le.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(le.projectionMatrix),X.projectionMatrixInverse.copy(le.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=tu*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)},this.getCameraTexture=function(X){return h[X]};let F=null;function q(X,le){if(f=le.getViewerPose(c||o),p=le,f!==null){const pe=f.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let ce=!1;pe.length!==z.cameras.length&&(z.cameras.length=0,ce=!0);for(let Me=0;Me<pe.length;Me++){const ve=pe[Me];let xe=null;if(m!==null)xe=m.getViewport(ve);else{const je=u.getViewSubImage(d,ve);xe=je.viewport,Me===0&&(e.setRenderTargetTextures(M,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(M))}let Pe=k[Me];Pe===void 0&&(Pe=new Zn,Pe.layers.enable(Me),Pe.viewport=new Vt,k[Me]=Pe),Pe.matrix.fromArray(ve.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(ve.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(xe.x,xe.y,xe.width,xe.height),Me===0&&(z.matrix.copy(Pe.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ce===!0&&z.cameras.push(Pe)}const de=r.enabledFeatures;if(de&&de.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const Me=u.getDepthInformation(pe[0]);Me&&Me.isValid&&Me.texture&&v.init(Me,r.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Me=0;Me<pe.length;Me++){const ve=pe[Me].camera;if(ve){let xe=h[ve];xe||(xe=new F_,h[ve]=xe);const Pe=u.getCameraImage(ve);xe.sourceTexture=Pe}}}}for(let pe=0;pe<E.length;pe++){const ce=w[pe],de=E[pe];ce!==null&&de!==void 0&&de.update(ce,le,c||o)}F&&F(X,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),p=null}const ae=new H_;ae.setAnimationLoop(q),this.setAnimationLoop=function(X){F=X},this.dispose=function(){}}}const Vb=new bt,J_=new nt;J_.set(-1,0,0,0,1,0,0,0,1);function Wb(n,e){function t(v,h){v.matrixAutoUpdate===!0&&v.updateMatrix(),h.value.copy(v.matrix)}function i(v,h){h.color.getRGB(v.fogColor.value,z_(n)),h.isFog?(v.fogNear.value=h.near,v.fogFar.value=h.far):h.isFogExp2&&(v.fogDensity.value=h.density)}function r(v,h,g,y,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(v,h):h.isMeshLambertMaterial?(s(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(v,h),u(v,h)):h.isMeshPhongMaterial?(s(v,h),f(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(v,h),d(v,h),h.isMeshPhysicalMaterial&&m(v,h,M)):h.isMeshMatcapMaterial?(s(v,h),p(v,h)):h.isMeshDepthMaterial?s(v,h):h.isMeshDistanceMaterial?(s(v,h),x(v,h)):h.isMeshNormalMaterial?s(v,h):h.isLineBasicMaterial?(o(v,h),h.isLineDashedMaterial&&a(v,h)):h.isPointsMaterial?l(v,h,g,y):h.isSpriteMaterial?c(v,h):h.isShadowMaterial?(v.color.value.copy(h.color),v.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(v,h){v.opacity.value=h.opacity,h.color&&v.diffuse.value.copy(h.color),h.emissive&&v.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(v.map.value=h.map,t(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,t(h.alphaMap,v.alphaMapTransform)),h.bumpMap&&(v.bumpMap.value=h.bumpMap,t(h.bumpMap,v.bumpMapTransform),v.bumpScale.value=h.bumpScale,h.side===wn&&(v.bumpScale.value*=-1)),h.normalMap&&(v.normalMap.value=h.normalMap,t(h.normalMap,v.normalMapTransform),v.normalScale.value.copy(h.normalScale),h.side===wn&&v.normalScale.value.negate()),h.displacementMap&&(v.displacementMap.value=h.displacementMap,t(h.displacementMap,v.displacementMapTransform),v.displacementScale.value=h.displacementScale,v.displacementBias.value=h.displacementBias),h.emissiveMap&&(v.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,v.emissiveMapTransform)),h.specularMap&&(v.specularMap.value=h.specularMap,t(h.specularMap,v.specularMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest);const g=e.get(h),y=g.envMap,M=g.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(Vb.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(J_),v.reflectivity.value=h.reflectivity,v.ior.value=h.ior,v.refractionRatio.value=h.refractionRatio),h.lightMap&&(v.lightMap.value=h.lightMap,v.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,v.lightMapTransform)),h.aoMap&&(v.aoMap.value=h.aoMap,v.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,v.aoMapTransform))}function o(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,h.map&&(v.map.value=h.map,t(h.map,v.mapTransform))}function a(v,h){v.dashSize.value=h.dashSize,v.totalSize.value=h.dashSize+h.gapSize,v.scale.value=h.scale}function l(v,h,g,y){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.size.value=h.size*g,v.scale.value=y*.5,h.map&&(v.map.value=h.map,t(h.map,v.uvTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,t(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function c(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.rotation.value=h.rotation,h.map&&(v.map.value=h.map,t(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,t(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function f(v,h){v.specular.value.copy(h.specular),v.shininess.value=Math.max(h.shininess,1e-4)}function u(v,h){h.gradientMap&&(v.gradientMap.value=h.gradientMap)}function d(v,h){v.metalness.value=h.metalness,h.metalnessMap&&(v.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,v.metalnessMapTransform)),v.roughness.value=h.roughness,h.roughnessMap&&(v.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,v.roughnessMapTransform)),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)}function m(v,h,g){v.ior.value=h.ior,h.diffuseRoughness>0&&(v.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),h.sheen>0&&(v.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),v.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(v.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,v.sheenColorMapTransform)),h.sheenRoughnessMap&&(v.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,v.sheenRoughnessMapTransform))),h.clearcoat>0&&(v.clearcoat.value=h.clearcoat,v.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(v.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,v.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(v.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===wn&&v.clearcoatNormalScale.value.negate())),h.dispersion>0&&(v.dispersion.value=h.dispersion),h.retroreflectivity>0&&(v.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(v.iridescence.value=h.iridescence,v.iridescenceIOR.value=h.iridescenceIOR,v.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(v.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,v.iridescenceMapTransform)),h.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),h.transmission>0&&(v.transmission.value=h.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),h.transmissionMap&&(v.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,v.transmissionMapTransform)),v.thickness.value=h.thickness,h.thicknessMap&&(v.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=h.attenuationDistance,v.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(v.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(v.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=h.specularIntensity,v.specularColor.value.copy(h.specularColor),h.specularColorMap&&(v.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,v.specularColorMapTransform)),h.specularIntensityMap&&(v.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,h){h.matcap&&(v.matcap.value=h.matcap)}function x(v,h){const g=e.get(h).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Xb(n,e,t,i){let r={},s={};function o(g,y){const M=y.program;i.uniformBlockBinding(g,M,r[g.id])}function a(g,y){let M=r[g.id];M===void 0&&(p(g),M=l(g),r[g.id]=M,g.addEventListener("dispose",v));const E=y.program;i.updateUBOMapping(g,E);const w=e.render.frame;s[g.id]!==w&&(c(g),s[g.id]=w)}function l(g){const y=n.createBuffer(),M=g.__size,E=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(g){const y=r[g.id],M=g.uniforms,E=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,_=M.length;w<_;w++){const S=M[w];if(Array.isArray(S))for(let C=0,T=S.length;C<T;C++)f(S[C],w,C,E);else f(S,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(g,y,M,E){if(d(g,y,M,E)===!0){const w=g.__offset,_=g.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){const T=_[C],N=x(T,!0);u(T,g.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,g.__data)}}function u(g,y,M){typeof g=="number"||typeof g=="boolean"?y[M]=g:g.isMatrix3?(y[M]=g.elements[0],y[M+1]=g.elements[1],y[M+2]=g.elements[2],y[M+3]=0,y[M+4]=g.elements[3],y[M+5]=g.elements[4],y[M+6]=g.elements[5],y[M+7]=0,y[M+8]=g.elements[6],y[M+9]=g.elements[7],y[M+10]=g.elements[8],y[M+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-M),M):g.toArray(y,M)}function d(g,y,M,E){const w=g.value,_=y+"_"+M;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);const S=E[_];let C=!1;for(let T=0;T<w.length;T++)m(w[T],S,T)===!0&&(C=!0);return C}return m(w,E,_)}function m(g,y,M){if(y[M]===void 0)return typeof g=="number"||typeof g=="boolean"?y[M]=g:ArrayBuffer.isView(g)?y[M]=g.slice():y[M]=g.clone(),!0;{const E=y[M];if(typeof g=="number"||typeof g=="boolean"){if(E!==g)return y[M]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(E.equals(g)===!1)return E.copy(g),!0}}return!1}function p(g){const y=g.uniforms;let M=0;const E=16;for(let _=0,S=y.length;_<S;_++){const C=Array.isArray(y[_])?y[_]:[y[_]];for(let T=0,N=C.length;T<N;T++){const k=C[T],z=Array.isArray(k.value)?k.value:[k.value],L=Array.isArray(y[_])||Array.isArray(k.value);let B=M;for(let D=0,P=z.length;D<P;D++){const A=z[D],I=x(A,L),F=M%E,q=F%I.boundary,ae=F+q;M+=q,ae!==0&&E-ae<I.storage&&(M+=E-ae),D===0&&(B=M),M+=I.storage}const O=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new O((M-B)/Float32Array.BYTES_PER_ELEMENT),k.__offset=B}}const w=M%E;return w>0&&(M+=E-w),g.__size=M,g.__cache={},this}function x(g,y){const M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=16,M.storage=48):g.isMatrix4?(M.boundary=16,M.storage=64):g.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(M.boundary=16,M.storage=g.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(g){const y=g.target;y.removeEventListener("dispose",v),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function h(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:h}}const Yb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Xi=null;function qb(){return Xi===null&&(Xi=new I_(Yb,16,16,bs,Vn),Xi.name="DFG_LUT",Xi.minFilter=Jn,Xi.magFilter=Jn,Xi.wrapS=ur,Xi.wrapT=ur,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}class $b{constructor(e={}){const{canvas:t=fS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=oi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const x=m,v=new Set([Wp,Vp,Hp]),h=new Set([oi,ji,Ba,Eo,kp,Bp]),g=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const _=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let N=!1,k=null,z=null,L=null,B=null;this._outputColorSpace=$n;let O=0,D=0,P=null,A=-1,I=null;const F=new Vt,q=new Vt;let ae=null;const X=new qe(0);let le=0,pe=t.width,ce=t.height,de=1,ge=null,Je=null;const Me=new Vt(0,0,pe,ce),ve=new Vt(0,0,pe,ce);let xe=!1;const Pe=new Ha,je=new Kp;let ht=!1,Ke=!1;const dt=new bt,zt=new G,wt=new Vt,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function Zt(){return P===null?de:1}let $=i;function Bt(R,Y){return t.getContext(R,Y)}let rt,xt,Ce,pt,ze,Ze,U,b,Z,me,he,Te,Ae,ue,ie,Se,V,se,re,Ee,we,W,Q;try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lp}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),$===null){const Y="webgl2";if($=Bt(Y,R),$===null)throw Bt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(R){throw t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),yt("WebGLRenderer: "+R.message),R}function fe(){rt=new QE($),rt.init(),we=new Ob($,rt),xt=new BE($,rt,e,we),Ce=new Fb($,rt),xt.reversedDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),z=$.createFramebuffer(),L=$.createFramebuffer(),B=$.createFramebuffer(),pt=new eT($),ze=new Sb,Ze=new zb($,rt,Ce,ze,xt,we,pt),U=new ZE(T),b=new nw($),W=new OE($,b),Z=new JE($,b,pt,W),me=new nT($,Z,b,W,pt),se=new tT($,xt,Ze),ie=new GE(ze),he=new Mb(T,U,rt,xt,W,ie),Te=new Wb(T,ze),Ae=new Eb,ue=new Pb(rt),V=new zE(T,U,Ce,me,p,l),Se=new Ub(T,me,xt),Q=new Xb($,pt,xt,Ce),re=new kE($,rt,pt),Ee=new jE($,rt,pt),pt.programs=he.programs,T.capabilities=xt,T.extensions=rt,T.properties=ze,T.renderLists=Ae,T.shadowMap=Se,T.state=Ce,T.info=pt}x!==oi&&(C=new rT(x,t.width,t.height,a,r,s));const K=new Hb(T,$);this.xr=K,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const R=rt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=rt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(R){R!==void 0&&(de=R,this.setSize(pe,ce,!1))},this.getSize=function(R){return R.set(pe,ce)},this.setSize=function(R,Y,oe=!0){if(K.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=R,ce=Y,t.width=Math.floor(R*de),t.height=Math.floor(Y*de),oe===!0&&(t.style.width=R+"px",t.style.height=Y+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(pe*de,ce*de).floor()},this.setDrawingBufferSize=function(R,Y,oe){pe=R,ce=Y,de=oe,t.width=Math.floor(R*oe),t.height=Math.floor(Y*oe),this.setViewport(0,0,R,Y)},this.setEffects=function(R){if(x===oi){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Y=0;Y<R.length;Y++)if(R[Y].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(Me)},this.setViewport=function(R,Y,oe,j){R.isVector4?Me.set(R.x,R.y,R.z,R.w):Me.set(R,Y,oe,j),Ce.viewport(F.copy(Me).multiplyScalar(Zt()).round())},this.getScissor=function(R){return R.copy(ve)},this.setScissor=function(R,Y,oe,j){R.isVector4?ve.set(R.x,R.y,R.z,R.w):ve.set(R,Y,oe,j),Ce.scissor(q.copy(ve).multiplyScalar(Zt()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(R){Ce.setScissorTest(xe=R)},this.setOpaqueSort=function(R){ge=R},this.setTransparentSort=function(R){Je=R},this.getClearColor=function(R){return R.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,oe=!0){let j=0;if(R){let ee=!1;if(P!==null){const Ie=P.texture.format;ee=v.has(Ie)}if(ee){const Ie=P.texture.type,Be=h.has(Ie),Le=V.getClearColor(),Ue=V.getClearAlpha(),He=Le.r,H=Le.g,te=Le.b;Be?(g[0]=He,g[1]=H,g[2]=te,g[3]=Ue,$.clearBufferuiv($.COLOR,0,g)):(y[0]=He,y[1]=H,y[2]=te,y[3]=Ue,$.clearBufferiv($.COLOR,0,y))}else j|=$.COLOR_BUFFER_BIT}Y&&(j|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(j|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&$.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),V.dispose(),Ae.dispose(),ue.dispose(),Ze.dispose(),ze.dispose(),U.dispose(),me.dispose(),Z.dispose(),W.dispose(),Q.dispose(),he.dispose(),K.dispose(),K.removeEventListener("sessionstart",hi),K.removeEventListener("sessionend",Fn),$t.stop()};function _e(R){R.preventDefault(),T0("WebGLRenderer: Context Lost."),N=!0}function Oe(){T0("WebGLRenderer: Context Restored."),N=!1;const R=pt.autoReset,Y=Se.enabled,oe=Se.autoUpdate,j=Se.needsUpdate,ee=Se.type;fe(),pt.autoReset=R,Se.enabled=Y,Se.autoUpdate=oe,Se.needsUpdate=j,Se.type=ee}function ye(R){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){const Y=R.target;Y.removeEventListener("dispose",et),at(Y)}function at(R){J(R),ze.remove(R)}function J(R){const Y=ze.get(R).programs;Y!==void 0&&(Y.forEach(function(oe){he.releaseProgram(oe)}),R.isShaderMaterial&&he.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,oe,j,ee,Ie){Y===null&&(Y=Ot);const Be=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Le=el(R,Y,oe,j,ee);Ce.setMaterial(j,Be);let Ue=oe.index,He=1;if(j.wireframe===!0){if(Ue=Z.getWireframeAttribute(oe),Ue===void 0)return;He=2}const H=oe.drawRange,te=oe.attributes.position;let ne=H.start*He,Re=(H.start+H.count)*He;Ie!==null&&(ne=Math.max(ne,Ie.start*He),Re=Math.min(Re,(Ie.start+Ie.count)*He)),Ue!==null?(ne=Math.max(ne,0),Re=Math.min(Re,Ue.count)):te!=null&&(ne=Math.max(ne,0),Re=Math.min(Re,te.count));const We=Re-ne;if(We<0||We===1/0)return;W.setup(ee,j,Le,oe,Ue);let Ye,Qe=re;if(Ue!==null&&(Ye=b.get(Ue),Qe=Ee,Qe.setIndex(Ye)),ee.isMesh)j.wireframe===!0?(Ce.setLineWidth(j.wireframeLinewidth*Zt()),Qe.setMode($.LINES)):Qe.setMode($.TRIANGLES);else if(ee.isLine){let mt=j.linewidth;mt===void 0&&(mt=1),Ce.setLineWidth(mt*Zt()),ee.isLineSegments?Qe.setMode($.LINES):ee.isLineLoop?Qe.setMode($.LINE_LOOP):Qe.setMode($.LINE_STRIP)}else ee.isPoints?Qe.setMode($.POINTS):ee.isSprite&&Qe.setMode($.TRIANGLES);if(ee.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Qe.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const mt=ee._multiDrawStarts,De=ee._multiDrawCounts,At=ee._multiDrawCount,ke=Ue?b.get(Ue).bytesPerElement:1,Et=ze.get(j).currentProgram.getUniforms();for(let it=0;it<At;it++)Et.setValue($,"_gl_DrawID",it),Qe.render(mt[it]/ke,De[it])}else if(ee.isInstancedMesh)Qe.renderInstances(ne,We,ee.count);else if(oe.isInstancedBufferGeometry){const mt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,De=Math.min(oe.instanceCount,mt);Qe.renderInstances(ne,We,De)}else Qe.render(ne,We)};function Rt(R,Y,oe,j){k!==null&&R.isNodeMaterial&&k.setObject(j,R),ht===!0&&ie.setState(R,oe,!1),R.transparent===!0&&R.side===Bn&&R.forceSinglePass===!1?(R.side=wn,R.needsUpdate=!0,ki(R,Y,j),R.side=Ts,R.needsUpdate=!0,ki(R,Y,j),R.side=Bn):ki(R,Y,j)}this.compile=function(R,Y,oe=null){oe===null&&(oe=R),k!==null&&k.renderStart(R,Y,oe),w=ue.get(oe),w.init(Y),S.push(w),oe.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Y.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),R!==oe&&R.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Y.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),Ke=this.localClippingEnabled,ht=ie.init(this.clippingPlanes,Ke),ht===!0&&ie.setGlobalState(this.clippingPlanes,Y),k!==null&&Se.render(w.state.shadowsArray,oe,Y);const j=new Set;return R.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Ie=ee.material;if(Ie)if(Array.isArray(Ie))for(let Be=0;Be<Ie.length;Be++){const Le=Ie[Be];Rt(Le,oe,Y,ee),j.add(Le)}else Rt(Ie,oe,Y,ee),j.add(Ie)}),w=S.pop(),k!==null&&k.renderEnd(),j},this.compileAsync=function(R,Y,oe=null){const j=this.compile(R,Y,oe);return new Promise(ee=>{function Ie(){if(j.forEach(function(Be){const Ue=ze.get(Be).currentProgram;(Ue===void 0||Ue.isReady())&&j.delete(Be)}),j.size===0){ee(R);return}setTimeout(Ie,10)}rt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let qt=null;function gn(R){qt&&qt(R)}function hi(){$t.stop()}function Fn(){$t.start()}const $t=new H_;$t.setAnimationLoop(gn),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(R){qt=R,K.setAnimationLoop(R),R===null?$t.stop():$t.start()},K.addEventListener("sessionstart",hi),K.addEventListener("sessionend",Fn),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(R,Y);const oe=K.enabled===!0&&K.isPresenting===!0,j=C!==null&&(P===null||oe)&&C.begin(T,P);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(Y),Y=K.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,Y,P),w=ue.get(R,S.length),w.init(Y),w.state.textureUnits=Ze.getTextureUnits(),S.push(w),dt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?je.setFromArrayCamera(Y):Pe.setFromProjectionMatrix(dt,Di,Y.reversedDepth),Ke=this.localClippingEnabled,ht=ie.init(this.clippingPlanes,Ke),E=Ae.get(R,_.length),E.init(),_.push(E),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){const Be=T.xr.getDepthSensingMesh();Be!==null&&Qt(Be,Y,-1/0,T.sortObjects)}Qt(R,Y,0,T.sortObjects),E.finish(),k!==null&&k.updateLights(w.state.lightsArray),T.sortObjects===!0&&E.sort(ge,Je),kt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,kt&&V.addToRenderList(E,R),this.info.autoReset===!0&&this.info.reset(),ht===!0&&ie.beginShadows();const ee=w.state.shadowsArray;if(Se.render(ee,R,Y),ht===!0&&ie.endShadows(),(j&&C.hasRenderPass())===!1){const Be=E.opaque,Le=E.transmissive;if(w.setupLights(),Y.isArrayCamera){const Ue=Y.cameras;if(Le.length>0)for(let He=0,H=Ue.length;He<H;He++){const te=Ue[He];qn(Be,Le,R,te)}kt&&V.render(R);for(let He=0,H=Ue.length;He<H;He++){const te=Ue[He];ni(E,R,te,te.viewport)}}else Le.length>0&&qn(Be,Le,R,Y),kt&&V.render(R),ni(E,R,Y)}P!==null&&D===0&&(Ze.updateMultisampleRenderTarget(P),Ze.updateRenderTargetMipmap(P)),j&&C.end(T),R.isScene===!0&&R.onAfterRender(T,R,Y),W.resetDefaultState(),A=-1,I=null,S.pop(),S.length>0?(w=S[S.length-1],Ze.setTextureUnits(w.state.textureUnits),ht===!0&&ie.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,k!==null&&k.renderEnd()};function Qt(R,Y,oe,j){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)oe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){const Be=Y.isArrayCamera?je:Pe;if(!R.frustumCulled||R.intersectsFrustum(Be)){j&&wt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(dt);const Le=me.update(R),Ue=R.material;Ue.visible&&E.push(R,Le,Ue,oe,wt.z,null,Y)}}else if(R.isMesh||R.isLine||R.isPoints){const Be=Y.isArrayCamera?je:Pe;if(!R.frustumCulled||R.intersectsFrustum(Be)){const Le=me.update(R),Ue=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),wt.copy(R.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),wt.copy(Le.boundingSphere.center)),wt.applyMatrix4(R.matrixWorld).applyMatrix4(dt)),Array.isArray(Ue)){const He=Le.groups;for(let H=0,te=He.length;H<te;H++){const ne=He[H],Re=Ue[ne.materialIndex];Re&&Re.visible&&E.push(R,Le,Re,oe,wt.z,ne,Y)}}else Ue.visible&&E.push(R,Le,Ue,oe,wt.z,null,Y)}}}const Ie=R.children;for(let Be=0,Le=Ie.length;Be<Le;Be++)Qt(Ie[Be],Y,oe,j)}function ni(R,Y,oe,j){const{opaque:ee,transmissive:Ie,transparent:Be}=R;w.setupLightsView(oe),ht===!0&&ie.setGlobalState(T.clippingPlanes,oe),j&&Ce.viewport(F.copy(j)),ee.length>0&&un(ee,Y,oe),Ie.length>0&&un(Ie,Y,oe),Be.length>0&&un(Be,Y,oe),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function qn(R,Y,oe,j){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[j.id]===void 0){const ne=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[j.id]=new Wn(1,1,{generateMipmaps:!0,type:ne?Vn:oi,minFilter:zr,samples:Math.max(4,xt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const Ie=w.state.transmissionRenderTarget[j.id],Be=j.viewport||F;Ie.setSize(Be.z*T.transmissionResolutionScale,Be.w*T.transmissionResolutionScale);const Le=T.getRenderTarget(),Ue=T.getActiveCubeFace(),He=T.getActiveMipmapLevel();T.setRenderTarget(Ie),T.getClearColor(X),le=T.getClearAlpha(),le<1&&T.setClearColor(16777215,.5),T.clear(),kt&&V.render(oe);const H=T.toneMapping;T.toneMapping=hr;const te=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),w.setupLightsView(j),ht===!0&&ie.setGlobalState(T.clippingPlanes,j),un(R,oe,j),Ze.updateMultisampleRenderTarget(Ie),Ze.updateRenderTargetMipmap(Ie),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Re=0,We=Y.length;Re<We;Re++){const Ye=Y[Re],{object:Qe,geometry:mt,material:De,group:At}=Ye;if(De.side===Bn&&Qe.layers.test(j.layers)){const ke=De.side;De.side=wn,De.needsUpdate=!0,Ls(Qe,oe,j,mt,De,At),De.side=ke,De.needsUpdate=!0,ne=!0}}ne===!0&&(Ze.updateMultisampleRenderTarget(Ie),Ze.updateRenderTargetMipmap(Ie))}T.setRenderTarget(Le,Ue,He),T.setClearColor(X,le),te!==void 0&&(j.viewport=te),T.toneMapping=H}function un(R,Y,oe){const j=Y.isScene===!0?Y.overrideMaterial:null;for(let ee=0,Ie=R.length;ee<Ie;ee++){const Be=R[ee],{object:Le,geometry:Ue,group:He}=Be;let H=Be.material;H.allowOverride===!0&&j!==null&&(H=j),Le.layers.test(oe.layers)&&Ls(Le,Y,oe,Ue,H,He)}}function Ls(R,Y,oe,j,ee,Ie){k!==null&&ee.isNodeMaterial&&k.setObject(R,ee),R.onBeforeRender(T,Y,oe,j,ee,Ie),R.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ee.onBeforeRender(T,Y,oe,j,R,Ie),ee.transparent===!0&&ee.side===Bn&&ee.forceSinglePass===!1?(ee.side=wn,ee.needsUpdate=!0,T.renderBufferDirect(oe,Y,j,ee,R,Ie),ee.side=Ts,ee.needsUpdate=!0,T.renderBufferDirect(oe,Y,j,ee,R,Ie),ee.side=Bn):T.renderBufferDirect(oe,Y,j,ee,R,Ie),R.onAfterRender(T,Y,oe,j,ee,Ie)}function ja(R){let Y=0;for(const oe of R)oe.texture!==null&&Y++;return Y}function ki(R,Y,oe){Y.isScene!==!0&&(Y=Ot);const j=ze.get(R),ee=w.state.lights,Ie=w.state.shadowsArray,Be=ee.state.version,Le=he.getParameters(R,ee.state,Ie,Y,oe,w.state.lightProbeGridArray),Ue=he.getProgramCacheKey(Le);let He=j.programs;j.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Y.environment:null,j.fog=Y.fog;const H=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;j.envMap=U.get(R.envMap||j.environment,H),j.envMapRotation=j.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,He===void 0&&(R.addEventListener("dispose",et),He=new Map,j.programs=He,j.programVariants=new Map);let te=He.get(Ue);if(te!==void 0){if(j.currentProgram===te&&j.lightsStateVersion===Be)return Bi(R,Le),te}else Le.uniforms=he.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,oe,Le),R.onBeforeCompile(Le,T),te=he.acquireProgram(Le,Ue),He.set(Ue,te),j.uniforms=Le.uniforms;const ne=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ne.clippingPlanes=ie.uniform),Bi(R,Le),j.needsLights=Iu(R),j.lightsStateVersion=Be,j.needsLights&&(ne.ambientLightColor.value=ee.state.ambient,ne.lightProbe.value=ee.state.probe,ne.sunLights.value=ee.state.sun,ne.sunLightShadows.value=ee.state.sunShadow,ne.directionalLights.value=ee.state.directional,ne.directionalLightShadows.value=ee.state.directionalShadow,ne.spotLights.value=ee.state.spot,ne.spotLightShadows.value=ee.state.spotShadow,ne.rectAreaLights.value=ee.state.rectArea,ne.ltc_1.value=ee.state.rectAreaLTC1,ne.ltc_2.value=ee.state.rectAreaLTC2,ne.pointLights.value=ee.state.point,ne.pointLightShadows.value=ee.state.pointShadow,ne.hemisphereLights.value=ee.state.hemi,ne.sunShadowMatrix.value=ee.state.sunShadowMatrix,ne.sunShadowCascade.value=ee.state.sunShadowCascade,ne.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,ne.spotLightMatrix.value=ee.state.spotLightMatrix,ne.spotLightMap.value=ee.state.spotLightMap,ne.pointShadowMatrix.value=ee.state.pointShadowMatrix),j.numLightProbeGrids=ja(w.state.lightProbeGridArray),j.currentProgram=te,j.uniformsList=null,te}function Lu(R,Y,oe,j,ee){const Ie=ze.get(R),Be=Ie.currentProgram.id+","+j+","+ee;let Le=Ie.programVariants.get(Be);return Le===void 0?(Le=ki(R,Y,oe),Ie.programVariants.set(Be,Le)):(Ie.currentProgram=Le,Ie.uniformsList=null,Ie.outputColorSpace=j,Ie.toneMapping=ee),Le}function Uo(R){if(R.uniformsList===null){const Y=R.currentProgram.getUniforms();R.uniformsList=Ec.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function Bi(R,Y){const oe=ze.get(R);oe.outputColorSpace=Y.outputColorSpace,oe.batching=Y.batching,oe.batchingColor=Y.batchingColor,oe.instancing=Y.instancing,oe.instancingColor=Y.instancingColor,oe.instancingMorph=Y.instancingMorph,oe.skinning=Y.skinning,oe.morphTargets=Y.morphTargets,oe.morphNormals=Y.morphNormals,oe.morphColors=Y.morphColors,oe.morphTargetsCount=Y.morphTargetsCount,oe.numClippingPlanes=Y.numClippingPlanes,oe.numIntersection=Y.numClipIntersection,oe.vertexAlphas=Y.vertexAlphas,oe.vertexTangents=Y.vertexTangents,oe.toneMapping=Y.toneMapping}function el(R,Y,oe,j,ee){Y.isScene!==!0&&(Y=Ot),Ze.resetTextureUnits();const Ie=Y.fog,Be=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?Y.environment:null,Le=P===null?T.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ut.workingColorSpace,Ue=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,He=U.get(j.envMap||Be,Ue),H=j.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,te=!!oe.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ne=!!oe.morphAttributes.position,Re=!!oe.morphAttributes.normal,We=!!oe.morphAttributes.color;let Ye=hr;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ye=T.toneMapping);const Qe=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,mt=Qe!==void 0?Qe.length:0,De=ze.get(j),At=w.state.lights;if(ht===!0&&(Ke===!0||R!==I)){const Gt=R===I&&j.id===A;ie.setState(j,R,Gt)}let ke=!1,Et=!1;j.version===De.__version?De.needsLights&&De.lightsStateVersion!==At.state.version||ee.isBatchedMesh&&De.batching===!1||!ee.isBatchedMesh&&De.batching===!0||ee.isBatchedMesh&&De.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&De.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&De.instancing===!1||!ee.isInstancedMesh&&De.instancing===!0||ee.isSkinnedMesh&&De.skinning===!1||!ee.isSkinnedMesh&&De.skinning===!0||ee.isInstancedMesh&&De.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&De.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&De.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&De.instancingMorph===!1&&ee.morphTexture!==null||De.envMap!==He||j.fog===!0&&De.fog!==Ie||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ie.numPlanes||De.numIntersection!==ie.numIntersection)||De.vertexAlphas!==H||De.vertexTangents!==te||De.morphTargets!==ne||De.morphNormals!==Re||De.morphColors!==We||De.morphTargetsCount!==mt||De.numLightProbeGrids!==ja(w.state.lightProbeGridArray)?ke=!0:(De.outputColorSpace!==Le||De.toneMapping!==Ye)&&(Et=!0):(ke=!0,De.__version=j.version);let it=De.currentProgram;(ke===!0||Et===!0)&&(it=Et===!0?Lu(j,Y,ee,Le,Ye):ki(j,Y,ee),k&&j.isNodeMaterial&&k.onUpdateProgram(j,it,De));let _t=!1,vn=!1,Hi=!1;const ct=it.getUniforms(),tn=De.uniforms;if(Ce.useProgram(it.program)&&(_t=!0,vn=!0,Hi=!0),j.id!==A&&(A=j.id,vn=!0),_t||I!==R){Ce.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ct.setValue($,"projectionMatrix",R.projectionMatrix),ct.setValue($,"viewMatrix",R.matrixWorldInverse);const fn=ct.map.cameraPosition;fn!==void 0&&fn.setValue($,zt.setFromMatrixPosition(R.matrixWorld)),xt.logarithmicDepthBuffer&&ct.setValue($,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ct.setValue($,"isOrthographic",R.isOrthographicCamera===!0),I!==R&&(I=R,vn=!0,Hi=!0)}if(De.needsLights&&(At.state.sunShadowMap.length>0&&ct.setValue($,"sunShadowMap",At.state.sunShadowMap,Ze),At.state.directionalShadowMap.length>0&&ct.setValue($,"directionalShadowMap",At.state.directionalShadowMap,Ze),At.state.spotShadowMap.length>0&&ct.setValue($,"spotShadowMap",At.state.spotShadowMap,Ze),At.state.pointShadowMap.length>0&&ct.setValue($,"pointShadowMap",At.state.pointShadowMap,Ze)),ee.isSkinnedMesh){ct.setOptional($,ee,"bindMatrix"),ct.setOptional($,ee,"bindMatrixInverse");const Gt=ee.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),ct.setValue($,"boneTexture",Gt.boneTexture,Ze))}ee.isBatchedMesh&&(ct.setOptional($,ee,"batchingTexture"),ct.setValue($,"batchingTexture",ee._matricesTexture,Ze),ct.setOptional($,ee,"batchingIdTexture"),ct.setValue($,"batchingIdTexture",ee._indirectTexture,Ze),ct.setOptional($,ee,"batchingColorTexture"),ee._colorsTexture!==null&&ct.setValue($,"batchingColorTexture",ee._colorsTexture,Ze));const Si=oe.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&se.update(ee,oe,it),(vn||De.receiveShadow!==ee.receiveShadow)&&(De.receiveShadow=ee.receiveShadow,ct.setValue($,"receiveShadow",ee.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&Y.environment!==null&&(tn.envMapIntensity.value=Y.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=qb()),vn){if(ct.setValue($,"toneMappingExposure",T.toneMappingExposure),De.needsLights&&Mi(tn,Hi),Ie&&j.fog===!0&&Te.refreshFogUniforms(tn,Ie),Te.refreshMaterialUniforms(tn,j,de,ce,w.state.transmissionRenderTarget[R.id]),De.needsLights&&De.numLightProbeGrids>0){const Gt=M;let fn=0;for(const er of w.state.lightProbeGridArray)er.texture!==null&&(Gt.textures[fn]=er.texture,Gt.min[fn]=er.boundingBox.min,Gt.max[fn]=er.boundingBox.max,Gt.resolution[fn]=er.resolution,fn++);for(const er in Gt)Gt[er].length=fn;tn.probesSH.value=Gt.textures,tn.probesMin.value=Gt.min,tn.probesMax.value=Gt.max,tn.probesResolution.value=Gt.resolution}Ec.upload($,Uo(De),tn,Ze)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ec.upload($,Uo(De),tn,Ze),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ct.setValue($,"center",ee.center),ct.setValue($,"modelViewMatrix",ee.modelViewMatrix),ct.setValue($,"normalMatrix",ee.normalMatrix),ct.setValue($,"modelMatrix",ee.matrixWorld),j.uniformsGroups!==void 0){const Gt=j.uniformsGroups;for(let fn=0,er=Gt.length;fn<er;fn++){const cm=Gt[fn];Q.update(cm,it),Q.bind(cm,it)}}return it}function Mi(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.sunLights.needsUpdate=Y,R.sunLightShadows.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Iu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,Y,oe){const j=ze.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ze.get(R.texture).__webglTexture=Y,ze.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:oe,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){const oe=ze.get(R);oe.__webglFramebuffer=Y,oe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,oe=0){P=R,O=Y,D=oe;let j=null,ee=!1,Ie=!1;if(R){const Le=ze.get(R);if(Le.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer($.FRAMEBUFFER,Le.__webglFramebuffer),F.copy(R.viewport),q.copy(R.scissor),ae=R.scissorTest,Ce.viewport(F),Ce.scissor(q),Ce.setScissorTest(ae),A=-1;return}else if(Le.__webglFramebuffer===void 0)Ze.setupRenderTarget(R);else if(Le.__hasExternalTextures)Ze.rebindTextures(R,ze.get(R.texture).__webglTexture,ze.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const H=R.depthTexture;if(Le.__boundDepthTexture!==H){if(H!==null&&ze.has(H)&&(R.width!==H.image.width||R.height!==H.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(R)}}const Ue=R.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ie=!0);const He=ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(He[Y])?j=He[Y][oe]:j=He[Y],ee=!0):R.samples>0&&Ze.useMultisampledRTT(R)===!1?j=ze.get(R).__webglMultisampledFramebuffer:Array.isArray(He)?j=He[oe]:j=He,F.copy(R.viewport),q.copy(R.scissor),ae=R.scissorTest}else F.copy(Me).multiplyScalar(de).floor(),q.copy(ve).multiplyScalar(de).floor(),ae=xe;if(oe!==0&&(j=z),Ce.bindFramebuffer($.FRAMEBUFFER,j)&&Ce.drawBuffers(R,j),Ce.viewport(F),Ce.scissor(q),Ce.setScissorTest(ae),ee){const Le=ze.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Le.__webglTexture,oe)}else if(Ie){const Le=Y;for(let Ue=0;Ue<R.textures.length;Ue++){const He=ze.get(R.textures[Ue]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ue,He.__webglTexture,oe,Le)}}else if(R!==null&&oe!==0){const Le=ze.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Le.__webglTexture,oe)}A=-1};function Gi(R){const Y=ze.get(R);return(Y.__readFormat!==R.format||Y.__readType!==R.type)&&(Y.__readFormat=R.format,Y.__readType=R.type,Y.__formatReadable=xt.textureFormatReadable(R.format),Y.__typeReadable=xt.textureTypeReadable(R.type)),Y}this.readRenderTargetPixels=function(R,Y,oe,j,ee,Ie,Be,Le=0){if(!(R&&R.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Ce.bindFramebuffer($.FRAMEBUFFER,Ue);try{const He=R.textures[Le],H=He.format,te=He.type;R.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Le);const ne=Gi(He);if(ne.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-j&&oe>=0&&oe<=R.height-ee&&$.readPixels(Y,oe,j,ee,we.convert(H),we.convert(te),Ie)}finally{const He=P!==null?ze.get(P).__webglFramebuffer:null;Ce.bindFramebuffer($.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(R,Y,oe,j,ee,Ie,Be,Le=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(Y>=0&&Y<=R.width-j&&oe>=0&&oe<=R.height-ee){Ce.bindFramebuffer($.FRAMEBUFFER,Ue);const He=R.textures[Le],H=He.format,te=He.type;R.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Le);const ne=Gi(He);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Re=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Re),$.bufferData($.PIXEL_PACK_BUFFER,Ie.byteLength,$.STREAM_READ),$.readPixels(Y,oe,j,ee,we.convert(H),we.convert(te),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);const We=P!==null?ze.get(P).__webglFramebuffer:null;Ce.bindFramebuffer($.FRAMEBUFFER,We);const Ye=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await hS($,Ye,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Re),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Ie),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Re),$.deleteSync(Ye),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,oe=0){const j=Math.pow(2,-oe),ee=Math.floor(R.image.width*j),Ie=Math.floor(R.image.height*j),Be=Y!==null?Y.x:0,Le=Y!==null?Y.y:0;Ze.setTexture2D(R,0),$.copyTexSubImage2D($.TEXTURE_2D,oe,0,0,Be,Le,ee,Ie),Ce.unbindTexture()},this.copyTextureToTexture=function(R,Y,oe=null,j=null,ee=0,Ie=0){let Be,Le,Ue,He,H,te,ne,Re,We;const Ye=R.isCompressedTexture?R.mipmaps[Ie]:R.image;if(oe!==null)Be=oe.max.x-oe.min.x,Le=oe.max.y-oe.min.y,Ue=oe.isBox3?oe.max.z-oe.min.z:1,He=oe.min.x,H=oe.min.y,te=oe.isBox3?oe.min.z:0;else{const ct=Math.pow(2,-ee);Be=Math.floor(Ye.width*ct),Le=Math.floor(Ye.height*ct),R.isDataArrayTexture?Ue=Ye.depth:R.isData3DTexture?Ue=Math.floor(Ye.depth*ct):Ue=1,He=0,H=0,te=0}j!==null?(ne=j.x,Re=j.y,We=j.z):(ne=0,Re=0,We=0);const Qe=we.convert(Y.format),mt=we.convert(Y.type);let De;Y.isData3DTexture?(Ze.setTexture3D(Y,0),De=$.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ze.setTexture2DArray(Y,0),De=$.TEXTURE_2D_ARRAY):(Ze.setTexture2D(Y,0),De=$.TEXTURE_2D),Ce.activeTexture($.TEXTURE0),Ce.pixelStorei($.UNPACK_FLIP_Y_WEBGL,Y.flipY),Ce.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Ce.pixelStorei($.UNPACK_ALIGNMENT,Y.unpackAlignment);const At=Ce.getParameter($.UNPACK_ROW_LENGTH),ke=Ce.getParameter($.UNPACK_IMAGE_HEIGHT),Et=Ce.getParameter($.UNPACK_SKIP_PIXELS),it=Ce.getParameter($.UNPACK_SKIP_ROWS),_t=Ce.getParameter($.UNPACK_SKIP_IMAGES);Ce.pixelStorei($.UNPACK_ROW_LENGTH,Ye.width),Ce.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ye.height),Ce.pixelStorei($.UNPACK_SKIP_PIXELS,He),Ce.pixelStorei($.UNPACK_SKIP_ROWS,H),Ce.pixelStorei($.UNPACK_SKIP_IMAGES,te);const vn=R.isDataArrayTexture||R.isData3DTexture,Hi=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){const ct=ze.get(R),tn=ze.get(Y),Si=ze.get(ct.__renderTarget),Gt=ze.get(tn.__renderTarget);Ce.bindFramebuffer($.READ_FRAMEBUFFER,Si.__webglFramebuffer),Ce.bindFramebuffer($.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let fn=0;fn<Ue;fn++)vn&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ze.get(R).__webglTexture,ee,te+fn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ze.get(Y).__webglTexture,Ie,We+fn)),$.blitFramebuffer(He,H,He+Be,H+Le,ne,Re,ne+Be,Re+Le,$.DEPTH_BUFFER_BIT,$.NEAREST);Ce.bindFramebuffer($.READ_FRAMEBUFFER,null),Ce.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ee!==0||R.isRenderTargetTexture||ze.has(R)){const ct=ze.get(R),tn=ze.get(Y);Ce.bindFramebuffer($.READ_FRAMEBUFFER,L),Ce.bindFramebuffer($.DRAW_FRAMEBUFFER,B);for(let Si=0;Si<Ue;Si++)vn?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ct.__webglTexture,ee,te+Si):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ct.__webglTexture,ee),Hi?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,tn.__webglTexture,Ie,We+Si):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,tn.__webglTexture,Ie),ee!==0?$.blitFramebuffer(He,H,He+Be,H+Le,ne,Re,ne+Be,Re+Le,$.COLOR_BUFFER_BIT,$.NEAREST):Hi?$.copyTexSubImage3D(De,Ie,ne,Re,We+Si,He,H,Be,Le):$.copyTexSubImage2D(De,Ie,ne,Re,He,H,Be,Le);Ce.bindFramebuffer($.READ_FRAMEBUFFER,null),Ce.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Hi?R.isDataTexture||R.isData3DTexture?$.texSubImage3D(De,Ie,ne,Re,We,Be,Le,Ue,Qe,mt,Ye.data):Y.isCompressedArrayTexture?$.compressedTexSubImage3D(De,Ie,ne,Re,We,Be,Le,Ue,Qe,Ye.data):$.texSubImage3D(De,Ie,ne,Re,We,Be,Le,Ue,Qe,mt,Ye):R.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Ie,ne,Re,Be,Le,Qe,mt,Ye.data):R.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Ie,ne,Re,Ye.width,Ye.height,Qe,Ye.data):$.texSubImage2D($.TEXTURE_2D,Ie,ne,Re,Be,Le,Qe,mt,Ye);Ce.pixelStorei($.UNPACK_ROW_LENGTH,At),Ce.pixelStorei($.UNPACK_IMAGE_HEIGHT,ke),Ce.pixelStorei($.UNPACK_SKIP_PIXELS,Et),Ce.pixelStorei($.UNPACK_SKIP_ROWS,it),Ce.pixelStorei($.UNPACK_SKIP_IMAGES,_t),Ie===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&$.generateMipmap(De),Ce.unbindTexture()},this.initRenderTarget=function(R){ze.get(R).__webglFramebuffer===void 0&&Ze.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ze.setTextureCube(R,0):R.isData3DTexture?Ze.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ze.setTexture2DArray(R,0):Ze.setTexture2D(R,0),Ce.unbindTexture()},this.resetState=function(){O=0,D=0,P=null,Ce.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}const Tc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class No{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Kb=new em(-1,1,1,-1,0,1);class Zb extends Yt{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}}const Qb=new Zb;class nm{constructor(e){this._mesh=new $e(Qb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Kb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Jb extends No{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof In?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Va.clone(e.uniforms),this.material=new In({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new nm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class yg extends No{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class jb extends No{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class e3{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Xe);this._width=i.width,this._height=i.height,t=new Wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jb(Tc),this.copyPass.material.blending=_s,this.timer=new jS}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}yg!==void 0&&(o instanceof yg?i=!0:o instanceof jb&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class t3 extends No{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qe}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const n3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ro extends No{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Xe(e.x,e.y):new Xe(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Wn(s,o,{type:Vn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new Wn(s,o,{type:Vn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Wn(s,o,{type:Vn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=n3;this.highPassUniforms=Va.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new In({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Xe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Va.clone(Tc.uniforms),this.blendMaterial=new In({uniforms:this.copyUniforms,vertexShader:Tc.vertexShader,fragmentShader:Tc.fragmentShader,premultipliedAlpha:!0,blending:Hn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new En,this._fsQuad=new nm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Xe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ro.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ro.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new In({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Xe(.5,.5)},direction:{value:new Xe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new In({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ro.BlurDirectionX=new Xe(1,0);Ro.BlurDirectionY=new Xe(0,1);const Vl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class i3 extends No{constructor(){super(),this.isOutputPass=!0,this.uniforms=Va.clone(Vl.uniforms),this.material=new O_({name:Vl.name,uniforms:this.uniforms,vertexShader:Vl.vertexShader,fragmentShader:Vl.fragmentShader}),this._fsQuad=new nm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ip?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Dp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Np?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Up&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const r3=98,Pt=n=>r3*Math.pow(2,n/12),Wl=[[0,7,15],[3,10,14],[-4,8,12],[-2,5,14],[0,8,15],[-5,7,11]],s3=[-12,-9,-16,-14,-12,-17],Mg=[24,22,19,15,26,27,19,17];function o3(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.gain.value=.9,i.connect(t);const r=e.createBuffer(2,Math.floor(e.sampleRate*2.1),e.sampleRate);for(let D=0;D<2;D+=1){const P=r.getChannelData(D);for(let A=0;A<P.length;A+=1)P[A]=(Math.random()*2-1)*Math.pow(1-A/P.length,3)}const s=e.createConvolver();s.buffer=r;const o=e.createGain();o.gain.value=.3,s.connect(o).connect(t);const a=e.createGain();a.connect(s);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=l.getChannelData(0);for(let D=0;D<c.length;D+=1)c[D]=Math.random()*2-1;const f=()=>{const D=e.createBufferSource();return D.buffer=l,D.loop=!0,D.start(),D},u=e.createBiquadFilter();u.type="bandpass",u.frequency.value=320,u.Q.value=.6;const d=e.createGain();d.gain.value=.08,f().connect(u).connect(d).connect(i);const m=e.createBiquadFilter();m.type="bandpass",m.frequency.value=1100,m.Q.value=5;const p=e.createGain();p.gain.value=0,f().connect(m).connect(p).connect(i);const x=e.createBiquadFilter();x.type="lowpass",x.frequency.value=420,x.Q.value=.6;const v=e.createGain();v.gain.value=0,x.connect(v).connect(i),v.connect(a);const h=Wl[0].map(D=>[-7,7].map(P=>{const A=e.createOscillator();return A.type="sawtooth",A.frequency.value=Pt(D),A.detune.value=P,A.connect(x),A.start(),A})),g=e.createGain();g.gain.value=0,g.connect(i);const y=[50,100,150.5],M=y.map((D,P)=>{const A=e.createOscillator();A.type=P===0?"sine":"triangle",A.frequency.value=D;const I=e.createGain();return I.gain.value=[.5,.35,.16][P],A.connect(I).connect(g),A.start(),A}),E=e.createOscillator();E.type="sawtooth";const w=e.createBiquadFilter();w.type="lowpass",w.frequency.value=900;const _=e.createGain();_.gain.value=0,E.connect(w).connect(_).connect(i),_.connect(a),E.start();const S=(D,P)=>{if(P<=0)return;const A=e.createGain();A.gain.value=P,D.connect(A).connect(a)},C=(D,P,A,I,F,q,ae=.3,X=.008)=>{const le=e.createOscillator(),pe=e.createGain();le.type=D,le.frequency.setValueAtTime(P,I),A!==P&&le.frequency.exponentialRampToValueAtTime(Math.max(20,A),I+F),pe.gain.setValueAtTime(1e-4,I),pe.gain.exponentialRampToValueAtTime(q,I+X),pe.gain.exponentialRampToValueAtTime(1e-4,I+F),le.connect(pe).connect(i),S(pe,ae),le.start(I),le.stop(I+F+.05)},T=(D,P,A,I,F,q,ae=.2,X=.01,le=.8)=>{const pe=e.createBufferSource();pe.buffer=l,pe.loop=!0;const ce=e.createBiquadFilter();ce.type=D,ce.Q.value=le,ce.frequency.setValueAtTime(P,I),A!==P&&ce.frequency.exponentialRampToValueAtTime(A,I+F);const de=e.createGain();de.gain.setValueAtTime(1e-4,I),de.gain.exponentialRampToValueAtTime(q,I+X),de.gain.exponentialRampToValueAtTime(1e-4,I+F),pe.connect(ce).connect(de).connect(i),S(de,ae),pe.start(I,Math.random()),pe.stop(I+F+.05)},N=(D,P,A)=>{for(let I=0;I<6;I+=1){const F=P*(1-I*.06)*(1+(Math.random()-.5)*.05);C("sawtooth",F*1.25,F*.86,D+I*.105,.09,A*(1-I*.1),.5,.012),C("sine",F*2.5,F*1.9,D+I*.105,.08,A*.6,.4,.01)}};let k=0,z=0,L=0,B=0,O=0;return{update(D,P){O+=D;const A=e.currentTime;u.frequency.setTargetAtTime(280+Math.sin(O*.21)*90+P.rush*620,A,.15),d.gain.setTargetAtTime(.07+Math.sin(O*.33)*.025+P.rush*.32,A,.12),m.frequency.setTargetAtTime(800+P.rush*1500,A,.15),p.gain.setTargetAtTime(Math.max(0,P.rush-.35)*.16,A,.12),x.frequency.setTargetAtTime(380+P.lit*1500+P.danger*300,A,.8),v.gain.setTargetAtTime(.034+P.lit*.022,A,1.2),g.gain.setTargetAtTime(P.hum*(P.running?.26:.07),A,.2),M.forEach((F,q)=>F.frequency.setTargetAtTime(y[q]*(P.running?1.12:1),A,.6)),A>=z&&(z=A+6.4,k=(k+1)%Wl.length,h.forEach((F,q)=>F.forEach(ae=>ae.frequency.setTargetAtTime(Pt(Wl[k][q]),A,.7))));const I=P.danger>.25;for(B<A-1&&(B=A);B<A+.12;){const F=L%16,q=Pt(s3[k]);if((F===0||F===6||F===10)&&C("triangle",q,q,B,.42,.15,.1,.012),I&&(F===3||F===13)&&C("triangle",q*1.5,q*1.5,B,.24,.1,.1,.01),(F%4===2||I&&F%2===1)&&T("highpass",6800,6800,B,.045,.018+P.danger*.02,.1,.002),P.lit>.2&&(F===4||F===12)&&T("bandpass",1900,1500,B,.13,.05,.4,.002),P.peak>.15){(F%4===0||F===7||F===11||F===14)&&C("sine",F%8===0?96:128,48,B,.2,.2*P.peak,.15,.003),F%4===0&&T("bandpass",1700,1200,B,.1,.07*P.peak,.3,.002);const ae=Pt(Wl[k][F%3]+12+(F>7?12:0));F%2===0&&C("sawtooth",ae,ae,B,.16,.026*P.peak,.4,.008)}if(Math.random()<.05+P.lit*.17&&F%2===0){const ae=Pt(Mg[(L*5+k*3)%Mg.length]-(P.lit>.5?0:12));C("triangle",ae,ae,B,.85,.028+P.lit*.018,.9,.05)}L+=1,B+=.2}},crank(D){const P=e.currentTime;_.gain.setTargetAtTime(D>0?.05:0,P,.05),E.frequency.setTargetAtTime(60+D*260+Math.sin(O*22)*6,P,.05),w.frequency.setTargetAtTime(400+D*1800,P,.05)},play(D,P=1){const A=e.currentTime+.004;if(D==="jump")T("bandpass",500,1300,A,.14,.12,.1),C("sine",190,300,A,.12,.06,0);else if(D==="step")T("lowpass",620+Math.random()*260,200,A,.06,.09*P,.05,.003);else if(D==="land")C("sine",110,42,A,.2,.1+.28*P,.1),T("lowpass",900,160,A,.18,.1+.25*P,.15,.004);else if(D==="open")T("bandpass",300,1500,A,.26,.4,.25,.03,.9),C("triangle",150,240,A+.05,.18,.09,.2),T("lowpass",420,120,A+.14,.12,.35,.2,.004);else if(D==="fold")T("bandpass",1300,300,A,.18,.24,.15,.02);else if(D==="dash")T("bandpass",420,2900,A,.24,.42,.2,.015,1.2),C("sine",240,90,A,.2,.12,.1);else if(D==="fire")T("highpass",2400,5200,A,.09,.24,.3,.002),C("square",760,220,A,.1,.06,.3,.002),C("triangle",1450,1380,A+.1,.32,.12,.8,.002),T("bandpass",700,1900,A+.1,.5,.14,.2,.05,3);else if(D==="refused")C("square",180,130,A,.09,.05,0);else if(D==="arrive")C("sine",150,60,A,.14,.2,.1),C("triangle",900,700,A,.09,.07,.4,.002);else if(D==="pop")T("bandpass",1500,400,A,.12,.7,.4,.001,.5),C("square",420,90,A,.08,.16,.3,.001),T("highpass",3e3,5200,A+.05,.9,.09,.3,.06);else if(D==="giggle")N(A+.06,330,.05);else if(D==="loosed")N(A,520,.022);else if(D==="noticed")C("square",280,420,A,.14,.1,.4,.01),C("square",420,400,A+.15,.2,.1,.4,.01);else if(D==="throw")T("bandpass",900,500,A,.18,.18,.1,.05,1.4);else if(D==="burst")C("triangle",1250,700,A,.1,.16,.4,.001),T("highpass",1600,4200,A,.7,.22,.3,.01);else if(D==="hurt")C("sawtooth",170,55,A,.25,.26,.2),T("lowpass",700,150,A,.26,.5,.2,.003);else if(D==="down")C("sine",130,38,A,.24,.5,.2,.003),T("lowpass",1500,200,A,.16,.5,.2,.002),C("triangle",620,300,A+.03,.22,.1,.5,.003);else if(D==="power")C("sine",44,88,A,1.7,.5,.2,.1),T("lowpass",260,2600,A,1.5,.3,.5,.5),[0,7,12,15,19,24].forEach((I,F)=>C("sawtooth",Pt(I+12),Pt(I+12),A+.3+F*.12,1.9,.045,1,.03)),[24,31,36].forEach((I,F)=>C("triangle",Pt(I),Pt(I),A+1.1+F*.1,2.2,.06,1,.01));else if(D==="ready")C("sine",Pt(31),Pt(31),A,.16,.035,.4);else if(D==="skim")T("bandpass",700,3200,A,.22,.34,.25,.05,2.2),[19,26].forEach((I,F)=>C("triangle",Pt(I+12),Pt(I+12),A+F*.06,.24,.07*P,.6,.004));else if(D==="flash")T("highpass",900,6400,A,.5,.6,.6,.003),C("sine",1700,120,A,.42,.3,.6,.002),[24,31,38].forEach((I,F)=>C("triangle",Pt(I+12),Pt(I+12),A+F*.025,.7,.06,1,.003));else if(D==="clang")[410,633,1010,1490].forEach((I,F)=>C("triangle",I,I*.985,A,.55-F*.09,.15,.7,.001)),T("bandpass",2600,1500,A,.1,.5,.3,.001);else if(D==="beat")C("sine",105,34,A,.5,.62,.4,.003),T("lowpass",900,120,A,.24,.5,.4,.002);else if(D==="spotted")[0,.16,.32].forEach(I=>{C("square",620,640,A+I,.11,.1,.5,.004),C("square",466,470,A+I,.11,.08,.5,.004)});else if(D==="rocket")C("sine",620,2300,A,.75,.1,.4,.03),T("bandpass",900,2600,A,.6,.24,.2,.02,1.6);else if(D==="boom"){C("sine",150,36,A,.45,.42*P,.3,.002),T("lowpass",2600,220,A,.5,.6*P,.5,.002);for(let I=0;I<5;I+=1)T("highpass",4200,6e3,A+.12+Math.random()*.5,.05,.12,.4,.001)}else D==="fuse"?([12,19,24,31].forEach((I,F)=>C("triangle",Pt(I+12),Pt(I+12),A+F*.07,.6,.11,.8,.004)),C("sine",98,98,A,.5,.16,.3,.02)):D==="shot"?(T("highpass",2400,5200,A,.09,.26,.3,.002),[880,1320,2210].forEach((I,F)=>C("triangle",I,I*.7,A+.06,.36-F*.07,.12,.6,.001)),T("highpass",3600,2400,A+.06,.45,.32,.5,.002)):D==="crash"?(C("sine",120,24,A,1.4,.66,.5,.004),T("lowpass",3200,120,A,1.5,.85,.7,.006),T("bandpass",900,300,A+.2,1.1,.35,.6,.05)):D==="drop"?(C("sine",1250,560,A,.7,.08,.5,.02),N(A+.25,420,.03)):D==="full"?[24,28,31].forEach((I,F)=>C("sine",Pt(I+12),Pt(I+12),A+F*.05,.4,.06,.6,.004)):D==="cough"?(T("bandpass",520,260,A,.16,.42,.2,.01,1.6),T("bandpass",460,220,A+.2,.18,.36,.2,.01,1.6)):D==="win"?([0,4,7,12,16,19,24,28].forEach((I,F)=>C("triangle",Pt(I+12),Pt(I+12),A+F*.13,2.6,.11,1,.02)),[0,7,12,16].forEach(I=>C("sawtooth",Pt(I),Pt(I),A+1.1,3.6,.05,1,.35)),T("lowpass",200,3200,A,2.2,.26,.5,1.2)):([12,11,8,3,0].forEach((I,F)=>C("triangle",Pt(I),Pt(I-.4),A+F*.28,1.6,.13,.9,.03)),N(A+1.5,260,.05))}}}function jr(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function $r(n,e,t,i){const r=new Float32Array(n*n),s=jr(i);let o=.5,a=0,l=e;for(let c=0;c<t;c+=1){const f=new Float32Array(l*l);for(let d=0;d<f.length;d+=1)f[d]=s();const u=n/l;for(let d=0;d<n;d+=1){const m=d/u,p=Math.floor(m)%l,x=(p+1)%l;let v=m-Math.floor(m);v=v*v*(3-2*v);for(let h=0;h<n;h+=1){const g=h/u,y=Math.floor(g)%l,M=(y+1)%l;let E=g-Math.floor(g);E=E*E*(3-2*E);const w=f[p*l+y],_=f[p*l+M],S=f[x*l+y],C=f[x*l+M];r[d*n+h]+=o*(w+(_-w)*E+(S-w)*v+(w-_-S+C)*E*v)}}a+=o,o*=.5,l*=2}for(let c=0;c<r.length;c+=1)r[c]/=a;return r}function yn(n,e,t){const i=new N_(n);return e&&(i.wrapS=ka,i.wrapT=ka),t&&(i.colorSpace=$n),i.anisotropy=8,i.needsUpdate=!0,i}function Mn(n){return n.getContext("2d",{willReadFrequently:!0})}function im(n){const t=n.canvas2d(128,128),i=Mn(t),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.55)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.12)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),yn(t,!1,!0)}function a3(n,e){const i=n.canvas2d(256,256),r=Mn(i),s=r.createImageData(256,256),o=$r(256,3,5,e);for(let a=0;a<256;a+=1)for(let l=0;l<256;l+=1){const c=a*256+l,f=(l-256/2)/(256/2),u=(a-256/2)/(256/2),d=Math.max(0,1-Math.sqrt(f*f+u*u)),m=Math.max(0,o[c]-.3)*1.6*d*d;s.data[c*4]=255,s.data[c*4+1]=255,s.data[c*4+2]=255,s.data[c*4+3]=Math.min(255,m*255)}return r.putImageData(s,0,0),yn(i,!1,!0)}function iu(n,e,t,i=!0){const r=n.canvas2d(e,e),s=Mn(r),o=s.createImageData(e,e);for(let a=0;a<e*e;a+=1){const l=Math.max(0,Math.min(255,t[a]*255));o.data[a*4]=l,o.data[a*4+1]=l,o.data[a*4+2]=l,o.data[a*4+3]=255}return s.putImageData(o,0,0),yn(r,i,!1)}function Sg(n,e,t){const s=jr(t),o=n.canvas2d(1024,1024),a=Mn(o),l=n.canvas2d(1024,1024),c=Mn(l),f=n.canvas2d(1024,1024),u=Mn(f),d=n.canvas2d(1024/2,1024/2),m=Mn(d);if(m.scale(.5,.5),a.fillStyle=e===0?"#8d6d66":"#a8a397",a.fillRect(0,0,1024,1024),c.fillStyle="#9a9a9a",c.fillRect(0,0,1024,1024),u.fillStyle="#000000",u.fillRect(0,0,1024,1024),m.fillStyle="#e6e6e6",m.fillRect(0,0,1024,1024),e===0)for(let x=0;x<1024;x+=8){const v=x/8%2===0?0:8;for(let h=-8;h<1024;h+=16){const g=Math.floor(s()*46)-23;a.fillStyle=`rgb(${141+g}, ${102+g}, ${92+g})`,a.fillRect(h+v+1,x+1,14,6),c.fillStyle="#b4b4b4",c.fillRect(h+v+1,x+1,14,6)}}else for(let x=0;x<1024;x+=32)for(let v=0;v<1024;v+=64){const h=Math.floor(s()*26)-13;a.fillStyle=`rgb(${170+h}, ${165+h}, ${152+h})`,a.fillRect(v+1,x+1,62,30)}const p=["#ffc56e","#ffb14f","#ffd694","#ffe6bd","#9fd4ff","#ff9d5c"];for(let x=0;x<8;x+=1)for(let v=0;v<8;v+=1){const h=v*128,g=x*128,y=e===0?62:70,M=e===0?84:94,E=h+(128-y)/2,w=g+(e===0?22:12);a.fillStyle=e===0?"#c0b3a0":"#7a6748",a.fillRect(E-7,w-7,y+14,M+14),c.fillStyle="#d8d8d8",c.fillRect(E-7,w-7,y+14,M+14),a.fillStyle="#141c28",a.fillRect(E,w,y,M);const _=a.createLinearGradient(E,w,E+y,w+M);if(_.addColorStop(0,"rgba(120, 160, 205, 0.55)"),_.addColorStop(.45,"rgba(60, 88, 124, 0.25)"),_.addColorStop(1,"rgba(20, 30, 50, 0.1)"),a.fillStyle=_,a.fillRect(E,w,y,M),c.fillStyle="#303030",c.fillRect(E,w,y,M),m.fillStyle="#2c2c2c",m.fillRect(E,w,y,M),s()<.62){u.globalAlpha=.55+s()*.45,u.fillStyle=p[Math.floor(s()*p.length)],u.fillRect(E,w,y,M),u.globalAlpha=1;const C=u.createLinearGradient(0,w,0,w+M);C.addColorStop(0,"rgba(0, 0, 0, 0)"),C.addColorStop(1,"rgba(0, 0, 0, 0.5)"),u.fillStyle=C,u.fillRect(E,w,y,M),s()<.4&&(u.fillStyle="rgba(30, 10, 4, 0.75)",u.fillRect(E,w,y,M*(.2+s()*.35))),s()<.3&&(u.fillStyle="rgba(30, 10, 4, 0.6)",u.fillRect(E,w,y*.22,M),u.fillRect(E+y*.78,w,y*.22,M))}const S=e===0?"#d6ccba":"#5b4c36";for(const C of[a,u])C.fillStyle=C===a?S:"#000000",C.fillRect(E+y/2-2,w,4,M),C.fillRect(E,w+M*(e===0?.48:.3),y,4);a.fillStyle=e===0?"#cfc4b2":"#8d7a58",a.fillRect(E-11,w+M+5,y+22,8),c.fillStyle="#ffffff",c.fillRect(E-11,w+M+5,y+22,8);for(let C=0;C<4;C+=1)a.fillStyle=`rgba(18, 20, 28, ${.08+s()*.14})`,a.fillRect(E-8+s()*(y+12),w+M+13,2+s()*5,20+s()*30)}if(e===1)for(let x=0;x<=8;x+=1){const v=x*128-11,h=a.createLinearGradient(v,0,v+22,0);h.addColorStop(0,"#d8d2c2"),h.addColorStop(1,"#8f897c"),a.fillStyle=h,a.fillRect(v,0,22,1024),c.fillStyle="#ffffff",c.fillRect(v,0,22,1024)}return{map:yn(o,!0,!0),bump:yn(l,!0,!1),glow:yn(f,!0,!0),rough:yn(d,!0,!1)}}function l3(n,e){const i=$r(512,4,6,e),r=$r(512,128,2,e+3),s=$r(512,3,3,e+9),o=n.canvas2d(512,512),a=Mn(o),l=a.createImageData(512,512),c=new Float32Array(512*512),f=new Float32Array(512*512);for(let u=0;u<512;u+=1)for(let d=0;d<512;d+=1){const m=u*512+d,p=d%128<4||(u+Math.floor(d/128)%2*128)%256<4?1:0,x=Math.min(1,Math.max(0,(s[m]-.56)*9)),v=(.62+(i[m]-.5)*.7+(r[m]-.5)*.28)*(1-p*.35)*(1-x*.45);l.data[m*4]=Math.min(255,128*v),l.data[m*4+1]=Math.min(255,136*v),l.data[m*4+2]=Math.min(255,150*v),l.data[m*4+3]=255,c[m]=.45+((r[m]-.5)*.7+(i[m]-.5)*.3)*(1-x)+p*.3,f[m]=.95-x*.82}return a.putImageData(l,0,0),{map:yn(o,!0,!0),bump:iu(n,512,c),rough:iu(n,512,f)}}function Ru(n,e){const i=$r(256,3,6,e),r=n.canvas2d(256,256),s=Mn(r),o=s.createImageData(256,256),a=new Float32Array(256*256);for(let l=0;l<256;l+=1)for(let c=0;c<256;c+=1){const f=l*256+c,u=Math.min(1,Math.max(0,(i[f]-.6)*9)),d=205+(i[f]-.5)*110,m=l%64<2?.62:1;o.data[f*4]=Math.min(255,(d-u*50)*m),o.data[f*4+1]=Math.min(255,(d-u*95)*m),o.data[f*4+2]=Math.min(255,(d-u*125)*m),o.data[f*4+3]=255;const p=Math.hypot(c%32-16,l%64-9)<2.6?.4:0;a[f]=.4+(i[f]-.5)*.3+p-(l%64<2?.3:0)}return s.putImageData(o,0,0),{map:yn(r,!0,!0),bump:iu(n,256,a)}}function Cu(n,e){const i=$r(256,5,4,e),r=n.canvas2d(256,256),s=Mn(r),o=s.createImageData(256,256),a=new Float32Array(256*256);for(let l=0;l<256;l+=1)for(let c=0;c<256;c+=1){const f=l*256+c,u=.5+.25*Math.sin(c*Math.PI/4)+.25*Math.sin(l*Math.PI/4),d=170+i[f]*90+u*24;for(let m=0;m<3;m+=1)o.data[f*4+m]=Math.min(255,d);o.data[f*4+3]=255,a[f]=u*.6+i[f]*.4}return s.putImageData(o,0,0),{map:yn(r,!0,!0),bump:iu(n,256,a)}}function c3(n){const t=n.canvas2d(512,512),i=Mn(t);i.fillStyle="#f4e4c4",i.fillRect(0,0,512,512);for(let s=0;s<4;s+=1)i.fillStyle=s%2===0?"#ef6b46":"#f3b24d",i.fillRect(60+s*118,0,56,512);i.strokeStyle="rgba(70, 40, 30, 0.55)",i.lineWidth=3,i.setLineDash([9,7]);for(let s=0;s<5;s+=1)i.beginPath(),i.moveTo(56+s*118,0),i.lineTo(56+s*118,512),i.stroke();i.setLineDash([]);const r=$r(128,8,3,91);for(let s=0;s<128;s+=1)for(let o=0;o<128;o+=1)i.fillStyle=`rgba(60, 40, 40, ${(r[s*128+o]*.2).toFixed(3)})`,i.fillRect(o*4,s*4,4,4);return yn(t,!1,!0)}function u3(n){const e=n.canvas2d(512,256),t=Mn(e);for(let i=0;i<12;i+=1)t.fillStyle=i%2===0?"#ffffff":"#c9a7b4",t.fillRect(i*512/12,0,512/12+1,256);for(const i of[128,384]){t.strokeStyle="#3a1626",t.fillStyle="#3a1626",t.lineWidth=9,t.lineCap="round",t.beginPath(),t.arc(i,118,30,0,Math.PI),t.closePath(),t.fill();for(const r of[-1,1])t.beginPath(),t.arc(i+r*26,98,13,Math.PI+.2,-.2),t.stroke();t.fillStyle="#ff8f7a",t.beginPath(),t.arc(i,138,13,0,Math.PI*2),t.fill()}return yn(e,!0,!0)}const wg=6;function f3(n){const e=n.canvas2d(1024,1152),t=Mn(e);t.fillStyle="#000000",t.fillRect(0,0,1024,1152);const i=[["HOTEL ORLO","#ff7a59"],["VESPER ELECTRIC","#ffd27a"],["MOTH & SONS","#63e0d0"],["THE LARK","#ff9fbe"],["NIGHT FERRY","#8fc4ff"],["PELLA TEA","#ffc05c"]];return t.textAlign="center",t.textBaseline="middle",i.forEach(([r,s],o)=>{const a=o*192;t.strokeStyle=s,t.lineWidth=7,t.strokeRect(18,a+18,988,156),t.fillStyle=s,t.font="700 112px Georgia, serif",t.fillText(r,512,a+100,920)}),yn(e,!1,!0)}function h3(n,e){const i=n.canvas2d(512,512),r=Mn(i),s=n.canvas2d(512,512),o=Mn(s),a=$r(512,8,5,e),l=r.createImageData(512,512);for(let c=0;c<512*512;c+=1){const f=34+a[c]*44;l.data[c*4]=f,l.data[c*4+1]=f+4,l.data[c*4+2]=f+11,l.data[c*4+3]=255}r.putImageData(l,0,0),r.fillStyle="rgba(210, 205, 180, 0.7)";for(let c=0;c<8;c+=1)r.fillRect(c*64+12,509,34,3),r.fillRect(c*64+12,0,34,3),r.fillRect(0,c*64+12,3,34),r.fillRect(509,c*64+12,3,34);o.fillStyle="#000000",o.fillRect(0,0,512,512);for(const[c,f]of[[40,40],[256,34],[472,40],[34,256],[478,256],[40,472],[256,478],[472,472]]){const u=o.createRadialGradient(c,f,2,c,f,80);u.addColorStop(0,"rgba(255, 196, 116, 1)"),u.addColorStop(.4,"rgba(255, 150, 70, 0.4)"),u.addColorStop(1,"rgba(255, 120, 40, 0)"),o.fillStyle=u,o.fillRect(c-80,f-80,160,160)}return{map:yn(i,!0,!0),glow:yn(s,!0,!0)}}function Pu(n){const e=n.canvas2d(8,256),t=Mn(e),i=t.createLinearGradient(0,0,0,256);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.35,"rgba(255, 255, 255, 0.42)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,8,256),yn(e,!1,!0)}function d3(n){const e=n.canvas2d(512,512),t=Mn(e),i=t.createRadialGradient(256,256,40,256,256,256);i.addColorStop(0,"rgba(255, 214, 140, 0.55)"),i.addColorStop(.8,"rgba(255, 170, 90, 0.18)"),i.addColorStop(1,"rgba(255, 150, 70, 0)"),t.fillStyle=i,t.fillRect(0,0,512,512),t.fillStyle="#fff1cf",t.strokeStyle="#fff1cf",t.lineCap="round",t.beginPath(),t.arc(256,280,74,Math.PI,0),t.fill(),t.lineWidth=16;for(let r=0;r<7;r+=1){const s=Math.PI+r/6*Math.PI;t.beginPath(),t.moveTo(256+Math.cos(s)*100,280+Math.sin(s)*100),t.lineTo(256+Math.cos(s)*148,280+Math.sin(s)*148),t.stroke()}t.lineWidth=12;for(let r=0;r<3;r+=1){t.beginPath();for(let s=-110+r*22;s<=110-r*22;s+=5){const o=310+r*26+Math.sin(s*.1)*6;s===-110+r*22?t.moveTo(256+s,o):t.lineTo(256+s,o)}t.stroke()}return yn(e,!1,!0)}const Qo=1.25,p3=8,Xl=4.8,Eg=[16765503,16740241,6283440];class m3{constructor(e,t,i,r,s){this.plan=i,this.particles=r,this.all=[],this.matrix=new bt,this.turn=new is,this.scale=new G,this.at=new G,this.way=new G,this.up=new G(0,1,0),this.rand=jr(4711),this.fast=!1;const o=[],a=jr(99);for(const p of i.towers){if(p.row===0&&(p.col===3||p.col===2||p.col===4))continue;const x=i.towers.find(h=>h.row===p.row&&h.col===p.col+1),v=i.towers.find(h=>h.col===p.col&&h.row===p.row+1);for(const h of[x,v]){if(!h||a()>.3+p.district*.08)continue;const g=.5,y=Math.min(p.top,h.top)+1+a()*9,M=a()<.45?2:1;for(let E=0;E<M;E+=1){const w=(a()-.5)*12,_=h.x-p.x,S=h.z-p.z,C=p.x+_*g+(Math.abs(S)>Math.abs(_)?w:0),T=p.z+S*g+(Math.abs(_)>Math.abs(S)?w:0),N=p.top<h.top?p:h,k=new G(Math.max(N.x0,Math.min(N.x1,C)),N.top+.3,Math.max(N.z0,Math.min(N.z1,T)));o.push({x:C,y:y+E*3.2,z:T,tie:k})}}}const l=o.filter(p=>i.fuses.every(x=>!x.hung||Math.hypot(p.x-x.x,p.z-x.z)>8||Math.abs(p.y-x.y)>10));this.tied=l.length+i.fuses.filter(p=>p.hung).length*2;for(const p of l)this.all.push(this.make(p.x,p.y,p.z,p.tie,!1));i.fuses.forEach((p,x)=>{if(p.hung)for(const v of[-1,1]){const h=this.make(p.x+v*1.7,p.y+5.2+v*.7,p.z+v*.5,s[x],!1);h.fuse=x,this.all.push(h)}});for(let p=0;p<p3;p+=1)this.all.push(this.make(0,-50,0,new G(0,-50,0),!0));const c=this.all.length,f=Cu(e,63),u=u3(e),d=new Dt(Qo,22,16);this.shells=new If(d,new St({map:u,bumpMap:f.bump,bumpScale:.12,roughness:.22,metalness:0,emissive:16777215,emissiveMap:u,emissiveIntensity:.16}),c),this.knots=new If(new Ve(.16,.22,.62,10).translate(0,-Qo-.42,0),new St({color:12946237,bumpMap:f.bump,roughness:.35,metalness:.7}),c),this.strings=new If(new Ve(.025,.025,1,5).translate(0,.5,0),new St({color:14208952,map:f.map,roughness:.9}),c);const m=new qe;this.all.forEach((p,x)=>this.shells.setColorAt(x,m.setHex(p.loose?16734794:Eg[x%Eg.length])));for(const p of[this.shells,this.knots,this.strings])p.frustumCulled=!1,p.castShadow=p!==this.strings,t.add(p)}make(e,t,i,r,s){return{position:new G(e,t,i),home:new G(e,t,i),tie:r,loose:s,live:!s,grown:s?0:1,back:0,age:0,speed:0,phase:this.rand()*9,fuse:-1,freed:!1,close:99,rest:0}}get chasing(){let e=0;for(let t=this.tied;t<this.all.length;t+=1)this.all[t].live&&(e+=1);return e}nearest(e){let t=1/0;for(let i=this.tied;i<this.all.length;i+=1)this.all[i].live&&(t=Math.min(t,this.all[i].position.distanceTo(e)));return t}reset(){for(const e of this.all)e.live=!e.loose,e.grown=e.loose?0:1,e.back=0,e.position.copy(e.home),e.freed=!1,e.close=99,e.rest=0}holding(e){let t=0;for(const i of this.all)i.fuse===e&&i.live&&!i.freed&&(t+=1);return t}free(e){for(const t of this.all)t.fuse===e&&(t.freed=!0)}popNear(e,t){let i=0;for(const r of this.all)r.live&&r.grown>.4&&r.position.distanceTo(e)<t&&(this.pop(r),i+=1);return i}release(e,t,i,r=null){for(let s=this.tied;s<this.all.length;s+=1){const o=this.all[s];if(o.live)continue;const a=Math.random()*Math.PI*2;o.position.set(e.x+Math.cos(a)*30,e.y+6+Math.random()*6,e.z+Math.sin(a)*30),r&&o.position.set(r.x+Math.cos(a)*3,r.y-5,r.z+Math.sin(a)*3),o.live=!0,o.grown=0,o.age=0,o.speed=t,i.loosed();return}}hurry(e){for(let t=this.tied;t<this.all.length;t+=1)this.all[t].speed=Math.max(this.all[t].speed,e)}inSight(e,t,i,r){let s=null,o=r;for(const a of this.all){if(!a.live||a.grown<.5)continue;this.way.copy(a.position).sub(e);const l=this.way.dot(t);l<i||l>o||this.way.addScaledVector(t,-l).length()>Qo+.35+l*.012||this.plan.clear(e,a.position,!1)&&(s=a,o=l)}return s}pop(e){e.live=!1,e.back=40;const{x:t,y:i,z:r}=e.position,s=e.loose?[1.4,.4,.35]:[1.2,1,.4];this.particles.burst(t,i,r,26,9,.7,.28,s[0],s[1],s[2],-4);for(let o=0;o<26;o+=1){const a=Math.random()*Math.PI*2,l=Math.random()*1.6;this.particles.emit({x:t+Math.cos(a)*l,y:i+(Math.random()-.5)*2,z:r+Math.sin(a)*l,vx:Math.cos(a)*1.6,vy:.4,vz:Math.sin(a)*1.6,life:1.6+Math.random(),size:2.2,r:.1,g:.2,b:.12,lift:.2,drag:1})}}update(e,t,i,r){this.all.forEach((s,o)=>{if(!s.live){!s.loose&&s.fuse<0&&(s.back-=e,s.back<=0&&(!i||s.home.distanceTo(i)>45)&&(s.live=!0,s.grown=0,s.position.copy(s.home))),this.matrix.makeScale(0,0,0),this.shells.setMatrixAt(o,this.matrix),this.knots.setMatrixAt(o,this.matrix),this.strings.setMatrixAt(o,this.matrix);return}if(s.grown=Math.min(1,s.grown+e*1.4),s.freed)s.position.y+=e*7,s.position.y>s.home.y+70&&(s.live=!1);else if(s.loose){if(s.age+=e,i){this.way.copy(i).sub(s.position);const m=this.way.length();if(m>95||s.age>45){s.live=!1;return}this.way.multiplyScalar(s.speed*e/Math.max(.1,m)),this.at.copy(s.position).add(this.way),this.plan.floor(this.at.x,this.at.z,400,.9,0)>this.at.y-Qo-.1&&m>3&&this.at.set(s.position.x+this.way.x*.35,s.position.y+e*6,s.position.z+this.way.z*.35),s.position.copy(this.at)}s.position.y+=Math.sin(t*2+s.phase)*e*.5,Math.random()<e*7&&this.particles.emit({x:s.position.x,y:s.position.y-1.9,z:s.position.z,vx:0,vy:-.6,vz:0,life:1.4,size:.9,r:.09,g:.17,b:.1})}else s.position.x=s.home.x+Math.sin(t*.6+s.phase)*.7,s.position.y=s.home.y+Math.sin(t*.9+s.phase*2)*.55,s.position.z=s.home.z+Math.cos(t*.5+s.phase)*.7;const{x:a,y:l,z:c}=s.position,f=i?Math.atan2(i.x-a,i.z-c):t*.2+s.phase;this.turn.setFromAxisAngle(this.up,f);const u=1+Math.sin(t*3+s.phase)*.025;this.scale.set(s.grown*u,s.grown*1.12/u,s.grown*u),this.matrix.compose(s.position,this.turn,this.scale),this.shells.setMatrixAt(o,this.matrix),this.knots.setMatrixAt(o,this.matrix),this.at.set(a,l-1.9*s.grown,c),s.loose||s.freed?this.way.set(a+Math.sin(t*1.4+s.phase)*.5,l-5,c+Math.cos(t*1.2)*.5):this.way.copy(s.tie),this.way.sub(this.at);const d=Math.max(.1,this.way.length());if(this.turn.setFromUnitVectors(this.up,this.way.divideScalar(d)),this.matrix.compose(this.at,this.turn,this.scale.set(1,d,1)),this.strings.setMatrixAt(o,this.matrix),i&&r&&s.grown>.6){s.rest=Math.max(0,s.rest-e);const m=s.position.distanceTo(i);this.fast?m<Xl&&m<s.close?s.close=m:s.close<Xl&&m>s.close+.8&&(s.rest<=0&&(s.rest=6,r.skimmed(s,Math.max(0,Math.min(1,(Xl-s.close)/(Xl-1.9))))),s.close=99):s.close=99;const p=Math.max(0,Math.abs(l-i.y)-.6);Math.hypot(a-i.x,p,c-i.z)<Qo+.35&&(this.pop(s),r.touched(s))}}),this.shells.instanceMatrix.needsUpdate=!0,this.knots.instanceMatrix.needsUpdate=!0,this.strings.instanceMatrix.needsUpdate=!0}}function g3(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Yt;l.morphTargetsRelative=a;let c=0;for(let f=0;f<n.length;++f){const u=n[f];let d=0,m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(t){let f=0;const u=[];for(let d=0;d<n.length;++d){const m=n[d].index;for(let p=0;p<m.count;++p)u.push(m.getX(p)+f);f+=n[d].attributes.position.count}l.setIndex(u)}for(const f in s){const u=Tg(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<u;++d){const m=[];for(let x=0;x<o[f].length;++x)m.push(o[f][x][d]);const p=Tg(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}}return l}function Tg(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const o=new e(s),a=new Nn(o,t,i);let l=0;for(let c=0;c<n.length;++c){const f=n[c];if(f.isInterleavedBufferAttribute){const u=l/t;for(let d=0,m=f.count;d<m;d++)for(let p=0;p<t;p++){const x=f.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(f.array,l);l+=f.count*t}return r!==void 0&&(a.gpuType=r),a}const Yl=new qe,bg=new zi,Ag=new is,Rg=new G,Cg=new G,ql=new bt;class gt{constructor(){this.parts=[]}add(e,t,i={}){const r=e.index?e.toNonIndexed():e.clone();return ql.compose(Rg.set(i.x??0,i.y??0,i.z??0),Ag.setFromEuler(bg.set(i.rx??0,i.ry??0,i.rz??0)),Cg.set(i.sx??1,i.sy??1,i.sz??1)),r.applyMatrix4(ql),this.paint(r,t),this.parts.push(r),this}box(e,t,i,r,s,o,a,l=2,c=0){const f=new Nt(s,o,a).toNonIndexed(),u=f.getAttribute("uv"),d=f.getAttribute("normal");for(let m=0;m<u.count;m+=1){const p=Math.abs(d.getX(m)),x=Math.abs(d.getY(m)),v=p>.5?a:s,h=x>.5?a:o;u.setXY(m,u.getX(m)*v/l,u.getY(m)*h/l)}return ql.compose(Rg.set(t,i+o/2,r),Ag.setFromEuler(bg.set(0,c,0)),Cg.set(1,1,1)),f.applyMatrix4(ql),this.paint(f,e),this.parts.push(f),this}walls(e,t,i,r,s,o,a,l,c,f,u){const d=[],m=[],p=[],x=(h,g,y,M,E,w)=>{const _=Math.hypot(y-h,M-g),S=f,C=f+Math.max(1,Math.round(_/l*8))/8,T=u,N=u-(a-o)/c;d.push(h,o,g,y,o,M,y,a,M,h,o,g,y,a,M,h,a,g);for(let k=0;k<6;k+=1)m.push(E,0,w);p.push(S,N,C,N,C,T,S,N,C,T,S,T)};x(t,s,i,s,0,1),x(i,s,i,r,1,0),x(i,r,t,r,0,-1),x(t,r,t,s,-1,0);const v=new Yt;return v.setAttribute("position",new ot(d,3)),v.setAttribute("normal",new ot(m,3)),v.setAttribute("uv",new ot(p,2)),this.paint(v,e),this.parts.push(v),this}slab(e,t,i,r,s,o,a){const l=new Oi(i-t,s-r).rotateX(-Math.PI/2).translate((t+i)/2,o,(r+s)/2).toNonIndexed(),c=l.getAttribute("uv"),f=l.getAttribute("position");for(let u=0;u<c.count;u+=1)c.setXY(u,f.getX(u)/a,f.getZ(u)/a);return this.paint(l,e),this.parts.push(l),this}build(){const e=this.parts.length>0?g3(this.parts,!1):new Yt;for(const t of this.parts)t.dispose();return this.parts=[],e}paint(e,t){Yl.setHex(t);const i=e.getAttribute("position").count,r=new Float32Array(i*3);for(let s=0;s<i;s+=1)r[s*3]=Yl.r,r[s*3+1]=Yl.g,r[s*3+2]=Yl.b;e.setAttribute("color",new Nn(r,3))}}const Ai=7,Nr=15,kr=36,Jt=["Dockside","Copperworks","Crown Hill"],Pg=1.4,v3=[[0,3],[6,7],[0,11]],x3=[[2,2],[2,5],[4,6],[4,9],[2,10],[2,13]],Lg=[{district:0,hung:!0,col:3,row:1.5},{district:0,hung:!1,col:5,row:3},{district:0,hung:!0,col:2,row:3.5},{district:1,hung:!0,col:2,row:5},{district:1,hung:!1,col:3,row:8},{district:1,hung:!0,col:4.5,row:7},{district:1,hung:!1,col:5,row:5},{district:2,hung:!1,col:5,row:10},{district:2,hung:!0,col:4.5,row:12},{district:2,hung:!1,col:2,row:12},{district:2,hung:!0,col:2,row:10}],_3={tank:{w:3.4,d:3.4,h:6.4},cooler:{w:2.6,d:1.8,h:1.5},shed:{w:3.4,d:3,h:2.9},stack:{w:1.1,d:1.1,h:3.4},skylight:{w:3.6,d:2.4,h:1}},j_=n=>n<=4?0:n<=8?1:2,y3=n=>(n-(Ai-1)/2)*kr,aa=n=>((Nr-1)/2-n)*kr;function M3(n){const e=jr(n),t=[],i=[],r=[];for(let p=0;p<Nr;p+=1)for(let x=0;x<Ai;x+=1){const v=j_(p);let h="plain";p===0&&x===3&&(h="start"),p===Nr-1&&x===3&&(h="lamp"),v3.some(([I,F])=>I===x&&F===p)&&(h="generator"),x3.some(([I,F])=>I===x&&F===p)&&(h="vent");const g=y3(x)+(e()-.5)*3,y=aa(p)+(e()-.5)*3,M=h==="generator"||h==="lamp",E=M?26:21+e()*5,w=M?26:21+e()*5,_=[15,21,28][v],S=[27,31,34][v],C=e();let T=_+(C*.55+C*C*.45)*S;p===1&&x>=2&&x<=4&&(T=Math.min(T,22)),h==="start"&&(T=34),h==="generator"&&(T=[26,36,47][v]),h==="lamp"&&(T=62),h==="vent"&&(T=_+6);const N=Lg.findIndex(I=>!I.hung&&I.col===x&&I.row===p);N>=0&&(T=[25,36,45][v]),T=Math.round(T*2)/2;const k=h==="plain"&&e()<.42&&N<0,z={x0:g-E/2,x1:g+E/2,z0:y-w/2,z1:y+w/2},L=k?3.4:0,B={col:x,row:p,x:g,z:y,district:v,kind:h,x0:z.x0+L,x1:z.x1-L,z0:z.z0+L,z1:z.z1-L,top:T,shoulder:k?{...z,top:Math.round(T*(.62+e()*.16))}:null,style:e()<.5?0:1,seed:Math.floor(e()*1e6),props:[],fuse:N},O=[{x0:B.x0,x1:B.x1,z0:B.z0,z1:B.z1,y0:0,y1:T,prop:!1}];B.shoulder&&O.push({x0:z.x0,x1:z.x1,z0:z.z0,z1:z.z1,y0:0,y1:B.shoulder.top,prop:!1});const D=[[-.62,-.62],[.62,-.62],[-.62,.62],[.62,.62],[0,-.66],[.66,0]],P=h==="start"?2:h==="lamp"?0:h==="generator"?4:h==="vent"?3:2+Math.floor(e()*4),A=["tank","cooler","shed","stack","skylight","cooler"];for(let I=0;I<P;I+=1){const F=D.splice(Math.floor(e()*D.length),1)[0],q=h==="generator"?I%2===0?"cooler":"stack":A[Math.floor(e()*A.length)],ae=_3[q],X=(B.x0+B.x1)/2+F[0]*(B.x1-B.x0)/2,le=(B.z0+B.z1)/2+F[1]*(B.z1-B.z0)/2,pe=e()<.5,ce={x:(pe?ae.d:ae.w)/2,z:(pe?ae.w:ae.d)/2};B.props.push({kind:q,x:X,z:le,y:T,turn:pe?Math.PI/2:0,scale:1}),O.push({x0:X-ce.x,x1:X+ce.x,z0:le-ce.z,z1:le+ce.z,y0:T,y1:T+ae.h,prop:!0})}h==="generator"&&O.push({x0:g-2.3,x1:g+2.3,z0:y-1.5,z1:y+1.5,y0:T,y1:T+2.9,prop:!0}),h==="lamp"&&O.push({x0:g-1.7,x1:g+1.7,z0:y-1.7,z1:y+1.7,y0:T,y1:T+1.6,prop:!0}),t.push(B),i.push(O),r.push(...O)}const s=i.map((p,x)=>{const v=Math.floor(x/Ai),h=x%Ai,g=[];for(let y=v-1;y<=v+1;y+=1)for(let M=h-1;M<=h+1;M+=1)y>=0&&y<Nr&&M>=0&&M<Ai&&g.push(...i[y*Ai+M]);return g}),o=(p,x)=>{const v=Math.max(0,Math.min(Ai-1,Math.round(p/kr+(Ai-1)/2))),h=Math.max(0,Math.min(Nr-1,Math.round((Nr-1)/2-x/kr)));return s[h*Ai+v]},a=(p,x,v,h,g=0)=>{let y=v,M=null,E=0;const w=1/(Math.abs(x.x)<1e-6?1e-6:x.x),_=1/(Math.abs(x.y)<1e-6?1e-6:x.y),S=1/(Math.abs(x.z)<1e-6?1e-6:x.z);for(const C of r){if(C.prop&&!h)continue;const T=(C.x0-p.x)*w,N=(C.x1-p.x)*w,k=(C.y0-p.y)*_,z=(C.y1-p.y)*_,L=(C.z0-p.z)*S,B=(C.z1-p.z)*S,O=Math.min(T,N),D=Math.min(k,z),P=Math.min(L,B),A=Math.max(O,D,P);Math.min(Math.max(T,N),Math.max(k,z),Math.max(L,B))<A||A<g||A>=y||(y=A,M=C,E=A===O?0:A===D?1:2)}return M?{distance:y,box:M,nx:E===0?-Math.sign(x.x):0,ny:E===1?-Math.sign(x.y):0,nz:E===2?-Math.sign(x.z):0}:null},l=new G,c=(p,x,v)=>{l.copy(x).sub(p);const h=l.length();return h<.01?!0:(l.divideScalar(h),a(p,l,h-.35,v)===null)},f=(p,x,v,h,g)=>{let y=-1;for(const M of o(p,x))M.y1>v+g||M.y1<=y||p<M.x0-h||p>M.x1+h||x<M.z0-h||x>M.z1+h||(y=M.y1);return y},u=p=>t.filter(x=>x.kind===p),d=(p,x)=>t[x*Ai+p],m=Lg.map(p=>{if(Number.isInteger(p.col)&&Number.isInteger(p.row)){const h=d(p.col,p.row);return{district:p.district,hung:p.hung,x:h.x,y:h.top+(p.hung?13:3),z:h.z}}const x=d(Math.floor(p.col),Math.floor(p.row)),v=d(Math.ceil(p.col),Math.ceil(p.row));return{district:p.district,hung:!0,x:(x.x+v.x)/2,y:Math.max(27,Math.min(x.top,v.top)+5),z:(x.z+v.z)/2}});return{towers:t,fuses:m,start:u("start")[0],generators:u("generator"),lamp:u("lamp")[0],vents:u("vent"),near:o,ray:a,clear:c,floor:f}}function oo(n,e,t,i,r){let s=!1;for(const o of n.near(e.x,e.z)){if(e.y>=o.y1-.02||e.y+i<=o.y0)continue;const a=Math.max(o.x0,Math.min(o.x1,e.x)),l=Math.max(o.z0,Math.min(o.z1,e.z)),c=e.x-a,f=e.z-l,u=Math.hypot(c,f);if(u>=t)continue;if(o.y1-e.y<=r){e.y=o.y1;continue}if(s=!0,u>1e-4){e.x=a+c/u*t,e.z=l+f/u*t;continue}const d=e.x-o.x0,m=o.x1-e.x,p=e.z-o.z0,x=o.z1-e.z,v=Math.min(d,m,p,x);v===d?e.x=o.x0-t:v===m?e.x=o.x1+t:v===p?e.z=o.z0-t:e.z=o.z1+t}return s}const S3=62,w3=620;function $l(n,e,t){n.onBeforeCompile=i=>{i.uniforms.uGen=e.uGen,i.uniforms.uWave=e.uWave,i.uniforms.uTime=e.uTime,i.vertexShader=`varying vec3 vCity;
${i.vertexShader}`.replace("#include <fog_vertex>",`#include <fog_vertex>
  vCity = (modelMatrix * vec4(transformed, 1.0)).xyz;`);const r=t?`vec2 pane = floor(vEmissiveMapUv * 8.0);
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
  }`)},n.customProgramCacheKey=()=>t?"powered-windows":"powered-plain"}const Ff=[[12159608,10255732,9211799,11113852],[11187384,12759439,9412774,11898228],[13222580,10726845,12101518,10135458]],Kl=5661551,Ig=12170148;function E3(n,e,t){for(const i of t.props){const{x:r,z:s,y:o,turn:a}=i;if(i.kind==="tank"){for(const l of[-1,1])for(const c of[-1,1])n.box(4866104,r+l*1.15,o,s+c*1.15,.22,2.4,.22,1);n.box(4866104,r,o+2.2,s,3,.25,3,1),n.add(new Ve(1.55,1.65,3,16),10120008,{x:r,y:o+3.9,z:s});for(const l of[2.9,3.9,4.9])n.add(new Ve(1.67,1.67,.1,16),3817286,{x:r,y:o+l,z:s});n.add(new Jr(1.85,1.1,16),4148055,{x:r,y:o+5.95,z:s})}else if(i.kind==="cooler")n.box(9148317,r,o,s,2.6,1.3,1.8,1.4,a),n.add(new Ve(.7,.7,.2,14),3752524,{x:r,y:o+1.4,z:s}),n.add(new pn(.7,.07,6,16),13025456,{x:r,y:o+1.5,z:s,rx:Math.PI/2});else if(i.kind==="shed"){n.box(8346188,r,o,s,3.4,2.6,3,1.6,a),n.box(4148055,r,o+2.6,s,3.8,.28,3.4,1.6,a);const l=Math.sin(a),c=Math.cos(a);n.box(2898498,r+l*1.52,o,s+c*1.52,a?.12:1.1,2,a?1.1:.12,2),e.box(16760938,r+l*1.62,o+2.12,s+c*1.62,.26,.26,.26,1)}else if(i.kind==="stack")n.add(new Ve(.42,.5,3,12),10510149,{x:r,y:o+1.5,z:s}),n.add(new Jr(.78,.5,12),3752524,{x:r,y:o+3.35,z:s}),n.box(5851199,r,o,s,1.1,.5,1.1,1);else{n.box(5069411,r,o,s,3.6,.55,2.4,1.5,a);for(const l of[-1,1])e.add(new Nt(3.3,.06,1.2),16758629,{x:r+Math.sin(a)*l*.53,y:o+.78,z:s+Math.cos(a)*l*.53,ry:a,rx:a?0:l*.4,rz:a?-l*.4:0})}}}function T3(n,e,t){const i=jr(808),r=[Sg(n,0,5),Sg(n,1,17)],s=l3(n,31),o=Ru(n,47),a=h3(n,53);for(const v of[a.map,a.glow])v.offset.set(.5,.5);const l=f3(n),c=t.generators.map(v=>({uGen:{value:new Xe(v.x,v.z)},uWave:{value:0},uTime:{value:0}})),f=Jt.map(()=>0),u=Jt.map(()=>!1),d=new St({map:s.map,bumpMap:s.bump,bumpScale:1.6,roughnessMap:s.rough,roughness:1,vertexColors:!0}),m=new St({map:o.map,bumpMap:o.bump,bumpScale:.8,roughness:.58,metalness:.25,vertexColors:!0}),p=(v,h,g)=>{if(!v.getAttribute("position"))return;const y=new $e(v,h);y.castShadow=g,y.receiveShadow=!0,y.matrixAutoUpdate=!1,e.add(y)};Jt.forEach((v,h)=>{const g=c[h],y=[new gt,new gt],M=new gt,E=new gt,w=new gt,_=new gt;let S=0;const C=(P,A,I,F,q)=>{const ae=(P+A)/2,X=(I+F)/2,le=A-P,pe=F-I;for(const ce of[-1,1])E.box(Ig,ae,q-.5,X+ce*(pe/2+.05),le+.9,.78,.8,1.6),E.box(Ig,ae+ce*(le/2+.05),q-.5,X,.8,.78,pe-.7,1.6),E.box(8222312,ae,q-1.5,X+ce*(pe/2+.05),le+.5,.35,.5,1.6),E.box(8222312,ae+ce*(le/2+.05),q-1.5,X,.5,.35,pe-.4,1.6)};for(const P of t.towers){if(P.district!==h)continue;const A=Ff[h],I=A[P.seed%A.length],F=P.seed%8/8,q=Math.floor(P.seed/8)%8/8,{x0:ae,x1:X,z0:le,z1:pe,top:ce}=P,de=P.shoulder?P.shoulder.top:0;if(y[P.style].walls(I,ae,X,le,pe,de,ce,25.6,28.8,F,q),M.slab(14212068,ae,X,le,pe,ce,9),C(ae,X,le,pe,ce),P.shoulder){const ge=P.shoulder;y[P.style].walls(I,ge.x0,ge.x1,ge.z0,ge.z1,0,ge.top,25.6,28.8,F,q),M.slab(12896466,ge.x0,ge.x1,ge.z0,ge.z1,ge.top,9),C(ge.x0,ge.x1,ge.z0,ge.z1,ge.top)}if(E3(E,w,P),P.seed%3!==0){const ge=P.seed%2===0;for(let Je=0;Je<=8;Je+=1){const Me=Je/8,ve=2.3-Math.sin(Me*Math.PI)*.8,xe=ge?ae+.5+(X-ae-1)*Me:ae+.5,Pe=ge?pe-.5:le+.5+(pe-le-1)*Me;w.add(new nu(.17),16764807,{x:xe,y:ce+ve,z:Pe}),(Je===0||Je===8)&&E.add(new Ve(.05,.07,2.5,6),Kl,{x:xe,y:ce+1.25,z:Pe})}}if(P.kind==="plain"&&S<5&&P.col>=1&&P.col<=5&&i()<.45){const ge=(S+h*2)%wg;S+=1;const Je=new Oi(13,2.44),Me=Je.getAttribute("uv");for(let ve=0;ve<Me.count;ve+=1)Me.setY(ve,1-(ge+1-Me.getY(ve))/wg);_.add(Je,16777215,{x:P.x,y:ce+4.4,z:le+1.2}),E.box(2107182,P.x,ce+3.1,le+1.05,13.3,2.7,.16,2);for(const ve of[-5,0,5])E.box(Kl,P.x+ve,ce,le+.95,.18,4,.18,1)}if(P.kind==="plain"&&P.seed%5===0){E.add(new Ve(.05,.16,9,6),Kl,{x:X-2,y:ce+4.5,z:le+2});for(const ge of[4,6,7.6])E.box(Kl,X-2,ce+ge,le+2,1.6-ge*.12,.06,.06,1);w.add(new nu(.24),16734780,{x:X-2,y:ce+9.1,z:le+2})}}for(let P=0;P<34;P+=1){const I=(P%2===0?-1:1)*(178+i()*250),F=aa([2,6,11.5][h])+(i()-.5)*230,q=20+i()*26,ae=14+i()*(34+h*16),X=i()<.5?0:1;y[X].walls(Ff[h][P%4],I-q/2,I+q/2,F-q/2,F+q/2,0,ae,25.6,28.8,P%8/8,P%5/8),M.slab(10133420,I-q/2,I+q/2,F-q/2,F+q/2,ae,9)}if(h===2)for(let P=0;P<24;P+=1){const A=(P-11.5)*34,I=aa(Nr-1)-95-i()*160,F=20+i()*14,q=30+i()*60;y[P%2].walls(Ff[2][P%4],A-F/2,A+F/2,I-F/2,I+F/2,0,q,25.6,28.8,P%8/8,P%5/8),M.slab(10133420,A-F/2,A+F/2,I-F/2,I+F/2,q,9)}r.forEach((P,A)=>{const I=new St({map:P.map,bumpMap:P.bump,bumpScale:2.4,roughnessMap:P.rough,roughness:1,metalness:.05,emissive:16777215,emissiveMap:P.glow,emissiveIntensity:1.35,vertexColors:!0});$l(I,g,!0),p(y[A].build(),I,!0)}),p(M.build(),d,!0),p(E.build(),m,!0);const T=new St({color:9075302,map:o.map,roughness:.25,emissive:16757854,emissiveIntensity:3.2,vertexColors:!0});$l(T,g,!1),p(w.build(),T,!1);const N=new St({color:10134700,map:l,bumpMap:o.bump,bumpScale:.3,roughness:.5,emissive:16777215,emissiveMap:l,emissiveIntensity:2.1,vertexColors:!0});$l(N,g,!1),p(_.build(),N,!1);const k=Array.from({length:Nr},(P,A)=>A).filter(P=>j_(P)===h),z=aa(k[0])+kr/2,L=aa(k[k.length-1])-kr/2,B=new gt,O=(Ai/2+1)*kr;B.slab(16777215,-O,O,L,z,0,kr);const D=new St({map:a.map,bumpMap:s.bump,bumpScale:.6,roughness:.55,emissive:16777215,emissiveMap:a.glow,emissiveIntensity:1.5,vertexColors:!0});$l(D,g,!1),p(B.build(),D,!1)});const x=new $e(new Ps(1100,48).rotateX(-Math.PI/2),new St({color:1780796,bumpMap:s.bump,bumpScale:.5,roughness:.22,metalness:.1}));return x.position.y=-.4,e.add(x),{lit:f,power(v){u[v]=!0},reset(){c.forEach((v,h)=>{v.uWave.value=0,f[h]=0,u[h]=!1})},update(v,h){c.forEach((g,y)=>{g.uTime.value=h,u[y]&&(g.uWave.value=Math.min(w3,g.uWave.value+v*S3*(1+g.uWave.value/160))),f[y]=Math.min(1,g.uWave.value/180)})}}}const b3={jump:"tap Jump",primary:"tap Hook",secondary:"tap Flash",use:"hold Crank",dash:"tap Dash"},A3={jump:"press A",primary:"pull the right trigger",secondary:"pull the left trigger",use:"hold X",dash:"press B"},R3={jump:"press Space",primary:"click or press F",secondary:"right-click or press G",use:"hold E",dash:"press Shift"};class C3{constructor(e){this.kit=e,this.device="keyboard",this.queue=[],this.left=0,this.told=new Set}reset(){this.queue.length=0,this.left=0,this.told.clear()}how(e){return this.device==="touch"?b3[e]:this.device==="gamepad"?A3[e]:R3[e]}How(e){const t=this.how(e);return t.charAt(0).toUpperCase()+t.slice(1)}say(e,t=5){this.queue.length>1&&this.queue.shift(),this.queue.push({text:e,seconds:t})}now(e,t=5){this.queue.length=0,this.left=t,this.kit.hud.say(e,t)}once(e,t,i=6,r=!1){return this.told.has(e)?!1:(this.told.add(e),r?this.now(t,i):this.say(t,i),!0)}update(e){if(this.left-=e,this.left>0)return;const t=this.queue.shift();t&&(this.left=t.seconds+.25,this.kit.hud.say(t.text,t.seconds))}}const zf=new G;function e1(n,e,t,i,r,s){zf.copy(t).sub(n);const o=zf.dot(e);return o<r||o>s||zf.addScaledVector(e,-o).length()>i+o*.012?1/0:o}const P3=21,L3=.55,I3=2,D3=10,N3=6,U3=4,F3=14,z3=13;class O3{constructor(e,t,i,r){this.plan=i,this.particles=r,this.hands=[],this.cans=[],this.waves=[],this.beats=1,this.turnIn=0,this.lights=[],this.rand=jr(2024),this.way=new G,this.eye=new G,this.chest=new G,this.order=[];const s=Cu(e,77),o=new St({map:s.map,bumpMap:s.bump,bumpScale:.8,roughness:.72,metalness:.12,vertexColors:!0}),a=new St({color:10481856,roughness:.15,emissive:6942888,emissiveIntensity:1.7,bumpMap:s.bump,bumpScale:.05}),l=9060178,c=new gt().add(new gi(.34,.5,6,14),l,{y:1.22,sz:.86}).add(new Ve(.36,.5,.55,14,1),l,{y:.84,sz:.86}).add(new pn(.36,.05,6,18),2894387,{y:1.04,rx:Math.PI/2,sy:.86});for(let T=0;T<4;T+=1)c.add(new pn(.345,.028,5,18),14858074,{y:1.18+T*.13,rx:Math.PI/2,sy:.87});c.add(new Dt(.25,18,14),12157496,{y:1.86}).add(new pn(.14,.035,8,18),15321479,{y:1.88,z:.2}).add(new Ve(.09,.11,.16,12),3752524,{y:1.72,z:.26,rx:Math.PI/2}).add(new Ve(.42,.42,.05,20),2894387,{y:2.04}).add(new Ve(.24,.27,.26,18),2894387,{y:2.18}).add(new Ve(.275,.275,.07,18),14858074,{y:2.1}).add(new Ve(.13,.13,.6,12),13059132,{x:.16,y:1.3,z:-.36}).add(new Ve(.13,.13,.6,12),13059132,{x:-.16,y:1.3,z:-.36});const f=c.build(),u=new gt().add(new gi(.13,.46,4,10),3881543,{y:-.34}).add(new Nt(.22,.15,.38),2170662,{y:-.68,z:.06}).build(),d=new gt().add(new gi(.105,.46,4,10),l,{y:-.28}).add(new Dt(.12,10,8),14858074,{y:-.6}).build(),m=new gt().add(new Ve(.05,.05,.4,10),2894387,{y:-.62,z:.2,rx:Math.PI/2}).add(new Ve(.11,.06,.14,12),14858074,{y:-.62,z:.44,rx:Math.PI/2}).build(),p=new Ps(.125,18),x=new Jr(Math.tan(.3)*15,15,22,1,!0).translate(0,-7.5,0).rotateX(-Math.PI/2),v=new En({map:Pu(e),color:16766346,transparent:!0,opacity:.1,blending:Hn,depthWrite:!1}),h=3099256,g=new gt().add(new gi(.44,.52,6,16),h,{y:1.4,sz:.9}).add(new Ve(.46,.56,.6,16),h,{y:.98,sz:.9}).add(new pn(.48,.06,6,20),15786692,{y:1.12,rx:Math.PI/2,sy:.9}).add(new Nt(.13,.95,.06),15786692,{y:1.5,z:-.42,rz:.55}).add(new Nt(.13,.95,.06),15786692,{y:1.5,z:-.42,rz:-.55}).add(new Dt(.28,18,14),9278620,{y:2.16}).add(new Ve(.1,.13,.2,12),3752524,{y:2.02,z:.28,rx:Math.PI/2}).add(new Ve(.34,.29,.44,18),15786692,{y:2.56}).add(new Ve(.36,.36,.07,18),14858074,{y:2.36}).add(new Jr(.13,.62,10),13059132,{y:3.06}).add(new Ve(.72,.72,.56,28),13059132,{y:1.36,z:.78,rx:Math.PI/2}).add(new Ve(.66,.66,.6,28),15984847,{y:1.36,z:.78,rx:Math.PI/2}).add(new pn(.72,.055,8,28),14858074,{y:1.36,z:1.07}).add(new pn(.72,.055,8,28),14858074,{y:1.36,z:.5}).add(new Ve(.28,.28,.62,20),3099256,{y:1.36,z:.78,rx:Math.PI/2});for(let T=0;T<8;T+=1)g.add(new Nt(.05,.05,.54),14858074,{x:Math.cos(T/8*Math.PI*2)*.74,y:1.36+Math.sin(T/8*Math.PI*2)*.74,z:.78});const y=g.build(),M=new gt().add(new gi(.14,.42,4,10),h,{y:-.28}).add(new Dt(.15,10,8),15786692,{y:-.6}).add(new Ve(.035,.035,.75,8),9068339,{y:-.7,z:.34,rx:Math.PI/2}).add(new Dt(.17,14,10),15984847,{y:-.7,z:.76}).build(),E=new gt().add(new Dt(1.15,20,14),16777215,{y:5.2,sy:1.15}).add(new Ve(.16,.24,.4,10),14858074,{y:3.8}).add(new Ve(.02,.02,1.6,5),14208952,{y:2.9}).build(),w=new St({color:16738904,map:s.map,bumpMap:s.bump,bumpScale:.12,roughness:.25,emissive:9051156,emissiveIntensity:.7,vertexColors:!0}),_=[];for(const T of i.towers){let N=0;T.kind==="generator"?N=2+(T.district>0?1:0):T.kind==="lamp"?N=2:T.kind==="plain"&&T.row>0&&this.rand()<.16+T.district*.05&&(N=1);for(let k=0;k<N;k+=1)_.push({tower:T,drummer:!1,spare:!1});(T.fuse>=0||T.kind==="lamp")&&_.push({tower:T,drummer:!0,spare:!1})}for(let T=0;T<N3;T+=1)_.push({tower:i.start,drummer:!1,spare:!0});for(const{tower:T,drummer:N,spare:k}of _){const z=new on;z.name=N?"drummer":"guard";const L=new $e(N?y:f,o),B=new $e(p,a);B.position.set(0,N?2.2:1.88,N?.27:.235);const O=[-1,1].map(I=>{const F=new $e(u,o);return F.position.set(I*(N?.24:.17),.76,0),N&&F.scale.set(1.35,1,1.35),F}),D=[-1,1].map(I=>{const F=new on;return F.position.set(I*(N?.56:.42),N?1.76:1.52,0),F.add(new $e(N?M:d,o)),I<0&&!N&&F.add(new $e(m,o)),F}),P=new $e(x,v);P.position.set(-.42,1,.6),P.renderOrder=4,z.add(L,B,...O,...D,P),N&&(P.scale.setScalar(0),z.scale.setScalar(1.12));let A=null;k&&(A=new $e(E,w),z.add(A)),z.traverse(I=>{I instanceof $e&&I!==P&&I!==B&&(I.castShadow=!0,I.receiveShadow=!0)}),t.add(z),this.hands.push({drummer:N,spare:k,lift:A,dazed:0,fuse:N?T.fuse:-1,beats:0,chest:new G,tower:T,group:z,body:L,legs:O,arms:D,cone:P,position:new G,facing:0,mood:"patrol",clock:0,rest:0,goal:new G,stride:0,seen:0,fall:new G,struck:!1})}const S=new gt().add(new Ve(.17,.17,.42,12),13059132).add(new Ve(.175,.175,.08,12),15784360).add(new Ve(.07,.07,.12,8),12157496,{y:.26}).build();for(let T=0;T<D3;T+=1){const N=new $e(S,o);N.castShadow=!0,N.visible=!1,t.add(N),this.cans.push({mesh:N,velocity:new G,live:!1,age:0})}const C=new Tu(.86,1,56).rotateX(-Math.PI/2);for(let T=0;T<U3;T+=1){const N=new En({color:16752752,transparent:!0,opacity:0,blending:Hn,depthWrite:!1,side:Bn,fog:!1}),k=new $e(C,N);k.visible=!1,k.renderOrder=5,t.add(k),this.waves.push({mesh:k,material:N,live:!1,radius:0,y:0,struck:!1})}for(let T=0;T<I3;T+=1){const N=new G_(16765066,0,26,.36,.6,1.4);t.add(N,N.target),this.lights.push(N)}this.reset()}reset(){this.rand=jr(2024),this.hands.forEach((e,t)=>{const{tower:i}=e;this.pick(e),e.position.copy(e.goal),i.kind==="generator"&&e.position.set(i.x+(t%2===0?7:-7),i.top,i.z+(t%3===0?5:-5)),oo(this.plan,e.position,.5,1.8,0),this.pick(e),e.facing=this.rand()*Math.PI*2,e.mood="patrol",e.clock=0,e.rest=0,e.seen=0,e.group.rotation.set(0,0,0),e.group.visible=!e.spare,e.dazed=0,e.fuse=e.drummer?i.fuse:-1,e.spare&&(e.mood="away"),e.drummer&&(e.position.set(i.x,i.top,i.z-(i.fuse>=0?0:6)),oo(this.plan,e.position,.6,1.8,0))});for(const e of this.waves)e.live=!1,e.mesh.visible=!1;for(const e of this.cans)e.live=!1,e.mesh.visible=!1}carrier(e){for(const t of this.hands)if(t.fuse===e&&t.mood!=="down")return t.position;return null}drop(e,t,i){let r=t;for(const s of this.hands){if(r<=0)break;if(!s.spare||s.mood!=="away"&&s.mood!=="down")continue;const o=Math.atan2(i.x-e.x,i.z-e.z)+Math.PI+(r-(t+1)/2)*1.1;s.tower=e,s.position.set(e.x+Math.sin(o)*8.5,e.top+20+r*3,e.z+Math.cos(o)*8.5),s.mood="descend",s.clock=0,s.rest=0,s.dazed=0,s.facing=o+Math.PI,s.fall.set(0,0,0),r-=1}return t-r}inSight(e,t,i,r){let s=null;for(const o of this.hands){if(o.mood!=="descend")continue;o.chest.set(o.position.x,o.position.y+4,o.position.z);const a=e1(e,t,o.chest,2,i,r);a<(s?s.distance:1/0)&&(s={hand:o,distance:a})}return s}dazzle(e,t,i){let r=0;for(const s of this.hands)s.mood==="down"||s.mood==="away"||s.position.distanceTo(e)>t||(s.dazed=i,r+=1);return r}blast(e,t,i){for(const r of this.hands)r.mood!=="down"&&r.mood!=="away"&&r.position.distanceTo(e)<t&&this.fell(r,e,"blast",i)}shoot(e,t){this.fell(e,e.position,"shot",t)}fell(e,t,i,r){const s=e.mood==="descend";e.mood="down",e.clock=0,e.dazed=0,e.fall.set(e.position.x-t.x,0,e.position.z-t.z),e.fall.lengthSq()<.01&&e.fall.set(Math.sin(e.facing),0,Math.cos(e.facing)),e.fall.normalize().multiplyScalar(s?1:e.drummer?6:9),e.facing=Math.atan2(-e.fall.x,-e.fall.z),r.downed(e,i),e.fuse=-1}stir(e){for(const t of this.hands)t.mood==="patrol"&&t.position.distanceTo(e)<22&&(t.mood="chase",t.clock=0,t.rest=.8,t.goal.copy(e))}alarm(e,t){for(const i of this.hands)i.tower===e&&(i.mood==="patrol"||i.mood==="search")&&(i.mood="chase",i.clock=0,i.rest=.6,i.goal.copy(t))}pick(e){const{tower:t}=e;e.goal.set(t.x0+2.2+this.rand()*(t.x1-t.x0-4.4),t.top,t.z0+2.2+this.rand()*(t.z1-t.z0-4.4))}sees(e,t){this.way.copy(t.position).sub(e.position);const i=Math.hypot(this.way.x,this.way.z);if(e.drummer)return i<z3&&Math.abs(this.way.y)<3;if(i>P3||this.way.y>9||this.way.y<-2.5)return!1;let r=Math.atan2(this.way.x,this.way.z)-e.facing;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return Math.abs(r)>L3&&i>3.2?!1:(this.eye.set(e.position.x,e.position.y+1.9,e.position.z),this.chest.set(t.position.x,t.position.y+1.2,t.position.z),this.plan.clear(this.eye,this.chest,!0))}walk(e,t,i){this.way.copy(e.goal).sub(e.position);const r=Math.hypot(this.way.x,this.way.z);if(r<.5)return!0;const s=e.position.x,o=e.position.z;e.position.x+=this.way.x/r*t*i,e.position.z+=this.way.z/r*t*i;const{tower:a}=e;e.position.x=Math.max(a.x0+.8,Math.min(a.x1-.8,e.position.x)),e.position.z=Math.max(a.z0+.8,Math.min(a.z1-.8,e.position.z));const l=oo(this.plan,e.position,.5,1.8,0);return e.position.y=a.top,this.face(e,Math.atan2(this.way.x,this.way.z),i*5),e.stride+=i*t*2.6,l&&Math.hypot(e.position.x-s,e.position.z-o)<t*i*.4}face(e,t,i){let r=t-e.facing;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;e.facing+=r*Math.min(1,i)}beat(e){const t=this.waves.find(i=>!i.live);t&&(t.live=!0,t.struck=!1,t.radius=1,t.y=e.tower.top,t.mesh.visible=!0,t.mesh.position.set(e.position.x,e.tower.top+.16,e.position.z))}hurl(e,t){const i=this.cans.find(s=>!s.live);if(!i)return;i.live=!0,i.age=0,i.mesh.visible=!0,i.mesh.position.set(e.position.x+Math.sin(e.facing)*.5,e.position.y+2,e.position.z+Math.cos(e.facing)*.5),this.way.copy(t.position).sub(i.mesh.position);const r=Math.max(.45,Math.hypot(this.way.x,this.way.z)/15);i.velocity.set(this.way.x/r+t.velocity.x*.45,(this.way.y+.9)/r+.5*14*r,this.way.z/r+t.velocity.z*.45)}update(e,t,i,r,s,o){this.turnIn=Math.max(0,this.turnIn-e);for(const a of this.hands){if(a.mood==="away"){a.group.visible=!1;continue}const l=Math.hypot(a.position.x-r.x,a.position.z-r.z);if(a.group.visible=l<150,a.lift&&(a.lift.visible=a.mood==="descend"),a.mood==="down"){a.clock+=e;const p=Math.min(1,a.clock*3);a.group.rotation.set(-p*1.5,a.facing,0,"YXZ"),a.position.addScaledVector(a.fall,e*Math.max(0,1-a.clock*2)),a.position.y=Math.max(a.tower.top,a.position.y-e*(6+a.clock*22)),a.position.x=Math.max(a.tower.x0+1,Math.min(a.tower.x1-1,a.position.x)),a.position.z=Math.max(a.tower.z0+1,Math.min(a.tower.z1-1,a.position.z)),a.group.position.set(a.position.x,a.position.y+p*.25,a.position.z),a.cone.visible=!1,a.clock>7&&(a.group.visible=!1),a.group.position.distanceTo(r)<2.6&&(a.group.visible=!1);continue}if(a.group.visible&&Math.hypot(l,a.position.y+1.3-r.y)<1.7&&(a.group.visible=!1),a.mood==="descend"){a.position.y-=e*5.2*s,a.cone.visible=!1,i&&this.face(a,Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z),e*3),a.position.y<=a.tower.top&&(a.position.y=a.tower.top,oo(this.plan,a.position,.5,1.8,0),a.position.y=a.tower.top,a.mood="chase",a.clock=0,a.rest=.7,i&&a.goal.copy(i.position)),a.group.position.copy(a.position),a.group.rotation.set(0,a.facing,Math.sin(t*1.9+a.position.x)*.1,"YXZ"),a.legs[0].rotation.x=-.5+Math.sin(t*5)*.2,a.legs[1].rotation.x=.3-Math.sin(t*5)*.2,a.arms[0].rotation.x=-2.9,a.arms[1].rotation.x=-2.9;continue}if(l>150)continue;a.cone.visible=!0,a.clock+=e,a.rest=Math.max(0,a.rest-e);let c=0,f=0;const u=i?a.position.distanceTo(i.position):1/0,d=i?this.sees(a,i):!1;if(i&&u<(a.drummer?2.3:1.95)&&(i.dashing||i.dropping||i.arriving||i.diving||a.dazed>0)){let p=Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z)-a.facing;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;const x=i.dropping||i.arriving;if(a.drummer&&a.dazed<=0&&!x&&Math.abs(p)<1.2)i.dashing=!1,a.rest=Math.max(a.rest,.5),this.way.set(a.position.x+Math.sin(a.facing)*.9,a.position.y+1.4,a.position.z+Math.cos(a.facing)*.9),o.clanged(this.way);else{this.fell(a,i.position,a.dazed>0?"dazed":i.arriving?"hook":i.dropping?"drop":i.diving?"glide":"dash",o);continue}}if(a.dazed>0){if(a.dazed-=e,a.mood="chase",a.clock=0,a.rest=.5,a.facing+=Math.sin(t*4+a.tower.seed)*e*1.6,a.group.position.copy(a.position),a.group.rotation.set(-.12,a.facing,Math.sin(t*6+a.tower.seed)*.16,"YXZ"),a.arms[0].rotation.x=-2.5,a.arms[1].rotation.x=-2.5,a.legs[0].rotation.x=Math.sin(t*6)*.3,a.legs[1].rotation.x=-Math.sin(t*6)*.3,Math.random()<e*14){const p=t*5+Math.random();this.particles.emit({x:a.position.x+Math.cos(p)*.55,y:a.position.y+(a.drummer?3:2.5),z:a.position.z+Math.sin(p)*.55,vx:0,vy:.3,vz:0,life:.5,size:.2,r:1.6,g:2,b:2.4})}continue}a.mood==="patrol"?(a.rest<=0?(c=1.5,this.walk(a,1.5,e)&&(this.pick(a),a.rest=1+this.rand()*2)):a.facing+=Math.sin(t*1.3+a.tower.seed)*e*.8,a.seen=d?a.seen+e*s:Math.max(0,a.seen-e),a.seen>.35&&(a.mood="notice",a.clock=0,a.seen=0,o.noticed(a.position))):a.mood==="notice"?(i&&this.face(a,Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z),e*(a.drummer?3:9)),a.clock>.55&&(a.mood="chase",a.clock=0,a.rest=.35)):a.mood==="chase"&&i?(d&&(a.clock=0,a.goal.copy(i.position)),this.face(a,Math.atan2(a.goal.x-a.position.x,a.goal.z-a.position.z),e*(a.drummer?2.1:7)),a.drummer?d&&u<11&&a.rest<=0?(a.mood="beat",a.clock=0,a.struck=!1,a.beats=1):u>4&&(c=2.6,this.walk(a,2.6*s,e)):u<2.1&&a.rest<=0?(a.mood="swing",a.clock=0,a.struck=!1):d&&u>5&&a.rest<=0&&this.turnIn<=0?(this.turnIn=1.7/s,a.mood="throw",a.clock=0,a.struck=!1):u>1.7&&(c=4.4,this.walk(a,4.4*s,e)),a.clock>3.5&&(a.mood="patrol",this.pick(a),a.rest=1.2)):a.mood==="beat"?(f=a.clock<.7?a.clock/.7:Math.max(0,1-(a.clock-.7)*12),a.clock>.75&&!a.struck&&(a.struck=!0,this.beat(a),o.beat(a.position)),a.clock>1.25&&(a.beats<this.beats?(a.beats+=1,a.clock=.25,a.struck=!1):(a.mood="chase",a.clock=0,a.rest=1.9/s))):a.mood==="throw"&&i?(this.face(a,Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z),e*8),f=Math.min(1,a.clock/.45),a.clock>.55&&!a.struck&&(a.struck=!0,this.hurl(a,i),o.threw()),a.clock>.8&&(a.mood="chase",a.clock=0,a.rest=1.9/s)):a.mood==="swing"&&i?(this.face(a,Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z),e*5),f=a.clock<.4?a.clock/.4:Math.max(-.6,1-(a.clock-.4)*9),a.clock>.48&&!a.struck&&(a.struck=!0,u<2.5&&o.hurt(.15,a.position)),a.clock>.85&&(a.mood="chase",a.clock=0,a.rest=.7/s)):i||(a.mood="patrol"),a.group.position.copy(a.position),a.group.rotation.set(0,a.facing,0,"YXZ");const m=c>0?Math.sin(a.stride)*(c>3?.85:.45):0;if(a.legs[0].rotation.x=m,a.legs[1].rotation.x=-m,a.body.position.y=Math.abs(m)*.05+Math.sin(t*2+a.tower.seed)*.012,a.arms[0].rotation.x=a.mood==="swing"?-1-f*1.9:-.95,a.arms[1].rotation.x=a.mood==="throw"?-f*2.9:-m*.8,a.drummer){const p=a.mood==="patrol"?Math.max(0,Math.sin(t*3+a.tower.seed))*.25:.15;a.arms[0].rotation.x=-.7-f*2-p,a.arms[1].rotation.x=-.7-f*2-(.25-p)}a.cone.rotation.x=.1}for(const a of this.waves){if(!a.live)continue;a.radius+=e*11;const l=a.radius/F3;if(l>=1){a.live=!1,a.mesh.visible=!1;continue}a.mesh.scale.set(a.radius,1,a.radius),a.material.opacity=Math.min(1,(1-l)*1.6);const c=a.mesh.position;if(Math.random()<.9){const f=Math.random()*Math.PI*2;this.particles.emit({x:c.x+Math.cos(f)*a.radius,y:a.y+.15,z:c.z+Math.sin(f)*a.radius,vx:Math.cos(f)*3,vy:1.5,vz:Math.sin(f)*3,life:.5,size:.5,r:.7,g:.36,b:.2,drag:2})}!i||a.struck||!i.grounded||Math.abs(i.position.y-a.y)>.8||Math.abs(Math.hypot(i.position.x-c.x,i.position.z-c.z)-a.radius)<.75&&(a.struck=!0,o.hurt(.16,c))}this.order.length=0;for(const a of this.hands)a.group.visible&&!a.drummer&&a.mood!=="down"&&a.mood!=="descend"&&a.mood!=="away"&&this.order.push(a);this.order.sort((a,l)=>a.position.distanceToSquared(r)-l.position.distanceToSquared(r)),this.lights.forEach((a,l)=>{const c=this.order[l];if(!c){a.intensity=0;return}const f=Math.sin(c.facing),u=Math.cos(c.facing);a.position.set(c.position.x+f*.6-u*.4,c.position.y+1.1,c.position.z+u*.6+f*.4),a.target.position.set(c.position.x+f*10,c.position.y+.1,c.position.z+u*10),a.intensity=c.mood==="patrol"?48:72});for(const a of this.cans){if(!a.live)continue;a.age+=e,a.velocity.y-=14*e,a.mesh.position.addScaledVector(a.velocity,e),a.mesh.rotation.x+=e*9,a.mesh.rotation.z+=e*5;const l=a.mesh.position;this.particles.emit({x:l.x,y:l.y,z:l.z,vx:0,vy:.2,vz:0,life:.5,size:.35,r:.25,g:.6,b:.3});const c=this.plan.floor(l.x,l.z,l.y+1,0,0);let f=l.y<=c+.2||a.age>5;if(i&&(this.chest.set(i.position.x,i.position.y+.9,i.position.z),this.chest.distanceTo(l)<1&&(f=!0),f&&this.chest.distanceTo(l)<2.3&&o.hurt(.1,l)),!!f){a.live=!1,a.mesh.visible=!1,o.burst(l);for(let u=0;u<22;u+=1){const d=Math.random()*Math.PI*2;this.particles.emit({x:l.x,y:l.y+.3,z:l.z,vx:Math.cos(d)*3,vy:.6+Math.random(),vz:Math.sin(d)*3,life:.9+Math.random()*.7,size:1.4,r:.12,g:.3,b:.15,drag:2.4})}}}}}class k3{constructor(e,t,i,r){this.plan=i,this.particles=r,this.all=[],this.way=new G,this.halos=[];const s=Ru(e,88),o=new St({map:s.map,bumpMap:s.bump,bumpScale:.6,roughness:.3,metalness:.75,vertexColors:!0}),a=new St({color:16769184,map:s.map,roughness:.08,metalness:.1,emissive:16757820,emissiveIntensity:2.6}),l=new gt().add(new Ve(.4,.4,.34,18),14131786,{y:.72}).add(new Ve(.4,.4,.34,18),14131786,{y:-.72}).add(new Ve(.16,.2,.3,12),9068339,{y:1.02}).add(new Ve(.2,.16,.3,12),9068339,{y:-1.02}).add(new pn(.2,.05,8,18),15325614,{y:1.28}).build(),c=new Ve(.29,.29,1.2,18),f=new En({map:im(e),color:16758096,transparent:!0,opacity:.55,blending:Hn,depthWrite:!1,fog:!1}),u=new En({map:Pu(e),color:16762976,transparent:!0,opacity:.32,blending:Hn,depthWrite:!1,side:Bn,fog:!1}),d=new Ve(.9,.35,70,14,1,!0).translate(0,35,0),m=d.getAttribute("uv");for(let p=0;p<m.count;p+=1)m.setY(p,1-m.getY(p));i.fuses.forEach((p,x)=>{const v=new on,h=new $e(l,o);h.castShadow=!0;const g=new $e(new Oi(6,6),f);g.renderOrder=5;const y=new $e(d,u);y.renderOrder=3,v.add(h,new $e(c,a),g),t.add(v,y),this.halos.push(g);const M=new G(p.x,p.y,p.z);this.all.push({index:x,district:p.district,hung:p.hung,state:p.hung?"waiting":"carried",home:M,position:M.clone(),group:v,beam:y,speed:0})})}reset(){for(const e of this.all)e.state=e.hung?"waiting":"carried",e.position.copy(e.home),e.speed=0}held(e){let t=0;for(const i of this.all)i.district===e&&i.state==="held"&&(t+=1);return t}needed(e){let t=0;for(const i of this.all)i.district===e&&(t+=1);return t}update(e,t,i,r,s,o,a,l){this.all.forEach((c,f)=>{if(c.group.visible=c.state!=="held",c.beam.visible=c.state!=="held"&&c.state!=="reeling"&&c.district===r,c.state==="held")return;const u=i?i.distanceTo(c.position):1/0;if(c.state==="waiting"){c.position.set(c.home.x+Math.sin(t*.6+f)*.4,c.home.y+Math.sin(t*1.1+f*2)*.35,c.home.z);const m=o(f);if(l&&u<2.5){this.take(c,m>=2,l);return}l&&m===0&&(c.state="reeling")}else if(c.state==="carried"){const m=a(f);m?c.position.set(m.x,m.y+3.7+Math.sin(t*2.4)*.12,m.z):l&&(c.state="loose",c.position.y=this.plan.floor(c.position.x,c.position.z,c.position.y,0,0)+1.2,l.dropped(c))}else if(c.state==="loose")u<9&&(c.state="reeling");else if(i&&l){c.speed=Math.min(60,c.speed+e*70),this.way.copy(i).sub(c.position);const m=this.way.length();if(m<1.2||c.speed*e>=m){this.take(c,!1,l);return}c.position.addScaledVector(this.way,c.speed*e/m),this.particles.emit({x:c.position.x,y:c.position.y,z:c.position.z,vx:0,vy:0,vz:0,life:.45,size:.5,r:1.6,g:1,b:.35})}c.group.position.copy(c.position),c.group.rotation.set(0,t*1.4+f,Math.sin(t*1.2+f)*.16),c.beam.position.copy(c.position),this.halos[f].quaternion.copy(c.group.quaternion).invert().multiply(s.quaternion),Math.random()<e*5&&this.particles.emit({x:c.position.x,y:c.position.y-1,z:c.position.z,vx:(Math.random()-.5)*2,vy:-1,vz:(Math.random()-.5)*2,life:.7,size:.13,r:2,g:1.2,b:.4,lift:-5})})}take(e,t,i){e.state="held",e.group.visible=!1,e.beam.visible=!1,i.taken(e,t)}}const Of=3,B3=9,G3=72,kf=.125,Bf=70;function Dg(n,e,t){const i=n.canvas2d(512,256),r=i.getContext("2d");if(r){for(let o=0;o<16;o+=1)r.fillStyle=o%2===0?e:t,r.fillRect(o*32,0,32,256);r.strokeStyle="rgba(30, 18, 26, 0.45)",r.lineWidth=1.5;for(let o=0;o<=16;o+=1)r.beginPath(),r.moveTo(o*32,0),r.lineTo(o*32,256),r.stroke();for(let o=1;o<6;o+=1)r.beginPath(),r.moveTo(0,o*43),r.lineTo(512,o*43),r.stroke();r.fillStyle="rgba(214, 166, 80, 0.95)",r.fillRect(0,122,512,9);for(let o=0;o<260;o+=1)r.fillStyle=`rgba(20, 14, 22, ${(.02+Math.random()*.06).toFixed(3)})`,r.beginPath(),r.arc(Math.random()*512,Math.random()*256,3+Math.random()*16,0,Math.PI*2),r.fill()}const s=new N_(i);return s.colorSpace=$n,s.anisotropy=4,s}class H3{constructor(e,t,i,r){this.plan=i,this.particles=r,this.ships=[],this.lock=0,this.locked=!1,this.rockets=[],this.light=new G_(16773320,0,95,kf*1.15,.45,1.2),this.way=new G,this.want=new G,this.beam=new G,this.forward=new G(0,0,1);const s=Cu(e,41),o=Ru(e,42),a=new St({map:o.map,bumpMap:o.bump,bumpScale:.7,roughness:.45,metalness:.5,vertexColors:!0}),l=[];for(let E=0;E<=22;E+=1){const w=E/22;l.push(new Xe(Math.max(.001,Math.pow(Math.sin(Math.PI*Math.pow(w,.78)),.72)*2.1),(w-.5)*9.5))}const c=new Qp(l,28).rotateX(-Math.PI/2),f=new gt;f.box(7027244,0,-3.25,.2,1.3,.85,3.4,1.5),f.box(14067280,0,-2.42,.2,1.42,.12,3.55,1.5);for(const E of[-1,1]){for(const w of[-1.2,1.4])f.add(new Ve(.05,.05,1.3,6),2894387,{x:E*.6,y:-2,z:w,rz:E*-.35});f.add(new Nt(2.1,.09,1.5),13059132,{x:E*1.45,y:0,z:-4.1,ry:E*.3})}f.add(new Nt(.09,2.2,1.5),13059132,{y:1.35,z:-4.1}),f.add(new Nt(.09,1.7,1.2),13059132,{y:-1.2,z:-4.2}),f.add(new Ve(.62,.42,.8,18),14067280,{y:-3.2,z:2.3,rx:.9}),f.add(new Ve(.09,.09,1,8),3752524,{y:-2.9,z:-1.9,rx:Math.PI/2});const u=f.build(),d=new gt().add(new Nt(1.9,.22,.05),15325614).add(new Nt(.22,1.9,.05),15325614).add(new Dt(.17,10,8),14067280).build(),m=new gt;for(const E of[-1,1])for(let w=0;w<4;w+=1)m.add(new Ps(.2,12),16777215,{x:E*.66,y:-2.8,z:-.9+w*.72,ry:E*Math.PI/2});const p=m.build(),x=new St({color:16767392,map:o.map,emissive:8257456,emissiveIntensity:1.8,roughness:.3}),v=new Jr(Math.tan(kf)*Bf,Bf,26,1,!0).translate(0,-Bf/2,0).rotateX(-Math.PI/2),h=Pu(e),g=Dg(e,"#7c3f63","#e8d9bb"),y=Dg(e,"#a8382f","#f0dfae");for(let E=0;E<=Of;E+=1){const w=E===Of,_=w?2.6:1,S=new on;S.name=w?"big top":"glare";const C=new $e(c,new St({map:w?y:g,bumpMap:s.bump,bumpScale:.5,roughness:.62,emissive:16777215,emissiveMap:w?y:g,emissiveIntensity:.16})),T=new $e(u,a),N=new $e(d,a);N.position.set(0,-2.9,-2.5);const k=new St({color:16773840,map:o.map,roughness:.1,emissive:16771512,emissiveIntensity:5}),z=new $e(new Dt(.58,18,12),k);z.position.set(0,-3.5,2.65),S.add(C,T,N,z,new $e(p,x)),C.castShadow=!0,T.castShadow=!0,S.scale.setScalar(_),S.visible=!1;const L=new En({map:h,color:16773320,transparent:!0,opacity:.2,blending:Hn,depthWrite:!1,fog:!1}),B=new $e(v,L);B.renderOrder=4,B.visible=!1,B.frustumCulled=!1,t.add(S,B),this.ships.push({boss:w,size:_,state:"away",group:S,screw:N,lens:z,lensMaterial:k,cone:B,coneMaterial:L,position:new G(0,200,0),velocity:new G,lamp:new G,aim:new G,facing:0,phase:E*2.1,hearts:0,lock:0,locked:!1,dark:0,reload:0,shed:0,jolt:0})}const M=new gt().add(new Ve(.16,.16,.8,12).rotateX(Math.PI/2),13059132).add(new Ve(.17,.17,.12,12).rotateX(Math.PI/2),15785902,{z:.1}).add(new Jr(.2,.42,12).rotateX(Math.PI/2),14067280,{z:.6}).add(new Nt(.62,.04,.26),15785902,{z:-.36}).add(new Nt(.04,.62,.26),15785902,{z:-.36}).build();for(let E=0;E<B3;E+=1){const w=new $e(M,a);w.visible=!1,t.add(w),this.rockets.push({mesh:w,velocity:new G,live:!1,age:0,speed:14})}t.add(this.light,this.light.target)}reset(){for(const e of this.ships)e.state="away",e.lock=0,e.locked=!1,e.dark=0;for(const e of this.rockets)e.live=!1,e.mesh.visible=!1;this.lock=0,this.locked=!1}send(e,t,i){let r=e;for(const s of this.ships){if(r<=0)return;if(s.boss!==t||s.state!=="away")continue;r-=1;const o=s.phase*1.9;s.state="hunting",s.position.set(i.x+Math.cos(o)*120,i.y+42,i.z+Math.sin(o)*120),s.velocity.set(0,0,0),s.facing=Math.atan2(i.x-s.position.x,i.z-s.position.z),s.aim.copy(i),s.hearts=t?4:2,s.lock=0,s.locked=!1,s.dark=0,s.reload=2,s.shed=7}}dismiss(){for(const e of this.ships)e.state==="hunting"&&(e.state="leaving",e.lock=0,e.locked=!1)}get boss(){const e=this.ships[Of];return e.state==="hunting"?e:null}get flying(){let e=0;for(const t of this.ships)t.state==="hunting"&&(e+=1);return e}inSight(e,t,i,r){let s=null;for(const o of this.ships){if(o.state!=="hunting"||o.dark>0)continue;const a=e1(e,t,o.lamp,1.5+o.size*.6,i,r);a<(s?s.distance:1/0)&&this.plan.clear(e,o.lamp,!1)&&(s={ship:o,distance:a})}return s}strike(e){return e.hearts-=1,e.dark=e.boss?7:5,e.lock=0,e.locked=!1,e.jolt=1,this.particles.burst(e.lamp.x,e.lamp.y,e.lamp.z,40,13,.8,.22,2.6,2,1,-9),e.hearts>0?!1:(e.state="falling",e.velocity.set(e.velocity.x*.5,2,e.velocity.z*.5),!0)}dazzle(e,t,i){let r=0;for(const s of this.ships)s.state==="hunting"&&s.position.distanceTo(e)<t&&(s.dark=Math.max(s.dark,i),s.lock=0,s.locked=!1,r+=1);return r}douse(e,t){let i=0;for(const r of this.rockets)r.live&&r.mesh.position.distanceTo(e)<t&&(r.live=!1,r.mesh.visible=!1,i+=1,this.particles.burst(r.mesh.position.x,r.mesh.position.y,r.mesh.position.z,16,6,.5,.2,1.6,1.4,1,-4));return i}launch(e,t,i,r){const s=this.rockets.find(o=>!o.live);s&&(s.live=!0,s.age=0,s.speed=(e.boss?14.5:13)*Math.sqrt(r),s.mesh.visible=!0,s.mesh.position.copy(e.lamp),this.way.copy(t).sub(e.lamp).normalize(),s.velocity.set(this.way.x-this.way.z*i,this.way.y+.25,this.way.z+this.way.x*i).normalize().multiplyScalar(s.speed))}update(e,t,i,r,s,o,a,l){this.lock=0,this.locked=!1;let c=null,f=1/0;for(const u of this.ships){if(u.group.visible=u.state!=="away",u.cone.visible=!1,u.state==="away")continue;if(u.jolt=Math.max(0,u.jolt-e*1.6),u.screw.rotation.z+=e*18,u.state==="falling"){this.fall(u,e,l);continue}const d=u.boss||!i?r:i,m=u.boss?27:23,p=t*(u.boss?.2:.15)+u.phase;if(this.want.set(d.x+Math.cos(p)*m,d.y+(u.boss?19:17),d.z+Math.sin(p)*m),this.want.y=Math.max(this.want.y,this.plan.floor(u.position.x,u.position.z,400,6*u.size,0)+8*u.size),u.state==="leaving"&&(this.want.set(u.position.x+Math.cos(u.phase)*60,u.position.y+40,u.position.z+Math.sin(u.phase)*60),u.position.y>190)){u.state="away";continue}this.way.copy(this.want).sub(u.position);const x=this.way.length(),v=u.state==="leaving"?22:x>70?24:7.5*s;if(this.way.multiplyScalar(Math.min(v,x)/Math.max(.01,x)),u.velocity.lerp(this.way,Math.min(1,e*.9)),u.position.addScaledVector(u.velocity,e),Math.hypot(u.velocity.x,u.velocity.z)>.6){let w=Math.atan2(u.velocity.x,u.velocity.z)-u.facing;for(;w>Math.PI;)w-=Math.PI*2;for(;w<-Math.PI;)w+=Math.PI*2;u.facing+=w*Math.min(1,e*1.1)}u.group.position.copy(u.position),u.group.position.y+=Math.sin(t*.9+u.phase)*.4,u.group.rotation.set(Math.sin(t*.7+u.phase)*.04+u.jolt*.3,u.facing,Math.sin(t*.5)*.05+Math.sin(u.jolt*14)*u.jolt*.22,"YXZ"),u.group.updateMatrixWorld(!0),u.lens.getWorldPosition(u.lamp),u.dark=Math.max(0,u.dark-e);const h=u.dark<=0&&u.state==="hunting";if(u.lensMaterial.emissiveIntensity+=((h?u.locked?8:5:.05)-u.lensMaterial.emissiveIntensity)*Math.min(1,e*9),u.lensMaterial.emissive.setHex(u.locked?16747100:16771512),!h){u.dark>0&&Math.random()<e*22&&this.particles.emit({x:u.lamp.x,y:u.lamp.y,z:u.lamp.z,vx:(Math.random()-.5)*3,vy:.5,vz:(Math.random()-.5)*3,life:.8,size:.16,r:2.2,g:1.4,b:.6,lift:-7});continue}const g=u.locked?.4:13;i?this.want.set(i.x+Math.sin(t*.62+u.phase)*g,i.y-1,i.z+Math.cos(t*.47+u.phase*2)*g):this.want.set(d.x+Math.sin(t*.3+u.phase)*40,20,d.z+Math.cos(t*.23+u.phase)*40),this.way.copy(this.want).sub(u.aim);const y=(u.locked?12.5:9.5)*s*e,M=this.way.length();if(M>60?u.aim.copy(this.want):M>.01&&u.aim.addScaledVector(this.way,Math.min(1,y/M)),this.beam.copy(u.aim).sub(u.lamp).normalize(),u.cone.visible=!0,u.cone.position.copy(u.lamp),u.cone.quaternion.setFromUnitVectors(this.forward,this.beam),u.coneMaterial.opacity=u.locked?.24:.2+u.lock*.05,u.coneMaterial.color.setHex(u.locked?16749672:16773320),i){this.way.copy(i).sub(u.lamp);const w=this.way.length(),_=w<G3&&this.way.dot(this.beam)>Math.cos(kf*1.05)*w&&this.plan.clear(u.lamp,i,!0);if(u.lock=Math.max(0,Math.min(1,u.lock+(_?e/o:-e/(u.locked?1.9:1.1)))),!u.locked&&u.lock>=1&&(u.locked=!0,u.reload=Math.min(u.reload,.7),l==null||l.spotted(u)),u.locked&&u.lock<=0&&(u.locked=!1),u.reload-=e,u.locked&&_&&u.reload<=0){u.reload=(u.boss?4.5:3.6)/s;for(const S of this.ships)S!==u&&(S.reload=Math.max(S.reload,1.9/s));for(const S of u.boss?[-.8,.8]:[Math.sin(t*9)*.5])this.launch(u,i,S,s);l==null||l.fired(u.lamp)}u.boss&&(u.shed-=e,u.shed<=0&&(u.shed=9/s,l==null||l.shed(u.position))),this.lock=Math.max(this.lock,u.lock),u.locked&&(this.locked=!0)}const E=u.position.distanceTo(a);E<f&&(f=E,c=u)}c?(this.light.position.copy(c.lamp),this.light.target.position.copy(c.aim),this.light.target.updateMatrixWorld(),this.light.color.setHex(c.locked?16754812:16773320),this.light.intensity=c.locked?300:230):this.light.intensity=0;for(const u of this.rockets){if(!u.live)continue;u.age+=e;const d=u.mesh.position;i&&u.age>.35&&u.age<4.2&&(this.way.copy(i).sub(d).normalize().multiplyScalar(u.speed),u.velocity.lerp(this.way,Math.min(1,e*1.9)).setLength(u.speed)),d.addScaledVector(u.velocity,e),this.want.copy(d).add(u.velocity),u.mesh.lookAt(this.want);for(let p=0;p<2;p+=1)this.particles.emit({x:d.x,y:d.y,z:d.z,vx:(Math.random()-.5)*1.5,vy:(Math.random()-.5)*1.5,vz:(Math.random()-.5)*1.5,life:.5,size:.26,r:2.2,g:1.1,b:.35,lift:-2});!(this.plan.floor(d.x,d.z,400,0,0)>d.y)&&u.age<6&&!(i&&d.distanceTo(i)<1.3)&&d.y>1||(u.live=!1,u.mesh.visible=!1,this.particles.burst(d.x,d.y,d.z,34,11,.8,.26,2.4,1.2,.5,-6),this.particles.burst(d.x,d.y,d.z,14,5,1.1,1.3,.14,.34,.18,0),l==null||l.boomed(d))}}fall(e,t,i){e.velocity.y-=(e.boss?5:9)*t,e.position.addScaledVector(e.velocity,t),e.facing+=t*1.6,e.group.position.copy(e.position),e.group.rotation.set(Math.min(.9,-e.velocity.y*.05),e.facing,Math.sin(e.facing*2)*.3,"YXZ"),e.lensMaterial.emissiveIntensity=.05;for(let r=0;r<4;r+=1){const s=e.size*2;this.particles.emit({x:e.position.x+(Math.random()-.5)*s*2,y:e.position.y+(Math.random()-.5)*s,z:e.position.z+(Math.random()-.5)*s*2,vx:0,vy:3,vz:0,life:.9,size:.9*e.size,r:1.5,g:.6,b:.18})}e.position.y>Math.max(1,this.plan.floor(e.position.x,e.position.z,e.position.y+6,0,0))+e.size*1.5||(e.state="away",e.group.visible=!1,this.particles.burst(e.position.x,e.position.y,e.position.z,120,20,1.5,.5,2.6,1.3,.45,-8),i==null||i.crashed(e))}}const Zl=2854026,Ql=2113871,Yi=8014382,Ng=14262908,br=14131786,cs=9;function V3(n){const e=Cu(n,21),t=new St({map:e.map,bumpMap:e.bump,bumpScale:.7,roughness:.74,metalness:.05,vertexColors:!0}),i=new St({map:e.map,roughness:.28,metalness:.75,vertexColors:!0}),r=new St({color:16757844,bumpMap:e.bump,bumpScale:.05,roughness:.1,emissive:16753724,emissiveIntensity:1.5}),s=new St({map:c3(n),bumpMap:e.bump,bumpScale:.6,roughness:.66,side:Bn,emissive:5253148,emissiveIntensity:.55}),o=(q,ae=t)=>{const X=new $e(q,ae);return X.castShadow=!0,X.receiveShadow=!0,X},a=new on;a.name="hero";const l=new on;l.position.y=.92,a.add(l);const c=new on;l.add(c),c.add(o(new gt().add(new gi(.2,.34,6,14),Zl,{y:.32,sx:1.12,sz:.82}).add(new Ve(.21,.27,.22,14),Zl,{y:.02,sz:.85}).add(new pn(.215,.032,6,18),Yi,{y:.1,rx:Math.PI/2,sy:.85}).add(new Nt(.05,.42,.03),15784360,{y:.34,z:.168}).add(new Nt(.075,.5,.36),Yi,{x:.13,y:.34,rz:.1,sx:.6}).add(new Nt(.075,.5,.36),Yi,{x:-.13,y:.34,rz:-.1,sx:.6}).add(new Nt(.34,.42,.16),Ql,{y:.34,z:-.22}).build())),c.add(o(new gt().add(new Ve(.06,.06,.4,10),br,{x:.12,y:.34,z:-.33}).add(new Ve(.06,.06,.4,10),br,{x:-.12,y:.34,z:-.33}).add(new Ve(.1,.1,.08,16),br,{x:.27,y:.02,rz:Math.PI/2}).add(new Dt(.035,8,6),br,{y:.1,z:.21}).build(),i));const f=new on;f.position.y=.72,c.add(f),f.add(o(new gt().add(new Dt(.155,18,14),Ng,{y:.03,sy:1.1}).add(new Dt(.175,18,12,0,Math.PI*2,0,Math.PI*.56),Yi,{y:.06,z:-.012}).add(new Dt(.06,10,8),Yi,{x:.155,y:-.01,sx:.6,sy:1.5}).add(new Dt(.06,10,8),Yi,{x:-.155,y:-.01,sx:.6,sy:1.5}).add(new Dt(.03,8,6),13208166,{y:0,z:.16}).add(new Ve(.07,.09,.12,10),Ng,{y:-.14}).add(new pn(.13,.065,8,16),15770938,{y:-.17,rx:Math.PI/2}).build())),f.add(o(new gt().add(new pn(.058,.017,8,18),br,{x:.066,y:.07,z:.148}).add(new pn(.058,.017,8,18),br,{x:-.066,y:.07,z:.148}).build(),i));for(const q of[-1,1]){const ae=new $e(new Dt(.052,12,8),r);ae.scale.z=.4,ae.position.set(q*.066,.07,.147),f.add(ae)}const u=(q,ae,X,le,pe,ce)=>{const de=new on;de.position.set(ae,X,0),de.add(o(le));const ge=new on;return ge.position.y=-ce,ge.add(o(pe)),de.add(ge),q.add(de),{top:de,low:ge}},d=()=>new gt().add(new gi(.07,.2,4,10),Zl,{y:-.13}).add(new Dt(.09,10,8),Ql,{y:0}).build(),m=()=>new gt().add(new gi(.058,.18,4,10),Zl,{y:-.12}).add(new Ve(.075,.065,.14,10),Yi,{y:-.2}).add(new Dt(.066,10,8),Yi,{y:-.3}).build(),p=()=>new gt().add(new gi(.095,.28,4,10),Ql,{y:-.2}).build(),x=()=>new gt().add(new gi(.075,.26,4,10),Ql,{y:-.16}).add(new Ve(.1,.088,.26,12),Yi,{y:-.28}).add(new Nt(.15,.09,.28),Yi,{y:-.425,z:.05}).build(),v=u(c,.28,.52,d(),m(),.28),h=u(c,-.28,.52,d(),m(),.28),g=u(l,.11,-.02,p(),x(),.42),y=u(l,-.11,-.02,p(),x(),.42),M=[],E=[];for(const q of[-1,1]){const ae=new on;ae.name="wing";const X=[],le=[],pe=xe=>{const Pe=Math.sin(Math.min(1,xe[0]/2.6)*Math.PI)*.16;X.push(q*xe[0],Pe,xe[1]),le.push(xe[0]/2.65,(xe[1]+1.2)/1.8)},ce=xe=>[xe*2.5,.55-xe*.25-xe*xe*.1],de=xe=>[xe*2.6,xe<.52?-1.15+xe/.52*.53:-.62+(xe-.52)/.48*.5],ge=10;for(let xe=0;xe<ge;xe+=1){const Pe=xe/ge,je=(xe+1)/ge;for(const ht of[ce(Pe),de(Pe),ce(je),ce(je),de(Pe),de(je)])pe(ht)}const Je=new Yt;Je.setAttribute("position",new ot(X,3)),Je.setAttribute("uv",new ot(le,2)),Je.computeVertexNormals(),ae.add(o(Je,s));const Me=new gt;Me.add(new Ve(.022,.034,2.45,8),br,{x:q*1.2,y:.06,z:.42,rz:Math.PI/2,ry:q*.13});for(const xe of[.2,.52,.84]){const Pe=ce(xe),je=de(xe),ht=Pe[1]-je[1];Me.add(new Ve(.014,.014,ht,6),br,{x:q*Pe[0],y:Math.sin(xe*Math.PI)*.16+.02,z:(Pe[1]+je[1])/2,rx:Math.PI/2})}ae.add(o(Me.build(),i)),ae.position.set(q*.1,.5,-.24),c.add(ae);const ve=new en;ve.position.set(q*2.6,0,-.1),ae.add(ve),M.push(ae),E.push(ve)}const w=new Float32Array(cs*2*3),_=[],S=new Float32Array(cs*2*2);for(let q=0;q<cs;q+=1)S[q*4]=0,S[q*4+1]=q*.4,S[q*4+2]=.4,S[q*4+3]=q*.4,q>0&&_.push(q*2-2,q*2-1,q*2,q*2,q*2-1,q*2+1);const C=new Yt,T=new Nn(w,3).setUsage(Sc);C.setAttribute("position",T),C.setAttribute("uv",new Nn(S,2)),C.setIndex(_);const N=new $e(C,new St({color:15770938,map:e.map,bumpMap:e.bump,roughness:.8,side:Bn,emissive:6960136,emissiveIntensity:.8}));N.frustumCulled=!1,N.castShadow=!0;const k=Array.from({length:cs},()=>new G),z=new G,L=new G,B=new G;let O=!0,D=0,P=0,A=0,I=0;const F=(q,ae,X)=>q+(ae-q)*X;return{group:a,scarf:N,hand(q){return h.low.localToWorld(q.set(0,-.32,0))},wingTip(q,ae){return E[q<0?0:1].getWorldPosition(ae)},update(q,ae,X){const le=Math.min(1,q*14),pe=Math.min(1,q*7),ce=X.pose==="glide";D=F(D,ce?1:0,Math.min(1,q*11)),P+=q*(4+X.run*9.5);const de=Math.sin(P)*X.run,ge=Math.cos(P)*X.run,Je=X.fallen?1.35:ce?1.18+X.dive*.75:X.pose==="zip"?.5:X.pose==="air"?.16:X.pose==="crank"?.42:X.run*.24+X.dash*.5;A=F(A,Je,pe),I=F(I,X.bank,pe),l.rotation.set(A,0,0),l.position.y=X.fallen?F(l.position.y,.25,pe):.92+Math.abs(de)*.05+(ce?.25:0)+(X.pose==="ground"&&X.run<.1?Math.sin(ae*2)*.012:0)-X.crouch*.3,r.emissiveIntensity=1.5+X.flash*9,a.rotation.z=ce?-I*.75:-I*.12,f.rotation.x=F(f.rotation.x,ce?-.85:-A*.6,le),c.rotation.y=F(c.rotation.y,X.pose==="ground"?de*.16:0,le);const Me=(ve,xe,Pe,je)=>{ve.top.rotation.x=F(ve.top.rotation.x,xe,le),ve.top.rotation.z=F(ve.top.rotation.z,Pe,le),ve.low.rotation.x=F(ve.low.rotation.x,je,le)};if(X.flash>.15&&!ce)Me(h,-3,-.15,-.05),Me(v,.6,.6,-.5),Me(g,-.35,.16,.3),Me(y,.3,-.16,.2);else if(ce)Me(v,-2.5,.75,-.25),Me(h,-2.5,-.75,-.25),Me(g,.12+Math.sin(ae*3)*.05,.05,.15),Me(y,.05-Math.sin(ae*3)*.05,-.05,.2);else if(X.pose==="zip")Me(h,-2.9,-.1,-.05),Me(v,.5,.35,-.7),Me(g,-.9,.05,1.5),Me(y,.35,-.05,.6);else if(X.pose==="crank"){const ve=ae*7;Me(h,-1.35+Math.sin(ve)*.45,.15,-.5+Math.cos(ve)*.4),Me(v,-1.35+Math.sin(ve)*.45,-.15,-.5+Math.cos(ve)*.4),Me(g,-.75,.12,.6),Me(y,.1,-.12,.35)}else if(X.pose==="air"){const ve=X.rising>0?1:0;Me(v,ve?-1.2:-.5,.75,-.6),Me(h,ve?.4:-.5,-.75,-.6),Me(g,ve?-.95:-.35,.05,ve?1.25:.55),Me(y,ve?.25:.1,-.05,.55)}else{const ve=1-X.run;Me(v,-de*1.05+ve*Math.sin(ae*2)*.04,.12,-.35-X.run*.85),Me(h,de*1.05-ve*Math.sin(ae*2)*.04,-.12,-.35-X.run*.85),Me(g,de*1-A*.6,.03,.08+Math.max(0,-ge)*1.35),Me(y,-de*1-A*.6,-.03,.08+Math.max(0,ge)*1.35)}if(M.forEach((ve,xe)=>{const Pe=xe===0?-1:1,je=n.reducedMotion?0:Math.sin(ae*17+xe)*.018*D;ve.scale.set(.09+D*.91,.5+D*.5,.34+D*.66),ve.rotation.set(F(-1.35,-1.42,D),0,Pe*(je+D*.13))}),a.updateWorldMatrix(!0,!0),f.localToWorld(z.set(-.05,-.17,-.13)),O||z.distanceToSquared(k[0])>60){for(const ve of k)ve.copy(z);O=!1}k[0].copy(z);for(let ve=1;ve<cs;ve+=1){const xe=k[ve];xe.y-=q*1.6,xe.x+=Math.sin(ae*5+ve*.8)*q*.35,xe.z+=Math.cos(ae*4.1+ve*.9)*q*.25,L.copy(xe).sub(k[ve-1]);const Pe=L.length();Pe>.15&&xe.copy(k[ve-1]).addScaledVector(L,.15/Pe)}for(let ve=0;ve<cs;ve+=1){L.copy(k[Math.min(cs-1,ve+1)]).sub(k[Math.max(0,ve-1)]),B.set(L.z,0,-L.x),B.lengthSq()<1e-4&&B.set(1,0,0),B.normalize().multiplyScalar(.07+ve*.004);const xe=k[ve];w[ve*6]=xe.x-B.x,w[ve*6+1]=xe.y,w[ve*6+2]=xe.z-B.z,w[ve*6+3]=xe.x+B.x,w[ve*6+4]=xe.y+.02,w[ve*6+5]=xe.z+B.z}T.needsUpdate=!0,C.computeVertexNormals()}}}const Ug=10;class W3{constructor(e,t){this.words=[],this.rings=[],this.shellAge=9,this.shellReach=1,this.light=new jp(16777215,0,60,1.5),this.fade=6,this.next=0,this.calm=e.reducedMotion;const i=new Tu(.8,1,48).rotateX(-Math.PI/2);for(let r=0;r<Ug;r+=1){const s=new En({color:16777215,transparent:!0,opacity:0,blending:Hn,depthWrite:!1,side:Bn,fog:!1}),o=new $e(i,s);o.visible=!1,o.renderOrder=6,t.add(o),this.rings.push({mesh:o,material:s,age:9,life:1,from:0,to:1,strength:1})}this.shellMaterial=new En({color:12577279,transparent:!0,opacity:0,blending:Hn,depthWrite:!1,side:wn,fog:!1}),this.shell=new $e(new Zp(1,4),this.shellMaterial),this.haloMaterial=new En({map:im(e),color:16777215,transparent:!0,opacity:0,blending:Hn,depthWrite:!1,fog:!1}),this.halo=new $e(new Oi(2,2),this.haloMaterial);for(const r of[this.shell,this.halo])r.visible=!1,r.renderOrder=6,t.add(r);t.add(this.light)}glow(e,t,i,r=6){const s=this.calm?i*.4:i;this.light.intensity>s||(this.light.position.copy(e),this.light.color.setHex(t),this.light.intensity=s,this.fade=r)}ring(e,t,i,r=.45,s=1,o=null){const a=this.rings[this.next];this.next=(this.next+1)%Ug,a.mesh.position.copy(e),a.mesh.quaternion.identity(),o&&(a.mesh.quaternion.copy(o),a.mesh.rotateX(Math.PI/2)),a.material.color.setHex(t),a.age=0,a.life=r,a.to=i,a.from=i*.15,a.strength=s}flash(e,t){this.shell.position.copy(e),this.halo.position.copy(e),this.shellAge=0,this.shellReach=t,this.light.intensity=0,this.glow(e,13496063,170,5)}say(e,t,i,r,s="good"){this.words.length>5&&this.words.shift();for(const o of this.words)o.age<.3&&Math.hypot(o.x-t,o.y-i,o.z-r)<3&&(i+=1.1);this.words.push({text:e,x:t,y:i,z:r,age:0,tone:s})}clear(){this.words.length=0,this.light.intensity=0,this.shellAge=9;for(const e of this.rings)e.age=9}update(e,t){this.light.intensity*=Math.max(0,1-e*this.fade),this.light.intensity<.05&&(this.light.intensity=0);for(const r of this.rings){r.age+=e;const s=r.age/r.life;r.mesh.visible=s<1,!(s>=1)&&(r.mesh.scale.setScalar(r.from+(r.to-r.from)*(1-(1-s)*(1-s))),r.material.opacity=(1-s)*r.strength*(this.calm?.35:.6))}this.shellAge+=e;const i=this.shellAge/.42;if(this.shell.visible=i<1,this.halo.visible=i<1,i<1){const r=this.shellReach*(.1+.9*(1-(1-i)*(1-i)));this.shell.scale.setScalar(r),this.shellMaterial.opacity=(1-i)*(this.calm?.07:.15),this.halo.scale.setScalar(this.shellReach*.24),this.halo.quaternion.copy(t.quaternion),this.haloMaterial.opacity=(1-i)*(1-i)*(this.calm?.15:.42)}for(const r of this.words)r.age+=e,r.y+=e*1.3;for(;this.words.length>0&&this.words[0].age>1.3;)this.words.shift()}}function X3(n,e,t){const i=Ru(n,71),r=new St({map:i.map,bumpMap:i.bump,bumpScale:.9,roughness:.42,metalness:.45,vertexColors:!0}),s=Pu(n),o=im(n),a=new qe(16738874),l=new qe(16764538),c=(O,D,P)=>{const A=new En({map:s,transparent:!0,opacity:P,blending:Hn,depthWrite:!1,side:Bn,fog:!1}),I=new Ve(O*2.4,O,D,20,1,!0).translate(0,D/2,0),F=I.getAttribute("uv");for(let ae=0;ae<F.count;ae+=1)F.setY(ae,1-F.getY(ae));const q=new $e(I,A);return q.renderOrder=3,{mesh:q,material:A}},f=new gt;f.box(3112312,0,.35,0,4,1.7,2.3,2),f.box(2306106,0,0,0,4.6,.38,3,2);for(let O=0;O<6;O+=1)f.box(2449244,-1.6+O*.64,.5,0,.12,1.4,2.5,1);f.add(new Ve(.62,.62,2.6,18),12155199,{x:-.7,y:2.3,rz:Math.PI/2});for(let O=0;O<5;O+=1)f.add(new pn(.66,.07,8,20),14721884,{x:-1.7+O*.5,y:2.3,ry:Math.PI/2});f.add(new Ve(.14,.2,2.6,10),3818573,{x:1.5,y:3.2,z:-.7}),f.add(new Ve(.14,.2,2.2,10),3818573,{x:1,y:3,z:-.7});for(const O of[-.5,0,.5]){f.add(new Ve(.09,.09,1.1,8),15327952,{x:1.35,y:2.55,z:O+.35});for(const D of[2.3,2.55,2.8])f.add(new pn(.13,.05,6,12),15327952,{x:1.35,y:D,z:O+.35,rx:Math.PI/2})}f.box(15261640,1.1,.9,1.16,1.1,.8,.08,2);const u=f.build(),d=new gt;d.add(new pn(.82,.15,10,28),14263361);for(let O=0;O<4;O+=1)d.box(14263361,0,-.78,0,.12,1.56,.1,1,0).add(new Nt(1.56,.12,.1),14263361);d.add(new Ve(.2,.2,.34,12),3818573,{rx:Math.PI/2});const m=d.build(),p=t.generators.map(O=>{const D=new on;D.position.set(O.x,O.top,O.z);const P=new $e(u,r);P.castShadow=!0,P.receiveShadow=!0;const A=new $e(m,r);A.position.set(-1.1,1.25,1.42),A.castShadow=!0;const I=new St({color:5581340,map:i.map,roughness:.3,emissive:16734768,emissiveIntensity:2}),F=new $e(new Dt(.3,16,12),I);F.position.set(-.7,3.2,0);const q=c(.55,120,.3);q.mesh.position.y=3,q.material.color.copy(a),D.add(P,A,F,q.mesh),e.add(D);let ae=0;const X={x:O.x,y:O.top,z:O.z,running:!1,charge:0,wanted:!1,beam:1,update(le,pe,ce){const de=X.running?9:X.charge*7;ae+=(de-ae)*Math.min(1,le*2.5),A.rotation.z-=ae*le,P.position.x=n.reducedMotion?0:Math.sin(pe*47)*.012*ae*.2;const ge=n.reducedMotion?.7:.55+.45*Math.sin(pe*3.2);I.emissive.copy(X.running?l:a),I.emissiveIntensity=X.running?3.4:X.wanted?1+ge*1.8+X.charge*2:.35,q.material.color.copy(X.running?l:a),q.material.opacity=X.beam*(X.running?.2:X.wanted?.2+ge*.2:.05),X.running&&Math.random()<le*14&&ce.emit({x:O.x+1.4,y:O.top+4.6,z:O.z-.7,vx:(Math.random()-.5)*.7,vy:2.4,vz:(Math.random()-.5)*.7,life:1.7,size:.9,r:.16,g:.15,b:.14,lift:.4})}};return X}),{lamp:x}=t,v=new on;v.position.set(x.x,x.top,x.z);const h=new gt;h.add(new Ve(1.5,1.7,.7,24),3424845,{y:.35}),h.add(new Ve(.9,1.1,.9,20),12618309,{y:1.1});for(const O of[-1,1])h.box(3424845,O*1.65,1.2,0,.32,2.5,.7,1);h.box(3424845,0,1.2,0,3.6,.3,.7,1);const g=new $e(h.build(),r),y=new gt;y.add(new Ve(1.5,1.2,1.7,28),12618309),y.add(new pn(1.5,.14,10,32),15325614,{y:.85,rx:Math.PI/2}),y.add(new Dt(1.2,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2),9068339,{y:-.85});for(let O=0;O<6;O+=1)y.add(new Nt(.1,1.6,.14),15325614,{x:Math.cos(O/6*Math.PI*2)*1.42,z:Math.sin(O/6*Math.PI*2)*1.42,ry:-(O/6)*Math.PI*2});const M=new $e(y.build(),r);M.position.y=3.1,M.rotation.x=.55;const E=new St({color:10467012,map:i.map,roughness:.12,metalness:.2,emissive:16766346,emissiveIntensity:.05}),w=new $e(new Ve(1.4,1.4,.12,28),E);w.position.y=.84,M.add(w);const _=c(1.35,260,0);_.material.color.copy(l),M.add(_.mesh),g.castShadow=!0,M.castShadow=!0,v.add(g,M),e.add(v);const S=new En({map:d3(n),transparent:!0,opacity:0,blending:Hn,depthWrite:!1,fog:!1}),C=new $e(new Oi(150,150),S);C.position.set(x.x,x.top+205,x.z+130),C.renderOrder=2,e.add(C);const T=new En({map:o,color:16764538,transparent:!0,opacity:0,blending:Hn,depthWrite:!1}),N=new $e(new Ps(6,40).rotateX(-Math.PI/2),T);N.position.set(x.x,x.top+.08,x.z),e.add(N);const k=new jp(16747082,0,30,1.6);e.add(k);let z="off",L=0;const B={x:x.x,y:x.top,z:x.z,charge:0};return{generators:p,lamp:B,setLamp(O){z=O},reset(){z="off",L=0,B.charge=0;for(const O of p)O.running=!1,O.charge=0,O.wanted=!1},update(O,D,P,A){let I=1/0;for(const q of p){const ae=Math.hypot(q.x-P.x,q.z-P.z);q.beam=Math.max(.2,Math.min(1,(ae-8)/40)),q.update(O,D,A),ae<I&&(I=ae,k.position.set(q.x-.7,q.y+5.4,q.z+3.4),k.color.copy(q.running?l:a),k.intensity=q.running?70:32+q.charge*40)}Math.hypot(x.x-P.x,x.z-P.z)<I&&(k.position.set(x.x,x.top+6.5,x.z+4),k.color.copy(l),k.intensity=20+L*70);const F=z==="burning"?1:z==="ready"?.2+B.charge*.2:0;L+=(F-L)*Math.min(1,O*(z==="burning"?1.6:1)),_.material.opacity=L*.4,E.emissiveIntensity=.05+L*(z==="burning"?4:3),M.rotation.x=.55+(1-B.charge)*.5,M.rotation.y=n.reducedMotion?0:Math.sin(D*9)*.012*B.charge,S.opacity=z==="burning"?Math.max(0,L-.4)*1.6:0,C.lookAt(P.x,P.y,P.z),T.opacity=z==="off"?0:.35+(n.reducedMotion?0:.15*Math.sin(D*3))}}}function Gf(n,e,t){return n?{l:n.left,t:n.top,r:n.right,b:n.bottom}:{l:e,t,r:e,b:t}}let Fg=null,Jl=null;function Y3(n){if(Jl&&n===Fg)return Jl;const{width:e,height:t,inset:i,free:r}=n,s=e-i.right,o=Gf(n.objective,i.left,i.top),a=Gf(n.pause,s,i.top),l=Gf(n.actions,s,t-i.bottom);let c=s;for(const u of[n.pause,n.counters])u&&u.top+u.bottom<t&&u.left>o.r&&(c=Math.min(c,u.left));const f=n.shape==="upright";return Fg=n,Jl={shape:f?"upright":n.shape==="short"?"side":"wide",touch:n.touch,objective:o,pause:a,buttons:l,clear:{l:r.left+(f?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:o.r+8,t:i.top+8,r:c-8,b:Math.max(i.top+8,r.top)},tight:!f&&n.shape==="short"&&r.bottom-r.top<150},Jl}const Lt=new G,Hf=new G,Vf="600 12px system-ui, -apple-system, Segoe UI, sans-serif",zg="700 17px system-ui, -apple-system, Segoe UI, sans-serif",Ar=[];function q3(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function $3(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s);const o=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.35,r/2,s/2,Math.hypot(r,s)*.56);o.addColorStop(0,"rgba(0, 0, 0, 0)"),o.addColorStop(1,"rgba(0, 0, 0, 0.5)"),i.fillStyle=o,i.fillRect(0,0,r,s);const a=Math.max(0,.55-t.health)/.55,l=t.reducedMotion?.8:.7+.3*Math.sin(t.time*5),c=Math.min(.75,a*.4*l+(t.reducedMotion?0:t.hurt*.5));if(c>.01){const z=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.3,r/2,s/2,Math.hypot(r,s)*.55);z.addColorStop(0,"rgba(190, 30, 20, 0)"),z.addColorStop(1,`rgba(190, 30, 20, ${c.toFixed(3)})`),i.fillStyle=z,i.fillRect(0,0,r,s)}if(t.gassed>.01){const z=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.15,r/2,s/2,Math.hypot(r,s)*.55);z.addColorStop(0,"rgba(70, 170, 90, 0)"),z.addColorStop(1,`rgba(60, 150, 80, ${(t.gassed*.6).toFixed(3)})`),i.fillStyle=z,i.fillRect(0,0,r,s)}t.flash>.01&&!t.reducedMotion&&(i.fillStyle=`rgba(214, 240, 255, ${(t.flash*t.flash*.14).toFixed(3)})`,i.fillRect(0,0,r,s));const f=t.camera;f.getWorldDirection(Hf);const u=Math.atan2(Hf.x,-Hf.z),d=Y3(e),m=d.shape!=="wide";let p=Math.min(360,r*.5),x=r/2,v=18,h=0,g=r,y=0,M=s;if(m){const z=d.slot.r-d.slot.l;d.shape==="side"&&z>=150?(p=Math.min(360,z),x=(d.slot.l+d.slot.r)/2,v=d.slot.t+10,y=d.clear.t):(p=Math.min(360,d.clear.r-d.clear.l),x=(d.clear.l+d.clear.r)/2,v=d.clear.t+10,y=v+24),g=d.shape==="side"?d.clear.r:r,M=Math.max(y+60,d.clear.b)}i.font=Vf,i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(8, 12, 20, 0.45)",i.fillRect(x-p/2,v-10,p,20);const E=Math.PI*.6,w=z=>{let L=z-u;for(;L>Math.PI;)L-=Math.PI*2;for(;L<-Math.PI;)L+=Math.PI*2;return Math.abs(L)>E?null:x+L/E*(p/2-8)},_=[["N",0],["E",Math.PI/2],["S",Math.PI],["W",-Math.PI/2]];for(const[z,L]of _){const B=w(L);B!==null&&(i.fillStyle=z==="N"?"rgba(255, 230, 190, 0.95)":"rgba(210, 220, 240, 0.6)",i.fillText(z,B,v))}for(let z=0;z<8;z+=1){const L=w(z/8*Math.PI*2+Math.PI/8);L!==null&&(i.fillStyle="rgba(210, 220, 240, 0.3)",i.fillRect(L-.5,v-4,1,8))}i.fillStyle="rgba(255, 230, 190, 0.9)",i.beginPath(),i.moveTo(x,v+15),i.lineTo(x-5,v+21),i.lineTo(x+5,v+21),i.closePath(),i.fill();const S=m?34:46;Ar.length=0;const C=Math.tan(f.fov*Math.PI/360);if(m)for(const z of t.markers){if(z.quiet||Math.hypot(z.x-t.playerX,z.z-t.playerZ)<6||(Lt.set(z.x,z.y,z.z).applyMatrix4(f.matrixWorldInverse),Lt.z>=-.1))continue;const L=r/2+Lt.x/(-Lt.z*C*f.aspect)*(r/2),B=s/2-Lt.y/(-Lt.z*C)*(s/2);L>h+S&&L<g-S&&B>y+12&&B<M-26&&Ar.push(L,B+9,24,16)}const T=(z,L,B,O)=>{for(let D=0;D<Ar.length;D+=4)if(Math.abs(Ar[D]-z)<Ar[D+2]+B&&Math.abs(Ar[D+1]-L)<Ar[D+3]+O)return!0;return!1};for(const z of t.markers){const L=Math.hypot(z.x-t.playerX,z.z-t.playerZ),B=Math.atan2(z.x-f.position.x,-(z.z-f.position.z)),O=w(B);i.fillStyle=z.color,O!==null&&(i.beginPath(),i.arc(O,v+6,3,0,Math.PI*2),i.fill()),Lt.set(z.x,z.y,z.z).applyMatrix4(f.matrixWorldInverse);const D=-Lt.z;let P=0,A=0,I=!1;if(D>.1&&(P=r/2+Lt.x/(D*C*f.aspect)*(r/2),A=s/2-Lt.y/(D*C)*(s/2),I=m?P>h+S&&P<g-S&&A>y+12&&A<M-26:P>S&&P<r-S&&A>S+30&&A<s-S),L<6||z.quiet)continue;const F=z.urgent&&!t.reducedMotion?1+.15*Math.sin(t.time*6):1;if(I){const q=6*F;i.globalAlpha=Math.min(1,.35+L/40),i.beginPath(),i.moveTo(P,A-q),i.lineTo(P+q,A),i.lineTo(P,A+q),i.lineTo(P-q,A),i.closePath(),i.fill(),i.fillStyle="rgba(240, 236, 226, 0.9)",i.fillText(`${Math.round(L)} m`,P,A+q+11),i.globalAlpha=1}else{let q=Lt.x,ae=-Lt.y;D<=.1&&(ae=Math.abs(ae)+Math.abs(Lt.z)*.5+.001,Math.abs(q)<.001&&(q=.001));const X=Math.atan2(ae,q),le=m?(g-h)/2-S:r/2-S,pe=m?Math.max(20,(M-y)/2-18):s/2-S-10,ce=1/Math.max(Math.abs(Math.cos(X))/le,Math.abs(Math.sin(X))/pe);let de=(m?(h+g)/2:r/2)+Math.cos(X)*ce,ge=m?(y+M)/2+Math.sin(X)*ce:Math.min(s-124,s/2+10+Math.sin(X)*ce);!m&&d.touch&&de>d.buttons.l-30&&ge>d.buttons.t-24&&ge<d.buttons.b+24&&(de=d.buttons.l-30);const Je=`${Math.round(L)} m`,Me=de-Math.cos(X)*34,ve=-Math.sin(X)*20;let xe=!0;if(m){const Pe=i.measureText(Je).width/2+3;xe=!1;for(let je=0;je<28&&!xe;je+=1)for(const ht of je===0?[1]:[1,-1]){const Ke=ge+ht*je*8;if(!(Ke<y+10||Ke>M-10)&&!(T(de,Ke,13,10)||T(Me,Ke+ve,Pe,9))){ge=Ke,xe=!0;break}}xe&&Ar.push(de,ge,13,10,Me,ge+ve,Pe,9)}i.save(),i.translate(de,ge),i.rotate(X),i.beginPath(),i.moveTo(11*F,0),i.lineTo(-6,-7*F),i.lineTo(-2,0),i.lineTo(-6,7*F),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(240, 236, 226, 0.85)",xe&&i.fillText(Je,Me,ge+ve)}}if(t.hook){Lt.set(t.hook.x,t.hook.y,t.hook.z).applyMatrix4(f.matrixWorldInverse);const z=-Lt.z;if(z>.1){const L=r/2+Lt.x/(z*C*f.aspect)*(r/2),B=s/2-Lt.y/(z*C)*(s/2);if(L>h+20&&L<g-20&&B>y+14&&B<M-14){const O=t.hook.pop,D=O?15:11;i.lineCap="round";for(const P of[!0,!1]){if(i.lineWidth=P?5:2.4,i.strokeStyle=P?"rgba(6, 12, 20, 0.6)":O?"rgba(255, 138, 120, 1)":"rgba(122, 240, 220, 1)",i.beginPath(),O)for(let A=0;A<4;A+=1){const I=A*Math.PI/2+.35;i.moveTo(L+Math.cos(I)*D,B+Math.sin(I)*D),i.arc(L,B,D,I,I+.87)}else for(const A of[-1,1])for(const I of[-1,1])i.moveTo(L+A*D,B+I*(D-6)),i.lineTo(L+A*D,B+I*D),i.lineTo(L+A*(D-6),B+I*D);i.stroke()}}}}const N=r/2,k=s/2;if(t.lock>.03){i.lineCap="butt";for(const L of[!0,!1]){i.lineWidth=L?6:3,i.strokeStyle=L?"rgba(6, 12, 20, 0.55)":t.locked?"rgba(255, 138, 120, 1)":"rgba(255, 232, 170, 0.95)",i.beginPath();for(const B of[-1,1]){const O=B<0?Math.PI:0,D=Math.PI/2*t.lock;i.moveTo(N+Math.cos(O-D)*30,k+Math.sin(O-D)*30),i.arc(N,k,30,O-D,O+D)}i.stroke()}}if(t.hurt>.05){const z=Math.atan2(t.hurtX-t.playerX,-(t.hurtZ-t.playerZ))-u-Math.PI/2;i.lineWidth=7,i.lineCap="round",i.strokeStyle=`rgba(255, 96, 78, ${Math.min(1,t.hurt*1.3).toFixed(3)})`,i.beginPath(),i.arc(N,k,Math.min(r,s)*.17,z-.3,z+.3),i.stroke()}i.font=zg;for(const z of t.words){Lt.set(z.x,z.y,z.z).applyMatrix4(f.matrixWorldInverse);const L=-Lt.z;if(L<.5)continue;const B=i.measureText(z.text).width/2+4,O=Lt.x/(L*C*f.aspect);if(Math.abs(O)>1.1)continue;const D=Math.max(h+B+8,Math.min(g-B-8,r/2+O*(r/2))),P=Math.max(y+44,Math.min(M-(m?16:130),s/2-Lt.y/(L*C)*(s/2)));i.globalAlpha=Math.min(1,z.age*12)*Math.min(1,(1.3-z.age)*3),i.lineWidth=4,i.lineJoin="round",i.strokeStyle="rgba(6, 12, 20, 0.75)",i.strokeText(z.text,D,P),i.fillStyle=z.tone==="good"?"#ffdf9a":"#ffb0a0",i.fillText(z.text,D,P)}if(i.globalAlpha=1,i.font=Vf,t.street>.02){const z=t.reducedMotion?1:.75+.25*Math.sin(t.time*14),L=m?(h+g)/2:r/2,B=Math.min(M-24,m?(y+M)/2+54:s*.64);i.font=zg;const O=i.measureText(t.streetWords).width/2+14;i.globalAlpha=Math.min(1,t.street*2)*z,i.fillStyle="rgba(120, 22, 16, 0.92)",i.fillRect(L-O,B-16,O*2,32),i.fillStyle="#fff3e2",i.fillText(t.streetWords,L,B+1),i.globalAlpha=1,i.font=Vf}if(t.channel){Lt.set(t.channel.x,t.channel.y,t.channel.z).applyMatrix4(f.matrixWorldInverse);const z=-Lt.z;if(z>.1){const L=r/2+Lt.x/(z*C*f.aspect)*(r/2),B=s/2-Lt.y/(z*C)*(s/2);i.lineWidth=5,i.lineCap="round",i.strokeStyle="rgba(10, 14, 22, 0.6)",i.beginPath(),i.arc(L,B,20,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(255, 198, 104, 0.98)",i.beginPath(),i.arc(L,B,20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,t.channel.progress)),i.stroke()}}}const K3=`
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
}`,Z3=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ao=class ao{constructor(e){this.count=0,this.geometry=new Yt,this.capacity=e,this.data=new Float32Array(e*ao.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new Nn(this.positions,3).setUsage(Sc)),this.geometry.setAttribute("aColor",new Nn(this.colors,4).setUsage(Sc)),this.geometry.setAttribute("aSize",new Nn(this.sizes,1).setUsage(Sc)),this.material=new In({vertexShader:K3,fragmentShader:Z3,uniforms:{uScale:{value:600}},blending:Hn,depthWrite:!1,transparent:!0}),this.points=new GS(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*ao.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,r,s,o,a,l,c,f,u=0){for(let d=0;d<r;d+=1){const m=Math.random()*Math.PI*2,p=Math.random()*2-1,x=Math.sqrt(1-p*p),v=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(m)*x*v,vy:p*v*.6+s*.2,vz:Math.sin(m)*x*v,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:c,b:f,lift:u,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data,s=ao.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const u=this.count*s;if(u!==a)for(let d=0;d<s;d+=1)r[a+d]=r[u+d];continue}const l=Math.max(0,1-r[a+13]*e);r[a+3]*=l,r[a+4]=r[a+4]*l+r[a+12]*e,r[a+5]*=l,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const c=r[a+6]/r[a+7],f=Math.min(1,c*2.5)*Math.min(1,(1-c)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=f,this.sizes[o]=r[a+8]*(.6+.4*c),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}};ao.STRIDE=14;let Dd=ao;const ru=9,t1=10.4,Q3=25,Nd=42,Ud=14,Og=23,J3=.2,n1=1.5,Wf=.42,kg=1.7,jl=31,j3=[[0,0],[0,.05],[.05,0],[-.05,0],[0,-.05],[0,.1],[.09,.04],[-.09,.04],[.12,0],[-.12,0],[0,.17],[0,-.11],[.14,.1],[-.14,.1],[.19,.02],[-.19,.02],[0,.25]];class eA{constructor(e,t){this.plan=e,this.events=t,this.position=new G,this.velocity=new G,this.mode="ground",this.facing=Math.PI,this.dashTimer=0,this.dashReady=1,this.bank=0,this.dive=0,this.aloft=0,this.zipFrom=new G,this.anchor={hook:new G,stand:new G},this.inDraft=!1,this.planted=!1,this.airspeed=0,this.jumpAsked=0,this.grappleRest=0,this.mantle=0,this.zipLength=1,this.zipDone=0,this.dashWay=new G,this.rayWay=new G,this.right=new G,this.up=new G,this.chest=new G,this.lip=new G,this.step=new G}reset(e,t,i){this.position.set(e,t,i),this.velocity.set(0,0,0),this.mode="ground",this.facing=Math.PI,this.dashTimer=0,this.dashReady=1,this.bank=0,this.dive=0,this.aloft=0,this.airspeed=0,this.jumpAsked=0,this.grappleRest=0,this.mantle=0,this.planted=!1}aim(e,t,i,r){this.chest.set(this.position.x,this.position.y+1.3,this.position.z),this.right.set(-t.z,0,t.x).normalize(),this.up.crossVectors(this.right,t).normalize();for(const[s,o]of j3){this.rayWay.copy(t).addScaledVector(this.right,s).addScaledVector(this.up,o).normalize();const a=this.plan.ray(e,this.rayWay,Nd+i,!1,i);if(!a)continue;const l=a.box,c=e.x+this.rayWay.x*a.distance,f=e.z+this.rayWay.z*a.distance;if(a.ny>.5)r.hook.set(c,l.y1+.1,f),r.stand.set(Math.max(l.x0+.8,Math.min(l.x1-.8,c)),l.y1,Math.max(l.z0+.8,Math.min(l.z1-.8,f)));else if(r.hook.set(c+a.nx*.5,l.y1+.3,f+a.nz*.5),r.stand.set(Math.max(l.x0+1,Math.min(l.x1-1,c)),l.y1,Math.max(l.z0+1,Math.min(l.z1-1,f))),this.plan.floor(r.stand.x,r.stand.z,500,0,0)>l.y1+.5)continue;const u=r.hook.distanceTo(this.chest);if(!(u>Nd||u<5)&&!(this.mode==="ground"&&Math.abs(l.y1-this.position.y)<.6&&this.position.x>l.x0&&this.position.x<l.x1&&this.position.z>l.z0&&this.position.z<l.z1)&&this.plan.clear(this.chest,r.hook,!1))return!0}return!1}update(e,t,i,r,s,o){if(this.dashReady=Math.min(1,this.dashReady+e/n1),this.grappleRest=Math.max(0,this.grappleRest-e),this.jumpAsked=t.pressed("jump")?.14:Math.max(0,this.jumpAsked-e),t.pressed("primary")&&this.mode!=="zip"&&this.mode!=="mantle"&&!this.planted&&(s&&this.grappleRest<=0?this.fire(s):this.events.refused()),this.mode==="zip"){this.zip(e,t);return}if(this.mode==="mantle"){this.climb(e);return}const a=Math.sin(i),l=Math.cos(i),c=-a*t.move.y+l*t.move.x,f=-l*t.move.y-a*t.move.x,u=Math.hypot(c,f);t.pressed("dash")&&this.dashReady>=1&&!this.planted&&(this.dashReady=0,this.dashTimer=J3,u>.2&&this.mode!=="glide"?this.dashWay.set(c/u,0,f/u):this.dashWay.set(Math.sin(this.facing),0,Math.cos(this.facing)),this.mode==="glide"&&(this.airspeed=Math.min(32,this.airspeed+9),this.dashTimer=.12),this.events.dashed()),this.mode==="glide"?this.glide(e,t,i,r,o):this.walk(e,c,f,u,o);const d=this.velocity.length()*e,m=Math.max(1,Math.ceil(d/.35));let p=!1;for(let x=0;x<m;x+=1){this.step.copy(this.velocity).multiplyScalar(e/m);const v=this.position.y;this.position.add(this.step);const h=this.mode==="ground"?.7:this.velocity.y<5?1.25:.2;if(oo(this.plan,this.position,Wf,kg,h)&&(p=!0),this.velocity.y<=.01||this.position.y>v+.2){const g=this.plan.floor(this.position.x,this.position.z,Math.max(v,this.position.y),Wf*.7,.05),y=this.mode==="ground";g>0&&this.position.y<=g+(y?.12:.01)?(this.position.y=g,y||this.land(),this.velocity.y=0,this.aloft=0):y&&this.position.y>g+.12&&(this.mode="air")}}p&&this.mode==="glide"&&(this.airspeed>17&&(this.mode="air",this.velocity.x*=.1,this.velocity.z*=.1,this.events.folded()),this.airspeed=Math.min(this.airspeed,7)),this.mode!=="ground"&&(this.aloft+=e)}land(){const e=-this.velocity.y,t=this.mode==="glide";this.mode="ground",this.bank=0,t&&this.events.folded(),this.events.landed(e)}turnTo(e,t){let i=e-this.facing;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return this.facing+=i*Math.min(1,t),i}lifted(e){this.inDraft=!1;for(const t of e){if(this.position.y<t.from-1||this.position.y>t.to)continue;const i=Math.hypot(this.position.x-t.x,this.position.z-t.z);if(i<t.radius)return this.inDraft=!0,1-i/t.radius*.5}return 0}walk(e,t,i,r,s){const o=this.mode==="ground";if(this.dashTimer>0)this.dashTimer-=e,this.velocity.x=this.dashWay.x*Og,this.velocity.z=this.dashWay.z*Og,this.velocity.y=Math.max(this.velocity.y,0),this.dashTimer<=0&&(this.velocity.x*=.45,this.velocity.z*=.45);else{const a=this.planted?0:1,l=Math.min(1,e*(o?13:3.6));this.velocity.x+=(t*ru*a-this.velocity.x)*l,this.velocity.z+=(i*ru*a-this.velocity.z)*l}r>.15&&!this.planted&&this.turnTo(Math.atan2(this.velocity.x,this.velocity.z),e*13),this.inDraft=!1,o?this.velocity.y=0:this.dashTimer<=0&&(this.velocity.y=Math.max(-42,this.velocity.y-Q3*e)),this.lifted(s),this.jumpAsked>0&&!this.planted&&(o||this.aloft<.13&&this.velocity.y<=0?(this.jumpAsked=0,this.mode="air",this.aloft=.2,this.velocity.y=t1,this.position.y+=.03,this.events.jumped()):this.mode==="air"&&this.aloft>.2&&(this.jumpAsked=0,this.open()))}open(){this.mode="glide";const e=Math.hypot(this.velocity.x,this.velocity.z);this.airspeed=Math.max(9,Math.min(30,e+Math.max(0,-this.velocity.y)*.55)),e>2&&(this.facing=Math.atan2(this.velocity.x,this.velocity.z)),this.velocity.y=Math.max(this.velocity.y,-7),this.events.opened()}glide(e,t,i,r,s){if(this.jumpAsked>0){this.jumpAsked=0,this.mode="air",this.events.folded();return}this.dashTimer=Math.max(0,this.dashTimer-e);const o=Math.max(-.85,Math.min(.5,r+.14-(t.move.y<-.3?t.move.y*.35:0)));this.airspeed+=(-Math.sin(o)*21-(this.airspeed-Ud)*(this.airspeed>Ud?.34:.6))*e,this.airspeed=Math.max(5,Math.min(34,this.airspeed));const a=this.turnTo(i+Math.PI-t.move.x*.5,e*3.4);this.bank+=(Math.max(-1,Math.min(1,-a*1.3+t.move.x*.5))-this.bank)*Math.min(1,e*6),this.dive+=(-o-this.dive)*Math.min(1,e*6);const l=Math.cos(o)*this.airspeed,c=2.3+Math.max(0,10-this.airspeed)*1.1,f=this.lifted(s),u=Math.sin(o)*this.airspeed-c+f*17;this.velocity.x+=(Math.sin(this.facing)*l-this.velocity.x)*Math.min(1,e*7),this.velocity.z+=(Math.cos(this.facing)*l-this.velocity.z)*Math.min(1,e*7),this.velocity.y+=(u-this.velocity.y)*Math.min(1,e*5)}fire(e){this.mode==="glide"&&this.events.folded(),this.anchor.hook.copy(e.hook),this.anchor.stand.copy(e.stand),this.zipFrom.copy(this.position),this.lip.set(e.hook.x,e.stand.y+.25,e.hook.z),this.zipLength=Math.max(1,this.zipFrom.distanceTo(this.lip)),this.zipDone=-.09*jl,this.mode="zip",this.dashTimer=0,this.bank=0,this.events.fired()}get line(){return this.mode==="zip"?Math.min(1,1+this.zipDone/(.09*jl)):0}zip(e,t){if(this.zipDone+=e*jl,this.step.copy(this.lip).sub(this.zipFrom),this.turnTo(Math.atan2(this.step.x,this.step.z),e*16),this.zipDone<=0)return;const i=Math.min(1,this.zipDone/this.zipLength);if(this.velocity.copy(this.step).multiplyScalar(jl/this.zipLength),this.jumpAsked>0&&i>.25&&t.pressed("jump")){this.jumpAsked=0,this.mode="air",this.aloft=.25,this.grappleRest=.35,this.velocity.multiplyScalar(.62),this.velocity.y=Math.max(this.velocity.y,5)+3,this.events.jumped();return}this.position.lerpVectors(this.zipFrom,this.lip,i),i>=1&&(this.mode="mantle",this.mantle=0,this.zipFrom.copy(this.position))}climb(e){this.mantle=Math.min(1,this.mantle+e/.16),this.position.lerpVectors(this.zipFrom,this.anchor.stand,this.mantle),this.position.y=this.anchor.stand.y+Math.sin(this.mantle*Math.PI)*.35+(1-this.mantle)*.25,!(this.mantle<1)&&(this.position.copy(this.anchor.stand),this.mode="ground",this.aloft=0,this.grappleRest=.25,this.velocity.multiplyScalar(.12),this.velocity.y=0,oo(this.plan,this.position,Wf,kg,.2),this.events.arrived())}}const tA={id:"standard",harm:1,temper:1,tide:5,spark:1,mend:.5,crank:17,lock:.8,glares:[0,1,2],drops:[1,1,2,2],beats:1,worth:1},nA={id:"gentle",harm:.62,temper:.75,tide:3,spark:1.4,mend:.7,crank:13,lock:1.3,glares:[0,1,1],drops:[1,1,1,1],beats:1,worth:.75},iA={id:"fierce",harm:1.3,temper:1.3,tide:7,spark:.85,mend:.35,crank:18,lock:.5,glares:[1,1,2],drops:[1,2,2,3],beats:2,worth:1.5},rA={id:"difficulty",label:"Difficulty",choices:[{id:"standard",label:"Normal"},{id:"gentle",label:"Easy"},{id:"fierce",label:"Hard"}]};function Bg(n){return n==="gentle"?nA:n==="fierce"?iA:tA}const sA=13,oA=40,aA=36,Jo=.5,Ys=15,Gg=.12,gs=new G(-.42,.5,-.62).normalize(),lA=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,cA=`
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
}`;function uA(n){const e=new $p,t=new Dt(20,24,12),i=t.getAttribute("position"),r=new Float32Array(i.count*3);for(let l=0;l<i.count;l+=1){const c=Math.min(1,Math.max(0,i.getY(l)/40+.5));r[l*3]=.03+c*.12,r[l*3+1]=.045+c*.19,r[l*3+2]=.07+c*.32}t.setAttribute("color",new Nn(r,3)),e.add(new $e(t,new En({side:wn,vertexColors:!0})));const s=(l,c,f,u,d,m,p)=>{const x=new $e(new Dt(u,12,8),new En({color:new qe(d,m,p)}));x.position.set(l,c,f),e.add(x)};s(gs.x*15,gs.y*15,gs.z*15,3,4,5,7),s(9,1,11,2.6,6,3.2,1.4);const o=new Wa(n.renderer),a=o.fromScene(e,.05).texture;return o.dispose(),a}function fA(n,e){e.environment=uA(n),e.environmentIntensity=.55;const t=new qe(1782598),i=new qe(4864570),r=new qp(1782598,n.quality==="low"?.0052:.0042);e.fog=r;const s={uTime:{value:0},uWarm:{value:0},uMoon:{value:gs}},o=new $e(new Dt(1e3,32,20),new In({uniforms:s,vertexShader:lA,fragmentShader:cA,side:wn,depthWrite:!1}));o.frustumCulled=!1,o.renderOrder=-10,e.add(o);const a=new k_(8365004,2762547,.85);e.add(a);const l=new Pd(12374770,2.1);l.castShadow=!0;const c=n.quality==="high"?2048:1024;l.shadow.mapSize.set(c,c);const f=62;l.shadow.camera.left=-f,l.shadow.camera.right=f,l.shadow.camera.top=f,l.shadow.camera.bottom=-f,l.shadow.camera.near=10,l.shadow.camera.far=330,l.shadow.bias=-6e-4,l.shadow.normalBias=.12,e.add(l,l.target);const u=a3(n,12),d=[],m=new En({map:u,color:6259350,transparent:!0,opacity:.34,depthWrite:!1,fog:!1}),p=n.quality==="low"?10:22;for(let g=0;g<p;g+=1){const y=new $e(new Oi(170,170).rotateX(-Math.PI/2),m),M=g*73%300-150,E=g*191%640-320;y.position.set(M,3+g%5*2.4,E),y.rotation.y=g*1.7,y.renderOrder=1,e.add(y),d.push({mesh:y,x:M,z:E,drift:.02+g%4*.012})}const x=new qe(6259350),v=new qe(12618332);let h=0;return{update(g,y,M,E,w){h+=(w-h)*Math.min(1,g*.8),s.uTime.value=y,s.uWarm.value=h,o.position.copy(E.position),r.color.copy(t).lerp(i,h*.6),m.color.copy(x).lerp(v,h*.85),a.intensity=.85+h*.5;const _=Math.round(M.x/2)*2,S=Math.round(M.y/2)*2,C=Math.round(M.z/2)*2;l.target.position.set(_,S,C),l.position.set(_+gs.x*160,S+gs.y*160,C+gs.z*160);for(const T of d)T.mesh.position.x=T.x+Math.sin(y*T.drift)*26,T.mesh.position.z=T.z+Math.cos(y*T.drift*.8)*20}}}const hA=`
varying vec3 vWorld;
varying float vDepth;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,dA=`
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
}`;function pA(n,e){const t=[],i={value:0},r={value:0},s={value:new qe(1782598)},o=n.quality==="low"?1:3;for(let l=0;l<o;l+=1){const c=new In({uniforms:{uTime:r,uStrength:i,uLayer:{value:l/2},uFog:s},vertexShader:hA,fragmentShader:dA,transparent:!0,depthWrite:!1}),f=new $e(new Oi(1e3,1e3).rotateX(-Math.PI/2),c);f.renderOrder=2,f.frustumCulled=!1,e.add(f),t.push({mesh:f,lift:l*.7})}const a={level:0,reset(){a.level=0},update(l,c,f,u,d){a.level+=(f-a.level)*Math.min(1,l*(f<a.level?.7:2)),r.value=c,s.value.copy(d),i.value=Math.min(1,a.level/2.5);for(const m of t)m.mesh.visible=a.level>.15,m.mesh.position.set(u.x,a.level-.9+m.lift+Math.sin(c*.6+m.lift*3)*.12,u.z)}};return a}const mA=5.2,Hg=.18,gA=13,vA=14,xA=9,Vg=168,Wg=300,Xf=50,_A=6,yA=[[.45],[.25,.65],[.25,.65]],MA=[.34,.67],SA=[.12,.45,.78],Xg=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;function wA(n){const e=new $p,t=new Zn(62,16/9,.1,1300);n.renderer.toneMappingExposure=1.2;const i=M3(1931),r=fA(n,e),s=T3(n,e,i),o=new Dd(n.quality==="low"?700:2e3);e.add(o.points);const a=X3(n,e,i),l=new k3(n,e,i,o),c=new m3(n,e,i,o,l.all.map(H=>H.position)),f=new O3(n,e,i,o),u=V3(n);e.add(u.group,u.scarf);const d=new H3(n,e,i,o),m=pA(n,e),p=new W3(n,e),x=new C3(n),v=o3(n),h=new jp(16763274,6,15,1.7);e.add(h);const g=new St({color:16769704,roughness:.4,emissive:16762986,emissiveIntensity:1.6}),y=new $e(new Ve(.03,.03,1,6).translate(0,.5,0),g);y.visible=!1,y.frustumCulled=!1,e.add(y);const M=[],E=()=>{M.length=0;for(const H of i.vents)M.push({x:H.x,z:H.z,from:H.top,to:H.top+34,radius:5.4});a.generators.forEach(H=>{H.running&&M.push({x:H.x+8,z:H.z-8,from:H.y,to:H.y+40,radius:4.6})})};E();let w=0,_=0,S=0,C=0,T=1,N=0,k=0,z=0,L=!1,B=!1,O=0,D=0,P=0,A=0,I=0,F=-1,q=-1,ae=0,X=-.12,le=6.2,pe=6.2,ce=0,de=20,ge=0,Je=0,Me=!0,ve=!1,xe=null,Pe=Bg(void 0),je=0,ht=0,Ke=0,dt=0,zt=0,wt=0,Ot=0,kt=0,Zt=0,$=0,Bt=0,rt=0,xt=0,Ce=0,pt=0,ze=0,Ze=!1,U=!1,b=!1,Z=!1,me=!1,he=!1,Te=-1,Ae=0;const ue=new G,ie=new G,Se=new G(i.lamp.x,i.lamp.top,i.lamp.z),V=new G,se=new G,re=new G,Ee=new G(0,0,-1),we=new G,W=new G,Q=new G,fe=new G,K=new G(0,1,0),_e=new Xe,Oe={hook:new G,stand:new G},ye=[],et=H=>{n.reducedMotion||(wt=Math.max(wt,H))},at=H=>{n.reducedMotion||(z=Math.max(z,H))},J=new eA(i,{jumped(){v.play("jump"),ie.copy(J.position).setY(J.position.y+.1),p.ring(ie,10470616,1.6,.3,.45)},landed(H){const te=Math.min(1,H/26);v.play("land",te),at(te*.16),zt=Math.max(zt,te),ie.copy(J.position).setY(J.position.y+.1),te>.3&&p.ring(ie,12374754,1.5+te*3,.4,.5);const{x:ne,y:Re,z:We}=J.position;for(let Ye=0;Ye<6+te*18;Ye+=1){const Qe=Math.random()*Math.PI*2,mt=2+te*3;o.emit({x:ne,y:Re+.15,z:We,vx:Math.cos(Qe)*mt,vy:.5,vz:Math.sin(Qe)*mt,life:.7,size:.7,r:.1,g:.12,b:.15,drag:3})}},opened(){v.play("open"),ie.copy(J.position).setY(J.position.y+1.4),p.ring(ie,16764554,3.2,.3,.5,t.quaternion)},folded(){v.play("fold"),I=Math.max(I,A),A=0},dashed(){v.play("dash"),ie.copy(J.position).setY(J.position.y+1),p.ring(ie,16754002,2.4,.28,.8,t.quaternion),p.glow(ie,16754002,60,9)},fired(){v.play("fire"),p.ring(J.anchor.hook,8057052,1.6,.35,.9,t.quaternion),p.glow(J.anchor.hook,8057052,50,7)},refused(){v.play("refused")},arrived(){v.play("arrive"),Je=.22,zt=.8,ie.copy(J.position).setY(J.position.y+.1),p.ring(ie,16764554,3,.35,.7),o.burst(J.position.x,J.position.y+.2,J.position.z,10,3,.4,.14,1.4,1,.5,-5)}}),Rt=H=>{const te=je;je=Math.min(1,je+H*Pe.spark),te<Jo&&je>=Jo&&(v.play("full"),x.once("flash",`Spark for a flash. ${x.How("secondary")}: it stuns guards, pops balloons and blinds a Glare.`,6.5))},qt=(H,te,ne)=>{Ot+=1,kt=_A;const Re=Math.min(5,1+Math.floor((Ot-1)/2)),We=Math.round(H*Re*Pe.worth);S+=We,p.say(Re>1?`${te} +${We} (x${Re})`:`${te} +${We}`,ne.x,ne.y,ne.z)},gn=(H,te,ne,Re)=>{if(L||N>0)return;T=Math.max(0,T-H*Pe.harm),T<.005&&(T=0),N=1.2,k=1,Ot=0,ue.set(te,0,ne),at(.3),et(.06),zt=.7,v.play("hurt"),p.glow(se,16734780,120,7);const We=Math.hypot(J.position.x-te,J.position.z-ne)||1;(J.mode==="ground"||J.mode==="air")&&(J.velocity.x+=(J.position.x-te)/We*Re,J.velocity.z+=(J.position.z-ne)/We*Re)},hi=H=>{p.glow(H.position,H.loose?16743002:16769146,130,8),p.ring(H.position,H.loose?16747114:16770442,3.6,.35,.9,t.quaternion)},Fn={touched(H){v.play("pop"),v.play("giggle"),hi(H),gn(Hg,H.position.x,H.position.z,3)},loosed(){v.play("loosed")},skimmed(H,te){Zt+=1,v.play("skim",.6+te*.6),p.glow(H.position,10479871,60,8),qt(20+Math.round(te*6)*5,te>.7?"Hair's breadth":"Near miss",H.position),Rt(.12+te*.12),x.once("skim","Flying close past a balloon earns Spark. So does knocking guards down.",5)}},$t={dash:"Knocked flat",drop:"From above",hook:"Hooked in",glide:"Fly-by",dazed:"Out cold",blast:"Own fireworks",shot:"Shot down"},Qt={hurt(H,te){J.dashTimer<=0&&gn(H,te.x,te.z,7)},noticed(){v.play("noticed")},threw(){v.play("throw")},burst(H){v.play("burst"),p.glow(H,8257440,60,7)},beat(H){v.play("beat"),at(H.distanceTo(J.position)<16?.14:0),p.glow(ie.set(H.x,H.y+.6,H.z),16752752,90,7)},clanged(H){v.play("clang"),et(.05),at(.16),J.dashTimer=0;const te=Math.hypot(J.position.x-H.x,J.position.z-H.z)||1;J.velocity.set((J.position.x-H.x)/te*11,0,(J.position.z-H.z)/te*11),p.glow(H,16769696,160,9),p.ring(H,16769696,2.8,.3,1,t.quaternion),o.burst(H.x,H.y,H.z,18,8,.4,.14,2.6,2,1,-9),p.say("Blocked: get behind",H.x,H.y+1.6,H.z,"bad")},downed(H,te){D+=1,ie.set(H.position.x,H.position.y+1.3,H.position.z),qt(H.drummer?150:75,$t[te],ie),Rt(H.drummer?.3:.2),T>0&&(T=Math.min(1,T+(H.drummer?.08:.04))),v.play("down"),et(H.drummer?.09:.06),at(.18),p.glow(ie,16761466,150,8),p.ring(ie,16767392,H.drummer?5:3.6,.35,.9,t.quaternion),o.burst(ie.x,ie.y,ie.z,H.drummer?40:22,7,.5,.2,2,1.4,.6,-6)}},ni={spotted(){v.play("spotted"),ze=2.2,f.stir(J.position),x.once("spotted",`A Glare has you. Put a wall between you, outrun it, or aim at its lamp and ${x.how("primary")}.`,6.5,!0)},fired(){v.play("rocket")},boomed(H){const te=H.distanceTo(se);v.play("boom",Math.max(.15,1-te/60)),p.glow(H,16752720,260,6),p.ring(H,16760960,6,.4,1,t.quaternion),at(Math.max(0,.3-te*.02)),te<2.7&&J.dashTimer<=0&&gn(.13,H.x,H.z,8),f.blast(H,3.4,Qt),c.popNear(H,3.4)},shed(H){c.release(J.position,5.4,Fn,H)},crashed(H){v.play("crash"),p.glow(H.position,16751178,1200,2.4),p.ring(H.position,16756848,16*H.size,.9,1),at(.5),f.blast(H.position,6*H.size,Qt)}},qn={taken(H,te){c.free(H.index),v.play("fuse"),p.glow(H.position,16760912,80,4),p.ring(H.position,16765040,3,.5,.8,t.quaternion),o.burst(H.position.x,H.position.y,H.position.z,40,9,.9,.2,2.6,1.7,.6,-3),T=Math.min(1,T+.06),qt(te?250:120,te?"Clean catch":"Fuse",H.position),Rt(te?.35:.12);const ne=l.needed(H.district)-l.held(H.district),Re=Jt[H.district];H.district!==O?x.say(`A fuse for ${Re}, for later.`,3.5):ne===0?x.now(`That is every fuse for ${Re}. Take them to its generator, under the amber beam.`,5.5):H.index===0?x.now(`A drummer has the next one. Jump his beat. His drum stops a dash: ${x.how("dash")} from behind, or drop on him.`,7.5):x.say(`${ne} more for ${Re}.`,3)},dropped(H){p.glow(H.position,16760912,140,4)}},un={position:J.position,velocity:J.velocity,dashing:!1,dropping:!1,arriving:!1,diving:!1,grounded:!0},Ls=(H,te,ne)=>{if(L)return;L=!0,B=H,v.crank(0),v.play(H?"win":"lose"),I=Math.max(I,A);let Re=Xg(w);if(H){const We=`quickest-${Pe.id}`,Ye=n.store.get(We),Qe=typeof Ye=="number"&&Ye>0?Ye:1/0;w<Qe?(n.store.set(We,Math.round(w)),Re+=Qe<1/0?" (new best)":""):Re+=` (best ${Xg(Qe)})`}n.end({won:H,title:te,reason:ne,results:[{label:"Time",value:Re},{label:"Districts lit",value:`${O} of ${Jt.length}`},{label:"Guards knocked down",value:String(D)},{label:"Glares brought down",value:String($)},{label:"Near misses",value:String(Zt)},{label:"Longest glide",value:`${Math.round(I)} m`}]})},ja=H=>{const te=a.generators[H];te.running=!0,te.charge=1,Ce=0,d.dismiss(),pt=7,Bt=Math.max(0,Bt-4.5),f.blast(ie.set(te.x,te.y,te.z),16,Qt),p.glow(ie.set(te.x,te.y+4,te.z),16767120,900,1.6),p.ring(ie,16767120,40,1.3,1),et(.12),s.power(H),O+=1,S+=Math.round((500+Math.max(0,Math.round(300-w)))*Pe.worth),T=Math.min(1,T+Pe.mend),E(),v.play("power"),at(.35),o.burst(te.x,te.y+3,te.z,90,14,1.4,.24,2.4,1.7,.7,-3),de=Math.max(de,9),ce=0,O===Jt.length?(a.setLamp("ready"),x.now("The whole city is lit. Now for the Dawn Lamp, on the tall north tower.",6)):(x.now(`${Jt[H]} is lit, and its fans push the gas back. ${Jt[O]} needs ${l.needed(O)} fuses.`,5.5),x.once("steam","Glide into the steam over a vent and it lifts you. The next fuse hangs in one.",5.5))},ki=(H,te)=>{Ee.set(-Math.sin(ae)*Math.cos(X),Math.sin(X),-Math.cos(ae)*Math.cos(X));const ne=J.mode==="glide",Re=t.aspect<.8,We=ne?0:Re?.45:.85;if(W.set(J.position.x+Math.cos(ae)*We,J.position.y+(ne?2.5:2.05),J.position.z-Math.sin(ae)*We),te)re.copy(W);else{const ke=1-Math.exp(-H*22);re.x+=(W.x-re.x)*ke,re.z+=(W.z-re.z)*ke,re.y+=(W.y-re.y)*(1-Math.exp(-H*15))}const Ye=ne?8.8:J.mode==="zip"?7.4:6.2;pe+=(Ye-pe)*(te?1:Math.min(1,H*4)),we.copy(Ee).negate();const Qe=i.ray(re,we,pe+.4,!0),mt=Qe?Math.max(1.1,Qe.distance-.35):pe;le=te||mt<le?mt:le+(mt-le)*Math.min(1,H*5),t.position.copy(re).addScaledVector(we,le),t.position.y=Math.max(1.5,t.position.y),z>.002&&(t.position.x+=(Math.random()-.5)*z,t.position.y+=(Math.random()-.5)*z,z*=Math.max(0,1-H*7)),fe.copy(t.position).add(Ee),t.lookAt(fe);const At=(Re?72:62)+(n.reducedMotion?0:Math.max(0,Math.min(1,(J.velocity.length()-12)/22))*13);t.fov+=(At-t.fov)*(te?1:Math.min(1,H*5)),t.updateProjectionMatrix(),t.updateMatrixWorld(!0)},Lu=H=>{const te=J.position;if(J.mode==="glide"&&!L)for(const ne of[-1,1])Math.random()>H*45||(u.wingTip(ne,fe),o.emit({x:fe.x,y:fe.y,z:fe.z,vx:0,vy:0,vz:0,life:.55,size:.2,r:.3,g:.42,b:.5}));if(J.dashTimer>0)for(let ne=0;ne<3;ne+=1)o.emit({x:te.x+(Math.random()-.5)*.6,y:te.y+.3+Math.random()*1.4,z:te.z+(Math.random()-.5)*.6,vx:0,vy:.2,vz:0,life:.4,size:.32,r:1.1,g:.65,b:.25});for(const ne of M){if(Math.hypot(ne.x-t.position.x,ne.z-t.position.z)>120||Math.random()>H*20)continue;const Re=Math.random()*Math.PI*2,We=Math.random()*ne.radius*.7;o.emit({x:ne.x+Math.cos(Re)*We,y:ne.from+.3,z:ne.z+Math.sin(Re)*We,vx:0,vy:9+Math.random()*5,vz:0,life:2.4,size:2,r:.1,g:.12,b:.13})}if((F>=0||b)&&Math.random()<H*40){const ne=b?a.lamp:a.generators[F];o.emit({x:ne.x-1.1+(Math.random()-.5),y:ne.y+1.3+(Math.random()-.5),z:ne.z+1.6,vx:(Math.random()-.5)*4,vy:2+Math.random()*2,vz:1+Math.random()*2,life:.6,size:.13,r:2.6,g:1.7,b:.6,lift:-9})}if(Math.random()<H*8){const ne=Math.random()*Math.PI*2,Re=4+Math.random()*16;o.emit({x:te.x+Math.cos(ne)*Re,y:te.y+Math.random()*8-2,z:te.z+Math.sin(ne)*Re,vx:1.2,vy:.1,vz:.6,life:4,size:.11,r:.3,g:.36,b:.45})}},Uo=H=>{_+=H,k=Math.max(0,k-H*2.4),ht=Math.max(0,ht-H*2.6),zt=Math.max(0,zt-H*4.5),p.update(H,t),e.fog&&m.update(H,_,Bt,J.position,e.fog.color);const te=Math.hypot(J.velocity.x,J.velocity.z),ne=F>=0||b?"crank":J.mode==="mantle"?"zip":J.mode;u.group.position.copy(J.position),u.group.rotation.y=J.facing;const Re=N>0&&!L&&!n.reducedMotion&&Math.floor(_*15)%2===0;if(u.group.visible=le>1.6&&!Re,u.scarf.visible=u.group.visible,u.update(H,_,{pose:ne,run:Math.min(1,te/ru),rising:J.velocity.y,bank:J.bank,dive:J.dive,dash:J.dashTimer>0?1:0,fallen:L&&!B&&T<=0,flash:ht,crouch:zt}),h.position.set(J.position.x+Math.sin(J.facing)*.5,J.position.y+3.4,J.position.z+Math.cos(J.facing)*.5),y.visible=J.mode==="zip",y.visible){u.hand(Q),fe.copy(J.anchor.hook).sub(Q).multiplyScalar(J.line);const ke=Math.max(.05,fe.length());y.position.copy(Q),y.quaternion.setFromUnitVectors(K,fe.divideScalar(ke)),y.scale.set(1,ke,1)}Lu(H);const We=(s.lit[0]+s.lit[1]+s.lit[2])/3;s.update(H,_),a.update(H,_,J.position,o),r.update(H,_,J.position,t,We),n.renderer.getDrawingBufferSize(_e),o.update(H,_e.y,t.fov);let Ye=0,Qe=!1;for(const ke of a.generators){const Et=Math.max(0,1-Math.hypot(ke.x-J.position.x,ke.y-J.position.y,ke.z-J.position.z)/40);Et>Ye&&(Ye=Et,Qe=ke.running)}const mt=L?0:Math.max(0,1-c.nearest(se)/26),De=L?0:Math.min(1,Math.max(0,J.velocity.length()-7)/24),At=L?0:b?1:F>=0?.85:d.boss?.8:d.locked?.6:0;Ae+=(At-Ae)*Math.min(1,H*(At>Ae?3:.7)),v.update(H,{lit:We,rush:De,hum:Ye,running:Qe,danger:mt,peak:Ae})};let Bi=null,el="";const Mi=new Xe,Iu=H=>{if(n.quality==="low"){H.render(e,t);return}H.getDrawingBufferSize(Mi),Bi||(Bi=new e3(H,new Wn(Mi.x,Mi.y,{type:Vn,samples:n.quality==="high"?4:0})),Bi.addPass(new t3(e,t)),Bi.addPass(new Ro(new Xe(Mi.x/2,Mi.y/2),.42,.65,1)),Bi.addPass(new i3));const te=`${Mi.x}x${Mi.y}`;te!==el&&(el=te,Bi.setSize(Mi.x,Mi.y)),Bi.render()},Gi=H=>Math.hypot(H.x-J.position.x,H.z-J.position.z),R=H=>{const te=n.hud,ne=O===Jt.length,Re=ne?0:l.needed(O),We=ne?0:l.held(O);te.objective(ne?he?"Hook the Big Top searchlight":me?"Wind the Dawn Lamp":"Reach the Dawn Lamp":We<Re?`${Jt[O]}: find the fuses`:`${Jt[O]}: restart the generator`),te.meter("health","Health",T),te.meter("spark",je>=Jo?"Spark: flash ready":"Spark",je),te.meter("dash","Dash",J.dashReady),te.meter("boss","Big Top",d.boss?d.boss.hearts/4:null),te.counter("districts","Districts lit",`${O} / ${Jt.length}`),te.counter("fuses","Fuses",ne?null:`${We} / ${Re}`),te.counter("score","Score",String(Math.floor(S))),te.crosshair(!L),ye.length=0;let Ye=null;if(!ne&&We>=Re){const _t=a.generators[O];Ye={x:_t.x,y:_t.y+4.6,z:_t.z,color:"rgba(255, 158, 96, 0.98)",quiet:!0},ye.push(Ye)}else for(const _t of l.all){if(_t.district!==O||_t.state==="held"||_t.state==="reeling")continue;const vn={x:_t.position.x,y:_t.position.y+1.8,z:_t.position.z,color:"rgba(255, 208, 104, 1)",quiet:!0};ye.push(vn),(!Ye||Gi(vn)<Gi(Ye))&&(Ye=vn)}Ye&&(Ye.quiet=!1);for(const _t of d.ships)_t.state==="hunting"&&ye.push({x:_t.position.x,y:_t.position.y,z:_t.position.z,color:"rgba(255, 138, 120, 1)",quiet:!0});ne&&ye.push({x:a.lamp.x,y:a.lamp.y+6,z:a.lamp.z,color:"rgba(255, 222, 140, 1)",urgent:!0});const Qe=F>=0?F:q,mt=b||Z&&a.lamp.charge>0,De=mt?a.lamp:Qe>=0&&!a.generators[Qe].running&&(F>=0||a.generators[Qe].charge>0)?a.generators[Qe]:null,Et=(J.mode==="glide"||J.mode==="air")&&J.velocity.y<1&&i.floor(J.position.x,J.position.z,J.position.y,0,.1)<0?Math.max(0,1-(J.position.y-Math.max(Pg,m.level))/15):0;let it=null;if(xe){const _t=xe.kind==="balloon"?xe.balloon.position:xe.kind==="ship"?xe.ship.lamp:xe.hand.chest;it={x:_t.x,y:_t.y,z:_t.z,pop:!0}}else ve&&(it={x:Oe.hook.x,y:Oe.hook.y,z:Oe.hook.z,pop:!1});$3(te.canvas,te.layout(),{camera:t,markers:ye,playerX:J.position.x,playerZ:J.position.z,health:T,hurt:k,hurtX:ue.x,hurtZ:ue.z,hook:it,lock:d.lock,locked:d.locked,words:p.words,gassed:rt,flash:ht,street:rt>.1?1:Et>.02?Et:ze>0?Math.min(1,ze):0,streetWords:rt>.1?"In the gas: climb out":Et>.02?"Too low: grapple a roof":"Spotted: break the beam",channel:De?{x:De.x,y:De.y+(mt?5.6:3.6),z:De.z,progress:De.charge}:null,reducedMotion:n.reducedMotion,time:_})},Y=()=>{w>.4&&x.once("start",`Fly to the gold beam. ${x.How("jump")} at the edge, then again in the air to open your wing.`,6.5,!0),l.all[0].state==="waiting"&&J.position.distanceTo(l.all[0].position)<46&&x.once("fuse",`Fly through the fuse, under its balloons. Or aim at them and ${x.how("primary")} to pop both.`,6.5),w>17&&x.once("climb",`To climb, aim at a roof edge until the brackets show, then ${x.how("primary")}.`,5.5),Bt>.8&&x.once("gas","Laughing gas is filling the streets, and it climbs. Lighting a district pushes it back.",5.5)},oe=()=>{if(Ke>0)return;if(je<Jo){Ke=.4,v.play("refused"),p.say("Not enough Spark",se.x,se.y+1.6,se.z,"bad");return}je-=Jo,Ke=.7,ht=1,v.play("flash"),at(.12),p.flash(se,Ys),ie.copy(J.position).setY(J.position.y+.15),p.ring(ie,12577279,Ys,.5,1),o.burst(se.x,se.y,se.z,60,17,.7,.2,1.6,2,2.6,-2);const H=f.dazzle(J.position,Ys,4),te=c.popNear(se,Ys*.8),ne=d.dazzle(J.position,46,5);if(d.douse(se,Ys),P+=te,te>0&&v.play("pop"),H+te+ne>0&&qt(15*(H+te+ne),"Flash",se),F>=0||b){const Re=b?a.lamp:a.generators[F];he||(Re.charge=Math.min(.999,Re.charge+(b?Gg*.4:Gg))),p.say(he?"Still jammed":"Kicked on",Re.x,Re.y+5,Re.z)}},j=(H,te)=>{const ne=J.mode==="ground",Re=ke=>ne&&Gi(ke)<mA&&Math.abs(J.position.y-ke.y)<1.2;let We=-1,Ye=-1;if(a.generators.forEach((ke,Et)=>{ke.wanted=Et===O,!(ke.running||!Re(ke))&&(Et===O&&l.held(Et)>=l.needed(Et)?We=Et:Ye=Et)}),Ye>=0&&Ye!==Te){const ke=l.needed(Ye)-l.held(Ye);x.now(Ye!==O?`The current runs north: light ${Jt[O]} first.`:`This one is missing ${ke} ${ke===1?"fuse":"fuses"}. Follow the gold beams.`,4)}Te=Ye,We>=0&&We!==q&&x.once(`crank${We}`,`${x.How("use")} to restart the ${Jt[We]} generator. The noise will bring them.`,4,!0),q=We;const Qe=O===Jt.length,mt=Z;Z=Qe&&Re(a.lamp),Z&&(me=!0),Z&&!mt&&x.once("lamp",`${x.How("use")} to wind the Dawn Lamp. Bring the Big Top down and it winds twice as fast.`,7,!0);const De=F>=0||b,At=te.held("use")&&k<.5;if(F=We>=0&&At?We:-1,b=Z&&At,J.planted=F>=0||b,F>=0||b){const ke=b?a.lamp:a.generators[F],Et=b?i.lamp:i.generators[F];if(!De&&(f.alarm(Et,J.position),ke.charge<.02))for(let tn=0;tn<=Math.min(2,O);tn+=1)c.release(J.position,4.6+O*.5,Fn);const it=b?aA/(U?2:1):Pe.crank,_t=d.boss,vn=b&&_t?MA[4-_t.hearts]??1:1;ke.charge<vn&&(ke.charge=Math.min(vn,ke.charge+H/it));const Hi=ke.charge>=vn&&vn<1;Hi&&!he&&(v.play("clang"),at(.15),p.say("Jammed",ke.x,ke.y+5,ke.z,"bad"),x.now(`The Big Top has jammed the lamp. Aim at its searchlight and ${x.how("primary")} to free it.`,6)),he=Hi;const ct=b?SA:yA[F];Ce<ct.length&&ke.charge>=ct[Ce]&&(Ce+=1,f.drop(Et,Pe.drops[O],J.position)>0&&(v.play("drop"),x.once("drop","Guards, coming down by balloon. Keep cranking, and flash: it stuns them and kicks the machine on.",6,!0))),J.facing=Math.atan2(ke.x-J.position.x,ke.z-J.position.z),F>=0&&ke.charge>=1&&(ja(F),F=-1,J.planted=!1)}v.crank(b?a.lamp.charge+.02:F>=0?a.generators[F].charge+.02:0)},ee=H=>{let te=null,ne=1/0;const Re=c.inSight(t.position,Ee,H,Xf);Re&&(te={kind:"balloon",balloon:Re},ne=Re.position.distanceTo(t.position));const We=d.inSight(t.position,Ee,H,Xf+4);We&&We.distance<ne&&(te={kind:"ship",ship:We.ship},ne=We.distance);const Ye=f.inSight(t.position,Ee,H,Xf);return Ye&&Ye.distance<ne&&(te={kind:"hand",hand:Ye.hand}),te},Ie=H=>{dt=.28,v.play("fire");const te=H.kind==="balloon"?H.balloon.position:H.kind==="ship"?H.ship.lamp:H.hand.chest;u.hand(Q),fe.copy(te).sub(Q);for(let ne=0;ne<18;ne+=1)o.emit({x:Q.x+fe.x*ne/18,y:Q.y+fe.y*ne/18,z:Q.z+fe.z*ne/18,vx:0,vy:0,vz:0,life:.28,size:.24,r:1.6,g:1.1,b:.5});if(H.kind==="balloon")c.pop(H.balloon),P+=1,v.play("pop"),hi(H.balloon),qt(25,"Pop",H.balloon.position),Rt(.07);else if(H.kind==="hand")v.play("pop"),p.ring(te,16747114,4,.35,.9,t.quaternion),f.shoot(H.hand,Qt);else{const{ship:ne}=H;v.play("shot"),et(.07),at(.12),p.glow(ne.lamp,16773312,420,6),p.ring(ne.lamp,16773312,4*ne.size,.4,1,t.quaternion);const Re=d.strike(ne);if(qt(Re?ne.boss?800:250:80,Re?ne.boss?"Big Top down":"Glare down":"Lamp out",ne.lamp),Rt(Re?.4:.15),!Re)return;$+=1,ne.boss?(U=!0,x.now("The Big Top is down. The Dawn Lamp winds twice as fast now.",5)):pt=34}},Be=H=>{if(O===Jt.length)!Ze&&Gi(a.lamp)<105&&(Ze=!0,d.send(1,!0,Se),Pe.id==="fierce"&&d.send(1,!1,J.position),v.play("spotted"),x.now("The Big Top, over the Dawn Lamp. Hook its lamp whenever it is lit, or wind under fire.",6.5));else{pt-=H;const te=Pe.glares[O];pt<=0&&d.flying<te&&(pt=34,d.send(te-d.flying,!1,J.position),x.once("glare","A Glare: an airship with a searchlight. Stay out of the beam, or hook its lamp twice to bring it down.",6.5))}d.update(H,_,se,Se,Pe.temper*(1+O*.06),Pe.lock,t.position,ni)},Le=H=>{w>oA&&(Bt=Math.min(sA,Bt+Pe.tide/60*H));const te=m.level>.5&&J.position.y<m.level+.2;rt+=((te?1:0)-rt)*Math.min(1,H*(te?6:2.5)),te&&(T=Math.max(0,T-.13*Pe.harm*H),xt-=H,xt<=0&&(xt=1.3,v.play("cough")))},Ue={scene:e,camera:t,render:Iu,start(H){Pe=Bg(H.difficulty),f.beats=Pe.beats;const{start:te}=i;J.reset(te.x,te.top,te.z-3),w=0,S=0,C=0,T=1,N=0,k=0,z=0,L=!1,B=!1,O=0,D=0,P=0,A=0,I=0,F=-1,q=-1,ce=0,de=20,ge=0,Je=0,Me=!0,je=0,ht=0,Ke=0,dt=0,zt=0,wt=0,Ot=0,kt=0,Zt=0,$=0,Bt=0,rt=0,xt=0,Ce=0,pt=25,ze=0,Ze=!1,U=!1,b=!1,Z=!1,me=!1,he=!1,Te=-1,Ae=0,ve=!1,xe=null,V.copy(J.position),ae=0,X=-.1,s.reset(),a.reset(),c.reset(),f.reset(),l.reset(),d.reset(),m.reset(),p.clear(),x.reset(),o.clear(),E(),v.crank(0),ki(1,!0)},update(H,te){w+=H;const ne=wt>0?H*.1:H;wt=Math.max(0,wt-H),x.device=te.device,x.update(H),Ke=Math.max(0,Ke-ne),dt=Math.max(0,dt-ne),ze=Math.max(0,ze-ne),kt-=ne,kt<=0&&(Ot=0),N=Math.max(0,N-ne),Je=Math.max(0,Je-ne),ae-=te.look.x,J.mode==="glide"&&(ae-=te.move.x*1.25*ne),X=Math.max(-1.25,Math.min(1.1,X+te.look.y)),j(ne,te),te.pressed("secondary")&&oe();const Re=le+.6,We=J.mode!=="zip"&&J.mode!=="mantle",Ye=We&&!J.planted;xe=We?ee(Re):null,ve=Ye&&J.aim(t.position,Ee,Re,Oe),xe&&te.pressed("primary")?(dt<=0&&Ie(xe),xe=null,J.update(ne,{move:te.move,look:te.look,device:te.device,held:it=>te.held(it),pressed:it=>it!=="primary"&&te.pressed(it)},ae,X,null,M)):J.update(ne,te,ae,X,ve?Oe:null,M),J.dashReady>=1&&!Me&&v.play("ready"),Me=J.dashReady>=1,J.position.x=Math.max(-Vg,Math.min(Vg,J.position.x)),J.position.z=Math.max(-Wg,Math.min(Wg,J.position.z));const Qe=Math.hypot(J.velocity.x,J.velocity.z);J.mode==="glide"&&(A+=Qe*ne),J.mode==="ground"&&Qe>2&&(ge+=Qe*ne,ge>2.1&&(ge=0,v.play("step",.7))),se.set(J.position.x,J.position.y+1,J.position.z),J.position.distanceTo(V)>gA?(V.copy(J.position),ce=0):ce+=ne;const mt=ce>vA,De=21-O*3;de-=ne*(mt?De/xA:1),mt&&c.hurry(6.5),de<=0&&(de=De,c.chasing<3+O&&c.release(J.position,4.2+O*.6,Fn));const At=J.velocity.length();c.fast=J.mode!=="ground"&&At>10,c.update(ne,_,se,Fn),l.update(ne,_,se,O,t,it=>c.holding(it),it=>f.carrier(it),qn),Be(ne),Le(ne),un.grounded=J.mode==="ground",un.diving=J.mode==="glide"&&At>13,un.dashing=J.dashTimer>0,un.dropping=J.mode==="air"&&J.velocity.y<-5,un.arriving=Je>0||J.mode==="mantle",f.update(ne,_,un,t.position,Pe.temper*(1+O*.12),Qt),ki(ne,!1),Uo(ne),Y();let ke=0,Et=0;for(let it=0;it<Jt.length;it+=1)ke+=Math.min(it<O||it===O?9:0,l.held(it))+(it<O?1.5:0);if(O===Jt.length)Et=Math.max(0,1-Gi(a.lamp)/260)*.6+a.lamp.charge*1.8;else if(l.held(O)>=l.needed(O))Et=Math.max(0,1-Gi(a.generators[O])/260)*.3+a.generators[O].charge*1.1;else{let it=260;for(const _t of l.all)_t.district===O&&_t.state!=="held"&&(it=Math.min(it,Gi(_t.position)));Et=Math.max(0,1-it/260)*.7}if(C=Math.max(C,Math.min(.99,(ke+Et)/(l.all.length+Jt.length*1.5+2.5))),a.lamp.charge>=1){C=1,f.blast(Se,30,Qt),S+=Math.round((1e3+Math.max(0,Math.round((480-w)*3))+Math.round(T*400))*Pe.worth),a.setLamp("burning"),d.dismiss(),p.glow(ie.set(a.lamp.x,a.lamp.y+5,a.lamp.z),16769184,1600,.8),p.ring(ie,16769184,60,1.8,1),R(),Ls(!0,"Dawn over Vesper",U?"Three districts lit, the Big Top brought down, and the Dawn Lamp burns on the clouds.":"Three districts lit, and the Dawn Lamp burns on the clouds for the whole city to see.");return}R(),J.position.y<=Pg?Ls(!1,"Lost to the street",O===0?"You fell between the towers. Aim at a roof edge and use the hook before you drop too low.":`You fell between the towers with ${O} of ${Jt.length} districts lit.`):T<=0&&Ls(!1,"The gas got you",O===0?"Laughing too hard to stand, and the city is still dark. Balloons gather when you stop: keep moving.":`Laughing too hard to stand, with ${O} of ${Jt.length} districts lit.`)},idle(H){ae+=H*(n.reducedMotion?.015:.06),X+=((B?.14:-.1)-X)*Math.min(1,H*.8),J.velocity.set(0,0,0),J.dashTimer=0,(!L||B)&&(J.mode="ground"),F=-1,b=!1,rt=0,N=0,c.update(H,_,null,null),f.update(H,_,null,t.position,1,Qt),l.update(H,_,null,L?O:0,t,te=>c.holding(te),te=>f.carrier(te),null),d.update(H,_,null,L?J.position:Se,1,1,t.position,null),ki(H,!1),Uo(H),q3(n.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(S)),progress:C,health:T,stats:{runSpeed:ru,jumpSpeed:t1,glideSpeed:Ud,grappleRange:Nd,dashRecharge:n1,crankSeconds:Pe.crank,hitsToFall:Math.ceil(1/(Hg*Pe.harm)),districtsLit:O,guardsDowned:D,balloonsPopped:P,spark:Math.round(je*100)/100,flashRange:Ys,fusesHeld:l.all.filter(H=>H.state==="held").length,gasLevel:Math.round(m.level*10)/10,glaresDowned:$,nearMisses:Zt}}}},{start:He}=i;return J.reset(He.x,He.top,He.z-3),ae=.55,ki(1,!0),Ue}const EA={title:"Vesper Blackout",tagline:"Bring the lights back, roof by roof",briefing:"Doctor Giggle has cut the power to Vesper and hung laughing-gas balloons over its roofs. Glide and grapple to each district's fuses, restart its generator, then light the Dawn Lamp. Do not touch the balloons, and do not fall.",theme:{accent:"#ffc268",ink:"#f1ece0",surface:"#0b1822"},actions:{primary:"Hook",secondary:"Flash",jump:"Jump",dash:"Dash",use:"Crank"},options:[rA],setup:wA},TA=["primary","secondary","jump","dash","use"],Yg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],qg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},ec={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},bA={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Yf=56,AA=.16;class RA{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Yf);this.stickVector={x:s/a*(l/Yf),y:-o/a*(l/Yf)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,m;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const p of t)ec[p]&&a.add(ec[p]);for(const p of this.tapped)ec[p]&&a.add(ec[p]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const p of l){if(!p||!p.connected)continue;const x=E=>Math.abs(p.axes[E]??0)>AA?p.axes[E]:0,v=x(0),h=x(1),g=x(2),y=x(3);let M=v!==0||h!==0||g!==0||y!==0;i+=v,r-=h,s+=g*2.6*e,o-=y*1.8*e;for(const[E,w]of Object.entries(bA))(d=p.buttons[Number(E)])!=null&&d.pressed&&(a.add(w),M=!0);(m=p.buttons[9])!=null&&m.pressed&&(c=!0),M&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const u=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*u,y:o*u*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const CA=[],qf={items:CA},$g=qf==null?void 0:qf.items,rm=(Array.isArray($g)?$g:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),PA=new Set(rm.map(n=>n.id)),Kg=rm.some(n=>n.kind==="coin"),tc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},LA={low:1,medium:1.5,high:2},IA={low:1e6,medium:16e5,high:16e5},Fd=new Set,zn=n=>(n&&Fd.size<4e3&&Fd.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Fd],writable:!1,configurable:!1});function Ne(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function DA(n,e){var we;await b1();let t={...tc},i={},r=0;try{const W=JSON.parse(bn.loadSaved()||"{}");if(W&&typeof W=="object"){const Q=W.settings||{};t={volume:typeof Q.volume=="number"?Math.min(1,Math.max(0,Q.volume)):tc.volume,sensitivity:typeof Q.sensitivity=="number"?Math.min(3,Math.max(.2,Q.sensitivity)):tc.sensitivity,invertY:Q.invertY===!0,quality:["low","medium","high"].includes(Q.quality)?Q.quality:tc.quality,reducedMotion:typeof Q.reducedMotion=="boolean"?Q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},W.store&&typeof W.store=="object"&&(i=W.store),typeof W.best=="number"&&Number.isFinite(W.best)&&(r=Math.max(0,Math.floor(W.best)))}}catch{}const s=()=>bn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Ne("canvas",{id:"toki-view",tabindex:0}),f=Ne("canvas",{id:"toki-hud-canvas"}),u=Ne("div",{class:"toki-objective"}),d=Ne("div",{class:"toki-meters"}),m=Ne("div",{class:"toki-counters"}),p=Ne("div",{class:"toki-say",role:"status"}),x=Ne("div",{class:"toki-crosshair",hidden:!0}),v=Ne("div",{class:"toki-say-room"},[p]),h=Ne("div",{id:"toki-hud"},[u,d,m,v,x]),g=Ne("div",{class:"toki-safe"}),y=Ne("div",{class:"toki-stick",hidden:!0},[Ne("div",{class:"toki-knob"})]),M=Ne("div",{class:"toki-touch-buttons",hidden:!0}),E=Ne("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>kt()}),w=Ne("div",{id:"toki-screen",hidden:!0}),_=Ne("div",{id:"toki-shell"},[c,f,h,y,M,E,w,g]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const S=new $b({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=h_,S.toneMapping=wu,S.info.autoReset=!1;let C=1,T=0,N=!1;const k=()=>{const W=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Q=Math.sqrt(IA[t.quality]/W),fe=Math.min(window.devicePixelRatio||1,LA[t.quality],Q)*C;Math.abs(fe-S.getPixelRatio())>.01&&S.setPixelRatio(fe)};k();const z=new AudioContext,L=z.createGain(),B=z.createAnalyser();B.fftSize=512,L.gain.value=t.volume,L.connect(B),B.connect(z.destination);const O=new Float32Array(B.fftSize);let D=0;const P=new Map,A=new Map;let I=0,F=null,q=!1;const ae=[],X=()=>{const W=_.getBoundingClientRect(),Q=e.clientWidth||1,fe=e.clientHeight||1,K=qn=>{const un=qn.getBoundingClientRect();return un.width<1||un.height<1?null:Object.freeze({left:Math.floor(un.left-W.left),top:Math.floor(un.top-W.top),right:Math.ceil(un.right-W.left),bottom:Math.ceil(un.bottom-W.top)})},_e=window.getComputedStyle(g),Oe=qn=>Math.max(0,Math.round(parseFloat(qn)||0)),ye=Object.freeze({top:Oe(_e.paddingTop),right:Oe(_e.paddingRight),bottom:Oe(_e.paddingBottom),left:Oe(_e.paddingLeft)}),et=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),at=K(u),J=K(d),Rt=K(m),qt=K(v),gn=K(M),hi=K(E);let Fn=ye.left,$t=ye.top,Qt=Q-ye.right,ni=fe-ye.bottom;for(const qn of[at,hi,Rt,J,qt])qn&&(qn.top+qn.bottom<fe?$t=Math.max($t,qn.bottom):ni=Math.min(ni,qn.top));return gn&&gn.top<ni&&gn.bottom>$t&&((gn.left-Fn)*(ni-$t)>=(Qt-Fn)*(gn.top-$t)?Qt=Math.min(Qt,gn.left):ni=gn.top),Qt=Math.max(Fn,Qt),ni=Math.max($t,ni),Object.freeze({width:Q,height:fe,shape:et==="upright"||et==="short"?et:"wide",touch:!E.hidden,inset:ye,objective:at,meters:J,counters:Rt,say:qt,actions:gn,pause:hi,free:Object.freeze({left:Fn,top:$t,right:Qt,bottom:ni})})},le={layout(){return F??(F=X())},onLayout(W){typeof W=="function"&&ae.length<8&&ae.push(W)},objective(W){u.textContent!==W&&(F=null),u.textContent=zn(W),u.hidden=!W},meter(W,Q,fe){let K=P.get(W);if(fe===null){K==null||K.row.remove(),P.delete(W),F=null;return}if(!K){F=null;const _e=Ne("div",{class:"toki-meter-fill"}),Oe=Ne("div",{class:"toki-meter"},[Ne("span",{text:zn(Q)}),Ne("div",{class:"toki-meter-track"},[_e])]);d.append(Oe),K={row:Oe,fill:_e},P.set(W,K)}K.fill.style.width=`${Math.round(Math.min(1,Math.max(0,fe))*100)}%`},counter(W,Q,fe){let K=A.get(W);if(fe===null){K==null||K.row.remove(),A.delete(W),F=null;return}if(!K){F=null;const _e=Ne("strong"),Oe=Ne("div",{class:"toki-counter"},[Ne("span",{text:zn(Q)}),_e]);m.append(Oe),K={row:Oe,value:_e},A.set(W,K)}K.value.textContent!==fe&&((K.value.textContent||"").length!==fe.length&&(F=null),K.value.textContent=zn(fe))},say(W,Q=4){p.textContent=zn(W),p.hidden=!W,F=null,window.clearTimeout(I),W&&(I=window.setTimeout(()=>{p.hidden=!0,F=null},Q*1e3))},crosshair(W){x.hidden=!W},canvas:f},pe=()=>{var W;le.objective("");for(const Q of[...P.keys()])le.meter(Q,"",null);for(const Q of[...A.keys()])le.counter(Q,"",null);le.say(""),le.crosshair(!1),(W=f.getContext("2d"))==null||W.clearRect(0,0,f.width,f.height)};let ce=a?"preview":"title",de=!1,ge={title:"",reason:"",results:[],newBest:!1};const Je=(W,Q)=>typeof W=="string"||typeof W=="number"?String(W).replace(/\s+/g," ").trim().slice(0,Q):"",Me={renderer:S,audio:{ctx:z,out:L},hud:le,owns:W=>PA.has(W)&&bn.owns(W),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(W,Q){const fe=document.createElement("canvas");return fe.width=Math.max(1,Math.min(4096,Math.floor(W))),fe.height=Math.max(1,Math.min(4096,Math.floor(Q))),fe},end(W){if(ce!=="playing")return;ce="ended",de=!!(W!=null&&W.won),xe.releaseAll(),ht();const Q=Math.max(0,Math.floor(Ke.snapshot().score||0)),fe=(Array.isArray(W==null?void 0:W.results)?W.results:[]).slice(0,6).map(_e=>({label:Je(_e==null?void 0:_e.label,24),value:Je(_e==null?void 0:_e.value,24)})).filter(_e=>_e.label&&_e.value),K=Q>r;K&&(r=Q,s()),ge={title:Je(W==null?void 0:W.title,40),reason:Je(W==null?void 0:W.reason,160),results:fe,newBest:K},bn.gameOver(Q,de),me("ended")},store:{get:W=>i[W],set(W,Q){W.length>32||Object.keys(i).length>=16&&!(W in i)||(i[W]=typeof Q=="string"?Q.slice(0,120):Q,s())}}};if(a){const W=(o.get("preview")||"").split(",").filter(Boolean);bn.setOwnedForPreview(W),h.hidden=!0;const Q=new $p;Q.background=new qe(1645345),Q.add(new k_(14673663,2105898,1.1));const fe=new Pd(16777215,2.4);fe.position.set(3,5,4),fe.castShadow=!0,Q.add(fe);const K=new Pd(10467327,1.2);K.position.set(-4,2,-3),Q.add(K);const _e=new $e(new Ps(1.6,48),new St({color:2369070,roughness:.9}));_e.rotation.x=-Math.PI/2,_e.receiveShadow=!0,Q.add(_e);const Oe=n.preview?n.preview(Me,W):new on,ye=new rs().setFromObject(Oe),et=ye.getSize(new G),at=ye.getCenter(new G),J=1.5/Math.max(et.x,et.y,et.z,.001),Rt=new on;Oe.position.sub(at),Rt.add(Oe),Rt.scale.setScalar(J),Rt.position.y=et.y*J/2+.02,Q.add(Rt);const qt=new Zn(38,1,.1,50);qt.position.set(2.1,1.5,2.6),qt.lookAt(0,.7,0);const gn=()=>{const $t=e.clientWidth||1,Qt=e.clientHeight||1;S.setSize($t,Qt,!1),qt.aspect=$t/Qt,qt.updateProjectionMatrix()};new ResizeObserver(gn).observe(e),gn();let hi=0;const Fn=$t=>{l||(Rt.rotation.y=$t*6e-4),S.info.reset(),S.render(Q,qt),hi+=1,bn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:hi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:rc,audioPeak:0,camera:[qt.position.x,qt.position.y,qt.position.z],yaw:0,pitch:0,device:"keyboard"}),hi===3&&bn.ready(),window.requestAnimationFrame(Fn)};window.requestAnimationFrame(Fn);return}const ve=TA.filter(W=>typeof n.actions[W]=="string"),xe=new RA({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ce==="playing"?kt():ce==="paused"&&rt==="pause"&&Zt()},onTouch:()=>{xt=!0,Ce()},onStick:W=>{y.hidden=!W,W&&(y.style.left=`${W.x}px`,y.style.top=`${W.y}px`,y.firstElementChild.style.transform=`translate(${W.dx}px, ${W.dy}px)`)}});for(const W of ve){const Q=Ne("button",{type:"button",class:`toki-touch toki-touch-${W}`,text:zn(n.actions[W])}),fe=K=>_e=>{_e.preventDefault(),xe.setTouchAction(W,K)};Q.addEventListener("pointerdown",fe(!0));for(const K of["pointerup","pointercancel","pointerleave"])Q.addEventListener(K,fe(!1));M.append(Q)}let Pe=!1;const je=()=>{var W;if(xe.device==="keyboard")try{const Q=c.requestPointerLock();(W=Q==null?void 0:Q.catch)==null||W.call(Q,()=>{})}catch{}},ht=()=>{document.pointerLockElement&&document.exitPointerLock(),Pe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?Pe=!0:Pe&&ce==="playing"&&(Pe=!1,kt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ce==="playing"&&kt()}),c.addEventListener("pointerdown",W=>{window.focus(),ce==="playing"&&W.pointerType==="mouse"&&je()});const Ke=n.setup(Me),dt={};for(const W of n.options||[])dt[W.id]=((we=W.choices[0])==null?void 0:we.id)??"";let zt=0,wt=0;const Ot=()=>{pe(),xe.releaseAll(),Ke.start({...dt}),zt=0,wt=0,D=0,ce="playing",me(null),z.resume(),bn.gameplayStart(),je(),N=!1,T=0},kt=()=>{ce==="playing"&&(ce="paused",xe.releaseAll(),ht(),z.suspend(),me("pause"))},Zt=()=>{ce==="paused"&&(ce="playing",me(null),z.resume(),je())},$=()=>{pe(),ce="title",z.resume(),me("title")};bn.onPause(()=>kt()),bn.onContinue(()=>{ce!=="ended"||de||!Kg||!Ke.resume||(xe.releaseAll(),Ke.resume(),ce="playing",me(null),z.resume())}),window.addEventListener("keydown",W=>{W.code!=="Enter"||W.repeat||rt!=="title"&&rt!=="ended"&&rt!=="pause"||(W.preventDefault(),rt==="pause"?Zt():Ot())});const Bt=W=>{var Q;W&&(window.parent===window||(Q=navigator.userActivation)!=null&&Q.hasBeenActive)&&W.focus({preventScroll:!0})};let rt=null,xt=!1;function Ce(){const W=xt&&rt===null;M.hidden===W&&(F=null,q=!0),M.hidden=!W,E.hidden=!W}let pt="title";const ze=(W,Q,fe,K=!1)=>Ne("button",{id:W,type:"button",class:K?"toki-button toki-primary":"toki-button",text:Q,onclick:fe}),Ze=(W,Q,fe,K)=>Ne("div",{class:"toki-field"},[Ne("span",{class:"toki-label",text:W}),Ne("div",{class:"toki-segmented",role:"group","aria-label":W},Q.map(_e=>Ne("button",{type:"button",class:"toki-segment","aria-pressed":String(fe()===_e.id),text:_e.label,onclick:()=>{K(_e.id),me(rt)}})))]),U=(W,Q,fe,K,_e,Oe)=>{const ye=Ne("input",{type:"range",min:Q,max:fe,step:K,value:_e,"aria-label":W,oninput:()=>{Oe(Number(ye.value)),s()}});return Ne("label",{class:"toki-field"},[Ne("span",{class:"toki-label",text:W}),ye])},b=(W,Q,fe)=>{const K=Ne("input",{type:"checkbox","aria-label":W,oninput:()=>{fe(K.checked),s()}});return K.checked=Q,Ne("label",{class:"toki-field toki-toggle"},[Ne("span",{class:"toki-label",text:W}),K])},Z=()=>rm.length>0&&bn.hasStore()?ze("toki-store","Store",()=>bn.openStore()):null;function me(W){if(rt=W,Ce(),w.hidden=W===null,w.dataset.screen=W??"",h.hidden=ce!=="playing"&&ce!=="paused",F=null,W===null){w.replaceChildren(),Bt(c);return}let Q;if(W==="title")Q=Ne("div",{class:"toki-panel toki-title"},[Ne("h1",{text:zn(n.title)}),Ne("p",{class:"toki-tagline",text:zn(n.tagline)}),Ne("p",{class:"toki-briefing",text:zn(n.briefing)}),...(n.options||[]).map(fe=>Ze(zn(fe.label),fe.choices.map(K=>({id:K.id,label:zn(K.label)})),()=>dt[fe.id],K=>{dt[fe.id]=K})),Ne("div",{class:"toki-row"},[ze("toki-play","Play",Ot,!0),Z(),ze("toki-settings","Settings",()=>{pt="title",me("settings")}),ze("toki-controls","Controls",()=>{pt="title",me("controls")})])]);else if(W==="pause")Q=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Paused"}),Ne("div",{class:"toki-column"},[ze("toki-resume","Resume",Zt,!0),Z(),ze("toki-settings","Settings",()=>{pt="pause",me("settings")}),ze("toki-controls","Controls",()=>{pt="pause",me("controls")}),ze("toki-restart","Restart",Ot),ze("toki-title","Quit to title",$)])]);else if(W==="ended"){const fe=Math.max(0,Math.floor(Ke.snapshot().score||0)),K=_e=>_e.toLocaleString("en-US");Q=Ne("div",{class:`toki-panel toki-ended ${de?"toki-won":"toki-lost"}`},[Ne("p",{class:"toki-tagline",text:de?"Run complete":"Run over"}),Ne("h2",{text:zn(ge.title)||(de?"You made it":"Not this time")}),ge.reason?Ne("p",{class:"toki-briefing",text:zn(ge.reason)}):null,Ne("div",{class:"toki-scoreline"},[Ne("div",{class:"toki-score"},[Ne("span",{class:"toki-label",text:"Score"}),Ne("strong",{text:K(fe)})]),Ne("div",{class:"toki-score toki-best"},[Ne("span",{class:"toki-label",text:ge.newBest?"New best":"Best"}),Ne("strong",{text:K(Math.max(r,fe))})])]),ge.results.length?Ne("dl",{class:"toki-results"},ge.results.flatMap(_e=>[Ne("dt",{text:zn(_e.label)}),Ne("dd",{text:zn(_e.value)})])):null,Ne("div",{class:"toki-row"},[ze("toki-again","Play again",Ot,!0),!de&&Kg&&Ke.resume&&bn.hasContinue()?ze("toki-continue","Continue",()=>bn.offerContinue()):null,Z(),ze("toki-title","Title",$)])])}else if(W==="settings")Q=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Settings"}),U("Volume",0,1,.05,t.volume,fe=>{t.volume=fe,L.gain.value=fe}),U("Look sensitivity",.2,3,.1,t.sensitivity,fe=>{t.sensitivity=fe}),b("Invert look up and down",t.invertY,fe=>{t.invertY=fe}),Ze("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,fe=>{t.quality=fe,S.shadowMap.enabled=fe!=="low",C=1,N=!1,T=0,k(),s()}),b("Reduce motion",t.reducedMotion,fe=>{t.reducedMotion=fe}),Ne("div",{class:"toki-row"},[ze("toki-back","Back",()=>me(pt),!0)])]);else{const fe=[["Move",Yg[0][1],"Left stick"],["Look",Yg[1][1],"Right stick"],...ve.map(K=>[n.actions[K],qg[K].keyboard,qg[K].controller]),["Pause","Esc or P","Start"]];Q=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Controls"}),Ne("table",{class:"toki-table"},[Ne("thead",{},[Ne("tr",{},[Ne("th",{text:""}),Ne("th",{text:"Keyboard and mouse"}),Ne("th",{text:"Controller"})])]),Ne("tbody",{},fe.map(([K,_e,Oe])=>Ne("tr",{},[Ne("th",{text:K}),Ne("td",{text:_e}),Ne("td",{text:Oe})])))]),Ne("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ne("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ne("div",{class:"toki-row"},[ze("toki-back","Back",()=>me(pt),!0)])])}w.replaceChildren(Q),w.scrollTop=0,Bt(Q.querySelector(".toki-primary"))}const he=()=>{var fe;const W=e.clientWidth||1,Q=e.clientHeight||1;k(),S.setSize(W,Q,!1),Ke.camera.aspect=W/Q,Ke.camera.updateProjectionMatrix(),f.width=W,f.height=Q,F=null,q=!0,(fe=Ke.resize)==null||fe.call(Ke,W,Q)};new ResizeObserver(he).observe(e),he();const Te=new G,Ae=new G;let ue=rc;const ie=()=>{const W=Ke.scene,Q={...rc,environment:W.environment!==null,fog:W.fog!==null,post:typeof Ke.render=="function"};return W.traverseVisible(fe=>{if(fe instanceof Qa){Q.lights+=1,fe.castShadow&&(Q.shadowLights+=1);return}if(!(fe instanceof $e))return;Q.meshes+=1,fe.castShadow&&(Q.casters+=1);const K=Array.isArray(fe.material)?fe.material[0]:fe.material;K&&(K instanceof St?(Q.lit+=1,(K.map||K.bumpMap||K.normalMap||K.roughnessMap)&&(Q.textured+=1),(K.bumpMap||K.normalMap)&&(Q.relief+=1),(Q.environment||K.envMap)&&(Q.reflecting+=1)):K instanceof YS||K instanceof XS||K instanceof q0?(Q.lit+=1,(K.map||K.bumpMap||K.normalMap)&&(Q.textured+=1),(K.bumpMap||K.normalMap)&&(Q.relief+=1),!(K instanceof q0)&&K.envMap&&(Q.reflecting+=1)):K instanceof En?Q.unlit+=1:Q.custom+=1)}),Q},Se=[];let V=performance.now(),se=0,re=0;const Ee=W=>{var at;const Q=(W-V)/1e3;V=W;const fe=Math.min(Math.max(Q,0),1/20);if(re+=1,q){q=!1;const J=le.layout();for(const Rt of ae)Rt(J)}ce==="playing"?(xe.beginFrame(fe),Ke.update(fe,xe),zt+=1,wt+=fe):(ce==="title"||ce==="ended")&&((at=Ke.idle)==null||at.call(Ke,fe)),S.info.reset(),Ke.render?Ke.render(S):S.render(Ke.scene,Ke.camera);const K=Q>.25;ce!=="paused"&&!K&&(Se.push(Q),Se.length>90&&Se.shift());const _e=Se.reduce((J,Rt)=>J+Rt,0)/Math.max(1,Se.length),Oe=_e>0?1/_e:0;if(re%6===0&&z.state==="running"){B.getFloatTimeDomainData(O);let J=0;for(let Rt=0;Rt<O.length;Rt+=1)J+=O[Rt]*O[Rt];D=Math.max(D,Math.sqrt(J/O.length))}if(K)se=0;else if(ce!=="paused"&&Se.length>=45&&!N){if(T>0)Oe<T*1.1&&(N=!0,C=1,k(),Se.length=0),T=0,se=0;else if(se=Oe<50?se+Q:0,se>1.5&&C>.5){const J=C===1;J&&(T=Oe),C=Math.max(.5,C*(J?.7:.85)),k(),se=0,Se.length=0}}(re===2||re%60===0)&&(ue=ie());const ye=Ke.snapshot();Ke.camera.getWorldPosition(Ae),Ke.camera.getWorldDirection(Te);const et={phase:ce,score:Math.max(0,Math.floor(ye.score||0)),progress:Math.min(1,Math.max(0,ye.progress||0)),health:Math.min(1,Math.max(0,ye.health??1)),stats:ye.stats||{},tick:zt,runSeconds:wt,fps:Oe,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ue,audioPeak:D,camera:[Ae.x,Ae.y,Ae.z],yaw:Math.atan2(Te.x,Te.z),pitch:Math.asin(Math.max(-1,Math.min(1,Te.y))),device:xe.device};bn.report(et),re===2&&bn.ready(),window.requestAnimationFrame(Ee)};me("title"),window.requestAnimationFrame(Ee)}function NA(){const n=la.useRef(null),e=la.useRef(!1);return la.useEffect(()=>{e.current||!n.current||(e.current=!0,DA(EA,n.current))},[]),av.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}f_(document.getElementById("root")).render(av.jsx(NA,{}));
