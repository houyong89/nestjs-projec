"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Get = Get;
require("reflect-metadata");
function Get(path = '') {
    return (target, propertyKey, descriptor) => {
        Reflect.defineMetadata('path', path || '/', descriptor.value);
        Reflect.defineMetadata('method', 'GET', descriptor.value);
    };
}
//# sourceMappingURL=http-methods.decorator.js.map