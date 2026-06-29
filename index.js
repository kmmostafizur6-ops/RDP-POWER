const { Telegraf } = require('telegraf');

// আপনার BotFather থেকে পাওয়া টোকেন এখানে দিন
const bot = new Telegraf(FastTaskEarnBot );

// /start কমান্ডের উত্তর
bot.start((ctx) => {
  ctx.reply('স্বাগতম! ক্যাপচা সমাধান করে আয় করতে আমাদের সাথে যুক্ত থাকুন।');
});

// ব্যবহারকারী কোনো টেক্সট লিখলে
bot.on('text', (ctx) => {
  const message = ctx.message.text;
  
  // এখানে আপনি আপনার লজিক বসাবেন
  if (message === 'Balance') {
    ctx.reply('আপনার বর্তমান ব্যালেন্স: ০.০০ টাকা');
  } else {
    ctx.reply('দয়া করে সঠিক কমান্ড ব্যবহার করুন।');
  }
});

// বট চালু করা
bot.launch().then(() => {
  console.log('বট সফলভাবে চালু হয়েছে!');
});
