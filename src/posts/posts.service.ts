import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { Post } from './entities/post.entity';
import { InjectModel } from '@nestjs/mongoose';
import { CreatePostDto } from './dto/create-post.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectModel(Post.name)
    private postsModel: Model<Post>,
  ) {}

  async create(createPostDto: CreatePostDto) {
    const post = new this.postsModel(createPostDto);

    return post.save();
  }

  async findAll() {
    return this.postsModel.find().exec();
  }

  async findOne(id: string) {
    const post = await this.postsModel.findById(id);

    if (!post) throw new NotFoundException(`Post with ${id} not found`);

    return post;
  }

  async update(id: string, updatePostDto: CreatePostDto) {
    const post = await this.postsModel
      .findByIdAndUpdate(id, updatePostDto, { new: true })
      .exec();

    return post;
  }

  async delete(id: string) {
    const post = this.postsModel.findByIdAndDelete(id);

    return post;
  }
}
