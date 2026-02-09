import { config as dotenvConfig } from 'dotenv';

dotenvConfig({ path: `.env.${process.env.NODE_ENV}` });

export const cronConfig = {
  installmentPaymentCron: {
    cronPattern: process.env.INSTALLMENT_PAYMENT_CRON_PATTERN,
    cronTimezone: process.env.INSTALLMENT_PAYMENT_CRON_TIMEZONE,
  },
  recurringPaymentCron: {
    cronPattern: process.env.RECURRING_PAYMENT_CRON_PATTERN,
    cronTimezone: process.env.RECURRING_PAYMENT_CRON_TIMEZONE,
  },
  setExpiredSubscriptionCron: {
    cronPattern: process.env.SET_EXPIRED_SUBSCRIPTION_CRON_PATTERN,
    cronTimezone: process.env.SET_EXPIRED_SUBSCRIPTION_CRON_TIMEZONE,
  },
  reminderSubscriptionCron: {
    cronPattern: process.env.SUBSCRIPTION_REMINDER_CRON_PATTERN,
    cronTimezone: process.env.SUBSCRIPTION_REMINDER_CRON_TIMEZONE,
  },
};
