import TelegramBot from 'node-telegram-bot-api';
import { storage } from './storage';
import { randomBytes } from 'crypto';

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || process.env.BOT_TOKEN || '';

if (!BOT_TOKEN) {
  console.warn('TELEGRAM_BOT_TOKEN not found. Telegram bot functionality will not work.');
}

let bot: TelegramBot | null = null;

export function startTelegramBot() {
  if (!BOT_TOKEN) {
    console.log('Telegram bot not started: missing token');
    return;
  }

  try {
    bot = new TelegramBot(BOT_TOKEN, { polling: true });

    bot.onText(/\/start/, async (msg) => {
      const chatId = msg.chat.id;
      const username = msg.from?.username;

      if (!username) {
        bot?.sendMessage(chatId, '❌ You need to set a Telegram username to use this bot.');
        return;
      }

      try {
        // Check if user already has ANY verification code (regardless of used status)
        const existingCode = await storage.getAnyCodeForUser(username);
        
        if (existingCode) {
          bot?.sendMessage(
            chatId,
            `🔐 Your WaCosmo verification code is: \`${existingCode.code}\`\n\nThis code is permanent and will not expire.\nUse this code in the verification code field during registration.`,
            { parse_mode: 'Markdown' }
          );

          console.log(`Returned existing permanent verification code ${existingCode.code} for user @${username}`);
        } else {
          // Generate a new unique 6-digit verification code only if user has NO codes at all
          const code = randomBytes(3).toString('hex').toUpperCase();
          
          // Set a far future date to make it effectively permanent
          const expiresAt = new Date('2099-12-31');

          await storage.createVerificationCode({
            code,
            telegramUsername: username,
            expiresAt,
          });

          bot?.sendMessage(
            chatId,
            `🔐 Your WaCosmo verification code is: \`${code}\`\n\nThis code is permanent and will not expire.\nUse this code in the verification code field during registration.`,
            { parse_mode: 'Markdown' }
          );

          console.log(`Generated new permanent verification code ${code} for user @${username} (first time user)`);
        }
      } catch (error) {
        console.error('Error handling verification code:', error);
        bot?.sendMessage(chatId, '❌ An error occurred while handling your verification code. Please try again.');
      }
    });

    bot.on('polling_error', (error) => {
      console.error('Telegram bot polling error:', error);
    });

    console.log('Telegram bot started successfully');
  } catch (error) {
    console.error('Failed to start Telegram bot:', error);
  }
}

export { bot };
