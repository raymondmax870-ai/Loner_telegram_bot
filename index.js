const { Telegraf } = require('telegraf');

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
  ctx.reply('Yo! I be Loner Bot 🤖\n\nSend /menu to see wetin I fit do.');
});

bot.command('menu', (ctx) => {
  ctx.reply('📋 MENU\n\n/start - Start bot\n/menu - Show menu\n/hi - Say hi\n/about - About Loner');
});

bot.command('hi', (ctx) => {
  ctx.reply(`Hi ${ctx.from.first_name}! 👋 How you dey?`);
});

bot.command('about', (ctx) => {
  ctx.reply('Loner Bot - Built by Raymond. Simple, fast, no wahala.');
});

bot.on('text', (ctx) => {
  const text = ctx.message.text.toLowerCase();
  if (text.includes('hello') || text.includes('hi')) {
    ctx.reply('Hello! Send /menu');
  } else {
    ctx.reply('I hear you 👂 Send /menu to see commands');
  }
});

bot.launch();
console.log('Loner Bot is running...');
