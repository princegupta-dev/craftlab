import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthModule } from './health/health.module';
import { LearningPathsModule } from './learning-paths/learning-paths.module';
import { LearningPath } from './learning-paths/learning-path.entity';
import { LearningPathVersion } from './learning-paths/learning-path-version.entity';
import { Phase } from './learning-paths/phase.entity';
import { Challenge } from './learning-paths/challenge.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres' as const,
        url: config.getOrThrow<string>('DATABASE_URL'),
        entities: [LearningPath, LearningPathVersion, Phase, Challenge],
        migrations: ['dist/database/migrations/*.js'],
        synchronize: false,
        migrationsRun: false,
      }),
    }),
    HealthModule,
    LearningPathsModule,
  ],
})
export class AppModule {}
