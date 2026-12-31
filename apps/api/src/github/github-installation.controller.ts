import { Controller, Get, Query } from '@nestjs/common';
import { GithubService } from './github.service';

@Controller('github')
export class GithubInstallationController {
  constructor(private readonly github: GithubService) {}

  @Get('callback')
  complete(@Query('installation_id') installationId?: string, @Query('state') state?: string) {
    return this.github.completeInstallation(installationId ?? '', state ?? '');
  }
}
