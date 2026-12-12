<!--

@license Apache-2.0

Copyright (c) 2026 The Stdlib Authors.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

   http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

-->


<details>
  <summary>
    About stdlib...
  </summary>
  <p>We believe in a future in which the web is a preferred environment for numerical computation. To help realize this future, we've built stdlib. stdlib is a standard library, with an emphasis on numerical and scientific computation, written in JavaScript (and C) for execution in browsers and in Node.js.</p>
  <p>The library is fully decomposable, being architected in such a way that you can swap out and mix and match APIs and functionality to cater to your exact preferences and use cases.</p>
  <p>When you use stdlib, you can be absolutely certain that you are using the most thorough, rigorous, well-written, studied, documented, tested, measured, and high-quality code out there.</p>
  <p>To join us in bringing numerical computing to the web, get started by checking us out on <a href="https://github.com/stdlib-js/stdlib">GitHub</a>, and please consider <a href="https://opencollective.com/stdlib">financially supporting stdlib</a>. We greatly appreciate your continued support!</p>
</details>

# unset

[![NPM version][npm-image]][npm-url] [![Build Status][test-image]][test-url] [![Coverage Status][coverage-image]][coverage-url] <!-- [![dependencies][dependencies-image]][dependencies-url] -->

> Immutably unset a value according to a specified document path using structural sharing.

<!-- Section to include introductory text. Make sure to keep an empty line after the intro `section` element and another before the `/section` close. -->

<section class="intro">

This function immutably unsets a value according to a specified document path. Only objects and arrays along the path are shallow-cloned; all other subtrees retain their original references (structural sharing).

</section>

<!-- /.intro -->

<!-- Package usage documentation. -->

<section class="installation">

## Installation

```bash
npm install @stdlib/utils-json-patch-base-unset
```

Alternatively,

-   To load the package in a website via a `script` tag without installation and bundlers, use the [ES Module][es-module] available on the [`esm`][esm-url] branch (see [README][esm-readme]).
-   If you are using Deno, visit the [`deno`][deno-url] branch (see [README][deno-readme] for usage intructions).
-   For use in Observable, or in browser/node environments, use the [Universal Module Definition (UMD)][umd] build available on the [`umd`][umd-url] branch (see [README][umd-readme]).

The [branches.md][branches-url] file summarizes the available branches and displays a diagram illustrating their relationships.

To view installation and usage instructions specific to each branch build, be sure to explicitly navigate to the respective README files on each branch, as linked to above.

</section>

<section class="usage">

## Usage

```javascript
var unset = require( '@stdlib/utils-json-patch-base-unset' );
```

#### unset( document, tokens )

Immutably unsets a value according to a specified document path using structural sharing.

```javascript
var doc = {
    'a': {
        'b': 1,
        'c': 2
    }
};
var out = unset( doc, [ 'a', 'b' ] );
// returns { 'a': { 'c': 2 } }

var bool = ( doc.a === out.a );
// returns false

bool = ( doc === out );
// returns false
```

When the target container is an array, the element at the resolved index is removed, shifting subsequent elements left.

```javascript
var doc = {
    'a': [ 1, 2, 3 ]
};
var out = unset( doc, [ 'a', '1' ] );
// returns { 'a': [ 1, 3 ] }
```

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

## Notes

-   Only objects and arrays along the path are shallow-cloned. All other subtrees keep their original references (structural sharing).
-   The function assumes that `tokens` contains valid, safe reference tokens (e.g., excluding `__proto__`, `constructor`, and `prototype`).
-   When the target container is an array, the element at the resolved index is removed via `splice( index, 1 )`, shifting subsequent elements left.
-   The function throws a `TypeError` if the first argument is not a plain object or an array.
-   The function throws an `Error` if `tokens` is empty (i.e., a root pointer), as the root of a document cannot be unset.
-   The function throws a `TypeError` if an intermediate path segment references a non-traversable value (e.g., a string or number).

</section>

<!-- /.notes -->

<!-- Package usage examples. -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var unset = require( '@stdlib/utils-json-patch-base-unset' );

