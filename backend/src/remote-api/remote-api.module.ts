import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { RemoteApiService } from './remote-api.service';
import { RemoteApiController } from './remote-api.controller';

@Module({
  imports: [
    HttpModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        baseURL:
          config.get<string>('REMOTE_API_BASE_URL') ??
          'https://jsonplaceholder.typicode.com',
        timeout: 10_000,
        maxRedirects: 3,
        headers: { Accept: 'application/json' },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [RemoteApiController],
  providers: [RemoteApiService],
  exports: [RemoteApiService],
})
export class RemoteApiModule {}
