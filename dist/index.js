"use strict";var q=function(a,r){return function(){try{return r||a((r={exports:{}}).exports,r),r.exports}catch(e){throw r=0,e}}};var p=q(function(b,g){"use strict";var l=require("@stdlib/assert-is-array"),s=require("@stdlib/assert-is-plain-object"),f=require("@stdlib/string-format"),h=require("@stdlib/utils-copy"),c=require("@stdlib/utils-json-pointer-base-resolve-token");function w(a,r){var e,v,i,u,t,n,o;if(!s(a)&&!l(a))throw new TypeError(f("invalid argument. First argument must be an object or an array. Value: `%s`.",a));if(r.length===0)throw new Error("invalid argument. Cannot unset the root of a document.");for(u=h(a,1),e=u,o=0;o<r.length-1;o++){if(i=r[o],t=c(e,i),n=e[t],!s(n)&&!l(n))throw new TypeError(f("invalid argument. Path references a non-traversable value at token `%s`.",i));v=h(n,1),e[t]=v,e=v}return i=r[r.length-1],t=c(e,i),l(e)?e.splice(t,1):delete e[t],u}g.exports=w});var y=p();module.exports=y;
/**
* @license Apache-2.0
*
* Copyright (c) 2026 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
//# sourceMappingURL=index.js.map
