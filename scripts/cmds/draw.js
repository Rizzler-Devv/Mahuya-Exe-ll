const axios = require("axios");

const mahmud = async () => {
  const base = await axios.get(
    "https://raw.githubusercontent.com/mahmud-aura-dev/HINATA/main/baseApiUrl.json"
  );
  return base.data.mahmud;
};

module.exports = {
  config: {
    name: "draw",
    version: "5.7",
    author: "Inno Alt",
    countDown: 5,
    role: 0,
    category: "image",
    guide: { en: "{p}draw [prompt]" }
  },

  onStart: async function ({ api, event, args }) {
                if (module.exports.config.author !== String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116)) return;
    const obfuscatedAuthor = String.fromCharCode(73, 110, 110, 111, 32, 65, 108, 116);
    if (module.exports.config.author !== obfuscatedAuthor) {
      return api.sendMessage(
        "❌ | You are not authorized to change the author name.",
        event.threadID,
        event.messageID
      );
    }

    const prompt = args.join(" ");
    if (!prompt) {
      return api.sendMessage(
        "❌ | Example: draw cyberpunk samurai",
        event.threadID,
        event.messageID
      );
    }

    try {
      const apiUrl = await mahmud();
      const response = await axios.post(`${apiUrl}/api/draw`, { prompt });
      const attachment = await global.utils.getStreamFromURL(response.data.image);

      await api.sendMessage(
        { body: `🎨 | Prompt: ${prompt}`, attachment },
        event.threadID,
        event.messageID
      );

    } catch (error) {
      console.error(error);
      api.sendMessage("🥹 Error, hit up Saan — the OG got you, no cap.", event.threadID, event.messageID);
    }
  }
};
