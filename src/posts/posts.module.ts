import { Module } from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { Post, PostsSchema } from './entities/post.entity';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  controllers: [PostsController],
  providers: [PostsService],
  imports: [
    MongooseModule.forFeature([
      {
        name: Post.name,
        schema: PostsSchema,
      },
    ]),
  ],
})
export class PostsModule {}
