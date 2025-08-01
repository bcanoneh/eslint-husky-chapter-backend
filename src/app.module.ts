// NestJs imports
import { Module } from '@nestjs/common';

// Thirdy-party imports

// Custom imports
import { AppController } from '@src/app.controller';
import { AppService } from '@src/app.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
