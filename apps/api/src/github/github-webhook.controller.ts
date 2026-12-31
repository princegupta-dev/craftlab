import { Controller, Headers, Post, Req } from '@nestjs/common';
import { Request } from 'express';
import { GithubService } from './github.service';

@Controller('github')
export class GithubWebhookController {
  constructor(private readonly github: GithubService) {}

  @Post('webhooks')
  receive(
    @Req() request: Request & { rawBody?: Buffer },
    @Headers('x-hub-signature-256') signature?: string,
    @Headers('x-github-delivery') delivery?: string,
    @Headers('x-github-event') event?: string,
  ) {
    return this.github.handleWebhook({ signature, delivery, event }, request.rawBody ?? Buffer.from(JSON.stringify(request.body)));
  }
}
