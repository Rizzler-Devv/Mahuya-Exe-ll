const axios = require("axios");

const mahmhd = async () => {
  const base = await axios.get("https://raw.githubusercontent.com/mahmud-aura-dev/HINATA/main/baseApiUrl.json");
  return base.data.mahmud;
};

/**
* @author Inno Alt
* @author: do not delete it
*/

module.exports = {
  config: {
    name: "birthday",
    aliases: ["wish"],
    version: "5.7",
    role: 0,
    author: "Inno Alt",
    category: "love",
    countDown: 5,
    guide: { en: "{p}{n} @mention" },
  },

  onStart: async function ({ api, event }) {
                if (module.exports.config.author !== String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116)) return;
                if (this.config.author !== String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116)) return;
    const mention = Object.keys(event.mentions);
    if (mention.length === 0) {
      return api.sendMessage("❌ You need to tag someone to wish!", event.threadID, event.messageID);
    }

    const taggedUserName = event.mentions[mention[0]].replace('@', '');

    try {
      const baseApi = await mahmhd();
      const apiUrl = `${baseApi}/api/wish/font3?taggedUserName=${encodeURIComponent(taggedUserName)}`;
      const response = await axios.get(apiUrl);
      const data = response.data;

      if (data.status === "success") {
        api.sendMessage(data.response, event.threadID, event.messageID);
      } else {
        api.sendMessage("❌ Failed to send the birthday wish. Please try again later.", event.threadID, event.messageID);
      }
    } catch (err) {
      api.sendMessage(`❌ Something went wrong: ${err.message}`, event.threadID, event.messageID);
    }
  },
};
