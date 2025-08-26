import nodemailer from 'nodemailer';
import { Logger } from 'winston';

const logger: Logger = require('../utils/logger');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export const sendEmail = async (to: string, subject: string, text: string) => {
  try {
    const info = await transporter.sendMail({ from: process.env.SMTP_USER, to, subject, text });
    logger.info('Email sent', { info });
    return info;
  } catch (error) {
    logger.error('Error sending email', { error });
    throw new Error('Email sending failed');
  }
};