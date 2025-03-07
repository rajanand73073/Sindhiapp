import * as nodemailer from 'nodemailer';
import config from '../config/config';

const transporter = nodemailer.createTransport({
  service: config.SMTP_SERVICE,
  auth: {
    user: config.SMTP_EMAIL,
    pass: config.SMTP_PASSWORD,
  },
});

export const sendMail = (to, subject, html) => {
  let message = {
    from: `languageapp2api <${config.SMTP_EMAIL}>`,
    to: to,
    subject: subject,
    html: html,
  };
  transporter
    .sendMail(message)
    .then((res) => {})
    .catch((rej) => {
      console.log(rej);
    });
};

export const sendMailAttachments = (recipients, subject, text, attachments) => {
  let message = {
    from: `languageapp2api <${config.SMTP_EMAIL}>`,
    to: recipients.join(','),
    subject: subject,
    text: text,
    attachments: attachments,
  };
  transporter
    .sendMail(message)
    .then((res) => {})
    .catch((rej) => {
      console.log(rej);
    });
};
