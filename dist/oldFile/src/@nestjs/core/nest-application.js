"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NestApplication = void 0;
const express_1 = __importDefault(require("express"));
require("@nestjs/common");
const logger_1 = require("./logger");
const path_1 = __importDefault(require("path"));
class NestApplication {
    module;
    app = (0, express_1.default)();
    constructor(module) {
        this.module = module;
    }
    async init() {
        const controllers = Reflect.getMetadata('controllers', this.module);
        logger_1.Logger.log(`AppModule dependencies initialized`, 'InstanceLoader');
        for (const Controller of controllers) {
            const constructor = new Controller();
            const prefix = Reflect.getMetadata('prefix', Controller) || '/';
            logger_1.Logger.log(`${Controller.name} {${prefix}}`, 'RoutesResolver');
            const controllerPrototype = Controller.prototype;
            for (const methodName of Object.getOwnPropertyNames(controllerPrototype)) {
                const method = controllerPrototype[methodName];
                const httpMethod = Reflect.getMetadata('method', method);
                const pathMetadata = Reflect.getMetadata('path', method);
                if (!httpMethod) {
                    continue;
                }
                const routerPath = path_1.default.posix.join('/', prefix, pathMetadata);
                const routeMethod = httpMethod.toLowerCase();
                this.app[routeMethod](routerPath, (req, res, next) => {
                    const result = method.call(constructor);
                    res.send(result);
                });
            }
            logger_1.Logger.log(`Nest application successfully `, 'NestApplication');
        }
    }
    async listen(port) {
        await this.init();
        await this.app.listen(port, () => {
            logger_1.Logger.log(`Nest.js application is running on: http://localhost:${port}`, 'NestApplication');
        });
    }
}
exports.NestApplication = NestApplication;
//# sourceMappingURL=nest-application.js.map