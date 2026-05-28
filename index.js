const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

const bots = [
  {
    token:  'MTUwOTUzNzkxNzY3MTA0NzMzOQ.Ghp5mB.WFNqdjoztdxZ9PYDTtLLA_mWhQsuihpgD2xhsg',
    guildId: '1453092366536937496',
    channelId: '1497702730381136106'
  },
  {
    token: 'MTUwOTUyNTU1NTMyMDQ1OTMzNA.GAmNAg.JnheRxRTRNMcVV5zoAFJzKcogJ1hhqeNl6BEac',
    guildId: '1453092366536937496',
    channelId: '1507450594279821554'
  },
  {
    token: 'MTUwOTU0MTk1Njk3NDU0NzEwNg.GpK1rV.Obm8KJJs-JCVFU_TbwAz8VGND0iVHjEsfRrmlA',
    guildId: '1453092366536937496',
    channelId: '1497704638387064977'
  },
  {
    token: 'MTUwOTU0MjY3NDkxMzMwMDYyMg.G4w3K4.kcXGx36clHiStYea1JgUvIA04kXFZPyFnaNhzw',
    guildId: '1453092366536937496',
    channelId: '1497707747272032430'
  },
  {
    token: 'MTUwOTU0MjY3NDkxMzMwMDYyMg.GVhxXX.uprKqLdpnnL3QqMOznJZaf1eKgbmiXaCG8HpUo',
    guildId: '1453092366536937496',
    channelId: '1497707792734224384'
  },
  {
    token: 'MTUwOTU0NTEzOTU5MTMxOTc2NQ.GUtgNP.Oge-OeTkUuvIRjLprE9hcdMjGH6vJ3DUBuWUSM',
    guildId: '1453092366536937496',
    channelId: '1497707842659160325'
  }
];

bots.forEach(data => {

  const client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildVoiceStates
    ]
  });

  client.once('ready', () => {

    console.log(`${client.user.tag} شغال`);

    const guild = client.guilds.cache.get(data.guildId);

    joinVoiceChannel({
      channelId: data.channelId,
      guildId: guild.id,
      adapterCreator: guild.voiceAdapterCreator,
      selfDeaf: true,
      selfMute: true,
    });

  });

  client.login(data.token);

});