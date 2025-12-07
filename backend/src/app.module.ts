import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { TasksModule } from './tasks/tasks.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        let uri = configService.get<string>('MONGO_URI');
        if (!uri || uri.includes('localhost')) {
          console.log('Local MongoDB URI not found or connecting to localhost. Attempting to start in-memory MongoDB...');
          try {
            // eslint-disable-next-line @typescript-eslint/no-var-requires
            const { MongoMemoryServer } = require('mongodb-memory-server');
            const mongod = await MongoMemoryServer.create();
            uri = mongod.getUri();
            console.log('Started in-memory MongoDB at:', uri);
          } catch (e) {
            console.log('Failed to start in-memory MongoDB, falling back to localhost', e);
            uri = uri || 'mongodb://localhost:27017/todo-list';
          }
        }
        return {
          uri,
        };
      },
      inject: [ConfigService],
    }),
    UsersModule,
    TasksModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
