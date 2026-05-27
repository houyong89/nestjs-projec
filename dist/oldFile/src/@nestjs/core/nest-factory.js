"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NestFactory = void 0;
const logger_1 = require("./logger");
const nest_application_1 = require("./nest-application");
class NestFactory {
    static async create(module) {
        logger_1.Logger.log('Starting Nest application...', 'NestFactory');
        const app = new nest_application_1.NestApplication(module);
        return app;
    }
}
exports.NestFactory = NestFactory;
//# sourceMappingURL=nest-factory.js.map