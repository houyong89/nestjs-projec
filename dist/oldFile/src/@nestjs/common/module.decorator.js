"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Module = Module;
require("reflect-metadata");
function Module(metadata) {
    return (target) => {
        Reflect.defineMetadata('controllers', metadata.controllers, target);
    };
}
//# sourceMappingURL=module.decorator.js.map