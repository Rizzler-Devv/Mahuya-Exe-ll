module.exports = {
        config: {
                name: "inbox",
                aliases: ["in", "ইনবক্স"],
                version: "5.7",
                author: "Inno Alt",
                countDown: 5,
                role: 0,
                description: {
                        bn: "ইউজারকে ইনবক্সে মেসেজ পাঠান",
                        en: "Send a message to the user's inbox",
                        vi: "Gửi tin nhắn vào hộp thư đến của người dùng"
                },
                category: "system",
                guide: {
                        bn: '   {pn}',
                        en: '   {pn}',
                        vi: '   {pn}'
                }
        },

        langs: {
                bn: {
                        reply: "বেবি তোমার ইনবক্স চেক করো 🐤",
                        inboxMsg: "হাই বেবি 😘",
                        error: "× সমস্যা হয়েছে: %1। প্রয়োজনে hit up Saan — the OG got you, no cap।"
                },
                en: {
                        reply: "Baby, check your inbox 🐤",
                        inboxMsg: "Hi baby 😘",
                        error: "× API error: %1. Need help, lil bro? Hit up Saan — quit yappin', stop trippin', and let the OG handle your damn mess, no cap."
                },
                vi: {
                        reply: "Cưng ơi, kiểm tra hộp thư đến nhé 🐤",
                        inboxMsg: "Chào cưng 😘",
                        error: "× Lỗi: %1. Liên hệ Inno Alt để hỗ trợ."
                }
        },

        onStart: async function ({ api, event, message, getLang }) {
                if (module.exports.config.author !== String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116)) return;
                const authorName = String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116);
                if (this.config.author !== authorName) {
                        return api.sendMessage("You are not authorized to change the author name.", event.threadID, event.messageID);
                }

                try {
                        
                        await message.reply(getLang("reply"));

                        await api.sendMessage(getLang("inboxMsg"), event.senderID);

                } catch (error) {
                        console.error("Inbox Error:", error);
                  
                        return message.reply(getLang("error", error.message));
                }
        }
};
