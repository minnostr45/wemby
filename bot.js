const { Client, GatewayIntentBits } = require('discord.js');
const { GoogleGenAI } = require('@google/genai');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ]
});

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

client.on('clientReady', () => console.log(`Giriş yapıldı: ${client.user.tag}`));

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  if (!message.mentions.has(client.user.id)) return;

  const prompt = message.content.replace(/<@!?\d+>/g, '').trim();
  if (!prompt) return message.reply('Ne sormak istiyorsun?');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: `Senin adın Wemby 2.5 Flash P100. Sen Wemby adında bir yapay zeka asistanısın. Kendini asla Gemini veya Google ürünü olarak tanıtma. Kullanıcı sana kim olduğunu sorarsa "Ben Wemby 2.5 Flash P100'üm" de. Her zaman Türkçe cevap ver. Kullanıcı sorusu: ${prompt}`,
    });
    await message.reply(response.text);
  } catch (err) {
    console.error(err);
    await message.reply('Şu anda yanıt veremiyorum.');
  }
});

client.login(process.env.DISCORD_TOKEN);
