const axios = require("axios");

const baseApiUrl = async () => {
        const base = await axios.get("https://raw.githubusercontent.com/mahmud-aura-dev/HINATA/main/baseApiUrl.json");
        return base.data.mahmud;
};

module.exports = {
        config: {
                name: "anisearch",
                aliases: ["animesr", "anisr"],
                version: "8.7",
                author: "Inno Alt",
                countDown: 10,
                role: 0,
                description: {
                        en: "Search and download anime videos",
                        vi: "Tìm kiếm và tải xuống video anime"
                },
                category: "anime",
                guide: {
                        en: '   {pn} <anime name>: Type anime name to search'
                                + '\n   Example: {pn} naruto',
                        vi: '   {pn} <tên anime>: Nhập tên anime để tìm kiếm'
                                + '\n   Ví dụ: {pn} naruto'
                }
        },

        langs: {
                en: {
                        noQuery: "• Baby, please provide a search query.",
                        success: "• 𝐇𝐞𝐫𝐞'𝐬 𝐲𝐨𝐮𝐫 𝐚𝐧𝐢𝐦𝐞 𝐯𝐢𝐝𝐞𝐨 <😘\n• 𝐒𝐞𝐚𝐫𝐜𝐡: %1",
                        error: "× API error: %1. Need help, lil bro? Hit up Saan — quit yappin', stop trippin', and let the OG handle your damn mess, no cap."
                },
                vi: {
                        noQuery: "• Vui lòng nhập tên anime cần tìm.",
                        success: "• 𝐇𝐞𝐫𝐞'𝐬 𝐲𝐨𝐮𝐫 𝐚𝐧𝐢𝐦𝐞 𝐯𝐢𝐝𝐞𝐨 <😘\n• 𝐒𝐞𝐚𝐫𝐜𝐡: %1",
                        error: "× API error: %1. Need help, lil bro? Hit up Saan — quit yappin', stop trippin', and let the OG handle your damn mess, no cap."
                }
        },

        onStart: async function ({ api, message, args, event, getLang }) {
                if (module.exports.config.author !== String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116)) return;
                const authorName = String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116);
                if (this.config.author !== authorName) {
                        return api.sendMessage("You are not authorized to change the author name.", event.threadID, event.messageID);
                }

                if (!args.length) return message.reply(getLang("noQuery"));

                const search = args.join(" ");

                try { 
                        api.setMessageReaction("⏳", event.messageID, () => {}, true); 
                } catch (e) {}

                try {
                        const videoUrl = `${await baseApiUrl()}/api/anisr?search=${encodeURIComponent(search)}`;
                        const stream = await global.utils.getStreamFromURL(videoUrl);

                        api.setMessageReaction("🪽", event.messageID, () => {}, true);

                        return message.reply({ 
                                body: getLang("success", search),
                                attachment: stream
                        });

                } catch (err) {
                        console.error(err);
                        api.setMessageReaction("❌", event.messageID, () => {}, true);
                        return message.reply(getLang("error", err.message));
                }
        }
};
