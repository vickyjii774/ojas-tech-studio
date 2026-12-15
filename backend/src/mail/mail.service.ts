import { Injectable, BadGatewayException, ServiceUnavailableException } from "@nestjs/common";
import { Resend } from "resend";

export interface SendMailInput {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}

export interface SendMailResult {
  id: string | null;
}

@Injectable()
export class MailService {
  isConfigured(): boolean {
    return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);
  }

  async send(input: SendMailInput): Promise<SendMailResult> {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !from) {
      throw new ServiceUnavailableException({
        message:
          "Email sending is not configured. Add RESEND_API_KEY and CONTACT_FROM_EMAIL to the backend environment.",
      });
    }

    const client = new Resend(apiKey);
    const result = await client.emails.send({
      from,
      to: input.to,
      replyTo: input.replyTo || undefined,
      subject: input.subject,
      text: input.text,
    });

    if (result.error) {
      throw new BadGatewayException({
        message: result.error.message || "Email provider rejected the message",
      });
    }

    return { id: result.data?.id ?? null };
  }
}
