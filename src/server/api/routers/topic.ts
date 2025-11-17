import { z } from 'zod';
import { createTRPCRouter, protectedProcedure, publicProcedure } from '../trpc';

export const topicRouter = createTRPCRouter({
  hello: publicProcedure
    .input(z.object({ text: z.string() }))
    .query(({ input }) => {
      return {
        greeting: `Hello ${input.text} (from topic router)`,
      };
    }),

  getAll: protectedProcedure.query(async ({ ctx }) => {
    return ctx.db.topic.findMany({
      where: {
        userId: ctx.session.user.id,
      },
    });
  }),

  getLatest: protectedProcedure.query(async ({ ctx }) => {
    return ctx.db.topic.findFirst({
      where: {
        userId: ctx.session.user.id,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }),

  create: protectedProcedure
    .input(z.object({ title: z.string() }))
    .mutation(({ ctx, input }) => {
      return ctx.db.topic.create({
        data: {
          title: input.title,
          userId: ctx.session.user.id,
        },
      });
    }),
});
