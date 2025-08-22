"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/retrofy";
exports.ids = ["pages/retrofy"];
exports.modules = {

/***/ "./pages/retrofy.tsx":
/*!***************************!*\
  !*** ./pages/retrofy.tsx ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ Retrofy)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/router */ \"next/router\");\n/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_2__);\n\"use client\";\n\n\n\nfunction Retrofy() {\n    const router = (0,next_router__WEBPACK_IMPORTED_MODULE_2__.useRouter)();\n    const { url  } = router.query;\n    const { 0: html , 1: setHtml  } = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(\"\");\n    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{\n        if (!url || Array.isArray(url)) return;\n        const fetchRetro = async ()=>{\n            try {\n                const base = \"http://127.0.0.1:8000\";\n                const res = await fetch(`${base}/retrofy?url=${encodeURIComponent(url)}`);\n                if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);\n                const text = await res.text();\n                setHtml(text);\n            } catch (err) {\n                setHtml(`<pre style=\"color:red;\">Error: ${String(err)}</pre>`);\n            }\n        };\n        fetchRetro();\n    }, [\n        url\n    ]);\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"div\", {\n        className: \"min-h-screen bg-black text-white\",\n        dangerouslySetInnerHTML: {\n            __html: html\n        }\n    }, void 0, false, {\n        fileName: \"C:\\\\mksProgram\\\\kanha-projects\\\\back-then\\\\frontend\\\\pages\\\\retrofy.tsx\",\n        lineNumber: 30,\n        columnNumber: 5\n    }, this);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlcy9yZXRyb2Z5LnRzeC5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O0FBQUEsWUFBWSxDQUFDOztBQUUrQjtBQUNKO0FBRXpCLFNBQVNHLE9BQU8sR0FBRztJQUNoQyxNQUFNQyxNQUFNLEdBQUdGLHNEQUFTLEVBQUU7SUFDMUIsTUFBTSxFQUFFRyxHQUFHLEdBQUUsR0FBR0QsTUFBTSxDQUFDRSxLQUFLO0lBQzVCLE1BQU0sS0FBQ0MsSUFBSSxNQUFFQyxPQUFPLE1BQUlQLCtDQUFRLENBQVMsRUFBRSxDQUFDO0lBRTVDRCxnREFBUyxDQUFDLElBQU07UUFDZCxJQUFJLENBQUNLLEdBQUcsSUFBSUksS0FBSyxDQUFDQyxPQUFPLENBQUNMLEdBQUcsQ0FBQyxFQUFFLE9BQU87UUFFdkMsTUFBTU0sVUFBVSxHQUFHLFVBQVk7WUFDN0IsSUFBSTtnQkFDRixNQUFNQyxJQUFJLEdBQUdDLHVCQUFtQztnQkFDaEQsTUFBTUcsR0FBRyxHQUFHLE1BQU1DLEtBQUssQ0FBQyxDQUFDLEVBQUVMLElBQUksQ0FBQyxhQUFhLEVBQUVNLGtCQUFrQixDQUFDYixHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUM7Z0JBQ3pFLElBQUksQ0FBQ1csR0FBRyxDQUFDRyxFQUFFLEVBQUUsTUFBTSxJQUFJQyxLQUFLLENBQUMsQ0FBQyxpQkFBaUIsRUFBRUosR0FBRyxDQUFDSyxNQUFNLENBQUMsQ0FBQyxDQUFDLENBQUM7Z0JBQy9ELE1BQU1DLElBQUksR0FBRyxNQUFNTixHQUFHLENBQUNNLElBQUksRUFBRTtnQkFDN0JkLE9BQU8sQ0FBQ2MsSUFBSSxDQUFDLENBQUM7WUFDaEIsRUFBRSxPQUFPQyxHQUFHLEVBQUU7Z0JBQ1pmLE9BQU8sQ0FBQyxDQUFDLCtCQUErQixFQUFFZ0IsTUFBTSxDQUFDRCxHQUFHLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDO1lBQ2pFLENBQUM7UUFDSCxDQUFDO1FBRURaLFVBQVUsRUFBRSxDQUFDO0lBQ2YsQ0FBQyxFQUFFO1FBQUNOLEdBQUc7S0FBQyxDQUFDLENBQUM7SUFFVixxQkFDRSw4REFBQ29CLEtBQUc7UUFDRkMsU0FBUyxFQUFDLGtDQUFrQztRQUM1Q0MsdUJBQXVCLEVBQUU7WUFBRUMsTUFBTSxFQUFFckIsSUFBSTtTQUFFOzs7OztZQUN6QyxDQUNGO0FBQ0osQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL3JldHJvZnktZnJvbnRlbmQvLi9wYWdlcy9yZXRyb2Z5LnRzeD8wOWNjIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIGNsaWVudFwiO1xyXG5cclxuaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VTdGF0ZSB9IGZyb20gXCJyZWFjdFwiO1xyXG5pbXBvcnQgeyB1c2VSb3V0ZXIgfSBmcm9tIFwibmV4dC9yb3V0ZXJcIjtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIFJldHJvZnkoKSB7XHJcbiAgY29uc3Qgcm91dGVyID0gdXNlUm91dGVyKCk7XHJcbiAgY29uc3QgeyB1cmwgfSA9IHJvdXRlci5xdWVyeTtcclxuICBjb25zdCBbaHRtbCwgc2V0SHRtbF0gPSB1c2VTdGF0ZTxzdHJpbmc+KFwiXCIpO1xyXG5cclxuICB1c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgaWYgKCF1cmwgfHwgQXJyYXkuaXNBcnJheSh1cmwpKSByZXR1cm47XHJcblxyXG4gICAgY29uc3QgZmV0Y2hSZXRybyA9IGFzeW5jICgpID0+IHtcclxuICAgICAgdHJ5IHtcclxuICAgICAgICBjb25zdCBiYXNlID0gcHJvY2Vzcy5lbnYuTkVYVF9QVUJMSUNfQkFDS0VORF9VUkwhO1xyXG4gICAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKGAke2Jhc2V9L3JldHJvZnk/dXJsPSR7ZW5jb2RlVVJJQ29tcG9uZW50KHVybCl9YCk7XHJcbiAgICAgICAgaWYgKCFyZXMub2spIHRocm93IG5ldyBFcnJvcihgRmFpbGVkIHRvIGZldGNoOiAke3Jlcy5zdGF0dXN9YCk7XHJcbiAgICAgICAgY29uc3QgdGV4dCA9IGF3YWl0IHJlcy50ZXh0KCk7XHJcbiAgICAgICAgc2V0SHRtbCh0ZXh0KTtcclxuICAgICAgfSBjYXRjaCAoZXJyKSB7XHJcbiAgICAgICAgc2V0SHRtbChgPHByZSBzdHlsZT1cImNvbG9yOnJlZDtcIj5FcnJvcjogJHtTdHJpbmcoZXJyKX08L3ByZT5gKTtcclxuICAgICAgfVxyXG4gICAgfTtcclxuXHJcbiAgICBmZXRjaFJldHJvKCk7XHJcbiAgfSwgW3VybF0pO1xyXG5cclxuICByZXR1cm4gKFxyXG4gICAgPGRpdlxyXG4gICAgICBjbGFzc05hbWU9XCJtaW4taC1zY3JlZW4gYmctYmxhY2sgdGV4dC13aGl0ZVwiXHJcbiAgICAgIGRhbmdlcm91c2x5U2V0SW5uZXJIVE1MPXt7IF9faHRtbDogaHRtbCB9fVxyXG4gICAgLz5cclxuICApO1xyXG59XHJcbiJdLCJuYW1lcyI6WyJ1c2VFZmZlY3QiLCJ1c2VTdGF0ZSIsInVzZVJvdXRlciIsIlJldHJvZnkiLCJyb3V0ZXIiLCJ1cmwiLCJxdWVyeSIsImh0bWwiLCJzZXRIdG1sIiwiQXJyYXkiLCJpc0FycmF5IiwiZmV0Y2hSZXRybyIsImJhc2UiLCJwcm9jZXNzIiwiZW52IiwiTkVYVF9QVUJMSUNfQkFDS0VORF9VUkwiLCJyZXMiLCJmZXRjaCIsImVuY29kZVVSSUNvbXBvbmVudCIsIm9rIiwiRXJyb3IiLCJzdGF0dXMiLCJ0ZXh0IiwiZXJyIiwiU3RyaW5nIiwiZGl2IiwiY2xhc3NOYW1lIiwiZGFuZ2Vyb3VzbHlTZXRJbm5lckhUTUwiLCJfX2h0bWwiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./pages/retrofy.tsx\n");

/***/ }),

/***/ "next/router":
/*!******************************!*\
  !*** external "next/router" ***!
  \******************************/
/***/ ((module) => {

module.exports = require("next/router");

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/***/ ((module) => {

module.exports = require("react");

/***/ }),

/***/ "react/jsx-dev-runtime":
/*!****************************************!*\
  !*** external "react/jsx-dev-runtime" ***!
  \****************************************/
/***/ ((module) => {

module.exports = require("react/jsx-dev-runtime");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("./pages/retrofy.tsx"));
module.exports = __webpack_exports__;

})();