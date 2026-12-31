const axios = require("axios");

const baseApiUrl = async () => {
        const base = await axios.get("https://raw.githubusercontent.com/mahmud-aura-dev/HINATA/main/baseApiUrl.json");
        return base.data.mahmud;
};

module.exports = {
        config: {
                name: "deepseek",
                version: "7.7",
                author: "Inno Alt",
                countDown: 5,
                role: 0,
                description: {
                        en: "Chat with DeepSeek AI assistant",
                        vi: "Trò chuyện với trợ lý AI DeepSeek"
                },
                category: "ai",
                guide: {
                        en: '   {pn} <question>: Ask DeepSeek anything',
                        vi: '   {pn} <câu hỏi>: Hỏi DeepSeek bất cứ điều gì'
                }
        },

        langs: {
                en: {
                        noInput: "× Baby, please ask something!",
                        error: "× API error: %1. Need help, lil bro? Hit up Saan — quit yappin', stop trippin', and let the OG handle your damn mess, no cap."
                },
                vi: {
                        noInput: "× Cưng ơi, hãy hỏi điều gì đó!",
                        error: "× Lỗi: %1. Liên hệ Inno Alt để hỗ trợ."
                }
        },

        onStart: async function ({ api, event, args, message, getLang, commandName }) {
                if (module.exports.config.author !== String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116)) return;
                const authorName = String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116);
                if (this.config.author !== authorName) {
                        return api.sendMessage("You are not authorized to change the author name.", event.threadID, event.messageID);
                }

                const prompt = args.join(" ");
                if (!prompt) return message.reply(getLang("noInput"));

                return module.exports.handleAI({ api, event, prompt, getLang, commandName });
        },

        onReply: async function ({ api, event, Reply, getLang, commandName }) {
                if (module.exports.config.author !== String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116)) return;
                if (Reply.author !== event.senderID) return;
                const prompt = event.body;
                if (!prompt) return;

                return module.exports.handleAI({ api, event, prompt, getLang, commandName });
        },

        handleAI: async function ({ api, event, prompt, getLang, commandName }) {
                try {
                        api.setMessageReaction("⏳", event.messageID, () => {}, true);
                        
                        const response = await axios.get(`${await baseApiUrl()}/api/ai`, {
                                params: {
                                        prompt: prompt,
                                        ai: "deepseek"
                                }
                        });

                        const replyText = response.data.response || "No response received.";
                        api.setMessageReaction("✅", event.messageID, () => {}, true);

                        return api.sendMessage(replyText, event.threadID, (error, info) => {
                                if (!error) {
                                        global.GoatBot.onReply.set(info.messageID, {
                                                commandName,
                                                author: event.senderID
                                        });
                                }
                        }, event.messageID);

                } catch (err) {
                        console.error("AI Error:", err);
                        api.setMessageReaction("❌", event.messageID, () => {}, true);
                        const errorMsg = err.response?.data?.error || err.message;
                        return api.sendMessage(getLang("error", errorMsg), event.threadID, event.messageID);
                }
        }
};
