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
var config_exports = {};
__export(config_exports, {
  API_DOMAIN: () => API_DOMAIN,
  API_VER: () => API_VER,
  API_VER_FOLDERS: () => API_VER_FOLDERS,
  API_VER_WEBHOOKS: () => API_VER_WEBHOOKS
});
module.exports = __toCommonJS(config_exports);
const API_DOMAIN = "https://api.figma.com";
const API_VER = "v1";
const API_VER_WEBHOOKS = "v2";
const API_VER_FOLDERS = "v2";
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  API_DOMAIN,
  API_VER,
  API_VER_FOLDERS,
  API_VER_WEBHOOKS
});
