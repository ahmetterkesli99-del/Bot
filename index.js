const { Client, GatewayIntentBits, PermissionsBitField } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

client.on('ready', () => {
  console.log(`${client.user.tag} aktif!`);
});

client.on('guildMemberAdd', member => {
  member.send("Sunucuya hoş geldin!");
});

client.on('messageCreate', message => {
  if (message.author.bot) return;

  if (message.content === "!ping") {
    message.reply("Pong!");
  }

  if (message.content.startsWith("!ban")) {
    if (!message.member.permissions.has(PermissionsBitField.Flags.BanMembers)) {
      return message.reply("Ban yetkin yok!");
    }
    const user = message.mentions.members.first();
    if (user) {
      user.ban();
      message.channel.send("Kullanıcı banlandı.");
    }
  }
});

client.login(process.env.TOKEN);
