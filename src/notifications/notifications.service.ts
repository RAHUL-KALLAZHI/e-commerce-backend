import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class NotificationsService {
  private logger = new Logger(NotificationsService.name);

  async sendEmail(to: string, subject: string, html: string) {
    // TODO: integrate with SendGrid / SES
    this.logger.log(`Sending email to ${to} | ${subject}`);
  }

  async sendPush(deviceToken: string, title: string, body: string) {
    // TODO: integrate with FCM
    this.logger.log(`Sending push to ${deviceToken} | ${title}`);
  }

  async sendOrderConfirmation(userId: string, orderId: string) {
    // Lookup user, send email/SMS/push
    this.logger.log(`Order confirmation for user ${userId}, order ${orderId}`);
  }
}
