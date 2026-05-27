"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Controller = Controller;
require("reflect-metadata");
function Controller(prefixOptions) {
    let options = {};
    if (typeof prefixOptions === 'string') {
        options.prefix = prefixOptions;
    }
    else if (prefixOptions) {
        options = prefixOptions;
    }
    return (target) => {
        Reflect.defineMetadata('prefix', options.prefix || '', target);
    };
}
//# sourceMappingURL=controller.decorator.js.map