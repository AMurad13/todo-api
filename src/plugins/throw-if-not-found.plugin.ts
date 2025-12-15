import { NotFoundException } from '@nestjs/common';

export function throwIfNotFound(schema) {
  const methods = [
    'findById',
    'findOneAndUpdate',
    'findOneAndDelete',
    'findOne',
    'findByIdAndDelete',
    'findByIdAndUpdate',
  ];

  methods.forEach((method) => {
    schema.post(method, (doc) => {
      if (!doc) throw new NotFoundException('Document not found');
    });
  });
}