// Unset a value at a shallow path:
var doc = {
    'a': 1,
    'b': 2
};
var out = unset( doc, [ 'a' ] );
console.log( out );
/* =>
    {
        'b': 2
    }
*/

// Unset a value at a deep path:
doc = {
    'a': {
        'b': {
            'c': 1,
            'd': 2
        }
    }
};
out = unset( doc, [ 'a', 'b', 'c' ] );
console.log( out );
/* =>
    {
        'a': {
            'b': {
                'd': 2
            }
        }
    }
*/

// Unset an element from an array:
doc = {
    'x': [ 'a', 'b', 'c' ]
};
out = unset( doc, [ 'x', '1' ] );
console.log( out );
/* =>
    {
        'x': [ 'a', 'c' ]
    }
*/

// Structural sharing (unchanged subtrees keep references):
doc = {
    'a': {
        'b': 1,
        'c': 2
    },
    'd': {
        'e': 3
    }
};
out = unset( doc, [ 'a', 'b' ] );
console.log( out.d === doc.d );
// => true
```

</section>

<!-- /.examples -->

<!-- Section for related `stdlib` packages. Do not manually edit this section, as it is automatically populated. -->

<section class="related">

</section>

<!-- /.related -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->


<section class="main-repo" >

* * *

## Notice

This package is part of [stdlib][stdlib], a standard library for JavaScript and Node.js, with an emphasis on numerical and scientific computing. The library provides a collection of robust, high performance libraries for mathematics, statistics, streams, utilities, and more.

For more information on the project, filing bug reports and feature requests, and guidance on how to develop [stdlib][stdlib], see the main project [repository][stdlib].

#### Community

[![Chat][chat-image]][chat-url]

---

## License

See [LICENSE][stdlib-license].


## Copyright

Copyright &copy; 2016-2026. The Stdlib [Authors][stdlib-authors].

</section>

<!-- /.stdlib -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

[npm-image]: http://img.shields.io/npm/v/@stdlib/utils-json-patch-base-unset.svg
[npm-url]: https://npmjs.org/package/@stdlib/utils-json-patch-base-unset

[test-image]: https://github.com/stdlib-js/utils-json-patch-base-unset/actions/workflows/test.yml/badge.svg?branch=main
[test-url]: https://github.com/stdlib-js/utils-json-patch-base-unset/actions/workflows/test.yml?query=branch:main

[coverage-image]: https://img.shields.io/codecov/c/github/stdlib-js/utils-json-patch-base-unset/main.svg
[coverage-url]: https://codecov.io/github/stdlib-js/utils-json-patch-base-unset?branch=main

<!--

[dependencies-image]: https://img.shields.io/david/stdlib-js/utils-json-patch-base-unset.svg
[dependencies-url]: https://david-dm.org/stdlib-js/utils-json-patch-base-unset/main

-->

[chat-image]: https://img.shields.io/badge/zulip-join_chat-brightgreen.svg
[chat-url]: https://stdlib.zulipchat.com

[stdlib]: https://github.com/stdlib-js/stdlib

[stdlib-authors]: https://github.com/stdlib-js/stdlib/graphs/contributors

[umd]: https://github.com/umdjs/umd
[es-module]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules

[deno-url]: https://github.com/stdlib-js/utils-json-patch-base-unset/tree/deno
[deno-readme]: https://github.com/stdlib-js/utils-json-patch-base-unset/blob/deno/README.md
[umd-url]: https://github.com/stdlib-js/utils-json-patch-base-unset/tree/umd
[umd-readme]: https://github.com/stdlib-js/utils-json-patch-base-unset/blob/umd/README.md
[esm-url]: https://github.com/stdlib-js/utils-json-patch-base-unset/tree/esm
[esm-readme]: https://github.com/stdlib-js/utils-json-patch-base-unset/blob/esm/README.md
[branches-url]: https://github.com/stdlib-js/utils-json-patch-base-unset/blob/main/branches.md

[stdlib-license]: https://raw.githubusercontent.com/stdlib-js/utils-json-patch-base-unset/main/LICENSE

</section>

<!-- /.links -->
