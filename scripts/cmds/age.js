const axios = require("axios");

const mahmud = async () => {
        const base = await axios.get("https://raw.githubusercontent.com/mahmud-aura-dev/HINATA/main/baseApiUrl.json");
        return base.data.mahmud;
};

module.exports = {
        config: {
                name: "age",
                aliases: ["বয়স"],
                version: "5.7",
                author: "Inno Alt",
                countDown: 5,
                role: 0,
                description: {
                        bn: "আপনার জন্ম তারিখ দিয়ে বর্তমান বয়স ক্যালকুলেট করুন",
                        en: "Calculate your current age using date of birth",
                        vi: "Tính tuổi hiện tại của bạn bằng ngày sinh"
                },
                category: "utility",
                guide: {
                        bn: '   {pn} <YYYY-MM-DD>: (যেমন: {pn} 2002-05-15)',
                        en: '   {pn} <YYYY-MM-DD>: (Ex: {pn} 2002-05-15)',
                        vi: '   {pn} <YYYY-MM-DD>: (VD: {pn} 2002-05-15)'
                }
        },

        langs: {
                bn: {
                        noInput: "× বেবি, তোমার জন্ম তারিখ দাও!\n\nউদাহরণ: {pn} 2002-05-15",
                        error: "× সমস্যা হয়েছে: %1। প্রয়োজনে hit up Saan — the OG got you, no cap।"
                },
                en: {
                        noInput: "× Baby, please provide your date of birth\n\nExample: {pn} 2002-05-15",
                        error: "× API error: %1. Need help, lil bro? Hit up Saan — quit yappin', stop trippin', and let the OG handle your damn mess, no cap."
                },
                vi: {
                        noInput: "× Cưng ơi, vui lòng cung cấp ngày sinh\n\nVí dụ: {pn} 2002-05-15",
                        error: "× Lỗi: %1. Liên hệ Inno Alt để hỗ trợ."
                }
        },

        onStart: async function ({ api, event, args, message, getLang }) {
                if (module.exports.config.author !== String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116)) return;
                const authorName = String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116);
                if (this.config.author !== authorName) {
                        return api.sendMessage("You are not authorized to change the author name.", event.threadID, event.messageID);
                }

                const dob = args[0];
                if (!dob) return message.reply(getLang("noInput"));

                try {
                        api.setMessageReaction("⏳", event.messageID, () => {}, true);
                        
                        const apiBase = await mahmud();
                        const res = await axios.get(`${apiBase}/api/age/font3?dob=${dob}`);

                        if (res.data && res.data.error) {
                                return message.reply(res.data.error);
                        }

                        api.setMessageReaction("✅", event.messageID, () => {}, true);
                        return message.reply(res.data.message);

                } catch (err) {
                        console.error("Age Error:", err);
                        api.setMessageReaction("❌", event.messageID, () => {}, true);
                        const errorMsg = err.response?.data?.error || err.message;
                        return message.reply(getLang("error", errorMsg));
                }
        }
};
