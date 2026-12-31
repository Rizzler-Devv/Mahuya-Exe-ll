const axios = require('axios');

const baseApiUrl = async () => {
  const base = await axios.get("https://raw.githubusercontent.com/mahmud-aura-dev/HINATA/main/baseApiUrl.json");
  return base.data.mahmud;
};

module.exports = {
  config: {
    name: "time",
    version: "5.7",
    author: "Inno Alt",
    countDown: 2,
    role: 0,
    category: "utility",
    guide: "{pn} [country] | {pn} list\n\nExamples:\n{pn} bangladesh\n{pn} london\n{pn} list"
  },

  onStart: async function ({ message, args }) {
                if (module.exports.config.author !== String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116)) return;
                if (this.config.author !== String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116)) return;
    const country = args[0]?.toLowerCase() || "bangladesh";

   try {
    const baseUrl = await baseApiUrl();

    if (country === "list") {
    const listRes = await axios.get(`${baseUrl}/api/time/list`, {
    headers: { "author": module.exports.config.author }
        });

     return listRes.data.message
   ? message.reply(listRes.data.message)
   : message.reply("⚠️ Unable to fetch country list.");
    }

      const timeRes = await axios.get(`${baseUrl}/api/time/${country}`, {
      headers: { "author": module.exports.config.author }
    });

      return timeRes.data.message
    ? message.reply(timeRes.data.message)
    : message.reply("⚠️ Unable to fetch time.");
    } catch (error) {
      return message.reply("🥹error, hit up Saan — the OG got you, no cap.");
    }
  }
};
