"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var utils_exports = {};
__export(utils_exports, {
  ApiError: () => ApiError,
  toQueryParams: () => toQueryParams
});
module.exports = __toCommonJS(utils_exports);
function toQueryParams(x) {
  if (!x) return "";
  return Object.entries(x).map(([k, v]) => (
    // Keep explicit false/0 values (e.g. svg_outline_text=false), only omit undefined/null/empty-string.
    k && v !== void 0 && v !== null && v !== "" && `${k}=${encodeURIComponent(v)}`
  )).filter(Boolean).join("&");
}
class ApiError extends Error {
  constructor(error) {
    super(error.message);
    this.error = error;
    this.name = "ApiError";
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ApiError);
    }
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ApiError,
  toQueryParams
});
