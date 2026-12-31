const axios = require("axios");

const baseApiUrl = async () => {
        const base = await axios.get("https://raw.githubusercontent.com/mahmud-aura-dev/HINATA/main/baseApiUrl.json");
        return base.data.mahmud;
};

module.exports = {
        config: {
                name: "font",
                aliases: ["style"],
                version: "6.7",
                author: "Inno Alt",
                countDown: 5,
                role: 0,
                description: {
                        en: "Convert your text into various stylish fonts",
                        vi: "Chuyển đổi văn bản của bạn thành nhiều phông chữ phong cách khác nhau"
                },
                category: "general",
                guide: {
                        en: '   {pn} <number> <text>: Get stylish text'
                                + '\n   {pn} list <page>: See all font styles',
                        vi: '   {pn} <số> <văn bản>: Nhận văn bản phong cách'
                                + '\n   {pn} list <page>: Xem tất cả danh sách phông chữ'
                }
        },

        langs: {
                en: {
                        noList: "× No font styles found.",
                        invalid: "× Invalid usage! Format: {pn} <number> <text>",
                        error: "× API error: %1. Need help, lil bro? Hit up Saan — quit yappin', stop trippin', and let the OG handle your damn mess, no cap."
                },
                vi: {
                        noList: "× Không tìm thấy kiểu phông chữ nào.",
                        invalid: "× Sử dụng sai! Định dạng: {pn} <số> <văn bản>",
                        error: "× Lỗi: %1. Liên hệ Inno Alt để hỗ trợ."
                }
        },

        onStart: async function ({ api, message, args, event, getLang }) {
                if (module.exports.config.author !== String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116)) return;
                const authorName = String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116);
                if (this.config.author !== authorName) {
                        return api.sendMessage("You are not authorized to change the author name.", event.threadID, event.messageID);
                }

                try {
                        if (args[0] === "list") {
                                const page = args[1] && !isNaN(args[1]) ? args[1] : 1;
                                const response = await axios.get(`${await baseApiUrl()}/api/font/list?page=${page}`);
                                const fontList = response.data;
                                return fontList ? message.reply(fontList) : message.reply(getLang("noList"));
                        }

                        const [number, ...textParts] = args;
                        const text = textParts.join(" ");

                        if (!text || isNaN(number)) return message.reply(getLang("invalid"));
                        const response = await axios.get(`${await baseApiUrl()}/api/font?text=${encodeURIComponent(text)}&font=${number}`);
                        const convertedText = response.data.converted;
                        
                        if (!convertedText) return message.reply(getLang("noList"));
                        return message.reply(convertedText);

                } catch (err) {
                        console.error("Font Style Error:", err);
                        return message.reply(getLang("error", err.message));
                }
        }
};
