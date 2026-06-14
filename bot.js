const { Client, GatewayIntentBits, ActivityType } = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

const TOKEN = process.env.DISCORD_TOKEN;

if (!TOKEN) {
  console.error("❌ DISCORD_TOKEN não definido nas variáveis de ambiente!");
  process.exit(1);
}

client.once("ready", () => {
  console.log(`✅ Bot online como: ${client.user.tag}`);
  console.log(`📅 Iniciado em: ${new Date().toLocaleString("pt-BR")}`);

  // Define status e atividade
  client.user.setPresence({
    status: "online", // online | idle | dnd | invisible
    activities: [
      {
        name: "🟢 Online 24/7",
        type: ActivityType.Watching,
      },
    ],
  });

  // Mantém o status atualizado a cada 5 minutos
  setInterval(() => {
    client.user.setPresence({
      status: "online",
      activities: [
        {
          name: "🟢 Online 24/7",
          type: ActivityType.Watching,
        },
      ],
    });
    console.log(`🔄 Status atualizado: ${new Date().toLocaleString("pt-BR")}`);
  }, 5 * 60 * 1000);
});

// Reconexão automática em caso de erro
client.on("error", (error) => {
  console.error("❌ Erro no cliente Discord:", error.message);
});

client.on("disconnect", () => {
  console.warn("⚠️ Bot desconectado. Tentando reconectar...");
});

client.on("reconnecting", () => {
  console.log("🔁 Reconectando ao Discord...");
});

client.login(TOKEN).catch((err) => {
  console.error("❌ Falha ao logar:", err.message);
  process.exit(1);
});
