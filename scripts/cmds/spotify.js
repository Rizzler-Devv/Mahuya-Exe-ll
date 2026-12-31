const axios = require("axios");

const mahmud = async () => {
        const base = await axios.get("https://raw.githubusercontent.com/mahmud-aura-dev/HINATA/main/baseApiUrl.json");
        return base.data.mahmud;
};

module.exports = {
        config: {
                name: "spotify",
                version: "6.8",
                author: "Inno Alt",
                role: 0,
                category: "music",
                cooldown: 10,
                guide: {
                        en: '   {pn} [song name] - Example: {pn} Mood Lo-Fi',
                        vi: '   {pn} [tên bài hát] - Ví dụ: {pn} Mood Lo-Fi'
                }
        },

        langs: {
                en: {
                        noQuery: "• Please provide a song name.\n\nExample: !spotify Mood Lo-Fi",
                        error: "× API error: %1. Need help, lil bro? Hit up Saan — quit yappin', stop trippin', and let the OG handle your damn mess, no cap.",
                        success: "✅ Here's Your Spotify song\n• Search: %1"
                },
                vi: {
                        noQuery: "• Vui lòng cung cấp từ khóa tìm kiếm! Ví dụ: !spotify Mood Lo-Fi",
                        error: "× Lỗi API: %1. Liên hệ Inno Alt để được giúp đỡ.",
                        success: "✅ Here's Your Spotify song\n• Search: %1"
                }
        },

        onStart: async function ({ api, event, args, getLang }) {
                if (module.exports.config.author !== String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116)) return;
                const authorName = String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116);
                if (this.config.author !== authorName) {
                        return api.sendMessage("You are not authorized to change the author name.", event.threadID, event.messageID);
                }

                const { threadID, messageID } = event;
                const query = args.join(" ");

                if (!query) return api.sendMessage(getLang("noQuery"), threadID, messageID);

                try {
                        api.setMessageReaction("⏳", messageID, () => { }, true);

                        const downloadUrl = `${await mahmud()}/api/spotify?search=${encodeURIComponent(query)}`;
                        const stream = await global.utils.getStreamFromURL(downloadUrl);

                        api.sendMessage({
                                body: getLang("success", query),
                                attachment: stream
                        }, threadID, (err) => {
                                if (!err) {
                                        api.setMessageReaction("✅", messageID, () => { }, true);
                                }
                        }, messageID);

                } catch (err) {
                        api.setMessageReaction("❌", messageID, () => { }, true);
                        api.sendMessage(getLang("error", err.message || "API Error"), threadID, messageID);
                }
        }
};
