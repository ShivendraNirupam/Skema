import { ServerClient } from "postmark"

const token = (process.env.POSTMARK_SECRET_TOKEN!)
const postmarkClient = new ServerClient(token)

export function sendMail({to, subject, html, text} : {
  to: string,
  subject: string,
  html: string,
  text: string
}) {
  return postmarkClient.sendEmail({
    From: process.env.POSTMARK_FROM_EMAIL!,
    To: to,
    Subject: subject,
    HtmlBody: html,
    TextBody: text
  })
}