"use strict";

const chalk = require("chalk");
const { version } = require("../package.json");
const version = "1.0.0";
const latestUpdate = new Date();

console.log(chalk.hex("#8B00FF").bold(`
╔══════════════════════════════════════╗
║                                      ║
║   ⎯ DevilXeno Coro ⎯                 ║
║   BOT SYSTEM v${version}                  ║
║                                      ║
╚══════════════════════════════════════╝
`));

console.log(chalk.hex("#9B59B6").bold("[✦] DEVILXENO CORO BOT"));
console.log(chalk.gray("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"));

console.log(chalk.whiteBright("[+] Developer  : ") + chalk.hex("#C39BD3")("DevilXeno Coro"));
console.log(chalk.whiteBright("[+] Version    : ") + chalk.hex("#C39BD3")(`v${version}`));
console.log(chalk.whiteBright("[+] Updated    : ") + chalk.hex("#C39BD3")(latestUpdate.toLocaleDateString()));

console.log(chalk.gray("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"));

console.log(chalk.greenBright("[✔] WhatsApp API  : ") + chalk.whiteBright("READY"));
console.log(chalk.greenBright("[✔] System Status : ") + chalk.whiteBright("ONLINE"));
console.log(chalk.greenBright("[✔] New Version   : ") + chalk.whiteBright("ACTIVE"));

console.log(chalk.gray("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"));

console.log(chalk.yellowBright("[★] Subscribe YouTube : ") + chalk.cyanBright("youtube.com/@DEVILXENO_CORO"));

console.log(chalk.gray("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"));
console.log(chalk.hex("#8B00FF").bold("[~] DevilXeno Coro System Loaded!\n"));
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeWASocket = void 0;
const Socket_1 = __importDefault(require("./Socket"));
exports.makeWASocket = Socket_1.default;
__exportStar(require("../WAProto"), exports);
__exportStar(require("./Utils"), exports);
__exportStar(require("./Types"), exports);
__exportStar(require("./Store"), exports);
__exportStar(require("./Defaults"), exports);
__exportStar(require("./WABinary"), exports);
__exportStar(require("./WAM"), exports);
__exportStar(require("./WAUSync"), exports);

exports.default = Socket_1.default;
