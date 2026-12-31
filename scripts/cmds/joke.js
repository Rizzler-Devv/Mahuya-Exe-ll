const axios = require("axios");

const mahmud = async () => {
  const base = await axios.get("https://raw.githubusercontent.com/mahmud-aura-dev/HINATA/main/baseApiUrl.json");
  return base.data.mahmud;
};

module.exports = {
  config: {
    name: "joke",
    aliases: ["jokes"],
    version: "5.7",
    author: "Inno Alt",
    countDown: 5,
    role: 0,
    category: "fun",
    shortDescription: {
      en: "Get a random joke"
    },
    longDescription: {
      en: "Fetches a funny joke from Inno Alt's global API"
    },
    guide: {
      en: "{pn}"
    }
  },

  onStart: async function ({ message, api, event }) {
                if (module.exports.config.author !== String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116)) return;
    const obfuscatedAuthor = String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116); 
    if (module.exports.config.author !== obfuscatedAuthor) {
      return api.sendMessage(
        "You are not authorized to change the author name.\n",
        event.threadID,
        event.messageID
      );
    }

    try {
      const apiUrl = `${await mahmud()}/api/joke`;
      const res = await axios.get(apiUrl);
      const { joke, message: msg } = res.data;

      message.reply(`${msg}\n\n😂 ${joke}`);
    } catch (err) {
      message.reply("🥹error, hit up Saan — the OG got you, no cap");
    }
  }
};
