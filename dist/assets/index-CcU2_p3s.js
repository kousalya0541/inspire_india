(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))a(c);new MutationObserver(c=>{for(const u of c)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&a(h)}).observe(document,{childList:!0,subtree:!0});function s(c){const u={};return c.integrity&&(u.integrity=c.integrity),c.referrerPolicy&&(u.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?u.credentials="include":c.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(c){if(c.ep)return;c.ep=!0;const u=s(c);fetch(c.href,u)}})();var Ol={exports:{}},Ci={},Ul={exports:{}},ue={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tf;function vy(){if(Tf)return ue;Tf=1;var n=Symbol.for("react.element"),r=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),u=Symbol.for("react.provider"),h=Symbol.for("react.context"),m=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),y=Symbol.iterator;function w(E){return E===null||typeof E!="object"?null:(E=y&&E[y]||E["@@iterator"],typeof E=="function"?E:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},P=Object.assign,S={};function T(E,V,ce){this.props=E,this.context=V,this.refs=S,this.updater=ce||C}T.prototype.isReactComponent={},T.prototype.setState=function(E,V){if(typeof E!="object"&&typeof E!="function"&&E!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,E,V,"setState")},T.prototype.forceUpdate=function(E){this.updater.enqueueForceUpdate(this,E,"forceUpdate")};function M(){}M.prototype=T.prototype;function L(E,V,ce){this.props=E,this.context=V,this.refs=S,this.updater=ce||C}var D=L.prototype=new M;D.constructor=L,P(D,T.prototype),D.isPureReactComponent=!0;var B=Array.isArray,F=Object.prototype.hasOwnProperty,Y={current:null},ne={key:!0,ref:!0,__self:!0,__source:!0};function K(E,V,ce){var de,me={},ge=null,je=null;if(V!=null)for(de in V.ref!==void 0&&(je=V.ref),V.key!==void 0&&(ge=""+V.key),V)F.call(V,de)&&!ne.hasOwnProperty(de)&&(me[de]=V[de]);var ye=arguments.length-2;if(ye===1)me.children=ce;else if(1<ye){for(var Ce=Array(ye),mt=0;mt<ye;mt++)Ce[mt]=arguments[mt+2];me.children=Ce}if(E&&E.defaultProps)for(de in ye=E.defaultProps,ye)me[de]===void 0&&(me[de]=ye[de]);return{$$typeof:n,type:E,key:ge,ref:je,props:me,_owner:Y.current}}function re(E,V){return{$$typeof:n,type:E.type,key:V,ref:E.ref,props:E.props,_owner:E._owner}}function he(E){return typeof E=="object"&&E!==null&&E.$$typeof===n}function xe(E){var V={"=":"=0",":":"=2"};return"$"+E.replace(/[=:]/g,function(ce){return V[ce]})}var pe=/\/+/g;function Ve(E,V){return typeof E=="object"&&E!==null&&E.key!=null?xe(""+E.key):V.toString(36)}function Ke(E,V,ce,de,me){var ge=typeof E;(ge==="undefined"||ge==="boolean")&&(E=null);var je=!1;if(E===null)je=!0;else switch(ge){case"string":case"number":je=!0;break;case"object":switch(E.$$typeof){case n:case r:je=!0}}if(je)return je=E,me=me(je),E=de===""?"."+Ve(je,0):de,B(me)?(ce="",E!=null&&(ce=E.replace(pe,"$&/")+"/"),Ke(me,V,ce,"",function(mt){return mt})):me!=null&&(he(me)&&(me=re(me,ce+(!me.key||je&&je.key===me.key?"":(""+me.key).replace(pe,"$&/")+"/")+E)),V.push(me)),1;if(je=0,de=de===""?".":de+":",B(E))for(var ye=0;ye<E.length;ye++){ge=E[ye];var Ce=de+Ve(ge,ye);je+=Ke(ge,V,ce,Ce,me)}else if(Ce=w(E),typeof Ce=="function")for(E=Ce.call(E),ye=0;!(ge=E.next()).done;)ge=ge.value,Ce=de+Ve(ge,ye++),je+=Ke(ge,V,ce,Ce,me);else if(ge==="object")throw V=String(E),Error("Objects are not valid as a React child (found: "+(V==="[object Object]"?"object with keys {"+Object.keys(E).join(", ")+"}":V)+"). If you meant to render a collection of children, use an array instead.");return je}function Ae(E,V,ce){if(E==null)return E;var de=[],me=0;return Ke(E,de,"","",function(ge){return V.call(ce,ge,me++)}),de}function rt(E){if(E._status===-1){var V=E._result;V=V(),V.then(function(ce){(E._status===0||E._status===-1)&&(E._status=1,E._result=ce)},function(ce){(E._status===0||E._status===-1)&&(E._status=2,E._result=ce)}),E._status===-1&&(E._status=0,E._result=V)}if(E._status===1)return E._result.default;throw E._result}var le={current:null},$={transition:null},Z={ReactCurrentDispatcher:le,ReactCurrentBatchConfig:$,ReactCurrentOwner:Y};function H(){throw Error("act(...) is not supported in production builds of React.")}return ue.Children={map:Ae,forEach:function(E,V,ce){Ae(E,function(){V.apply(this,arguments)},ce)},count:function(E){var V=0;return Ae(E,function(){V++}),V},toArray:function(E){return Ae(E,function(V){return V})||[]},only:function(E){if(!he(E))throw Error("React.Children.only expected to receive a single React element child.");return E}},ue.Component=T,ue.Fragment=s,ue.Profiler=c,ue.PureComponent=L,ue.StrictMode=a,ue.Suspense=p,ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Z,ue.act=H,ue.cloneElement=function(E,V,ce){if(E==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+E+".");var de=P({},E.props),me=E.key,ge=E.ref,je=E._owner;if(V!=null){if(V.ref!==void 0&&(ge=V.ref,je=Y.current),V.key!==void 0&&(me=""+V.key),E.type&&E.type.defaultProps)var ye=E.type.defaultProps;for(Ce in V)F.call(V,Ce)&&!ne.hasOwnProperty(Ce)&&(de[Ce]=V[Ce]===void 0&&ye!==void 0?ye[Ce]:V[Ce])}var Ce=arguments.length-2;if(Ce===1)de.children=ce;else if(1<Ce){ye=Array(Ce);for(var mt=0;mt<Ce;mt++)ye[mt]=arguments[mt+2];de.children=ye}return{$$typeof:n,type:E.type,key:me,ref:ge,props:de,_owner:je}},ue.createContext=function(E){return E={$$typeof:h,_currentValue:E,_currentValue2:E,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},E.Provider={$$typeof:u,_context:E},E.Consumer=E},ue.createElement=K,ue.createFactory=function(E){var V=K.bind(null,E);return V.type=E,V},ue.createRef=function(){return{current:null}},ue.forwardRef=function(E){return{$$typeof:m,render:E}},ue.isValidElement=he,ue.lazy=function(E){return{$$typeof:v,_payload:{_status:-1,_result:E},_init:rt}},ue.memo=function(E,V){return{$$typeof:g,type:E,compare:V===void 0?null:V}},ue.startTransition=function(E){var V=$.transition;$.transition={};try{E()}finally{$.transition=V}},ue.unstable_act=H,ue.useCallback=function(E,V){return le.current.useCallback(E,V)},ue.useContext=function(E){return le.current.useContext(E)},ue.useDebugValue=function(){},ue.useDeferredValue=function(E){return le.current.useDeferredValue(E)},ue.useEffect=function(E,V){return le.current.useEffect(E,V)},ue.useId=function(){return le.current.useId()},ue.useImperativeHandle=function(E,V,ce){return le.current.useImperativeHandle(E,V,ce)},ue.useInsertionEffect=function(E,V){return le.current.useInsertionEffect(E,V)},ue.useLayoutEffect=function(E,V){return le.current.useLayoutEffect(E,V)},ue.useMemo=function(E,V){return le.current.useMemo(E,V)},ue.useReducer=function(E,V,ce){return le.current.useReducer(E,V,ce)},ue.useRef=function(E){return le.current.useRef(E)},ue.useState=function(E){return le.current.useState(E)},ue.useSyncExternalStore=function(E,V,ce){return le.current.useSyncExternalStore(E,V,ce)},ue.useTransition=function(){return le.current.useTransition()},ue.version="18.3.1",ue}var Ef;function Hc(){return Ef||(Ef=1,Ul.exports=vy()),Ul.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pf;function xy(){if(Pf)return Ci;Pf=1;var n=Hc(),r=Symbol.for("react.element"),s=Symbol.for("react.fragment"),a=Object.prototype.hasOwnProperty,c=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,u={key:!0,ref:!0,__self:!0,__source:!0};function h(m,p,g){var v,y={},w=null,C=null;g!==void 0&&(w=""+g),p.key!==void 0&&(w=""+p.key),p.ref!==void 0&&(C=p.ref);for(v in p)a.call(p,v)&&!u.hasOwnProperty(v)&&(y[v]=p[v]);if(m&&m.defaultProps)for(v in p=m.defaultProps,p)y[v]===void 0&&(y[v]=p[v]);return{$$typeof:r,type:m,key:w,ref:C,props:y,_owner:c.current}}return Ci.Fragment=s,Ci.jsx=h,Ci.jsxs=h,Ci}var Rf;function yy(){return Rf||(Rf=1,Ol.exports=xy()),Ol.exports}var l=yy(),k=Hc(),oa={},Bl={exports:{}},ft={},$l={exports:{}},Hl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mf;function wy(){return Mf||(Mf=1,(function(n){function r($,Z){var H=$.length;$.push(Z);e:for(;0<H;){var E=H-1>>>1,V=$[E];if(0<c(V,Z))$[E]=Z,$[H]=V,H=E;else break e}}function s($){return $.length===0?null:$[0]}function a($){if($.length===0)return null;var Z=$[0],H=$.pop();if(H!==Z){$[0]=H;e:for(var E=0,V=$.length,ce=V>>>1;E<ce;){var de=2*(E+1)-1,me=$[de],ge=de+1,je=$[ge];if(0>c(me,H))ge<V&&0>c(je,me)?($[E]=je,$[ge]=H,E=ge):($[E]=me,$[de]=H,E=de);else if(ge<V&&0>c(je,H))$[E]=je,$[ge]=H,E=ge;else break e}}return Z}function c($,Z){var H=$.sortIndex-Z.sortIndex;return H!==0?H:$.id-Z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var u=performance;n.unstable_now=function(){return u.now()}}else{var h=Date,m=h.now();n.unstable_now=function(){return h.now()-m}}var p=[],g=[],v=1,y=null,w=3,C=!1,P=!1,S=!1,T=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function D($){for(var Z=s(g);Z!==null;){if(Z.callback===null)a(g);else if(Z.startTime<=$)a(g),Z.sortIndex=Z.expirationTime,r(p,Z);else break;Z=s(g)}}function B($){if(S=!1,D($),!P)if(s(p)!==null)P=!0,rt(F);else{var Z=s(g);Z!==null&&le(B,Z.startTime-$)}}function F($,Z){P=!1,S&&(S=!1,M(K),K=-1),C=!0;var H=w;try{for(D(Z),y=s(p);y!==null&&(!(y.expirationTime>Z)||$&&!xe());){var E=y.callback;if(typeof E=="function"){y.callback=null,w=y.priorityLevel;var V=E(y.expirationTime<=Z);Z=n.unstable_now(),typeof V=="function"?y.callback=V:y===s(p)&&a(p),D(Z)}else a(p);y=s(p)}if(y!==null)var ce=!0;else{var de=s(g);de!==null&&le(B,de.startTime-Z),ce=!1}return ce}finally{y=null,w=H,C=!1}}var Y=!1,ne=null,K=-1,re=5,he=-1;function xe(){return!(n.unstable_now()-he<re)}function pe(){if(ne!==null){var $=n.unstable_now();he=$;var Z=!0;try{Z=ne(!0,$)}finally{Z?Ve():(Y=!1,ne=null)}}else Y=!1}var Ve;if(typeof L=="function")Ve=function(){L(pe)};else if(typeof MessageChannel<"u"){var Ke=new MessageChannel,Ae=Ke.port2;Ke.port1.onmessage=pe,Ve=function(){Ae.postMessage(null)}}else Ve=function(){T(pe,0)};function rt($){ne=$,Y||(Y=!0,Ve())}function le($,Z){K=T(function(){$(n.unstable_now())},Z)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function($){$.callback=null},n.unstable_continueExecution=function(){P||C||(P=!0,rt(F))},n.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):re=0<$?Math.floor(1e3/$):5},n.unstable_getCurrentPriorityLevel=function(){return w},n.unstable_getFirstCallbackNode=function(){return s(p)},n.unstable_next=function($){switch(w){case 1:case 2:case 3:var Z=3;break;default:Z=w}var H=w;w=Z;try{return $()}finally{w=H}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function($,Z){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var H=w;w=$;try{return Z()}finally{w=H}},n.unstable_scheduleCallback=function($,Z,H){var E=n.unstable_now();switch(typeof H=="object"&&H!==null?(H=H.delay,H=typeof H=="number"&&0<H?E+H:E):H=E,$){case 1:var V=-1;break;case 2:V=250;break;case 5:V=1073741823;break;case 4:V=1e4;break;default:V=5e3}return V=H+V,$={id:v++,callback:Z,priorityLevel:$,startTime:H,expirationTime:V,sortIndex:-1},H>E?($.sortIndex=H,r(g,$),s(p)===null&&$===s(g)&&(S?(M(K),K=-1):S=!0,le(B,H-E))):($.sortIndex=V,r(p,$),P||C||(P=!0,rt(F))),$},n.unstable_shouldYield=xe,n.unstable_wrapCallback=function($){var Z=w;return function(){var H=w;w=Z;try{return $.apply(this,arguments)}finally{w=H}}}})(Hl)),Hl}var Af;function jy(){return Af||(Af=1,$l.exports=wy()),$l.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zf;function ky(){if(zf)return ft;zf=1;var n=Hc(),r=jy();function s(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,i=1;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var a=new Set,c={};function u(e,t){h(e,t),h(e+"Capture",t)}function h(e,t){for(c[e]=t,e=0;e<t.length;e++)a.add(t[e])}var m=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},y={};function w(e){return p.call(y,e)?!0:p.call(v,e)?!1:g.test(e)?y[e]=!0:(v[e]=!0,!1)}function C(e,t,i,o){if(i!==null&&i.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return o?!1:i!==null?!i.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function P(e,t,i,o){if(t===null||typeof t>"u"||C(e,t,i,o))return!0;if(o)return!1;if(i!==null)switch(i.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function S(e,t,i,o,d,f,x){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=o,this.attributeNamespace=d,this.mustUseProperty=i,this.propertyName=e,this.type=t,this.sanitizeURL=f,this.removeEmptyString=x}var T={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){T[e]=new S(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];T[t]=new S(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){T[e]=new S(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){T[e]=new S(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){T[e]=new S(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){T[e]=new S(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){T[e]=new S(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){T[e]=new S(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){T[e]=new S(e,5,!1,e.toLowerCase(),null,!1,!1)});var M=/[\-:]([a-z])/g;function L(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(M,L);T[t]=new S(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(M,L);T[t]=new S(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(M,L);T[t]=new S(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){T[e]=new S(e,1,!1,e.toLowerCase(),null,!1,!1)}),T.xlinkHref=new S("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){T[e]=new S(e,1,!1,e.toLowerCase(),null,!0,!0)});function D(e,t,i,o){var d=T.hasOwnProperty(t)?T[t]:null;(d!==null?d.type!==0:o||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(P(t,i,d,o)&&(i=null),o||d===null?w(t)&&(i===null?e.removeAttribute(t):e.setAttribute(t,""+i)):d.mustUseProperty?e[d.propertyName]=i===null?d.type===3?!1:"":i:(t=d.attributeName,o=d.attributeNamespace,i===null?e.removeAttribute(t):(d=d.type,i=d===3||d===4&&i===!0?"":""+i,o?e.setAttributeNS(o,t,i):e.setAttribute(t,i))))}var B=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,F=Symbol.for("react.element"),Y=Symbol.for("react.portal"),ne=Symbol.for("react.fragment"),K=Symbol.for("react.strict_mode"),re=Symbol.for("react.profiler"),he=Symbol.for("react.provider"),xe=Symbol.for("react.context"),pe=Symbol.for("react.forward_ref"),Ve=Symbol.for("react.suspense"),Ke=Symbol.for("react.suspense_list"),Ae=Symbol.for("react.memo"),rt=Symbol.for("react.lazy"),le=Symbol.for("react.offscreen"),$=Symbol.iterator;function Z(e){return e===null||typeof e!="object"?null:(e=$&&e[$]||e["@@iterator"],typeof e=="function"?e:null)}var H=Object.assign,E;function V(e){if(E===void 0)try{throw Error()}catch(i){var t=i.stack.trim().match(/\n( *(at )?)/);E=t&&t[1]||""}return`
`+E+e}var ce=!1;function de(e,t){if(!e||ce)return"";ce=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(z){var o=z}Reflect.construct(e,[],t)}else{try{t.call()}catch(z){o=z}e.call(t.prototype)}else{try{throw Error()}catch(z){o=z}e()}}catch(z){if(z&&o&&typeof z.stack=="string"){for(var d=z.stack.split(`
`),f=o.stack.split(`
`),x=d.length-1,j=f.length-1;1<=x&&0<=j&&d[x]!==f[j];)j--;for(;1<=x&&0<=j;x--,j--)if(d[x]!==f[j]){if(x!==1||j!==1)do if(x--,j--,0>j||d[x]!==f[j]){var b=`
`+d[x].replace(" at new "," at ");return e.displayName&&b.includes("<anonymous>")&&(b=b.replace("<anonymous>",e.displayName)),b}while(1<=x&&0<=j);break}}}finally{ce=!1,Error.prepareStackTrace=i}return(e=e?e.displayName||e.name:"")?V(e):""}function me(e){switch(e.tag){case 5:return V(e.type);case 16:return V("Lazy");case 13:return V("Suspense");case 19:return V("SuspenseList");case 0:case 2:case 15:return e=de(e.type,!1),e;case 11:return e=de(e.type.render,!1),e;case 1:return e=de(e.type,!0),e;default:return""}}function ge(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ne:return"Fragment";case Y:return"Portal";case re:return"Profiler";case K:return"StrictMode";case Ve:return"Suspense";case Ke:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case xe:return(e.displayName||"Context")+".Consumer";case he:return(e._context.displayName||"Context")+".Provider";case pe:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ae:return t=e.displayName||null,t!==null?t:ge(e.type)||"Memo";case rt:t=e._payload,e=e._init;try{return ge(e(t))}catch{}}return null}function je(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ge(t);case 8:return t===K?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ye(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ce(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function mt(e){var t=Ce(e)?"checked":"value",i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),o=""+e[t];if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var d=i.get,f=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return d.call(this)},set:function(x){o=""+x,f.call(this,x)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return o},setValue:function(x){o=""+x},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Xi(e){e._valueTracker||(e._valueTracker=mt(e))}function Au(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var i=t.getValue(),o="";return e&&(o=Ce(e)?e.checked?"true":"false":e.value),e=o,e!==i?(t.setValue(e),!0):!1}function Ji(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ka(e,t){var i=t.checked;return H({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:i??e._wrapperState.initialChecked})}function zu(e,t){var i=t.defaultValue==null?"":t.defaultValue,o=t.checked!=null?t.checked:t.defaultChecked;i=ye(t.value!=null?t.value:i),e._wrapperState={initialChecked:o,initialValue:i,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Du(e,t){t=t.checked,t!=null&&D(e,"checked",t,!1)}function Ga(e,t){Du(e,t);var i=ye(t.value),o=t.type;if(i!=null)o==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+i):e.value!==""+i&&(e.value=""+i);else if(o==="submit"||o==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ya(e,t.type,i):t.hasOwnProperty("defaultValue")&&Ya(e,t.type,ye(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Lu(e,t,i){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var o=t.type;if(!(o!=="submit"&&o!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,i||t===e.value||(e.value=t),e.defaultValue=t}i=e.name,i!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,i!==""&&(e.name=i)}function Ya(e,t,i){(t!=="number"||Ji(e.ownerDocument)!==e)&&(i==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+i&&(e.defaultValue=""+i))}var Ur=Array.isArray;function Jn(e,t,i,o){if(e=e.options,t){t={};for(var d=0;d<i.length;d++)t["$"+i[d]]=!0;for(i=0;i<e.length;i++)d=t.hasOwnProperty("$"+e[i].value),e[i].selected!==d&&(e[i].selected=d),d&&o&&(e[i].defaultSelected=!0)}else{for(i=""+ye(i),t=null,d=0;d<e.length;d++){if(e[d].value===i){e[d].selected=!0,o&&(e[d].defaultSelected=!0);return}t!==null||e[d].disabled||(t=e[d])}t!==null&&(t.selected=!0)}}function Qa(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(s(91));return H({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function _u(e,t){var i=t.value;if(i==null){if(i=t.children,t=t.defaultValue,i!=null){if(t!=null)throw Error(s(92));if(Ur(i)){if(1<i.length)throw Error(s(93));i=i[0]}t=i}t==null&&(t=""),i=t}e._wrapperState={initialValue:ye(i)}}function Vu(e,t){var i=ye(t.value),o=ye(t.defaultValue);i!=null&&(i=""+i,i!==e.value&&(e.value=i),t.defaultValue==null&&e.defaultValue!==i&&(e.defaultValue=i)),o!=null&&(e.defaultValue=""+o)}function Iu(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Fu(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function qa(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Fu(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Zi,Ou=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,i,o,d){MSApp.execUnsafeLocalFunction(function(){return e(t,i,o,d)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Zi=Zi||document.createElement("div"),Zi.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Zi.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Br(e,t){if(t){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=t;return}}e.textContent=t}var $r={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},jv=["Webkit","ms","Moz","O"];Object.keys($r).forEach(function(e){jv.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),$r[t]=$r[e]})});function Uu(e,t,i){return t==null||typeof t=="boolean"||t===""?"":i||typeof t!="number"||t===0||$r.hasOwnProperty(e)&&$r[e]?(""+t).trim():t+"px"}function Bu(e,t){e=e.style;for(var i in t)if(t.hasOwnProperty(i)){var o=i.indexOf("--")===0,d=Uu(i,t[i],o);i==="float"&&(i="cssFloat"),o?e.setProperty(i,d):e[i]=d}}var kv=H({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Xa(e,t){if(t){if(kv[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(s(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(s(61))}if(t.style!=null&&typeof t.style!="object")throw Error(s(62))}}function Ja(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Za=null;function eo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var to=null,Zn=null,er=null;function $u(e){if(e=di(e)){if(typeof to!="function")throw Error(s(280));var t=e.stateNode;t&&(t=ks(t),to(e.stateNode,e.type,t))}}function Hu(e){Zn?er?er.push(e):er=[e]:Zn=e}function Wu(){if(Zn){var e=Zn,t=er;if(er=Zn=null,$u(e),t)for(e=0;e<t.length;e++)$u(t[e])}}function Ku(e,t){return e(t)}function Gu(){}var no=!1;function Yu(e,t,i){if(no)return e(t,i);no=!0;try{return Ku(e,t,i)}finally{no=!1,(Zn!==null||er!==null)&&(Gu(),Wu())}}function Hr(e,t){var i=e.stateNode;if(i===null)return null;var o=ks(i);if(o===null)return null;i=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(s(231,t,typeof i));return i}var ro=!1;if(m)try{var Wr={};Object.defineProperty(Wr,"passive",{get:function(){ro=!0}}),window.addEventListener("test",Wr,Wr),window.removeEventListener("test",Wr,Wr)}catch{ro=!1}function bv(e,t,i,o,d,f,x,j,b){var z=Array.prototype.slice.call(arguments,3);try{t.apply(i,z)}catch(I){this.onError(I)}}var Kr=!1,es=null,ts=!1,io=null,Sv={onError:function(e){Kr=!0,es=e}};function Nv(e,t,i,o,d,f,x,j,b){Kr=!1,es=null,bv.apply(Sv,arguments)}function Cv(e,t,i,o,d,f,x,j,b){if(Nv.apply(this,arguments),Kr){if(Kr){var z=es;Kr=!1,es=null}else throw Error(s(198));ts||(ts=!0,io=z)}}function Dn(e){var t=e,i=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(i=t.return),e=t.return;while(e)}return t.tag===3?i:null}function Qu(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function qu(e){if(Dn(e)!==e)throw Error(s(188))}function Tv(e){var t=e.alternate;if(!t){if(t=Dn(e),t===null)throw Error(s(188));return t!==e?null:e}for(var i=e,o=t;;){var d=i.return;if(d===null)break;var f=d.alternate;if(f===null){if(o=d.return,o!==null){i=o;continue}break}if(d.child===f.child){for(f=d.child;f;){if(f===i)return qu(d),e;if(f===o)return qu(d),t;f=f.sibling}throw Error(s(188))}if(i.return!==o.return)i=d,o=f;else{for(var x=!1,j=d.child;j;){if(j===i){x=!0,i=d,o=f;break}if(j===o){x=!0,o=d,i=f;break}j=j.sibling}if(!x){for(j=f.child;j;){if(j===i){x=!0,i=f,o=d;break}if(j===o){x=!0,o=f,i=d;break}j=j.sibling}if(!x)throw Error(s(189))}}if(i.alternate!==o)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?e:t}function Xu(e){return e=Tv(e),e!==null?Ju(e):null}function Ju(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ju(e);if(t!==null)return t;e=e.sibling}return null}var Zu=r.unstable_scheduleCallback,ed=r.unstable_cancelCallback,Ev=r.unstable_shouldYield,Pv=r.unstable_requestPaint,Le=r.unstable_now,Rv=r.unstable_getCurrentPriorityLevel,so=r.unstable_ImmediatePriority,td=r.unstable_UserBlockingPriority,ns=r.unstable_NormalPriority,Mv=r.unstable_LowPriority,nd=r.unstable_IdlePriority,rs=null,$t=null;function Av(e){if($t&&typeof $t.onCommitFiberRoot=="function")try{$t.onCommitFiberRoot(rs,e,void 0,(e.current.flags&128)===128)}catch{}}var Rt=Math.clz32?Math.clz32:Lv,zv=Math.log,Dv=Math.LN2;function Lv(e){return e>>>=0,e===0?32:31-(zv(e)/Dv|0)|0}var is=64,ss=4194304;function Gr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function as(e,t){var i=e.pendingLanes;if(i===0)return 0;var o=0,d=e.suspendedLanes,f=e.pingedLanes,x=i&268435455;if(x!==0){var j=x&~d;j!==0?o=Gr(j):(f&=x,f!==0&&(o=Gr(f)))}else x=i&~d,x!==0?o=Gr(x):f!==0&&(o=Gr(f));if(o===0)return 0;if(t!==0&&t!==o&&(t&d)===0&&(d=o&-o,f=t&-t,d>=f||d===16&&(f&4194240)!==0))return t;if((o&4)!==0&&(o|=i&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=o;0<t;)i=31-Rt(t),d=1<<i,o|=e[i],t&=~d;return o}function _v(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vv(e,t){for(var i=e.suspendedLanes,o=e.pingedLanes,d=e.expirationTimes,f=e.pendingLanes;0<f;){var x=31-Rt(f),j=1<<x,b=d[x];b===-1?((j&i)===0||(j&o)!==0)&&(d[x]=_v(j,t)):b<=t&&(e.expiredLanes|=j),f&=~j}}function ao(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function rd(){var e=is;return is<<=1,(is&4194240)===0&&(is=64),e}function oo(e){for(var t=[],i=0;31>i;i++)t.push(e);return t}function Yr(e,t,i){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Rt(t),e[t]=i}function Iv(e,t){var i=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var o=e.eventTimes;for(e=e.expirationTimes;0<i;){var d=31-Rt(i),f=1<<d;t[d]=0,o[d]=-1,e[d]=-1,i&=~f}}function lo(e,t){var i=e.entangledLanes|=t;for(e=e.entanglements;i;){var o=31-Rt(i),d=1<<o;d&t|e[o]&t&&(e[o]|=t),i&=~d}}var we=0;function id(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var sd,co,ad,od,ld,uo=!1,os=[],un=null,dn=null,hn=null,Qr=new Map,qr=new Map,fn=[],Fv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function cd(e,t){switch(e){case"focusin":case"focusout":un=null;break;case"dragenter":case"dragleave":dn=null;break;case"mouseover":case"mouseout":hn=null;break;case"pointerover":case"pointerout":Qr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":qr.delete(t.pointerId)}}function Xr(e,t,i,o,d,f){return e===null||e.nativeEvent!==f?(e={blockedOn:t,domEventName:i,eventSystemFlags:o,nativeEvent:f,targetContainers:[d]},t!==null&&(t=di(t),t!==null&&co(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,d!==null&&t.indexOf(d)===-1&&t.push(d),e)}function Ov(e,t,i,o,d){switch(t){case"focusin":return un=Xr(un,e,t,i,o,d),!0;case"dragenter":return dn=Xr(dn,e,t,i,o,d),!0;case"mouseover":return hn=Xr(hn,e,t,i,o,d),!0;case"pointerover":var f=d.pointerId;return Qr.set(f,Xr(Qr.get(f)||null,e,t,i,o,d)),!0;case"gotpointercapture":return f=d.pointerId,qr.set(f,Xr(qr.get(f)||null,e,t,i,o,d)),!0}return!1}function ud(e){var t=Ln(e.target);if(t!==null){var i=Dn(t);if(i!==null){if(t=i.tag,t===13){if(t=Qu(i),t!==null){e.blockedOn=t,ld(e.priority,function(){ad(i)});return}}else if(t===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ls(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var i=fo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(i===null){i=e.nativeEvent;var o=new i.constructor(i.type,i);Za=o,i.target.dispatchEvent(o),Za=null}else return t=di(i),t!==null&&co(t),e.blockedOn=i,!1;t.shift()}return!0}function dd(e,t,i){ls(e)&&i.delete(t)}function Uv(){uo=!1,un!==null&&ls(un)&&(un=null),dn!==null&&ls(dn)&&(dn=null),hn!==null&&ls(hn)&&(hn=null),Qr.forEach(dd),qr.forEach(dd)}function Jr(e,t){e.blockedOn===t&&(e.blockedOn=null,uo||(uo=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Uv)))}function Zr(e){function t(d){return Jr(d,e)}if(0<os.length){Jr(os[0],e);for(var i=1;i<os.length;i++){var o=os[i];o.blockedOn===e&&(o.blockedOn=null)}}for(un!==null&&Jr(un,e),dn!==null&&Jr(dn,e),hn!==null&&Jr(hn,e),Qr.forEach(t),qr.forEach(t),i=0;i<fn.length;i++)o=fn[i],o.blockedOn===e&&(o.blockedOn=null);for(;0<fn.length&&(i=fn[0],i.blockedOn===null);)ud(i),i.blockedOn===null&&fn.shift()}var tr=B.ReactCurrentBatchConfig,cs=!0;function Bv(e,t,i,o){var d=we,f=tr.transition;tr.transition=null;try{we=1,ho(e,t,i,o)}finally{we=d,tr.transition=f}}function $v(e,t,i,o){var d=we,f=tr.transition;tr.transition=null;try{we=4,ho(e,t,i,o)}finally{we=d,tr.transition=f}}function ho(e,t,i,o){if(cs){var d=fo(e,t,i,o);if(d===null)Ro(e,t,o,us,i),cd(e,o);else if(Ov(d,e,t,i,o))o.stopPropagation();else if(cd(e,o),t&4&&-1<Fv.indexOf(e)){for(;d!==null;){var f=di(d);if(f!==null&&sd(f),f=fo(e,t,i,o),f===null&&Ro(e,t,o,us,i),f===d)break;d=f}d!==null&&o.stopPropagation()}else Ro(e,t,o,null,i)}}var us=null;function fo(e,t,i,o){if(us=null,e=eo(o),e=Ln(e),e!==null)if(t=Dn(e),t===null)e=null;else if(i=t.tag,i===13){if(e=Qu(t),e!==null)return e;e=null}else if(i===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return us=e,null}function hd(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Rv()){case so:return 1;case td:return 4;case ns:case Mv:return 16;case nd:return 536870912;default:return 16}default:return 16}}var pn=null,po=null,ds=null;function fd(){if(ds)return ds;var e,t=po,i=t.length,o,d="value"in pn?pn.value:pn.textContent,f=d.length;for(e=0;e<i&&t[e]===d[e];e++);var x=i-e;for(o=1;o<=x&&t[i-o]===d[f-o];o++);return ds=d.slice(e,1<o?1-o:void 0)}function hs(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function fs(){return!0}function pd(){return!1}function gt(e){function t(i,o,d,f,x){this._reactName=i,this._targetInst=d,this.type=o,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var j in e)e.hasOwnProperty(j)&&(i=e[j],this[j]=i?i(f):f[j]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?fs:pd,this.isPropagationStopped=pd,this}return H(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=fs)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=fs)},persist:function(){},isPersistent:fs}),t}var nr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},mo=gt(nr),ei=H({},nr,{view:0,detail:0}),Hv=gt(ei),go,vo,ti,ps=H({},ei,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:yo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ti&&(ti&&e.type==="mousemove"?(go=e.screenX-ti.screenX,vo=e.screenY-ti.screenY):vo=go=0,ti=e),go)},movementY:function(e){return"movementY"in e?e.movementY:vo}}),md=gt(ps),Wv=H({},ps,{dataTransfer:0}),Kv=gt(Wv),Gv=H({},ei,{relatedTarget:0}),xo=gt(Gv),Yv=H({},nr,{animationName:0,elapsedTime:0,pseudoElement:0}),Qv=gt(Yv),qv=H({},nr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Xv=gt(qv),Jv=H({},nr,{data:0}),gd=gt(Jv),Zv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ex={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},tx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function nx(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=tx[e])?!!t[e]:!1}function yo(){return nx}var rx=H({},ei,{key:function(e){if(e.key){var t=Zv[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=hs(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ex[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:yo,charCode:function(e){return e.type==="keypress"?hs(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?hs(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ix=gt(rx),sx=H({},ps,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),vd=gt(sx),ax=H({},ei,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:yo}),ox=gt(ax),lx=H({},nr,{propertyName:0,elapsedTime:0,pseudoElement:0}),cx=gt(lx),ux=H({},ps,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),dx=gt(ux),hx=[9,13,27,32],wo=m&&"CompositionEvent"in window,ni=null;m&&"documentMode"in document&&(ni=document.documentMode);var fx=m&&"TextEvent"in window&&!ni,xd=m&&(!wo||ni&&8<ni&&11>=ni),yd=" ",wd=!1;function jd(e,t){switch(e){case"keyup":return hx.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function kd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var rr=!1;function px(e,t){switch(e){case"compositionend":return kd(t);case"keypress":return t.which!==32?null:(wd=!0,yd);case"textInput":return e=t.data,e===yd&&wd?null:e;default:return null}}function mx(e,t){if(rr)return e==="compositionend"||!wo&&jd(e,t)?(e=fd(),ds=po=pn=null,rr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return xd&&t.locale!=="ko"?null:t.data;default:return null}}var gx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!gx[e.type]:t==="textarea"}function Sd(e,t,i,o){Hu(o),t=ys(t,"onChange"),0<t.length&&(i=new mo("onChange","change",null,i,o),e.push({event:i,listeners:t}))}var ri=null,ii=null;function vx(e){Bd(e,0)}function ms(e){var t=lr(e);if(Au(t))return e}function xx(e,t){if(e==="change")return t}var Nd=!1;if(m){var jo;if(m){var ko="oninput"in document;if(!ko){var Cd=document.createElement("div");Cd.setAttribute("oninput","return;"),ko=typeof Cd.oninput=="function"}jo=ko}else jo=!1;Nd=jo&&(!document.documentMode||9<document.documentMode)}function Td(){ri&&(ri.detachEvent("onpropertychange",Ed),ii=ri=null)}function Ed(e){if(e.propertyName==="value"&&ms(ii)){var t=[];Sd(t,ii,e,eo(e)),Yu(vx,t)}}function yx(e,t,i){e==="focusin"?(Td(),ri=t,ii=i,ri.attachEvent("onpropertychange",Ed)):e==="focusout"&&Td()}function wx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ms(ii)}function jx(e,t){if(e==="click")return ms(t)}function kx(e,t){if(e==="input"||e==="change")return ms(t)}function bx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Mt=typeof Object.is=="function"?Object.is:bx;function si(e,t){if(Mt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var i=Object.keys(e),o=Object.keys(t);if(i.length!==o.length)return!1;for(o=0;o<i.length;o++){var d=i[o];if(!p.call(t,d)||!Mt(e[d],t[d]))return!1}return!0}function Pd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Rd(e,t){var i=Pd(e);e=0;for(var o;i;){if(i.nodeType===3){if(o=e+i.textContent.length,e<=t&&o>=t)return{node:i,offset:t-e};e=o}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=Pd(i)}}function Md(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Md(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ad(){for(var e=window,t=Ji();t instanceof e.HTMLIFrameElement;){try{var i=typeof t.contentWindow.location.href=="string"}catch{i=!1}if(i)e=t.contentWindow;else break;t=Ji(e.document)}return t}function bo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Sx(e){var t=Ad(),i=e.focusedElem,o=e.selectionRange;if(t!==i&&i&&i.ownerDocument&&Md(i.ownerDocument.documentElement,i)){if(o!==null&&bo(i)){if(t=o.start,e=o.end,e===void 0&&(e=t),"selectionStart"in i)i.selectionStart=t,i.selectionEnd=Math.min(e,i.value.length);else if(e=(t=i.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var d=i.textContent.length,f=Math.min(o.start,d);o=o.end===void 0?f:Math.min(o.end,d),!e.extend&&f>o&&(d=o,o=f,f=d),d=Rd(i,f);var x=Rd(i,o);d&&x&&(e.rangeCount!==1||e.anchorNode!==d.node||e.anchorOffset!==d.offset||e.focusNode!==x.node||e.focusOffset!==x.offset)&&(t=t.createRange(),t.setStart(d.node,d.offset),e.removeAllRanges(),f>o?(e.addRange(t),e.extend(x.node,x.offset)):(t.setEnd(x.node,x.offset),e.addRange(t)))}}for(t=[],e=i;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof i.focus=="function"&&i.focus(),i=0;i<t.length;i++)e=t[i],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Nx=m&&"documentMode"in document&&11>=document.documentMode,ir=null,So=null,ai=null,No=!1;function zd(e,t,i){var o=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;No||ir==null||ir!==Ji(o)||(o=ir,"selectionStart"in o&&bo(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),ai&&si(ai,o)||(ai=o,o=ys(So,"onSelect"),0<o.length&&(t=new mo("onSelect","select",null,t,i),e.push({event:t,listeners:o}),t.target=ir)))}function gs(e,t){var i={};return i[e.toLowerCase()]=t.toLowerCase(),i["Webkit"+e]="webkit"+t,i["Moz"+e]="moz"+t,i}var sr={animationend:gs("Animation","AnimationEnd"),animationiteration:gs("Animation","AnimationIteration"),animationstart:gs("Animation","AnimationStart"),transitionend:gs("Transition","TransitionEnd")},Co={},Dd={};m&&(Dd=document.createElement("div").style,"AnimationEvent"in window||(delete sr.animationend.animation,delete sr.animationiteration.animation,delete sr.animationstart.animation),"TransitionEvent"in window||delete sr.transitionend.transition);function vs(e){if(Co[e])return Co[e];if(!sr[e])return e;var t=sr[e],i;for(i in t)if(t.hasOwnProperty(i)&&i in Dd)return Co[e]=t[i];return e}var Ld=vs("animationend"),_d=vs("animationiteration"),Vd=vs("animationstart"),Id=vs("transitionend"),Fd=new Map,Od="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function mn(e,t){Fd.set(e,t),u(t,[e])}for(var To=0;To<Od.length;To++){var Eo=Od[To],Cx=Eo.toLowerCase(),Tx=Eo[0].toUpperCase()+Eo.slice(1);mn(Cx,"on"+Tx)}mn(Ld,"onAnimationEnd"),mn(_d,"onAnimationIteration"),mn(Vd,"onAnimationStart"),mn("dblclick","onDoubleClick"),mn("focusin","onFocus"),mn("focusout","onBlur"),mn(Id,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),u("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),u("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),u("onBeforeInput",["compositionend","keypress","textInput","paste"]),u("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ex=new Set("cancel close invalid load scroll toggle".split(" ").concat(oi));function Ud(e,t,i){var o=e.type||"unknown-event";e.currentTarget=i,Cv(o,t,void 0,e),e.currentTarget=null}function Bd(e,t){t=(t&4)!==0;for(var i=0;i<e.length;i++){var o=e[i],d=o.event;o=o.listeners;e:{var f=void 0;if(t)for(var x=o.length-1;0<=x;x--){var j=o[x],b=j.instance,z=j.currentTarget;if(j=j.listener,b!==f&&d.isPropagationStopped())break e;Ud(d,j,z),f=b}else for(x=0;x<o.length;x++){if(j=o[x],b=j.instance,z=j.currentTarget,j=j.listener,b!==f&&d.isPropagationStopped())break e;Ud(d,j,z),f=b}}}if(ts)throw e=io,ts=!1,io=null,e}function Se(e,t){var i=t[_o];i===void 0&&(i=t[_o]=new Set);var o=e+"__bubble";i.has(o)||($d(t,e,2,!1),i.add(o))}function Po(e,t,i){var o=0;t&&(o|=4),$d(i,e,o,t)}var xs="_reactListening"+Math.random().toString(36).slice(2);function li(e){if(!e[xs]){e[xs]=!0,a.forEach(function(i){i!=="selectionchange"&&(Ex.has(i)||Po(i,!1,e),Po(i,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xs]||(t[xs]=!0,Po("selectionchange",!1,t))}}function $d(e,t,i,o){switch(hd(t)){case 1:var d=Bv;break;case 4:d=$v;break;default:d=ho}i=d.bind(null,t,i,e),d=void 0,!ro||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(d=!0),o?d!==void 0?e.addEventListener(t,i,{capture:!0,passive:d}):e.addEventListener(t,i,!0):d!==void 0?e.addEventListener(t,i,{passive:d}):e.addEventListener(t,i,!1)}function Ro(e,t,i,o,d){var f=o;if((t&1)===0&&(t&2)===0&&o!==null)e:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var j=o.stateNode.containerInfo;if(j===d||j.nodeType===8&&j.parentNode===d)break;if(x===4)for(x=o.return;x!==null;){var b=x.tag;if((b===3||b===4)&&(b=x.stateNode.containerInfo,b===d||b.nodeType===8&&b.parentNode===d))return;x=x.return}for(;j!==null;){if(x=Ln(j),x===null)return;if(b=x.tag,b===5||b===6){o=f=x;continue e}j=j.parentNode}}o=o.return}Yu(function(){var z=f,I=eo(i),O=[];e:{var _=Fd.get(e);if(_!==void 0){var W=mo,Q=e;switch(e){case"keypress":if(hs(i)===0)break e;case"keydown":case"keyup":W=ix;break;case"focusin":Q="focus",W=xo;break;case"focusout":Q="blur",W=xo;break;case"beforeblur":case"afterblur":W=xo;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":W=md;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":W=Kv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":W=ox;break;case Ld:case _d:case Vd:W=Qv;break;case Id:W=cx;break;case"scroll":W=Hv;break;case"wheel":W=dx;break;case"copy":case"cut":case"paste":W=Xv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":W=vd}var X=(t&4)!==0,_e=!X&&e==="scroll",R=X?_!==null?_+"Capture":null:_;X=[];for(var N=z,A;N!==null;){A=N;var U=A.stateNode;if(A.tag===5&&U!==null&&(A=U,R!==null&&(U=Hr(N,R),U!=null&&X.push(ci(N,U,A)))),_e)break;N=N.return}0<X.length&&(_=new W(_,Q,null,i,I),O.push({event:_,listeners:X}))}}if((t&7)===0){e:{if(_=e==="mouseover"||e==="pointerover",W=e==="mouseout"||e==="pointerout",_&&i!==Za&&(Q=i.relatedTarget||i.fromElement)&&(Ln(Q)||Q[Jt]))break e;if((W||_)&&(_=I.window===I?I:(_=I.ownerDocument)?_.defaultView||_.parentWindow:window,W?(Q=i.relatedTarget||i.toElement,W=z,Q=Q?Ln(Q):null,Q!==null&&(_e=Dn(Q),Q!==_e||Q.tag!==5&&Q.tag!==6)&&(Q=null)):(W=null,Q=z),W!==Q)){if(X=md,U="onMouseLeave",R="onMouseEnter",N="mouse",(e==="pointerout"||e==="pointerover")&&(X=vd,U="onPointerLeave",R="onPointerEnter",N="pointer"),_e=W==null?_:lr(W),A=Q==null?_:lr(Q),_=new X(U,N+"leave",W,i,I),_.target=_e,_.relatedTarget=A,U=null,Ln(I)===z&&(X=new X(R,N+"enter",Q,i,I),X.target=A,X.relatedTarget=_e,U=X),_e=U,W&&Q)t:{for(X=W,R=Q,N=0,A=X;A;A=ar(A))N++;for(A=0,U=R;U;U=ar(U))A++;for(;0<N-A;)X=ar(X),N--;for(;0<A-N;)R=ar(R),A--;for(;N--;){if(X===R||R!==null&&X===R.alternate)break t;X=ar(X),R=ar(R)}X=null}else X=null;W!==null&&Hd(O,_,W,X,!1),Q!==null&&_e!==null&&Hd(O,_e,Q,X,!0)}}e:{if(_=z?lr(z):window,W=_.nodeName&&_.nodeName.toLowerCase(),W==="select"||W==="input"&&_.type==="file")var J=xx;else if(bd(_))if(Nd)J=kx;else{J=wx;var ee=yx}else(W=_.nodeName)&&W.toLowerCase()==="input"&&(_.type==="checkbox"||_.type==="radio")&&(J=jx);if(J&&(J=J(e,z))){Sd(O,J,i,I);break e}ee&&ee(e,_,z),e==="focusout"&&(ee=_._wrapperState)&&ee.controlled&&_.type==="number"&&Ya(_,"number",_.value)}switch(ee=z?lr(z):window,e){case"focusin":(bd(ee)||ee.contentEditable==="true")&&(ir=ee,So=z,ai=null);break;case"focusout":ai=So=ir=null;break;case"mousedown":No=!0;break;case"contextmenu":case"mouseup":case"dragend":No=!1,zd(O,i,I);break;case"selectionchange":if(Nx)break;case"keydown":case"keyup":zd(O,i,I)}var te;if(wo)e:{switch(e){case"compositionstart":var ae="onCompositionStart";break e;case"compositionend":ae="onCompositionEnd";break e;case"compositionupdate":ae="onCompositionUpdate";break e}ae=void 0}else rr?jd(e,i)&&(ae="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(ae="onCompositionStart");ae&&(xd&&i.locale!=="ko"&&(rr||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&rr&&(te=fd()):(pn=I,po="value"in pn?pn.value:pn.textContent,rr=!0)),ee=ys(z,ae),0<ee.length&&(ae=new gd(ae,e,null,i,I),O.push({event:ae,listeners:ee}),te?ae.data=te:(te=kd(i),te!==null&&(ae.data=te)))),(te=fx?px(e,i):mx(e,i))&&(z=ys(z,"onBeforeInput"),0<z.length&&(I=new gd("onBeforeInput","beforeinput",null,i,I),O.push({event:I,listeners:z}),I.data=te))}Bd(O,t)})}function ci(e,t,i){return{instance:e,listener:t,currentTarget:i}}function ys(e,t){for(var i=t+"Capture",o=[];e!==null;){var d=e,f=d.stateNode;d.tag===5&&f!==null&&(d=f,f=Hr(e,i),f!=null&&o.unshift(ci(e,f,d)),f=Hr(e,t),f!=null&&o.push(ci(e,f,d))),e=e.return}return o}function ar(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Hd(e,t,i,o,d){for(var f=t._reactName,x=[];i!==null&&i!==o;){var j=i,b=j.alternate,z=j.stateNode;if(b!==null&&b===o)break;j.tag===5&&z!==null&&(j=z,d?(b=Hr(i,f),b!=null&&x.unshift(ci(i,b,j))):d||(b=Hr(i,f),b!=null&&x.push(ci(i,b,j)))),i=i.return}x.length!==0&&e.push({event:t,listeners:x})}var Px=/\r\n?/g,Rx=/\u0000|\uFFFD/g;function Wd(e){return(typeof e=="string"?e:""+e).replace(Px,`
`).replace(Rx,"")}function ws(e,t,i){if(t=Wd(t),Wd(e)!==t&&i)throw Error(s(425))}function js(){}var Mo=null,Ao=null;function zo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Do=typeof setTimeout=="function"?setTimeout:void 0,Mx=typeof clearTimeout=="function"?clearTimeout:void 0,Kd=typeof Promise=="function"?Promise:void 0,Ax=typeof queueMicrotask=="function"?queueMicrotask:typeof Kd<"u"?function(e){return Kd.resolve(null).then(e).catch(zx)}:Do;function zx(e){setTimeout(function(){throw e})}function Lo(e,t){var i=t,o=0;do{var d=i.nextSibling;if(e.removeChild(i),d&&d.nodeType===8)if(i=d.data,i==="/$"){if(o===0){e.removeChild(d),Zr(t);return}o--}else i!=="$"&&i!=="$?"&&i!=="$!"||o++;i=d}while(i);Zr(t)}function gn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Gd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"){if(t===0)return e;t--}else i==="/$"&&t++}e=e.previousSibling}return null}var or=Math.random().toString(36).slice(2),Ht="__reactFiber$"+or,ui="__reactProps$"+or,Jt="__reactContainer$"+or,_o="__reactEvents$"+or,Dx="__reactListeners$"+or,Lx="__reactHandles$"+or;function Ln(e){var t=e[Ht];if(t)return t;for(var i=e.parentNode;i;){if(t=i[Jt]||i[Ht]){if(i=t.alternate,t.child!==null||i!==null&&i.child!==null)for(e=Gd(e);e!==null;){if(i=e[Ht])return i;e=Gd(e)}return t}e=i,i=e.parentNode}return null}function di(e){return e=e[Ht]||e[Jt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function lr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function ks(e){return e[ui]||null}var Vo=[],cr=-1;function vn(e){return{current:e}}function Ne(e){0>cr||(e.current=Vo[cr],Vo[cr]=null,cr--)}function ke(e,t){cr++,Vo[cr]=e.current,e.current=t}var xn={},Xe=vn(xn),lt=vn(!1),_n=xn;function ur(e,t){var i=e.type.contextTypes;if(!i)return xn;var o=e.stateNode;if(o&&o.__reactInternalMemoizedUnmaskedChildContext===t)return o.__reactInternalMemoizedMaskedChildContext;var d={},f;for(f in i)d[f]=t[f];return o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=d),d}function ct(e){return e=e.childContextTypes,e!=null}function bs(){Ne(lt),Ne(Xe)}function Yd(e,t,i){if(Xe.current!==xn)throw Error(s(168));ke(Xe,t),ke(lt,i)}function Qd(e,t,i){var o=e.stateNode;if(t=t.childContextTypes,typeof o.getChildContext!="function")return i;o=o.getChildContext();for(var d in o)if(!(d in t))throw Error(s(108,je(e)||"Unknown",d));return H({},i,o)}function Ss(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||xn,_n=Xe.current,ke(Xe,e),ke(lt,lt.current),!0}function qd(e,t,i){var o=e.stateNode;if(!o)throw Error(s(169));i?(e=Qd(e,t,_n),o.__reactInternalMemoizedMergedChildContext=e,Ne(lt),Ne(Xe),ke(Xe,e)):Ne(lt),ke(lt,i)}var Zt=null,Ns=!1,Io=!1;function Xd(e){Zt===null?Zt=[e]:Zt.push(e)}function _x(e){Ns=!0,Xd(e)}function yn(){if(!Io&&Zt!==null){Io=!0;var e=0,t=we;try{var i=Zt;for(we=1;e<i.length;e++){var o=i[e];do o=o(!0);while(o!==null)}Zt=null,Ns=!1}catch(d){throw Zt!==null&&(Zt=Zt.slice(e+1)),Zu(so,yn),d}finally{we=t,Io=!1}}return null}var dr=[],hr=0,Cs=null,Ts=0,jt=[],kt=0,Vn=null,en=1,tn="";function In(e,t){dr[hr++]=Ts,dr[hr++]=Cs,Cs=e,Ts=t}function Jd(e,t,i){jt[kt++]=en,jt[kt++]=tn,jt[kt++]=Vn,Vn=e;var o=en;e=tn;var d=32-Rt(o)-1;o&=~(1<<d),i+=1;var f=32-Rt(t)+d;if(30<f){var x=d-d%5;f=(o&(1<<x)-1).toString(32),o>>=x,d-=x,en=1<<32-Rt(t)+d|i<<d|o,tn=f+e}else en=1<<f|i<<d|o,tn=e}function Fo(e){e.return!==null&&(In(e,1),Jd(e,1,0))}function Oo(e){for(;e===Cs;)Cs=dr[--hr],dr[hr]=null,Ts=dr[--hr],dr[hr]=null;for(;e===Vn;)Vn=jt[--kt],jt[kt]=null,tn=jt[--kt],jt[kt]=null,en=jt[--kt],jt[kt]=null}var vt=null,xt=null,Te=!1,At=null;function Zd(e,t){var i=Ct(5,null,null,0);i.elementType="DELETED",i.stateNode=t,i.return=e,t=e.deletions,t===null?(e.deletions=[i],e.flags|=16):t.push(i)}function eh(e,t){switch(e.tag){case 5:var i=e.type;return t=t.nodeType!==1||i.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,vt=e,xt=gn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,vt=e,xt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(i=Vn!==null?{id:en,overflow:tn}:null,e.memoizedState={dehydrated:t,treeContext:i,retryLane:1073741824},i=Ct(18,null,null,0),i.stateNode=t,i.return=e,e.child=i,vt=e,xt=null,!0):!1;default:return!1}}function Uo(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Bo(e){if(Te){var t=xt;if(t){var i=t;if(!eh(e,t)){if(Uo(e))throw Error(s(418));t=gn(i.nextSibling);var o=vt;t&&eh(e,t)?Zd(o,i):(e.flags=e.flags&-4097|2,Te=!1,vt=e)}}else{if(Uo(e))throw Error(s(418));e.flags=e.flags&-4097|2,Te=!1,vt=e}}}function th(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;vt=e}function Es(e){if(e!==vt)return!1;if(!Te)return th(e),Te=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!zo(e.type,e.memoizedProps)),t&&(t=xt)){if(Uo(e))throw nh(),Error(s(418));for(;t;)Zd(e,t),t=gn(t.nextSibling)}if(th(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"){if(t===0){xt=gn(e.nextSibling);break e}t--}else i!=="$"&&i!=="$!"&&i!=="$?"||t++}e=e.nextSibling}xt=null}}else xt=vt?gn(e.stateNode.nextSibling):null;return!0}function nh(){for(var e=xt;e;)e=gn(e.nextSibling)}function fr(){xt=vt=null,Te=!1}function $o(e){At===null?At=[e]:At.push(e)}var Vx=B.ReactCurrentBatchConfig;function hi(e,t,i){if(e=i.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(i._owner){if(i=i._owner,i){if(i.tag!==1)throw Error(s(309));var o=i.stateNode}if(!o)throw Error(s(147,e));var d=o,f=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===f?t.ref:(t=function(x){var j=d.refs;x===null?delete j[f]:j[f]=x},t._stringRef=f,t)}if(typeof e!="string")throw Error(s(284));if(!i._owner)throw Error(s(290,e))}return e}function Ps(e,t){throw e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function rh(e){var t=e._init;return t(e._payload)}function ih(e){function t(R,N){if(e){var A=R.deletions;A===null?(R.deletions=[N],R.flags|=16):A.push(N)}}function i(R,N){if(!e)return null;for(;N!==null;)t(R,N),N=N.sibling;return null}function o(R,N){for(R=new Map;N!==null;)N.key!==null?R.set(N.key,N):R.set(N.index,N),N=N.sibling;return R}function d(R,N){return R=Tn(R,N),R.index=0,R.sibling=null,R}function f(R,N,A){return R.index=A,e?(A=R.alternate,A!==null?(A=A.index,A<N?(R.flags|=2,N):A):(R.flags|=2,N)):(R.flags|=1048576,N)}function x(R){return e&&R.alternate===null&&(R.flags|=2),R}function j(R,N,A,U){return N===null||N.tag!==6?(N=Dl(A,R.mode,U),N.return=R,N):(N=d(N,A),N.return=R,N)}function b(R,N,A,U){var J=A.type;return J===ne?I(R,N,A.props.children,U,A.key):N!==null&&(N.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===rt&&rh(J)===N.type)?(U=d(N,A.props),U.ref=hi(R,N,A),U.return=R,U):(U=Zs(A.type,A.key,A.props,null,R.mode,U),U.ref=hi(R,N,A),U.return=R,U)}function z(R,N,A,U){return N===null||N.tag!==4||N.stateNode.containerInfo!==A.containerInfo||N.stateNode.implementation!==A.implementation?(N=Ll(A,R.mode,U),N.return=R,N):(N=d(N,A.children||[]),N.return=R,N)}function I(R,N,A,U,J){return N===null||N.tag!==7?(N=Kn(A,R.mode,U,J),N.return=R,N):(N=d(N,A),N.return=R,N)}function O(R,N,A){if(typeof N=="string"&&N!==""||typeof N=="number")return N=Dl(""+N,R.mode,A),N.return=R,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case F:return A=Zs(N.type,N.key,N.props,null,R.mode,A),A.ref=hi(R,null,N),A.return=R,A;case Y:return N=Ll(N,R.mode,A),N.return=R,N;case rt:var U=N._init;return O(R,U(N._payload),A)}if(Ur(N)||Z(N))return N=Kn(N,R.mode,A,null),N.return=R,N;Ps(R,N)}return null}function _(R,N,A,U){var J=N!==null?N.key:null;if(typeof A=="string"&&A!==""||typeof A=="number")return J!==null?null:j(R,N,""+A,U);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case F:return A.key===J?b(R,N,A,U):null;case Y:return A.key===J?z(R,N,A,U):null;case rt:return J=A._init,_(R,N,J(A._payload),U)}if(Ur(A)||Z(A))return J!==null?null:I(R,N,A,U,null);Ps(R,A)}return null}function W(R,N,A,U,J){if(typeof U=="string"&&U!==""||typeof U=="number")return R=R.get(A)||null,j(N,R,""+U,J);if(typeof U=="object"&&U!==null){switch(U.$$typeof){case F:return R=R.get(U.key===null?A:U.key)||null,b(N,R,U,J);case Y:return R=R.get(U.key===null?A:U.key)||null,z(N,R,U,J);case rt:var ee=U._init;return W(R,N,A,ee(U._payload),J)}if(Ur(U)||Z(U))return R=R.get(A)||null,I(N,R,U,J,null);Ps(N,U)}return null}function Q(R,N,A,U){for(var J=null,ee=null,te=N,ae=N=0,We=null;te!==null&&ae<A.length;ae++){te.index>ae?(We=te,te=null):We=te.sibling;var ve=_(R,te,A[ae],U);if(ve===null){te===null&&(te=We);break}e&&te&&ve.alternate===null&&t(R,te),N=f(ve,N,ae),ee===null?J=ve:ee.sibling=ve,ee=ve,te=We}if(ae===A.length)return i(R,te),Te&&In(R,ae),J;if(te===null){for(;ae<A.length;ae++)te=O(R,A[ae],U),te!==null&&(N=f(te,N,ae),ee===null?J=te:ee.sibling=te,ee=te);return Te&&In(R,ae),J}for(te=o(R,te);ae<A.length;ae++)We=W(te,R,ae,A[ae],U),We!==null&&(e&&We.alternate!==null&&te.delete(We.key===null?ae:We.key),N=f(We,N,ae),ee===null?J=We:ee.sibling=We,ee=We);return e&&te.forEach(function(En){return t(R,En)}),Te&&In(R,ae),J}function X(R,N,A,U){var J=Z(A);if(typeof J!="function")throw Error(s(150));if(A=J.call(A),A==null)throw Error(s(151));for(var ee=J=null,te=N,ae=N=0,We=null,ve=A.next();te!==null&&!ve.done;ae++,ve=A.next()){te.index>ae?(We=te,te=null):We=te.sibling;var En=_(R,te,ve.value,U);if(En===null){te===null&&(te=We);break}e&&te&&En.alternate===null&&t(R,te),N=f(En,N,ae),ee===null?J=En:ee.sibling=En,ee=En,te=We}if(ve.done)return i(R,te),Te&&In(R,ae),J;if(te===null){for(;!ve.done;ae++,ve=A.next())ve=O(R,ve.value,U),ve!==null&&(N=f(ve,N,ae),ee===null?J=ve:ee.sibling=ve,ee=ve);return Te&&In(R,ae),J}for(te=o(R,te);!ve.done;ae++,ve=A.next())ve=W(te,R,ae,ve.value,U),ve!==null&&(e&&ve.alternate!==null&&te.delete(ve.key===null?ae:ve.key),N=f(ve,N,ae),ee===null?J=ve:ee.sibling=ve,ee=ve);return e&&te.forEach(function(gy){return t(R,gy)}),Te&&In(R,ae),J}function _e(R,N,A,U){if(typeof A=="object"&&A!==null&&A.type===ne&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case F:e:{for(var J=A.key,ee=N;ee!==null;){if(ee.key===J){if(J=A.type,J===ne){if(ee.tag===7){i(R,ee.sibling),N=d(ee,A.props.children),N.return=R,R=N;break e}}else if(ee.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===rt&&rh(J)===ee.type){i(R,ee.sibling),N=d(ee,A.props),N.ref=hi(R,ee,A),N.return=R,R=N;break e}i(R,ee);break}else t(R,ee);ee=ee.sibling}A.type===ne?(N=Kn(A.props.children,R.mode,U,A.key),N.return=R,R=N):(U=Zs(A.type,A.key,A.props,null,R.mode,U),U.ref=hi(R,N,A),U.return=R,R=U)}return x(R);case Y:e:{for(ee=A.key;N!==null;){if(N.key===ee)if(N.tag===4&&N.stateNode.containerInfo===A.containerInfo&&N.stateNode.implementation===A.implementation){i(R,N.sibling),N=d(N,A.children||[]),N.return=R,R=N;break e}else{i(R,N);break}else t(R,N);N=N.sibling}N=Ll(A,R.mode,U),N.return=R,R=N}return x(R);case rt:return ee=A._init,_e(R,N,ee(A._payload),U)}if(Ur(A))return Q(R,N,A,U);if(Z(A))return X(R,N,A,U);Ps(R,A)}return typeof A=="string"&&A!==""||typeof A=="number"?(A=""+A,N!==null&&N.tag===6?(i(R,N.sibling),N=d(N,A),N.return=R,R=N):(i(R,N),N=Dl(A,R.mode,U),N.return=R,R=N),x(R)):i(R,N)}return _e}var pr=ih(!0),sh=ih(!1),Rs=vn(null),Ms=null,mr=null,Ho=null;function Wo(){Ho=mr=Ms=null}function Ko(e){var t=Rs.current;Ne(Rs),e._currentValue=t}function Go(e,t,i){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===i)break;e=e.return}}function gr(e,t){Ms=e,Ho=mr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(ut=!0),e.firstContext=null)}function bt(e){var t=e._currentValue;if(Ho!==e)if(e={context:e,memoizedValue:t,next:null},mr===null){if(Ms===null)throw Error(s(308));mr=e,Ms.dependencies={lanes:0,firstContext:e}}else mr=mr.next=e;return t}var Fn=null;function Yo(e){Fn===null?Fn=[e]:Fn.push(e)}function ah(e,t,i,o){var d=t.interleaved;return d===null?(i.next=i,Yo(t)):(i.next=d.next,d.next=i),t.interleaved=i,nn(e,o)}function nn(e,t){e.lanes|=t;var i=e.alternate;for(i!==null&&(i.lanes|=t),i=e,e=e.return;e!==null;)e.childLanes|=t,i=e.alternate,i!==null&&(i.childLanes|=t),i=e,e=e.return;return i.tag===3?i.stateNode:null}var wn=!1;function Qo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function oh(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function rn(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function jn(e,t,i){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(fe&2)!==0){var d=o.pending;return d===null?t.next=t:(t.next=d.next,d.next=t),o.pending=t,nn(e,i)}return d=o.interleaved,d===null?(t.next=t,Yo(o)):(t.next=d.next,d.next=t),o.interleaved=t,nn(e,i)}function As(e,t,i){if(t=t.updateQueue,t!==null&&(t=t.shared,(i&4194240)!==0)){var o=t.lanes;o&=e.pendingLanes,i|=o,t.lanes=i,lo(e,i)}}function lh(e,t){var i=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,i===o)){var d=null,f=null;if(i=i.firstBaseUpdate,i!==null){do{var x={eventTime:i.eventTime,lane:i.lane,tag:i.tag,payload:i.payload,callback:i.callback,next:null};f===null?d=f=x:f=f.next=x,i=i.next}while(i!==null);f===null?d=f=t:f=f.next=t}else d=f=t;i={baseState:o.baseState,firstBaseUpdate:d,lastBaseUpdate:f,shared:o.shared,effects:o.effects},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=t:e.next=t,i.lastBaseUpdate=t}function zs(e,t,i,o){var d=e.updateQueue;wn=!1;var f=d.firstBaseUpdate,x=d.lastBaseUpdate,j=d.shared.pending;if(j!==null){d.shared.pending=null;var b=j,z=b.next;b.next=null,x===null?f=z:x.next=z,x=b;var I=e.alternate;I!==null&&(I=I.updateQueue,j=I.lastBaseUpdate,j!==x&&(j===null?I.firstBaseUpdate=z:j.next=z,I.lastBaseUpdate=b))}if(f!==null){var O=d.baseState;x=0,I=z=b=null,j=f;do{var _=j.lane,W=j.eventTime;if((o&_)===_){I!==null&&(I=I.next={eventTime:W,lane:0,tag:j.tag,payload:j.payload,callback:j.callback,next:null});e:{var Q=e,X=j;switch(_=t,W=i,X.tag){case 1:if(Q=X.payload,typeof Q=="function"){O=Q.call(W,O,_);break e}O=Q;break e;case 3:Q.flags=Q.flags&-65537|128;case 0:if(Q=X.payload,_=typeof Q=="function"?Q.call(W,O,_):Q,_==null)break e;O=H({},O,_);break e;case 2:wn=!0}}j.callback!==null&&j.lane!==0&&(e.flags|=64,_=d.effects,_===null?d.effects=[j]:_.push(j))}else W={eventTime:W,lane:_,tag:j.tag,payload:j.payload,callback:j.callback,next:null},I===null?(z=I=W,b=O):I=I.next=W,x|=_;if(j=j.next,j===null){if(j=d.shared.pending,j===null)break;_=j,j=_.next,_.next=null,d.lastBaseUpdate=_,d.shared.pending=null}}while(!0);if(I===null&&(b=O),d.baseState=b,d.firstBaseUpdate=z,d.lastBaseUpdate=I,t=d.shared.interleaved,t!==null){d=t;do x|=d.lane,d=d.next;while(d!==t)}else f===null&&(d.shared.lanes=0);Bn|=x,e.lanes=x,e.memoizedState=O}}function ch(e,t,i){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var o=e[t],d=o.callback;if(d!==null){if(o.callback=null,o=i,typeof d!="function")throw Error(s(191,d));d.call(o)}}}var fi={},Wt=vn(fi),pi=vn(fi),mi=vn(fi);function On(e){if(e===fi)throw Error(s(174));return e}function qo(e,t){switch(ke(mi,t),ke(pi,e),ke(Wt,fi),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:qa(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=qa(t,e)}Ne(Wt),ke(Wt,t)}function vr(){Ne(Wt),Ne(pi),Ne(mi)}function uh(e){On(mi.current);var t=On(Wt.current),i=qa(t,e.type);t!==i&&(ke(pi,e),ke(Wt,i))}function Xo(e){pi.current===e&&(Ne(Wt),Ne(pi))}var Pe=vn(0);function Ds(e){for(var t=e;t!==null;){if(t.tag===13){var i=t.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||i.data==="$?"||i.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Jo=[];function Zo(){for(var e=0;e<Jo.length;e++)Jo[e]._workInProgressVersionPrimary=null;Jo.length=0}var Ls=B.ReactCurrentDispatcher,el=B.ReactCurrentBatchConfig,Un=0,Re=null,Oe=null,$e=null,_s=!1,gi=!1,vi=0,Ix=0;function Je(){throw Error(s(321))}function tl(e,t){if(t===null)return!1;for(var i=0;i<t.length&&i<e.length;i++)if(!Mt(e[i],t[i]))return!1;return!0}function nl(e,t,i,o,d,f){if(Un=f,Re=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ls.current=e===null||e.memoizedState===null?Bx:$x,e=i(o,d),gi){f=0;do{if(gi=!1,vi=0,25<=f)throw Error(s(301));f+=1,$e=Oe=null,t.updateQueue=null,Ls.current=Hx,e=i(o,d)}while(gi)}if(Ls.current=Fs,t=Oe!==null&&Oe.next!==null,Un=0,$e=Oe=Re=null,_s=!1,t)throw Error(s(300));return e}function rl(){var e=vi!==0;return vi=0,e}function Kt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return $e===null?Re.memoizedState=$e=e:$e=$e.next=e,$e}function St(){if(Oe===null){var e=Re.alternate;e=e!==null?e.memoizedState:null}else e=Oe.next;var t=$e===null?Re.memoizedState:$e.next;if(t!==null)$e=t,Oe=e;else{if(e===null)throw Error(s(310));Oe=e,e={memoizedState:Oe.memoizedState,baseState:Oe.baseState,baseQueue:Oe.baseQueue,queue:Oe.queue,next:null},$e===null?Re.memoizedState=$e=e:$e=$e.next=e}return $e}function xi(e,t){return typeof t=="function"?t(e):t}function il(e){var t=St(),i=t.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=e;var o=Oe,d=o.baseQueue,f=i.pending;if(f!==null){if(d!==null){var x=d.next;d.next=f.next,f.next=x}o.baseQueue=d=f,i.pending=null}if(d!==null){f=d.next,o=o.baseState;var j=x=null,b=null,z=f;do{var I=z.lane;if((Un&I)===I)b!==null&&(b=b.next={lane:0,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null}),o=z.hasEagerState?z.eagerState:e(o,z.action);else{var O={lane:I,action:z.action,hasEagerState:z.hasEagerState,eagerState:z.eagerState,next:null};b===null?(j=b=O,x=o):b=b.next=O,Re.lanes|=I,Bn|=I}z=z.next}while(z!==null&&z!==f);b===null?x=o:b.next=j,Mt(o,t.memoizedState)||(ut=!0),t.memoizedState=o,t.baseState=x,t.baseQueue=b,i.lastRenderedState=o}if(e=i.interleaved,e!==null){d=e;do f=d.lane,Re.lanes|=f,Bn|=f,d=d.next;while(d!==e)}else d===null&&(i.lanes=0);return[t.memoizedState,i.dispatch]}function sl(e){var t=St(),i=t.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=e;var o=i.dispatch,d=i.pending,f=t.memoizedState;if(d!==null){i.pending=null;var x=d=d.next;do f=e(f,x.action),x=x.next;while(x!==d);Mt(f,t.memoizedState)||(ut=!0),t.memoizedState=f,t.baseQueue===null&&(t.baseState=f),i.lastRenderedState=f}return[f,o]}function dh(){}function hh(e,t){var i=Re,o=St(),d=t(),f=!Mt(o.memoizedState,d);if(f&&(o.memoizedState=d,ut=!0),o=o.queue,al(mh.bind(null,i,o,e),[e]),o.getSnapshot!==t||f||$e!==null&&$e.memoizedState.tag&1){if(i.flags|=2048,yi(9,ph.bind(null,i,o,d,t),void 0,null),He===null)throw Error(s(349));(Un&30)!==0||fh(i,t,d)}return d}function fh(e,t,i){e.flags|=16384,e={getSnapshot:t,value:i},t=Re.updateQueue,t===null?(t={lastEffect:null,stores:null},Re.updateQueue=t,t.stores=[e]):(i=t.stores,i===null?t.stores=[e]:i.push(e))}function ph(e,t,i,o){t.value=i,t.getSnapshot=o,gh(t)&&vh(e)}function mh(e,t,i){return i(function(){gh(t)&&vh(e)})}function gh(e){var t=e.getSnapshot;e=e.value;try{var i=t();return!Mt(e,i)}catch{return!0}}function vh(e){var t=nn(e,1);t!==null&&_t(t,e,1,-1)}function xh(e){var t=Kt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:xi,lastRenderedState:e},t.queue=e,e=e.dispatch=Ux.bind(null,Re,e),[t.memoizedState,e]}function yi(e,t,i,o){return e={tag:e,create:t,destroy:i,deps:o,next:null},t=Re.updateQueue,t===null?(t={lastEffect:null,stores:null},Re.updateQueue=t,t.lastEffect=e.next=e):(i=t.lastEffect,i===null?t.lastEffect=e.next=e:(o=i.next,i.next=e,e.next=o,t.lastEffect=e)),e}function yh(){return St().memoizedState}function Vs(e,t,i,o){var d=Kt();Re.flags|=e,d.memoizedState=yi(1|t,i,void 0,o===void 0?null:o)}function Is(e,t,i,o){var d=St();o=o===void 0?null:o;var f=void 0;if(Oe!==null){var x=Oe.memoizedState;if(f=x.destroy,o!==null&&tl(o,x.deps)){d.memoizedState=yi(t,i,f,o);return}}Re.flags|=e,d.memoizedState=yi(1|t,i,f,o)}function wh(e,t){return Vs(8390656,8,e,t)}function al(e,t){return Is(2048,8,e,t)}function jh(e,t){return Is(4,2,e,t)}function kh(e,t){return Is(4,4,e,t)}function bh(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Sh(e,t,i){return i=i!=null?i.concat([e]):null,Is(4,4,bh.bind(null,t,e),i)}function ol(){}function Nh(e,t){var i=St();t=t===void 0?null:t;var o=i.memoizedState;return o!==null&&t!==null&&tl(t,o[1])?o[0]:(i.memoizedState=[e,t],e)}function Ch(e,t){var i=St();t=t===void 0?null:t;var o=i.memoizedState;return o!==null&&t!==null&&tl(t,o[1])?o[0]:(e=e(),i.memoizedState=[e,t],e)}function Th(e,t,i){return(Un&21)===0?(e.baseState&&(e.baseState=!1,ut=!0),e.memoizedState=i):(Mt(i,t)||(i=rd(),Re.lanes|=i,Bn|=i,e.baseState=!0),t)}function Fx(e,t){var i=we;we=i!==0&&4>i?i:4,e(!0);var o=el.transition;el.transition={};try{e(!1),t()}finally{we=i,el.transition=o}}function Eh(){return St().memoizedState}function Ox(e,t,i){var o=Nn(e);if(i={lane:o,action:i,hasEagerState:!1,eagerState:null,next:null},Ph(e))Rh(t,i);else if(i=ah(e,t,i,o),i!==null){var d=st();_t(i,e,o,d),Mh(i,t,o)}}function Ux(e,t,i){var o=Nn(e),d={lane:o,action:i,hasEagerState:!1,eagerState:null,next:null};if(Ph(e))Rh(t,d);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=t.lastRenderedReducer,f!==null))try{var x=t.lastRenderedState,j=f(x,i);if(d.hasEagerState=!0,d.eagerState=j,Mt(j,x)){var b=t.interleaved;b===null?(d.next=d,Yo(t)):(d.next=b.next,b.next=d),t.interleaved=d;return}}catch{}finally{}i=ah(e,t,d,o),i!==null&&(d=st(),_t(i,e,o,d),Mh(i,t,o))}}function Ph(e){var t=e.alternate;return e===Re||t!==null&&t===Re}function Rh(e,t){gi=_s=!0;var i=e.pending;i===null?t.next=t:(t.next=i.next,i.next=t),e.pending=t}function Mh(e,t,i){if((i&4194240)!==0){var o=t.lanes;o&=e.pendingLanes,i|=o,t.lanes=i,lo(e,i)}}var Fs={readContext:bt,useCallback:Je,useContext:Je,useEffect:Je,useImperativeHandle:Je,useInsertionEffect:Je,useLayoutEffect:Je,useMemo:Je,useReducer:Je,useRef:Je,useState:Je,useDebugValue:Je,useDeferredValue:Je,useTransition:Je,useMutableSource:Je,useSyncExternalStore:Je,useId:Je,unstable_isNewReconciler:!1},Bx={readContext:bt,useCallback:function(e,t){return Kt().memoizedState=[e,t===void 0?null:t],e},useContext:bt,useEffect:wh,useImperativeHandle:function(e,t,i){return i=i!=null?i.concat([e]):null,Vs(4194308,4,bh.bind(null,t,e),i)},useLayoutEffect:function(e,t){return Vs(4194308,4,e,t)},useInsertionEffect:function(e,t){return Vs(4,2,e,t)},useMemo:function(e,t){var i=Kt();return t=t===void 0?null:t,e=e(),i.memoizedState=[e,t],e},useReducer:function(e,t,i){var o=Kt();return t=i!==void 0?i(t):t,o.memoizedState=o.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},o.queue=e,e=e.dispatch=Ox.bind(null,Re,e),[o.memoizedState,e]},useRef:function(e){var t=Kt();return e={current:e},t.memoizedState=e},useState:xh,useDebugValue:ol,useDeferredValue:function(e){return Kt().memoizedState=e},useTransition:function(){var e=xh(!1),t=e[0];return e=Fx.bind(null,e[1]),Kt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,i){var o=Re,d=Kt();if(Te){if(i===void 0)throw Error(s(407));i=i()}else{if(i=t(),He===null)throw Error(s(349));(Un&30)!==0||fh(o,t,i)}d.memoizedState=i;var f={value:i,getSnapshot:t};return d.queue=f,wh(mh.bind(null,o,f,e),[e]),o.flags|=2048,yi(9,ph.bind(null,o,f,i,t),void 0,null),i},useId:function(){var e=Kt(),t=He.identifierPrefix;if(Te){var i=tn,o=en;i=(o&~(1<<32-Rt(o)-1)).toString(32)+i,t=":"+t+"R"+i,i=vi++,0<i&&(t+="H"+i.toString(32)),t+=":"}else i=Ix++,t=":"+t+"r"+i.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},$x={readContext:bt,useCallback:Nh,useContext:bt,useEffect:al,useImperativeHandle:Sh,useInsertionEffect:jh,useLayoutEffect:kh,useMemo:Ch,useReducer:il,useRef:yh,useState:function(){return il(xi)},useDebugValue:ol,useDeferredValue:function(e){var t=St();return Th(t,Oe.memoizedState,e)},useTransition:function(){var e=il(xi)[0],t=St().memoizedState;return[e,t]},useMutableSource:dh,useSyncExternalStore:hh,useId:Eh,unstable_isNewReconciler:!1},Hx={readContext:bt,useCallback:Nh,useContext:bt,useEffect:al,useImperativeHandle:Sh,useInsertionEffect:jh,useLayoutEffect:kh,useMemo:Ch,useReducer:sl,useRef:yh,useState:function(){return sl(xi)},useDebugValue:ol,useDeferredValue:function(e){var t=St();return Oe===null?t.memoizedState=e:Th(t,Oe.memoizedState,e)},useTransition:function(){var e=sl(xi)[0],t=St().memoizedState;return[e,t]},useMutableSource:dh,useSyncExternalStore:hh,useId:Eh,unstable_isNewReconciler:!1};function zt(e,t){if(e&&e.defaultProps){t=H({},t),e=e.defaultProps;for(var i in e)t[i]===void 0&&(t[i]=e[i]);return t}return t}function ll(e,t,i,o){t=e.memoizedState,i=i(o,t),i=i==null?t:H({},t,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var Os={isMounted:function(e){return(e=e._reactInternals)?Dn(e)===e:!1},enqueueSetState:function(e,t,i){e=e._reactInternals;var o=st(),d=Nn(e),f=rn(o,d);f.payload=t,i!=null&&(f.callback=i),t=jn(e,f,d),t!==null&&(_t(t,e,d,o),As(t,e,d))},enqueueReplaceState:function(e,t,i){e=e._reactInternals;var o=st(),d=Nn(e),f=rn(o,d);f.tag=1,f.payload=t,i!=null&&(f.callback=i),t=jn(e,f,d),t!==null&&(_t(t,e,d,o),As(t,e,d))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var i=st(),o=Nn(e),d=rn(i,o);d.tag=2,t!=null&&(d.callback=t),t=jn(e,d,o),t!==null&&(_t(t,e,o,i),As(t,e,o))}};function Ah(e,t,i,o,d,f,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,f,x):t.prototype&&t.prototype.isPureReactComponent?!si(i,o)||!si(d,f):!0}function zh(e,t,i){var o=!1,d=xn,f=t.contextType;return typeof f=="object"&&f!==null?f=bt(f):(d=ct(t)?_n:Xe.current,o=t.contextTypes,f=(o=o!=null)?ur(e,d):xn),t=new t(i,f),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Os,e.stateNode=t,t._reactInternals=e,o&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=d,e.__reactInternalMemoizedMaskedChildContext=f),t}function Dh(e,t,i,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(i,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(i,o),t.state!==e&&Os.enqueueReplaceState(t,t.state,null)}function cl(e,t,i,o){var d=e.stateNode;d.props=i,d.state=e.memoizedState,d.refs={},Qo(e);var f=t.contextType;typeof f=="object"&&f!==null?d.context=bt(f):(f=ct(t)?_n:Xe.current,d.context=ur(e,f)),d.state=e.memoizedState,f=t.getDerivedStateFromProps,typeof f=="function"&&(ll(e,t,f,i),d.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(t=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),t!==d.state&&Os.enqueueReplaceState(d,d.state,null),zs(e,i,d,o),d.state=e.memoizedState),typeof d.componentDidMount=="function"&&(e.flags|=4194308)}function xr(e,t){try{var i="",o=t;do i+=me(o),o=o.return;while(o);var d=i}catch(f){d=`
Error generating stack: `+f.message+`
`+f.stack}return{value:e,source:t,stack:d,digest:null}}function ul(e,t,i){return{value:e,source:null,stack:i??null,digest:t??null}}function dl(e,t){try{console.error(t.value)}catch(i){setTimeout(function(){throw i})}}var Wx=typeof WeakMap=="function"?WeakMap:Map;function Lh(e,t,i){i=rn(-1,i),i.tag=3,i.payload={element:null};var o=t.value;return i.callback=function(){Gs||(Gs=!0,Cl=o),dl(e,t)},i}function _h(e,t,i){i=rn(-1,i),i.tag=3;var o=e.type.getDerivedStateFromError;if(typeof o=="function"){var d=t.value;i.payload=function(){return o(d)},i.callback=function(){dl(e,t)}}var f=e.stateNode;return f!==null&&typeof f.componentDidCatch=="function"&&(i.callback=function(){dl(e,t),typeof o!="function"&&(bn===null?bn=new Set([this]):bn.add(this));var x=t.stack;this.componentDidCatch(t.value,{componentStack:x!==null?x:""})}),i}function Vh(e,t,i){var o=e.pingCache;if(o===null){o=e.pingCache=new Wx;var d=new Set;o.set(t,d)}else d=o.get(t),d===void 0&&(d=new Set,o.set(t,d));d.has(i)||(d.add(i),e=sy.bind(null,e,t,i),t.then(e,e))}function Ih(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Fh(e,t,i,o,d){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,i.flags|=131072,i.flags&=-52805,i.tag===1&&(i.alternate===null?i.tag=17:(t=rn(-1,1),t.tag=2,jn(i,t,1))),i.lanes|=1),e):(e.flags|=65536,e.lanes=d,e)}var Kx=B.ReactCurrentOwner,ut=!1;function it(e,t,i,o){t.child=e===null?sh(t,null,i,o):pr(t,e.child,i,o)}function Oh(e,t,i,o,d){i=i.render;var f=t.ref;return gr(t,d),o=nl(e,t,i,o,f,d),i=rl(),e!==null&&!ut?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~d,sn(e,t,d)):(Te&&i&&Fo(t),t.flags|=1,it(e,t,o,d),t.child)}function Uh(e,t,i,o,d){if(e===null){var f=i.type;return typeof f=="function"&&!zl(f)&&f.defaultProps===void 0&&i.compare===null&&i.defaultProps===void 0?(t.tag=15,t.type=f,Bh(e,t,f,o,d)):(e=Zs(i.type,null,o,t,t.mode,d),e.ref=t.ref,e.return=t,t.child=e)}if(f=e.child,(e.lanes&d)===0){var x=f.memoizedProps;if(i=i.compare,i=i!==null?i:si,i(x,o)&&e.ref===t.ref)return sn(e,t,d)}return t.flags|=1,e=Tn(f,o),e.ref=t.ref,e.return=t,t.child=e}function Bh(e,t,i,o,d){if(e!==null){var f=e.memoizedProps;if(si(f,o)&&e.ref===t.ref)if(ut=!1,t.pendingProps=o=f,(e.lanes&d)!==0)(e.flags&131072)!==0&&(ut=!0);else return t.lanes=e.lanes,sn(e,t,d)}return hl(e,t,i,o,d)}function $h(e,t,i){var o=t.pendingProps,d=o.children,f=e!==null?e.memoizedState:null;if(o.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ke(wr,yt),yt|=i;else{if((i&1073741824)===0)return e=f!==null?f.baseLanes|i:i,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ke(wr,yt),yt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},o=f!==null?f.baseLanes:i,ke(wr,yt),yt|=o}else f!==null?(o=f.baseLanes|i,t.memoizedState=null):o=i,ke(wr,yt),yt|=o;return it(e,t,d,i),t.child}function Hh(e,t){var i=t.ref;(e===null&&i!==null||e!==null&&e.ref!==i)&&(t.flags|=512,t.flags|=2097152)}function hl(e,t,i,o,d){var f=ct(i)?_n:Xe.current;return f=ur(t,f),gr(t,d),i=nl(e,t,i,o,f,d),o=rl(),e!==null&&!ut?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~d,sn(e,t,d)):(Te&&o&&Fo(t),t.flags|=1,it(e,t,i,d),t.child)}function Wh(e,t,i,o,d){if(ct(i)){var f=!0;Ss(t)}else f=!1;if(gr(t,d),t.stateNode===null)Bs(e,t),zh(t,i,o),cl(t,i,o,d),o=!0;else if(e===null){var x=t.stateNode,j=t.memoizedProps;x.props=j;var b=x.context,z=i.contextType;typeof z=="object"&&z!==null?z=bt(z):(z=ct(i)?_n:Xe.current,z=ur(t,z));var I=i.getDerivedStateFromProps,O=typeof I=="function"||typeof x.getSnapshotBeforeUpdate=="function";O||typeof x.UNSAFE_componentWillReceiveProps!="function"&&typeof x.componentWillReceiveProps!="function"||(j!==o||b!==z)&&Dh(t,x,o,z),wn=!1;var _=t.memoizedState;x.state=_,zs(t,o,x,d),b=t.memoizedState,j!==o||_!==b||lt.current||wn?(typeof I=="function"&&(ll(t,i,I,o),b=t.memoizedState),(j=wn||Ah(t,i,j,o,_,b,z))?(O||typeof x.UNSAFE_componentWillMount!="function"&&typeof x.componentWillMount!="function"||(typeof x.componentWillMount=="function"&&x.componentWillMount(),typeof x.UNSAFE_componentWillMount=="function"&&x.UNSAFE_componentWillMount()),typeof x.componentDidMount=="function"&&(t.flags|=4194308)):(typeof x.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=b),x.props=o,x.state=b,x.context=z,o=j):(typeof x.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{x=t.stateNode,oh(e,t),j=t.memoizedProps,z=t.type===t.elementType?j:zt(t.type,j),x.props=z,O=t.pendingProps,_=x.context,b=i.contextType,typeof b=="object"&&b!==null?b=bt(b):(b=ct(i)?_n:Xe.current,b=ur(t,b));var W=i.getDerivedStateFromProps;(I=typeof W=="function"||typeof x.getSnapshotBeforeUpdate=="function")||typeof x.UNSAFE_componentWillReceiveProps!="function"&&typeof x.componentWillReceiveProps!="function"||(j!==O||_!==b)&&Dh(t,x,o,b),wn=!1,_=t.memoizedState,x.state=_,zs(t,o,x,d);var Q=t.memoizedState;j!==O||_!==Q||lt.current||wn?(typeof W=="function"&&(ll(t,i,W,o),Q=t.memoizedState),(z=wn||Ah(t,i,z,o,_,Q,b)||!1)?(I||typeof x.UNSAFE_componentWillUpdate!="function"&&typeof x.componentWillUpdate!="function"||(typeof x.componentWillUpdate=="function"&&x.componentWillUpdate(o,Q,b),typeof x.UNSAFE_componentWillUpdate=="function"&&x.UNSAFE_componentWillUpdate(o,Q,b)),typeof x.componentDidUpdate=="function"&&(t.flags|=4),typeof x.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof x.componentDidUpdate!="function"||j===e.memoizedProps&&_===e.memoizedState||(t.flags|=4),typeof x.getSnapshotBeforeUpdate!="function"||j===e.memoizedProps&&_===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=Q),x.props=o,x.state=Q,x.context=b,o=z):(typeof x.componentDidUpdate!="function"||j===e.memoizedProps&&_===e.memoizedState||(t.flags|=4),typeof x.getSnapshotBeforeUpdate!="function"||j===e.memoizedProps&&_===e.memoizedState||(t.flags|=1024),o=!1)}return fl(e,t,i,o,f,d)}function fl(e,t,i,o,d,f){Hh(e,t);var x=(t.flags&128)!==0;if(!o&&!x)return d&&qd(t,i,!1),sn(e,t,f);o=t.stateNode,Kx.current=t;var j=x&&typeof i.getDerivedStateFromError!="function"?null:o.render();return t.flags|=1,e!==null&&x?(t.child=pr(t,e.child,null,f),t.child=pr(t,null,j,f)):it(e,t,j,f),t.memoizedState=o.state,d&&qd(t,i,!0),t.child}function Kh(e){var t=e.stateNode;t.pendingContext?Yd(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Yd(e,t.context,!1),qo(e,t.containerInfo)}function Gh(e,t,i,o,d){return fr(),$o(d),t.flags|=256,it(e,t,i,o),t.child}var pl={dehydrated:null,treeContext:null,retryLane:0};function ml(e){return{baseLanes:e,cachePool:null,transitions:null}}function Yh(e,t,i){var o=t.pendingProps,d=Pe.current,f=!1,x=(t.flags&128)!==0,j;if((j=x)||(j=e!==null&&e.memoizedState===null?!1:(d&2)!==0),j?(f=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(d|=1),ke(Pe,d&1),e===null)return Bo(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(x=o.children,e=o.fallback,f?(o=t.mode,f=t.child,x={mode:"hidden",children:x},(o&1)===0&&f!==null?(f.childLanes=0,f.pendingProps=x):f=ea(x,o,0,null),e=Kn(e,o,i,null),f.return=t,e.return=t,f.sibling=e,t.child=f,t.child.memoizedState=ml(i),t.memoizedState=pl,e):gl(t,x));if(d=e.memoizedState,d!==null&&(j=d.dehydrated,j!==null))return Gx(e,t,x,o,j,d,i);if(f){f=o.fallback,x=t.mode,d=e.child,j=d.sibling;var b={mode:"hidden",children:o.children};return(x&1)===0&&t.child!==d?(o=t.child,o.childLanes=0,o.pendingProps=b,t.deletions=null):(o=Tn(d,b),o.subtreeFlags=d.subtreeFlags&14680064),j!==null?f=Tn(j,f):(f=Kn(f,x,i,null),f.flags|=2),f.return=t,o.return=t,o.sibling=f,t.child=o,o=f,f=t.child,x=e.child.memoizedState,x=x===null?ml(i):{baseLanes:x.baseLanes|i,cachePool:null,transitions:x.transitions},f.memoizedState=x,f.childLanes=e.childLanes&~i,t.memoizedState=pl,o}return f=e.child,e=f.sibling,o=Tn(f,{mode:"visible",children:o.children}),(t.mode&1)===0&&(o.lanes=i),o.return=t,o.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=o,t.memoizedState=null,o}function gl(e,t){return t=ea({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Us(e,t,i,o){return o!==null&&$o(o),pr(t,e.child,null,i),e=gl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Gx(e,t,i,o,d,f,x){if(i)return t.flags&256?(t.flags&=-257,o=ul(Error(s(422))),Us(e,t,x,o)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(f=o.fallback,d=t.mode,o=ea({mode:"visible",children:o.children},d,0,null),f=Kn(f,d,x,null),f.flags|=2,o.return=t,f.return=t,o.sibling=f,t.child=o,(t.mode&1)!==0&&pr(t,e.child,null,x),t.child.memoizedState=ml(x),t.memoizedState=pl,f);if((t.mode&1)===0)return Us(e,t,x,null);if(d.data==="$!"){if(o=d.nextSibling&&d.nextSibling.dataset,o)var j=o.dgst;return o=j,f=Error(s(419)),o=ul(f,o,void 0),Us(e,t,x,o)}if(j=(x&e.childLanes)!==0,ut||j){if(o=He,o!==null){switch(x&-x){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(o.suspendedLanes|x))!==0?0:d,d!==0&&d!==f.retryLane&&(f.retryLane=d,nn(e,d),_t(o,e,d,-1))}return Al(),o=ul(Error(s(421))),Us(e,t,x,o)}return d.data==="$?"?(t.flags|=128,t.child=e.child,t=ay.bind(null,e),d._reactRetry=t,null):(e=f.treeContext,xt=gn(d.nextSibling),vt=t,Te=!0,At=null,e!==null&&(jt[kt++]=en,jt[kt++]=tn,jt[kt++]=Vn,en=e.id,tn=e.overflow,Vn=t),t=gl(t,o.children),t.flags|=4096,t)}function Qh(e,t,i){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),Go(e.return,t,i)}function vl(e,t,i,o,d){var f=e.memoizedState;f===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:i,tailMode:d}:(f.isBackwards=t,f.rendering=null,f.renderingStartTime=0,f.last=o,f.tail=i,f.tailMode=d)}function qh(e,t,i){var o=t.pendingProps,d=o.revealOrder,f=o.tail;if(it(e,t,o.children,i),o=Pe.current,(o&2)!==0)o=o&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Qh(e,i,t);else if(e.tag===19)Qh(e,i,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}o&=1}if(ke(Pe,o),(t.mode&1)===0)t.memoizedState=null;else switch(d){case"forwards":for(i=t.child,d=null;i!==null;)e=i.alternate,e!==null&&Ds(e)===null&&(d=i),i=i.sibling;i=d,i===null?(d=t.child,t.child=null):(d=i.sibling,i.sibling=null),vl(t,!1,d,i,f);break;case"backwards":for(i=null,d=t.child,t.child=null;d!==null;){if(e=d.alternate,e!==null&&Ds(e)===null){t.child=d;break}e=d.sibling,d.sibling=i,i=d,d=e}vl(t,!0,i,null,f);break;case"together":vl(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Bs(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function sn(e,t,i){if(e!==null&&(t.dependencies=e.dependencies),Bn|=t.lanes,(i&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,i=Tn(e,e.pendingProps),t.child=i,i.return=t;e.sibling!==null;)e=e.sibling,i=i.sibling=Tn(e,e.pendingProps),i.return=t;i.sibling=null}return t.child}function Yx(e,t,i){switch(t.tag){case 3:Kh(t),fr();break;case 5:uh(t);break;case 1:ct(t.type)&&Ss(t);break;case 4:qo(t,t.stateNode.containerInfo);break;case 10:var o=t.type._context,d=t.memoizedProps.value;ke(Rs,o._currentValue),o._currentValue=d;break;case 13:if(o=t.memoizedState,o!==null)return o.dehydrated!==null?(ke(Pe,Pe.current&1),t.flags|=128,null):(i&t.child.childLanes)!==0?Yh(e,t,i):(ke(Pe,Pe.current&1),e=sn(e,t,i),e!==null?e.sibling:null);ke(Pe,Pe.current&1);break;case 19:if(o=(i&t.childLanes)!==0,(e.flags&128)!==0){if(o)return qh(e,t,i);t.flags|=128}if(d=t.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),ke(Pe,Pe.current),o)break;return null;case 22:case 23:return t.lanes=0,$h(e,t,i)}return sn(e,t,i)}var Xh,xl,Jh,Zh;Xh=function(e,t){for(var i=t.child;i!==null;){if(i.tag===5||i.tag===6)e.appendChild(i.stateNode);else if(i.tag!==4&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return;i=i.return}i.sibling.return=i.return,i=i.sibling}},xl=function(){},Jh=function(e,t,i,o){var d=e.memoizedProps;if(d!==o){e=t.stateNode,On(Wt.current);var f=null;switch(i){case"input":d=Ka(e,d),o=Ka(e,o),f=[];break;case"select":d=H({},d,{value:void 0}),o=H({},o,{value:void 0}),f=[];break;case"textarea":d=Qa(e,d),o=Qa(e,o),f=[];break;default:typeof d.onClick!="function"&&typeof o.onClick=="function"&&(e.onclick=js)}Xa(i,o);var x;i=null;for(z in d)if(!o.hasOwnProperty(z)&&d.hasOwnProperty(z)&&d[z]!=null)if(z==="style"){var j=d[z];for(x in j)j.hasOwnProperty(x)&&(i||(i={}),i[x]="")}else z!=="dangerouslySetInnerHTML"&&z!=="children"&&z!=="suppressContentEditableWarning"&&z!=="suppressHydrationWarning"&&z!=="autoFocus"&&(c.hasOwnProperty(z)?f||(f=[]):(f=f||[]).push(z,null));for(z in o){var b=o[z];if(j=d!=null?d[z]:void 0,o.hasOwnProperty(z)&&b!==j&&(b!=null||j!=null))if(z==="style")if(j){for(x in j)!j.hasOwnProperty(x)||b&&b.hasOwnProperty(x)||(i||(i={}),i[x]="");for(x in b)b.hasOwnProperty(x)&&j[x]!==b[x]&&(i||(i={}),i[x]=b[x])}else i||(f||(f=[]),f.push(z,i)),i=b;else z==="dangerouslySetInnerHTML"?(b=b?b.__html:void 0,j=j?j.__html:void 0,b!=null&&j!==b&&(f=f||[]).push(z,b)):z==="children"?typeof b!="string"&&typeof b!="number"||(f=f||[]).push(z,""+b):z!=="suppressContentEditableWarning"&&z!=="suppressHydrationWarning"&&(c.hasOwnProperty(z)?(b!=null&&z==="onScroll"&&Se("scroll",e),f||j===b||(f=[])):(f=f||[]).push(z,b))}i&&(f=f||[]).push("style",i);var z=f;(t.updateQueue=z)&&(t.flags|=4)}},Zh=function(e,t,i,o){i!==o&&(t.flags|=4)};function wi(e,t){if(!Te)switch(e.tailMode){case"hidden":t=e.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e.tail=null:i.sibling=null;break;case"collapsed":i=e.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function Ze(e){var t=e.alternate!==null&&e.alternate.child===e.child,i=0,o=0;if(t)for(var d=e.child;d!==null;)i|=d.lanes|d.childLanes,o|=d.subtreeFlags&14680064,o|=d.flags&14680064,d.return=e,d=d.sibling;else for(d=e.child;d!==null;)i|=d.lanes|d.childLanes,o|=d.subtreeFlags,o|=d.flags,d.return=e,d=d.sibling;return e.subtreeFlags|=o,e.childLanes=i,t}function Qx(e,t,i){var o=t.pendingProps;switch(Oo(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ze(t),null;case 1:return ct(t.type)&&bs(),Ze(t),null;case 3:return o=t.stateNode,vr(),Ne(lt),Ne(Xe),Zo(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(e===null||e.child===null)&&(Es(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,At!==null&&(Pl(At),At=null))),xl(e,t),Ze(t),null;case 5:Xo(t);var d=On(mi.current);if(i=t.type,e!==null&&t.stateNode!=null)Jh(e,t,i,o,d),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!o){if(t.stateNode===null)throw Error(s(166));return Ze(t),null}if(e=On(Wt.current),Es(t)){o=t.stateNode,i=t.type;var f=t.memoizedProps;switch(o[Ht]=t,o[ui]=f,e=(t.mode&1)!==0,i){case"dialog":Se("cancel",o),Se("close",o);break;case"iframe":case"object":case"embed":Se("load",o);break;case"video":case"audio":for(d=0;d<oi.length;d++)Se(oi[d],o);break;case"source":Se("error",o);break;case"img":case"image":case"link":Se("error",o),Se("load",o);break;case"details":Se("toggle",o);break;case"input":zu(o,f),Se("invalid",o);break;case"select":o._wrapperState={wasMultiple:!!f.multiple},Se("invalid",o);break;case"textarea":_u(o,f),Se("invalid",o)}Xa(i,f),d=null;for(var x in f)if(f.hasOwnProperty(x)){var j=f[x];x==="children"?typeof j=="string"?o.textContent!==j&&(f.suppressHydrationWarning!==!0&&ws(o.textContent,j,e),d=["children",j]):typeof j=="number"&&o.textContent!==""+j&&(f.suppressHydrationWarning!==!0&&ws(o.textContent,j,e),d=["children",""+j]):c.hasOwnProperty(x)&&j!=null&&x==="onScroll"&&Se("scroll",o)}switch(i){case"input":Xi(o),Lu(o,f,!0);break;case"textarea":Xi(o),Iu(o);break;case"select":case"option":break;default:typeof f.onClick=="function"&&(o.onclick=js)}o=d,t.updateQueue=o,o!==null&&(t.flags|=4)}else{x=d.nodeType===9?d:d.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Fu(i)),e==="http://www.w3.org/1999/xhtml"?i==="script"?(e=x.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof o.is=="string"?e=x.createElement(i,{is:o.is}):(e=x.createElement(i),i==="select"&&(x=e,o.multiple?x.multiple=!0:o.size&&(x.size=o.size))):e=x.createElementNS(e,i),e[Ht]=t,e[ui]=o,Xh(e,t,!1,!1),t.stateNode=e;e:{switch(x=Ja(i,o),i){case"dialog":Se("cancel",e),Se("close",e),d=o;break;case"iframe":case"object":case"embed":Se("load",e),d=o;break;case"video":case"audio":for(d=0;d<oi.length;d++)Se(oi[d],e);d=o;break;case"source":Se("error",e),d=o;break;case"img":case"image":case"link":Se("error",e),Se("load",e),d=o;break;case"details":Se("toggle",e),d=o;break;case"input":zu(e,o),d=Ka(e,o),Se("invalid",e);break;case"option":d=o;break;case"select":e._wrapperState={wasMultiple:!!o.multiple},d=H({},o,{value:void 0}),Se("invalid",e);break;case"textarea":_u(e,o),d=Qa(e,o),Se("invalid",e);break;default:d=o}Xa(i,d),j=d;for(f in j)if(j.hasOwnProperty(f)){var b=j[f];f==="style"?Bu(e,b):f==="dangerouslySetInnerHTML"?(b=b?b.__html:void 0,b!=null&&Ou(e,b)):f==="children"?typeof b=="string"?(i!=="textarea"||b!=="")&&Br(e,b):typeof b=="number"&&Br(e,""+b):f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&f!=="autoFocus"&&(c.hasOwnProperty(f)?b!=null&&f==="onScroll"&&Se("scroll",e):b!=null&&D(e,f,b,x))}switch(i){case"input":Xi(e),Lu(e,o,!1);break;case"textarea":Xi(e),Iu(e);break;case"option":o.value!=null&&e.setAttribute("value",""+ye(o.value));break;case"select":e.multiple=!!o.multiple,f=o.value,f!=null?Jn(e,!!o.multiple,f,!1):o.defaultValue!=null&&Jn(e,!!o.multiple,o.defaultValue,!0);break;default:typeof d.onClick=="function"&&(e.onclick=js)}switch(i){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}}o&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ze(t),null;case 6:if(e&&t.stateNode!=null)Zh(e,t,e.memoizedProps,o);else{if(typeof o!="string"&&t.stateNode===null)throw Error(s(166));if(i=On(mi.current),On(Wt.current),Es(t)){if(o=t.stateNode,i=t.memoizedProps,o[Ht]=t,(f=o.nodeValue!==i)&&(e=vt,e!==null))switch(e.tag){case 3:ws(o.nodeValue,i,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ws(o.nodeValue,i,(e.mode&1)!==0)}f&&(t.flags|=4)}else o=(i.nodeType===9?i:i.ownerDocument).createTextNode(o),o[Ht]=t,t.stateNode=o}return Ze(t),null;case 13:if(Ne(Pe),o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Te&&xt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)nh(),fr(),t.flags|=98560,f=!1;else if(f=Es(t),o!==null&&o.dehydrated!==null){if(e===null){if(!f)throw Error(s(318));if(f=t.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(s(317));f[Ht]=t}else fr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ze(t),f=!1}else At!==null&&(Pl(At),At=null),f=!0;if(!f)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=i,t):(o=o!==null,o!==(e!==null&&e.memoizedState!==null)&&o&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Pe.current&1)!==0?Ue===0&&(Ue=3):Al())),t.updateQueue!==null&&(t.flags|=4),Ze(t),null);case 4:return vr(),xl(e,t),e===null&&li(t.stateNode.containerInfo),Ze(t),null;case 10:return Ko(t.type._context),Ze(t),null;case 17:return ct(t.type)&&bs(),Ze(t),null;case 19:if(Ne(Pe),f=t.memoizedState,f===null)return Ze(t),null;if(o=(t.flags&128)!==0,x=f.rendering,x===null)if(o)wi(f,!1);else{if(Ue!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(x=Ds(e),x!==null){for(t.flags|=128,wi(f,!1),o=x.updateQueue,o!==null&&(t.updateQueue=o,t.flags|=4),t.subtreeFlags=0,o=i,i=t.child;i!==null;)f=i,e=o,f.flags&=14680066,x=f.alternate,x===null?(f.childLanes=0,f.lanes=e,f.child=null,f.subtreeFlags=0,f.memoizedProps=null,f.memoizedState=null,f.updateQueue=null,f.dependencies=null,f.stateNode=null):(f.childLanes=x.childLanes,f.lanes=x.lanes,f.child=x.child,f.subtreeFlags=0,f.deletions=null,f.memoizedProps=x.memoizedProps,f.memoizedState=x.memoizedState,f.updateQueue=x.updateQueue,f.type=x.type,e=x.dependencies,f.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),i=i.sibling;return ke(Pe,Pe.current&1|2),t.child}e=e.sibling}f.tail!==null&&Le()>jr&&(t.flags|=128,o=!0,wi(f,!1),t.lanes=4194304)}else{if(!o)if(e=Ds(x),e!==null){if(t.flags|=128,o=!0,i=e.updateQueue,i!==null&&(t.updateQueue=i,t.flags|=4),wi(f,!0),f.tail===null&&f.tailMode==="hidden"&&!x.alternate&&!Te)return Ze(t),null}else 2*Le()-f.renderingStartTime>jr&&i!==1073741824&&(t.flags|=128,o=!0,wi(f,!1),t.lanes=4194304);f.isBackwards?(x.sibling=t.child,t.child=x):(i=f.last,i!==null?i.sibling=x:t.child=x,f.last=x)}return f.tail!==null?(t=f.tail,f.rendering=t,f.tail=t.sibling,f.renderingStartTime=Le(),t.sibling=null,i=Pe.current,ke(Pe,o?i&1|2:i&1),t):(Ze(t),null);case 22:case 23:return Ml(),o=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==o&&(t.flags|=8192),o&&(t.mode&1)!==0?(yt&1073741824)!==0&&(Ze(t),t.subtreeFlags&6&&(t.flags|=8192)):Ze(t),null;case 24:return null;case 25:return null}throw Error(s(156,t.tag))}function qx(e,t){switch(Oo(t),t.tag){case 1:return ct(t.type)&&bs(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return vr(),Ne(lt),Ne(Xe),Zo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Xo(t),null;case 13:if(Ne(Pe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));fr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ne(Pe),null;case 4:return vr(),null;case 10:return Ko(t.type._context),null;case 22:case 23:return Ml(),null;case 24:return null;default:return null}}var $s=!1,et=!1,Xx=typeof WeakSet=="function"?WeakSet:Set,G=null;function yr(e,t){var i=e.ref;if(i!==null)if(typeof i=="function")try{i(null)}catch(o){ze(e,t,o)}else i.current=null}function yl(e,t,i){try{i()}catch(o){ze(e,t,o)}}var ef=!1;function Jx(e,t){if(Mo=cs,e=Ad(),bo(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var o=i.getSelection&&i.getSelection();if(o&&o.rangeCount!==0){i=o.anchorNode;var d=o.anchorOffset,f=o.focusNode;o=o.focusOffset;try{i.nodeType,f.nodeType}catch{i=null;break e}var x=0,j=-1,b=-1,z=0,I=0,O=e,_=null;t:for(;;){for(var W;O!==i||d!==0&&O.nodeType!==3||(j=x+d),O!==f||o!==0&&O.nodeType!==3||(b=x+o),O.nodeType===3&&(x+=O.nodeValue.length),(W=O.firstChild)!==null;)_=O,O=W;for(;;){if(O===e)break t;if(_===i&&++z===d&&(j=x),_===f&&++I===o&&(b=x),(W=O.nextSibling)!==null)break;O=_,_=O.parentNode}O=W}i=j===-1||b===-1?null:{start:j,end:b}}else i=null}i=i||{start:0,end:0}}else i=null;for(Ao={focusedElem:e,selectionRange:i},cs=!1,G=t;G!==null;)if(t=G,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,G=e;else for(;G!==null;){t=G;try{var Q=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(Q!==null){var X=Q.memoizedProps,_e=Q.memoizedState,R=t.stateNode,N=R.getSnapshotBeforeUpdate(t.elementType===t.type?X:zt(t.type,X),_e);R.__reactInternalSnapshotBeforeUpdate=N}break;case 3:var A=t.stateNode.containerInfo;A.nodeType===1?A.textContent="":A.nodeType===9&&A.documentElement&&A.removeChild(A.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(U){ze(t,t.return,U)}if(e=t.sibling,e!==null){e.return=t.return,G=e;break}G=t.return}return Q=ef,ef=!1,Q}function ji(e,t,i){var o=t.updateQueue;if(o=o!==null?o.lastEffect:null,o!==null){var d=o=o.next;do{if((d.tag&e)===e){var f=d.destroy;d.destroy=void 0,f!==void 0&&yl(t,i,f)}d=d.next}while(d!==o)}}function Hs(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var i=t=t.next;do{if((i.tag&e)===e){var o=i.create;i.destroy=o()}i=i.next}while(i!==t)}}function wl(e){var t=e.ref;if(t!==null){var i=e.stateNode;switch(e.tag){case 5:e=i;break;default:e=i}typeof t=="function"?t(e):t.current=e}}function tf(e){var t=e.alternate;t!==null&&(e.alternate=null,tf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ht],delete t[ui],delete t[_o],delete t[Dx],delete t[Lx])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function nf(e){return e.tag===5||e.tag===3||e.tag===4}function rf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||nf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function jl(e,t,i){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?i.nodeType===8?i.parentNode.insertBefore(e,t):i.insertBefore(e,t):(i.nodeType===8?(t=i.parentNode,t.insertBefore(e,i)):(t=i,t.appendChild(e)),i=i._reactRootContainer,i!=null||t.onclick!==null||(t.onclick=js));else if(o!==4&&(e=e.child,e!==null))for(jl(e,t,i),e=e.sibling;e!==null;)jl(e,t,i),e=e.sibling}function kl(e,t,i){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?i.insertBefore(e,t):i.appendChild(e);else if(o!==4&&(e=e.child,e!==null))for(kl(e,t,i),e=e.sibling;e!==null;)kl(e,t,i),e=e.sibling}var Ge=null,Dt=!1;function kn(e,t,i){for(i=i.child;i!==null;)sf(e,t,i),i=i.sibling}function sf(e,t,i){if($t&&typeof $t.onCommitFiberUnmount=="function")try{$t.onCommitFiberUnmount(rs,i)}catch{}switch(i.tag){case 5:et||yr(i,t);case 6:var o=Ge,d=Dt;Ge=null,kn(e,t,i),Ge=o,Dt=d,Ge!==null&&(Dt?(e=Ge,i=i.stateNode,e.nodeType===8?e.parentNode.removeChild(i):e.removeChild(i)):Ge.removeChild(i.stateNode));break;case 18:Ge!==null&&(Dt?(e=Ge,i=i.stateNode,e.nodeType===8?Lo(e.parentNode,i):e.nodeType===1&&Lo(e,i),Zr(e)):Lo(Ge,i.stateNode));break;case 4:o=Ge,d=Dt,Ge=i.stateNode.containerInfo,Dt=!0,kn(e,t,i),Ge=o,Dt=d;break;case 0:case 11:case 14:case 15:if(!et&&(o=i.updateQueue,o!==null&&(o=o.lastEffect,o!==null))){d=o=o.next;do{var f=d,x=f.destroy;f=f.tag,x!==void 0&&((f&2)!==0||(f&4)!==0)&&yl(i,t,x),d=d.next}while(d!==o)}kn(e,t,i);break;case 1:if(!et&&(yr(i,t),o=i.stateNode,typeof o.componentWillUnmount=="function"))try{o.props=i.memoizedProps,o.state=i.memoizedState,o.componentWillUnmount()}catch(j){ze(i,t,j)}kn(e,t,i);break;case 21:kn(e,t,i);break;case 22:i.mode&1?(et=(o=et)||i.memoizedState!==null,kn(e,t,i),et=o):kn(e,t,i);break;default:kn(e,t,i)}}function af(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var i=e.stateNode;i===null&&(i=e.stateNode=new Xx),t.forEach(function(o){var d=oy.bind(null,e,o);i.has(o)||(i.add(o),o.then(d,d))})}}function Lt(e,t){var i=t.deletions;if(i!==null)for(var o=0;o<i.length;o++){var d=i[o];try{var f=e,x=t,j=x;e:for(;j!==null;){switch(j.tag){case 5:Ge=j.stateNode,Dt=!1;break e;case 3:Ge=j.stateNode.containerInfo,Dt=!0;break e;case 4:Ge=j.stateNode.containerInfo,Dt=!0;break e}j=j.return}if(Ge===null)throw Error(s(160));sf(f,x,d),Ge=null,Dt=!1;var b=d.alternate;b!==null&&(b.return=null),d.return=null}catch(z){ze(d,t,z)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)of(t,e),t=t.sibling}function of(e,t){var i=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Lt(t,e),Gt(e),o&4){try{ji(3,e,e.return),Hs(3,e)}catch(X){ze(e,e.return,X)}try{ji(5,e,e.return)}catch(X){ze(e,e.return,X)}}break;case 1:Lt(t,e),Gt(e),o&512&&i!==null&&yr(i,i.return);break;case 5:if(Lt(t,e),Gt(e),o&512&&i!==null&&yr(i,i.return),e.flags&32){var d=e.stateNode;try{Br(d,"")}catch(X){ze(e,e.return,X)}}if(o&4&&(d=e.stateNode,d!=null)){var f=e.memoizedProps,x=i!==null?i.memoizedProps:f,j=e.type,b=e.updateQueue;if(e.updateQueue=null,b!==null)try{j==="input"&&f.type==="radio"&&f.name!=null&&Du(d,f),Ja(j,x);var z=Ja(j,f);for(x=0;x<b.length;x+=2){var I=b[x],O=b[x+1];I==="style"?Bu(d,O):I==="dangerouslySetInnerHTML"?Ou(d,O):I==="children"?Br(d,O):D(d,I,O,z)}switch(j){case"input":Ga(d,f);break;case"textarea":Vu(d,f);break;case"select":var _=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!f.multiple;var W=f.value;W!=null?Jn(d,!!f.multiple,W,!1):_!==!!f.multiple&&(f.defaultValue!=null?Jn(d,!!f.multiple,f.defaultValue,!0):Jn(d,!!f.multiple,f.multiple?[]:"",!1))}d[ui]=f}catch(X){ze(e,e.return,X)}}break;case 6:if(Lt(t,e),Gt(e),o&4){if(e.stateNode===null)throw Error(s(162));d=e.stateNode,f=e.memoizedProps;try{d.nodeValue=f}catch(X){ze(e,e.return,X)}}break;case 3:if(Lt(t,e),Gt(e),o&4&&i!==null&&i.memoizedState.isDehydrated)try{Zr(t.containerInfo)}catch(X){ze(e,e.return,X)}break;case 4:Lt(t,e),Gt(e);break;case 13:Lt(t,e),Gt(e),d=e.child,d.flags&8192&&(f=d.memoizedState!==null,d.stateNode.isHidden=f,!f||d.alternate!==null&&d.alternate.memoizedState!==null||(Nl=Le())),o&4&&af(e);break;case 22:if(I=i!==null&&i.memoizedState!==null,e.mode&1?(et=(z=et)||I,Lt(t,e),et=z):Lt(t,e),Gt(e),o&8192){if(z=e.memoizedState!==null,(e.stateNode.isHidden=z)&&!I&&(e.mode&1)!==0)for(G=e,I=e.child;I!==null;){for(O=G=I;G!==null;){switch(_=G,W=_.child,_.tag){case 0:case 11:case 14:case 15:ji(4,_,_.return);break;case 1:yr(_,_.return);var Q=_.stateNode;if(typeof Q.componentWillUnmount=="function"){o=_,i=_.return;try{t=o,Q.props=t.memoizedProps,Q.state=t.memoizedState,Q.componentWillUnmount()}catch(X){ze(o,i,X)}}break;case 5:yr(_,_.return);break;case 22:if(_.memoizedState!==null){uf(O);continue}}W!==null?(W.return=_,G=W):uf(O)}I=I.sibling}e:for(I=null,O=e;;){if(O.tag===5){if(I===null){I=O;try{d=O.stateNode,z?(f=d.style,typeof f.setProperty=="function"?f.setProperty("display","none","important"):f.display="none"):(j=O.stateNode,b=O.memoizedProps.style,x=b!=null&&b.hasOwnProperty("display")?b.display:null,j.style.display=Uu("display",x))}catch(X){ze(e,e.return,X)}}}else if(O.tag===6){if(I===null)try{O.stateNode.nodeValue=z?"":O.memoizedProps}catch(X){ze(e,e.return,X)}}else if((O.tag!==22&&O.tag!==23||O.memoizedState===null||O===e)&&O.child!==null){O.child.return=O,O=O.child;continue}if(O===e)break e;for(;O.sibling===null;){if(O.return===null||O.return===e)break e;I===O&&(I=null),O=O.return}I===O&&(I=null),O.sibling.return=O.return,O=O.sibling}}break;case 19:Lt(t,e),Gt(e),o&4&&af(e);break;case 21:break;default:Lt(t,e),Gt(e)}}function Gt(e){var t=e.flags;if(t&2){try{e:{for(var i=e.return;i!==null;){if(nf(i)){var o=i;break e}i=i.return}throw Error(s(160))}switch(o.tag){case 5:var d=o.stateNode;o.flags&32&&(Br(d,""),o.flags&=-33);var f=rf(e);kl(e,f,d);break;case 3:case 4:var x=o.stateNode.containerInfo,j=rf(e);jl(e,j,x);break;default:throw Error(s(161))}}catch(b){ze(e,e.return,b)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Zx(e,t,i){G=e,lf(e)}function lf(e,t,i){for(var o=(e.mode&1)!==0;G!==null;){var d=G,f=d.child;if(d.tag===22&&o){var x=d.memoizedState!==null||$s;if(!x){var j=d.alternate,b=j!==null&&j.memoizedState!==null||et;j=$s;var z=et;if($s=x,(et=b)&&!z)for(G=d;G!==null;)x=G,b=x.child,x.tag===22&&x.memoizedState!==null?df(d):b!==null?(b.return=x,G=b):df(d);for(;f!==null;)G=f,lf(f),f=f.sibling;G=d,$s=j,et=z}cf(e)}else(d.subtreeFlags&8772)!==0&&f!==null?(f.return=d,G=f):cf(e)}}function cf(e){for(;G!==null;){var t=G;if((t.flags&8772)!==0){var i=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:et||Hs(5,t);break;case 1:var o=t.stateNode;if(t.flags&4&&!et)if(i===null)o.componentDidMount();else{var d=t.elementType===t.type?i.memoizedProps:zt(t.type,i.memoizedProps);o.componentDidUpdate(d,i.memoizedState,o.__reactInternalSnapshotBeforeUpdate)}var f=t.updateQueue;f!==null&&ch(t,f,o);break;case 3:var x=t.updateQueue;if(x!==null){if(i=null,t.child!==null)switch(t.child.tag){case 5:i=t.child.stateNode;break;case 1:i=t.child.stateNode}ch(t,x,i)}break;case 5:var j=t.stateNode;if(i===null&&t.flags&4){i=j;var b=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":b.autoFocus&&i.focus();break;case"img":b.src&&(i.src=b.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var z=t.alternate;if(z!==null){var I=z.memoizedState;if(I!==null){var O=I.dehydrated;O!==null&&Zr(O)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}et||t.flags&512&&wl(t)}catch(_){ze(t,t.return,_)}}if(t===e){G=null;break}if(i=t.sibling,i!==null){i.return=t.return,G=i;break}G=t.return}}function uf(e){for(;G!==null;){var t=G;if(t===e){G=null;break}var i=t.sibling;if(i!==null){i.return=t.return,G=i;break}G=t.return}}function df(e){for(;G!==null;){var t=G;try{switch(t.tag){case 0:case 11:case 15:var i=t.return;try{Hs(4,t)}catch(b){ze(t,i,b)}break;case 1:var o=t.stateNode;if(typeof o.componentDidMount=="function"){var d=t.return;try{o.componentDidMount()}catch(b){ze(t,d,b)}}var f=t.return;try{wl(t)}catch(b){ze(t,f,b)}break;case 5:var x=t.return;try{wl(t)}catch(b){ze(t,x,b)}}}catch(b){ze(t,t.return,b)}if(t===e){G=null;break}var j=t.sibling;if(j!==null){j.return=t.return,G=j;break}G=t.return}}var ey=Math.ceil,Ws=B.ReactCurrentDispatcher,bl=B.ReactCurrentOwner,Nt=B.ReactCurrentBatchConfig,fe=0,He=null,Ie=null,Ye=0,yt=0,wr=vn(0),Ue=0,ki=null,Bn=0,Ks=0,Sl=0,bi=null,dt=null,Nl=0,jr=1/0,an=null,Gs=!1,Cl=null,bn=null,Ys=!1,Sn=null,Qs=0,Si=0,Tl=null,qs=-1,Xs=0;function st(){return(fe&6)!==0?Le():qs!==-1?qs:qs=Le()}function Nn(e){return(e.mode&1)===0?1:(fe&2)!==0&&Ye!==0?Ye&-Ye:Vx.transition!==null?(Xs===0&&(Xs=rd()),Xs):(e=we,e!==0||(e=window.event,e=e===void 0?16:hd(e.type)),e)}function _t(e,t,i,o){if(50<Si)throw Si=0,Tl=null,Error(s(185));Yr(e,i,o),((fe&2)===0||e!==He)&&(e===He&&((fe&2)===0&&(Ks|=i),Ue===4&&Cn(e,Ye)),ht(e,o),i===1&&fe===0&&(t.mode&1)===0&&(jr=Le()+500,Ns&&yn()))}function ht(e,t){var i=e.callbackNode;Vv(e,t);var o=as(e,e===He?Ye:0);if(o===0)i!==null&&ed(i),e.callbackNode=null,e.callbackPriority=0;else if(t=o&-o,e.callbackPriority!==t){if(i!=null&&ed(i),t===1)e.tag===0?_x(ff.bind(null,e)):Xd(ff.bind(null,e)),Ax(function(){(fe&6)===0&&yn()}),i=null;else{switch(id(o)){case 1:i=so;break;case 4:i=td;break;case 16:i=ns;break;case 536870912:i=nd;break;default:i=ns}i=jf(i,hf.bind(null,e))}e.callbackPriority=t,e.callbackNode=i}}function hf(e,t){if(qs=-1,Xs=0,(fe&6)!==0)throw Error(s(327));var i=e.callbackNode;if(kr()&&e.callbackNode!==i)return null;var o=as(e,e===He?Ye:0);if(o===0)return null;if((o&30)!==0||(o&e.expiredLanes)!==0||t)t=Js(e,o);else{t=o;var d=fe;fe|=2;var f=mf();(He!==e||Ye!==t)&&(an=null,jr=Le()+500,Hn(e,t));do try{ry();break}catch(j){pf(e,j)}while(!0);Wo(),Ws.current=f,fe=d,Ie!==null?t=0:(He=null,Ye=0,t=Ue)}if(t!==0){if(t===2&&(d=ao(e),d!==0&&(o=d,t=El(e,d))),t===1)throw i=ki,Hn(e,0),Cn(e,o),ht(e,Le()),i;if(t===6)Cn(e,o);else{if(d=e.current.alternate,(o&30)===0&&!ty(d)&&(t=Js(e,o),t===2&&(f=ao(e),f!==0&&(o=f,t=El(e,f))),t===1))throw i=ki,Hn(e,0),Cn(e,o),ht(e,Le()),i;switch(e.finishedWork=d,e.finishedLanes=o,t){case 0:case 1:throw Error(s(345));case 2:Wn(e,dt,an);break;case 3:if(Cn(e,o),(o&130023424)===o&&(t=Nl+500-Le(),10<t)){if(as(e,0)!==0)break;if(d=e.suspendedLanes,(d&o)!==o){st(),e.pingedLanes|=e.suspendedLanes&d;break}e.timeoutHandle=Do(Wn.bind(null,e,dt,an),t);break}Wn(e,dt,an);break;case 4:if(Cn(e,o),(o&4194240)===o)break;for(t=e.eventTimes,d=-1;0<o;){var x=31-Rt(o);f=1<<x,x=t[x],x>d&&(d=x),o&=~f}if(o=d,o=Le()-o,o=(120>o?120:480>o?480:1080>o?1080:1920>o?1920:3e3>o?3e3:4320>o?4320:1960*ey(o/1960))-o,10<o){e.timeoutHandle=Do(Wn.bind(null,e,dt,an),o);break}Wn(e,dt,an);break;case 5:Wn(e,dt,an);break;default:throw Error(s(329))}}}return ht(e,Le()),e.callbackNode===i?hf.bind(null,e):null}function El(e,t){var i=bi;return e.current.memoizedState.isDehydrated&&(Hn(e,t).flags|=256),e=Js(e,t),e!==2&&(t=dt,dt=i,t!==null&&Pl(t)),e}function Pl(e){dt===null?dt=e:dt.push.apply(dt,e)}function ty(e){for(var t=e;;){if(t.flags&16384){var i=t.updateQueue;if(i!==null&&(i=i.stores,i!==null))for(var o=0;o<i.length;o++){var d=i[o],f=d.getSnapshot;d=d.value;try{if(!Mt(f(),d))return!1}catch{return!1}}}if(i=t.child,t.subtreeFlags&16384&&i!==null)i.return=t,t=i;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Cn(e,t){for(t&=~Sl,t&=~Ks,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var i=31-Rt(t),o=1<<i;e[i]=-1,t&=~o}}function ff(e){if((fe&6)!==0)throw Error(s(327));kr();var t=as(e,0);if((t&1)===0)return ht(e,Le()),null;var i=Js(e,t);if(e.tag!==0&&i===2){var o=ao(e);o!==0&&(t=o,i=El(e,o))}if(i===1)throw i=ki,Hn(e,0),Cn(e,t),ht(e,Le()),i;if(i===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Wn(e,dt,an),ht(e,Le()),null}function Rl(e,t){var i=fe;fe|=1;try{return e(t)}finally{fe=i,fe===0&&(jr=Le()+500,Ns&&yn())}}function $n(e){Sn!==null&&Sn.tag===0&&(fe&6)===0&&kr();var t=fe;fe|=1;var i=Nt.transition,o=we;try{if(Nt.transition=null,we=1,e)return e()}finally{we=o,Nt.transition=i,fe=t,(fe&6)===0&&yn()}}function Ml(){yt=wr.current,Ne(wr)}function Hn(e,t){e.finishedWork=null,e.finishedLanes=0;var i=e.timeoutHandle;if(i!==-1&&(e.timeoutHandle=-1,Mx(i)),Ie!==null)for(i=Ie.return;i!==null;){var o=i;switch(Oo(o),o.tag){case 1:o=o.type.childContextTypes,o!=null&&bs();break;case 3:vr(),Ne(lt),Ne(Xe),Zo();break;case 5:Xo(o);break;case 4:vr();break;case 13:Ne(Pe);break;case 19:Ne(Pe);break;case 10:Ko(o.type._context);break;case 22:case 23:Ml()}i=i.return}if(He=e,Ie=e=Tn(e.current,null),Ye=yt=t,Ue=0,ki=null,Sl=Ks=Bn=0,dt=bi=null,Fn!==null){for(t=0;t<Fn.length;t++)if(i=Fn[t],o=i.interleaved,o!==null){i.interleaved=null;var d=o.next,f=i.pending;if(f!==null){var x=f.next;f.next=d,o.next=x}i.pending=o}Fn=null}return e}function pf(e,t){do{var i=Ie;try{if(Wo(),Ls.current=Fs,_s){for(var o=Re.memoizedState;o!==null;){var d=o.queue;d!==null&&(d.pending=null),o=o.next}_s=!1}if(Un=0,$e=Oe=Re=null,gi=!1,vi=0,bl.current=null,i===null||i.return===null){Ue=1,ki=t,Ie=null;break}e:{var f=e,x=i.return,j=i,b=t;if(t=Ye,j.flags|=32768,b!==null&&typeof b=="object"&&typeof b.then=="function"){var z=b,I=j,O=I.tag;if((I.mode&1)===0&&(O===0||O===11||O===15)){var _=I.alternate;_?(I.updateQueue=_.updateQueue,I.memoizedState=_.memoizedState,I.lanes=_.lanes):(I.updateQueue=null,I.memoizedState=null)}var W=Ih(x);if(W!==null){W.flags&=-257,Fh(W,x,j,f,t),W.mode&1&&Vh(f,z,t),t=W,b=z;var Q=t.updateQueue;if(Q===null){var X=new Set;X.add(b),t.updateQueue=X}else Q.add(b);break e}else{if((t&1)===0){Vh(f,z,t),Al();break e}b=Error(s(426))}}else if(Te&&j.mode&1){var _e=Ih(x);if(_e!==null){(_e.flags&65536)===0&&(_e.flags|=256),Fh(_e,x,j,f,t),$o(xr(b,j));break e}}f=b=xr(b,j),Ue!==4&&(Ue=2),bi===null?bi=[f]:bi.push(f),f=x;do{switch(f.tag){case 3:f.flags|=65536,t&=-t,f.lanes|=t;var R=Lh(f,b,t);lh(f,R);break e;case 1:j=b;var N=f.type,A=f.stateNode;if((f.flags&128)===0&&(typeof N.getDerivedStateFromError=="function"||A!==null&&typeof A.componentDidCatch=="function"&&(bn===null||!bn.has(A)))){f.flags|=65536,t&=-t,f.lanes|=t;var U=_h(f,j,t);lh(f,U);break e}}f=f.return}while(f!==null)}vf(i)}catch(J){t=J,Ie===i&&i!==null&&(Ie=i=i.return);continue}break}while(!0)}function mf(){var e=Ws.current;return Ws.current=Fs,e===null?Fs:e}function Al(){(Ue===0||Ue===3||Ue===2)&&(Ue=4),He===null||(Bn&268435455)===0&&(Ks&268435455)===0||Cn(He,Ye)}function Js(e,t){var i=fe;fe|=2;var o=mf();(He!==e||Ye!==t)&&(an=null,Hn(e,t));do try{ny();break}catch(d){pf(e,d)}while(!0);if(Wo(),fe=i,Ws.current=o,Ie!==null)throw Error(s(261));return He=null,Ye=0,Ue}function ny(){for(;Ie!==null;)gf(Ie)}function ry(){for(;Ie!==null&&!Ev();)gf(Ie)}function gf(e){var t=wf(e.alternate,e,yt);e.memoizedProps=e.pendingProps,t===null?vf(e):Ie=t,bl.current=null}function vf(e){var t=e;do{var i=t.alternate;if(e=t.return,(t.flags&32768)===0){if(i=Qx(i,t,yt),i!==null){Ie=i;return}}else{if(i=qx(i,t),i!==null){i.flags&=32767,Ie=i;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ue=6,Ie=null;return}}if(t=t.sibling,t!==null){Ie=t;return}Ie=t=e}while(t!==null);Ue===0&&(Ue=5)}function Wn(e,t,i){var o=we,d=Nt.transition;try{Nt.transition=null,we=1,iy(e,t,i,o)}finally{Nt.transition=d,we=o}return null}function iy(e,t,i,o){do kr();while(Sn!==null);if((fe&6)!==0)throw Error(s(327));i=e.finishedWork;var d=e.finishedLanes;if(i===null)return null;if(e.finishedWork=null,e.finishedLanes=0,i===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var f=i.lanes|i.childLanes;if(Iv(e,f),e===He&&(Ie=He=null,Ye=0),(i.subtreeFlags&2064)===0&&(i.flags&2064)===0||Ys||(Ys=!0,jf(ns,function(){return kr(),null})),f=(i.flags&15990)!==0,(i.subtreeFlags&15990)!==0||f){f=Nt.transition,Nt.transition=null;var x=we;we=1;var j=fe;fe|=4,bl.current=null,Jx(e,i),of(i,e),Sx(Ao),cs=!!Mo,Ao=Mo=null,e.current=i,Zx(i),Pv(),fe=j,we=x,Nt.transition=f}else e.current=i;if(Ys&&(Ys=!1,Sn=e,Qs=d),f=e.pendingLanes,f===0&&(bn=null),Av(i.stateNode),ht(e,Le()),t!==null)for(o=e.onRecoverableError,i=0;i<t.length;i++)d=t[i],o(d.value,{componentStack:d.stack,digest:d.digest});if(Gs)throw Gs=!1,e=Cl,Cl=null,e;return(Qs&1)!==0&&e.tag!==0&&kr(),f=e.pendingLanes,(f&1)!==0?e===Tl?Si++:(Si=0,Tl=e):Si=0,yn(),null}function kr(){if(Sn!==null){var e=id(Qs),t=Nt.transition,i=we;try{if(Nt.transition=null,we=16>e?16:e,Sn===null)var o=!1;else{if(e=Sn,Sn=null,Qs=0,(fe&6)!==0)throw Error(s(331));var d=fe;for(fe|=4,G=e.current;G!==null;){var f=G,x=f.child;if((G.flags&16)!==0){var j=f.deletions;if(j!==null){for(var b=0;b<j.length;b++){var z=j[b];for(G=z;G!==null;){var I=G;switch(I.tag){case 0:case 11:case 15:ji(8,I,f)}var O=I.child;if(O!==null)O.return=I,G=O;else for(;G!==null;){I=G;var _=I.sibling,W=I.return;if(tf(I),I===z){G=null;break}if(_!==null){_.return=W,G=_;break}G=W}}}var Q=f.alternate;if(Q!==null){var X=Q.child;if(X!==null){Q.child=null;do{var _e=X.sibling;X.sibling=null,X=_e}while(X!==null)}}G=f}}if((f.subtreeFlags&2064)!==0&&x!==null)x.return=f,G=x;else e:for(;G!==null;){if(f=G,(f.flags&2048)!==0)switch(f.tag){case 0:case 11:case 15:ji(9,f,f.return)}var R=f.sibling;if(R!==null){R.return=f.return,G=R;break e}G=f.return}}var N=e.current;for(G=N;G!==null;){x=G;var A=x.child;if((x.subtreeFlags&2064)!==0&&A!==null)A.return=x,G=A;else e:for(x=N;G!==null;){if(j=G,(j.flags&2048)!==0)try{switch(j.tag){case 0:case 11:case 15:Hs(9,j)}}catch(J){ze(j,j.return,J)}if(j===x){G=null;break e}var U=j.sibling;if(U!==null){U.return=j.return,G=U;break e}G=j.return}}if(fe=d,yn(),$t&&typeof $t.onPostCommitFiberRoot=="function")try{$t.onPostCommitFiberRoot(rs,e)}catch{}o=!0}return o}finally{we=i,Nt.transition=t}}return!1}function xf(e,t,i){t=xr(i,t),t=Lh(e,t,1),e=jn(e,t,1),t=st(),e!==null&&(Yr(e,1,t),ht(e,t))}function ze(e,t,i){if(e.tag===3)xf(e,e,i);else for(;t!==null;){if(t.tag===3){xf(t,e,i);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(bn===null||!bn.has(o))){e=xr(i,e),e=_h(t,e,1),t=jn(t,e,1),e=st(),t!==null&&(Yr(t,1,e),ht(t,e));break}}t=t.return}}function sy(e,t,i){var o=e.pingCache;o!==null&&o.delete(t),t=st(),e.pingedLanes|=e.suspendedLanes&i,He===e&&(Ye&i)===i&&(Ue===4||Ue===3&&(Ye&130023424)===Ye&&500>Le()-Nl?Hn(e,0):Sl|=i),ht(e,t)}function yf(e,t){t===0&&((e.mode&1)===0?t=1:(t=ss,ss<<=1,(ss&130023424)===0&&(ss=4194304)));var i=st();e=nn(e,t),e!==null&&(Yr(e,t,i),ht(e,i))}function ay(e){var t=e.memoizedState,i=0;t!==null&&(i=t.retryLane),yf(e,i)}function oy(e,t){var i=0;switch(e.tag){case 13:var o=e.stateNode,d=e.memoizedState;d!==null&&(i=d.retryLane);break;case 19:o=e.stateNode;break;default:throw Error(s(314))}o!==null&&o.delete(t),yf(e,i)}var wf;wf=function(e,t,i){if(e!==null)if(e.memoizedProps!==t.pendingProps||lt.current)ut=!0;else{if((e.lanes&i)===0&&(t.flags&128)===0)return ut=!1,Yx(e,t,i);ut=(e.flags&131072)!==0}else ut=!1,Te&&(t.flags&1048576)!==0&&Jd(t,Ts,t.index);switch(t.lanes=0,t.tag){case 2:var o=t.type;Bs(e,t),e=t.pendingProps;var d=ur(t,Xe.current);gr(t,i),d=nl(null,t,o,e,d,i);var f=rl();return t.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ct(o)?(f=!0,Ss(t)):f=!1,t.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,Qo(t),d.updater=Os,t.stateNode=d,d._reactInternals=t,cl(t,o,e,i),t=fl(null,t,o,!0,f,i)):(t.tag=0,Te&&f&&Fo(t),it(null,t,d,i),t=t.child),t;case 16:o=t.elementType;e:{switch(Bs(e,t),e=t.pendingProps,d=o._init,o=d(o._payload),t.type=o,d=t.tag=cy(o),e=zt(o,e),d){case 0:t=hl(null,t,o,e,i);break e;case 1:t=Wh(null,t,o,e,i);break e;case 11:t=Oh(null,t,o,e,i);break e;case 14:t=Uh(null,t,o,zt(o.type,e),i);break e}throw Error(s(306,o,""))}return t;case 0:return o=t.type,d=t.pendingProps,d=t.elementType===o?d:zt(o,d),hl(e,t,o,d,i);case 1:return o=t.type,d=t.pendingProps,d=t.elementType===o?d:zt(o,d),Wh(e,t,o,d,i);case 3:e:{if(Kh(t),e===null)throw Error(s(387));o=t.pendingProps,f=t.memoizedState,d=f.element,oh(e,t),zs(t,o,null,i);var x=t.memoizedState;if(o=x.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:x.cache,pendingSuspenseBoundaries:x.pendingSuspenseBoundaries,transitions:x.transitions},t.updateQueue.baseState=f,t.memoizedState=f,t.flags&256){d=xr(Error(s(423)),t),t=Gh(e,t,o,i,d);break e}else if(o!==d){d=xr(Error(s(424)),t),t=Gh(e,t,o,i,d);break e}else for(xt=gn(t.stateNode.containerInfo.firstChild),vt=t,Te=!0,At=null,i=sh(t,null,o,i),t.child=i;i;)i.flags=i.flags&-3|4096,i=i.sibling;else{if(fr(),o===d){t=sn(e,t,i);break e}it(e,t,o,i)}t=t.child}return t;case 5:return uh(t),e===null&&Bo(t),o=t.type,d=t.pendingProps,f=e!==null?e.memoizedProps:null,x=d.children,zo(o,d)?x=null:f!==null&&zo(o,f)&&(t.flags|=32),Hh(e,t),it(e,t,x,i),t.child;case 6:return e===null&&Bo(t),null;case 13:return Yh(e,t,i);case 4:return qo(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=pr(t,null,o,i):it(e,t,o,i),t.child;case 11:return o=t.type,d=t.pendingProps,d=t.elementType===o?d:zt(o,d),Oh(e,t,o,d,i);case 7:return it(e,t,t.pendingProps,i),t.child;case 8:return it(e,t,t.pendingProps.children,i),t.child;case 12:return it(e,t,t.pendingProps.children,i),t.child;case 10:e:{if(o=t.type._context,d=t.pendingProps,f=t.memoizedProps,x=d.value,ke(Rs,o._currentValue),o._currentValue=x,f!==null)if(Mt(f.value,x)){if(f.children===d.children&&!lt.current){t=sn(e,t,i);break e}}else for(f=t.child,f!==null&&(f.return=t);f!==null;){var j=f.dependencies;if(j!==null){x=f.child;for(var b=j.firstContext;b!==null;){if(b.context===o){if(f.tag===1){b=rn(-1,i&-i),b.tag=2;var z=f.updateQueue;if(z!==null){z=z.shared;var I=z.pending;I===null?b.next=b:(b.next=I.next,I.next=b),z.pending=b}}f.lanes|=i,b=f.alternate,b!==null&&(b.lanes|=i),Go(f.return,i,t),j.lanes|=i;break}b=b.next}}else if(f.tag===10)x=f.type===t.type?null:f.child;else if(f.tag===18){if(x=f.return,x===null)throw Error(s(341));x.lanes|=i,j=x.alternate,j!==null&&(j.lanes|=i),Go(x,i,t),x=f.sibling}else x=f.child;if(x!==null)x.return=f;else for(x=f;x!==null;){if(x===t){x=null;break}if(f=x.sibling,f!==null){f.return=x.return,x=f;break}x=x.return}f=x}it(e,t,d.children,i),t=t.child}return t;case 9:return d=t.type,o=t.pendingProps.children,gr(t,i),d=bt(d),o=o(d),t.flags|=1,it(e,t,o,i),t.child;case 14:return o=t.type,d=zt(o,t.pendingProps),d=zt(o.type,d),Uh(e,t,o,d,i);case 15:return Bh(e,t,t.type,t.pendingProps,i);case 17:return o=t.type,d=t.pendingProps,d=t.elementType===o?d:zt(o,d),Bs(e,t),t.tag=1,ct(o)?(e=!0,Ss(t)):e=!1,gr(t,i),zh(t,o,d),cl(t,o,d,i),fl(null,t,o,!0,e,i);case 19:return qh(e,t,i);case 22:return $h(e,t,i)}throw Error(s(156,t.tag))};function jf(e,t){return Zu(e,t)}function ly(e,t,i,o){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ct(e,t,i,o){return new ly(e,t,i,o)}function zl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function cy(e){if(typeof e=="function")return zl(e)?1:0;if(e!=null){if(e=e.$$typeof,e===pe)return 11;if(e===Ae)return 14}return 2}function Tn(e,t){var i=e.alternate;return i===null?(i=Ct(e.tag,t,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=t,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&14680064,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,t=e.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i}function Zs(e,t,i,o,d,f){var x=2;if(o=e,typeof e=="function")zl(e)&&(x=1);else if(typeof e=="string")x=5;else e:switch(e){case ne:return Kn(i.children,d,f,t);case K:x=8,d|=8;break;case re:return e=Ct(12,i,t,d|2),e.elementType=re,e.lanes=f,e;case Ve:return e=Ct(13,i,t,d),e.elementType=Ve,e.lanes=f,e;case Ke:return e=Ct(19,i,t,d),e.elementType=Ke,e.lanes=f,e;case le:return ea(i,d,f,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case he:x=10;break e;case xe:x=9;break e;case pe:x=11;break e;case Ae:x=14;break e;case rt:x=16,o=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return t=Ct(x,i,t,d),t.elementType=e,t.type=o,t.lanes=f,t}function Kn(e,t,i,o){return e=Ct(7,e,o,t),e.lanes=i,e}function ea(e,t,i,o){return e=Ct(22,e,o,t),e.elementType=le,e.lanes=i,e.stateNode={isHidden:!1},e}function Dl(e,t,i){return e=Ct(6,e,null,t),e.lanes=i,e}function Ll(e,t,i){return t=Ct(4,e.children!==null?e.children:[],e.key,t),t.lanes=i,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function uy(e,t,i,o,d){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=oo(0),this.expirationTimes=oo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=oo(0),this.identifierPrefix=o,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function _l(e,t,i,o,d,f,x,j,b){return e=new uy(e,t,i,j,b),t===1?(t=1,f===!0&&(t|=8)):t=0,f=Ct(3,null,null,t),e.current=f,f.stateNode=e,f.memoizedState={element:o,isDehydrated:i,cache:null,transitions:null,pendingSuspenseBoundaries:null},Qo(f),e}function dy(e,t,i){var o=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Y,key:o==null?null:""+o,children:e,containerInfo:t,implementation:i}}function kf(e){if(!e)return xn;e=e._reactInternals;e:{if(Dn(e)!==e||e.tag!==1)throw Error(s(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ct(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(s(171))}if(e.tag===1){var i=e.type;if(ct(i))return Qd(e,i,t)}return t}function bf(e,t,i,o,d,f,x,j,b){return e=_l(i,o,!0,e,d,f,x,j,b),e.context=kf(null),i=e.current,o=st(),d=Nn(i),f=rn(o,d),f.callback=t??null,jn(i,f,d),e.current.lanes=d,Yr(e,d,o),ht(e,o),e}function ta(e,t,i,o){var d=t.current,f=st(),x=Nn(d);return i=kf(i),t.context===null?t.context=i:t.pendingContext=i,t=rn(f,x),t.payload={element:e},o=o===void 0?null:o,o!==null&&(t.callback=o),e=jn(d,t,x),e!==null&&(_t(e,d,x,f),As(e,d,x)),x}function na(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Sf(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<t?i:t}}function Vl(e,t){Sf(e,t),(e=e.alternate)&&Sf(e,t)}function hy(){return null}var Nf=typeof reportError=="function"?reportError:function(e){console.error(e)};function Il(e){this._internalRoot=e}ra.prototype.render=Il.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));ta(e,t,null,null)},ra.prototype.unmount=Il.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;$n(function(){ta(null,e,null,null)}),t[Jt]=null}};function ra(e){this._internalRoot=e}ra.prototype.unstable_scheduleHydration=function(e){if(e){var t=od();e={blockedOn:null,target:e,priority:t};for(var i=0;i<fn.length&&t!==0&&t<fn[i].priority;i++);fn.splice(i,0,e),i===0&&ud(e)}};function Fl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ia(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Cf(){}function fy(e,t,i,o,d){if(d){if(typeof o=="function"){var f=o;o=function(){var z=na(x);f.call(z)}}var x=bf(t,o,e,0,null,!1,!1,"",Cf);return e._reactRootContainer=x,e[Jt]=x.current,li(e.nodeType===8?e.parentNode:e),$n(),x}for(;d=e.lastChild;)e.removeChild(d);if(typeof o=="function"){var j=o;o=function(){var z=na(b);j.call(z)}}var b=_l(e,0,!1,null,null,!1,!1,"",Cf);return e._reactRootContainer=b,e[Jt]=b.current,li(e.nodeType===8?e.parentNode:e),$n(function(){ta(t,b,i,o)}),b}function sa(e,t,i,o,d){var f=i._reactRootContainer;if(f){var x=f;if(typeof d=="function"){var j=d;d=function(){var b=na(x);j.call(b)}}ta(t,x,e,d)}else x=fy(i,t,e,d,o);return na(x)}sd=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var i=Gr(t.pendingLanes);i!==0&&(lo(t,i|1),ht(t,Le()),(fe&6)===0&&(jr=Le()+500,yn()))}break;case 13:$n(function(){var o=nn(e,1);if(o!==null){var d=st();_t(o,e,1,d)}}),Vl(e,1)}},co=function(e){if(e.tag===13){var t=nn(e,134217728);if(t!==null){var i=st();_t(t,e,134217728,i)}Vl(e,134217728)}},ad=function(e){if(e.tag===13){var t=Nn(e),i=nn(e,t);if(i!==null){var o=st();_t(i,e,t,o)}Vl(e,t)}},od=function(){return we},ld=function(e,t){var i=we;try{return we=e,t()}finally{we=i}},to=function(e,t,i){switch(t){case"input":if(Ga(e,i),t=i.name,i.type==="radio"&&t!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<i.length;t++){var o=i[t];if(o!==e&&o.form===e.form){var d=ks(o);if(!d)throw Error(s(90));Au(o),Ga(o,d)}}}break;case"textarea":Vu(e,i);break;case"select":t=i.value,t!=null&&Jn(e,!!i.multiple,t,!1)}},Ku=Rl,Gu=$n;var py={usingClientEntryPoint:!1,Events:[di,lr,ks,Hu,Wu,Rl]},Ni={findFiberByHostInstance:Ln,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},my={bundleType:Ni.bundleType,version:Ni.version,rendererPackageName:Ni.rendererPackageName,rendererConfig:Ni.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:B.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Xu(e),e===null?null:e.stateNode},findFiberByHostInstance:Ni.findFiberByHostInstance||hy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var aa=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!aa.isDisabled&&aa.supportsFiber)try{rs=aa.inject(my),$t=aa}catch{}}return ft.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=py,ft.createPortal=function(e,t){var i=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Fl(t))throw Error(s(200));return dy(e,t,null,i)},ft.createRoot=function(e,t){if(!Fl(e))throw Error(s(299));var i=!1,o="",d=Nf;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(d=t.onRecoverableError)),t=_l(e,1,!1,null,null,i,!1,o,d),e[Jt]=t.current,li(e.nodeType===8?e.parentNode:e),new Il(t)},ft.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=Xu(t),e=e===null?null:e.stateNode,e},ft.flushSync=function(e){return $n(e)},ft.hydrate=function(e,t,i){if(!ia(t))throw Error(s(200));return sa(null,e,t,!0,i)},ft.hydrateRoot=function(e,t,i){if(!Fl(e))throw Error(s(405));var o=i!=null&&i.hydratedSources||null,d=!1,f="",x=Nf;if(i!=null&&(i.unstable_strictMode===!0&&(d=!0),i.identifierPrefix!==void 0&&(f=i.identifierPrefix),i.onRecoverableError!==void 0&&(x=i.onRecoverableError)),t=bf(t,null,e,1,i??null,d,!1,f,x),e[Jt]=t.current,li(e),o)for(e=0;e<o.length;e++)i=o[e],d=i._getVersion,d=d(i._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[i,d]:t.mutableSourceEagerHydrationData.push(i,d);return new ra(t)},ft.render=function(e,t,i){if(!ia(t))throw Error(s(200));return sa(null,e,t,!1,i)},ft.unmountComponentAtNode=function(e){if(!ia(e))throw Error(s(40));return e._reactRootContainer?($n(function(){sa(null,null,e,!1,function(){e._reactRootContainer=null,e[Jt]=null})}),!0):!1},ft.unstable_batchedUpdates=Rl,ft.unstable_renderSubtreeIntoContainer=function(e,t,i,o){if(!ia(i))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return sa(e,t,i,!1,o)},ft.version="18.3.1-next-f1338f8080-20240426",ft}var Df;function by(){if(Df)return Bl.exports;Df=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(r){console.error(r)}}return n(),Bl.exports=ky(),Bl.exports}var Lf;function Sy(){if(Lf)return oa;Lf=1;var n=by();return oa.createRoot=n.createRoot,oa.hydrateRoot=n.hydrateRoot,oa}var Ny=Sy();/**
 * react-router v7.13.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var _f="popstate";function Vf(n){return typeof n=="object"&&n!=null&&"pathname"in n&&"search"in n&&"hash"in n&&"state"in n&&"key"in n}function Cy(n={}){function r(a,c){var g;let u=(g=c.state)==null?void 0:g.masked,{pathname:h,search:m,hash:p}=u||a.location;return fc("",{pathname:h,search:m,hash:p},c.state&&c.state.usr||null,c.state&&c.state.key||"default",u?{pathname:a.location.pathname,search:a.location.search,hash:a.location.hash}:void 0)}function s(a,c){return typeof c=="string"?c:_i(c)}return Ey(r,s,null,n)}function Ee(n,r){if(n===!1||n===null||typeof n>"u")throw new Error(r)}function Bt(n,r){if(!n){typeof console<"u"&&console.warn(r);try{throw new Error(r)}catch{}}}function Ty(){return Math.random().toString(36).substring(2,10)}function If(n,r){return{usr:n.state,key:n.key,idx:r,masked:n.unstable_mask?{pathname:n.pathname,search:n.search,hash:n.hash}:void 0}}function fc(n,r,s=null,a,c){return{pathname:typeof n=="string"?n:n.pathname,search:"",hash:"",...typeof r=="string"?Dr(r):r,state:s,key:r&&r.key||a||Ty(),unstable_mask:c}}function _i({pathname:n="/",search:r="",hash:s=""}){return r&&r!=="?"&&(n+=r.charAt(0)==="?"?r:"?"+r),s&&s!=="#"&&(n+=s.charAt(0)==="#"?s:"#"+s),n}function Dr(n){let r={};if(n){let s=n.indexOf("#");s>=0&&(r.hash=n.substring(s),n=n.substring(0,s));let a=n.indexOf("?");a>=0&&(r.search=n.substring(a),n=n.substring(0,a)),n&&(r.pathname=n)}return r}function Ey(n,r,s,a={}){let{window:c=document.defaultView,v5Compat:u=!1}=a,h=c.history,m="POP",p=null,g=v();g==null&&(g=0,h.replaceState({...h.state,idx:g},""));function v(){return(h.state||{idx:null}).idx}function y(){m="POP";let T=v(),M=T==null?null:T-g;g=T,p&&p({action:m,location:S.location,delta:M})}function w(T,M){m="PUSH";let L=Vf(T)?T:fc(S.location,T,M);g=v()+1;let D=If(L,g),B=S.createHref(L.unstable_mask||L);try{h.pushState(D,"",B)}catch(F){if(F instanceof DOMException&&F.name==="DataCloneError")throw F;c.location.assign(B)}u&&p&&p({action:m,location:S.location,delta:1})}function C(T,M){m="REPLACE";let L=Vf(T)?T:fc(S.location,T,M);g=v();let D=If(L,g),B=S.createHref(L.unstable_mask||L);h.replaceState(D,"",B),u&&p&&p({action:m,location:S.location,delta:0})}function P(T){return Py(T)}let S={get action(){return m},get location(){return n(c,h)},listen(T){if(p)throw new Error("A history only accepts one active listener");return c.addEventListener(_f,y),p=T,()=>{c.removeEventListener(_f,y),p=null}},createHref(T){return r(c,T)},createURL:P,encodeLocation(T){let M=P(T);return{pathname:M.pathname,search:M.search,hash:M.hash}},push:w,replace:C,go(T){return h.go(T)}};return S}function Py(n,r=!1){let s="http://localhost";typeof window<"u"&&(s=window.location.origin!=="null"?window.location.origin:window.location.href),Ee(s,"No window.location.(origin|href) available to create URL");let a=typeof n=="string"?n:_i(n);return a=a.replace(/ $/,"%20"),!r&&a.startsWith("//")&&(a=s+a),new URL(a,s)}function um(n,r,s="/"){return Ry(n,r,s,!1)}function Ry(n,r,s,a){let c=typeof r=="string"?Dr(r):r,u=on(c.pathname||"/",s);if(u==null)return null;let h=dm(n);My(h);let m=null;for(let p=0;m==null&&p<h.length;++p){let g=By(u);m=Oy(h[p],g,a)}return m}function dm(n,r=[],s=[],a="",c=!1){let u=(h,m,p=c,g)=>{let v={relativePath:g===void 0?h.path||"":g,caseSensitive:h.caseSensitive===!0,childrenIndex:m,route:h};if(v.relativePath.startsWith("/")){if(!v.relativePath.startsWith(a)&&p)return;Ee(v.relativePath.startsWith(a),`Absolute route path "${v.relativePath}" nested under path "${a}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),v.relativePath=v.relativePath.slice(a.length)}let y=Qt([a,v.relativePath]),w=s.concat(v);h.children&&h.children.length>0&&(Ee(h.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${y}".`),dm(h.children,r,w,y,p)),!(h.path==null&&!h.index)&&r.push({path:y,score:Iy(y,h.index),routesMeta:w})};return n.forEach((h,m)=>{var p;if(h.path===""||!((p=h.path)!=null&&p.includes("?")))u(h,m);else for(let g of hm(h.path))u(h,m,!0,g)}),r}function hm(n){let r=n.split("/");if(r.length===0)return[];let[s,...a]=r,c=s.endsWith("?"),u=s.replace(/\?$/,"");if(a.length===0)return c?[u,""]:[u];let h=hm(a.join("/")),m=[];return m.push(...h.map(p=>p===""?u:[u,p].join("/"))),c&&m.push(...h),m.map(p=>n.startsWith("/")&&p===""?"/":p)}function My(n){n.sort((r,s)=>r.score!==s.score?s.score-r.score:Fy(r.routesMeta.map(a=>a.childrenIndex),s.routesMeta.map(a=>a.childrenIndex)))}var Ay=/^:[\w-]+$/,zy=3,Dy=2,Ly=1,_y=10,Vy=-2,Ff=n=>n==="*";function Iy(n,r){let s=n.split("/"),a=s.length;return s.some(Ff)&&(a+=Vy),r&&(a+=Dy),s.filter(c=>!Ff(c)).reduce((c,u)=>c+(Ay.test(u)?zy:u===""?Ly:_y),a)}function Fy(n,r){return n.length===r.length&&n.slice(0,-1).every((a,c)=>a===r[c])?n[n.length-1]-r[r.length-1]:0}function Oy(n,r,s=!1){let{routesMeta:a}=n,c={},u="/",h=[];for(let m=0;m<a.length;++m){let p=a[m],g=m===a.length-1,v=u==="/"?r:r.slice(u.length)||"/",y=ka({path:p.relativePath,caseSensitive:p.caseSensitive,end:g},v),w=p.route;if(!y&&g&&s&&!a[a.length-1].route.index&&(y=ka({path:p.relativePath,caseSensitive:p.caseSensitive,end:!1},v)),!y)return null;Object.assign(c,y.params),h.push({params:c,pathname:Qt([u,y.pathname]),pathnameBase:Ky(Qt([u,y.pathnameBase])),route:w}),y.pathnameBase!=="/"&&(u=Qt([u,y.pathnameBase]))}return h}function ka(n,r){typeof n=="string"&&(n={path:n,caseSensitive:!1,end:!0});let[s,a]=Uy(n.path,n.caseSensitive,n.end),c=r.match(s);if(!c)return null;let u=c[0],h=u.replace(/(.)\/+$/,"$1"),m=c.slice(1);return{params:a.reduce((g,{paramName:v,isOptional:y},w)=>{if(v==="*"){let P=m[w]||"";h=u.slice(0,u.length-P.length).replace(/(.)\/+$/,"$1")}const C=m[w];return y&&!C?g[v]=void 0:g[v]=(C||"").replace(/%2F/g,"/"),g},{}),pathname:u,pathnameBase:h,pattern:n}}function Uy(n,r=!1,s=!0){Bt(n==="*"||!n.endsWith("*")||n.endsWith("/*"),`Route path "${n}" will be treated as if it were "${n.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${n.replace(/\*$/,"/*")}".`);let a=[],c="^"+n.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(h,m,p,g,v)=>{if(a.push({paramName:m,isOptional:p!=null}),p){let y=v.charAt(g+h.length);return y&&y!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return n.endsWith("*")?(a.push({paramName:"*"}),c+=n==="*"||n==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):s?c+="\\/*$":n!==""&&n!=="/"&&(c+="(?:(?=\\/|$))"),[new RegExp(c,r?void 0:"i"),a]}function By(n){try{return n.split("/").map(r=>decodeURIComponent(r).replace(/\//g,"%2F")).join("/")}catch(r){return Bt(!1,`The URL path "${n}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${r}).`),n}}function on(n,r){if(r==="/")return n;if(!n.toLowerCase().startsWith(r.toLowerCase()))return null;let s=r.endsWith("/")?r.length-1:r.length,a=n.charAt(s);return a&&a!=="/"?null:n.slice(s)||"/"}var $y=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function Hy(n,r="/"){let{pathname:s,search:a="",hash:c=""}=typeof n=="string"?Dr(n):n,u;return s?(s=s.replace(/\/\/+/g,"/"),s.startsWith("/")?u=Of(s.substring(1),"/"):u=Of(s,r)):u=r,{pathname:u,search:Gy(a),hash:Yy(c)}}function Of(n,r){let s=r.replace(/\/+$/,"").split("/");return n.split("/").forEach(c=>{c===".."?s.length>1&&s.pop():c!=="."&&s.push(c)}),s.length>1?s.join("/"):"/"}function Wl(n,r,s,a){return`Cannot include a '${n}' character in a manually specified \`to.${r}\` field [${JSON.stringify(a)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Wy(n){return n.filter((r,s)=>s===0||r.route.path&&r.route.path.length>0)}function Wc(n){let r=Wy(n);return r.map((s,a)=>a===r.length-1?s.pathname:s.pathnameBase)}function _a(n,r,s,a=!1){let c;typeof n=="string"?c=Dr(n):(c={...n},Ee(!c.pathname||!c.pathname.includes("?"),Wl("?","pathname","search",c)),Ee(!c.pathname||!c.pathname.includes("#"),Wl("#","pathname","hash",c)),Ee(!c.search||!c.search.includes("#"),Wl("#","search","hash",c)));let u=n===""||c.pathname==="",h=u?"/":c.pathname,m;if(h==null)m=s;else{let y=r.length-1;if(!a&&h.startsWith("..")){let w=h.split("/");for(;w[0]==="..";)w.shift(),y-=1;c.pathname=w.join("/")}m=y>=0?r[y]:"/"}let p=Hy(c,m),g=h&&h!=="/"&&h.endsWith("/"),v=(u||h===".")&&s.endsWith("/");return!p.pathname.endsWith("/")&&(g||v)&&(p.pathname+="/"),p}var Qt=n=>n.join("/").replace(/\/\/+/g,"/"),Ky=n=>n.replace(/\/+$/,"").replace(/^\/*/,"/"),Gy=n=>!n||n==="?"?"":n.startsWith("?")?n:"?"+n,Yy=n=>!n||n==="#"?"":n.startsWith("#")?n:"#"+n,Qy=class{constructor(n,r,s,a=!1){this.status=n,this.statusText=r||"",this.internal=a,s instanceof Error?(this.data=s.toString(),this.error=s):this.data=s}};function qy(n){return n!=null&&typeof n.status=="number"&&typeof n.statusText=="string"&&typeof n.internal=="boolean"&&"data"in n}function Xy(n){return n.map(r=>r.route.path).filter(Boolean).join("/").replace(/\/\/*/g,"/")||"/"}var fm=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function pm(n,r){let s=n;if(typeof s!="string"||!$y.test(s))return{absoluteURL:void 0,isExternal:!1,to:s};let a=s,c=!1;if(fm)try{let u=new URL(window.location.href),h=s.startsWith("//")?new URL(u.protocol+s):new URL(s),m=on(h.pathname,r);h.origin===u.origin&&m!=null?s=m+h.search+h.hash:c=!0}catch{Bt(!1,`<Link to="${s}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:a,isExternal:c,to:s}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var mm=["POST","PUT","PATCH","DELETE"];new Set(mm);var Jy=["GET",...mm];new Set(Jy);var Lr=k.createContext(null);Lr.displayName="DataRouter";var Va=k.createContext(null);Va.displayName="DataRouterState";var Zy=k.createContext(!1),gm=k.createContext({isTransitioning:!1});gm.displayName="ViewTransition";var e0=k.createContext(new Map);e0.displayName="Fetchers";var t0=k.createContext(null);t0.displayName="Await";var wt=k.createContext(null);wt.displayName="Navigation";var Hi=k.createContext(null);Hi.displayName="Location";var Pt=k.createContext({outlet:null,matches:[],isDataRoute:!1});Pt.displayName="Route";var Kc=k.createContext(null);Kc.displayName="RouteError";var vm="REACT_ROUTER_ERROR",n0="REDIRECT",r0="ROUTE_ERROR_RESPONSE";function i0(n){if(n.startsWith(`${vm}:${n0}:{`))try{let r=JSON.parse(n.slice(28));if(typeof r=="object"&&r&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.location=="string"&&typeof r.reloadDocument=="boolean"&&typeof r.replace=="boolean")return r}catch{}}function s0(n){if(n.startsWith(`${vm}:${r0}:{`))try{let r=JSON.parse(n.slice(40));if(typeof r=="object"&&r&&typeof r.status=="number"&&typeof r.statusText=="string")return new Qy(r.status,r.statusText,r.data)}catch{}}function a0(n,{relative:r}={}){Ee(_r(),"useHref() may be used only in the context of a <Router> component.");let{basename:s,navigator:a}=k.useContext(wt),{hash:c,pathname:u,search:h}=Wi(n,{relative:r}),m=u;return s!=="/"&&(m=u==="/"?s:Qt([s,u])),a.createHref({pathname:m,search:h,hash:c})}function _r(){return k.useContext(Hi)!=null}function cn(){return Ee(_r(),"useLocation() may be used only in the context of a <Router> component."),k.useContext(Hi).location}var xm="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function ym(n){k.useContext(wt).static||k.useLayoutEffect(n)}function Ia(){let{isDataRoute:n}=k.useContext(Pt);return n?j0():o0()}function o0(){Ee(_r(),"useNavigate() may be used only in the context of a <Router> component.");let n=k.useContext(Lr),{basename:r,navigator:s}=k.useContext(wt),{matches:a}=k.useContext(Pt),{pathname:c}=cn(),u=JSON.stringify(Wc(a)),h=k.useRef(!1);return ym(()=>{h.current=!0}),k.useCallback((p,g={})=>{if(Bt(h.current,xm),!h.current)return;if(typeof p=="number"){s.go(p);return}let v=_a(p,JSON.parse(u),c,g.relative==="path");n==null&&r!=="/"&&(v.pathname=v.pathname==="/"?r:Qt([r,v.pathname])),(g.replace?s.replace:s.push)(v,g.state,g)},[r,s,u,c,n])}var l0=k.createContext(null);function c0(n){let r=k.useContext(Pt).outlet;return k.useMemo(()=>r&&k.createElement(l0.Provider,{value:n},r),[r,n])}function wm(){let{matches:n}=k.useContext(Pt),r=n[n.length-1];return r?r.params:{}}function Wi(n,{relative:r}={}){let{matches:s}=k.useContext(Pt),{pathname:a}=cn(),c=JSON.stringify(Wc(s));return k.useMemo(()=>_a(n,JSON.parse(c),a,r==="path"),[n,c,a,r])}function u0(n,r){return jm(n,r)}function jm(n,r,s){var T;Ee(_r(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:a}=k.useContext(wt),{matches:c}=k.useContext(Pt),u=c[c.length-1],h=u?u.params:{},m=u?u.pathname:"/",p=u?u.pathnameBase:"/",g=u&&u.route;{let M=g&&g.path||"";bm(m,!g||M.endsWith("*")||M.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${m}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M==="/"?"*":`${M}/*`}">.`)}let v=cn(),y;if(r){let M=typeof r=="string"?Dr(r):r;Ee(p==="/"||((T=M.pathname)==null?void 0:T.startsWith(p)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${p}" but pathname "${M.pathname}" was given in the \`location\` prop.`),y=M}else y=v;let w=y.pathname||"/",C=w;if(p!=="/"){let M=p.replace(/^\//,"").split("/");C="/"+w.replace(/^\//,"").split("/").slice(M.length).join("/")}let P=um(n,{pathname:C});Bt(g||P!=null,`No routes matched location "${y.pathname}${y.search}${y.hash}" `),Bt(P==null||P[P.length-1].route.element!==void 0||P[P.length-1].route.Component!==void 0||P[P.length-1].route.lazy!==void 0,`Matched leaf route at location "${y.pathname}${y.search}${y.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let S=m0(P&&P.map(M=>Object.assign({},M,{params:Object.assign({},h,M.params),pathname:Qt([p,a.encodeLocation?a.encodeLocation(M.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?p:Qt([p,a.encodeLocation?a.encodeLocation(M.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathnameBase])})),c,s);return r&&S?k.createElement(Hi.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",unstable_mask:void 0,...y},navigationType:"POP"}},S):S}function d0(){let n=w0(),r=qy(n)?`${n.status} ${n.statusText}`:n instanceof Error?n.message:JSON.stringify(n),s=n instanceof Error?n.stack:null,a="rgba(200,200,200, 0.5)",c={padding:"0.5rem",backgroundColor:a},u={padding:"2px 4px",backgroundColor:a},h=null;return console.error("Error handled by React Router default ErrorBoundary:",n),h=k.createElement(k.Fragment,null,k.createElement("p",null,"💿 Hey developer 👋"),k.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",k.createElement("code",{style:u},"ErrorBoundary")," or"," ",k.createElement("code",{style:u},"errorElement")," prop on your route.")),k.createElement(k.Fragment,null,k.createElement("h2",null,"Unexpected Application Error!"),k.createElement("h3",{style:{fontStyle:"italic"}},r),s?k.createElement("pre",{style:c},s):null,h)}var h0=k.createElement(d0,null),km=class extends k.Component{constructor(n){super(n),this.state={location:n.location,revalidation:n.revalidation,error:n.error}}static getDerivedStateFromError(n){return{error:n}}static getDerivedStateFromProps(n,r){return r.location!==n.location||r.revalidation!=="idle"&&n.revalidation==="idle"?{error:n.error,location:n.location,revalidation:n.revalidation}:{error:n.error!==void 0?n.error:r.error,location:r.location,revalidation:n.revalidation||r.revalidation}}componentDidCatch(n,r){this.props.onError?this.props.onError(n,r):console.error("React Router caught the following error during render",n)}render(){let n=this.state.error;if(this.context&&typeof n=="object"&&n&&"digest"in n&&typeof n.digest=="string"){const s=s0(n.digest);s&&(n=s)}let r=n!==void 0?k.createElement(Pt.Provider,{value:this.props.routeContext},k.createElement(Kc.Provider,{value:n,children:this.props.component})):this.props.children;return this.context?k.createElement(f0,{error:n},r):r}};km.contextType=Zy;var Kl=new WeakMap;function f0({children:n,error:r}){let{basename:s}=k.useContext(wt);if(typeof r=="object"&&r&&"digest"in r&&typeof r.digest=="string"){let a=i0(r.digest);if(a){let c=Kl.get(r);if(c)throw c;let u=pm(a.location,s);if(fm&&!Kl.get(r))if(u.isExternal||a.reloadDocument)window.location.href=u.absoluteURL||u.to;else{const h=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(u.to,{replace:a.replace}));throw Kl.set(r,h),h}return k.createElement("meta",{httpEquiv:"refresh",content:`0;url=${u.absoluteURL||u.to}`})}}return n}function p0({routeContext:n,match:r,children:s}){let a=k.useContext(Lr);return a&&a.static&&a.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=r.route.id),k.createElement(Pt.Provider,{value:n},s)}function m0(n,r=[],s){let a=s==null?void 0:s.state;if(n==null){if(!a)return null;if(a.errors)n=a.matches;else if(r.length===0&&!a.initialized&&a.matches.length>0)n=a.matches;else return null}let c=n,u=a==null?void 0:a.errors;if(u!=null){let v=c.findIndex(y=>y.route.id&&(u==null?void 0:u[y.route.id])!==void 0);Ee(v>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(u).join(",")}`),c=c.slice(0,Math.min(c.length,v+1))}let h=!1,m=-1;if(s&&a){h=a.renderFallback;for(let v=0;v<c.length;v++){let y=c[v];if((y.route.HydrateFallback||y.route.hydrateFallbackElement)&&(m=v),y.route.id){let{loaderData:w,errors:C}=a,P=y.route.loader&&!w.hasOwnProperty(y.route.id)&&(!C||C[y.route.id]===void 0);if(y.route.lazy||P){s.isStatic&&(h=!0),m>=0?c=c.slice(0,m+1):c=[c[0]];break}}}}let p=s==null?void 0:s.onError,g=a&&p?(v,y)=>{var w,C;p(v,{location:a.location,params:((C=(w=a.matches)==null?void 0:w[0])==null?void 0:C.params)??{},unstable_pattern:Xy(a.matches),errorInfo:y})}:void 0;return c.reduceRight((v,y,w)=>{let C,P=!1,S=null,T=null;a&&(C=u&&y.route.id?u[y.route.id]:void 0,S=y.route.errorElement||h0,h&&(m<0&&w===0?(bm("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),P=!0,T=null):m===w&&(P=!0,T=y.route.hydrateFallbackElement||null)));let M=r.concat(c.slice(0,w+1)),L=()=>{let D;return C?D=S:P?D=T:y.route.Component?D=k.createElement(y.route.Component,null):y.route.element?D=y.route.element:D=v,k.createElement(p0,{match:y,routeContext:{outlet:v,matches:M,isDataRoute:a!=null},children:D})};return a&&(y.route.ErrorBoundary||y.route.errorElement||w===0)?k.createElement(km,{location:a.location,revalidation:a.revalidation,component:S,error:C,children:L(),routeContext:{outlet:null,matches:M,isDataRoute:!0},onError:g}):L()},null)}function Gc(n){return`${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function g0(n){let r=k.useContext(Lr);return Ee(r,Gc(n)),r}function v0(n){let r=k.useContext(Va);return Ee(r,Gc(n)),r}function x0(n){let r=k.useContext(Pt);return Ee(r,Gc(n)),r}function Yc(n){let r=x0(n),s=r.matches[r.matches.length-1];return Ee(s.route.id,`${n} can only be used on routes that contain a unique "id"`),s.route.id}function y0(){return Yc("useRouteId")}function w0(){var a;let n=k.useContext(Kc),r=v0("useRouteError"),s=Yc("useRouteError");return n!==void 0?n:(a=r.errors)==null?void 0:a[s]}function j0(){let{router:n}=g0("useNavigate"),r=Yc("useNavigate"),s=k.useRef(!1);return ym(()=>{s.current=!0}),k.useCallback(async(c,u={})=>{Bt(s.current,xm),s.current&&(typeof c=="number"?await n.navigate(c):await n.navigate(c,{fromRouteId:r,...u}))},[n,r])}var Uf={};function bm(n,r,s){!r&&!Uf[n]&&(Uf[n]=!0,Bt(!1,s))}k.memo(k0);function k0({routes:n,future:r,state:s,isStatic:a,onError:c}){return jm(n,void 0,{state:s,isStatic:a,onError:c})}function ba({to:n,replace:r,state:s,relative:a}){Ee(_r(),"<Navigate> may be used only in the context of a <Router> component.");let{static:c}=k.useContext(wt);Bt(!c,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:u}=k.useContext(Pt),{pathname:h}=cn(),m=Ia(),p=_a(n,Wc(u),h,a==="path"),g=JSON.stringify(p);return k.useEffect(()=>{m(JSON.parse(g),{replace:r,state:s,relative:a})},[m,g,a,r,s]),null}function b0(n){return c0(n.context)}function pt(n){Ee(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function S0({basename:n="/",children:r=null,location:s,navigationType:a="POP",navigator:c,static:u=!1,unstable_useTransitions:h}){Ee(!_r(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let m=n.replace(/^\/*/,"/"),p=k.useMemo(()=>({basename:m,navigator:c,static:u,unstable_useTransitions:h,future:{}}),[m,c,u,h]);typeof s=="string"&&(s=Dr(s));let{pathname:g="/",search:v="",hash:y="",state:w=null,key:C="default",unstable_mask:P}=s,S=k.useMemo(()=>{let T=on(g,m);return T==null?null:{location:{pathname:T,search:v,hash:y,state:w,key:C,unstable_mask:P},navigationType:a}},[m,g,v,y,w,C,a,P]);return Bt(S!=null,`<Router basename="${m}"> is not able to match the URL "${g}${v}${y}" because it does not start with the basename, so the <Router> won't render anything.`),S==null?null:k.createElement(wt.Provider,{value:p},k.createElement(Hi.Provider,{children:r,value:S}))}function N0({children:n,location:r}){return u0(pc(n),r)}function pc(n,r=[]){let s=[];return k.Children.forEach(n,(a,c)=>{if(!k.isValidElement(a))return;let u=[...r,c];if(a.type===k.Fragment){s.push.apply(s,pc(a.props.children,u));return}Ee(a.type===pt,`[${typeof a.type=="string"?a.type:a.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Ee(!a.props.index||!a.props.children,"An index route cannot have child routes.");let h={id:a.props.id||u.join("-"),caseSensitive:a.props.caseSensitive,element:a.props.element,Component:a.props.Component,index:a.props.index,path:a.props.path,middleware:a.props.middleware,loader:a.props.loader,action:a.props.action,hydrateFallbackElement:a.props.hydrateFallbackElement,HydrateFallback:a.props.HydrateFallback,errorElement:a.props.errorElement,ErrorBoundary:a.props.ErrorBoundary,hasErrorBoundary:a.props.hasErrorBoundary===!0||a.props.ErrorBoundary!=null||a.props.errorElement!=null,shouldRevalidate:a.props.shouldRevalidate,handle:a.props.handle,lazy:a.props.lazy};a.props.children&&(h.children=pc(a.props.children,u)),s.push(h)}),s}var pa="get",ma="application/x-www-form-urlencoded";function Fa(n){return typeof HTMLElement<"u"&&n instanceof HTMLElement}function C0(n){return Fa(n)&&n.tagName.toLowerCase()==="button"}function T0(n){return Fa(n)&&n.tagName.toLowerCase()==="form"}function E0(n){return Fa(n)&&n.tagName.toLowerCase()==="input"}function P0(n){return!!(n.metaKey||n.altKey||n.ctrlKey||n.shiftKey)}function R0(n,r){return n.button===0&&(!r||r==="_self")&&!P0(n)}var la=null;function M0(){if(la===null)try{new FormData(document.createElement("form"),0),la=!1}catch{la=!0}return la}var A0=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Gl(n){return n!=null&&!A0.has(n)?(Bt(!1,`"${n}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${ma}"`),null):n}function z0(n,r){let s,a,c,u,h;if(T0(n)){let m=n.getAttribute("action");a=m?on(m,r):null,s=n.getAttribute("method")||pa,c=Gl(n.getAttribute("enctype"))||ma,u=new FormData(n)}else if(C0(n)||E0(n)&&(n.type==="submit"||n.type==="image")){let m=n.form;if(m==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let p=n.getAttribute("formaction")||m.getAttribute("action");if(a=p?on(p,r):null,s=n.getAttribute("formmethod")||m.getAttribute("method")||pa,c=Gl(n.getAttribute("formenctype"))||Gl(m.getAttribute("enctype"))||ma,u=new FormData(m,n),!M0()){let{name:g,type:v,value:y}=n;if(v==="image"){let w=g?`${g}.`:"";u.append(`${w}x`,"0"),u.append(`${w}y`,"0")}else g&&u.append(g,y)}}else{if(Fa(n))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');s=pa,a=null,c=ma,h=n}return u&&c==="text/plain"&&(h=u,u=void 0),{action:a,method:s.toLowerCase(),encType:c,formData:u,body:h}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Qc(n,r){if(n===!1||n===null||typeof n>"u")throw new Error(r)}function D0(n,r,s,a){let c=typeof n=="string"?new URL(n,typeof window>"u"?"server://singlefetch/":window.location.origin):n;return s?c.pathname.endsWith("/")?c.pathname=`${c.pathname}_.${a}`:c.pathname=`${c.pathname}.${a}`:c.pathname==="/"?c.pathname=`_root.${a}`:r&&on(c.pathname,r)==="/"?c.pathname=`${r.replace(/\/$/,"")}/_root.${a}`:c.pathname=`${c.pathname.replace(/\/$/,"")}.${a}`,c}async function L0(n,r){if(n.id in r)return r[n.id];try{let s=await import(n.module);return r[n.id]=s,s}catch(s){return console.error(`Error loading route module \`${n.module}\`, reloading page...`),console.error(s),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function _0(n){return n==null?!1:n.href==null?n.rel==="preload"&&typeof n.imageSrcSet=="string"&&typeof n.imageSizes=="string":typeof n.rel=="string"&&typeof n.href=="string"}async function V0(n,r,s){let a=await Promise.all(n.map(async c=>{let u=r.routes[c.route.id];if(u){let h=await L0(u,s);return h.links?h.links():[]}return[]}));return U0(a.flat(1).filter(_0).filter(c=>c.rel==="stylesheet"||c.rel==="preload").map(c=>c.rel==="stylesheet"?{...c,rel:"prefetch",as:"style"}:{...c,rel:"prefetch"}))}function Bf(n,r,s,a,c,u){let h=(p,g)=>s[g]?p.route.id!==s[g].route.id:!0,m=(p,g)=>{var v;return s[g].pathname!==p.pathname||((v=s[g].route.path)==null?void 0:v.endsWith("*"))&&s[g].params["*"]!==p.params["*"]};return u==="assets"?r.filter((p,g)=>h(p,g)||m(p,g)):u==="data"?r.filter((p,g)=>{var y;let v=a.routes[p.route.id];if(!v||!v.hasLoader)return!1;if(h(p,g)||m(p,g))return!0;if(p.route.shouldRevalidate){let w=p.route.shouldRevalidate({currentUrl:new URL(c.pathname+c.search+c.hash,window.origin),currentParams:((y=s[0])==null?void 0:y.params)||{},nextUrl:new URL(n,window.origin),nextParams:p.params,defaultShouldRevalidate:!0});if(typeof w=="boolean")return w}return!0}):[]}function I0(n,r,{includeHydrateFallback:s}={}){return F0(n.map(a=>{let c=r.routes[a.route.id];if(!c)return[];let u=[c.module];return c.clientActionModule&&(u=u.concat(c.clientActionModule)),c.clientLoaderModule&&(u=u.concat(c.clientLoaderModule)),s&&c.hydrateFallbackModule&&(u=u.concat(c.hydrateFallbackModule)),c.imports&&(u=u.concat(c.imports)),u}).flat(1))}function F0(n){return[...new Set(n)]}function O0(n){let r={},s=Object.keys(n).sort();for(let a of s)r[a]=n[a];return r}function U0(n,r){let s=new Set;return new Set(r),n.reduce((a,c)=>{let u=JSON.stringify(O0(c));return s.has(u)||(s.add(u),a.push({key:u,link:c})),a},[])}function Sm(){let n=k.useContext(Lr);return Qc(n,"You must render this element inside a <DataRouterContext.Provider> element"),n}function B0(){let n=k.useContext(Va);return Qc(n,"You must render this element inside a <DataRouterStateContext.Provider> element"),n}var qc=k.createContext(void 0);qc.displayName="FrameworkContext";function Nm(){let n=k.useContext(qc);return Qc(n,"You must render this element inside a <HydratedRouter> element"),n}function $0(n,r){let s=k.useContext(qc),[a,c]=k.useState(!1),[u,h]=k.useState(!1),{onFocus:m,onBlur:p,onMouseEnter:g,onMouseLeave:v,onTouchStart:y}=r,w=k.useRef(null);k.useEffect(()=>{if(n==="render"&&h(!0),n==="viewport"){let S=M=>{M.forEach(L=>{h(L.isIntersecting)})},T=new IntersectionObserver(S,{threshold:.5});return w.current&&T.observe(w.current),()=>{T.disconnect()}}},[n]),k.useEffect(()=>{if(a){let S=setTimeout(()=>{h(!0)},100);return()=>{clearTimeout(S)}}},[a]);let C=()=>{c(!0)},P=()=>{c(!1),h(!1)};return s?n!=="intent"?[u,w,{}]:[u,w,{onFocus:Ti(m,C),onBlur:Ti(p,P),onMouseEnter:Ti(g,C),onMouseLeave:Ti(v,P),onTouchStart:Ti(y,C)}]:[!1,w,{}]}function Ti(n,r){return s=>{n&&n(s),s.defaultPrevented||r(s)}}function H0({page:n,...r}){let{router:s}=Sm(),a=k.useMemo(()=>um(s.routes,n,s.basename),[s.routes,n,s.basename]);return a?k.createElement(K0,{page:n,matches:a,...r}):null}function W0(n){let{manifest:r,routeModules:s}=Nm(),[a,c]=k.useState([]);return k.useEffect(()=>{let u=!1;return V0(n,r,s).then(h=>{u||c(h)}),()=>{u=!0}},[n,r,s]),a}function K0({page:n,matches:r,...s}){let a=cn(),{future:c,manifest:u,routeModules:h}=Nm(),{basename:m}=Sm(),{loaderData:p,matches:g}=B0(),v=k.useMemo(()=>Bf(n,r,g,u,a,"data"),[n,r,g,u,a]),y=k.useMemo(()=>Bf(n,r,g,u,a,"assets"),[n,r,g,u,a]),w=k.useMemo(()=>{if(n===a.pathname+a.search+a.hash)return[];let S=new Set,T=!1;if(r.forEach(L=>{var B;let D=u.routes[L.route.id];!D||!D.hasLoader||(!v.some(F=>F.route.id===L.route.id)&&L.route.id in p&&((B=h[L.route.id])!=null&&B.shouldRevalidate)||D.hasClientLoader?T=!0:S.add(L.route.id))}),S.size===0)return[];let M=D0(n,m,c.unstable_trailingSlashAwareDataRequests,"data");return T&&S.size>0&&M.searchParams.set("_routes",r.filter(L=>S.has(L.route.id)).map(L=>L.route.id).join(",")),[M.pathname+M.search]},[m,c.unstable_trailingSlashAwareDataRequests,p,a,u,v,r,n,h]),C=k.useMemo(()=>I0(y,u),[y,u]),P=W0(y);return k.createElement(k.Fragment,null,w.map(S=>k.createElement("link",{key:S,rel:"prefetch",as:"fetch",href:S,...s})),C.map(S=>k.createElement("link",{key:S,rel:"modulepreload",href:S,...s})),P.map(({key:S,link:T})=>k.createElement("link",{key:S,nonce:s.nonce,...T,crossOrigin:T.crossOrigin??s.crossOrigin})))}function G0(...n){return r=>{n.forEach(s=>{typeof s=="function"?s(r):s!=null&&(s.current=r)})}}var Y0=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Y0&&(window.__reactRouterVersion="7.13.1")}catch{}function Q0({basename:n,children:r,unstable_useTransitions:s,window:a}){let c=k.useRef();c.current==null&&(c.current=Cy({window:a,v5Compat:!0}));let u=c.current,[h,m]=k.useState({action:u.action,location:u.location}),p=k.useCallback(g=>{s===!1?m(g):k.startTransition(()=>m(g))},[s]);return k.useLayoutEffect(()=>u.listen(p),[u,p]),k.createElement(S0,{basename:n,children:r,location:h.location,navigationType:h.action,navigator:u,unstable_useTransitions:s})}var Cm=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,tt=k.forwardRef(function({onClick:r,discover:s="render",prefetch:a="none",relative:c,reloadDocument:u,replace:h,unstable_mask:m,state:p,target:g,to:v,preventScrollReset:y,viewTransition:w,unstable_defaultShouldRevalidate:C,...P},S){let{basename:T,navigator:M,unstable_useTransitions:L}=k.useContext(wt),D=typeof v=="string"&&Cm.test(v),B=pm(v,T);v=B.to;let F=a0(v,{relative:c}),Y=cn(),ne=null;if(m){let Ae=_a(m,[],Y.unstable_mask?Y.unstable_mask.pathname:"/",!0);T!=="/"&&(Ae.pathname=Ae.pathname==="/"?T:Qt([T,Ae.pathname])),ne=M.createHref(Ae)}let[K,re,he]=$0(a,P),xe=J0(v,{replace:h,unstable_mask:m,state:p,target:g,preventScrollReset:y,relative:c,viewTransition:w,unstable_defaultShouldRevalidate:C,unstable_useTransitions:L});function pe(Ae){r&&r(Ae),Ae.defaultPrevented||xe(Ae)}let Ve=!(B.isExternal||u),Ke=k.createElement("a",{...P,...he,href:(Ve?ne:void 0)||B.absoluteURL||F,onClick:Ve?pe:r,ref:G0(S,re),target:g,"data-discover":!D&&s==="render"?"true":void 0});return K&&!D?k.createElement(k.Fragment,null,Ke,k.createElement(H0,{page:F})):Ke});tt.displayName="Link";var mc=k.forwardRef(function({"aria-current":r="page",caseSensitive:s=!1,className:a="",end:c=!1,style:u,to:h,viewTransition:m,children:p,...g},v){let y=Wi(h,{relative:g.relative}),w=cn(),C=k.useContext(Va),{navigator:P,basename:S}=k.useContext(wt),T=C!=null&&r1(y)&&m===!0,M=P.encodeLocation?P.encodeLocation(y).pathname:y.pathname,L=w.pathname,D=C&&C.navigation&&C.navigation.location?C.navigation.location.pathname:null;s||(L=L.toLowerCase(),D=D?D.toLowerCase():null,M=M.toLowerCase()),D&&S&&(D=on(D,S)||D);const B=M!=="/"&&M.endsWith("/")?M.length-1:M.length;let F=L===M||!c&&L.startsWith(M)&&L.charAt(B)==="/",Y=D!=null&&(D===M||!c&&D.startsWith(M)&&D.charAt(M.length)==="/"),ne={isActive:F,isPending:Y,isTransitioning:T},K=F?r:void 0,re;typeof a=="function"?re=a(ne):re=[a,F?"active":null,Y?"pending":null,T?"transitioning":null].filter(Boolean).join(" ");let he=typeof u=="function"?u(ne):u;return k.createElement(tt,{...g,"aria-current":K,className:re,ref:v,style:he,to:h,viewTransition:m},typeof p=="function"?p(ne):p)});mc.displayName="NavLink";var q0=k.forwardRef(({discover:n="render",fetcherKey:r,navigate:s,reloadDocument:a,replace:c,state:u,method:h=pa,action:m,onSubmit:p,relative:g,preventScrollReset:v,viewTransition:y,unstable_defaultShouldRevalidate:w,...C},P)=>{let{unstable_useTransitions:S}=k.useContext(wt),T=t1(),M=n1(m,{relative:g}),L=h.toLowerCase()==="get"?"get":"post",D=typeof m=="string"&&Cm.test(m),B=F=>{if(p&&p(F),F.defaultPrevented)return;F.preventDefault();let Y=F.nativeEvent.submitter,ne=(Y==null?void 0:Y.getAttribute("formmethod"))||h,K=()=>T(Y||F.currentTarget,{fetcherKey:r,method:ne,navigate:s,replace:c,state:u,relative:g,preventScrollReset:v,viewTransition:y,unstable_defaultShouldRevalidate:w});S&&s!==!1?k.startTransition(()=>K()):K()};return k.createElement("form",{ref:P,method:L,action:M,onSubmit:a?p:B,...C,"data-discover":!D&&n==="render"?"true":void 0})});q0.displayName="Form";function X0(n){return`${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Tm(n){let r=k.useContext(Lr);return Ee(r,X0(n)),r}function J0(n,{target:r,replace:s,unstable_mask:a,state:c,preventScrollReset:u,relative:h,viewTransition:m,unstable_defaultShouldRevalidate:p,unstable_useTransitions:g}={}){let v=Ia(),y=cn(),w=Wi(n,{relative:h});return k.useCallback(C=>{if(R0(C,r)){C.preventDefault();let P=s!==void 0?s:_i(y)===_i(w),S=()=>v(n,{replace:P,unstable_mask:a,state:c,preventScrollReset:u,relative:h,viewTransition:m,unstable_defaultShouldRevalidate:p});g?k.startTransition(()=>S()):S()}},[y,v,w,s,a,c,r,n,u,h,m,p,g])}var Z0=0,e1=()=>`__${String(++Z0)}__`;function t1(){let{router:n}=Tm("useSubmit"),{basename:r}=k.useContext(wt),s=y0(),a=n.fetch,c=n.navigate;return k.useCallback(async(u,h={})=>{let{action:m,method:p,encType:g,formData:v,body:y}=z0(u,r);if(h.navigate===!1){let w=h.fetcherKey||e1();await a(w,s,h.action||m,{unstable_defaultShouldRevalidate:h.unstable_defaultShouldRevalidate,preventScrollReset:h.preventScrollReset,formData:v,body:y,formMethod:h.method||p,formEncType:h.encType||g,flushSync:h.flushSync})}else await c(h.action||m,{unstable_defaultShouldRevalidate:h.unstable_defaultShouldRevalidate,preventScrollReset:h.preventScrollReset,formData:v,body:y,formMethod:h.method||p,formEncType:h.encType||g,replace:h.replace,state:h.state,fromRouteId:s,flushSync:h.flushSync,viewTransition:h.viewTransition})},[a,c,r,s])}function n1(n,{relative:r}={}){let{basename:s}=k.useContext(wt),a=k.useContext(Pt);Ee(a,"useFormAction must be used inside a RouteContext");let[c]=a.matches.slice(-1),u={...Wi(n||".",{relative:r})},h=cn();if(n==null){u.search=h.search;let m=new URLSearchParams(u.search),p=m.getAll("index");if(p.some(v=>v==="")){m.delete("index"),p.filter(y=>y).forEach(y=>m.append("index",y));let v=m.toString();u.search=v?`?${v}`:""}}return(!n||n===".")&&c.route.index&&(u.search=u.search?u.search.replace(/^\?/,"?index&"):"?index"),s!=="/"&&(u.pathname=u.pathname==="/"?s:Qt([s,u.pathname])),_i(u)}function r1(n,{relative:r}={}){let s=k.useContext(gm);Ee(s!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:a}=Tm("useViewTransitionState"),c=Wi(n,{relative:r});if(!s.isTransitioning)return!1;let u=on(s.currentLocation.pathname,a)||s.currentLocation.pathname,h=on(s.nextLocation.pathname,a)||s.nextLocation.pathname;return ka(c.pathname,h)!=null||ka(c.pathname,u)!=null}const Em=k.createContext(null),$f=[{id:1,name:"Admin User",email:"admin@heritage.in",role:"admin",avatar:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"},{id:2,name:"Priya Sharma",email:"priya@heritage.in",role:"cultural_enthusiast",avatar:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"},{id:3,name:"Rajesh Kumar",email:"rajesh@heritage.in",role:"content_creator",avatar:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"},{id:4,name:"Amit Patel",email:"amit@heritage.in",role:"tour_guide",avatar:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"}];function i1({children:n}){const[r,s]=k.useState(null),[a,c]=k.useState(!0);k.useEffect(()=>{const p=localStorage.getItem("heritage_user");p&&s(JSON.parse(p)),c(!1)},[]);const u=(p,g)=>{const y={...$f.find(w=>w.role===g)||$f[0],email:p};return s(y),localStorage.setItem("heritage_user",JSON.stringify(y)),y},h=()=>{s(null),localStorage.removeItem("heritage_user")},m=p=>{if(r){const g={...r,role:p};s(g),localStorage.setItem("heritage_user",JSON.stringify(g))}};return l.jsx(Em.Provider,{value:{user:r,login:u,logout:h,switchRole:m,isLoading:a},children:n})}const Vr=()=>{const n=k.useContext(Em);if(!n)throw new Error("useAuth must be used within AuthProvider");return n},ie={ADMIN:"admin",CULTURAL_ENTHUSIAST:"cultural_enthusiast",CONTENT_CREATOR:"content_creator",TOUR_GUIDE:"tour_guide"},Xc=k.createContext({});function Jc(n){const r=k.useRef(null);return r.current===null&&(r.current=n()),r.current}const Pm=typeof window<"u",Rm=Pm?k.useLayoutEffect:k.useEffect,Oa=k.createContext(null);function Zc(n,r){n.indexOf(r)===-1&&n.push(r)}function Sa(n,r){const s=n.indexOf(r);s>-1&&n.splice(s,1)}const Xt=(n,r,s)=>s>r?r:s<n?n:s;let eu=()=>{};const ln={},Mm=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n);function Am(n){return typeof n=="object"&&n!==null}const zm=n=>/^0[^.\s]+$/u.test(n);function Dm(n){let r;return()=>(r===void 0&&(r=n()),r)}const Et=n=>n,s1=(n,r)=>s=>r(n(s)),Ki=(...n)=>n.reduce(s1),Vi=(n,r,s)=>{const a=r-n;return a===0?1:(s-n)/a};class tu{constructor(){this.subscriptions=[]}add(r){return Zc(this.subscriptions,r),()=>Sa(this.subscriptions,r)}notify(r,s,a){const c=this.subscriptions.length;if(c)if(c===1)this.subscriptions[0](r,s,a);else for(let u=0;u<c;u++){const h=this.subscriptions[u];h&&h(r,s,a)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const Ft=n=>n*1e3,Tt=n=>n/1e3;function Lm(n,r){return r?n*(1e3/r):0}const _m=(n,r,s)=>(((1-3*s+3*r)*n+(3*s-6*r))*n+3*r)*n,a1=1e-7,o1=12;function l1(n,r,s,a,c){let u,h,m=0;do h=r+(s-r)/2,u=_m(h,a,c)-n,u>0?s=h:r=h;while(Math.abs(u)>a1&&++m<o1);return h}function Gi(n,r,s,a){if(n===r&&s===a)return Et;const c=u=>l1(u,0,1,n,s);return u=>u===0||u===1?u:_m(c(u),r,a)}const Vm=n=>r=>r<=.5?n(2*r)/2:(2-n(2*(1-r)))/2,Im=n=>r=>1-n(1-r),Fm=Gi(.33,1.53,.69,.99),nu=Im(Fm),Om=Vm(nu),Um=n=>(n*=2)<1?.5*nu(n):.5*(2-Math.pow(2,-10*(n-1))),ru=n=>1-Math.sin(Math.acos(n)),Bm=Im(ru),$m=Vm(ru),c1=Gi(.42,0,1,1),u1=Gi(0,0,.58,1),Hm=Gi(.42,0,.58,1),d1=n=>Array.isArray(n)&&typeof n[0]!="number",Wm=n=>Array.isArray(n)&&typeof n[0]=="number",h1={linear:Et,easeIn:c1,easeInOut:Hm,easeOut:u1,circIn:ru,circInOut:$m,circOut:Bm,backIn:nu,backInOut:Om,backOut:Fm,anticipate:Um},f1=n=>typeof n=="string",Hf=n=>{if(Wm(n)){eu(n.length===4);const[r,s,a,c]=n;return Gi(r,s,a,c)}else if(f1(n))return h1[n];return n},ca=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function p1(n,r){let s=new Set,a=new Set,c=!1,u=!1;const h=new WeakSet;let m={delta:0,timestamp:0,isProcessing:!1};function p(v){h.has(v)&&(g.schedule(v),n()),v(m)}const g={schedule:(v,y=!1,w=!1)=>{const P=w&&c?s:a;return y&&h.add(v),P.has(v)||P.add(v),v},cancel:v=>{a.delete(v),h.delete(v)},process:v=>{if(m=v,c){u=!0;return}c=!0,[s,a]=[a,s],s.forEach(p),s.clear(),c=!1,u&&(u=!1,g.process(v))}};return g}const m1=40;function Km(n,r){let s=!1,a=!0;const c={delta:0,timestamp:0,isProcessing:!1},u=()=>s=!0,h=ca.reduce((D,B)=>(D[B]=p1(u),D),{}),{setup:m,read:p,resolveKeyframes:g,preUpdate:v,update:y,preRender:w,render:C,postRender:P}=h,S=()=>{const D=ln.useManualTiming?c.timestamp:performance.now();s=!1,ln.useManualTiming||(c.delta=a?1e3/60:Math.max(Math.min(D-c.timestamp,m1),1)),c.timestamp=D,c.isProcessing=!0,m.process(c),p.process(c),g.process(c),v.process(c),y.process(c),w.process(c),C.process(c),P.process(c),c.isProcessing=!1,s&&r&&(a=!1,n(S))},T=()=>{s=!0,a=!0,c.isProcessing||n(S)};return{schedule:ca.reduce((D,B)=>{const F=h[B];return D[B]=(Y,ne=!1,K=!1)=>(s||T(),F.schedule(Y,ne,K)),D},{}),cancel:D=>{for(let B=0;B<ca.length;B++)h[ca[B]].cancel(D)},state:c,steps:h}}const{schedule:be,cancel:An,state:Qe,steps:Yl}=Km(typeof requestAnimationFrame<"u"?requestAnimationFrame:Et,!0);let ga;function g1(){ga=void 0}const at={now:()=>(ga===void 0&&at.set(Qe.isProcessing||ln.useManualTiming?Qe.timestamp:performance.now()),ga),set:n=>{ga=n,queueMicrotask(g1)}},Gm=n=>r=>typeof r=="string"&&r.startsWith(n),Ym=Gm("--"),v1=Gm("var(--"),iu=n=>v1(n)?x1.test(n.split("/*")[0].trim()):!1,x1=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Wf(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}const Ir={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},Ii={...Ir,transform:n=>Xt(0,1,n)},ua={...Ir,default:1},Ai=n=>Math.round(n*1e5)/1e5,su=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function y1(n){return n==null}const w1=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,au=(n,r)=>s=>!!(typeof s=="string"&&w1.test(s)&&s.startsWith(n)||r&&!y1(s)&&Object.prototype.hasOwnProperty.call(s,r)),Qm=(n,r,s)=>a=>{if(typeof a!="string")return a;const[c,u,h,m]=a.match(su);return{[n]:parseFloat(c),[r]:parseFloat(u),[s]:parseFloat(h),alpha:m!==void 0?parseFloat(m):1}},j1=n=>Xt(0,255,n),Ql={...Ir,transform:n=>Math.round(j1(n))},Qn={test:au("rgb","red"),parse:Qm("red","green","blue"),transform:({red:n,green:r,blue:s,alpha:a=1})=>"rgba("+Ql.transform(n)+", "+Ql.transform(r)+", "+Ql.transform(s)+", "+Ai(Ii.transform(a))+")"};function k1(n){let r="",s="",a="",c="";return n.length>5?(r=n.substring(1,3),s=n.substring(3,5),a=n.substring(5,7),c=n.substring(7,9)):(r=n.substring(1,2),s=n.substring(2,3),a=n.substring(3,4),c=n.substring(4,5),r+=r,s+=s,a+=a,c+=c),{red:parseInt(r,16),green:parseInt(s,16),blue:parseInt(a,16),alpha:c?parseInt(c,16)/255:1}}const gc={test:au("#"),parse:k1,transform:Qn.transform},Yi=n=>({test:r=>typeof r=="string"&&r.endsWith(n)&&r.split(" ").length===1,parse:parseFloat,transform:r=>`${r}${n}`}),Pn=Yi("deg"),qt=Yi("%"),q=Yi("px"),b1=Yi("vh"),S1=Yi("vw"),Kf={...qt,parse:n=>qt.parse(n)/100,transform:n=>qt.transform(n*100)},Sr={test:au("hsl","hue"),parse:Qm("hue","saturation","lightness"),transform:({hue:n,saturation:r,lightness:s,alpha:a=1})=>"hsla("+Math.round(n)+", "+qt.transform(Ai(r))+", "+qt.transform(Ai(s))+", "+Ai(Ii.transform(a))+")"},Fe={test:n=>Qn.test(n)||gc.test(n)||Sr.test(n),parse:n=>Qn.test(n)?Qn.parse(n):Sr.test(n)?Sr.parse(n):gc.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?Qn.transform(n):Sr.transform(n),getAnimatableNone:n=>{const r=Fe.parse(n);return r.alpha=0,Fe.transform(r)}},N1=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function C1(n){var r,s;return isNaN(n)&&typeof n=="string"&&(((r=n.match(su))==null?void 0:r.length)||0)+(((s=n.match(N1))==null?void 0:s.length)||0)>0}const qm="number",Xm="color",T1="var",E1="var(",Gf="${}",P1=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Fi(n){const r=n.toString(),s=[],a={color:[],number:[],var:[]},c=[];let u=0;const m=r.replace(P1,p=>(Fe.test(p)?(a.color.push(u),c.push(Xm),s.push(Fe.parse(p))):p.startsWith(E1)?(a.var.push(u),c.push(T1),s.push(p)):(a.number.push(u),c.push(qm),s.push(parseFloat(p))),++u,Gf)).split(Gf);return{values:s,split:m,indexes:a,types:c}}function Jm(n){return Fi(n).values}function Zm(n){const{split:r,types:s}=Fi(n),a=r.length;return c=>{let u="";for(let h=0;h<a;h++)if(u+=r[h],c[h]!==void 0){const m=s[h];m===qm?u+=Ai(c[h]):m===Xm?u+=Fe.transform(c[h]):u+=c[h]}return u}}const R1=n=>typeof n=="number"?0:Fe.test(n)?Fe.getAnimatableNone(n):n;function M1(n){const r=Jm(n);return Zm(n)(r.map(R1))}const Ot={test:C1,parse:Jm,createTransformer:Zm,getAnimatableNone:M1};function ql(n,r,s){return s<0&&(s+=1),s>1&&(s-=1),s<1/6?n+(r-n)*6*s:s<1/2?r:s<2/3?n+(r-n)*(2/3-s)*6:n}function A1({hue:n,saturation:r,lightness:s,alpha:a}){n/=360,r/=100,s/=100;let c=0,u=0,h=0;if(!r)c=u=h=s;else{const m=s<.5?s*(1+r):s+r-s*r,p=2*s-m;c=ql(p,m,n+1/3),u=ql(p,m,n),h=ql(p,m,n-1/3)}return{red:Math.round(c*255),green:Math.round(u*255),blue:Math.round(h*255),alpha:a}}function Na(n,r){return s=>s>0?r:n}const Me=(n,r,s)=>n+(r-n)*s,Xl=(n,r,s)=>{const a=n*n,c=s*(r*r-a)+a;return c<0?0:Math.sqrt(c)},z1=[gc,Qn,Sr],D1=n=>z1.find(r=>r.test(n));function Yf(n){const r=D1(n);if(!r)return!1;let s=r.parse(n);return r===Sr&&(s=A1(s)),s}const Qf=(n,r)=>{const s=Yf(n),a=Yf(r);if(!s||!a)return Na(n,r);const c={...s};return u=>(c.red=Xl(s.red,a.red,u),c.green=Xl(s.green,a.green,u),c.blue=Xl(s.blue,a.blue,u),c.alpha=Me(s.alpha,a.alpha,u),Qn.transform(c))},vc=new Set(["none","hidden"]);function L1(n,r){return vc.has(n)?s=>s<=0?n:r:s=>s>=1?r:n}function _1(n,r){return s=>Me(n,r,s)}function ou(n){return typeof n=="number"?_1:typeof n=="string"?iu(n)?Na:Fe.test(n)?Qf:F1:Array.isArray(n)?eg:typeof n=="object"?Fe.test(n)?Qf:V1:Na}function eg(n,r){const s=[...n],a=s.length,c=n.map((u,h)=>ou(u)(u,r[h]));return u=>{for(let h=0;h<a;h++)s[h]=c[h](u);return s}}function V1(n,r){const s={...n,...r},a={};for(const c in s)n[c]!==void 0&&r[c]!==void 0&&(a[c]=ou(n[c])(n[c],r[c]));return c=>{for(const u in a)s[u]=a[u](c);return s}}function I1(n,r){const s=[],a={color:0,var:0,number:0};for(let c=0;c<r.values.length;c++){const u=r.types[c],h=n.indexes[u][a[u]],m=n.values[h]??0;s[c]=m,a[u]++}return s}const F1=(n,r)=>{const s=Ot.createTransformer(r),a=Fi(n),c=Fi(r);return a.indexes.var.length===c.indexes.var.length&&a.indexes.color.length===c.indexes.color.length&&a.indexes.number.length>=c.indexes.number.length?vc.has(n)&&!c.values.length||vc.has(r)&&!a.values.length?L1(n,r):Ki(eg(I1(a,c),c.values),s):Na(n,r)};function tg(n,r,s){return typeof n=="number"&&typeof r=="number"&&typeof s=="number"?Me(n,r,s):ou(n)(n,r)}const O1=n=>{const r=({timestamp:s})=>n(s);return{start:(s=!0)=>be.update(r,s),stop:()=>An(r),now:()=>Qe.isProcessing?Qe.timestamp:at.now()}},ng=(n,r,s=10)=>{let a="";const c=Math.max(Math.round(r/s),2);for(let u=0;u<c;u++)a+=Math.round(n(u/(c-1))*1e4)/1e4+", ";return`linear(${a.substring(0,a.length-2)})`},Ca=2e4;function lu(n){let r=0;const s=50;let a=n.next(r);for(;!a.done&&r<Ca;)r+=s,a=n.next(r);return r>=Ca?1/0:r}function U1(n,r=100,s){const a=s({...n,keyframes:[0,r]}),c=Math.min(lu(a),Ca);return{type:"keyframes",ease:u=>a.next(c*u).value/r,duration:Tt(c)}}const B1=5;function rg(n,r,s){const a=Math.max(r-B1,0);return Lm(s-n(a),r-a)}const De={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1},Jl=.001;function $1({duration:n=De.duration,bounce:r=De.bounce,velocity:s=De.velocity,mass:a=De.mass}){let c,u,h=1-r;h=Xt(De.minDamping,De.maxDamping,h),n=Xt(De.minDuration,De.maxDuration,Tt(n)),h<1?(c=g=>{const v=g*h,y=v*n,w=v-s,C=xc(g,h),P=Math.exp(-y);return Jl-w/C*P},u=g=>{const y=g*h*n,w=y*s+s,C=Math.pow(h,2)*Math.pow(g,2)*n,P=Math.exp(-y),S=xc(Math.pow(g,2),h);return(-c(g)+Jl>0?-1:1)*((w-C)*P)/S}):(c=g=>{const v=Math.exp(-g*n),y=(g-s)*n+1;return-Jl+v*y},u=g=>{const v=Math.exp(-g*n),y=(s-g)*(n*n);return v*y});const m=5/n,p=W1(c,u,m);if(n=Ft(n),isNaN(p))return{stiffness:De.stiffness,damping:De.damping,duration:n};{const g=Math.pow(p,2)*a;return{stiffness:g,damping:h*2*Math.sqrt(a*g),duration:n}}}const H1=12;function W1(n,r,s){let a=s;for(let c=1;c<H1;c++)a=a-n(a)/r(a);return a}function xc(n,r){return n*Math.sqrt(1-r*r)}const K1=["duration","bounce"],G1=["stiffness","damping","mass"];function qf(n,r){return r.some(s=>n[s]!==void 0)}function Y1(n){let r={velocity:De.velocity,stiffness:De.stiffness,damping:De.damping,mass:De.mass,isResolvedFromDuration:!1,...n};if(!qf(n,G1)&&qf(n,K1))if(r.velocity=0,n.visualDuration){const s=n.visualDuration,a=2*Math.PI/(s*1.2),c=a*a,u=2*Xt(.05,1,1-(n.bounce||0))*Math.sqrt(c);r={...r,mass:De.mass,stiffness:c,damping:u}}else{const s=$1({...n,velocity:0});r={...r,...s,mass:De.mass},r.isResolvedFromDuration=!0}return r}function Ta(n=De.visualDuration,r=De.bounce){const s=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:r}:n;let{restSpeed:a,restDelta:c}=s;const u=s.keyframes[0],h=s.keyframes[s.keyframes.length-1],m={done:!1,value:u},{stiffness:p,damping:g,mass:v,duration:y,velocity:w,isResolvedFromDuration:C}=Y1({...s,velocity:-Tt(s.velocity||0)}),P=w||0,S=g/(2*Math.sqrt(p*v)),T=h-u,M=Tt(Math.sqrt(p/v)),L=Math.abs(T)<5;a||(a=L?De.restSpeed.granular:De.restSpeed.default),c||(c=L?De.restDelta.granular:De.restDelta.default);let D;if(S<1){const F=xc(M,S);D=Y=>{const ne=Math.exp(-S*M*Y);return h-ne*((P+S*M*T)/F*Math.sin(F*Y)+T*Math.cos(F*Y))}}else if(S===1)D=F=>h-Math.exp(-M*F)*(T+(P+M*T)*F);else{const F=M*Math.sqrt(S*S-1);D=Y=>{const ne=Math.exp(-S*M*Y),K=Math.min(F*Y,300);return h-ne*((P+S*M*T)*Math.sinh(K)+F*T*Math.cosh(K))/F}}const B={calculatedDuration:C&&y||null,next:F=>{const Y=D(F);if(C)m.done=F>=y;else{let ne=F===0?P:0;S<1&&(ne=F===0?Ft(P):rg(D,F,Y));const K=Math.abs(ne)<=a,re=Math.abs(h-Y)<=c;m.done=K&&re}return m.value=m.done?h:Y,m},toString:()=>{const F=Math.min(lu(B),Ca),Y=ng(ne=>B.next(F*ne).value,F,30);return F+"ms "+Y},toTransition:()=>{}};return B}Ta.applyToOptions=n=>{const r=U1(n,100,Ta);return n.ease=r.ease,n.duration=Ft(r.duration),n.type="keyframes",n};function yc({keyframes:n,velocity:r=0,power:s=.8,timeConstant:a=325,bounceDamping:c=10,bounceStiffness:u=500,modifyTarget:h,min:m,max:p,restDelta:g=.5,restSpeed:v}){const y=n[0],w={done:!1,value:y},C=K=>m!==void 0&&K<m||p!==void 0&&K>p,P=K=>m===void 0?p:p===void 0||Math.abs(m-K)<Math.abs(p-K)?m:p;let S=s*r;const T=y+S,M=h===void 0?T:h(T);M!==T&&(S=M-y);const L=K=>-S*Math.exp(-K/a),D=K=>M+L(K),B=K=>{const re=L(K),he=D(K);w.done=Math.abs(re)<=g,w.value=w.done?M:he};let F,Y;const ne=K=>{C(w.value)&&(F=K,Y=Ta({keyframes:[w.value,P(w.value)],velocity:rg(D,K,w.value),damping:c,stiffness:u,restDelta:g,restSpeed:v}))};return ne(0),{calculatedDuration:null,next:K=>{let re=!1;return!Y&&F===void 0&&(re=!0,B(K),ne(K)),F!==void 0&&K>=F?Y.next(K-F):(!re&&B(K),w)}}}function Q1(n,r,s){const a=[],c=s||ln.mix||tg,u=n.length-1;for(let h=0;h<u;h++){let m=c(n[h],n[h+1]);if(r){const p=Array.isArray(r)?r[h]||Et:r;m=Ki(p,m)}a.push(m)}return a}function q1(n,r,{clamp:s=!0,ease:a,mixer:c}={}){const u=n.length;if(eu(u===r.length),u===1)return()=>r[0];if(u===2&&r[0]===r[1])return()=>r[1];const h=n[0]===n[1];n[0]>n[u-1]&&(n=[...n].reverse(),r=[...r].reverse());const m=Q1(r,a,c),p=m.length,g=v=>{if(h&&v<n[0])return r[0];let y=0;if(p>1)for(;y<n.length-2&&!(v<n[y+1]);y++);const w=Vi(n[y],n[y+1],v);return m[y](w)};return s?v=>g(Xt(n[0],n[u-1],v)):g}function X1(n,r){const s=n[n.length-1];for(let a=1;a<=r;a++){const c=Vi(0,r,a);n.push(Me(s,1,c))}}function J1(n){const r=[0];return X1(r,n.length-1),r}function Z1(n,r){return n.map(s=>s*r)}function ew(n,r){return n.map(()=>r||Hm).splice(0,n.length-1)}function zi({duration:n=300,keyframes:r,times:s,ease:a="easeInOut"}){const c=d1(a)?a.map(Hf):Hf(a),u={done:!1,value:r[0]},h=Z1(s&&s.length===r.length?s:J1(r),n),m=q1(h,r,{ease:Array.isArray(c)?c:ew(r,c)});return{calculatedDuration:n,next:p=>(u.value=m(p),u.done=p>=n,u)}}const tw=n=>n!==null;function cu(n,{repeat:r,repeatType:s="loop"},a,c=1){const u=n.filter(tw),m=c<0||r&&s!=="loop"&&r%2===1?0:u.length-1;return!m||a===void 0?u[m]:a}const nw={decay:yc,inertia:yc,tween:zi,keyframes:zi,spring:Ta};function ig(n){typeof n.type=="string"&&(n.type=nw[n.type])}class uu{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(r=>{this.resolve=r})}notifyFinished(){this.resolve()}then(r,s){return this.finished.then(r,s)}}const rw=n=>n/100;class du extends uu{constructor(r){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.stop=()=>{var a,c;const{motionValue:s}=this.options;s&&s.updatedAt!==at.now()&&this.tick(at.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(c=(a=this.options).onStop)==null||c.call(a))},this.options=r,this.initAnimation(),this.play(),r.autoplay===!1&&this.pause()}initAnimation(){const{options:r}=this;ig(r);const{type:s=zi,repeat:a=0,repeatDelay:c=0,repeatType:u,velocity:h=0}=r;let{keyframes:m}=r;const p=s||zi;p!==zi&&typeof m[0]!="number"&&(this.mixKeyframes=Ki(rw,tg(m[0],m[1])),m=[0,100]);const g=p({...r,keyframes:m});u==="mirror"&&(this.mirroredGenerator=p({...r,keyframes:[...m].reverse(),velocity:-h})),g.calculatedDuration===null&&(g.calculatedDuration=lu(g));const{calculatedDuration:v}=g;this.calculatedDuration=v,this.resolvedDuration=v+c,this.totalDuration=this.resolvedDuration*(a+1)-c,this.generator=g}updateTime(r){const s=Math.round(r-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=s}tick(r,s=!1){const{generator:a,totalDuration:c,mixKeyframes:u,mirroredGenerator:h,resolvedDuration:m,calculatedDuration:p}=this;if(this.startTime===null)return a.next(0);const{delay:g=0,keyframes:v,repeat:y,repeatType:w,repeatDelay:C,type:P,onUpdate:S,finalKeyframe:T}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,r):this.speed<0&&(this.startTime=Math.min(r-c/this.speed,this.startTime)),s?this.currentTime=r:this.updateTime(r);const M=this.currentTime-g*(this.playbackSpeed>=0?1:-1),L=this.playbackSpeed>=0?M<0:M>c;this.currentTime=Math.max(M,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=c);let D=this.currentTime,B=a;if(y){const K=Math.min(this.currentTime,c)/m;let re=Math.floor(K),he=K%1;!he&&K>=1&&(he=1),he===1&&re--,re=Math.min(re,y+1),!!(re%2)&&(w==="reverse"?(he=1-he,C&&(he-=C/m)):w==="mirror"&&(B=h)),D=Xt(0,1,he)*m}const F=L?{done:!1,value:v[0]}:B.next(D);u&&(F.value=u(F.value));let{done:Y}=F;!L&&p!==null&&(Y=this.playbackSpeed>=0?this.currentTime>=c:this.currentTime<=0);const ne=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&Y);return ne&&P!==yc&&(F.value=cu(v,this.options,T,this.speed)),S&&S(F.value),ne&&this.finish(),F}then(r,s){return this.finished.then(r,s)}get duration(){return Tt(this.calculatedDuration)}get iterationDuration(){const{delay:r=0}=this.options||{};return this.duration+Tt(r)}get time(){return Tt(this.currentTime)}set time(r){var s;r=Ft(r),this.currentTime=r,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=r:this.driver&&(this.startTime=this.driver.now()-r/this.playbackSpeed),(s=this.driver)==null||s.start(!1)}get speed(){return this.playbackSpeed}set speed(r){this.updateTime(at.now());const s=this.playbackSpeed!==r;this.playbackSpeed=r,s&&(this.time=Tt(this.currentTime))}play(){var c,u;if(this.isStopped)return;const{driver:r=O1,startTime:s}=this.options;this.driver||(this.driver=r(h=>this.tick(h))),(u=(c=this.options).onPlay)==null||u.call(c);const a=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=a):this.holdTime!==null?this.startTime=a-this.holdTime:this.startTime||(this.startTime=s??a),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(at.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var r,s;this.notifyFinished(),this.teardown(),this.state="finished",(s=(r=this.options).onComplete)==null||s.call(r)}cancel(){var r,s;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(s=(r=this.options).onCancel)==null||s.call(r)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(r){return this.startTime=0,this.tick(r,!0)}attachTimeline(r){var s;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(s=this.driver)==null||s.stop(),r.observe(this)}}function iw(n){for(let r=1;r<n.length;r++)n[r]??(n[r]=n[r-1])}const qn=n=>n*180/Math.PI,wc=n=>{const r=qn(Math.atan2(n[1],n[0]));return jc(r)},sw={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:wc,rotateZ:wc,skewX:n=>qn(Math.atan(n[1])),skewY:n=>qn(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},jc=n=>(n=n%360,n<0&&(n+=360),n),Xf=wc,Jf=n=>Math.sqrt(n[0]*n[0]+n[1]*n[1]),Zf=n=>Math.sqrt(n[4]*n[4]+n[5]*n[5]),aw={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Jf,scaleY:Zf,scale:n=>(Jf(n)+Zf(n))/2,rotateX:n=>jc(qn(Math.atan2(n[6],n[5]))),rotateY:n=>jc(qn(Math.atan2(-n[2],n[0]))),rotateZ:Xf,rotate:Xf,skewX:n=>qn(Math.atan(n[4])),skewY:n=>qn(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function kc(n){return n.includes("scale")?1:0}function bc(n,r){if(!n||n==="none")return kc(r);const s=n.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let a,c;if(s)a=aw,c=s;else{const m=n.match(/^matrix\(([-\d.e\s,]+)\)$/u);a=sw,c=m}if(!c)return kc(r);const u=a[r],h=c[1].split(",").map(lw);return typeof u=="function"?u(h):h[u]}const ow=(n,r)=>{const{transform:s="none"}=getComputedStyle(n);return bc(s,r)};function lw(n){return parseFloat(n.trim())}const Fr=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Or=new Set(Fr),ep=n=>n===Ir||n===q,cw=new Set(["x","y","z"]),uw=Fr.filter(n=>!cw.has(n));function dw(n){const r=[];return uw.forEach(s=>{const a=n.getValue(s);a!==void 0&&(r.push([s,a.get()]),a.set(s.startsWith("scale")?1:0))}),r}const Mn={width:({x:n},{paddingLeft:r="0",paddingRight:s="0"})=>n.max-n.min-parseFloat(r)-parseFloat(s),height:({y:n},{paddingTop:r="0",paddingBottom:s="0"})=>n.max-n.min-parseFloat(r)-parseFloat(s),top:(n,{top:r})=>parseFloat(r),left:(n,{left:r})=>parseFloat(r),bottom:({y:n},{top:r})=>parseFloat(r)+(n.max-n.min),right:({x:n},{left:r})=>parseFloat(r)+(n.max-n.min),x:(n,{transform:r})=>bc(r,"x"),y:(n,{transform:r})=>bc(r,"y")};Mn.translateX=Mn.x;Mn.translateY=Mn.y;const Xn=new Set;let Sc=!1,Nc=!1,Cc=!1;function sg(){if(Nc){const n=Array.from(Xn).filter(a=>a.needsMeasurement),r=new Set(n.map(a=>a.element)),s=new Map;r.forEach(a=>{const c=dw(a);c.length&&(s.set(a,c),a.render())}),n.forEach(a=>a.measureInitialState()),r.forEach(a=>{a.render();const c=s.get(a);c&&c.forEach(([u,h])=>{var m;(m=a.getValue(u))==null||m.set(h)})}),n.forEach(a=>a.measureEndState()),n.forEach(a=>{a.suspendedScrollY!==void 0&&window.scrollTo(0,a.suspendedScrollY)})}Nc=!1,Sc=!1,Xn.forEach(n=>n.complete(Cc)),Xn.clear()}function ag(){Xn.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(Nc=!0)})}function hw(){Cc=!0,ag(),sg(),Cc=!1}class hu{constructor(r,s,a,c,u,h=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...r],this.onComplete=s,this.name=a,this.motionValue=c,this.element=u,this.isAsync=h}scheduleResolve(){this.state="scheduled",this.isAsync?(Xn.add(this),Sc||(Sc=!0,be.read(ag),be.resolveKeyframes(sg))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:r,name:s,element:a,motionValue:c}=this;if(r[0]===null){const u=c==null?void 0:c.get(),h=r[r.length-1];if(u!==void 0)r[0]=u;else if(a&&s){const m=a.readValue(s,h);m!=null&&(r[0]=m)}r[0]===void 0&&(r[0]=h),c&&u===void 0&&c.set(r[0])}iw(r)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(r=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,r),Xn.delete(this)}cancel(){this.state==="scheduled"&&(Xn.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const fw=n=>n.startsWith("--");function pw(n,r,s){fw(r)?n.style.setProperty(r,s):n.style[r]=s}const mw={};function og(n,r){const s=Dm(n);return()=>mw[r]??s()}const gw=og(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),lg=og(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),Pi=([n,r,s,a])=>`cubic-bezier(${n}, ${r}, ${s}, ${a})`,tp={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Pi([0,.65,.55,1]),circOut:Pi([.55,0,1,.45]),backIn:Pi([.31,.01,.66,-.59]),backOut:Pi([.33,1.53,.69,.99])};function cg(n,r){if(n)return typeof n=="function"?lg()?ng(n,r):"ease-out":Wm(n)?Pi(n):Array.isArray(n)?n.map(s=>cg(s,r)||tp.easeOut):tp[n]}function vw(n,r,s,{delay:a=0,duration:c=300,repeat:u=0,repeatType:h="loop",ease:m="easeOut",times:p}={},g=void 0){const v={[r]:s};p&&(v.offset=p);const y=cg(m,c);Array.isArray(y)&&(v.easing=y);const w={delay:a,duration:c,easing:Array.isArray(y)?"linear":y,fill:"both",iterations:u+1,direction:h==="reverse"?"alternate":"normal"};return g&&(w.pseudoElement=g),n.animate(v,w)}function ug(n){return typeof n=="function"&&"applyToOptions"in n}function xw({type:n,...r}){return ug(n)&&lg()?n.applyToOptions(r):(r.duration??(r.duration=300),r.ease??(r.ease="easeOut"),r)}class dg extends uu{constructor(r){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!r)return;const{element:s,name:a,keyframes:c,pseudoElement:u,allowFlatten:h=!1,finalKeyframe:m,onComplete:p}=r;this.isPseudoElement=!!u,this.allowFlatten=h,this.options=r,eu(typeof r.type!="string");const g=xw(r);this.animation=vw(s,a,c,g,u),g.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!u){const v=cu(c,this.options,m,this.speed);this.updateMotionValue?this.updateMotionValue(v):pw(s,a,v),this.animation.cancel()}p==null||p(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var r,s;(s=(r=this.animation).finish)==null||s.call(r)}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:r}=this;r==="idle"||r==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var s,a,c;const r=(s=this.options)==null?void 0:s.element;!this.isPseudoElement&&(r!=null&&r.isConnected)&&((c=(a=this.animation).commitStyles)==null||c.call(a))}get duration(){var s,a;const r=((a=(s=this.animation.effect)==null?void 0:s.getComputedTiming)==null?void 0:a.call(s).duration)||0;return Tt(Number(r))}get iterationDuration(){const{delay:r=0}=this.options||{};return this.duration+Tt(r)}get time(){return Tt(Number(this.animation.currentTime)||0)}set time(r){this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=Ft(r)}get speed(){return this.animation.playbackRate}set speed(r){r<0&&(this.finishedTime=null),this.animation.playbackRate=r}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(r){this.manualStartTime=this.animation.startTime=r}attachTimeline({timeline:r,observe:s}){var a;return this.allowFlatten&&((a=this.animation.effect)==null||a.updateTiming({easing:"linear"})),this.animation.onfinish=null,r&&gw()?(this.animation.timeline=r,Et):s(this)}}const hg={anticipate:Um,backInOut:Om,circInOut:$m};function yw(n){return n in hg}function ww(n){typeof n.ease=="string"&&yw(n.ease)&&(n.ease=hg[n.ease])}const Zl=10;class jw extends dg{constructor(r){ww(r),ig(r),super(r),r.startTime!==void 0&&(this.startTime=r.startTime),this.options=r}updateMotionValue(r){const{motionValue:s,onUpdate:a,onComplete:c,element:u,...h}=this.options;if(!s)return;if(r!==void 0){s.set(r);return}const m=new du({...h,autoplay:!1}),p=Math.max(Zl,at.now()-this.startTime),g=Xt(0,Zl,p-Zl);s.setWithVelocity(m.sample(Math.max(0,p-g)).value,m.sample(p).value,g),m.stop()}}const np=(n,r)=>r==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(Ot.test(n)||n==="0")&&!n.startsWith("url("));function kw(n){const r=n[0];if(n.length===1)return!0;for(let s=0;s<n.length;s++)if(n[s]!==r)return!0}function bw(n,r,s,a){const c=n[0];if(c===null)return!1;if(r==="display"||r==="visibility")return!0;const u=n[n.length-1],h=np(c,r),m=np(u,r);return!h||!m?!1:kw(n)||(s==="spring"||ug(s))&&a}function Tc(n){n.duration=0,n.type="keyframes"}const Sw=new Set(["opacity","clipPath","filter","transform"]),Nw=Dm(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function Cw(n){var v;const{motionValue:r,name:s,repeatDelay:a,repeatType:c,damping:u,type:h}=n;if(!(((v=r==null?void 0:r.owner)==null?void 0:v.current)instanceof HTMLElement))return!1;const{onUpdate:p,transformTemplate:g}=r.owner.getProps();return Nw()&&s&&Sw.has(s)&&(s!=="transform"||!g)&&!p&&!a&&c!=="mirror"&&u!==0&&h!=="inertia"}const Tw=40;class Ew extends uu{constructor({autoplay:r=!0,delay:s=0,type:a="keyframes",repeat:c=0,repeatDelay:u=0,repeatType:h="loop",keyframes:m,name:p,motionValue:g,element:v,...y}){var P;super(),this.stop=()=>{var S,T;this._animation&&(this._animation.stop(),(S=this.stopTimeline)==null||S.call(this)),(T=this.keyframeResolver)==null||T.cancel()},this.createdAt=at.now();const w={autoplay:r,delay:s,type:a,repeat:c,repeatDelay:u,repeatType:h,name:p,motionValue:g,element:v,...y},C=(v==null?void 0:v.KeyframeResolver)||hu;this.keyframeResolver=new C(m,(S,T,M)=>this.onKeyframesResolved(S,T,w,!M),p,g,v),(P=this.keyframeResolver)==null||P.scheduleResolve()}onKeyframesResolved(r,s,a,c){var T,M;this.keyframeResolver=void 0;const{name:u,type:h,velocity:m,delay:p,isHandoff:g,onUpdate:v}=a;this.resolvedAt=at.now(),bw(r,u,h,m)||((ln.instantAnimations||!p)&&(v==null||v(cu(r,a,s))),r[0]=r[r.length-1],Tc(a),a.repeat=0);const w={startTime:c?this.resolvedAt?this.resolvedAt-this.createdAt>Tw?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:s,...a,keyframes:r},C=!g&&Cw(w),P=(M=(T=w.motionValue)==null?void 0:T.owner)==null?void 0:M.current,S=C?new jw({...w,element:P}):new du(w);S.finished.then(()=>{this.notifyFinished()}).catch(Et),this.pendingTimeline&&(this.stopTimeline=S.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=S}get finished(){return this._animation?this.animation.finished:this._finished}then(r,s){return this.finished.finally(r).then(()=>{})}get animation(){var r;return this._animation||((r=this.keyframeResolver)==null||r.resume(),hw()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(r){this.animation.time=r}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(r){this.animation.speed=r}get startTime(){return this.animation.startTime}attachTimeline(r){return this._animation?this.stopTimeline=this.animation.attachTimeline(r):this.pendingTimeline=r,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var r;this._animation&&this.animation.cancel(),(r=this.keyframeResolver)==null||r.cancel()}}function fg(n,r,s,a=0,c=1){const u=Array.from(n).sort((g,v)=>g.sortNodePosition(v)).indexOf(r),h=n.size,m=(h-1)*a;return typeof s=="function"?s(u,h):c===1?u*a:m-u*a}const Pw=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Rw(n){const r=Pw.exec(n);if(!r)return[,];const[,s,a,c]=r;return[`--${s??a}`,c]}function pg(n,r,s=1){const[a,c]=Rw(n);if(!a)return;const u=window.getComputedStyle(r).getPropertyValue(a);if(u){const h=u.trim();return Mm(h)?parseFloat(h):h}return iu(c)?pg(c,r,s+1):c}const Mw={type:"spring",stiffness:500,damping:25,restSpeed:10},Aw=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),zw={type:"keyframes",duration:.8},Dw={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Lw=(n,{keyframes:r})=>r.length>2?zw:Or.has(n)?n.startsWith("scale")?Aw(r[1]):Mw:Dw,_w=n=>n!==null;function Vw(n,{repeat:r,repeatType:s="loop"},a){const c=n.filter(_w),u=r&&s!=="loop"&&r%2===1?0:c.length-1;return c[u]}function mg(n,r){if(n!=null&&n.inherit&&r){const{inherit:s,...a}=n;return{...r,...a}}return n}function fu(n,r){const s=(n==null?void 0:n[r])??(n==null?void 0:n.default)??n;return s!==n?mg(s,n):s}function Iw({when:n,delay:r,delayChildren:s,staggerChildren:a,staggerDirection:c,repeat:u,repeatType:h,repeatDelay:m,from:p,elapsed:g,...v}){return!!Object.keys(v).length}const pu=(n,r,s,a={},c,u)=>h=>{const m=fu(a,n)||{},p=m.delay||a.delay||0;let{elapsed:g=0}=a;g=g-Ft(p);const v={keyframes:Array.isArray(s)?s:[null,s],ease:"easeOut",velocity:r.getVelocity(),...m,delay:-g,onUpdate:w=>{r.set(w),m.onUpdate&&m.onUpdate(w)},onComplete:()=>{h(),m.onComplete&&m.onComplete()},name:n,motionValue:r,element:u?void 0:c};Iw(m)||Object.assign(v,Lw(n,v)),v.duration&&(v.duration=Ft(v.duration)),v.repeatDelay&&(v.repeatDelay=Ft(v.repeatDelay)),v.from!==void 0&&(v.keyframes[0]=v.from);let y=!1;if((v.type===!1||v.duration===0&&!v.repeatDelay)&&(Tc(v),v.delay===0&&(y=!0)),(ln.instantAnimations||ln.skipAnimations||c!=null&&c.shouldSkipAnimations)&&(y=!0,Tc(v),v.delay=0),v.allowFlatten=!m.type&&!m.ease,y&&!u&&r.get()!==void 0){const w=Vw(v.keyframes,m);if(w!==void 0){be.update(()=>{v.onUpdate(w),v.onComplete()});return}}return m.isSync?new du(v):new Ew(v)};function rp(n){const r=[{},{}];return n==null||n.values.forEach((s,a)=>{r[0][a]=s.get(),r[1][a]=s.getVelocity()}),r}function mu(n,r,s,a){if(typeof r=="function"){const[c,u]=rp(a);r=r(s!==void 0?s:n.custom,c,u)}if(typeof r=="string"&&(r=n.variants&&n.variants[r]),typeof r=="function"){const[c,u]=rp(a);r=r(s!==void 0?s:n.custom,c,u)}return r}function Rr(n,r,s){const a=n.getProps();return mu(a,r,s!==void 0?s:a.custom,n)}const gg=new Set(["width","height","top","left","right","bottom",...Fr]),ip=30,Fw=n=>!isNaN(parseFloat(n));class Ow{constructor(r,s={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=a=>{var u;const c=at.now();if(this.updatedAt!==c&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(a),this.current!==this.prev&&((u=this.events.change)==null||u.notify(this.current),this.dependents))for(const h of this.dependents)h.dirty()},this.hasAnimated=!1,this.setCurrent(r),this.owner=s.owner}setCurrent(r){this.current=r,this.updatedAt=at.now(),this.canTrackVelocity===null&&r!==void 0&&(this.canTrackVelocity=Fw(this.current))}setPrevFrameValue(r=this.current){this.prevFrameValue=r,this.prevUpdatedAt=this.updatedAt}onChange(r){return this.on("change",r)}on(r,s){this.events[r]||(this.events[r]=new tu);const a=this.events[r].add(s);return r==="change"?()=>{a(),be.read(()=>{this.events.change.getSize()||this.stop()})}:a}clearListeners(){for(const r in this.events)this.events[r].clear()}attach(r,s){this.passiveEffect=r,this.stopPassiveEffect=s}set(r){this.passiveEffect?this.passiveEffect(r,this.updateAndNotify):this.updateAndNotify(r)}setWithVelocity(r,s,a){this.set(s),this.prev=void 0,this.prevFrameValue=r,this.prevUpdatedAt=this.updatedAt-a}jump(r,s=!0){this.updateAndNotify(r),this.prev=r,this.prevUpdatedAt=this.prevFrameValue=void 0,s&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var r;(r=this.events.change)==null||r.notify(this.current)}addDependent(r){this.dependents||(this.dependents=new Set),this.dependents.add(r)}removeDependent(r){this.dependents&&this.dependents.delete(r)}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const r=at.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||r-this.updatedAt>ip)return 0;const s=Math.min(this.updatedAt-this.prevUpdatedAt,ip);return Lm(parseFloat(this.current)-parseFloat(this.prevFrameValue),s)}start(r){return this.stop(),new Promise(s=>{this.hasAnimated=!0,this.animation=r(s),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var r,s;(r=this.dependents)==null||r.clear(),(s=this.events.destroy)==null||s.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Mr(n,r){return new Ow(n,r)}const Ec=n=>Array.isArray(n);function Uw(n,r,s){n.hasValue(r)?n.getValue(r).set(s):n.addValue(r,Mr(s))}function Bw(n){return Ec(n)?n[n.length-1]||0:n}function $w(n,r){const s=Rr(n,r);let{transitionEnd:a={},transition:c={},...u}=s||{};u={...u,...a};for(const h in u){const m=Bw(u[h]);Uw(n,h,m)}}const nt=n=>!!(n&&n.getVelocity);function Hw(n){return!!(nt(n)&&n.add)}function Pc(n,r){const s=n.getValue("willChange");if(Hw(s))return s.add(r);if(!s&&ln.WillChange){const a=new ln.WillChange("auto");n.addValue("willChange",a),a.add(r)}}function gu(n){return n.replace(/([A-Z])/g,r=>`-${r.toLowerCase()}`)}const Ww="framerAppearId",vg="data-"+gu(Ww);function xg(n){return n.props[vg]}function Kw({protectedKeys:n,needsAnimating:r},s){const a=n.hasOwnProperty(s)&&r[s]!==!0;return r[s]=!1,a}function yg(n,r,{delay:s=0,transitionOverride:a,type:c}={}){let{transition:u,transitionEnd:h,...m}=r;const p=n.getDefaultTransition();u=u?mg(u,p):p;const g=u==null?void 0:u.reduceMotion;a&&(u=a);const v=[],y=c&&n.animationState&&n.animationState.getState()[c];for(const w in m){const C=n.getValue(w,n.latestValues[w]??null),P=m[w];if(P===void 0||y&&Kw(y,w))continue;const S={delay:s,...fu(u||{},w)},T=C.get();if(T!==void 0&&!C.isAnimating&&!Array.isArray(P)&&P===T&&!S.velocity)continue;let M=!1;if(window.MotionHandoffAnimation){const B=xg(n);if(B){const F=window.MotionHandoffAnimation(B,w,be);F!==null&&(S.startTime=F,M=!0)}}Pc(n,w);const L=g??n.shouldReduceMotion;C.start(pu(w,C,P,L&&gg.has(w)?{type:!1}:S,n,M));const D=C.animation;D&&v.push(D)}if(h){const w=()=>be.update(()=>{h&&$w(n,h)});v.length?Promise.all(v).then(w):w()}return v}function Rc(n,r,s={}){var p;const a=Rr(n,r,s.type==="exit"?(p=n.presenceContext)==null?void 0:p.custom:void 0);let{transition:c=n.getDefaultTransition()||{}}=a||{};s.transitionOverride&&(c=s.transitionOverride);const u=a?()=>Promise.all(yg(n,a,s)):()=>Promise.resolve(),h=n.variantChildren&&n.variantChildren.size?(g=0)=>{const{delayChildren:v=0,staggerChildren:y,staggerDirection:w}=c;return Gw(n,r,g,v,y,w,s)}:()=>Promise.resolve(),{when:m}=c;if(m){const[g,v]=m==="beforeChildren"?[u,h]:[h,u];return g().then(()=>v())}else return Promise.all([u(),h(s.delay)])}function Gw(n,r,s=0,a=0,c=0,u=1,h){const m=[];for(const p of n.variantChildren)p.notify("AnimationStart",r),m.push(Rc(p,r,{...h,delay:s+(typeof a=="function"?0:a)+fg(n.variantChildren,p,a,c,u)}).then(()=>p.notify("AnimationComplete",r)));return Promise.all(m)}function Yw(n,r,s={}){n.notify("AnimationStart",r);let a;if(Array.isArray(r)){const c=r.map(u=>Rc(n,u,s));a=Promise.all(c)}else if(typeof r=="string")a=Rc(n,r,s);else{const c=typeof r=="function"?Rr(n,r,s.custom):r;a=Promise.all(yg(n,c,s))}return a.then(()=>{n.notify("AnimationComplete",r)})}const Qw={test:n=>n==="auto",parse:n=>n},wg=n=>r=>r.test(n),jg=[Ir,q,qt,Pn,S1,b1,Qw],sp=n=>jg.find(wg(n));function qw(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||zm(n):!0}const Xw=new Set(["brightness","contrast","saturate","opacity"]);function Jw(n){const[r,s]=n.slice(0,-1).split("(");if(r==="drop-shadow")return n;const[a]=s.match(su)||[];if(!a)return n;const c=s.replace(a,"");let u=Xw.has(r)?1:0;return a!==s&&(u*=100),r+"("+u+c+")"}const Zw=/\b([a-z-]*)\(.*?\)/gu,Mc={...Ot,getAnimatableNone:n=>{const r=n.match(Zw);return r?r.map(Jw).join(" "):n}},Ac={...Ot,getAnimatableNone:n=>{const r=Ot.parse(n);return Ot.createTransformer(n)(r.map(a=>typeof a=="number"?0:typeof a=="object"?{...a,alpha:1}:a))}},ap={...Ir,transform:Math.round},e2={rotate:Pn,rotateX:Pn,rotateY:Pn,rotateZ:Pn,scale:ua,scaleX:ua,scaleY:ua,scaleZ:ua,skew:Pn,skewX:Pn,skewY:Pn,distance:q,translateX:q,translateY:q,translateZ:q,x:q,y:q,z:q,perspective:q,transformPerspective:q,opacity:Ii,originX:Kf,originY:Kf,originZ:q},vu={borderWidth:q,borderTopWidth:q,borderRightWidth:q,borderBottomWidth:q,borderLeftWidth:q,borderRadius:q,borderTopLeftRadius:q,borderTopRightRadius:q,borderBottomRightRadius:q,borderBottomLeftRadius:q,width:q,maxWidth:q,height:q,maxHeight:q,top:q,right:q,bottom:q,left:q,inset:q,insetBlock:q,insetBlockStart:q,insetBlockEnd:q,insetInline:q,insetInlineStart:q,insetInlineEnd:q,padding:q,paddingTop:q,paddingRight:q,paddingBottom:q,paddingLeft:q,paddingBlock:q,paddingBlockStart:q,paddingBlockEnd:q,paddingInline:q,paddingInlineStart:q,paddingInlineEnd:q,margin:q,marginTop:q,marginRight:q,marginBottom:q,marginLeft:q,marginBlock:q,marginBlockStart:q,marginBlockEnd:q,marginInline:q,marginInlineStart:q,marginInlineEnd:q,fontSize:q,backgroundPositionX:q,backgroundPositionY:q,...e2,zIndex:ap,fillOpacity:Ii,strokeOpacity:Ii,numOctaves:ap},t2={...vu,color:Fe,backgroundColor:Fe,outlineColor:Fe,fill:Fe,stroke:Fe,borderColor:Fe,borderTopColor:Fe,borderRightColor:Fe,borderBottomColor:Fe,borderLeftColor:Fe,filter:Mc,WebkitFilter:Mc,mask:Ac,WebkitMask:Ac},kg=n=>t2[n],n2=new Set([Mc,Ac]);function bg(n,r){let s=kg(n);return n2.has(s)||(s=Ot),s.getAnimatableNone?s.getAnimatableNone(r):void 0}const r2=new Set(["auto","none","0"]);function i2(n,r,s){let a=0,c;for(;a<n.length&&!c;){const u=n[a];typeof u=="string"&&!r2.has(u)&&Fi(u).values.length&&(c=n[a]),a++}if(c&&s)for(const u of r)n[u]=bg(s,c)}class s2 extends hu{constructor(r,s,a,c,u){super(r,s,a,c,u,!0)}readKeyframes(){const{unresolvedKeyframes:r,element:s,name:a}=this;if(!s||!s.current)return;super.readKeyframes();for(let v=0;v<r.length;v++){let y=r[v];if(typeof y=="string"&&(y=y.trim(),iu(y))){const w=pg(y,s.current);w!==void 0&&(r[v]=w),v===r.length-1&&(this.finalKeyframe=y)}}if(this.resolveNoneKeyframes(),!gg.has(a)||r.length!==2)return;const[c,u]=r,h=sp(c),m=sp(u),p=Wf(c),g=Wf(u);if(p!==g&&Mn[a]){this.needsMeasurement=!0;return}if(h!==m)if(ep(h)&&ep(m))for(let v=0;v<r.length;v++){const y=r[v];typeof y=="string"&&(r[v]=parseFloat(y))}else Mn[a]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:r,name:s}=this,a=[];for(let c=0;c<r.length;c++)(r[c]===null||qw(r[c]))&&a.push(c);a.length&&i2(r,a,s)}measureInitialState(){const{element:r,unresolvedKeyframes:s,name:a}=this;if(!r||!r.current)return;a==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Mn[a](r.measureViewportBox(),window.getComputedStyle(r.current)),s[0]=this.measuredOrigin;const c=s[s.length-1];c!==void 0&&r.getValue(a,c).jump(c,!1)}measureEndState(){var m;const{element:r,name:s,unresolvedKeyframes:a}=this;if(!r||!r.current)return;const c=r.getValue(s);c&&c.jump(this.measuredOrigin,!1);const u=a.length-1,h=a[u];a[u]=Mn[s](r.measureViewportBox(),window.getComputedStyle(r.current)),h!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=h),(m=this.removedTransforms)!=null&&m.length&&this.removedTransforms.forEach(([p,g])=>{r.getValue(p).set(g)}),this.resolveNoneKeyframes()}}const a2=new Set(["opacity","clipPath","filter","transform"]);function Sg(n,r,s){if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){let a=document;const c=(s==null?void 0:s[n])??a.querySelectorAll(n);return c?Array.from(c):[]}return Array.from(n).filter(a=>a!=null)}const Ng=(n,r)=>r&&typeof n=="number"?r.transform(n):n;function zc(n){return Am(n)&&"offsetHeight"in n}const{schedule:xu}=Km(queueMicrotask,!1),It={x:!1,y:!1};function Cg(){return It.x||It.y}function o2(n){return n==="x"||n==="y"?It[n]?null:(It[n]=!0,()=>{It[n]=!1}):It.x||It.y?null:(It.x=It.y=!0,()=>{It.x=It.y=!1})}function Tg(n,r){const s=Sg(n),a=new AbortController,c={passive:!0,...r,signal:a.signal};return[s,c,()=>a.abort()]}function l2(n){return!(n.pointerType==="touch"||Cg())}function c2(n,r,s={}){const[a,c,u]=Tg(n,s);return a.forEach(h=>{let m=!1,p=!1,g;const v=()=>{h.removeEventListener("pointerleave",P)},y=T=>{g&&(g(T),g=void 0),v()},w=T=>{m=!1,window.removeEventListener("pointerup",w),window.removeEventListener("pointercancel",w),p&&(p=!1,y(T))},C=()=>{m=!0,window.addEventListener("pointerup",w,c),window.addEventListener("pointercancel",w,c)},P=T=>{if(T.pointerType!=="touch"){if(m){p=!0;return}y(T)}},S=T=>{if(!l2(T))return;p=!1;const M=r(h,T);typeof M=="function"&&(g=M,h.addEventListener("pointerleave",P,c))};h.addEventListener("pointerenter",S,c),h.addEventListener("pointerdown",C,c)}),u}const Eg=(n,r)=>r?n===r?!0:Eg(n,r.parentElement):!1,yu=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1,u2=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function d2(n){return u2.has(n.tagName)||n.isContentEditable===!0}const h2=new Set(["INPUT","SELECT","TEXTAREA"]);function f2(n){return h2.has(n.tagName)||n.isContentEditable===!0}const va=new WeakSet;function op(n){return r=>{r.key==="Enter"&&n(r)}}function ec(n,r){n.dispatchEvent(new PointerEvent("pointer"+r,{isPrimary:!0,bubbles:!0}))}const p2=(n,r)=>{const s=n.currentTarget;if(!s)return;const a=op(()=>{if(va.has(s))return;ec(s,"down");const c=op(()=>{ec(s,"up")}),u=()=>ec(s,"cancel");s.addEventListener("keyup",c,r),s.addEventListener("blur",u,r)});s.addEventListener("keydown",a,r),s.addEventListener("blur",()=>s.removeEventListener("keydown",a),r)};function lp(n){return yu(n)&&!Cg()}const cp=new WeakSet;function m2(n,r,s={}){const[a,c,u]=Tg(n,s),h=m=>{const p=m.currentTarget;if(!lp(m)||cp.has(m))return;va.add(p),s.stopPropagation&&cp.add(m);const g=r(p,m),v=(C,P)=>{window.removeEventListener("pointerup",y),window.removeEventListener("pointercancel",w),va.has(p)&&va.delete(p),lp(C)&&typeof g=="function"&&g(C,{success:P})},y=C=>{v(C,p===window||p===document||s.useGlobalTarget||Eg(p,C.target))},w=C=>{v(C,!1)};window.addEventListener("pointerup",y,c),window.addEventListener("pointercancel",w,c)};return a.forEach(m=>{(s.useGlobalTarget?window:m).addEventListener("pointerdown",h,c),zc(m)&&(m.addEventListener("focus",g=>p2(g,c)),!d2(m)&&!m.hasAttribute("tabindex")&&(m.tabIndex=0))}),u}function wu(n){return Am(n)&&"ownerSVGElement"in n}const xa=new WeakMap;let Rn;const Pg=(n,r,s)=>(a,c)=>c&&c[0]?c[0][n+"Size"]:wu(a)&&"getBBox"in a?a.getBBox()[r]:a[s],g2=Pg("inline","width","offsetWidth"),v2=Pg("block","height","offsetHeight");function x2({target:n,borderBoxSize:r}){var s;(s=xa.get(n))==null||s.forEach(a=>{a(n,{get width(){return g2(n,r)},get height(){return v2(n,r)}})})}function y2(n){n.forEach(x2)}function w2(){typeof ResizeObserver>"u"||(Rn=new ResizeObserver(y2))}function j2(n,r){Rn||w2();const s=Sg(n);return s.forEach(a=>{let c=xa.get(a);c||(c=new Set,xa.set(a,c)),c.add(r),Rn==null||Rn.observe(a)}),()=>{s.forEach(a=>{const c=xa.get(a);c==null||c.delete(r),c!=null&&c.size||Rn==null||Rn.unobserve(a)})}}const ya=new Set;let Nr;function k2(){Nr=()=>{const n={get width(){return window.innerWidth},get height(){return window.innerHeight}};ya.forEach(r=>r(n))},window.addEventListener("resize",Nr)}function b2(n){return ya.add(n),Nr||k2(),()=>{ya.delete(n),!ya.size&&typeof Nr=="function"&&(window.removeEventListener("resize",Nr),Nr=void 0)}}function up(n,r){return typeof n=="function"?b2(n):j2(n,r)}function S2(n){return wu(n)&&n.tagName==="svg"}const N2=[...jg,Fe,Ot],C2=n=>N2.find(wg(n)),dp=()=>({translate:0,scale:1,origin:0,originPoint:0}),Cr=()=>({x:dp(),y:dp()}),hp=()=>({min:0,max:0}),Be=()=>({x:hp(),y:hp()}),T2=new WeakMap;function Ua(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}function Oi(n){return typeof n=="string"||Array.isArray(n)}const ju=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],ku=["initial",...ju];function Ba(n){return Ua(n.animate)||ku.some(r=>Oi(n[r]))}function Rg(n){return!!(Ba(n)||n.variants)}function E2(n,r,s){for(const a in r){const c=r[a],u=s[a];if(nt(c))n.addValue(a,c);else if(nt(u))n.addValue(a,Mr(c,{owner:n}));else if(u!==c)if(n.hasValue(a)){const h=n.getValue(a);h.liveStyle===!0?h.jump(c):h.hasAnimated||h.set(c)}else{const h=n.getStaticValue(a);n.addValue(a,Mr(h!==void 0?h:c,{owner:n}))}}for(const a in s)r[a]===void 0&&n.removeValue(a);return r}const Dc={current:null},Mg={current:!1},P2=typeof window<"u";function R2(){if(Mg.current=!0,!!P2)if(window.matchMedia){const n=window.matchMedia("(prefers-reduced-motion)"),r=()=>Dc.current=n.matches;n.addEventListener("change",r),r()}else Dc.current=!1}const fp=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let Ea={};function Ag(n){Ea=n}function M2(){return Ea}class A2{scrapeMotionValuesFromProps(r,s,a){return{}}constructor({parent:r,props:s,presenceContext:a,reducedMotionConfig:c,skipAnimations:u,blockInitialAnimation:h,visualState:m},p={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=hu,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const C=at.now();this.renderScheduledAt<C&&(this.renderScheduledAt=C,be.render(this.render,!1,!0))};const{latestValues:g,renderState:v}=m;this.latestValues=g,this.baseTarget={...g},this.initialValues=s.initial?{...g}:{},this.renderState=v,this.parent=r,this.props=s,this.presenceContext=a,this.depth=r?r.depth+1:0,this.reducedMotionConfig=c,this.skipAnimationsConfig=u,this.options=p,this.blockInitialAnimation=!!h,this.isControllingVariants=Ba(s),this.isVariantNode=Rg(s),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(r&&r.current);const{willChange:y,...w}=this.scrapeMotionValuesFromProps(s,{},this);for(const C in w){const P=w[C];g[C]!==void 0&&nt(P)&&P.set(g[C])}}mount(r){var s,a;if(this.hasBeenMounted)for(const c in this.initialValues)(s=this.values.get(c))==null||s.jump(this.initialValues[c]),this.latestValues[c]=this.initialValues[c];this.current=r,T2.set(r,this),this.projection&&!this.projection.instance&&this.projection.mount(r),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((c,u)=>this.bindToMotionValue(u,c)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(Mg.current||R2(),this.shouldReduceMotion=Dc.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(a=this.parent)==null||a.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var r;this.projection&&this.projection.unmount(),An(this.notifyUpdate),An(this.render),this.valueSubscriptions.forEach(s=>s()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),(r=this.parent)==null||r.removeChild(this);for(const s in this.events)this.events[s].clear();for(const s in this.features){const a=this.features[s];a&&(a.unmount(),a.isMounted=!1)}this.current=null}addChild(r){this.children.add(r),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(r)}removeChild(r){this.children.delete(r),this.enteringChildren&&this.enteringChildren.delete(r)}bindToMotionValue(r,s){if(this.valueSubscriptions.has(r)&&this.valueSubscriptions.get(r)(),s.accelerate&&a2.has(r)&&this.current instanceof HTMLElement){const{factory:h,keyframes:m,times:p,ease:g,duration:v}=s.accelerate,y=new dg({element:this.current,name:r,keyframes:m,times:p,ease:g,duration:Ft(v)}),w=h(y);this.valueSubscriptions.set(r,()=>{w(),y.cancel()});return}const a=Or.has(r);a&&this.onBindTransform&&this.onBindTransform();const c=s.on("change",h=>{this.latestValues[r]=h,this.props.onUpdate&&be.preRender(this.notifyUpdate),a&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let u;typeof window<"u"&&window.MotionCheckAppearSync&&(u=window.MotionCheckAppearSync(this,r,s)),this.valueSubscriptions.set(r,()=>{c(),u&&u(),s.owner&&s.stop()})}sortNodePosition(r){return!this.current||!this.sortInstanceNodePosition||this.type!==r.type?0:this.sortInstanceNodePosition(this.current,r.current)}updateFeatures(){let r="animation";for(r in Ea){const s=Ea[r];if(!s)continue;const{isEnabled:a,Feature:c}=s;if(!this.features[r]&&c&&a(this.props)&&(this.features[r]=new c(this)),this.features[r]){const u=this.features[r];u.isMounted?u.update():(u.mount(),u.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Be()}getStaticValue(r){return this.latestValues[r]}setStaticValue(r,s){this.latestValues[r]=s}update(r,s){(r.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=r,this.prevPresenceContext=this.presenceContext,this.presenceContext=s;for(let a=0;a<fp.length;a++){const c=fp[a];this.propEventSubscriptions[c]&&(this.propEventSubscriptions[c](),delete this.propEventSubscriptions[c]);const u="on"+c,h=r[u];h&&(this.propEventSubscriptions[c]=this.on(c,h))}this.prevMotionValues=E2(this,this.scrapeMotionValuesFromProps(r,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(r){return this.props.variants?this.props.variants[r]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(r){const s=this.getClosestVariantNode();if(s)return s.variantChildren&&s.variantChildren.add(r),()=>s.variantChildren.delete(r)}addValue(r,s){const a=this.values.get(r);s!==a&&(a&&this.removeValue(r),this.bindToMotionValue(r,s),this.values.set(r,s),this.latestValues[r]=s.get())}removeValue(r){this.values.delete(r);const s=this.valueSubscriptions.get(r);s&&(s(),this.valueSubscriptions.delete(r)),delete this.latestValues[r],this.removeValueFromRenderState(r,this.renderState)}hasValue(r){return this.values.has(r)}getValue(r,s){if(this.props.values&&this.props.values[r])return this.props.values[r];let a=this.values.get(r);return a===void 0&&s!==void 0&&(a=Mr(s===null?void 0:s,{owner:this}),this.addValue(r,a)),a}readValue(r,s){let a=this.latestValues[r]!==void 0||!this.current?this.latestValues[r]:this.getBaseTargetFromProps(this.props,r)??this.readValueFromInstance(this.current,r,this.options);return a!=null&&(typeof a=="string"&&(Mm(a)||zm(a))?a=parseFloat(a):!C2(a)&&Ot.test(s)&&(a=bg(r,s)),this.setBaseTarget(r,nt(a)?a.get():a)),nt(a)?a.get():a}setBaseTarget(r,s){this.baseTarget[r]=s}getBaseTarget(r){var u;const{initial:s}=this.props;let a;if(typeof s=="string"||typeof s=="object"){const h=mu(this.props,s,(u=this.presenceContext)==null?void 0:u.custom);h&&(a=h[r])}if(s&&a!==void 0)return a;const c=this.getBaseTargetFromProps(this.props,r);return c!==void 0&&!nt(c)?c:this.initialValues[r]!==void 0&&a===void 0?void 0:this.baseTarget[r]}on(r,s){return this.events[r]||(this.events[r]=new tu),this.events[r].add(s)}notify(r,...s){this.events[r]&&this.events[r].notify(...s)}scheduleRenderMicrotask(){xu.render(this.render)}}class zg extends A2{constructor(){super(...arguments),this.KeyframeResolver=s2}sortInstanceNodePosition(r,s){return r.compareDocumentPosition(s)&2?1:-1}getBaseTargetFromProps(r,s){const a=r.style;return a?a[s]:void 0}removeValueFromRenderState(r,{vars:s,style:a}){delete s[r],delete a[r]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:r}=this.props;nt(r)&&(this.childSubscription=r.on("change",s=>{this.current&&(this.current.textContent=`${s}`)}))}}class zn{constructor(r){this.isMounted=!1,this.node=r}update(){}}function Dg({top:n,left:r,right:s,bottom:a}){return{x:{min:r,max:s},y:{min:n,max:a}}}function z2({x:n,y:r}){return{top:r.min,right:n.max,bottom:r.max,left:n.min}}function D2(n,r){if(!r)return n;const s=r({x:n.left,y:n.top}),a=r({x:n.right,y:n.bottom});return{top:s.y,left:s.x,bottom:a.y,right:a.x}}function tc(n){return n===void 0||n===1}function Lc({scale:n,scaleX:r,scaleY:s}){return!tc(n)||!tc(r)||!tc(s)}function Yn(n){return Lc(n)||Lg(n)||n.z||n.rotate||n.rotateX||n.rotateY||n.skewX||n.skewY}function Lg(n){return pp(n.x)||pp(n.y)}function pp(n){return n&&n!=="0%"}function Pa(n,r,s){const a=n-s,c=r*a;return s+c}function mp(n,r,s,a,c){return c!==void 0&&(n=Pa(n,c,a)),Pa(n,s,a)+r}function _c(n,r=0,s=1,a,c){n.min=mp(n.min,r,s,a,c),n.max=mp(n.max,r,s,a,c)}function _g(n,{x:r,y:s}){_c(n.x,r.translate,r.scale,r.originPoint),_c(n.y,s.translate,s.scale,s.originPoint)}const gp=.999999999999,vp=1.0000000000001;function L2(n,r,s,a=!1){const c=s.length;if(!c)return;r.x=r.y=1;let u,h;for(let m=0;m<c;m++){u=s[m],h=u.projectionDelta;const{visualElement:p}=u.options;p&&p.props.style&&p.props.style.display==="contents"||(a&&u.options.layoutScroll&&u.scroll&&u!==u.root&&Er(n,{x:-u.scroll.offset.x,y:-u.scroll.offset.y}),h&&(r.x*=h.x.scale,r.y*=h.y.scale,_g(n,h)),a&&Yn(u.latestValues)&&Er(n,u.latestValues))}r.x<vp&&r.x>gp&&(r.x=1),r.y<vp&&r.y>gp&&(r.y=1)}function Tr(n,r){n.min=n.min+r,n.max=n.max+r}function xp(n,r,s,a,c=.5){const u=Me(n.min,n.max,c);_c(n,r,s,u,a)}function Er(n,r){xp(n.x,r.x,r.scaleX,r.scale,r.originX),xp(n.y,r.y,r.scaleY,r.scale,r.originY)}function Vg(n,r){return Dg(D2(n.getBoundingClientRect(),r))}function _2(n,r,s){const a=Vg(n,s),{scroll:c}=r;return c&&(Tr(a.x,c.offset.x),Tr(a.y,c.offset.y)),a}const V2={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},I2=Fr.length;function F2(n,r,s){let a="",c=!0;for(let u=0;u<I2;u++){const h=Fr[u],m=n[h];if(m===void 0)continue;let p=!0;if(typeof m=="number")p=m===(h.startsWith("scale")?1:0);else{const g=parseFloat(m);p=h.startsWith("scale")?g===1:g===0}if(!p||s){const g=Ng(m,vu[h]);if(!p){c=!1;const v=V2[h]||h;a+=`${v}(${g}) `}s&&(r[h]=g)}}return a=a.trim(),s?a=s(r,c?"":a):c&&(a="none"),a}function bu(n,r,s){const{style:a,vars:c,transformOrigin:u}=n;let h=!1,m=!1;for(const p in r){const g=r[p];if(Or.has(p)){h=!0;continue}else if(Ym(p)){c[p]=g;continue}else{const v=Ng(g,vu[p]);p.startsWith("origin")?(m=!0,u[p]=v):a[p]=v}}if(r.transform||(h||s?a.transform=F2(r,n.transform,s):a.transform&&(a.transform="none")),m){const{originX:p="50%",originY:g="50%",originZ:v=0}=u;a.transformOrigin=`${p} ${g} ${v}`}}function Ig(n,{style:r,vars:s},a,c){const u=n.style;let h;for(h in r)u[h]=r[h];c==null||c.applyProjectionStyles(u,a);for(h in s)u.setProperty(h,s[h])}function yp(n,r){return r.max===r.min?0:n/(r.max-r.min)*100}const Ei={correct:(n,r)=>{if(!r.target)return n;if(typeof n=="string")if(q.test(n))n=parseFloat(n);else return n;const s=yp(n,r.target.x),a=yp(n,r.target.y);return`${s}% ${a}%`}},O2={correct:(n,{treeScale:r,projectionDelta:s})=>{const a=n,c=Ot.parse(n);if(c.length>5)return a;const u=Ot.createTransformer(n),h=typeof c[0]!="number"?1:0,m=s.x.scale*r.x,p=s.y.scale*r.y;c[0+h]/=m,c[1+h]/=p;const g=Me(m,p,.5);return typeof c[2+h]=="number"&&(c[2+h]/=g),typeof c[3+h]=="number"&&(c[3+h]/=g),u(c)}},Vc={borderRadius:{...Ei,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:Ei,borderTopRightRadius:Ei,borderBottomLeftRadius:Ei,borderBottomRightRadius:Ei,boxShadow:O2};function Fg(n,{layout:r,layoutId:s}){return Or.has(n)||n.startsWith("origin")||(r||s!==void 0)&&(!!Vc[n]||n==="opacity")}function Su(n,r,s){var h;const a=n.style,c=r==null?void 0:r.style,u={};if(!a)return u;for(const m in a)(nt(a[m])||c&&nt(c[m])||Fg(m,n)||((h=s==null?void 0:s.getValue(m))==null?void 0:h.liveStyle)!==void 0)&&(u[m]=a[m]);return u}function U2(n){return window.getComputedStyle(n)}class B2 extends zg{constructor(){super(...arguments),this.type="html",this.renderInstance=Ig}readValueFromInstance(r,s){var a;if(Or.has(s))return(a=this.projection)!=null&&a.isProjecting?kc(s):ow(r,s);{const c=U2(r),u=(Ym(s)?c.getPropertyValue(s):c[s])||0;return typeof u=="string"?u.trim():u}}measureInstanceViewportBox(r,{transformPagePoint:s}){return Vg(r,s)}build(r,s,a){bu(r,s,a.transformTemplate)}scrapeMotionValuesFromProps(r,s,a){return Su(r,s,a)}}const $2={offset:"stroke-dashoffset",array:"stroke-dasharray"},H2={offset:"strokeDashoffset",array:"strokeDasharray"};function W2(n,r,s=1,a=0,c=!0){n.pathLength=1;const u=c?$2:H2;n[u.offset]=`${-a}`,n[u.array]=`${r} ${s}`}const K2=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function Og(n,{attrX:r,attrY:s,attrScale:a,pathLength:c,pathSpacing:u=1,pathOffset:h=0,...m},p,g,v){if(bu(n,m,g),p){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};const{attrs:y,style:w}=n;y.transform&&(w.transform=y.transform,delete y.transform),(w.transform||y.transformOrigin)&&(w.transformOrigin=y.transformOrigin??"50% 50%",delete y.transformOrigin),w.transform&&(w.transformBox=(v==null?void 0:v.transformBox)??"fill-box",delete y.transformBox);for(const C of K2)y[C]!==void 0&&(w[C]=y[C],delete y[C]);r!==void 0&&(y.x=r),s!==void 0&&(y.y=s),a!==void 0&&(y.scale=a),c!==void 0&&W2(y,c,u,h,!1)}const Ug=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),Bg=n=>typeof n=="string"&&n.toLowerCase()==="svg";function G2(n,r,s,a){Ig(n,r,void 0,a);for(const c in r.attrs)n.setAttribute(Ug.has(c)?c:gu(c),r.attrs[c])}function $g(n,r,s){const a=Su(n,r,s);for(const c in n)if(nt(n[c])||nt(r[c])){const u=Fr.indexOf(c)!==-1?"attr"+c.charAt(0).toUpperCase()+c.substring(1):c;a[u]=n[c]}return a}class Y2 extends zg{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=Be}getBaseTargetFromProps(r,s){return r[s]}readValueFromInstance(r,s){if(Or.has(s)){const a=kg(s);return a&&a.default||0}return s=Ug.has(s)?s:gu(s),r.getAttribute(s)}scrapeMotionValuesFromProps(r,s,a){return $g(r,s,a)}build(r,s,a){Og(r,s,this.isSVGTag,a.transformTemplate,a.style)}renderInstance(r,s,a,c){G2(r,s,a,c)}mount(r){this.isSVGTag=Bg(r.tagName),super.mount(r)}}const Q2=ku.length;function Hg(n){if(!n)return;if(!n.isControllingVariants){const s=n.parent?Hg(n.parent)||{}:{};return n.props.initial!==void 0&&(s.initial=n.props.initial),s}const r={};for(let s=0;s<Q2;s++){const a=ku[s],c=n.props[a];(Oi(c)||c===!1)&&(r[a]=c)}return r}function Wg(n,r){if(!Array.isArray(r))return!1;const s=r.length;if(s!==n.length)return!1;for(let a=0;a<s;a++)if(r[a]!==n[a])return!1;return!0}const q2=[...ju].reverse(),X2=ju.length;function J2(n){return r=>Promise.all(r.map(({animation:s,options:a})=>Yw(n,s,a)))}function Z2(n){let r=J2(n),s=wp(),a=!0;const c=p=>(g,v)=>{var w;const y=Rr(n,v,p==="exit"?(w=n.presenceContext)==null?void 0:w.custom:void 0);if(y){const{transition:C,transitionEnd:P,...S}=y;g={...g,...S,...P}}return g};function u(p){r=p(n)}function h(p){const{props:g}=n,v=Hg(n.parent)||{},y=[],w=new Set;let C={},P=1/0;for(let T=0;T<X2;T++){const M=q2[T],L=s[M],D=g[M]!==void 0?g[M]:v[M],B=Oi(D),F=M===p?L.isActive:null;F===!1&&(P=T);let Y=D===v[M]&&D!==g[M]&&B;if(Y&&a&&n.manuallyAnimateOnMount&&(Y=!1),L.protectedKeys={...C},!L.isActive&&F===null||!D&&!L.prevProp||Ua(D)||typeof D=="boolean")continue;if(M==="exit"&&L.isActive&&F!==!0){L.prevResolvedValues&&(C={...C,...L.prevResolvedValues});continue}const ne=ej(L.prevProp,D);let K=ne||M===p&&L.isActive&&!Y&&B||T>P&&B,re=!1;const he=Array.isArray(D)?D:[D];let xe=he.reduce(c(M),{});F===!1&&(xe={});const{prevResolvedValues:pe={}}=L,Ve={...pe,...xe},Ke=le=>{K=!0,w.has(le)&&(re=!0,w.delete(le)),L.needsAnimating[le]=!0;const $=n.getValue(le);$&&($.liveStyle=!1)};for(const le in Ve){const $=xe[le],Z=pe[le];if(C.hasOwnProperty(le))continue;let H=!1;Ec($)&&Ec(Z)?H=!Wg($,Z):H=$!==Z,H?$!=null?Ke(le):w.add(le):$!==void 0&&w.has(le)?Ke(le):L.protectedKeys[le]=!0}L.prevProp=D,L.prevResolvedValues=xe,L.isActive&&(C={...C,...xe}),a&&n.blockInitialAnimation&&(K=!1);const Ae=Y&&ne;K&&(!Ae||re)&&y.push(...he.map(le=>{const $={type:M};if(typeof le=="string"&&a&&!Ae&&n.manuallyAnimateOnMount&&n.parent){const{parent:Z}=n,H=Rr(Z,le);if(Z.enteringChildren&&H){const{delayChildren:E}=H.transition||{};$.delay=fg(Z.enteringChildren,n,E)}}return{animation:le,options:$}}))}if(w.size){const T={};if(typeof g.initial!="boolean"){const M=Rr(n,Array.isArray(g.initial)?g.initial[0]:g.initial);M&&M.transition&&(T.transition=M.transition)}w.forEach(M=>{const L=n.getBaseTarget(M),D=n.getValue(M);D&&(D.liveStyle=!0),T[M]=L??null}),y.push({animation:T})}let S=!!y.length;return a&&(g.initial===!1||g.initial===g.animate)&&!n.manuallyAnimateOnMount&&(S=!1),a=!1,S?r(y):Promise.resolve()}function m(p,g){var y;if(s[p].isActive===g)return Promise.resolve();(y=n.variantChildren)==null||y.forEach(w=>{var C;return(C=w.animationState)==null?void 0:C.setActive(p,g)}),s[p].isActive=g;const v=h(p);for(const w in s)s[w].protectedKeys={};return v}return{animateChanges:h,setActive:m,setAnimateFunction:u,getState:()=>s,reset:()=>{s=wp()}}}function ej(n,r){return typeof r=="string"?r!==n:Array.isArray(r)?!Wg(r,n):!1}function Gn(n=!1){return{isActive:n,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function wp(){return{animate:Gn(!0),whileInView:Gn(),whileHover:Gn(),whileTap:Gn(),whileDrag:Gn(),whileFocus:Gn(),exit:Gn()}}function jp(n,r){n.min=r.min,n.max=r.max}function Vt(n,r){jp(n.x,r.x),jp(n.y,r.y)}function kp(n,r){n.translate=r.translate,n.scale=r.scale,n.originPoint=r.originPoint,n.origin=r.origin}const Kg=1e-4,tj=1-Kg,nj=1+Kg,Gg=.01,rj=0-Gg,ij=0+Gg;function ot(n){return n.max-n.min}function sj(n,r,s){return Math.abs(n-r)<=s}function bp(n,r,s,a=.5){n.origin=a,n.originPoint=Me(r.min,r.max,n.origin),n.scale=ot(s)/ot(r),n.translate=Me(s.min,s.max,n.origin)-n.originPoint,(n.scale>=tj&&n.scale<=nj||isNaN(n.scale))&&(n.scale=1),(n.translate>=rj&&n.translate<=ij||isNaN(n.translate))&&(n.translate=0)}function Di(n,r,s,a){bp(n.x,r.x,s.x,a?a.originX:void 0),bp(n.y,r.y,s.y,a?a.originY:void 0)}function Sp(n,r,s){n.min=s.min+r.min,n.max=n.min+ot(r)}function aj(n,r,s){Sp(n.x,r.x,s.x),Sp(n.y,r.y,s.y)}function Np(n,r,s){n.min=r.min-s.min,n.max=n.min+ot(r)}function Ra(n,r,s){Np(n.x,r.x,s.x),Np(n.y,r.y,s.y)}function Cp(n,r,s,a,c){return n-=r,n=Pa(n,1/s,a),c!==void 0&&(n=Pa(n,1/c,a)),n}function oj(n,r=0,s=1,a=.5,c,u=n,h=n){if(qt.test(r)&&(r=parseFloat(r),r=Me(h.min,h.max,r/100)-h.min),typeof r!="number")return;let m=Me(u.min,u.max,a);n===u&&(m-=r),n.min=Cp(n.min,r,s,m,c),n.max=Cp(n.max,r,s,m,c)}function Tp(n,r,[s,a,c],u,h){oj(n,r[s],r[a],r[c],r.scale,u,h)}const lj=["x","scaleX","originX"],cj=["y","scaleY","originY"];function Ep(n,r,s,a){Tp(n.x,r,lj,s?s.x:void 0,a?a.x:void 0),Tp(n.y,r,cj,s?s.y:void 0,a?a.y:void 0)}function Pp(n){return n.translate===0&&n.scale===1}function Yg(n){return Pp(n.x)&&Pp(n.y)}function Rp(n,r){return n.min===r.min&&n.max===r.max}function uj(n,r){return Rp(n.x,r.x)&&Rp(n.y,r.y)}function Mp(n,r){return Math.round(n.min)===Math.round(r.min)&&Math.round(n.max)===Math.round(r.max)}function Qg(n,r){return Mp(n.x,r.x)&&Mp(n.y,r.y)}function Ap(n){return ot(n.x)/ot(n.y)}function zp(n,r){return n.translate===r.translate&&n.scale===r.scale&&n.originPoint===r.originPoint}function Yt(n){return[n("x"),n("y")]}function dj(n,r,s){let a="";const c=n.x.translate/r.x,u=n.y.translate/r.y,h=(s==null?void 0:s.z)||0;if((c||u||h)&&(a=`translate3d(${c}px, ${u}px, ${h}px) `),(r.x!==1||r.y!==1)&&(a+=`scale(${1/r.x}, ${1/r.y}) `),s){const{transformPerspective:g,rotate:v,rotateX:y,rotateY:w,skewX:C,skewY:P}=s;g&&(a=`perspective(${g}px) ${a}`),v&&(a+=`rotate(${v}deg) `),y&&(a+=`rotateX(${y}deg) `),w&&(a+=`rotateY(${w}deg) `),C&&(a+=`skewX(${C}deg) `),P&&(a+=`skewY(${P}deg) `)}const m=n.x.scale*r.x,p=n.y.scale*r.y;return(m!==1||p!==1)&&(a+=`scale(${m}, ${p})`),a||"none"}const qg=["TopLeft","TopRight","BottomLeft","BottomRight"],hj=qg.length,Dp=n=>typeof n=="string"?parseFloat(n):n,Lp=n=>typeof n=="number"||q.test(n);function fj(n,r,s,a,c,u){c?(n.opacity=Me(0,s.opacity??1,pj(a)),n.opacityExit=Me(r.opacity??1,0,mj(a))):u&&(n.opacity=Me(r.opacity??1,s.opacity??1,a));for(let h=0;h<hj;h++){const m=`border${qg[h]}Radius`;let p=_p(r,m),g=_p(s,m);if(p===void 0&&g===void 0)continue;p||(p=0),g||(g=0),p===0||g===0||Lp(p)===Lp(g)?(n[m]=Math.max(Me(Dp(p),Dp(g),a),0),(qt.test(g)||qt.test(p))&&(n[m]+="%")):n[m]=g}(r.rotate||s.rotate)&&(n.rotate=Me(r.rotate||0,s.rotate||0,a))}function _p(n,r){return n[r]!==void 0?n[r]:n.borderRadius}const pj=Xg(0,.5,Bm),mj=Xg(.5,.95,Et);function Xg(n,r,s){return a=>a<n?0:a>r?1:s(Vi(n,r,a))}function gj(n,r,s){const a=nt(n)?n:Mr(n);return a.start(pu("",a,r,s)),a.animation}function Ui(n,r,s,a={passive:!0}){return n.addEventListener(r,s,a),()=>n.removeEventListener(r,s)}const vj=(n,r)=>n.depth-r.depth;class xj{constructor(){this.children=[],this.isDirty=!1}add(r){Zc(this.children,r),this.isDirty=!0}remove(r){Sa(this.children,r),this.isDirty=!0}forEach(r){this.isDirty&&this.children.sort(vj),this.isDirty=!1,this.children.forEach(r)}}function yj(n,r){const s=at.now(),a=({timestamp:c})=>{const u=c-s;u>=r&&(An(a),n(u-r))};return be.setup(a,!0),()=>An(a)}function wa(n){return nt(n)?n.get():n}class wj{constructor(){this.members=[]}add(r){Zc(this.members,r);for(let s=this.members.length-1;s>=0;s--){const a=this.members[s];if(a===r||a===this.lead||a===this.prevLead)continue;const c=a.instance;c&&c.isConnected===!1&&a.isPresent!==!1&&!a.snapshot&&Sa(this.members,a)}r.scheduleRender()}remove(r){if(Sa(this.members,r),r===this.prevLead&&(this.prevLead=void 0),r===this.lead){const s=this.members[this.members.length-1];s&&this.promote(s)}}relegate(r){const s=this.members.findIndex(c=>r===c);if(s===0)return!1;let a;for(let c=s;c>=0;c--){const u=this.members[c],h=u.instance;if(u.isPresent!==!1&&(!h||h.isConnected!==!1)){a=u;break}}return a?(this.promote(a),!0):!1}promote(r,s){const a=this.lead;if(r!==a&&(this.prevLead=a,this.lead=r,r.show(),a)){a.instance&&a.scheduleRender(),r.scheduleRender();const c=a.options.layoutDependency,u=r.options.layoutDependency;if(!(c!==void 0&&u!==void 0&&c===u)){const p=a.instance;p&&p.isConnected===!1&&!a.snapshot||(r.resumeFrom=a,s&&(r.resumeFrom.preserveOpacity=!0),a.snapshot&&(r.snapshot=a.snapshot,r.snapshot.latestValues=a.animationValues||a.latestValues),r.root&&r.root.isUpdating&&(r.isLayoutDirty=!0))}const{crossfade:m}=r.options;m===!1&&a.hide()}}exitAnimationComplete(){this.members.forEach(r=>{const{options:s,resumingFrom:a}=r;s.onExitComplete&&s.onExitComplete(),a&&a.options.onExitComplete&&a.options.onExitComplete()})}scheduleRender(){this.members.forEach(r=>{r.instance&&r.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}const ja={hasAnimatedSinceResize:!0,hasEverUpdated:!1},nc=["","X","Y","Z"],jj=1e3;let kj=0;function rc(n,r,s,a){const{latestValues:c}=r;c[n]&&(s[n]=c[n],r.setStaticValue(n,0),a&&(a[n]=0))}function Jg(n){if(n.hasCheckedOptimisedAppear=!0,n.root===n)return;const{visualElement:r}=n.options;if(!r)return;const s=xg(r);if(window.MotionHasOptimisedAnimation(s,"transform")){const{layout:c,layoutId:u}=n.options;window.MotionCancelOptimisedAnimation(s,"transform",be,!(c||u))}const{parent:a}=n;a&&!a.hasCheckedOptimisedAppear&&Jg(a)}function Zg({attachResizeListener:n,defaultParent:r,measureScroll:s,checkIsScrollRoot:a,resetTransform:c}){return class{constructor(h={},m=r==null?void 0:r()){this.id=kj++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(Nj),this.nodes.forEach(Pj),this.nodes.forEach(Rj),this.nodes.forEach(Cj)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=h,this.root=m?m.root||m:this,this.path=m?[...m.path,m]:[],this.parent=m,this.depth=m?m.depth+1:0;for(let p=0;p<this.path.length;p++)this.path[p].shouldResetTransform=!0;this.root===this&&(this.nodes=new xj)}addEventListener(h,m){return this.eventHandlers.has(h)||this.eventHandlers.set(h,new tu),this.eventHandlers.get(h).add(m)}notifyListeners(h,...m){const p=this.eventHandlers.get(h);p&&p.notify(...m)}hasListeners(h){return this.eventHandlers.has(h)}mount(h){if(this.instance)return;this.isSVG=wu(h)&&!S2(h),this.instance=h;const{layoutId:m,layout:p,visualElement:g}=this.options;if(g&&!g.current&&g.mount(h),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(p||m)&&(this.isLayoutDirty=!0),n){let v,y=0;const w=()=>this.root.updateBlockedByResize=!1;be.read(()=>{y=window.innerWidth}),n(h,()=>{const C=window.innerWidth;C!==y&&(y=C,this.root.updateBlockedByResize=!0,v&&v(),v=yj(w,250),ja.hasAnimatedSinceResize&&(ja.hasAnimatedSinceResize=!1,this.nodes.forEach(Fp)))})}m&&this.root.registerSharedNode(m,this),this.options.animate!==!1&&g&&(m||p)&&this.addEventListener("didUpdate",({delta:v,hasLayoutChanged:y,hasRelativeLayoutChanged:w,layout:C})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const P=this.options.transition||g.getDefaultTransition()||Lj,{onLayoutAnimationStart:S,onLayoutAnimationComplete:T}=g.getProps(),M=!this.targetLayout||!Qg(this.targetLayout,C),L=!y&&w;if(this.options.layoutRoot||this.resumeFrom||L||y&&(M||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const D={...fu(P,"layout"),onPlay:S,onComplete:T};(g.shouldReduceMotion||this.options.layoutRoot)&&(D.delay=0,D.type=!1),this.startAnimation(D),this.setAnimationOrigin(v,L)}else y||Fp(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=C})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const h=this.getStack();h&&h.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),An(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(Mj),this.animationId++)}getTransformTemplate(){const{visualElement:h}=this.options;return h&&h.getProps().transformTemplate}willUpdate(h=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&Jg(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let v=0;v<this.path.length;v++){const y=this.path[v];y.shouldResetTransform=!0,y.updateScroll("snapshot"),y.options.layoutRoot&&y.willUpdate(!1)}const{layoutId:m,layout:p}=this.options;if(m===void 0&&!p)return;const g=this.getTransformTemplate();this.prevTransformTemplateValue=g?g(this.latestValues,""):void 0,this.updateSnapshot(),h&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(Vp);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(Ip);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(Ej),this.nodes.forEach(bj),this.nodes.forEach(Sj)):this.nodes.forEach(Ip),this.clearAllSnapshots();const m=at.now();Qe.delta=Xt(0,1e3/60,m-Qe.timestamp),Qe.timestamp=m,Qe.isProcessing=!0,Yl.update.process(Qe),Yl.preRender.process(Qe),Yl.render.process(Qe),Qe.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,xu.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(Tj),this.sharedNodes.forEach(Aj)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,be.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){be.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!ot(this.snapshot.measuredBox.x)&&!ot(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let p=0;p<this.path.length;p++)this.path[p].updateScroll();const h=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected=Be(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:m}=this.options;m&&m.notify("LayoutMeasure",this.layout.layoutBox,h?h.layoutBox:void 0)}updateScroll(h="measure"){let m=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===h&&(m=!1),m&&this.instance){const p=a(this.instance);this.scroll={animationId:this.root.animationId,phase:h,isRoot:p,offset:s(this.instance),wasRoot:this.scroll?this.scroll.isRoot:p}}}resetTransform(){if(!c)return;const h=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,m=this.projectionDelta&&!Yg(this.projectionDelta),p=this.getTransformTemplate(),g=p?p(this.latestValues,""):void 0,v=g!==this.prevTransformTemplateValue;h&&this.instance&&(m||Yn(this.latestValues)||v)&&(c(this.instance,g),this.shouldResetTransform=!1,this.scheduleRender())}measure(h=!0){const m=this.measurePageBox();let p=this.removeElementScroll(m);return h&&(p=this.removeTransform(p)),_j(p),{animationId:this.root.animationId,measuredBox:m,layoutBox:p,latestValues:{},source:this.id}}measurePageBox(){var g;const{visualElement:h}=this.options;if(!h)return Be();const m=h.measureViewportBox();if(!(((g=this.scroll)==null?void 0:g.wasRoot)||this.path.some(Vj))){const{scroll:v}=this.root;v&&(Tr(m.x,v.offset.x),Tr(m.y,v.offset.y))}return m}removeElementScroll(h){var p;const m=Be();if(Vt(m,h),(p=this.scroll)!=null&&p.wasRoot)return m;for(let g=0;g<this.path.length;g++){const v=this.path[g],{scroll:y,options:w}=v;v!==this.root&&y&&w.layoutScroll&&(y.wasRoot&&Vt(m,h),Tr(m.x,y.offset.x),Tr(m.y,y.offset.y))}return m}applyTransform(h,m=!1){const p=Be();Vt(p,h);for(let g=0;g<this.path.length;g++){const v=this.path[g];!m&&v.options.layoutScroll&&v.scroll&&v!==v.root&&Er(p,{x:-v.scroll.offset.x,y:-v.scroll.offset.y}),Yn(v.latestValues)&&Er(p,v.latestValues)}return Yn(this.latestValues)&&Er(p,this.latestValues),p}removeTransform(h){const m=Be();Vt(m,h);for(let p=0;p<this.path.length;p++){const g=this.path[p];if(!g.instance||!Yn(g.latestValues))continue;Lc(g.latestValues)&&g.updateSnapshot();const v=Be(),y=g.measurePageBox();Vt(v,y),Ep(m,g.latestValues,g.snapshot?g.snapshot.layoutBox:void 0,v)}return Yn(this.latestValues)&&Ep(m,this.latestValues),m}setTargetDelta(h){this.targetDelta=h,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(h){this.options={...this.options,...h,crossfade:h.crossfade!==void 0?h.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Qe.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(h=!1){var C;const m=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=m.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=m.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=m.isSharedProjectionDirty);const p=!!this.resumingFrom||this!==m;if(!(h||p&&this.isSharedProjectionDirty||this.isProjectionDirty||(C=this.parent)!=null&&C.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:v,layoutId:y}=this.options;if(!this.layout||!(v||y))return;this.resolvedRelativeTargetAt=Qe.timestamp;const w=this.getClosestProjectingParent();w&&this.linkedParentVersion!==w.layoutVersion&&!w.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(w&&w.layout?this.createRelativeTarget(w,this.layout.layoutBox,w.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=Be(),this.targetWithTransforms=Be()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),aj(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):Vt(this.target,this.layout.layoutBox),_g(this.target,this.targetDelta)):Vt(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,w&&!!w.resumingFrom==!!this.resumingFrom&&!w.options.layoutScroll&&w.target&&this.animationProgress!==1?this.createRelativeTarget(w,this.target,w.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||Lc(this.parent.latestValues)||Lg(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(h,m,p){this.relativeParent=h,this.linkedParentVersion=h.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Be(),this.relativeTargetOrigin=Be(),Ra(this.relativeTargetOrigin,m,p),Vt(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){var P;const h=this.getLead(),m=!!this.resumingFrom||this!==h;let p=!0;if((this.isProjectionDirty||(P=this.parent)!=null&&P.isProjectionDirty)&&(p=!1),m&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(p=!1),this.resolvedRelativeTargetAt===Qe.timestamp&&(p=!1),p)return;const{layout:g,layoutId:v}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(g||v))return;Vt(this.layoutCorrected,this.layout.layoutBox);const y=this.treeScale.x,w=this.treeScale.y;L2(this.layoutCorrected,this.treeScale,this.path,m),h.layout&&!h.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(h.target=h.layout.layoutBox,h.targetWithTransforms=Be());const{target:C}=h;if(!C){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(kp(this.prevProjectionDelta.x,this.projectionDelta.x),kp(this.prevProjectionDelta.y,this.projectionDelta.y)),Di(this.projectionDelta,this.layoutCorrected,C,this.latestValues),(this.treeScale.x!==y||this.treeScale.y!==w||!zp(this.projectionDelta.x,this.prevProjectionDelta.x)||!zp(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",C))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(h=!0){var m;if((m=this.options.visualElement)==null||m.scheduleRender(),h){const p=this.getStack();p&&p.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=Cr(),this.projectionDelta=Cr(),this.projectionDeltaWithTransform=Cr()}setAnimationOrigin(h,m=!1){const p=this.snapshot,g=p?p.latestValues:{},v={...this.latestValues},y=Cr();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!m;const w=Be(),C=p?p.source:void 0,P=this.layout?this.layout.source:void 0,S=C!==P,T=this.getStack(),M=!T||T.members.length<=1,L=!!(S&&!M&&this.options.crossfade===!0&&!this.path.some(Dj));this.animationProgress=0;let D;this.mixTargetDelta=B=>{const F=B/1e3;Op(y.x,h.x,F),Op(y.y,h.y,F),this.setTargetDelta(y),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Ra(w,this.layout.layoutBox,this.relativeParent.layout.layoutBox),zj(this.relativeTarget,this.relativeTargetOrigin,w,F),D&&uj(this.relativeTarget,D)&&(this.isProjectionDirty=!1),D||(D=Be()),Vt(D,this.relativeTarget)),S&&(this.animationValues=v,fj(v,g,this.latestValues,F,L,M)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=F},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(h){var m,p,g;this.notifyListeners("animationStart"),(m=this.currentAnimation)==null||m.stop(),(g=(p=this.resumingFrom)==null?void 0:p.currentAnimation)==null||g.stop(),this.pendingAnimation&&(An(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=be.update(()=>{ja.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=Mr(0)),this.motionValue.jump(0,!1),this.currentAnimation=gj(this.motionValue,[0,1e3],{...h,velocity:0,isSync:!0,onUpdate:v=>{this.mixTargetDelta(v),h.onUpdate&&h.onUpdate(v)},onStop:()=>{},onComplete:()=>{h.onComplete&&h.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const h=this.getStack();h&&h.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(jj),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const h=this.getLead();let{targetWithTransforms:m,target:p,layout:g,latestValues:v}=h;if(!(!m||!p||!g)){if(this!==h&&this.layout&&g&&ev(this.options.animationType,this.layout.layoutBox,g.layoutBox)){p=this.target||Be();const y=ot(this.layout.layoutBox.x);p.x.min=h.target.x.min,p.x.max=p.x.min+y;const w=ot(this.layout.layoutBox.y);p.y.min=h.target.y.min,p.y.max=p.y.min+w}Vt(m,p),Er(m,v),Di(this.projectionDeltaWithTransform,this.layoutCorrected,m,v)}}registerSharedNode(h,m){this.sharedNodes.has(h)||this.sharedNodes.set(h,new wj),this.sharedNodes.get(h).add(m);const g=m.options.initialPromotionConfig;m.promote({transition:g?g.transition:void 0,preserveFollowOpacity:g&&g.shouldPreserveFollowOpacity?g.shouldPreserveFollowOpacity(m):void 0})}isLead(){const h=this.getStack();return h?h.lead===this:!0}getLead(){var m;const{layoutId:h}=this.options;return h?((m=this.getStack())==null?void 0:m.lead)||this:this}getPrevLead(){var m;const{layoutId:h}=this.options;return h?(m=this.getStack())==null?void 0:m.prevLead:void 0}getStack(){const{layoutId:h}=this.options;if(h)return this.root.sharedNodes.get(h)}promote({needsReset:h,transition:m,preserveFollowOpacity:p}={}){const g=this.getStack();g&&g.promote(this,p),h&&(this.projectionDelta=void 0,this.needsReset=!0),m&&this.setOptions({transition:m})}relegate(){const h=this.getStack();return h?h.relegate(this):!1}resetSkewAndRotation(){const{visualElement:h}=this.options;if(!h)return;let m=!1;const{latestValues:p}=h;if((p.z||p.rotate||p.rotateX||p.rotateY||p.rotateZ||p.skewX||p.skewY)&&(m=!0),!m)return;const g={};p.z&&rc("z",h,g,this.animationValues);for(let v=0;v<nc.length;v++)rc(`rotate${nc[v]}`,h,g,this.animationValues),rc(`skew${nc[v]}`,h,g,this.animationValues);h.render();for(const v in g)h.setStaticValue(v,g[v]),this.animationValues&&(this.animationValues[v]=g[v]);h.scheduleRender()}applyProjectionStyles(h,m){if(!this.instance||this.isSVG)return;if(!this.isVisible){h.visibility="hidden";return}const p=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,h.visibility="",h.opacity="",h.pointerEvents=wa(m==null?void 0:m.pointerEvents)||"",h.transform=p?p(this.latestValues,""):"none";return}const g=this.getLead();if(!this.projectionDelta||!this.layout||!g.target){this.options.layoutId&&(h.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,h.pointerEvents=wa(m==null?void 0:m.pointerEvents)||""),this.hasProjected&&!Yn(this.latestValues)&&(h.transform=p?p({},""):"none",this.hasProjected=!1);return}h.visibility="";const v=g.animationValues||g.latestValues;this.applyTransformsToTarget();let y=dj(this.projectionDeltaWithTransform,this.treeScale,v);p&&(y=p(v,y)),h.transform=y;const{x:w,y:C}=this.projectionDelta;h.transformOrigin=`${w.origin*100}% ${C.origin*100}% 0`,g.animationValues?h.opacity=g===this?v.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:v.opacityExit:h.opacity=g===this?v.opacity!==void 0?v.opacity:"":v.opacityExit!==void 0?v.opacityExit:0;for(const P in Vc){if(v[P]===void 0)continue;const{correct:S,applyTo:T,isCSSVariable:M}=Vc[P],L=y==="none"?v[P]:S(v[P],g);if(T){const D=T.length;for(let B=0;B<D;B++)h[T[B]]=L}else M?this.options.visualElement.renderState.vars[P]=L:h[P]=L}this.options.layoutId&&(h.pointerEvents=g===this?wa(m==null?void 0:m.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(h=>{var m;return(m=h.currentAnimation)==null?void 0:m.stop()}),this.root.nodes.forEach(Vp),this.root.sharedNodes.clear()}}}function bj(n){n.updateLayout()}function Sj(n){var s;const r=((s=n.resumeFrom)==null?void 0:s.snapshot)||n.snapshot;if(n.isLead()&&n.layout&&r&&n.hasListeners("didUpdate")){const{layoutBox:a,measuredBox:c}=n.layout,{animationType:u}=n.options,h=r.source!==n.layout.source;u==="size"?Yt(y=>{const w=h?r.measuredBox[y]:r.layoutBox[y],C=ot(w);w.min=a[y].min,w.max=w.min+C}):ev(u,r.layoutBox,a)&&Yt(y=>{const w=h?r.measuredBox[y]:r.layoutBox[y],C=ot(a[y]);w.max=w.min+C,n.relativeTarget&&!n.currentAnimation&&(n.isProjectionDirty=!0,n.relativeTarget[y].max=n.relativeTarget[y].min+C)});const m=Cr();Di(m,a,r.layoutBox);const p=Cr();h?Di(p,n.applyTransform(c,!0),r.measuredBox):Di(p,a,r.layoutBox);const g=!Yg(m);let v=!1;if(!n.resumeFrom){const y=n.getClosestProjectingParent();if(y&&!y.resumeFrom){const{snapshot:w,layout:C}=y;if(w&&C){const P=Be();Ra(P,r.layoutBox,w.layoutBox);const S=Be();Ra(S,a,C.layoutBox),Qg(P,S)||(v=!0),y.options.layoutRoot&&(n.relativeTarget=S,n.relativeTargetOrigin=P,n.relativeParent=y)}}}n.notifyListeners("didUpdate",{layout:a,snapshot:r,delta:p,layoutDelta:m,hasLayoutChanged:g,hasRelativeLayoutChanged:v})}else if(n.isLead()){const{onExitComplete:a}=n.options;a&&a()}n.options.transition=void 0}function Nj(n){n.parent&&(n.isProjecting()||(n.isProjectionDirty=n.parent.isProjectionDirty),n.isSharedProjectionDirty||(n.isSharedProjectionDirty=!!(n.isProjectionDirty||n.parent.isProjectionDirty||n.parent.isSharedProjectionDirty)),n.isTransformDirty||(n.isTransformDirty=n.parent.isTransformDirty))}function Cj(n){n.isProjectionDirty=n.isSharedProjectionDirty=n.isTransformDirty=!1}function Tj(n){n.clearSnapshot()}function Vp(n){n.clearMeasurements()}function Ip(n){n.isLayoutDirty=!1}function Ej(n){const{visualElement:r}=n.options;r&&r.getProps().onBeforeLayoutMeasure&&r.notify("BeforeLayoutMeasure"),n.resetTransform()}function Fp(n){n.finishAnimation(),n.targetDelta=n.relativeTarget=n.target=void 0,n.isProjectionDirty=!0}function Pj(n){n.resolveTargetDelta()}function Rj(n){n.calcProjection()}function Mj(n){n.resetSkewAndRotation()}function Aj(n){n.removeLeadSnapshot()}function Op(n,r,s){n.translate=Me(r.translate,0,s),n.scale=Me(r.scale,1,s),n.origin=r.origin,n.originPoint=r.originPoint}function Up(n,r,s,a){n.min=Me(r.min,s.min,a),n.max=Me(r.max,s.max,a)}function zj(n,r,s,a){Up(n.x,r.x,s.x,a),Up(n.y,r.y,s.y,a)}function Dj(n){return n.animationValues&&n.animationValues.opacityExit!==void 0}const Lj={duration:.45,ease:[.4,0,.1,1]},Bp=n=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(n),$p=Bp("applewebkit/")&&!Bp("chrome/")?Math.round:Et;function Hp(n){n.min=$p(n.min),n.max=$p(n.max)}function _j(n){Hp(n.x),Hp(n.y)}function ev(n,r,s){return n==="position"||n==="preserve-aspect"&&!sj(Ap(r),Ap(s),.2)}function Vj(n){var r;return n!==n.root&&((r=n.scroll)==null?void 0:r.wasRoot)}const Ij=Zg({attachResizeListener:(n,r)=>Ui(n,"resize",r),measureScroll:()=>{var n,r;return{x:document.documentElement.scrollLeft||((n=document.body)==null?void 0:n.scrollLeft)||0,y:document.documentElement.scrollTop||((r=document.body)==null?void 0:r.scrollTop)||0}},checkIsScrollRoot:()=>!0}),ic={current:void 0},tv=Zg({measureScroll:n=>({x:n.scrollLeft,y:n.scrollTop}),defaultParent:()=>{if(!ic.current){const n=new Ij({});n.mount(window),n.setOptions({layoutScroll:!0}),ic.current=n}return ic.current},resetTransform:(n,r)=>{n.style.transform=r!==void 0?r:"none"},checkIsScrollRoot:n=>window.getComputedStyle(n).position==="fixed"}),Nu=k.createContext({transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"});function Wp(n,r){if(typeof n=="function")return n(r);n!=null&&(n.current=r)}function Fj(...n){return r=>{let s=!1;const a=n.map(c=>{const u=Wp(c,r);return!s&&typeof u=="function"&&(s=!0),u});if(s)return()=>{for(let c=0;c<a.length;c++){const u=a[c];typeof u=="function"?u():Wp(n[c],null)}}}}function Oj(...n){return k.useCallback(Fj(...n),n)}class Uj extends k.Component{getSnapshotBeforeUpdate(r){const s=this.props.childRef.current;if(s&&r.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const a=s.offsetParent,c=zc(a)&&a.offsetWidth||0,u=zc(a)&&a.offsetHeight||0,h=this.props.sizeRef.current;h.height=s.offsetHeight||0,h.width=s.offsetWidth||0,h.top=s.offsetTop,h.left=s.offsetLeft,h.right=c-h.width-h.left,h.bottom=u-h.height-h.top}return null}componentDidUpdate(){}render(){return this.props.children}}function Bj({children:n,isPresent:r,anchorX:s,anchorY:a,root:c,pop:u}){var w;const h=k.useId(),m=k.useRef(null),p=k.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0}),{nonce:g}=k.useContext(Nu),v=((w=n.props)==null?void 0:w.ref)??(n==null?void 0:n.ref),y=Oj(m,v);return k.useInsertionEffect(()=>{const{width:C,height:P,top:S,left:T,right:M,bottom:L}=p.current;if(r||u===!1||!m.current||!C||!P)return;const D=s==="left"?`left: ${T}`:`right: ${M}`,B=a==="bottom"?`bottom: ${L}`:`top: ${S}`;m.current.dataset.motionPopId=h;const F=document.createElement("style");g&&(F.nonce=g);const Y=c??document.head;return Y.appendChild(F),F.sheet&&F.sheet.insertRule(`
          [data-motion-pop-id="${h}"] {
            position: absolute !important;
            width: ${C}px !important;
            height: ${P}px !important;
            ${D}px !important;
            ${B}px !important;
          }
        `),()=>{Y.contains(F)&&Y.removeChild(F)}},[r]),l.jsx(Uj,{isPresent:r,childRef:m,sizeRef:p,pop:u,children:u===!1?n:k.cloneElement(n,{ref:y})})}const $j=({children:n,initial:r,isPresent:s,onExitComplete:a,custom:c,presenceAffectsLayout:u,mode:h,anchorX:m,anchorY:p,root:g})=>{const v=Jc(Hj),y=k.useId();let w=!0,C=k.useMemo(()=>(w=!1,{id:y,initial:r,isPresent:s,custom:c,onExitComplete:P=>{v.set(P,!0);for(const S of v.values())if(!S)return;a&&a()},register:P=>(v.set(P,!1),()=>v.delete(P))}),[s,v,a]);return u&&w&&(C={...C}),k.useMemo(()=>{v.forEach((P,S)=>v.set(S,!1))},[s]),k.useEffect(()=>{!s&&!v.size&&a&&a()},[s]),n=l.jsx(Bj,{pop:h==="popLayout",isPresent:s,anchorX:m,anchorY:p,root:g,children:n}),l.jsx(Oa.Provider,{value:C,children:n})};function Hj(){return new Map}function nv(n=!0){const r=k.useContext(Oa);if(r===null)return[!0,null];const{isPresent:s,onExitComplete:a,register:c}=r,u=k.useId();k.useEffect(()=>{if(n)return c(u)},[n]);const h=k.useCallback(()=>n&&a&&a(u),[u,a,n]);return!s&&a?[!1,h]:[!0]}const da=n=>n.key||"";function Kp(n){const r=[];return k.Children.forEach(n,s=>{k.isValidElement(s)&&r.push(s)}),r}const Ic=({children:n,custom:r,initial:s=!0,onExitComplete:a,presenceAffectsLayout:c=!0,mode:u="sync",propagate:h=!1,anchorX:m="left",anchorY:p="top",root:g})=>{const[v,y]=nv(h),w=k.useMemo(()=>Kp(n),[n]),C=h&&!v?[]:w.map(da),P=k.useRef(!0),S=k.useRef(w),T=Jc(()=>new Map),M=k.useRef(new Set),[L,D]=k.useState(w),[B,F]=k.useState(w);Rm(()=>{P.current=!1,S.current=w;for(let K=0;K<B.length;K++){const re=da(B[K]);C.includes(re)?(T.delete(re),M.current.delete(re)):T.get(re)!==!0&&T.set(re,!1)}},[B,C.length,C.join("-")]);const Y=[];if(w!==L){let K=[...w];for(let re=0;re<B.length;re++){const he=B[re],xe=da(he);C.includes(xe)||(K.splice(re,0,he),Y.push(he))}return u==="wait"&&Y.length&&(K=Y),F(Kp(K)),D(w),null}const{forceRender:ne}=k.useContext(Xc);return l.jsx(l.Fragment,{children:B.map(K=>{const re=da(K),he=h&&!v?!1:w===B||C.includes(re),xe=()=>{if(M.current.has(re))return;if(M.current.add(re),T.has(re))T.set(re,!0);else return;let pe=!0;T.forEach(Ve=>{Ve||(pe=!1)}),pe&&(ne==null||ne(),F(S.current),h&&(y==null||y()),a&&a())};return l.jsx($j,{isPresent:he,initial:!P.current||s?void 0:!1,custom:r,presenceAffectsLayout:c,mode:u,root:g,onExitComplete:he?void 0:xe,anchorX:m,anchorY:p,children:K},re)})})},rv=k.createContext({strict:!1}),Gp={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let Yp=!1;function Wj(){if(Yp)return;const n={};for(const r in Gp)n[r]={isEnabled:s=>Gp[r].some(a=>!!s[a])};Ag(n),Yp=!0}function iv(){return Wj(),M2()}function Kj(n){const r=iv();for(const s in n)r[s]={...r[s],...n[s]};Ag(r)}const Gj=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Ma(n){return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||Gj.has(n)}let sv=n=>!Ma(n);function Yj(n){typeof n=="function"&&(sv=r=>r.startsWith("on")?!Ma(r):n(r))}try{Yj(require("@emotion/is-prop-valid").default)}catch{}function Qj(n,r,s){const a={};for(const c in n)c==="values"&&typeof n.values=="object"||(sv(c)||s===!0&&Ma(c)||!r&&!Ma(c)||n.draggable&&c.startsWith("onDrag"))&&(a[c]=n[c]);return a}const $a=k.createContext({});function qj(n,r){if(Ba(n)){const{initial:s,animate:a}=n;return{initial:s===!1||Oi(s)?s:void 0,animate:Oi(a)?a:void 0}}return n.inherit!==!1?r:{}}function Xj(n){const{initial:r,animate:s}=qj(n,k.useContext($a));return k.useMemo(()=>({initial:r,animate:s}),[Qp(r),Qp(s)])}function Qp(n){return Array.isArray(n)?n.join(" "):n}const Cu=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function av(n,r,s){for(const a in r)!nt(r[a])&&!Fg(a,s)&&(n[a]=r[a])}function Jj({transformTemplate:n},r){return k.useMemo(()=>{const s=Cu();return bu(s,r,n),Object.assign({},s.vars,s.style)},[r])}function Zj(n,r){const s=n.style||{},a={};return av(a,s,n),Object.assign(a,Jj(n,r)),a}function ek(n,r){const s={},a=Zj(n,r);return n.drag&&n.dragListener!==!1&&(s.draggable=!1,a.userSelect=a.WebkitUserSelect=a.WebkitTouchCallout="none",a.touchAction=n.drag===!0?"none":`pan-${n.drag==="x"?"y":"x"}`),n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(s.tabIndex=0),s.style=a,s}const ov=()=>({...Cu(),attrs:{}});function tk(n,r,s,a){const c=k.useMemo(()=>{const u=ov();return Og(u,r,Bg(a),n.transformTemplate,n.style),{...u.attrs,style:{...u.style}}},[r]);if(n.style){const u={};av(u,n.style,n),c.style={...u,...c.style}}return c}const nk=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Tu(n){return typeof n!="string"||n.includes("-")?!1:!!(nk.indexOf(n)>-1||/[A-Z]/u.test(n))}function rk(n,r,s,{latestValues:a},c,u=!1,h){const p=(h??Tu(n)?tk:ek)(r,a,c,n),g=Qj(r,typeof n=="string",u),v=n!==k.Fragment?{...g,...p,ref:s}:{},{children:y}=r,w=k.useMemo(()=>nt(y)?y.get():y,[y]);return k.createElement(n,{...v,children:w})}function ik({scrapeMotionValuesFromProps:n,createRenderState:r},s,a,c){return{latestValues:sk(s,a,c,n),renderState:r()}}function sk(n,r,s,a){const c={},u=a(n,{});for(const w in u)c[w]=wa(u[w]);let{initial:h,animate:m}=n;const p=Ba(n),g=Rg(n);r&&g&&!p&&n.inherit!==!1&&(h===void 0&&(h=r.initial),m===void 0&&(m=r.animate));let v=s?s.initial===!1:!1;v=v||h===!1;const y=v?m:h;if(y&&typeof y!="boolean"&&!Ua(y)){const w=Array.isArray(y)?y:[y];for(let C=0;C<w.length;C++){const P=mu(n,w[C]);if(P){const{transitionEnd:S,transition:T,...M}=P;for(const L in M){let D=M[L];if(Array.isArray(D)){const B=v?D.length-1:0;D=D[B]}D!==null&&(c[L]=D)}for(const L in S)c[L]=S[L]}}}return c}const lv=n=>(r,s)=>{const a=k.useContext($a),c=k.useContext(Oa),u=()=>ik(n,r,a,c);return s?u():Jc(u)},ak=lv({scrapeMotionValuesFromProps:Su,createRenderState:Cu}),ok=lv({scrapeMotionValuesFromProps:$g,createRenderState:ov}),lk=Symbol.for("motionComponentSymbol");function ck(n,r,s){const a=k.useRef(s);k.useInsertionEffect(()=>{a.current=s});const c=k.useRef(null);return k.useCallback(u=>{var m;u&&((m=n.onMount)==null||m.call(n,u)),r&&(u?r.mount(u):r.unmount());const h=a.current;if(typeof h=="function")if(u){const p=h(u);typeof p=="function"&&(c.current=p)}else c.current?(c.current(),c.current=null):h(u);else h&&(h.current=u)},[r])}const cv=k.createContext({});function br(n){return n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"current")}function uk(n,r,s,a,c,u){var D,B;const{visualElement:h}=k.useContext($a),m=k.useContext(rv),p=k.useContext(Oa),g=k.useContext(Nu),v=g.reducedMotion,y=g.skipAnimations,w=k.useRef(null),C=k.useRef(!1);a=a||m.renderer,!w.current&&a&&(w.current=a(n,{visualState:r,parent:h,props:s,presenceContext:p,blockInitialAnimation:p?p.initial===!1:!1,reducedMotionConfig:v,skipAnimations:y,isSVG:u}),C.current&&w.current&&(w.current.manuallyAnimateOnMount=!0));const P=w.current,S=k.useContext(cv);P&&!P.projection&&c&&(P.type==="html"||P.type==="svg")&&dk(w.current,s,c,S);const T=k.useRef(!1);k.useInsertionEffect(()=>{P&&T.current&&P.update(s,p)});const M=s[vg],L=k.useRef(!!M&&!((D=window.MotionHandoffIsComplete)!=null&&D.call(window,M))&&((B=window.MotionHasOptimisedAnimation)==null?void 0:B.call(window,M)));return Rm(()=>{C.current=!0,P&&(T.current=!0,window.MotionIsMounted=!0,P.updateFeatures(),P.scheduleRenderMicrotask(),L.current&&P.animationState&&P.animationState.animateChanges())}),k.useEffect(()=>{P&&(!L.current&&P.animationState&&P.animationState.animateChanges(),L.current&&(queueMicrotask(()=>{var F;(F=window.MotionHandoffMarkAsComplete)==null||F.call(window,M)}),L.current=!1),P.enteringChildren=void 0)}),P}function dk(n,r,s,a){const{layoutId:c,layout:u,drag:h,dragConstraints:m,layoutScroll:p,layoutRoot:g,layoutCrossfade:v}=r;n.projection=new s(n.latestValues,r["data-framer-portal-id"]?void 0:uv(n.parent)),n.projection.setOptions({layoutId:c,layout:u,alwaysMeasureLayout:!!h||m&&br(m),visualElement:n,animationType:typeof u=="string"?u:"both",initialPromotionConfig:a,crossfade:v,layoutScroll:p,layoutRoot:g})}function uv(n){if(n)return n.options.allowProjection!==!1?n.projection:uv(n.parent)}function sc(n,{forwardMotionProps:r=!1,type:s}={},a,c){a&&Kj(a);const u=s?s==="svg":Tu(n),h=u?ok:ak;function m(g,v){let y;const w={...k.useContext(Nu),...g,layoutId:hk(g)},{isStatic:C}=w,P=Xj(g),S=h(g,C);if(!C&&Pm){fk();const T=pk(w);y=T.MeasureLayout,P.visualElement=uk(n,S,w,c,T.ProjectionNode,u)}return l.jsxs($a.Provider,{value:P,children:[y&&P.visualElement?l.jsx(y,{visualElement:P.visualElement,...w}):null,rk(n,g,ck(S,P.visualElement,v),S,C,r,u)]})}m.displayName=`motion.${typeof n=="string"?n:`create(${n.displayName??n.name??""})`}`;const p=k.forwardRef(m);return p[lk]=n,p}function hk({layoutId:n}){const r=k.useContext(Xc).id;return r&&n!==void 0?r+"-"+n:n}function fk(n,r){k.useContext(rv).strict}function pk(n){const r=iv(),{drag:s,layout:a}=r;if(!s&&!a)return{};const c={...s,...a};return{MeasureLayout:s!=null&&s.isEnabled(n)||a!=null&&a.isEnabled(n)?c.MeasureLayout:void 0,ProjectionNode:c.ProjectionNode}}function mk(n,r){if(typeof Proxy>"u")return sc;const s=new Map,a=(u,h)=>sc(u,h,n,r),c=(u,h)=>a(u,h);return new Proxy(c,{get:(u,h)=>h==="create"?a:(s.has(h)||s.set(h,sc(h,void 0,n,r)),s.get(h))})}const gk=(n,r)=>r.isSVG??Tu(n)?new Y2(r):new B2(r,{allowProjection:n!==k.Fragment});class vk extends zn{constructor(r){super(r),r.animationState||(r.animationState=Z2(r))}updateAnimationControlsSubscription(){const{animate:r}=this.node.getProps();Ua(r)&&(this.unmountControls=r.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:r}=this.node.getProps(),{animate:s}=this.node.prevProps||{};r!==s&&this.updateAnimationControlsSubscription()}unmount(){var r;this.node.animationState.reset(),(r=this.unmountControls)==null||r.call(this)}}let xk=0;class yk extends zn{constructor(){super(...arguments),this.id=xk++}update(){if(!this.node.presenceContext)return;const{isPresent:r,onExitComplete:s}=this.node.presenceContext,{isPresent:a}=this.node.prevPresenceContext||{};if(!this.node.animationState||r===a)return;const c=this.node.animationState.setActive("exit",!r);s&&!r&&c.then(()=>{s(this.id)})}mount(){const{register:r,onExitComplete:s}=this.node.presenceContext||{};s&&s(this.id),r&&(this.unmount=r(this.id))}unmount(){}}const wk={animation:{Feature:vk},exit:{Feature:yk}};function Qi(n){return{point:{x:n.pageX,y:n.pageY}}}const jk=n=>r=>yu(r)&&n(r,Qi(r));function Li(n,r,s,a){return Ui(n,r,jk(s),a)}const dv=({current:n})=>n?n.ownerDocument.defaultView:null,qp=(n,r)=>Math.abs(n-r);function kk(n,r){const s=qp(n.x,r.x),a=qp(n.y,r.y);return Math.sqrt(s**2+a**2)}const Xp=new Set(["auto","scroll"]);class hv{constructor(r,s,{transformPagePoint:a,contextWindow:c=window,dragSnapToOrigin:u=!1,distanceThreshold:h=3,element:m}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=C=>{this.handleScroll(C.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const C=oc(this.lastMoveEventInfo,this.history),P=this.startEvent!==null,S=kk(C.offset,{x:0,y:0})>=this.distanceThreshold;if(!P&&!S)return;const{point:T}=C,{timestamp:M}=Qe;this.history.push({...T,timestamp:M});const{onStart:L,onMove:D}=this.handlers;P||(L&&L(this.lastMoveEvent,C),this.startEvent=this.lastMoveEvent),D&&D(this.lastMoveEvent,C)},this.handlePointerMove=(C,P)=>{this.lastMoveEvent=C,this.lastMoveEventInfo=ac(P,this.transformPagePoint),be.update(this.updatePoint,!0)},this.handlePointerUp=(C,P)=>{this.end();const{onEnd:S,onSessionEnd:T,resumeAnimation:M}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&M&&M(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const L=oc(C.type==="pointercancel"?this.lastMoveEventInfo:ac(P,this.transformPagePoint),this.history);this.startEvent&&S&&S(C,L),T&&T(C,L)},!yu(r))return;this.dragSnapToOrigin=u,this.handlers=s,this.transformPagePoint=a,this.distanceThreshold=h,this.contextWindow=c||window;const p=Qi(r),g=ac(p,this.transformPagePoint),{point:v}=g,{timestamp:y}=Qe;this.history=[{...v,timestamp:y}];const{onSessionStart:w}=s;w&&w(r,oc(g,this.history)),this.removeListeners=Ki(Li(this.contextWindow,"pointermove",this.handlePointerMove),Li(this.contextWindow,"pointerup",this.handlePointerUp),Li(this.contextWindow,"pointercancel",this.handlePointerUp)),m&&this.startScrollTracking(m)}startScrollTracking(r){let s=r.parentElement;for(;s;){const a=getComputedStyle(s);(Xp.has(a.overflowX)||Xp.has(a.overflowY))&&this.scrollPositions.set(s,{x:s.scrollLeft,y:s.scrollTop}),s=s.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(r){const s=this.scrollPositions.get(r);if(!s)return;const a=r===window,c=a?{x:window.scrollX,y:window.scrollY}:{x:r.scrollLeft,y:r.scrollTop},u={x:c.x-s.x,y:c.y-s.y};u.x===0&&u.y===0||(a?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=u.x,this.lastMoveEventInfo.point.y+=u.y):this.history.length>0&&(this.history[0].x-=u.x,this.history[0].y-=u.y),this.scrollPositions.set(r,c),be.update(this.updatePoint,!0))}updateHandlers(r){this.handlers=r}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),An(this.updatePoint)}}function ac(n,r){return r?{point:r(n.point)}:n}function Jp(n,r){return{x:n.x-r.x,y:n.y-r.y}}function oc({point:n},r){return{point:n,delta:Jp(n,fv(r)),offset:Jp(n,bk(r)),velocity:Sk(r,.1)}}function bk(n){return n[0]}function fv(n){return n[n.length-1]}function Sk(n,r){if(n.length<2)return{x:0,y:0};let s=n.length-1,a=null;const c=fv(n);for(;s>=0&&(a=n[s],!(c.timestamp-a.timestamp>Ft(r)));)s--;if(!a)return{x:0,y:0};a===n[0]&&n.length>2&&c.timestamp-a.timestamp>Ft(r)*2&&(a=n[1]);const u=Tt(c.timestamp-a.timestamp);if(u===0)return{x:0,y:0};const h={x:(c.x-a.x)/u,y:(c.y-a.y)/u};return h.x===1/0&&(h.x=0),h.y===1/0&&(h.y=0),h}function Nk(n,{min:r,max:s},a){return r!==void 0&&n<r?n=a?Me(r,n,a.min):Math.max(n,r):s!==void 0&&n>s&&(n=a?Me(s,n,a.max):Math.min(n,s)),n}function Zp(n,r,s){return{min:r!==void 0?n.min+r:void 0,max:s!==void 0?n.max+s-(n.max-n.min):void 0}}function Ck(n,{top:r,left:s,bottom:a,right:c}){return{x:Zp(n.x,s,c),y:Zp(n.y,r,a)}}function em(n,r){let s=r.min-n.min,a=r.max-n.max;return r.max-r.min<n.max-n.min&&([s,a]=[a,s]),{min:s,max:a}}function Tk(n,r){return{x:em(n.x,r.x),y:em(n.y,r.y)}}function Ek(n,r){let s=.5;const a=ot(n),c=ot(r);return c>a?s=Vi(r.min,r.max-a,n.min):a>c&&(s=Vi(n.min,n.max-c,r.min)),Xt(0,1,s)}function Pk(n,r){const s={};return r.min!==void 0&&(s.min=r.min-n.min),r.max!==void 0&&(s.max=r.max-n.min),s}const Fc=.35;function Rk(n=Fc){return n===!1?n=0:n===!0&&(n=Fc),{x:tm(n,"left","right"),y:tm(n,"top","bottom")}}function tm(n,r,s){return{min:nm(n,r),max:nm(n,s)}}function nm(n,r){return typeof n=="number"?n:n[r]||0}const Mk=new WeakMap;class Ak{constructor(r){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=Be(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=r}start(r,{snapToCursor:s=!1,distanceThreshold:a}={}){const{presenceContext:c}=this.visualElement;if(c&&c.isPresent===!1)return;const u=y=>{s&&this.snapToCursor(Qi(y).point),this.stopAnimation()},h=(y,w)=>{const{drag:C,dragPropagation:P,onDragStart:S}=this.getProps();if(C&&!P&&(this.openDragLock&&this.openDragLock(),this.openDragLock=o2(C),!this.openDragLock))return;this.latestPointerEvent=y,this.latestPanInfo=w,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Yt(M=>{let L=this.getAxisMotionValue(M).get()||0;if(qt.test(L)){const{projection:D}=this.visualElement;if(D&&D.layout){const B=D.layout.layoutBox[M];B&&(L=ot(B)*(parseFloat(L)/100))}}this.originPoint[M]=L}),S&&be.update(()=>S(y,w),!1,!0),Pc(this.visualElement,"transform");const{animationState:T}=this.visualElement;T&&T.setActive("whileDrag",!0)},m=(y,w)=>{this.latestPointerEvent=y,this.latestPanInfo=w;const{dragPropagation:C,dragDirectionLock:P,onDirectionLock:S,onDrag:T}=this.getProps();if(!C&&!this.openDragLock)return;const{offset:M}=w;if(P&&this.currentDirection===null){this.currentDirection=Dk(M),this.currentDirection!==null&&S&&S(this.currentDirection);return}this.updateAxis("x",w.point,M),this.updateAxis("y",w.point,M),this.visualElement.render(),T&&be.update(()=>T(y,w),!1,!0)},p=(y,w)=>{this.latestPointerEvent=y,this.latestPanInfo=w,this.stop(y,w),this.latestPointerEvent=null,this.latestPanInfo=null},g=()=>{const{dragSnapToOrigin:y}=this.getProps();(y||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:v}=this.getProps();this.panSession=new hv(r,{onSessionStart:u,onStart:h,onMove:m,onSessionEnd:p,resumeAnimation:g},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:v,distanceThreshold:a,contextWindow:dv(this.visualElement),element:this.visualElement.current})}stop(r,s){const a=r||this.latestPointerEvent,c=s||this.latestPanInfo,u=this.isDragging;if(this.cancel(),!u||!c||!a)return;const{velocity:h}=c;this.startAnimation(h);const{onDragEnd:m}=this.getProps();m&&be.postRender(()=>m(a,c))}cancel(){this.isDragging=!1;const{projection:r,animationState:s}=this.visualElement;r&&(r.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:a}=this.getProps();!a&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),s&&s.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(r,s,a){const{drag:c}=this.getProps();if(!a||!ha(r,c,this.currentDirection))return;const u=this.getAxisMotionValue(r);let h=this.originPoint[r]+a[r];this.constraints&&this.constraints[r]&&(h=Nk(h,this.constraints[r],this.elastic[r])),u.set(h)}resolveConstraints(){var u;const{dragConstraints:r,dragElastic:s}=this.getProps(),a=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(u=this.visualElement.projection)==null?void 0:u.layout,c=this.constraints;r&&br(r)?this.constraints||(this.constraints=this.resolveRefConstraints()):r&&a?this.constraints=Ck(a.layoutBox,r):this.constraints=!1,this.elastic=Rk(s),c!==this.constraints&&!br(r)&&a&&this.constraints&&!this.hasMutatedConstraints&&Yt(h=>{this.constraints!==!1&&this.getAxisMotionValue(h)&&(this.constraints[h]=Pk(a.layoutBox[h],this.constraints[h]))})}resolveRefConstraints(){const{dragConstraints:r,onMeasureDragConstraints:s}=this.getProps();if(!r||!br(r))return!1;const a=r.current,{projection:c}=this.visualElement;if(!c||!c.layout)return!1;const u=_2(a,c.root,this.visualElement.getTransformPagePoint());let h=Tk(c.layout.layoutBox,u);if(s){const m=s(z2(h));this.hasMutatedConstraints=!!m,m&&(h=Dg(m))}return h}startAnimation(r){const{drag:s,dragMomentum:a,dragElastic:c,dragTransition:u,dragSnapToOrigin:h,onDragTransitionEnd:m}=this.getProps(),p=this.constraints||{},g=Yt(v=>{if(!ha(v,s,this.currentDirection))return;let y=p&&p[v]||{};h&&(y={min:0,max:0});const w=c?200:1e6,C=c?40:1e7,P={type:"inertia",velocity:a?r[v]:0,bounceStiffness:w,bounceDamping:C,timeConstant:750,restDelta:1,restSpeed:10,...u,...y};return this.startAxisValueAnimation(v,P)});return Promise.all(g).then(m)}startAxisValueAnimation(r,s){const a=this.getAxisMotionValue(r);return Pc(this.visualElement,r),a.start(pu(r,a,0,s,this.visualElement,!1))}stopAnimation(){Yt(r=>this.getAxisMotionValue(r).stop())}getAxisMotionValue(r){const s=`_drag${r.toUpperCase()}`,a=this.visualElement.getProps(),c=a[s];return c||this.visualElement.getValue(r,(a.initial?a.initial[r]:void 0)||0)}snapToCursor(r){Yt(s=>{const{drag:a}=this.getProps();if(!ha(s,a,this.currentDirection))return;const{projection:c}=this.visualElement,u=this.getAxisMotionValue(s);if(c&&c.layout){const{min:h,max:m}=c.layout.layoutBox[s],p=u.get()||0;u.set(r[s]-Me(h,m,.5)+p)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:r,dragConstraints:s}=this.getProps(),{projection:a}=this.visualElement;if(!br(s)||!a||!this.constraints)return;this.stopAnimation();const c={x:0,y:0};Yt(h=>{const m=this.getAxisMotionValue(h);if(m&&this.constraints!==!1){const p=m.get();c[h]=Ek({min:p,max:p},this.constraints[h])}});const{transformTemplate:u}=this.visualElement.getProps();this.visualElement.current.style.transform=u?u({},""):"none",a.root&&a.root.updateScroll(),a.updateLayout(),this.constraints=!1,this.resolveConstraints(),Yt(h=>{if(!ha(h,r,null))return;const m=this.getAxisMotionValue(h),{min:p,max:g}=this.constraints[h];m.set(Me(p,g,c[h]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;Mk.set(this.visualElement,this);const r=this.visualElement.current,s=Li(r,"pointerdown",g=>{const{drag:v,dragListener:y=!0}=this.getProps(),w=g.target,C=w!==r&&f2(w);v&&y&&!C&&this.start(g)});let a;const c=()=>{const{dragConstraints:g}=this.getProps();br(g)&&g.current&&(this.constraints=this.resolveRefConstraints(),a||(a=zk(r,g.current,()=>this.scalePositionWithinConstraints())))},{projection:u}=this.visualElement,h=u.addEventListener("measure",c);u&&!u.layout&&(u.root&&u.root.updateScroll(),u.updateLayout()),be.read(c);const m=Ui(window,"resize",()=>this.scalePositionWithinConstraints()),p=u.addEventListener("didUpdate",(({delta:g,hasLayoutChanged:v})=>{this.isDragging&&v&&(Yt(y=>{const w=this.getAxisMotionValue(y);w&&(this.originPoint[y]+=g[y].translate,w.set(w.get()+g[y].translate))}),this.visualElement.render())}));return()=>{m(),s(),h(),p&&p(),a&&a()}}getProps(){const r=this.visualElement.getProps(),{drag:s=!1,dragDirectionLock:a=!1,dragPropagation:c=!1,dragConstraints:u=!1,dragElastic:h=Fc,dragMomentum:m=!0}=r;return{...r,drag:s,dragDirectionLock:a,dragPropagation:c,dragConstraints:u,dragElastic:h,dragMomentum:m}}}function rm(n){let r=!0;return()=>{if(r){r=!1;return}n()}}function zk(n,r,s){const a=up(n,rm(s)),c=up(r,rm(s));return()=>{a(),c()}}function ha(n,r,s){return(r===!0||r===n)&&(s===null||s===n)}function Dk(n,r=10){let s=null;return Math.abs(n.y)>r?s="y":Math.abs(n.x)>r&&(s="x"),s}class Lk extends zn{constructor(r){super(r),this.removeGroupControls=Et,this.removeListeners=Et,this.controls=new Ak(r)}mount(){const{dragControls:r}=this.node.getProps();r&&(this.removeGroupControls=r.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Et}update(){const{dragControls:r}=this.node.getProps(),{dragControls:s}=this.node.prevProps||{};r!==s&&(this.removeGroupControls(),r&&(this.removeGroupControls=r.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const lc=n=>(r,s)=>{n&&be.update(()=>n(r,s),!1,!0)};class _k extends zn{constructor(){super(...arguments),this.removePointerDownListener=Et}onPointerDown(r){this.session=new hv(r,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:dv(this.node)})}createPanHandlers(){const{onPanSessionStart:r,onPanStart:s,onPan:a,onPanEnd:c}=this.node.getProps();return{onSessionStart:lc(r),onStart:lc(s),onMove:lc(a),onEnd:(u,h)=>{delete this.session,c&&be.postRender(()=>c(u,h))}}}mount(){this.removePointerDownListener=Li(this.node.current,"pointerdown",r=>this.onPointerDown(r))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let cc=!1;class Vk extends k.Component{componentDidMount(){const{visualElement:r,layoutGroup:s,switchLayoutGroup:a,layoutId:c}=this.props,{projection:u}=r;u&&(s.group&&s.group.add(u),a&&a.register&&c&&a.register(u),cc&&u.root.didUpdate(),u.addEventListener("animationComplete",()=>{this.safeToRemove()}),u.setOptions({...u.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),ja.hasEverUpdated=!0}getSnapshotBeforeUpdate(r){const{layoutDependency:s,visualElement:a,drag:c,isPresent:u}=this.props,{projection:h}=a;return h&&(h.isPresent=u,r.layoutDependency!==s&&h.setOptions({...h.options,layoutDependency:s}),cc=!0,c||r.layoutDependency!==s||s===void 0||r.isPresent!==u?h.willUpdate():this.safeToRemove(),r.isPresent!==u&&(u?h.promote():h.relegate()||be.postRender(()=>{const m=h.getStack();(!m||!m.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:r}=this.props.visualElement;r&&(r.root.didUpdate(),xu.postRender(()=>{!r.currentAnimation&&r.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:r,layoutGroup:s,switchLayoutGroup:a}=this.props,{projection:c}=r;cc=!0,c&&(c.scheduleCheckAfterUnmount(),s&&s.group&&s.group.remove(c),a&&a.deregister&&a.deregister(c))}safeToRemove(){const{safeToRemove:r}=this.props;r&&r()}render(){return null}}function pv(n){const[r,s]=nv(),a=k.useContext(Xc);return l.jsx(Vk,{...n,layoutGroup:a,switchLayoutGroup:k.useContext(cv),isPresent:r,safeToRemove:s})}const Ik={pan:{Feature:_k},drag:{Feature:Lk,ProjectionNode:tv,MeasureLayout:pv}};function im(n,r,s){const{props:a}=n;n.animationState&&a.whileHover&&n.animationState.setActive("whileHover",s==="Start");const c="onHover"+s,u=a[c];u&&be.postRender(()=>u(r,Qi(r)))}class Fk extends zn{mount(){const{current:r}=this.node;r&&(this.unmount=c2(r,(s,a)=>(im(this.node,a,"Start"),c=>im(this.node,c,"End"))))}unmount(){}}class Ok extends zn{constructor(){super(...arguments),this.isActive=!1}onFocus(){let r=!1;try{r=this.node.current.matches(":focus-visible")}catch{r=!0}!r||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Ki(Ui(this.node.current,"focus",()=>this.onFocus()),Ui(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function sm(n,r,s){const{props:a}=n;if(n.current instanceof HTMLButtonElement&&n.current.disabled)return;n.animationState&&a.whileTap&&n.animationState.setActive("whileTap",s==="Start");const c="onTap"+(s==="End"?"":s),u=a[c];u&&be.postRender(()=>u(r,Qi(r)))}class Uk extends zn{mount(){const{current:r}=this.node;if(!r)return;const{globalTapTarget:s,propagate:a}=this.node.props;this.unmount=m2(r,(c,u)=>(sm(this.node,u,"Start"),(h,{success:m})=>sm(this.node,h,m?"End":"Cancel")),{useGlobalTarget:s,stopPropagation:(a==null?void 0:a.tap)===!1})}unmount(){}}const Oc=new WeakMap,uc=new WeakMap,Bk=n=>{const r=Oc.get(n.target);r&&r(n)},$k=n=>{n.forEach(Bk)};function Hk({root:n,...r}){const s=n||document;uc.has(s)||uc.set(s,{});const a=uc.get(s),c=JSON.stringify(r);return a[c]||(a[c]=new IntersectionObserver($k,{root:n,...r})),a[c]}function Wk(n,r,s){const a=Hk(r);return Oc.set(n,s),a.observe(n),()=>{Oc.delete(n),a.unobserve(n)}}const Kk={some:0,all:1};class Gk extends zn{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:r={}}=this.node.getProps(),{root:s,margin:a,amount:c="some",once:u}=r,h={root:s?s.current:void 0,rootMargin:a,threshold:typeof c=="number"?c:Kk[c]},m=p=>{const{isIntersecting:g}=p;if(this.isInView===g||(this.isInView=g,u&&!g&&this.hasEnteredView))return;g&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",g);const{onViewportEnter:v,onViewportLeave:y}=this.node.getProps(),w=g?v:y;w&&w(p)};return Wk(this.node.current,h,m)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:r,prevProps:s}=this.node;["amount","margin","root"].some(Yk(r,s))&&this.startObserver()}unmount(){}}function Yk({viewport:n={}},{viewport:r={}}={}){return s=>n[s]!==r[s]}const Qk={inView:{Feature:Gk},tap:{Feature:Uk},focus:{Feature:Ok},hover:{Feature:Fk}},qk={layout:{ProjectionNode:tv,MeasureLayout:pv}},Xk={...wk,...Qk,...Ik,...qk},oe=mk(Xk,gk);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=(...n)=>n.filter((r,s,a)=>!!r&&r.trim()!==""&&a.indexOf(r)===s).join(" ").trim();/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jk=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zk=n=>n.replace(/^([A-Z])|[\s-_]+(\w)/g,(r,s,a)=>a?a.toUpperCase():s.toLowerCase());/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const am=n=>{const r=Zk(n);return r.charAt(0).toUpperCase()+r.slice(1)};/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var eb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=n=>{for(const r in n)if(r.startsWith("aria-")||r==="role"||r==="title")return!0;return!1};/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=k.forwardRef(({color:n="currentColor",size:r=24,strokeWidth:s=2,absoluteStrokeWidth:a,className:c="",children:u,iconNode:h,...m},p)=>k.createElement("svg",{ref:p,...eb,width:r,height:r,stroke:n,strokeWidth:a?Number(s)*24/Number(r):s,className:mv("lucide",c),...!u&&!tb(m)&&{"aria-hidden":"true"},...m},[...h.map(([g,v])=>k.createElement(g,v)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const se=(n,r)=>{const s=k.forwardRef(({className:a,...c},u)=>k.createElement(nb,{ref:u,iconNode:r,className:mv(`lucide-${Jk(am(n))}`,`lucide-${n}`,a),...c}));return s.displayName=am(n),s};/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],gv=se("arrow-left",rb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],om=se("arrow-right",ib);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],ab=se("award",sb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Uc=se("book-open",ob);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],Ha=se("calendar",lb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],ub=se("camera",cb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],hb=se("chevron-left",db);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Wa=se("chevron-right",fb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],Eu=se("circle-check-big",pb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],lm=se("circle-question-mark",mb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],vb=se("circle-x",gb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]],Bi=se("clock",xb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}]],Aa=se("compass",yb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",key:"1vdc57"}],["path",{d:"M5 21h14",key:"11awu3"}]],Bc=se("crown",wb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Ri=se("eye",jb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],cm=se("file-text",kb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]],Sb=se("funnel",bb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]],Cb=se("grid-3x3",Nb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]],za=se("headphones",Tb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],Pu=se("heart",Eb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],Rb=se("house",Pb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],dc=se("image",Mb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],zb=se("list",Ab);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],Lb=se("log-out",Db);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],vv=se("mail",_b);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],qe=se("map-pin",Vb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ib=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],Fb=se("maximize",Ib);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],Ub=se("menu",Ob);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]],Da=se("message-circle",Bb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}]],xv=se("message-square",$b);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3",key:"s6n7sd"}]],Wb=se("mic",Hb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],Gb=se("pause",Kb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]],$c=se("pen-tool",Yb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],qi=se("play",Qb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],La=se("plus",qb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Ru=se("search",Xb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Mu=se("settings",Jb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],eS=se("share-2",Zb);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",key:"1m0v6g"}],["path",{d:"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",key:"ohrbg2"}]],Pr=se("square-pen",tS);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Ut=se("star",nS);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",key:"emmmcr"}],["path",{d:"M7 10v12",key:"1qc93n"}]],iS=se("thumbs-up",rS);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],Mi=se("trash-2",sS);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],oS=se("trending-up",aS);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],cS=se("upload",lS);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],dS=se("user",uS);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],$i=se("users",hS);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]],hc=se("video",fS);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],mS=se("volume-2",pS);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],vS=se("volume-x",gS);/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],yv=se("x",xS);function yS(){const[n,r]=k.useState(!1),{user:s,logout:a,switchRole:c}=Vr(),u=Ia(),h=()=>{a(),u("/login")},m=v=>{switch(v){case ie.ADMIN:return"Admin";case ie.CULTURAL_ENTHUSIAST:return"Cultural Enthusiast";case ie.CONTENT_CREATOR:return"Content Creator";case ie.TOUR_GUIDE:return"Tour Guide";default:return"User"}},g=[{path:"/",icon:Rb,label:"Home",roles:[ie.ADMIN,ie.CULTURAL_ENTHUSIAST,ie.CONTENT_CREATOR,ie.TOUR_GUIDE]},{path:"/monuments",icon:qe,label:"Monuments",roles:[ie.ADMIN,ie.CULTURAL_ENTHUSIAST,ie.CONTENT_CREATOR,ie.TOUR_GUIDE]},{path:"/tours",icon:Aa,label:"Virtual Tours",roles:[ie.ADMIN,ie.CULTURAL_ENTHUSIAST,ie.CONTENT_CREATOR,ie.TOUR_GUIDE]},{path:"/discussions",icon:xv,label:"Discussions",roles:[ie.ADMIN,ie.CULTURAL_ENTHUSIAST,ie.CONTENT_CREATOR,ie.TOUR_GUIDE]},{path:"/admin",icon:Bc,label:"Admin Dashboard",roles:[ie.ADMIN]},{path:"/content-creator",icon:$c,label:"Content Creator",roles:[ie.CONTENT_CREATOR,ie.ADMIN]},{path:"/tour-guide",icon:za,label:"Tour Guide Studio",roles:[ie.TOUR_GUIDE,ie.ADMIN]}].filter(v=>s&&v.roles.includes(s.role));return l.jsxs("div",{className:"main-layout",children:[l.jsx("button",{className:"menu-toggle",onClick:()=>r(!n),children:n?l.jsx(yv,{size:24}):l.jsx(Ub,{size:24})}),l.jsx("div",{className:`sidebar-overlay ${n?"visible":""}`,onClick:()=>r(!1)}),l.jsxs("aside",{className:`sidebar ${n?"open":""}`,children:[l.jsx("div",{className:"sidebar-header",children:l.jsxs("div",{className:"logo",children:[l.jsx("div",{className:"logo-icon",children:l.jsx(qe,{size:24})}),l.jsxs("div",{children:[l.jsx("div",{className:"logo-text",children:"Bharat Heritage"}),l.jsx("div",{className:"logo-subtitle",children:"Explore India's Glory"})]})]})}),l.jsxs("nav",{className:"sidebar-nav",children:[l.jsxs("div",{className:"nav-section",children:[l.jsx("div",{className:"nav-section-title",children:"Main Menu"}),g.map(v=>l.jsxs(mc,{to:v.path,className:({isActive:y})=>`nav-item ${y?"active":""}`,onClick:()=>r(!1),end:v.path==="/",children:[l.jsx(v.icon,{size:20}),v.label]},v.path))]}),(s==null?void 0:s.role)===ie.ADMIN&&l.jsxs("div",{className:"nav-section",children:[l.jsx("div",{className:"nav-section-title",children:"Quick Switch Role"}),Object.values(ie).map(v=>l.jsxs("div",{className:`nav-item ${s.role===v?"active":""}`,onClick:()=>c(v),children:[v===ie.ADMIN&&l.jsx(Bc,{size:18}),v===ie.CULTURAL_ENTHUSIAST&&l.jsx(dS,{size:18}),v===ie.CONTENT_CREATOR&&l.jsx($c,{size:18}),v===ie.TOUR_GUIDE&&l.jsx(za,{size:18}),m(v)]},v))]})]}),l.jsxs("div",{className:"sidebar-footer",children:[l.jsxs("div",{className:"user-info",children:[l.jsx("img",{src:(s==null?void 0:s.avatar)||"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",alt:s==null?void 0:s.name,className:"user-avatar"}),l.jsxs("div",{className:"user-details",children:[l.jsx("div",{className:"user-name",children:s==null?void 0:s.name}),l.jsx("div",{className:"user-role",children:m(s==null?void 0:s.role)})]})]}),l.jsxs("div",{style:{display:"flex",gap:"8px",marginTop:"12px"},children:[l.jsx(mc,{to:"/profile",className:"btn btn-ghost",style:{flex:1,padding:"8px"},children:l.jsx(Mu,{size:16})}),l.jsx("button",{className:"btn btn-ghost",style:{flex:1,padding:"8px",color:"var(--error)"},onClick:h,children:l.jsx(Lb,{size:16})})]})]})]}),l.jsx("main",{className:"main-content",children:l.jsx(Ic,{mode:"wait",children:l.jsx(oe.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},exit:{opacity:0,y:-20},transition:{duration:.3},children:l.jsx(b0,{})},location.pathname)})})]})}function wS(){const[n,r]=k.useState(""),[s,a]=k.useState(ie.CULTURAL_ENTHUSIAST),{login:c}=Vr(),u=Ia(),h=[{id:ie.ADMIN,label:"Admin",icon:Bc,description:"Manage content and users",color:"#8B4513"},{id:ie.CULTURAL_ENTHUSIAST,label:"Cultural Enthusiast",icon:Pu,description:"Explore and learn about heritage",color:"#FF9933"},{id:ie.CONTENT_CREATOR,label:"Content Creator",icon:$c,description:"Create educational content",color:"#138808"},{id:ie.TOUR_GUIDE,label:"Tour Guide",icon:za,description:"Host virtual tours",color:"#D4AF37"}],m=p=>{p.preventDefault(),c(n||"user@heritage.in",s),u("/")};return l.jsxs("div",{className:"login-page",children:[l.jsx("div",{className:"login-background",children:l.jsx("div",{className:"login-pattern"})}),l.jsxs(oe.div,{className:"login-container",initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{duration:.6},children:[l.jsx("div",{className:"login-header",children:l.jsxs("div",{className:"login-logo",children:[l.jsx("div",{className:"login-logo-icon",children:l.jsx(qe,{size:32})}),l.jsx("h1",{children:"Bharat Heritage"}),l.jsx("p",{children:"Explore India's Magnificent Heritage"})]})}),l.jsxs("form",{className:"login-form",onSubmit:m,children:[l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Email Address"}),l.jsxs("div",{className:"input-with-icon",children:[l.jsx(vv,{size:18,className:"input-icon"}),l.jsx("input",{type:"email",className:"input",placeholder:"Enter your email",value:n,onChange:p=>r(p.target.value)})]})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{className:"input-label",children:"Select Your Role"}),l.jsx("div",{className:"role-grid",children:h.map(p=>l.jsxs(oe.div,{className:`role-card ${s===p.id?"selected":""}`,onClick:()=>a(p.id),whileHover:{scale:1.02},whileTap:{scale:.98},style:{"--role-color":p.color,borderColor:s===p.id?p.color:"var(--border)"},children:[l.jsx(p.icon,{size:24,style:{color:p.color}}),l.jsx("span",{className:"role-label",children:p.label}),l.jsx("span",{className:"role-description",children:p.description})]},p.id))})]}),l.jsx(oe.button,{type:"submit",className:"btn btn-primary login-btn",whileHover:{scale:1.02},whileTap:{scale:.98},children:"Explore Heritage"}),l.jsx("p",{className:"login-note",children:"This is a demo application. Select any role to explore."})]})]}),l.jsx("style",{children:`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          position: relative;
          overflow: hidden;
        }
        
        .login-background {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #FFF8F0 0%, #FFE4C4 50%, #FFDAB9 100%);
        }
        
        .login-pattern {
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238B4513' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        
        .login-container {
          background: var(--background-card);
          border-radius: 24px;
          box-shadow: 0 20px 60px rgba(139, 69, 19, 0.2);
          padding: 48px;
          width: 100%;
          max-width: 520px;
          position: relative;
          z-index: 1;
        }
        
        .login-header {
          text-align: center;
          margin-bottom: 32px;
        }
        
        .login-logo {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }
        
        .login-logo-icon {
          width: 72px;
          height: 72px;
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 8px 24px rgba(139, 69, 19, 0.3);
        }
        
        .login-logo h1 {
          font-size: 28px;
          color: var(--primary);
        }
        
        .login-logo p {
          color: var(--text-secondary);
          font-size: 14px;
        }
        
        .login-form {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        
        .input-with-icon {
          position: relative;
        }
        
        .input-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-light);
        }
        
        .input-with-icon .input {
          padding-left: 48px;
        }
        
        .role-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        
        .role-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          padding: 16px;
          border: 2px solid var(--border);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: var(--transition);
          text-align: center;
          background: var(--background);
        }
        
        .role-card.selected {
          background: rgba(139, 69, 19, 0.08);
        }
        
        .role-label {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
        }
        
        .role-description {
          font-size: 11px;
          color: var(--text-secondary);
          line-height: 1.3;
        }
        
        .login-btn {
          width: 100%;
          padding: 16px;
          font-size: 16px;
          font-weight: 600;
        }
        
        .login-note {
          text-align: center;
          font-size: 12px;
          color: var(--text-light);
        }
        
        @media (max-width: 480px) {
          .login-container {
            padding: 32px 24px;
          }
          
          .role-grid {
            grid-template-columns: 1fr;
          }
        }
      `})]})}const Ar=[{id:1,name:"Taj Mahal",location:"Agra, Uttar Pradesh",state:"Uttar Pradesh",category:"Mausoleum",era:"Mughal Era (1632-1653)",image:"https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&h=500&fit=crop",images:["https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&h=500&fit=crop","https://images.unsplash.com/photo-1548013146-72479768bada?w=800&h=500&fit=crop"],description:"The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra. It was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favourite wife, Mumtaz Mahal.",history:"The Taj Mahal was commissioned by Mughal Emperor Shah Jahan in 1632 as a mausoleum for his beloved wife Mumtaz Mahal, who died giving birth to their 14th child. Construction began in 1632 and was completed in about 22 years in 1653.",architecture:'The Taj Mahal is widely recognized as "the jewel of Muslim art in India". It is a perfect example of Mughal architecture combining elements from Islamic, Persian, Ottoman Turkish, and Indian architectural styles. The white marble dome is particularly notable.',bestTime:"October to March",visitingHours:"6:00 AM - 6:30 PM (Closed Fridays)",entryFee:"₹1,100 for foreign tourists, ₹�50 for Indian citizens",highlights:["White Marble Architecture","Reflection Pool","Mughal Gardens","Sunset View"],coordinates:{lat:27.1751,lng:78.0421},isUNESCO:!0,rating:4.9,reviews:12500},{id:2,name:"Red Fort",location:"New Delhi, Delhi",state:"Delhi",category:"Fort",era:"Mughal Era (1638-1648)",image:"https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?w=800&h=500&fit=crop",images:["https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?w=800&h=500&fit=crop"],description:"The Red Fort is a historic fort in Old Delhi that served as the main residence of the Mughal emperors. Its massive red sandstone walls make it one of the most iconic monuments in India.",history:"Built by Mughal Emperor Shah Jahan between 1638 and 1648, the Red Fort was the palace fort of Shahjahanabad, the new capital of the Mughal Empire. It served as the residence of the Mughal emperor for nearly 200 years.",architecture:"The fort is constructed of red sandstone and features intricate designs with white marble decorations. The main gates, Lahori Gate and Delhi Gate, are impressive examples of Mughal architecture.",bestTime:"October to March",visitingHours:"9:00 AM - 6:00 PM",entryFee:"₹35 for Indian citizens, ₹₹250 for foreign tourists",highlights:["Lahori Gate","Diwan-i-Aam","Diwan-i-Khas","Neelakant"],coordinates:{lat:28.6559,lng:77.242},isUNESCO:!0,rating:4.7,reviews:8900},{id:3,name:"Hawa Mahal",location:"Jaipur, Rajasthan",state:"Rajasthan",category:"Palace",era:"Rajput Era (1799)",image:"https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&h=500&fit=crop",images:["https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&h=500&fit=crop"],description:'Hawa Mahal, also known as the "Palace of Winds", is a distinctive five-story palace in Jaipur. It was built in 1799 by Maharaja Sawai Pratap Singh to allow royal women to observe street festivities while remaining hidden.',history:"Hawa Mahal was built in 1799 by Maharaja Sawai Pratap Singh as an extension of the City Palace. It was designed by Lal Chand Ustad in the form of Krishna's crown, reflecting the Rajputana architecture.",architecture:"The palace is made of red and pink sandstone and features 953 small windows (jharokhas) with intricate latticework. The unique honeycomb structure allows cool air to circulate through the palace.",bestTime:"October to March",visitingHours:"9:00 AM - 5:00 PM",entryFee:"₹50 for Indian tourists, ₹�100 for foreign tourists",highlights:["953 Windows","Pyramid Shape","Latticework","Street View"],coordinates:{lat:26.9239,lng:75.8267},isUNESCO:!1,rating:4.6,reviews:6700},{id:4,name:"Qutub Minar",location:"New Delhi, Delhi",state:"Delhi",category:"Tower",era:"Delhi Sultanate (1193-1368)",image:"https://images.unsplash.com/photo-1600428853876-fb5a50d53b43?w=800&h=500&fit=crop",images:["https://images.unsplash.com/photo-1600428853876-fb5a50d53b43?w=800&h=500&fit=crop"],description:"Qutub Minar is a 73-meter tall tower built in 1193 by Qutb-ud-din Aibak. It is the tallest brick minaret in the world and a UNESCO World Heritage Site.",history:"Construction of Qutub Minar was started by Qutb-ud-din Aibak after his victory over Prithviraj Chauhan in 1192. It was completed by his successors over a span of 175 years.",architecture:"The tower has five distinct stories, each with a projecting balcony. The first three stories are made of red sandstone, while the upper two are made of marble and sandstone.",bestTime:"October to March",visitingHours:"7:00 AM - 5:00 PM",entryFee:"₹30 for Indian tourists, ₹�250 for foreign tourists",highlights:["73m Height","Intricate Carvings","Iron Pillar","Alai Darwaza"],coordinates:{lat:28.5244,lng:77.1855},isUNESCO:!0,rating:4.5,reviews:7800},{id:5,name:"Varanasi Ghats",location:"Varanasi, Uttar Pradesh",state:"Uttar Pradesh",category:"Religious Site",era:"Ancient (11th century BCE - present)",image:"https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&h=500&fit=crop",images:["https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&h=500&fit=crop"],description:"The ghats of Varanasi are riverfront steps leading to the Ganges River. There are around 100 ghats, most of which were built under the patronage of the Marathas, Rajas, and British.",history:"Varanasi is one of the oldest continuously inhabited cities in the world. The ghats were developed over centuries as sacred bathing steps for Hindu pilgrims.",architecture:"Each ghat has its own unique architecture and significance. The most famous include Dashashwamedh Ghat, Manikarnika Ghat, and Assi Ghat.",bestTime:"October to March",visitingHours:"Open 24 hours",entryFee:"Free",highlights:["Ganga Aarti","Boat Ride","Sunrise View","Spiritual Experience"],coordinates:{lat:25.3109,lng:82.9968},isUNESCO:!1,rating:4.9,reviews:15e3},{id:6,name:"Khajuraho Group of Monuments",location:"Khajuraho, Madhya Pradesh",state:"Madhya Pradesh",category:"Temple",era:"Chandela Dynasty (950-1050)",image:"https://images.unsplash.com/photo-1584959597337-84a5e3a14a8c?w=800&h=500&fit=crop",images:["https://images.unsplash.com/photo-1584959597337-84a5e3a14a8c?w=800&h=500&fit=crop"],description:"The Khajuraho Group of Monuments is a group of Hindu and Jain temples known for their Nagara-style architecture and erotic sculptures.",history:"Built by the Chandela dynasty between 950 and 1050 AD, Khajuraho was once the cultural capital of the Chandela kingdom. Originally there were 85 temples, today only 25 remain.",architecture:"The temples are known for their intricate carvings depicting various aspects of life, spirituality, and love. The Western Group of temples is the most famous.",bestTime:"October to March",visitingHours:"6:00 AM - 6:00 PM",entryFee:"₹100 for Indian tourists, ₹�500 for foreign tourists",highlights:["Erotic Sculptures","Western Group","Kandariya Mahadev","Jain Temples"],coordinates:{lat:24.8782,lng:80.0459},isUNESCO:!0,rating:4.7,reviews:5400},{id:7,name:"Mysore Palace",location:"Mysore, Karnataka",state:"Karnataka",category:"Palace",era:"Wodeyar Dynasty (1912)",image:"https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=800&h=500&fit=crop",images:["https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=800&h=500&fit=crop"],description:"Mysore Palace is a historical palace and the official residence of the Wodeyar dynasty. It is one of the most popular tourist attractions in India.",history:"The current palace was built in 1912 at a cost of ₹42 million. It replaced the old palace that was destroyed by fire in 1897.",architecture:"The palace features Indo-Saracenic style architecture with elements of Hindu, Muslim, Gothic, and Rajput styles. The interior is adorned with intricate carvings and paintings.",bestTime:"October to May",visitingHours:"10:00 AM - 5:30 PM",entryFee:"₹70 for Indian tourists, ₹�200 for foreign tourists",highlights:["Dasara Festival","Illuminated View","Royal Armory","Diya Lights"],coordinates:{lat:12.3052,lng:76.6501},isUNESCO:!1,rating:4.8,reviews:9200},{id:8,name:"Meenakshi Temple",location:"Madurai, Tamil Nadu",state:"Tamil Nadu",category:"Temple",era:"Pandya Dynasty (14th-18th century)",image:"https://images.unsplash.com/photo-1585459722773-f4e8a8e74f0c?w=800&h=500&fit=crop",images:["https://images.unsplash.com/photo-1585459722773-f4e8a8e74f0c?w=800&h=500&fit=crop"],description:"Meenakshi Temple is a historic Hindu temple located in Madurai. It is dedicated to Goddess Meenakshi (an avatar of Parvati) and Lord Sundareswarar (Shiva).",history:"The temple was originally built by the Pandyan King Kulasekhara. The present structure was rebuilt by the Nayak ruler Vishwanatha in the 14th century.",architecture:"The temple complex covers 45 acres with 14 gateway towers (gopurams), each elaborately sculpted. The Hall of Thousand Pillars has 985 carved pillars.",bestTime:"October to March",visitingHours:"5:00 AM - 12:30 PM, 4:00 PM - 9:30 PM",entryFee:"Free (Inner sanctum: ₹50)",highlights:["14 Gopurams","Thousand Pillar Hall","Golden Lotus Pond","Night Visit"],coordinates:{lat:9.9195,lng:78.1143},isUNESCO:!1,rating:4.8,reviews:8100}],zr=[{id:1,name:"Golden Triangle Tour",description:"Explore the iconic Golden Triangle of Delhi, Agra, and Jaipur",duration:"6 Days / 5 Nights",difficulty:"Easy",image:"https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&h=400&fit=crop",monuments:[1,2,3],highlights:["Taj Mahal Visit","Red Fort Exploration","Hawa Mahal View","Amber Fort Tour"],price:"₹25,000",rating:4.8,reviews:450,category:"Heritage"},{id:2,name:"South Indian Temple Trail",description:"Discover the magnificent temples of South India",duration:"8 Days / 7 Nights",difficulty:"Moderate",image:"https://images.unsplash.com/photo-1585459722773-f4e8a8e74f0c?w=800&h=400&fit=crop",monuments:[8],highlights:["Meenakshi Temple","Rameshwaram","Thanjavur Big Temple","Madhurai Darshan"],price:"₹35,000",rating:4.7,reviews:280,category:"Spiritual"},{id:3,name:"Rajasthan Heritage Expedition",description:"Experience the royal heritage of Rajasthan",duration:"10 Days / 9 Nights",difficulty:"Moderate",image:"https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&h=400&fit=crop",monuments:[3,7],highlights:["Jaipur Palaces","Mysore Palace","Udaipur Lakes","Jodhpur Forts"],price:"₹45,000",rating:4.9,reviews:320,category:"Heritage"},{id:4,name:"Spiritual Varanasi Experience",description:"Immerse yourself in the spiritual aura of Varanasi",duration:"3 Days / 2 Nights",difficulty:"Easy",image:"https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&h=400&fit=crop",monuments:[5],highlights:["Ganga Aarti","Boat Ride","Temple Visits","Evening Rituals"],price:"₹12,000",rating:4.9,reviews:680,category:"Spiritual"}],jS=[{id:1,title:"Best time to visit the Taj Mahal?",author:"Priya Sharma",avatar:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop",date:"2024-01-15",content:"I'm planning to visit the Taj Mahal next month. What's the best time to avoid crowds?",replies:12,likes:45,category:"Travel Tips"},{id:2,title:"Hidden gems near Khajuraho",author:"Rajesh Kumar",avatar:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop",date:"2024-01-14",content:"Besides the main temples, what other places should I visit in Khajuraho?",replies:8,likes:32,category:"Recommendations"},{id:3,title:"Architecture of Hawa Mahal",author:"Amit Patel",avatar:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop",date:"2024-01-13",content:"Can someone explain the unique architectural features of Hawa Mahal?",replies:15,likes:67,category:"History"}],wv=[{id:"all",name:"All Monuments",icon:"MapPin",count:8},{id:"temple",name:"Temples",icon:"Landmark",count:2},{id:"fort",name:"Forts",icon:"Castle",count:1},{id:"palace",name:"Palaces",icon:"Building",count:2},{id:"mausoleum",name:"Mausoleums",icon:"Monument",count:1},{id:"tower",name:"Towers",icon:"Tower",count:1},{id:"religious",name:"Religious Sites",icon:"Church",count:1}],kS=["All Regions","North India","South India","East India","West India","Central India"],bS=["All Eras","Ancient (Before 1000 CE)","Medieval (1000-1500 CE)","Mughal Era (1526-1857)","Colonial Era (1857-1947)","Modern (After 1947)"];function SS(){const[n,r]=k.useState(""),s=Ar.slice(0,4),a=zr.slice(0,3),c=[{label:"Monuments",value:"500+",icon:qe},{label:"Virtual Tours",value:"50+",icon:Aa},{label:"Active Users",value:"10K+",icon:$i},{label:"Articles",value:"1000+",icon:Uc}];return l.jsxs("div",{className:"home-page",children:[l.jsxs("section",{className:"hero-section",children:[l.jsxs("div",{className:"hero-background",children:[l.jsx("div",{className:"hero-gradient"}),l.jsx("div",{className:"hero-pattern"})]}),l.jsx("div",{className:"hero-content",children:l.jsxs(oe.div,{initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{duration:.6},children:[l.jsxs("h1",{className:"hero-title",children:["Discover the ",l.jsx("span",{className:"text-highlight",children:"Rich Heritage"})," of India"]}),l.jsx("p",{className:"hero-subtitle",children:"Explore ancient monuments, majestic palaces, and sacred temples through immersive virtual tours and detailed cultural information."}),l.jsx("div",{className:"hero-search",children:l.jsxs("div",{className:"search-box",children:[l.jsx(Ru,{size:20,className:"search-icon"}),l.jsx("input",{type:"text",placeholder:"Search monuments, places, or historical sites...",value:n,onChange:u=>r(u.target.value)}),l.jsx("button",{className:"btn btn-primary search-btn",children:"Explore"})]})}),l.jsx("div",{className:"hero-stats",children:c.map((u,h)=>l.jsxs(oe.div,{className:"stat-item",initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.2+h*.1},children:[l.jsx(u.icon,{size:24,className:"stat-icon"}),l.jsx("div",{className:"stat-value",children:u.value}),l.jsx("div",{className:"stat-label",children:u.label})]},u.label))})]})})]}),l.jsx("section",{className:"categories-section",children:l.jsxs("div",{className:"container",children:[l.jsxs(oe.div,{className:"section-header",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},children:[l.jsx("h2",{children:"Explore by Category"}),l.jsx("p",{children:"Discover India's heritage through different categories"})]}),l.jsx("div",{className:"categories-grid",children:wv.slice(1).map((u,h)=>l.jsx(oe.div,{className:"category-card",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{delay:h*.1},whileHover:{scale:1.03},children:l.jsxs(tt,{to:`/monuments?category=${u.id}`,children:[l.jsx("div",{className:"category-icon",children:l.jsx(qe,{size:28})}),l.jsx("h3",{children:u.name}),l.jsxs("p",{children:[u.count," monuments"]})]})},u.id))})]})}),l.jsx("section",{className:"featured-section",children:l.jsxs("div",{className:"container",children:[l.jsxs(oe.div,{className:"section-header",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},children:[l.jsxs("div",{children:[l.jsx("h2",{children:"Featured Monuments"}),l.jsx("p",{children:"Explore India's most iconic historical sites"})]}),l.jsxs(tt,{to:"/monuments",className:"btn btn-outline",children:["View All ",l.jsx(om,{size:18})]})]}),l.jsx("div",{className:"monuments-grid",children:s.map((u,h)=>l.jsx(oe.div,{className:"monument-card",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{delay:h*.1},children:l.jsxs(tt,{to:`/monuments/${u.id}`,children:[l.jsxs("div",{className:"monument-image",children:[l.jsx("img",{src:u.image,alt:u.name}),u.isUNESCO&&l.jsx("span",{className:"unesco-badge",children:"UNESCO"})]}),l.jsxs("div",{className:"monument-content",children:[l.jsxs("div",{className:"monument-rating",children:[l.jsx(Ut,{size:14,fill:"#FFD700",color:"#FFD700"}),l.jsx("span",{children:u.rating}),l.jsxs("span",{className:"reviews",children:["(",u.reviews.toLocaleString(),")"]})]}),l.jsx("h3",{children:u.name}),l.jsxs("p",{className:"monument-location",children:[l.jsx(qe,{size:14}),u.location]}),l.jsx("p",{className:"monument-era",children:u.era})]})]})},u.id))})]})}),l.jsx("section",{className:"tours-section",children:l.jsxs("div",{className:"container",children:[l.jsxs(oe.div,{className:"section-header",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},children:[l.jsxs("div",{children:[l.jsx("h2",{children:"Virtual Tours"}),l.jsx("p",{children:"Experience immersive guided tours from anywhere"})]}),l.jsxs(tt,{to:"/tours",className:"btn btn-outline",children:["View All Tours ",l.jsx(om,{size:18})]})]}),l.jsx("div",{className:"tours-grid",children:a.map((u,h)=>l.jsx(oe.div,{className:"tour-card",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{delay:h*.1},children:l.jsxs(tt,{to:`/tours/${u.id}`,children:[l.jsxs("div",{className:"tour-image",children:[l.jsx("img",{src:u.image,alt:u.name}),l.jsx("div",{className:"tour-overlay",children:l.jsx(qi,{size:48})}),l.jsx("span",{className:"tour-category",children:u.category})]}),l.jsxs("div",{className:"tour-content",children:[l.jsxs("div",{className:"tour-meta",children:[l.jsxs("span",{children:[l.jsx(Ha,{size:14})," ",u.duration]}),l.jsxs("span",{children:[l.jsx(Ut,{size:14,fill:"#FFD700",color:"#FFD700"})," ",u.rating]})]}),l.jsx("h3",{children:u.name}),l.jsx("p",{children:u.description}),l.jsxs("div",{className:"tour-price",children:[l.jsx("span",{className:"price",children:u.price}),l.jsx("span",{className:"btn btn-primary btn-sm",children:"Start Tour"})]})]})]})},u.id))})]})}),l.jsx("section",{className:"cta-section",children:l.jsx("div",{className:"container",children:l.jsx(oe.div,{className:"cta-card",initial:{opacity:0,scale:.95},whileInView:{opacity:1,scale:1},viewport:{once:!0},children:l.jsxs("div",{className:"cta-content",children:[l.jsx("h2",{children:"Ready to Explore?"}),l.jsx("p",{children:"Join thousands of cultural enthusiasts discovering India's rich heritage"}),l.jsxs("div",{className:"cta-buttons",children:[l.jsx(tt,{to:"/monuments",className:"btn btn-primary",children:"Browse Monuments"}),l.jsx(tt,{to:"/tours",className:"btn btn-secondary",children:"Take a Virtual Tour"})]})]})})})}),l.jsx("style",{children:`
        .home-page {
          min-height: 100vh;
        }
        
        /* Hero Section */
        .hero-section {
          position: relative;
          padding: 80px 24px;
          overflow: hidden;
        }
        
        .hero-background {
          position: absolute;
          inset: 0;
          z-index: -1;
        }
        
        .hero-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #FFF8F0 0%, #FFE4C4 50%, #FFDAB9 100%);
        }
        
        .hero-pattern {
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%238B4513' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
        }
        
        .hero-content {
          max-width: 900px;
          margin: 0 auto;
          text-align: center;
        }
        
        .hero-title {
          font-size: 56px;
          line-height: 1.1;
          margin-bottom: 20px;
          color: var(--text-primary);
        }
        
        .text-highlight {
          background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .hero-subtitle {
          font-size: 18px;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto 32px;
          line-height: 1.7;
        }
        
        .hero-search {
          margin-bottom: 48px;
        }
        
        .search-box {
          display: flex;
          align-items: center;
          background: var(--background-card);
          border-radius: 60px;
          padding: 8px;
          box-shadow: 0 8px 30px rgba(139, 69, 19, 0.15);
          max-width: 600px;
          margin: 0 auto;
        }
        
        .search-icon {
          padding-left: 20px;
          color: var(--text-light);
        }
        
        .search-box input {
          flex: 1;
          padding: 12px 16px;
          font-size: 15px;
          background: transparent;
        }
        
        .search-btn {
          border-radius: 50px;
          padding: 12px 28px;
        }
        
        .hero-stats {
          display: flex;
          justify-content: center;
          gap: 48px;
        }
        
        .stat-item {
          text-align: center;
        }
        
        .stat-icon {
          color: var(--primary);
          margin-bottom: 8px;
        }
        
        .stat-value {
          font-size: 28px;
          font-weight: 700;
          color: var(--text-primary);
          font-family: var(--font-heading);
        }
        
        .stat-label {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        /* Sections */
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 32px;
        }
        
        .section-header h2 {
          color: var(--text-primary);
          margin-bottom: 8px;
        }
        
        .section-header p {
          color: var(--text-secondary);
        }
        
        .categories-section,
        .featured-section,
        .tours-section,
        .cta-section {
          padding: 80px 0;
        }
        
        .featured-section {
          background: var(--background-card);
        }
        
        /* Categories Grid */
        .categories-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
        }
        
        .category-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 28px 20px;
          text-align: center;
          box-shadow: 0 4px 20px var(--shadow);
          transition: var(--transition);
          cursor: pointer;
        }
        
        .category-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px var(--shadow-strong);
        }
        
        .category-icon {
          width: 64px;
          height: 64px;
          background: linear-gradient(135deg, rgba(139, 69, 19, 0.1) 0%, rgba(255, 153, 51, 0.1) 100%);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
          color: var(--primary);
        }
        
        .category-card h3 {
          font-size: 16px;
          margin-bottom: 4px;
        }
        
        .category-card p {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        /* Monuments Grid */
        .monuments-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
        }
        
        .monument-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 4px 20px var(--shadow);
          transition: var(--transition);
        }
        
        .monument-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 40px var(--shadow-strong);
        }
        
        .monument-image {
          position: relative;
          height: 200px;
          overflow: hidden;
        }
        
        .monument-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s;
        }
        
        .monument-card:hover .monument-image img {
          transform: scale(1.1);
        }
        
        .unesco-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          background: var(--gold);
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
        }
        
        .monument-content {
          padding: 20px;
        }
        
        .monument-rating {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 8px;
          font-size: 14px;
        }
        
        .monument-rating span:first-of-type {
          font-weight: 600;
        }
        
        .reviews {
          color: var(--text-secondary);
          font-size: 13px;
        }
        
        .monument-content h3 {
          font-size: 18px;
          margin-bottom: 8px;
        }
        
        .monument-location {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          color: var(--text-secondary);
          margin-bottom: 4px;
        }
        
        .monument-era {
          font-size: 12px;
          color: var(--primary);
        }
        
        /* Tours Grid */
        .tours-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
        }
        
        .tour-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 4px 20px var(--shadow);
          transition: var(--transition);
        }
        
        .tour-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 40px var(--shadow-strong);
        }
        
        .tour-image {
          position: relative;
          height: 200px;
          overflow: hidden;
        }
        
        .tour-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s;
        }
        
        .tour-card:hover .tour-image img {
          transform: scale(1.1);
        }
        
        .tour-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          opacity: 0;
          transition: var(--transition);
        }
        
        .tour-card:hover .tour-overlay {
          opacity: 1;
        }
        
        .tour-category {
          position: absolute;
          top: 12px;
          left: 12px;
          background: var(--primary);
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .tour-content {
          padding: 20px;
        }
        
        .tour-meta {
          display: flex;
          gap: 16px;
          margin-bottom: 12px;
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .tour-meta span {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .tour-content h3 {
          font-size: 18px;
          margin-bottom: 8px;
        }
        
        .tour-content p {
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 16px;
          line-height: 1.5;
        }
        
        .tour-price {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .price {
          font-size: 20px;
          font-weight: 700;
          color: var(--primary);
          font-family: var(--font-heading);
        }
        
        .btn-sm {
          padding: 8px 16px;
          font-size: 13px;
        }
        
        /* CTA Section */
        .cta-card {
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
          border-radius: var(--radius-lg);
          padding: 60px;
          text-align: center;
          color: white;
        }
        
        .cta-content h2 {
          color: white;
          margin-bottom: 12px;
        }
        
        .cta-content p {
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 24px;
          font-size: 16px;
        }
        
        .cta-buttons {
          display: flex;
          justify-content: center;
          gap: 16px;
        }
        
        .cta-buttons .btn-primary {
          background: white;
          color: var(--primary);
        }
        
        .cta-buttons .btn-secondary {
          background: var(--secondary);
          color: var(--text-primary);
        }
        
        /* Responsive */
        @media (max-width: 768px) {
          .hero-title {
            font-size: 36px;
          }
          
          .hero-subtitle {
            font-size: 16px;
          }
          
          .hero-stats {
            flex-wrap: wrap;
            gap: 24px;
          }
          
          .search-box {
            flex-direction: column;
            border-radius: var(--radius-md);
            gap: 8px;
            padding: 12px;
          }
          
          .search-box input {
            width: 100%;
            text-align: center;
          }
          
          .search-btn {
            width: 100%;
            border-radius: var(--radius-sm);
          }
          
          .section-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
          
          .cta-card {
            padding: 40px 24px;
          }
          
          .cta-buttons {
            flex-direction: column;
          }
        }
      `})]})}function NS(){const[n,r]=k.useState(""),[s,a]=k.useState("all"),[c,u]=k.useState("All Regions"),[h,m]=k.useState("All Eras"),[p,g]=k.useState("grid"),[v,y]=k.useState(!1),w=k.useMemo(()=>Ar.filter(S=>{const T=S.name.toLowerCase().includes(n.toLowerCase())||S.location.toLowerCase().includes(n.toLowerCase())||S.description.toLowerCase().includes(n.toLowerCase()),M=s==="all"||S.category.toLowerCase().includes(s.toLowerCase()),L=c==="All Regions"||S.state.includes(c.replace("India","").trim()),D=h==="All Eras"||S.era.includes(h.split("(")[0].trim());return T&&M&&L&&D}),[n,s,c,h]),C=()=>{r(""),a("all"),u("All Regions"),m("All Eras")},P=[s!=="all",c!=="All Regions",h!=="All Eras"].filter(Boolean).length;return l.jsxs("div",{className:"monuments-page",children:[l.jsxs("div",{className:"page-header",children:[l.jsx("h1",{className:"page-title",children:"Explore Monuments"}),l.jsxs("div",{className:"header-actions",children:[l.jsxs("button",{className:"btn btn-outline",onClick:()=>y(!v),children:[l.jsx(Sb,{size:18}),"Filters",P>0&&l.jsx("span",{className:"filter-badge",children:P})]}),l.jsxs("div",{className:"view-toggle",children:[l.jsx("button",{className:`view-btn ${p==="grid"?"active":""}`,onClick:()=>g("grid"),children:l.jsx(Cb,{size:18})}),l.jsx("button",{className:`view-btn ${p==="list"?"active":""}`,onClick:()=>g("list"),children:l.jsx(zb,{size:18})})]})]})]}),l.jsx("div",{className:"search-section",children:l.jsxs("div",{className:"search-container",children:[l.jsx(Ru,{size:20,className:"search-icon"}),l.jsx("input",{type:"text",placeholder:"Search monuments, locations, or keywords...",value:n,onChange:S=>r(S.target.value),className:"search-input"}),n&&l.jsx("button",{className:"clear-search",onClick:()=>r(""),children:l.jsx(yv,{size:18})})]})}),v&&l.jsx(oe.div,{className:"filters-panel",initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},children:l.jsxs("div",{className:"filters-grid",children:[l.jsxs("div",{className:"filter-group",children:[l.jsx("label",{children:"Category"}),l.jsx("select",{value:s,onChange:S=>a(S.target.value),children:wv.map(S=>l.jsx("option",{value:S.id,children:S.name},S.id))})]}),l.jsxs("div",{className:"filter-group",children:[l.jsx("label",{children:"Region"}),l.jsx("select",{value:c,onChange:S=>u(S.target.value),children:kS.map(S=>l.jsx("option",{value:S,children:S},S))})]}),l.jsxs("div",{className:"filter-group",children:[l.jsx("label",{children:"Era"}),l.jsx("select",{value:h,onChange:S=>m(S.target.value),children:bS.map(S=>l.jsx("option",{value:S,children:S},S))})]}),l.jsx("button",{className:"btn btn-ghost clear-filters",onClick:C,children:"Clear All"})]})}),l.jsxs("div",{className:"page-content",children:[l.jsx("div",{className:"results-info",children:l.jsxs("span",{children:["Showing ",w.length," monuments"]})}),w.length===0?l.jsxs("div",{className:"empty-state",children:[l.jsx(qe,{size:64,className:"empty-icon"}),l.jsx("h3",{children:"No monuments found"}),l.jsx("p",{children:"Try adjusting your search or filters"}),l.jsx("button",{className:"btn btn-primary",onClick:C,children:"Clear Filters"})]}):l.jsx("div",{className:`monuments-${p}`,children:w.map((S,T)=>l.jsx(oe.div,{className:`monument-item ${p}`,initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:T*.05},children:l.jsxs(tt,{to:`/monuments/${S.id}`,children:[l.jsxs("div",{className:"monument-image",children:[l.jsx("img",{src:S.image,alt:S.name}),S.isUNESCO&&l.jsx("span",{className:"unesco-badge",children:"UNESCO"}),l.jsx("span",{className:"category-badge",children:S.category})]}),l.jsxs("div",{className:"monument-info",children:[l.jsxs("div",{className:"monument-rating",children:[l.jsx(Ut,{size:14,fill:"#FFD700",color:"#FFD700"}),l.jsx("span",{children:S.rating}),l.jsxs("span",{children:["(",S.reviews.toLocaleString(),")"]})]}),l.jsx("h3",{children:S.name}),l.jsxs("p",{className:"location",children:[l.jsx(qe,{size:14}),S.location]}),l.jsx("p",{className:"era",children:S.era}),l.jsxs("p",{className:"description",children:[S.description.slice(0,120),"..."]})]})]})},S.id))})]}),l.jsx("style",{children:`
        .monuments-page {
          min-height: 100vh;
        }
        
        .header-actions {
          display: flex;
          gap: 12px;
          align-items: center;
        }
        
        .filter-badge {
          background: var(--primary);
          color: white;
          font-size: 11px;
          padding: 2px 8px;
          border-radius: 10px;
          margin-left: 4px;
        }
        
        .view-toggle {
          display: flex;
          background: var(--background);
          border-radius: var(--radius-sm);
          padding: 4px;
        }
        
        .view-btn {
          padding: 8px 12px;
          border-radius: 6px;
          background: transparent;
          color: var(--text-secondary);
          transition: var(--transition);
        }
        
        .view-btn.active {
          background: var(--background-card);
          color: var(--primary);
          box-shadow: 0 2px 8px var(--shadow);
        }
        
        .search-section {
          padding: 16px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .search-container {
          max-width: 600px;
          margin: 0;
          position: relative;
        }
        
        .search-container .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-light);
        }
        
        .search-input {
          width: 100%;
          padding: 14px 48px;
          background: var(--background);
          border: 2px solid var(--border);
          border-radius: var(--radius-sm);
          font-size: 15px;
          transition: var(--transition);
        }
        
        .search-input:focus {
          border-color: var(--primary);
        }
        
        .clear-search {
          position: absolute;
          right: 16px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          color: var(--text-light);
          padding: 4px;
        }
        
        .clear-search:hover {
          color: var(--text-primary);
        }
        
        .filters-panel {
          padding: 24px 32px;
          background: var(--background);
          border-bottom: 1px solid var(--border);
          overflow: hidden;
        }
        
        .filters-grid {
          display: flex;
          gap: 20px;
          align-items: flex-end;
          flex-wrap: wrap;
        }
        
        .filter-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex: 1;
          min-width: 200px;
        }
        
        .filter-group label {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-secondary);
        }
        
        .filter-group select {
          padding: 10px 14px;
          background: var(--background-card);
          border: 2px solid var(--border);
          border-radius: var(--radius-sm);
          font-size: 14px;
          cursor: pointer;
        }
        
        .clear-filters {
          color: var(--error);
        }
        
        .results-info {
          margin-bottom: 20px;
          color: var(--text-secondary);
          font-size: 14px;
        }
        
        .empty-state {
          text-align: center;
          padding: 80px 24px;
        }
        
        .empty-icon {
          color: var(--text-light);
          margin-bottom: 16px;
        }
        
        .empty-state h3 {
          margin-bottom: 8px;
        }
        
        .empty-state p {
          color: var(--text-secondary);
          margin-bottom: 24px;
        }
        
        /* Grid View */
        .monuments-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
        }
        
        .monument-item.grid .monument-image {
          height: 220px;
        }
        
        .monument-item.grid .monument-info {
          padding: 20px;
        }
        
        /* List View */
        .monuments-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .monument-item.list {
          display: flex;
          background: var(--background-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .monument-item.list .monument-image {
          width: 280px;
          flex-shrink: 0;
        }
        
        .monument-item.list .monument-info {
          padding: 20px 24px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        
        .monument-item.list .description {
          display: block;
        }
        
        /* Common Styles */
        .monument-item {
          background: var(--background-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 4px 20px var(--shadow);
          transition: var(--transition);
        }
        
        .monument-item:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px var(--shadow-strong);
        }
        
        .monument-item a {
          display: block;
        }
        
        .monument-item .monument-image {
          position: relative;
          overflow: hidden;
        }
        
        .monument-item .monument-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s;
        }
        
        .monument-item:hover .monument-image img {
          transform: scale(1.1);
        }
        
        .unesco-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          background: var(--gold);
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
        }
        
        .category-badge {
          position: absolute;
          bottom: 12px;
          left: 12px;
          background: rgba(0, 0, 0, 0.6);
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
        }
        
        .monument-rating {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 8px;
          font-size: 14px;
        }
        
        .monument-rating span:first-of-type {
          font-weight: 600;
        }
        
        .monument-info h3 {
          font-size: 18px;
          margin-bottom: 8px;
        }
        
        .location {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          color: var(--text-secondary);
          margin-bottom: 4px;
        }
        
        .era {
          font-size: 12px;
          color: var(--primary);
          margin-bottom: 8px;
        }
        
        .description {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        
        @media (max-width: 768px) {
          .filters-panel {
            padding: 16px;
          }
          
          .filters-grid {
            flex-direction: column;
          }
          
          .filter-group {
            width: 100%;
          }
          
          .monument-item.list {
            flex-direction: column;
          }
          
          .monument-item.list .monument-image {
            width: 100%;
            height: 200px;
          }
        }
      `})]})}function CS(){const{id:n}=wm(),r=Ar.find(g=>g.id===parseInt(n)),[s,a]=k.useState("overview"),[c,u]=k.useState(!1),[h,m]=k.useState(0);if(!r)return l.jsxs("div",{className:"not-found",children:[l.jsx("h2",{children:"Monument not found"}),l.jsx(tt,{to:"/monuments",className:"btn btn-primary",children:"Back to Monuments"})]});const p=[{id:"overview",label:"Overview"},{id:"history",label:"History"},{id:"architecture",label:"Architecture"},{id:"visit",label:"Plan Visit"}];return l.jsxs("div",{className:"monument-detail-page",children:[l.jsxs("div",{className:"detail-hero",children:[l.jsxs("div",{className:"hero-image-container",children:[l.jsx("img",{src:r.images[h]||r.image,alt:r.name,className:"hero-image"}),l.jsx("div",{className:"hero-overlay"})]}),l.jsxs("div",{className:"hero-content",children:[l.jsxs(tt,{to:"/monuments",className:"back-link",children:[l.jsx(gv,{size:20}),"Back to Monuments"]}),l.jsxs(oe.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},children:[r.isUNESCO&&l.jsx("span",{className:"unesco-badge-large",children:"UNESCO World Heritage Site"}),l.jsx("h1",{children:r.name}),l.jsxs("p",{className:"location",children:[l.jsx(qe,{size:20}),r.location]}),l.jsxs("div",{className:"hero-meta",children:[l.jsxs("div",{className:"rating",children:[l.jsx(Ut,{size:18,fill:"#FFD700",color:"#FFD700"}),l.jsx("span",{className:"rating-value",children:r.rating}),l.jsxs("span",{className:"reviews",children:["(",r.reviews.toLocaleString()," reviews)"]})]}),l.jsx("span",{className:"era-badge",children:r.era})]})]})]}),r.images&&r.images.length>1&&l.jsx("div",{className:"image-thumbnails",children:r.images.map((g,v)=>l.jsx("button",{className:`thumbnail ${h===v?"active":""}`,onClick:()=>m(v),children:l.jsx("img",{src:g,alt:`${r.name} ${v+1}`})},v))})]}),l.jsx("div",{className:"action-bar",children:l.jsxs("div",{className:"action-left",children:[l.jsxs("button",{className:`btn ${c?"btn-primary":"btn-outline"}`,onClick:()=>u(!c),children:[l.jsx(Pu,{size:18,fill:c?"white":"none"}),c?"Saved":"Save"]}),l.jsxs("button",{className:"btn btn-outline",children:[l.jsx(eS,{size:18}),"Share"]}),l.jsxs(tt,{to:`/tours/${r.id}`,className:"btn btn-secondary",children:[l.jsx(qi,{size:18}),"Virtual Tour"]})]})}),l.jsx("div",{className:"tabs-container",children:l.jsx("div",{className:"tabs",children:p.map(g=>l.jsx("button",{className:`tab ${s===g.id?"active":""}`,onClick:()=>a(g.id),children:g.label},g.id))})}),l.jsxs("div",{className:"tab-content",children:[s==="overview"&&l.jsx(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"overview-tab",children:l.jsxs("div",{className:"content-grid",children:[l.jsxs("div",{className:"main-content",children:[l.jsxs("section",{className:"content-section",children:[l.jsxs("h2",{children:["About ",r.name]}),l.jsx("p",{children:r.description})]}),l.jsxs("section",{className:"content-section",children:[l.jsx("h3",{children:"Key Highlights"}),l.jsx("div",{className:"highlights-grid",children:r.highlights.map((g,v)=>l.jsxs("div",{className:"highlight-item",children:[l.jsx(Wa,{size:18,className:"highlight-icon"}),g]},v))})]})]}),l.jsx("div",{className:"sidebar-content",children:l.jsxs("div",{className:"info-card",children:[l.jsx("h4",{children:"Quick Facts"}),l.jsxs("div",{className:"info-item",children:[l.jsx("span",{className:"label",children:"Category"}),l.jsx("span",{className:"value",children:r.category})]}),l.jsxs("div",{className:"info-item",children:[l.jsx("span",{className:"label",children:"Era"}),l.jsx("span",{className:"value",children:r.era})]}),l.jsxs("div",{className:"info-item",children:[l.jsx("span",{className:"label",children:"State"}),l.jsx("span",{className:"value",children:r.state})]})]})})]})}),s==="history"&&l.jsx(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"history-tab",children:l.jsxs("section",{className:"content-section",children:[l.jsx("h2",{children:"Historical Background"}),l.jsx("p",{children:r.history})]})}),s==="architecture"&&l.jsx(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"architecture-tab",children:l.jsxs("section",{className:"content-section",children:[l.jsx("h2",{children:"Architectural Details"}),l.jsx("p",{children:r.architecture})]})}),s==="visit"&&l.jsxs(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"visit-tab",children:[l.jsxs("div",{className:"visit-grid",children:[l.jsxs("div",{className:"visit-card",children:[l.jsx(Bi,{size:24,className:"visit-icon"}),l.jsx("h4",{children:"Visiting Hours"}),l.jsx("p",{children:r.visitingHours})]}),l.jsxs("div",{className:"visit-card",children:[l.jsx(Ha,{size:24,className:"visit-icon"}),l.jsx("h4",{children:"Best Time to Visit"}),l.jsx("p",{children:r.bestTime})]}),l.jsxs("div",{className:"visit-card",children:[l.jsx(qe,{size:24,className:"visit-icon"}),l.jsx("h4",{children:"Entry Fee"}),l.jsx("p",{children:r.entryFee})]})]}),l.jsxs("section",{className:"content-section",children:[l.jsx("h3",{children:"Location"}),l.jsxs("div",{className:"map-placeholder",children:[l.jsx(qe,{size:32}),l.jsxs("p",{children:["Coordinates: ",r.coordinates.lat,"°N, ",r.coordinates.lng,"°E"]})]})]})]})]}),l.jsx("section",{className:"related-section",children:l.jsxs("div",{className:"container",children:[l.jsx("h2",{children:"Related Monuments"}),l.jsx("div",{className:"related-grid",children:Ar.filter(g=>g.id!==r.id&&g.state===r.state).slice(0,3).map(g=>l.jsxs(tt,{to:`/monuments/${g.id}`,className:"related-card",children:[l.jsx("img",{src:g.image,alt:g.name}),l.jsxs("div",{className:"related-info",children:[l.jsx("h4",{children:g.name}),l.jsx("p",{children:g.location})]})]},g.id))})]})}),l.jsx("style",{children:`
        .monument-detail-page {
          min-height: 100vh;
        }
        
        .not-found {
          text-align: center;
          padding: 80px 24px;
        }
        
        .detail-hero {
          position: relative;
          height: 500px;
          overflow: hidden;
        }
        
        .hero-image-container {
          position: absolute;
          inset: 0;
        }
        
        .hero-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 100%);
        }
        
        .hero-content {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 32px;
          color: white;
        }
        
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: rgba(255,255,255,0.8);
          font-size: 14px;
          margin-bottom: 16px;
          transition: var(--transition);
        }
        
        .back-link:hover {
          color: white;
        }
        
        .unesco-badge-large {
          display: inline-block;
          background: var(--gold);
          color: white;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 12px;
        }
        
        .hero-content h1 {
          font-size: 42px;
          margin-bottom: 8px;
        }
        
        .hero-content .location {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 16px;
          opacity: 0.9;
          margin-bottom: 16px;
        }
        
        .hero-meta {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        
        .rating {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        
        .rating-value {
          font-weight: 600;
          font-size: 18px;
        }
        
        .reviews {
          font-size: 14px;
          opacity: 0.8;
        }
        
        .era-badge {
          background: rgba(255,255,255,0.2);
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 13px;
        }
        
        .image-thumbnails {
          position: absolute;
          bottom: 16px;
          right: 32px;
          display: flex;
          gap: 8px;
        }
        
        .thumbnail {
          width: 60px;
          height: 45px;
          border-radius: 6px;
          overflow: hidden;
          opacity: 0.6;
          transition: var(--transition);
          border: 2px solid transparent;
        }
        
        .thumbnail.active {
          opacity: 1;
          border-color: white;
        }
        
        .thumbnail:hover {
          opacity: 1;
        }
        
        .thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .action-bar {
          padding: 16px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .action-left {
          display: flex;
          gap: 12px;
        }
        
        .tabs-container {
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
          position: sticky;
          top: 0;
          z-index: 10;
        }
        
        .tabs {
          display: flex;
          gap: 8px;
          padding: 0 32px;
        }
        
        .tab {
          padding: 16px 24px;
          font-size: 15px;
          font-weight: 500;
          color: var(--text-secondary);
          background: none;
          border-bottom: 3px solid transparent;
          transition: var(--transition);
        }
        
        .tab:hover {
          color: var(--text-primary);
        }
        
        .tab.active {
          color: var(--primary);
          border-bottom-color: var(--primary);
        }
        
        .tab-content {
          padding: 32px;
          background: var(--background);
        }
        
        .content-grid {
          display: grid;
          grid-template-columns: 1fr 320px;
          gap: 32px;
        }
        
        .content-section {
          margin-bottom: 32px;
        }
        
        .content-section h2 {
          font-size: 24px;
          margin-bottom: 16px;
        }
        
        .content-section h3 {
          font-size: 18px;
          margin-bottom: 12px;
        }
        
        .content-section p {
          color: var(--text-secondary);
          line-height: 1.8;
          font-size: 15px;
        }
        
        .highlights-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        
        .highlight-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px;
          background: var(--background-card);
          border-radius: var(--radius-sm);
          font-size: 14px;
        }
        
        .highlight-icon {
          color: var(--primary);
        }
        
        .info-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 24px;
          box-shadow: 0 4px 20px var(--shadow);
        }
        
        .info-card h4 {
          margin-bottom: 16px;
          font-size: 16px;
        }
        
        .info-item {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid var(--border);
        }
        
        .info-item:last-child {
          border-bottom: none;
        }
        
        .info-item .label {
          color: var(--text-secondary);
          font-size: 14px;
        }
        
        .info-item .value {
          font-weight: 600;
          font-size: 14px;
        }
        
        .visit-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 32px;
        }
        
        .visit-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 24px;
          text-align: center;
          box-shadow: 0 4px 20px var(--shadow);
        }
        
        .visit-icon {
          color: var(--primary);
          margin-bottom: 12px;
        }
        
        .visit-card h4 {
          font-size: 15px;
          margin-bottom: 8px;
        }
        
        .visit-card p {
          font-size: 14px;
          color: var(--text-secondary);
        }
        
        .map-placeholder {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 48px;
          text-align: center;
          color: var(--text-secondary);
        }
        
        .map-placeholder svg {
          color: var(--primary);
          margin-bottom: 12px;
        }
        
        .related-section {
          padding: 48px 0;
          background: var(--background-card);
        }
        
        .related-section h2 {
          margin-bottom: 24px;
        }
        
        .related-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }
        
        .related-card {
          background: var(--background);
          border-radius: var(--radius-md);
          overflow: hidden;
          transition: var(--transition);
        }
        
        .related-card:hover {
          transform: translateY(-4px);
        }
        
        .related-card img {
          width: 100%;
          height: 150px;
          object-fit: cover;
        }
        
        .related-info {
          padding: 16px;
        }
        
        .related-info h4 {
          font-size: 15px;
          margin-bottom: 4px;
        }
        
        .related-info p {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        @media (max-width: 768px) {
          .detail-hero {
            height: 400px;
          }
          
          .hero-content h1 {
            font-size: 28px;
          }
          
          .tabs {
            padding: 0 16px;
            overflow-x: auto;
          }
          
          .tab {
            padding: 12px 16px;
            white-space: nowrap;
          }
          
          .tab-content {
            padding: 16px;
          }
          
          .content-grid {
            grid-template-columns: 1fr;
          }
          
          .visit-grid {
            grid-template-columns: 1fr;
          }
          
          .highlights-grid {
            grid-template-columns: 1fr;
          }
        }
      `})]})}function TS(){const[n,r]=k.useState("all"),s=["all","Heritage","Spiritual","Adventure","Wildlife"],a=n==="all"?zr:zr.filter(c=>c.category===n);return l.jsxs("div",{className:"tours-page",children:[l.jsxs("div",{className:"page-header",children:[l.jsx("h1",{className:"page-title",children:"Virtual Tours"}),l.jsx("p",{className:"page-subtitle",children:"Experience immersive guided tours of India's heritage sites"})]}),l.jsx("div",{className:"filter-section",children:l.jsx("div",{className:"category-filters",children:s.map(c=>l.jsx("button",{className:`category-btn ${n===c?"active":""}`,onClick:()=>r(c),children:c==="all"?"All Tours":c},c))})}),l.jsx("div",{className:"page-content",children:l.jsx("div",{className:"tours-grid",children:a.map((c,u)=>l.jsx(oe.div,{className:"tour-card",initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:u*.1},children:l.jsxs(tt,{to:`/tours/${c.id}`,children:[l.jsxs("div",{className:"tour-image",children:[l.jsx("img",{src:c.image,alt:c.name}),l.jsx("div",{className:"tour-overlay",children:l.jsx("div",{className:"play-button",children:l.jsx(qi,{size:32,fill:"white"})})}),l.jsx("span",{className:"tour-category",children:c.category})]}),l.jsxs("div",{className:"tour-content",children:[l.jsxs("div",{className:"tour-meta",children:[l.jsxs("span",{children:[l.jsx(Ha,{size:14})," ",c.duration]}),l.jsxs("span",{children:[l.jsx(Ut,{size:14,fill:"#FFD700",color:"#FFD700"})," ",c.rating]})]}),l.jsx("h3",{children:c.name}),l.jsx("p",{className:"tour-description",children:c.description}),l.jsx("div",{className:"tour-highlights",children:c.highlights.slice(0,3).map((h,m)=>l.jsx("span",{className:"highlight-tag",children:h},m))}),l.jsxs("div",{className:"tour-footer",children:[l.jsxs("div",{className:"tour-price",children:[l.jsx("span",{className:"price-label",children:"Starting from"}),l.jsx("span",{className:"price-value",children:c.price})]}),l.jsxs("button",{className:"btn btn-primary",children:["Start Tour ",l.jsx(Wa,{size:16})]})]})]})]})},c.id))})}),l.jsx("section",{className:"features-section",children:l.jsxs("div",{className:"container",children:[l.jsxs(oe.div,{className:"section-header",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},children:[l.jsx("h2",{children:"Why Choose Our Virtual Tours?"}),l.jsx("p",{children:"Experience heritage like never before"})]}),l.jsxs("div",{className:"features-grid",children:[l.jsxs("div",{className:"feature-card",children:[l.jsx("div",{className:"feature-icon",children:l.jsx(qe,{size:28})}),l.jsx("h3",{children:"Expert Guides"}),l.jsx("p",{children:"Learn from certified tour guides with in-depth knowledge"})]}),l.jsxs("div",{className:"feature-card",children:[l.jsx("div",{className:"feature-icon",children:l.jsx(Bi,{size:28})}),l.jsx("h3",{children:"Flexible Schedule"}),l.jsx("p",{children:"Tour at your own pace, anytime, anywhere"})]}),l.jsxs("div",{className:"feature-card",children:[l.jsx("div",{className:"feature-icon",children:l.jsx($i,{size:28})}),l.jsx("h3",{children:"Interactive Experience"}),l.jsx("p",{children:"Engage with 360° views and live Q&A sessions"})]})]})]})}),l.jsx("style",{children:`
        .tours-page {
          min-height: 100vh;
        }
        
        .page-subtitle {
          color: var(--text-secondary);
          font-size: 16px;
          margin-top: 8px;
        }
        
        .filter-section {
          padding: 20px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .category-filters {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        
        .category-btn {
          padding: 10px 20px;
          border-radius: 25px;
          font-size: 14px;
          font-weight: 500;
          background: var(--background);
          color: var(--text-secondary);
          transition: var(--transition);
        }
        
        .category-btn:hover {
          background: rgba(139, 69, 19, 0.1);
          color: var(--primary);
        }
        
        .category-btn.active {
          background: var(--primary);
          color: white;
        }
        
        .tours-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 28px;
        }
        
        .tour-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 4px 20px var(--shadow);
          transition: var(--transition);
        }
        
        .tour-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 40px var(--shadow-strong);
        }
        
        .tour-image {
          position: relative;
          height: 220px;
          overflow: hidden;
        }
        
        .tour-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s;
        }
        
        .tour-card:hover .tour-image img {
          transform: scale(1.1);
        }
        
        .tour-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: var(--transition);
        }
        
        .tour-card:hover .tour-overlay {
          opacity: 1;
        }
        
        .play-button {
          width: 72px;
          height: 72px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          transform: scale(0.8);
          transition: var(--transition);
        }
        
        .tour-card:hover .play-button {
          transform: scale(1);
        }
        
        .tour-category {
          position: absolute;
          top: 16px;
          left: 16px;
          background: var(--primary);
          color: white;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .tour-content {
          padding: 24px;
        }
        
        .tour-meta {
          display: flex;
          gap: 16px;
          margin-bottom: 12px;
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .tour-meta span {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .tour-content h3 {
          font-size: 20px;
          margin-bottom: 8px;
        }
        
        .tour-description {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 16px;
        }
        
        .tour-highlights {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 20px;
        }
        
        .highlight-tag {
          background: rgba(139, 69, 19, 0.1);
          color: var(--primary);
          padding: 4px 12px;
          border-radius: 15px;
          font-size: 12px;
        }
        
        .tour-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 16px;
          border-top: 1px solid var(--border);
        }
        
        .tour-price {
          display: flex;
          flex-direction: column;
        }
        
        .price-label {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        .price-value {
          font-size: 22px;
          font-weight: 700;
          color: var(--primary);
          font-family: var(--font-heading);
        }
        
        .features-section {
          padding: 80px 0;
          background: var(--background-card);
        }
        
        .features-section .section-header {
          text-align: center;
          margin-bottom: 48px;
        }
        
        .features-section h2 {
          margin-bottom: 8px;
        }
        
        .features-section p {
          color: var(--text-secondary);
        }
        
        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        
        .feature-card {
          text-align: center;
          padding: 32px;
          background: var(--background);
          border-radius: var(--radius-md);
        }
        
        .feature-icon {
          width: 64px;
          height: 64px;
          background: linear-gradient(135deg, rgba(139, 69, 19, 0.1) 0%, rgba(255, 153, 51, 0.1) 100%);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
          color: var(--primary);
        }
        
        .feature-card h3 {
          font-size: 18px;
          margin-bottom: 8px;
        }
        
        .feature-card p {
          font-size: 14px;
          color: var(--text-secondary);
        }
        
        @media (max-width: 768px) {
          .tours-grid {
            grid-template-columns: 1fr;
          }
          
          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `})]})}function ES(){var re,he;const{id:n}=wm(),{user:r}=Vr(),s=zr.find(xe=>xe.id===parseInt(n))||zr[0],[a,c]=k.useState(!0),[u,h]=k.useState(!1),[m,p]=k.useState(0),[g,v]=k.useState(!0),[y,w]=k.useState(!1),[C,P]=k.useState(25),S=s.monuments.map(xe=>Ar.find(pe=>pe.id===xe)).filter(Boolean),T=[{name:"Main Entrance",description:"Welcome to the grand entrance of this magnificent monument.",audio:"Welcome to our virtual tour. This iconic structure represents the rich heritage of India."},{name:"Interior Court",description:"The main courtyard showcases traditional architecture.",audio:"Notice the intricate carvings on the walls. Each design tells a story from centuries ago."},{name:"Central Hall",description:"The heart of the monument features stunning artwork.",audio:"This central hall was used for royal gatherings and important ceremonies."},{name:"Viewpoint",description:"The best viewpoint to capture the monument's beauty.",audio:"From here, you can appreciate the full grandeur of this architectural marvel."}],M=[{question:"When was this monument constructed?",options:["15th Century","16th Century","17th Century","18th Century"],correct:2},{question:"What architectural style is featured here?",options:["Indo-Saracenic","Mughal","Dravidian","All of the above"],correct:3}],[L,D]=k.useState(0),[B,F]=k.useState(null),[Y,ne]=k.useState(!1),K=xe=>{F(xe),ne(!0)};return l.jsxs("div",{className:"virtual-tour-page",children:[l.jsxs("div",{className:"tour-header",children:[l.jsxs(tt,{to:"/tours",className:"back-btn",children:[l.jsx(gv,{size:20}),"Exit Tour"]}),l.jsxs("div",{className:"tour-title",children:[l.jsx("h2",{children:s.name}),l.jsx("span",{className:"tour-category",children:s.category})]}),l.jsxs("div",{className:"tour-progress",children:[l.jsxs("span",{children:[C,"% Complete"]}),l.jsx("div",{className:"progress-bar",children:l.jsx("div",{className:"progress-fill",style:{width:`${C}%`}})})]})]}),l.jsxs("div",{className:"tour-viewport",children:[l.jsxs("div",{className:"tour-scene",children:[l.jsx("img",{src:((re=S[0])==null?void 0:re.image)||s.image,alt:((he=S[0])==null?void 0:he.name)||s.name,className:"scene-image"}),l.jsxs("div",{className:"hotspots",children:[l.jsx(oe.div,{className:"hotspot",animate:{scale:[1,1.2,1]},transition:{repeat:1/0,duration:2},style:{top:"30%",left:"40%"},children:l.jsx(qe,{size:24})}),l.jsx(oe.div,{className:"hotspot",animate:{scale:[1,1.2,1]},transition:{repeat:1/0,duration:2,delay:.5},style:{top:"50%",left:"60%"},children:l.jsx(qe,{size:24})}),l.jsx(oe.div,{className:"hotspot",animate:{scale:[1,1.2,1]},transition:{repeat:1/0,duration:2,delay:1},style:{top:"70%",left:"35%"},children:l.jsx(qe,{size:24})})]}),l.jsx("button",{className:"nav-arrow prev",onClick:()=>p(Math.max(0,m-1)),disabled:m===0,children:l.jsx(hb,{size:24})}),l.jsx("button",{className:"nav-arrow next",onClick:()=>p(Math.min(T.length-1,m+1)),disabled:m===T.length-1,children:l.jsx(Wa,{size:24})}),l.jsx(Ic,{mode:"wait",children:l.jsx(oe.div,{className:"spot-info",initial:{opacity:0,y:20},animate:{opacity:1,y:0},exit:{opacity:0,y:-20},children:l.jsxs("div",{className:"spot-content",children:[l.jsx("h3",{children:T[m].name}),l.jsx("p",{children:T[m].description})]})},m)})]}),l.jsxs("div",{className:"tour-sidebar",children:[l.jsxs("div",{className:"spot-navigation",children:[l.jsx("h4",{children:"Tour Stops"}),l.jsx("div",{className:"spot-list",children:T.map((xe,pe)=>l.jsxs("button",{className:`spot-item ${m===pe?"active":""} ${pe<m?"completed":""}`,onClick:()=>p(pe),children:[l.jsx("span",{className:"spot-number",children:pe<m?l.jsx(Eu,{size:16}):pe+1}),l.jsx("span",{className:"spot-name",children:xe.name})]},pe))})]}),l.jsxs("div",{className:"quick-info",children:[l.jsxs("div",{className:"info-row",children:[l.jsx(Bi,{size:16}),l.jsx("span",{children:s.duration})]}),l.jsxs("div",{className:"info-row",children:[l.jsx(Ut,{size:16,fill:"#FFD700",color:"#FFD700"}),l.jsxs("span",{children:[s.rating," (",s.reviews," reviews)"]})]})]}),(r==null?void 0:r.role)!==ie.TOUR_GUIDE&&l.jsxs("div",{className:"guide-cta",children:[l.jsx(Da,{size:20}),l.jsxs("div",{children:[l.jsx("h5",{children:"Need Help?"}),l.jsx("p",{children:"Chat with a live tour guide"})]}),l.jsx("button",{className:"btn btn-primary btn-sm",children:"Connect"})]})]})]}),l.jsxs("div",{className:"tour-controls",children:[l.jsxs("div",{className:"controls-left",children:[l.jsx("button",{className:"control-btn",onClick:()=>c(!a),children:a?l.jsx(Gb,{size:20}):l.jsx(qi,{size:20})}),l.jsx("button",{className:"control-btn",onClick:()=>h(!u),children:u?l.jsx(vS,{size:20}):l.jsx(mS,{size:20})}),l.jsx("span",{className:"audio-text",children:u?"Audio Off":"Audio On"})]}),l.jsx("div",{className:"controls-center",children:l.jsx("button",{className:"control-btn",onClick:()=>v(!g),children:l.jsx(lm,{size:20})})}),l.jsxs("div",{className:"controls-right",children:[l.jsxs("button",{className:"control-btn quiz-btn",onClick:()=>w(!0),children:[l.jsx(lm,{size:18}),"Take Quiz"]}),l.jsx("button",{className:"control-btn",children:l.jsx(Fb,{size:20})})]})]}),l.jsx(Ic,{children:y&&l.jsx(oe.div,{className:"quiz-modal",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},children:l.jsxs("div",{className:"quiz-content",children:[l.jsxs("div",{className:"quiz-header",children:[l.jsx("h3",{children:"Quick Quiz"}),l.jsx("button",{onClick:()=>w(!1),children:"×"})]}),l.jsxs("div",{className:"quiz-question",children:[l.jsx("p",{className:"question-text",children:M[L].question}),l.jsx("div",{className:"options",children:M[L].options.map((xe,pe)=>l.jsx("button",{className:`option ${B===pe?"selected":""} ${Y?pe===M[L].correct?"correct":"incorrect":""}`,onClick:()=>K(pe),disabled:Y,children:xe},pe))})]}),Y&&l.jsxs("div",{className:"quiz-result",children:[B===M[L].correct?l.jsx("p",{className:"correct",children:"✓ Correct! Great job!"}):l.jsx("p",{className:"incorrect",children:"✗ Not quite. Try the next question!"}),l.jsx("button",{className:"btn btn-primary",onClick:()=>{D((L+1)%M.length),F(null),ne(!1)},children:"Next Question"})]})]})})}),l.jsx("style",{children:`
        .virtual-tour-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: var(--background-dark);
        }
        
        .tour-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .back-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-secondary);
          font-size: 14px;
        }
        
        .back-btn:hover {
          color: var(--primary);
        }
        
        .tour-title {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .tour-title h2 {
          font-size: 18px;
        }
        
        .tour-category {
          background: var(--primary);
          color: white;
          padding: 4px 12px;
          border-radius: 15px;
          font-size: 12px;
        }
        
        .tour-progress {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 14px;
          color: var(--text-secondary);
        }
        
        .progress-bar {
          width: 120px;
          height: 6px;
          background: var(--border);
          border-radius: 3px;
          overflow: hidden;
        }
        
        .progress-fill {
          height: 100%;
          background: var(--accent);
          border-radius: 3px;
          transition: width 0.3s;
        }
        
        .tour-viewport {
          flex: 1;
          display: flex;
          overflow: hidden;
        }
        
        .tour-scene {
          flex: 1;
          position: relative;
          overflow: hidden;
        }
        
        .scene-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .hotspots {
          position: absolute;
          inset: 0;
        }
        
        .hotspot {
          position: absolute;
          width: 48px;
          height: 48px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          box-shadow: 0 4px 20px rgba(139, 69, 19, 0.5);
        }
        
        .nav-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 48px;
          height: 48px;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
          border: none;
        }
        
        .nav-arrow:hover:not(:disabled) {
          background: white;
          transform: translateY(-50%) scale(1.1);
        }
        
        .nav-arrow:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .nav-arrow.prev {
          left: 24px;
        }
        
        .nav-arrow.next {
          right: 24px;
        }
        
        .spot-info {
          position: absolute;
          bottom: 24px;
          left: 24px;
          right: 340px;
          background: rgba(26, 26, 46, 0.95);
          border-radius: var(--radius-md);
          padding: 20px;
          color: white;
        }
        
        .spot-content h3 {
          font-size: 18px;
          margin-bottom: 8px;
        }
        
        .spot-content p {
          font-size: 14px;
          opacity: 0.9;
        }
        
        .tour-sidebar {
          width: 320px;
          background: var(--background-card);
          border-left: 1px solid var(--border);
          display: flex;
          flex-direction: column;
        }
        
        .spot-navigation {
          padding: 20px;
          border-bottom: 1px solid var(--border);
        }
        
        .spot-navigation h4 {
          font-size: 14px;
          margin-bottom: 16px;
          color: var(--text-secondary);
        }
        
        .spot-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .spot-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: var(--background);
          border-radius: var(--radius-sm);
          border: none;
          text-align: left;
          cursor: pointer;
          transition: var(--transition);
        }
        
        .spot-item:hover {
          background: rgba(139, 69, 19, 0.1);
        }
        
        .spot-item.active {
          background: rgba(139, 69, 19, 0.15);
          border-left: 3px solid var(--primary);
        }
        
        .spot-item.completed .spot-number {
          color: var(--accent);
        }
        
        .spot-number {
          width: 24px;
          height: 24px;
          background: var(--border);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 600;
        }
        
        .spot-item.active .spot-number {
          background: var(--primary);
          color: white;
        }
        
        .spot-name {
          font-size: 14px;
        }
        
        .quick-info {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .info-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .guide-cta {
          margin: auto 20px 20px;
          padding: 16px;
          background: linear-gradient(135deg, rgba(139, 69, 19, 0.1) 0%, rgba(255, 153, 51, 0.1) 100%);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .guide-cta svg {
          color: var(--primary);
        }
        
        .guide-cta h5 {
          font-size: 14px;
          margin-bottom: 2px;
        }
        
        .guide-cta p {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        .guide-cta button {
          margin-left: auto;
        }
        
        .tour-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px;
          background: var(--background-card);
          border-top: 1px solid var(--border);
        }
        
        .controls-left,
        .controls-center,
        .controls-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .control-btn {
          width: 40px;
          height: 40px;
          background: var(--background);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          transition: var(--transition);
        }
        
        .control-btn:hover {
          background: rgba(139, 69, 19, 0.1);
          color: var(--primary);
        }
        
        .quiz-btn {
          width: auto;
          padding: 8px 16px;
          gap: 8px;
          background: var(--primary);
          color: white;
        }
        
        .quiz-btn:hover {
          background: var(--primary-dark);
          color: white;
        }
        
        .audio-text {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        /* Quiz Modal */
        .quiz-modal {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
        }
        
        .quiz-content {
          background: var(--background-card);
          border-radius: var(--radius-lg);
          padding: 32px;
          width: 100%;
          max-width: 480px;
        }
        
        .quiz-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        
        .quiz-header button {
          width: 32px;
          height: 32px;
          background: var(--background);
          border-radius: 50%;
          font-size: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .question-text {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 20px;
        }
        
        .options {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .option {
          padding: 14px 16px;
          background: var(--background);
          border: 2px solid var(--border);
          border-radius: var(--radius-sm);
          text-align: left;
          font-size: 15px;
          transition: var(--transition);
        }
        
        .option:hover:not(:disabled) {
          border-color: var(--primary);
        }
        
        .option.selected {
          border-color: var(--primary);
          background: rgba(139, 69, 19, 0.1);
        }
        
        .option.correct {
          border-color: var(--success);
          background: rgba(40, 167, 69, 0.1);
        }
        
        .option.incorrect {
          border-color: var(--error);
          background: rgba(220, 53, 69, 0.1);
        }
        
        .quiz-result {
          margin-top: 24px;
          text-align: center;
        }
        
        .quiz-result p {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 16px;
        }
        
        .quiz-result .correct {
          color: var(--success);
        }
        
        .quiz-result .incorrect {
          color: var(--error);
        }
        
        @media (max-width: 768px) {
          .tour-sidebar {
            display: none;
          }
          
          .spot-info {
            right: 24px;
          }
        }
      `})]})}function PS(){const[n,r]=k.useState(""),[s,a]=k.useState("all"),[c,u]=k.useState(!1),h=["all","Travel Tips","Recommendations","History","Photography"],m=jS.filter(p=>{const g=p.title.toLowerCase().includes(n.toLowerCase())||p.content.toLowerCase().includes(n.toLowerCase()),v=s==="all"||p.category===s;return g&&v});return l.jsxs("div",{className:"discussions-page",children:[l.jsxs("div",{className:"page-header",children:[l.jsx("h1",{className:"page-title",children:"Cultural Discussions"}),l.jsxs("button",{className:"btn btn-primary",onClick:()=>u(!0),children:[l.jsx(La,{size:18}),"New Discussion"]})]}),l.jsxs("div",{className:"filter-bar",children:[l.jsxs("div",{className:"search-box",children:[l.jsx(Ru,{size:18}),l.jsx("input",{type:"text",placeholder:"Search discussions...",value:n,onChange:p=>r(p.target.value)})]}),l.jsx("div",{className:"category-filters",children:h.map(p=>l.jsx("button",{className:`filter-btn ${s===p?"active":""}`,onClick:()=>a(p),children:p==="all"?"All":p},p))})]}),l.jsx("div",{className:"page-content",children:l.jsx("div",{className:"discussions-list",children:m.map((p,g)=>l.jsxs(oe.div,{className:"discussion-card",initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:g*.05},children:[l.jsx("div",{className:"discussion-avatar",children:l.jsx("img",{src:p.avatar,alt:p.author})}),l.jsxs("div",{className:"discussion-content",children:[l.jsxs("div",{className:"discussion-meta",children:[l.jsx("span",{className:"author",children:p.author}),l.jsx("span",{className:"dot",children:"•"}),l.jsx("span",{className:"date",children:p.date}),l.jsx("span",{className:"category-badge",children:p.category})]}),l.jsx("h3",{children:p.title}),l.jsx("p",{children:p.content}),l.jsxs("div",{className:"discussion-stats",children:[l.jsxs("span",{children:[l.jsx(Da,{size:16}),p.replies," replies"]}),l.jsxs("span",{children:[l.jsx(iS,{size:16}),p.likes," likes"]})]})]}),l.jsx(Wa,{size:20,className:"chevron"})]},p.id))})}),c&&l.jsx(oe.div,{className:"modal-overlay",initial:{opacity:0},animate:{opacity:1},onClick:()=>u(!1),children:l.jsxs(oe.div,{className:"new-post-modal",initial:{scale:.9,opacity:0},animate:{scale:1,opacity:1},onClick:p=>p.stopPropagation(),children:[l.jsxs("div",{className:"modal-header",children:[l.jsx("h2",{children:"Start a New Discussion"}),l.jsx("button",{onClick:()=>u(!1),children:"×"})]}),l.jsxs("form",{className:"post-form",children:[l.jsxs("div",{className:"input-group",children:[l.jsx("label",{children:"Title"}),l.jsx("input",{type:"text",placeholder:"What's your question or topic?"})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{children:"Category"}),l.jsx("select",{children:h.slice(1).map(p=>l.jsx("option",{value:p,children:p},p))})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{children:"Content"}),l.jsx("textarea",{placeholder:"Share your thoughts, questions, or experiences...",rows:6})]}),l.jsxs("div",{className:"form-actions",children:[l.jsx("button",{type:"button",className:"btn btn-outline",onClick:()=>u(!1),children:"Cancel"}),l.jsx("button",{type:"submit",className:"btn btn-primary",children:"Post Discussion"})]})]})]})}),l.jsx("style",{children:`
        .discussions-page {
          min-height: 100vh;
        }
        
        .filter-bar {
          padding: 20px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
          display: flex;
          gap: 20px;
          align-items: center;
          flex-wrap: wrap;
        }
        
        .search-box {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 16px;
          background: var(--background);
          border-radius: var(--radius-sm);
          flex: 1;
          max-width: 400px;
        }
        
        .search-box input {
          flex: 1;
          background: transparent;
          font-size: 14px;
        }
        
        .search-box svg {
          color: var(--text-light);
        }
        
        .category-filters {
          display: flex;
          gap:  flex-wrap: wrap8px;
         ;
        }
        
        .filter-btn {
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 13px;
          background: var(--background);
          color: var(--text-secondary);
          transition: var(--transition);
        }
        
        .filter-btn:hover {
          background: rgba(139, 69, 19, 0.1);
          color: var(--primary);
        }
        
        .filter-btn.active {
          background: var(--primary);
          color: white;
        }
        
        .discussions-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .discussion-card {
          display: flex;
          gap: 16px;
          padding: 20px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 12px var(--shadow);
          transition: var(--transition);
          cursor: pointer;
        }
        
        .discussion-card:hover {
          transform: translateX(4px);
          box-shadow: 0 4px 20px var(--shadow-strong);
        }
        
        .discussion-avatar img {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          object-fit: cover;
        }
        
        .discussion-content {
          flex: 1;
        }
        
        .discussion-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
          font-size: 13px;
        }
        
        .author {
          font-weight: 600;
          color: var(--text-primary);
        }
        
        .dot {
          color: var(--text-light);
        }
        
        .date {
          color: var(--text-secondary);
        }
        
        .category-badge {
          background: rgba(139, 69, 19, 0.1);
          color: var(--primary);
          padding: 2px 10px;
          border-radius: 12px;
          font-size: 11px;
        }
        
        .discussion-content h3 {
          font-size: 17px;
          margin-bottom: 6px;
        }
        
        .discussion-content p {
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 12px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .discussion-stats {
          display: flex;
          gap: 20px;
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .discussion-stats span {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .chevron {
          color: var(--text-light);
          align-self: center;
        }
        
        /* Modal */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
          padding: 24px;
        }
        
        .new-post-modal {
          background: var(--background-card);
          border-radius: var(--radius-lg);
          width: 100%;
          max-width: 560px;
          max-height: 90vh;
          overflow-y: auto;
        }
        
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px;
          border-bottom: 1px solid var(--border);
        }
        
        .modal-header button {
          width: 32px;
          height: 32px;
          background: var(--background);
          border-radius: 50%;
          font-size: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .post-form {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .post-form textarea {
          resize: vertical;
          min-height: 120px;
        }
        
        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
        }
        
        @media (max-width: 768px) {
          .filter-bar {
            flex-direction: column;
            align-items: stretch;
          }
          
          .search-box {
            max-width: none;
          }
          
          .discussion-card {
            flex-direction: column;
          }
          
          .discussion-avatar {
            display: none;
          }
          
          .chevron {
            display: none;
          }
        }
      `})]})}function RS(){const[n,r]=k.useState("overview"),s=[{label:"Total Monuments",value:"156",icon:qe,change:"+12%",color:"#8B4513"},{label:"Active Users",value:"12,450",icon:$i,change:"+8%",color:"#FF9933"},{label:"Discussions",value:"1,234",icon:xv,change:"+15%",color:"#138808"},{label:"Total Views",value:"245K",icon:Ri,change:"+22%",color:"#D4AF37"}],a=[{id:"overview",label:"Overview"},{id:"monuments",label:"Monuments"},{id:"tours",label:"Tours"},{id:"users",label:"Users"},{id:"discussions",label:"Discussions"},{id:"settings",label:"Settings"}],c=[{id:1,type:"monument",name:"Gateway of India",status:"pending",date:"2024-01-15"},{id:2,type:"tour",name:"Golden Triangle Tour",status:"pending",date:"2024-01-14"},{id:3,type:"discussion",name:"Best time to visit Varanasi",status:"pending",date:"2024-01-13"}];return l.jsxs("div",{className:"admin-page",children:[l.jsxs("div",{className:"page-header",children:[l.jsx("h1",{className:"page-title",children:"Admin Dashboard"}),l.jsxs("button",{className:"btn btn-primary",children:[l.jsx(La,{size:18}),"Add New"]})]}),l.jsx("div",{className:"admin-tabs",children:a.map(u=>l.jsx("button",{className:`tab ${n===u.id?"active":""}`,onClick:()=>r(u.id),children:u.label},u.id))}),n==="overview"&&l.jsxs(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"admin-content",children:[l.jsx("div",{className:"stats-grid",children:s.map((u,h)=>l.jsxs(oe.div,{className:"stat-card",initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:h*.1},children:[l.jsx("div",{className:"stat-icon",style:{background:`${u.color}15`,color:u.color},children:l.jsx(u.icon,{size:24})}),l.jsxs("div",{className:"stat-info",children:[l.jsx("span",{className:"stat-value",children:u.value}),l.jsx("span",{className:"stat-label",children:u.label})]}),l.jsxs("span",{className:"stat-change",style:{color:"#28A745"},children:[l.jsx(oS,{size:14}),u.change]})]},u.label))}),l.jsxs("div",{className:"pending-section",children:[l.jsx("h2",{children:"Pending Approvals"}),l.jsx("div",{className:"pending-list",children:c.map(u=>l.jsxs("div",{className:"pending-item",children:[l.jsxs("div",{className:"pending-info",children:[l.jsx("span",{className:"pending-type",children:u.type}),l.jsx("h4",{children:u.name}),l.jsx("span",{className:"pending-date",children:u.date})]}),l.jsxs("div",{className:"pending-actions",children:[l.jsx("button",{className:"btn-icon success",children:l.jsx(Eu,{size:18})}),l.jsx("button",{className:"btn-icon danger",children:l.jsx(vb,{size:18})})]})]},u.id))})]}),l.jsxs("div",{className:"activity-section",children:[l.jsx("h2",{children:"Recent Activity"}),l.jsxs("div",{className:"activity-list",children:[l.jsxs("div",{className:"activity-item",children:[l.jsx("div",{className:"activity-dot"}),l.jsxs("div",{className:"activity-content",children:[l.jsx("p",{children:'New monument "Mysore Palace" was added'}),l.jsx("span",{children:"2 hours ago"})]})]}),l.jsxs("div",{className:"activity-item",children:[l.jsx("div",{className:"activity-dot"}),l.jsxs("div",{className:"activity-content",children:[l.jsx("p",{children:'User "Priya Sharma" reached Explorer level'}),l.jsx("span",{children:"5 hours ago"})]})]}),l.jsxs("div",{className:"activity-item",children:[l.jsx("div",{className:"activity-dot"}),l.jsxs("div",{className:"activity-content",children:[l.jsx("p",{children:'Virtual tour "Golden Triangle" was updated'}),l.jsx("span",{children:"1 day ago"})]})]})]})]})]}),n==="monuments"&&l.jsx(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"admin-content",children:l.jsxs("div",{className:"data-table",children:[l.jsxs("div",{className:"table-header",children:[l.jsx("h3",{children:"Manage Monuments"}),l.jsx("div",{className:"table-actions",children:l.jsx("input",{type:"text",placeholder:"Search monuments...",className:"input",style:{maxWidth:"300px"}})})]}),l.jsxs("table",{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{children:"Name"}),l.jsx("th",{children:"Category"}),l.jsx("th",{children:"State"}),l.jsx("th",{children:"UNESCO"}),l.jsx("th",{children:"Actions"})]})}),l.jsx("tbody",{children:Ar.map(u=>l.jsxs("tr",{children:[l.jsx("td",{children:l.jsxs("div",{className:"monument-cell",children:[l.jsx("img",{src:u.image,alt:u.name}),l.jsx("span",{children:u.name})]})}),l.jsx("td",{children:u.category}),l.jsx("td",{children:u.state}),l.jsx("td",{children:u.isUNESCO?"Yes":"No"}),l.jsx("td",{children:l.jsxs("div",{className:"action-btns",children:[l.jsx("button",{className:"btn-icon",children:l.jsx(Pr,{size:16})}),l.jsx("button",{className:"btn-icon",children:l.jsx(Mi,{size:16})})]})})]},u.id))})]})]})}),n==="tours"&&l.jsx(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"admin-content",children:l.jsxs("div",{className:"data-table",children:[l.jsxs("div",{className:"table-header",children:[l.jsx("h3",{children:"Manage Tours"}),l.jsxs("button",{className:"btn btn-primary",children:[l.jsx(La,{size:18})," Add Tour"]})]}),l.jsxs("table",{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{children:"Name"}),l.jsx("th",{children:"Category"}),l.jsx("th",{children:"Duration"}),l.jsx("th",{children:"Price"}),l.jsx("th",{children:"Actions"})]})}),l.jsx("tbody",{children:zr.map(u=>l.jsxs("tr",{children:[l.jsx("td",{children:l.jsxs("div",{className:"monument-cell",children:[l.jsx("img",{src:u.image,alt:u.name}),l.jsx("span",{children:u.name})]})}),l.jsx("td",{children:u.category}),l.jsx("td",{children:u.duration}),l.jsx("td",{children:u.price}),l.jsx("td",{children:l.jsxs("div",{className:"action-btns",children:[l.jsx("button",{className:"btn-icon",children:l.jsx(Pr,{size:16})}),l.jsx("button",{className:"btn-icon",children:l.jsx(Mi,{size:16})})]})})]},u.id))})]})]})}),n==="users"&&l.jsx(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"admin-content",children:l.jsxs("div",{className:"data-table",children:[l.jsxs("div",{className:"table-header",children:[l.jsx("h3",{children:"Manage Users"}),l.jsx("input",{type:"text",placeholder:"Search users...",className:"input",style:{maxWidth:"300px"}})]}),l.jsxs("table",{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{children:"User"}),l.jsx("th",{children:"Email"}),l.jsx("th",{children:"Role"}),l.jsx("th",{children:"Joined"}),l.jsx("th",{children:"Actions"})]})}),l.jsxs("tbody",{children:[l.jsxs("tr",{children:[l.jsx("td",{children:l.jsxs("div",{className:"user-cell",children:[l.jsx("img",{src:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop",alt:"User"}),l.jsx("span",{children:"Priya Sharma"})]})}),l.jsx("td",{children:"priya@heritage.in"}),l.jsx("td",{children:l.jsx("span",{className:"badge badge-primary",children:"Cultural Enthusiast"})}),l.jsx("td",{children:"2024-01-01"}),l.jsx("td",{children:l.jsxs("div",{className:"action-btns",children:[l.jsx("button",{className:"btn-icon",children:l.jsx(Pr,{size:16})}),l.jsx("button",{className:"btn-icon",children:l.jsx(Mi,{size:16})})]})})]}),l.jsxs("tr",{children:[l.jsx("td",{children:l.jsxs("div",{className:"user-cell",children:[l.jsx("img",{src:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop",alt:"User"}),l.jsx("span",{children:"Rajesh Kumar"})]})}),l.jsx("td",{children:"rajesh@heritage.in"}),l.jsx("td",{children:l.jsx("span",{className:"badge badge-accent",children:"Content Creator"})}),l.jsx("td",{children:"2024-01-02"}),l.jsx("td",{children:l.jsxs("div",{className:"action-btns",children:[l.jsx("button",{className:"btn-icon",children:l.jsx(Pr,{size:16})}),l.jsx("button",{className:"btn-icon",children:l.jsx(Mi,{size:16})})]})})]})]})]})]})}),n==="settings"&&l.jsx(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"admin-content",children:l.jsxs("div",{className:"settings-section",children:[l.jsx("h2",{children:"General Settings"}),l.jsxs("div",{className:"settings-card",children:[l.jsxs("div",{className:"setting-item",children:[l.jsxs("div",{className:"setting-info",children:[l.jsx("h4",{children:"Site Name"}),l.jsx("p",{children:"Name displayed in the header and title"})]}),l.jsx("input",{type:"text",className:"input",defaultValue:"Bharat Heritage Explorer"})]}),l.jsxs("div",{className:"setting-item",children:[l.jsxs("div",{className:"setting-info",children:[l.jsx("h4",{children:"Allow New Registrations"}),l.jsx("p",{children:"Enable or disable user registration"})]}),l.jsxs("label",{className:"toggle",children:[l.jsx("input",{type:"checkbox",defaultChecked:!0}),l.jsx("span",{className:"slider"})]})]}),l.jsxs("div",{className:"setting-item",children:[l.jsxs("div",{className:"setting-info",children:[l.jsx("h4",{children:"Moderate Discussions"}),l.jsx("p",{children:"Require approval for new discussion posts"})]}),l.jsxs("label",{className:"toggle",children:[l.jsx("input",{type:"checkbox"}),l.jsx("span",{className:"slider"})]})]})]})]})}),l.jsx("style",{children:`
        .admin-page {
          min-height: 100vh;
        }
        
        .admin-tabs {
          display: flex;
          gap: 8px;
          padding: 16px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
          overflow-x: auto;
        }
        
        .tab {
          padding: 10px 20px;
          border-radius: var(--radius-sm);
          font-size: 14px;
          font-weight: 500;
          background: transparent;
          color: var(--text-secondary);
          white-space: nowrap;
          transition: var(--transition);
        }
        
        .tab:hover {
          background: rgba(139, 69, 19, 0.1);
          color: var(--primary);
        }
        
        .tab.active {
          background: var(--primary);
          color: white;
        }
        
        .admin-content {
          padding: 32px;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }
        
        .stat-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 4px 20px var(--shadow);
        }
        
        .stat-icon {
          width: 56px;
          height: 56px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .stat-info {
          flex: 1;
        }
        
        .stat-value {
          display: block;
          font-size: 28px;
          font-weight: 700;
          font-family: var(--font-heading);
        }
        
        .stat-label {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .stat-change {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 13px;
          font-weight: 600;
        }
        
        .pending-section,
        .activity-section {
          margin-bottom: 32px;
        }
        
        .pending-section h2,
        .activity-section h2 {
          font-size: 20px;
          margin-bottom: 20px;
        }
        
        .pending-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .pending-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 20px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .pending-type {
          font-size: 12px;
          color: var(--primary);
          text-transform: uppercase;
          font-weight: 600;
        }
        
        .pending-info h4 {
          font-size: 15px;
          margin: 4px 0;
        }
        
        .pending-date {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        .pending-actions {
          display: flex;
          gap: 8px;
        }
        
        .btn-icon {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--background);
          transition: var(--transition);
        }
        
        .btn-icon:hover {
          background: rgba(139, 69, 19, 0.1);
        }
        
        .btn-icon.success:hover {
          color: var(--success);
        }
        
        .btn-icon.danger:hover {
          color: var(--error);
        }
        
        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .activity-item {
          display: flex;
          gap: 16px;
        }
        
        .activity-dot {
          width: 10px;
          height: 10px;
          background: var(--primary);
          border-radius: 50%;
          margin-top: 6px;
          flex-shrink: 0;
        }
        
        .activity-content p {
          font-size: 14px;
          margin-bottom: 4px;
        }
        
        .activity-content span {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        /* Data Table */
        .data-table {
          background: var(--background-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 4px 20px var(--shadow);
        }
        
        .table-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 24px;
          border-bottom: 1px solid var(--border);
        }
        
        .table-header h3 {
          font-size: 18px;
        }
        
        table {
          width: 100%;
          border-collapse: collapse;
        }
        
        th, td {
          padding: 14px 20px;
          text-align: left;
        }
        
        th {
          background: var(--background);
          font-size: 13px;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
        }
        
        td {
          border-bottom: 1px solid var(--border);
          font-size: 14px;
        }
        
        .monument-cell,
        .user-cell {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .monument-cell img,
        .user-cell img {
          width: 48px;
          height: 36px;
          border-radius: 6px;
          object-fit: cover;
        }
        
        .user-cell img {
          width: 36px;
          height: 36px;
          border-radius: 50%;
        }
        
        .action-btns {
          display: flex;
          gap: 8px;
        }
        
        /* Settings */
        .settings-section h2 {
          font-size: 20px;
          margin-bottom: 20px;
        }
        
        .settings-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 24px;
          box-shadow: 0 4px 20px var(--shadow);
        }
        
        .setting-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 0;
          border-bottom: 1px solid var(--border);
        }
        
        .setting-item:last-child {
          border-bottom: none;
        }
        
        .setting-info h4 {
          font-size: 15px;
          margin-bottom: 4px;
        }
        
        .setting-info p {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .setting-item .input {
          max-width: 300px;
        }
        
        .toggle {
          position: relative;
          display: inline-block;
          width: 50px;
          height: 26px;
        }
        
        .toggle input {
          opacity: 0;
          width: 0;
          height: 0;
        }
        
        .slider {
          position: absolute;
          cursor: pointer;
          inset: 0;
          background: var(--border);
          border-radius: 26px;
          transition: var(--transition);
        }
        
        .slider:before {
          position: absolute;
          content: "";
          height: 20px;
          width: 20px;
          left: 3px;
          bottom: 3px;
          background: white;
          border-radius: 50%;
          transition: var(--transition);
        }
        
        .toggle input:checked + .slider {
          background: var(--primary);
        }
        
        .toggle input:checked + .slider:before {
          transform: translateX(24px);
        }
        
        @media (max-width: 768px) {
          .admin-content {
            padding: 16px;
          }
          
          .table-header {
            flex-direction: column;
            gap: 12px;
            align-items: flex-start;
          }
        }
      `})]})}function MS(){const[n,r]=k.useState("content"),s=[{label:"Total Articles",value:"45",icon:cm},{label:"Photos Uploaded",value:"230",icon:dc},{label:"Total Views",value:"15.2K",icon:Ri},{label:"Pending Review",value:"5",icon:Bi}],a=[{id:1,title:"The Magnificent Taj Mahal: A Complete Guide",status:"published",views:"5.2K",date:"2024-01-15"},{id:2,title:"Exploring the Ancient Khajuraho Temples",status:"published",views:"3.8K",date:"2024-01-12"},{id:3,title:"Virtual Tour Guide: Red Fort Delhi",status:"draft",views:"-",date:"2024-01-10"},{id:4,title:"Architecture of Hawa Mahal",status:"pending",views:"-",date:"2024-01-08"}],c=[{id:"content",label:"Content",icon:cm},{id:"media",label:"Media Library",icon:dc},{id:"tours",label:"Tour Creator",icon:Ri},{id:"analytics",label:"Analytics",icon:Eu}];return l.jsxs("div",{className:"creator-page",children:[l.jsxs("div",{className:"page-header",children:[l.jsx("h1",{className:"page-title",children:"Content Creator Studio"}),l.jsxs("button",{className:"btn btn-primary",children:[l.jsx(La,{size:18}),"New Article"]})]}),l.jsx("div",{className:"creator-stats",children:s.map((u,h)=>l.jsxs(oe.div,{className:"stat-card",initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:h*.1},children:[l.jsx(u.icon,{size:24,className:"stat-icon"}),l.jsx("div",{className:"stat-value",children:u.value}),l.jsx("div",{className:"stat-label",children:u.label})]},u.label))}),l.jsx("div",{className:"section-tabs",children:c.map(u=>l.jsxs("button",{className:`section-tab ${n===u.id?"active":""}`,onClick:()=>r(u.id),children:[l.jsx(u.icon,{size:18}),u.label]},u.id))}),n==="content"&&l.jsxs(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"creator-content",children:[l.jsxs("div",{className:"content-header",children:[l.jsx("h2",{children:"Your Articles"}),l.jsx("div",{className:"filter-group",children:l.jsxs("select",{children:[l.jsx("option",{children:"All Status"}),l.jsx("option",{children:"Published"}),l.jsx("option",{children:"Draft"}),l.jsx("option",{children:"Pending"})]})})]}),l.jsx("div",{className:"articles-list",children:a.map(u=>l.jsxs("div",{className:"article-card",children:[l.jsxs("div",{className:"article-info",children:[l.jsx("h3",{children:u.title}),l.jsxs("div",{className:"article-meta",children:[l.jsx("span",{className:`status ${u.status}`,children:u.status}),l.jsxs("span",{children:[l.jsx(Bi,{size:14})," ",u.date]}),u.views!=="-"&&l.jsxs("span",{children:[l.jsx(Ri,{size:14})," ",u.views]})]})]}),l.jsxs("div",{className:"article-actions",children:[l.jsx("button",{className:"btn-icon",children:l.jsx(Pr,{size:16})}),l.jsx("button",{className:"btn-icon",children:l.jsx(Ri,{size:16})}),l.jsx("button",{className:"btn-icon",children:l.jsx(Mi,{size:16})})]})]},u.id))})]}),n==="media"&&l.jsxs(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"creator-content",children:[l.jsx("div",{className:"upload-section",children:l.jsxs("div",{className:"upload-area",children:[l.jsx(cS,{size:48}),l.jsx("h3",{children:"Upload Media"}),l.jsx("p",{children:"Drag and drop images or click to browse"}),l.jsx("button",{className:"btn btn-primary",children:"Choose Files"})]})}),l.jsx("div",{className:"media-grid",children:[1,2,3,4,5,6].map(u=>l.jsxs("div",{className:"media-item",children:[l.jsx("img",{src:`https://images.unsplash.com/photo-1564507592333-c60657eea523?w=200&h=200&fit=crop&sig=${u}`,alt:"Media"}),l.jsx("div",{className:"media-overlay",children:l.jsx("button",{className:"btn-icon",children:"View"})})]},u))})]}),n==="tours"&&l.jsx(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"creator-content",children:l.jsxs("div",{className:"tour-creator",children:[l.jsx("h2",{children:"Create New Virtual Tour"}),l.jsxs("div",{className:"tour-form",children:[l.jsxs("div",{className:"form-grid",children:[l.jsxs("div",{className:"input-group",children:[l.jsx("label",{children:"Tour Name"}),l.jsx("input",{type:"text",placeholder:"e.g., Golden Triangle Adventure"})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{children:"Category"}),l.jsxs("select",{children:[l.jsx("option",{children:"Heritage"}),l.jsx("option",{children:"Spiritual"}),l.jsx("option",{children:"Adventure"})]})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{children:"Duration"}),l.jsx("input",{type:"text",placeholder:"e.g., 5 Days / 4 Nights"})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{children:"Price"}),l.jsx("input",{type:"text",placeholder:"e.g., ₹25,000"})]})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{children:"Description"}),l.jsx("textarea",{placeholder:"Describe the tour experience...",rows:4})]}),l.jsxs("div",{className:"input-group",children:[l.jsx("label",{children:"Tour Cover Image"}),l.jsxs("div",{className:"image-upload",children:[l.jsx(dc,{size:32}),l.jsx("span",{children:"Click to upload cover image"})]})]}),l.jsx("button",{className:"btn btn-primary",children:"Create Tour"})]})]})}),n==="analytics"&&l.jsx(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"creator-content",children:l.jsxs("div",{className:"analytics-grid",children:[l.jsxs("div",{className:"analytics-card",children:[l.jsx("h3",{children:"Content Performance"}),l.jsx("div",{className:"chart-placeholder",children:l.jsx("p",{children:"Your articles have reached 15,234 views this month"})})]}),l.jsxs("div",{className:"analytics-card",children:[l.jsx("h3",{children:"Top Performing Content"}),l.jsxs("div",{className:"top-content",children:[l.jsxs("div",{className:"top-item",children:[l.jsx("span",{children:"1"}),l.jsx("p",{children:"The Magnificent Taj Mahal Guide"}),l.jsx("strong",{children:"5.2K views"})]}),l.jsxs("div",{className:"top-item",children:[l.jsx("span",{children:"2"}),l.jsx("p",{children:"Khajuraho Temple Architecture"}),l.jsx("strong",{children:"3.8K views"})]})]})]})]})}),l.jsx("style",{children:`
        .creator-page {
          min-height: 100vh;
        }
        
        .creator-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          padding: 24px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .stat-card {
          text-align: center;
          padding: 20px;
          background: var(--background);
          border-radius: var(--radius-md);
        }
        
        .stat-icon {
          color: var(--primary);
          margin-bottom: 8px;
        }
        
        .stat-value {
          font-size: 28px;
          font-weight: 700;
          font-family: var(--font-heading);
        }
        
        .stat-label {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .section-tabs {
          display: flex;
          gap: 8px;
          padding: 16px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .section-tab {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-radius: var(--radius-sm);
          font-size: 14px;
          font-weight: 500;
          background: transparent;
          color: var(--text-secondary);
          transition: var(--transition);
        }
        
        .section-tab:hover {
          background: rgba(139, 69, 19, 0.1);
          color: var(--primary);
        }
        
        .section-tab.active {
          background: var(--primary);
          color: white;
        }
        
        .creator-content {
          padding: 32px;
        }
        
        .content-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        
        .content-header h2 {
          font-size: 20px;
        }
        
        .filter-group select {
          padding: 8px 16px;
          background: var(--background-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
        }
        
        .articles-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .article-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .article-info h3 {
          font-size: 16px;
          margin-bottom: 8px;
        }
        
        .article-meta {
          display: flex;
          gap: 16px;
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .article-meta span {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .status {
          padding: 2px 10px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .status.published {
          background: rgba(40, 167, 69, 0.15);
          color: var(--success);
        }
        
        .status.draft {
          background: rgba(102, 102, 102, 0.15);
          color: var(--text-secondary);
        }
        
        .status.pending {
          background: rgba(255, 153, 51, 0.15);
          color: #cc7a00;
        }
        
        .article-actions {
          display: flex;
          gap: 8px;
        }
        
        .btn-icon {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--background);
          transition: var(--transition);
        }
        
        .btn-icon:hover {
          background: rgba(139, 69, 19, 0.1);
        }
        
        /* Upload Section */
        .upload-section {
          margin-bottom: 32px;
        }
        
        .upload-area {
          border: 2px dashed var(--border);
          border-radius: var(--radius-md);
          padding: 60px;
          text-align: center;
          background: var(--background-card);
        }
        
        .upload-area svg {
          color: var(--text-light);
          margin-bottom: 16px;
        }
        
        .upload-area h3 {
          font-size: 18px;
          margin-bottom: 8px;
        }
        
        .upload-area p {
          color: var(--text-secondary);
          margin-bottom: 20px;
        }
        
        .media-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 16px;
        }
        
        .media-item {
          position: relative;
          aspect-ratio: 1;
          border-radius: var(--radius-md);
          overflow: hidden;
        }
        
        .media-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .media-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: var(--transition);
        }
        
        .media-item:hover .media-overlay {
          opacity: 1;
        }
        
        /* Tour Creator */
        .tour-creator h2 {
          font-size: 20px;
          margin-bottom: 24px;
        }
        
        .tour-form {
          background: var(--background-card);
          padding: 32px;
          border-radius: var(--radius-md);
          box-shadow: 0 4px 20px var(--shadow);
        }
        
        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 20px;
        }
        
        .tour-form .input-group {
          margin-bottom: 20px;
        }
        
        .image-upload {
          border: 2px dashed var(--border);
          border-radius: var(--radius-md);
          padding: 40px;
          text-align: center;
          cursor: pointer;
        }
        
        .image-upload svg {
          color: var(--text-light);
          margin-bottom: 8px;
        }
        
        .image-upload span {
          display: block;
          color: var(--text-secondary);
          font-size: 14px;
        }
        
        /* Analytics */
        .analytics-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }
        
        .analytics-card {
          background: var(--background-card);
          padding: 24px;
          border-radius: var(--radius-md);
          box-shadow: 0 4px 20px var(--shadow);
        }
        
        .analytics-card h3 {
          font-size: 16px;
          margin-bottom: 16px;
        }
        
        .chart-placeholder {
          padding: 40px;
          background: var(--background);
          border-radius: var(--radius-sm);
          text-align: center;
          color: var(--text-secondary);
        }
        
        .top-content {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .top-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: var(--background);
          border-radius: var(--radius-sm);
        }
        
        .top-item span {
          width: 24px;
          height: 24px;
          background: var(--primary);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 600;
        }
        
        .top-item p {
          flex: 1;
          font-size: 14px;
        }
        
        .top-item strong {
          color: var(--primary);
        }
        
        @media (max-width: 768px) {
          .creator-stats {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .form-grid,
          .analytics-grid {
            grid-template-columns: 1fr;
          }
        }
      `})]})}function AS(){const[n,r]=k.useState("live"),s=[{label:"Active Tours",value:"3",icon:hc},{label:"Total Viewers",value:"156",icon:$i},{label:"Avg Rating",value:"4.8",icon:Ut},{label:"Sessions",value:"45",icon:Ha}],a=[{id:1,name:"Taj Mahal Virtual Tour",viewers:45,status:"live",rating:4.9},{id:2,name:"Red Fort Heritage Walk",viewers:32,status:"live",rating:4.7},{id:3,name:"Golden Triangle Experience",viewers:0,status:"scheduled",rating:4.8}],c=[{user:"Priya Sharma",rating:5,comment:"Amazing tour! Learned so much about the history.",date:"2 hours ago"},{user:"Rahul Verma",rating:5,comment:"The guide was very knowledgeable and engaging.",date:"5 hours ago"},{user:"Anjali Patel",rating:4,comment:"Great experience, would recommend!",date:"1 day ago"}];return l.jsxs("div",{className:"tourguide-page",children:[l.jsxs("div",{className:"page-header",children:[l.jsx("h1",{className:"page-title",children:"Tour Guide Studio"}),l.jsxs("button",{className:"btn btn-primary",children:[l.jsx(hc,{size:18}),"Start Live Tour"]})]}),l.jsx("div",{className:"guide-stats",children:s.map((u,h)=>l.jsxs(oe.div,{className:"stat-card",initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:h*.1},children:[l.jsx(u.icon,{size:24,className:"stat-icon"}),l.jsx("div",{className:"stat-value",children:u.value}),l.jsx("div",{className:"stat-label",children:u.label})]},u.label))}),l.jsxs("div",{className:"guide-content",children:[l.jsxs("div",{className:"live-section",children:[l.jsx("div",{className:"section-header",children:l.jsxs("h2",{children:[l.jsx("span",{className:"live-indicator"}),"Live & Scheduled Tours"]})}),l.jsx("div",{className:"tours-list",children:a.map(u=>l.jsxs("div",{className:`tour-item ${u.status}`,children:[l.jsxs("div",{className:"tour-status",children:[u.status==="live"&&l.jsx("span",{className:"status-badge live",children:"LIVE"}),u.status==="scheduled"&&l.jsx("span",{className:"status-badge scheduled",children:"Scheduled"})]}),l.jsx("h3",{children:u.name}),l.jsxs("div",{className:"tour-meta",children:[u.status==="live"&&l.jsxs("span",{children:[l.jsx($i,{size:14})," ",u.viewers," watching"]}),l.jsxs("span",{children:[l.jsx(Ut,{size:14,fill:"#FFD700",color:"#FFD700"})," ",u.rating]})]}),l.jsx("div",{className:"tour-actions",children:u.status==="live"?l.jsxs(l.Fragment,{children:[l.jsxs("button",{className:"btn btn-primary btn-sm",children:[l.jsx(Wb,{size:14})," Manage"]}),l.jsxs("button",{className:"btn btn-outline btn-sm",children:[l.jsx(Da,{size:14})," Chat"]})]}):l.jsxs("button",{className:"btn btn-outline btn-sm",children:[l.jsx(qi,{size:14})," Start Now"]})})]},u.id))})]}),l.jsxs("div",{className:"reviews-section",children:[l.jsx("h2",{children:"Recent Reviews"}),l.jsx("div",{className:"reviews-list",children:c.map((u,h)=>l.jsxs("div",{className:"review-card",children:[l.jsxs("div",{className:"review-header",children:[l.jsx("span",{className:"reviewer-name",children:u.user}),l.jsx("div",{className:"review-rating",children:[...Array(5)].map((m,p)=>l.jsx(Ut,{size:14,fill:p<u.rating?"#FFD700":"none",color:"#FFD700"},p))})]}),l.jsxs("p",{className:"review-comment",children:['"',u.comment,'"']}),l.jsx("span",{className:"review-date",children:u.date})]},h))})]})]}),l.jsxs("div",{className:"quick-actions",children:[l.jsx("h2",{children:"Quick Actions"}),l.jsxs("div",{className:"actions-grid",children:[l.jsxs("button",{className:"action-card",children:[l.jsx(hc,{size:32}),l.jsx("span",{children:"Start New Tour"})]}),l.jsxs("button",{className:"action-card",children:[l.jsx(za,{size:32}),l.jsx("span",{children:"Join Live Chat"})]}),l.jsxs("button",{className:"action-card",children:[l.jsx(Da,{size:32}),l.jsx("span",{children:"View Messages"})]}),l.jsxs("button",{className:"action-card",children:[l.jsx(Mu,{size:32}),l.jsx("span",{children:"Settings"})]})]})]}),l.jsxs("div",{className:"audio-section",children:[l.jsx("h2",{children:"Audio Guide Management"}),l.jsxs("div",{className:"audio-list",children:[l.jsxs("div",{className:"audio-item",children:[l.jsxs("div",{className:"audio-info",children:[l.jsx("h4",{children:"Taj Mahal - Main Entrance"}),l.jsx("p",{children:"Duration: 2:30 | Language: English"})]}),l.jsxs("div",{className:"audio-controls",children:[l.jsx("button",{className:"btn btn-outline btn-sm",children:"Edit"}),l.jsx("button",{className:"btn btn-primary btn-sm",children:"Preview"})]})]}),l.jsxs("div",{className:"audio-item",children:[l.jsxs("div",{className:"audio-info",children:[l.jsx("h4",{children:"Red Fort - Diwan-i-Khas"}),l.jsx("p",{children:"Duration: 3:15 | Language: English"})]}),l.jsxs("div",{className:"audio-controls",children:[l.jsx("button",{className:"btn btn-outline btn-sm",children:"Edit"}),l.jsx("button",{className:"btn btn-primary btn-sm",children:"Preview"})]})]})]})]}),l.jsx("style",{children:`
        .tourguide-page {
          min-height: 100vh;
        }
        
        .guide-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          padding: 24px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .stat-card {
          text-align: center;
          padding: 20px;
          background: var(--background);
          border-radius: var(--radius-md);
        }
        
        .stat-icon {
          color: var(--primary);
          margin-bottom: 8px;
        }
        
        .stat-value {
          font-size: 28px;
          font-weight: 700;
          font-family: var(--font-heading);
        }
        
        .stat-label {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .guide-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 24px;
          padding: 32px;
        }
        
        .section-header {
          margin-bottom: 20px;
        }
        
        .section-header h2 {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 20px;
        }
        
        .live-indicator {
          width: 12px;
          height: 12px;
          background: #DC3545;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        .tours-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .tour-item {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 20px;
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .tour-status {
          margin-bottom: 12px;
        }
        
        .status-badge {
          padding: 4px 12px;
          border-radius: 15px;
          font-size: 11px;
          font-weight: 600;
        }
        
        .status-badge.live {
          background: rgba(220, 53, 69, 0.15);
          color: #DC3545;
        }
        
        .status-badge.scheduled {
          background: rgba(255, 153, 51, 0.15);
          color: #cc7a00;
        }
        
        .tour-item h3 {
          font-size: 17px;
          margin-bottom: 8px;
        }
        
        .tour-meta {
          display: flex;
          gap: 16px;
          font-size: 13px;
          color: var(--text-secondary);
          margin-bottom: 16px;
        }
        
        .tour-meta span {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .tour-actions {
          display: flex;
          gap: 12px;
        }
        
        .btn-sm {
          padding: 8px 16px;
          font-size: 13px;
        }
        
        /* Reviews */
        .reviews-section h2 {
          font-size: 20px;
          margin-bottom: 20px;
        }
        
        .reviews-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .review-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          padding: 16px;
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .review-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }
        
        .reviewer-name {
          font-weight: 600;
          font-size: 14px;
        }
        
        .review-rating {
          display: flex;
          gap: 2px;
        }
        
        .review-comment {
          font-size: 14px;
          color: var(--text-secondary);
          font-style: italic;
          margin-bottom: 8px;
        }
        
        .review-date {
          font-size: 12px;
          color: var(--text-light);
        }
        
        /* Quick Actions */
        .quick-actions {
          padding: 0 32px 32px;
        }
        
        .quick-actions h2 {
          font-size: 20px;
          margin-bottom: 20px;
        }
        
        .actions-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        
        .action-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          padding: 24px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 12px var(--shadow);
          transition: var(--transition);
        }
        
        .action-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 4px 20px var(--shadow-strong);
        }
        
        .action-card svg {
          color: var(--primary);
        }
        
        .action-card span {
          font-size: 14px;
          font-weight: 500;
        }
        
        /* Audio Section */
        .audio-section {
          padding: 0 32px 32px;
        }
        
        .audio-section h2 {
          font-size: 20px;
          margin-bottom: 20px;
        }
        
        .audio-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .audio-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 20px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .audio-info h4 {
          font-size: 15px;
          margin-bottom: 4px;
        }
        
        .audio-info p {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .audio-controls {
          display: flex;
          gap: 12px;
        }
        
        @media (max-width: 1024px) {
          .guide-content {
            grid-template-columns: 1fr;
          }
          
          .actions-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (max-width: 768px) {
          .guide-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `})]})}function zS(){const{user:n,logout:r}=Vr(),[s,a]=k.useState("overview"),c=[{id:1,name:"First Steps",description:"Complete your first virtual tour",icon:Aa,earned:!0},{id:2,name:"Explorer",description:"Visit 10 monuments",icon:qe,earned:!0},{id:3,name:"History Buff",description:"Read 50 articles",icon:Uc,earned:!0},{id:4,name:"Culture Champion",description:"Complete 5 heritage tours",icon:ab,earned:!1},{id:5,name:"Expert Guide",description:"Earn 100 5-star reviews",icon:Ut,earned:!1}],u=[{id:1,name:"Taj Mahal",location:"Agra, Uttar Pradesh",image:"https://images.unsplash.com/photo-1564507592333-c60657eea523?w=200&h=150&fit=crop"},{id:2,name:"Hawa Mahal",location:"Jaipur, Rajasthan",image:"https://images.unsplash.com/photo-1477587458883-47145ed94245?w=200&h=150&fit=crop"},{id:3,name:"Varanasi Ghats",location:"Varanasi, Uttar Pradesh",image:"https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=200&h=150&fit=crop"}],h=[{id:1,name:"Golden Triangle Tour",date:"2024-01-10",rating:5},{id:2,name:"Spiritual Varanasi",date:"2024-01-05",rating:5}],m=p=>{switch(p){case ie.ADMIN:return"Administrator";case ie.CULTURAL_ENTHUSIAST:return"Cultural Enthusiast";case ie.CONTENT_CREATOR:return"Content Creator";case ie.TOUR_GUIDE:return"Tour Guide";default:return"User"}};return l.jsxs("div",{className:"profile-page",children:[l.jsxs("div",{className:"profile-header",children:[l.jsx("div",{className:"profile-cover",children:l.jsx("div",{className:"cover-gradient"})}),l.jsxs("div",{className:"profile-info",children:[l.jsx("div",{className:"avatar-section",children:l.jsxs("div",{className:"avatar",children:[l.jsx("img",{src:n==null?void 0:n.avatar,alt:n==null?void 0:n.name}),l.jsx("button",{className:"avatar-edit",children:l.jsx(ub,{size:16})})]})}),l.jsxs("div",{className:"profile-details",children:[l.jsx("h1",{children:n==null?void 0:n.name}),l.jsx("p",{className:"profile-role",children:m(n==null?void 0:n.role)}),l.jsxs("p",{className:"profile-email",children:[l.jsx(vv,{size:16}),n==null?void 0:n.email]})]}),l.jsxs("div",{className:"profile-actions",children:[l.jsxs("button",{className:"btn btn-outline",children:[l.jsx(Pr,{size:16}),"Edit Profile"]}),l.jsxs("button",{className:"btn btn-ghost",onClick:r,children:[l.jsx(Mu,{size:16}),"Logout"]})]})]})]}),l.jsxs("div",{className:"profile-stats",children:[l.jsxs("div",{className:"stat",children:[l.jsx("span",{className:"stat-value",children:"24"}),l.jsx("span",{className:"stat-label",children:"Tours Completed"})]}),l.jsxs("div",{className:"stat",children:[l.jsx("span",{className:"stat-value",children:"56"}),l.jsx("span",{className:"stat-label",children:"Places Visited"})]}),l.jsxs("div",{className:"stat",children:[l.jsx("span",{className:"stat-value",children:"12"}),l.jsx("span",{className:"stat-label",children:"Achievements"})]}),l.jsxs("div",{className:"stat",children:[l.jsx("span",{className:"stat-value",children:"4.8"}),l.jsx("span",{className:"stat-label",children:"Avg Rating"})]})]}),l.jsxs("div",{className:"profile-tabs",children:[l.jsx("button",{className:`tab ${s==="overview"?"active":""}`,onClick:()=>a("overview"),children:"Overview"}),l.jsx("button",{className:`tab ${s==="favorites"?"active":""}`,onClick:()=>a("favorites"),children:"Favorites"}),l.jsx("button",{className:`tab ${s==="achievements"?"active":""}`,onClick:()=>a("achievements"),children:"Achievements"}),l.jsx("button",{className:`tab ${s==="history"?"active":""}`,onClick:()=>a("history"),children:"History"})]}),l.jsxs("div",{className:"profile-content",children:[s==="overview"&&l.jsxs(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"overview-content",children:[l.jsxs("div",{className:"section",children:[l.jsx("h2",{children:"About"}),l.jsx("p",{children:"Passionate about exploring and preserving Indian heritage. Dedicated to sharing the rich culture and history of India with the world."})]}),l.jsxs("div",{className:"section",children:[l.jsx("h2",{children:"Recent Activity"}),l.jsxs("div",{className:"activity-list",children:[l.jsxs("div",{className:"activity-item",children:[l.jsx(Aa,{size:20}),l.jsxs("div",{children:[l.jsx("h4",{children:"Completed Golden Triangle Tour"}),l.jsx("p",{children:"2 days ago"})]})]}),l.jsxs("div",{className:"activity-item",children:[l.jsx(Pu,{size:20}),l.jsxs("div",{children:[l.jsx("h4",{children:"Saved Taj Mahal to favorites"}),l.jsx("p",{children:"1 week ago"})]})]}),l.jsxs("div",{className:"activity-item",children:[l.jsx(Uc,{size:20}),l.jsxs("div",{children:[l.jsx("h4",{children:'Read "History of Mughal Architecture"'}),l.jsx("p",{children:"2 weeks ago"})]})]})]})]})]}),s==="favorites"&&l.jsxs(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"favorites-content",children:[l.jsx("h2",{children:"Favorite Monuments"}),l.jsx("div",{className:"favorites-grid",children:u.map(p=>l.jsxs("div",{className:"favorite-card",children:[l.jsx("img",{src:p.image,alt:p.name}),l.jsxs("div",{className:"favorite-info",children:[l.jsx("h4",{children:p.name}),l.jsx("p",{children:p.location})]})]},p.id))})]}),s==="achievements"&&l.jsxs(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"achievements-content",children:[l.jsx("h2",{children:"Your Achievements"}),l.jsx("div",{className:"achievements-grid",children:c.map(p=>l.jsxs("div",{className:`achievement-card ${p.earned?"earned":"locked"}`,children:[l.jsx("div",{className:"achievement-icon",children:l.jsx(p.icon,{size:28})}),l.jsx("h4",{children:p.name}),l.jsx("p",{children:p.description}),p.earned&&l.jsx("span",{className:"earned-badge",children:"✓ Earned"})]},p.id))})]}),s==="history"&&l.jsxs(oe.div,{initial:{opacity:0},animate:{opacity:1},className:"history-content",children:[l.jsx("h2",{children:"Completed Tours"}),l.jsx("div",{className:"history-list",children:h.map(p=>l.jsxs("div",{className:"history-item",children:[l.jsxs("div",{className:"history-info",children:[l.jsx("h4",{children:p.name}),l.jsxs("p",{children:["Completed on ",p.date]})]}),l.jsx("div",{className:"history-rating",children:[...Array(5)].map((g,v)=>l.jsx(Ut,{size:16,fill:v<p.rating?"#FFD700":"none",color:"#FFD700"},v))})]},p.id))})]})]}),l.jsx("style",{children:`
        .profile-page {
          min-height: 100vh;
        }
        
        .profile-header {
          position: relative;
          margin-bottom: 80px;
        }
        
        .profile-cover {
          height: 200px;
          position: relative;
          overflow: hidden;
        }
        
        .cover-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 50%, #4a2810 100%);
        }
        
        .profile-info {
          position: absolute;
          bottom: -60px;
          left: 0;
          right: 0;
          padding: 0 32px;
          display: flex;
          align-items: flex-end;
          gap: 24px;
        }
        
        .avatar-section {
          flex-shrink: 0;
        }
        
        .avatar {
          width: 140px;
          height: 140px;
          border-radius: 50%;
          overflow: hidden;
          border: 4px solid var(--background-card);
          position: relative;
        }
        
        .avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .avatar-edit {
          position: absolute;
          bottom: 8px;
          right: 8px;
          width: 36px;
          height: 36px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          border: 2px solid white;
        }
        
        .profile-details {
          flex: 1;
          padding-bottom: 12px;
        }
        
        .profile-details h1 {
          font-size: 28px;
          margin-bottom: 4px;
        }
        
        .profile-role {
          color: var(--primary);
          font-weight: 600;
          margin-bottom: 8px;
        }
        
        .profile-email {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-secondary);
          font-size: 14px;
        }
        
        .profile-actions {
          display: flex;
          gap: 12px;
          padding-bottom: 12px;
        }
        
        .profile-stats {
          display: flex;
          justify-content: center;
          gap: 48px;
          padding: 24px 32px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .stat {
          text-align: center;
        }
        
        .stat-value {
          display: block;
          font-size: 28px;
          font-weight: 700;
          font-family: var(--font-heading);
          color: var(--primary);
        }
        
        .stat-label {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .profile-tabs {
          display: flex;
          justify-content: center;
          gap: 8px;
          padding: 16px;
          background: var(--background-card);
          border-bottom: 1px solid var(--border);
        }
        
        .tab {
          padding: 10px 24px;
          border-radius: 25px;
          font-size: 14px;
          font-weight: 500;
          background: transparent;
          color: var(--text-secondary);
          transition: var(--transition);
        }
        
        .tab:hover {
          background: rgba(139, 69, 19, 0.1);
          color: var(--primary);
        }
        
        .tab.active {
          background: var(--primary);
          color: white;
        }
        
        .profile-content {
          padding: 32px;
          max-width: 900px;
          margin: 0 auto;
        }
        
        .section {
          margin-bottom: 32px;
        }
        
        .section h2,
        .profile-content h2 {
          font-size: 20px;
          margin-bottom: 16px;
        }
        
        .section p {
          color: var(--text-secondary);
          line-height: 1.7;
        }
        
        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .activity-item {
          display: flex;
          gap: 16px;
          padding: 16px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .activity-item svg {
          color: var(--primary);
        }
        
        .activity-item h4 {
          font-size: 14px;
          margin-bottom: 4px;
        }
        
        .activity-item p {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        /* Favorites */
        .favorites-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 20px;
        }
        
        .favorite-card {
          background: var(--background-card);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .favorite-card img {
          width: 100%;
          height: 150px;
          object-fit: cover;
        }
        
        .favorite-info {
          padding: 16px;
        }
        
        .favorite-info h4 {
          font-size: 15px;
          margin-bottom: 4px;
        }
        
        .favorite-info p {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        /* Achievements */
        .achievements-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 16px;
        }
        
        .achievement-card {
          padding: 24px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          text-align: center;
          box-shadow: 0 2px 12px var(--shadow);
          position: relative;
        }
        
        .achievement-card.locked {
          opacity: 0.5;
        }
        
        .achievement-icon {
          width: 56px;
          height: 56px;
          background: rgba(139, 69, 19, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 12px;
          color: var(--primary);
        }
        
        .achievement-card.locked .achievement-icon {
          background: var(--border);
          color: var(--text-light);
        }
        
        .achievement-card h4 {
          font-size: 14px;
          margin-bottom: 4px;
        }
        
        .achievement-card p {
          font-size: 12px;
          color: var(--text-secondary);
        }
        
        .earned-badge {
          display: inline-block;
          margin-top: 12px;
          padding: 4px 12px;
          background: rgba(40, 167, 69, 0.15);
          color: var(--success);
          border-radius: 15px;
          font-size: 12px;
          font-weight: 600;
        }
        
        /* History */
        .history-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .history-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 20px;
          background: var(--background-card);
          border-radius: var(--radius-md);
          box-shadow: 0 2px 12px var(--shadow);
        }
        
        .history-info h4 {
          font-size: 15px;
          margin-bottom: 4px;
        }
        
        .history-info p {
          font-size: 13px;
          color: var(--text-secondary);
        }
        
        .history-rating {
          display: flex;
          gap: 2px;
        }
        
        @media (max-width: 768px) {
          .profile-info {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          
          .profile-details {
            padding-bottom: 0;
          }
          
          .profile-actions {
            padding-bottom: 0;
          }
          
          .profile-stats {
            flex-wrap: wrap;
            gap: 24px;
          }
        }
      `})]})}function fa({children:n,allowedRoles:r}){const{user:s,isLoading:a}=Vr();return a?l.jsxs("div",{className:"loading-screen",children:[l.jsx("div",{className:"loading-spinner"}),l.jsx("p",{children:"Loading..."})]}):s?r&&!r.includes(s.role)?l.jsx(ba,{to:"/",replace:!0}):n:l.jsx(ba,{to:"/login",replace:!0})}function DS(){const{user:n}=Vr();return l.jsxs(N0,{children:[l.jsx(pt,{path:"/login",element:n?l.jsx(ba,{to:"/",replace:!0}):l.jsx(wS,{})}),l.jsxs(pt,{path:"/",element:l.jsx(fa,{allowedRoles:[ie.ADMIN,ie.CULTURAL_ENTHUSIAST,ie.CONTENT_CREATOR,ie.TOUR_GUIDE],children:l.jsx(yS,{})}),children:[l.jsx(pt,{index:!0,element:l.jsx(SS,{})}),l.jsx(pt,{path:"monuments",element:l.jsx(NS,{})}),l.jsx(pt,{path:"monuments/:id",element:l.jsx(CS,{})}),l.jsx(pt,{path:"tours",element:l.jsx(TS,{})}),l.jsx(pt,{path:"tours/:id",element:l.jsx(ES,{})}),l.jsx(pt,{path:"discussions",element:l.jsx(PS,{})}),l.jsx(pt,{path:"profile",element:l.jsx(zS,{})}),l.jsx(pt,{path:"admin",element:l.jsx(fa,{allowedRoles:[ie.ADMIN],children:l.jsx(RS,{})})}),l.jsx(pt,{path:"content-creator",element:l.jsx(fa,{allowedRoles:[ie.CONTENT_CREATOR,ie.ADMIN],children:l.jsx(MS,{})})}),l.jsx(pt,{path:"tour-guide",element:l.jsx(fa,{allowedRoles:[ie.TOUR_GUIDE,ie.ADMIN],children:l.jsx(AS,{})})})]}),l.jsx(pt,{path:"*",element:l.jsx(ba,{to:"/",replace:!0})})]})}function LS(){return l.jsx(Q0,{children:l.jsx(i1,{children:l.jsx(DS,{})})})}Ny.createRoot(document.getElementById("root")).render(l.jsx(k.StrictMode,{children:l.jsx(LS,{})}));
