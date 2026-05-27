"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Logger = void 0;
const cli_color_1 = __importDefault(require("cli-color"));
class Logger {
    static log(message, context) {
        const timestamp = new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString();
        const processId = process.pid;
        console.log(`${cli_color_1.default.red('自定义')}[${cli_color_1.default.green('Nest')}] ${cli_color_1.default.green(processId.toString())} - ${cli_color_1.default.yellow(timestamp)} ${cli_color_1.default.blue(`LOG [${context}]`)} ${message}`);
    }
}
exports.Logger = Logger;
//# sourceMappingURL=logger.js.map