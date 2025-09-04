import { z } from "zod";
import { t } from "@worker/trpc/trpc-instance";
import { generateImage } from "../features/generateRouter/generateImage";

export const generateRouter = t.router({
  generatePastImage: t.procedure
    .input(z.object({ imageData: z.string(), prompt: z.string() }))
    .mutation(async ({ input: { imageData, prompt }, ctx }) => {
      const API_KEY = ctx.env.API_KEY;
      const API_URL = ctx.env.API_URL;
      const MODEL = ctx.env.MODEL;

      return await generateImage(imageData, prompt, {
        API_KEY,
        API_URL,
        MODEL,
      });
    }),
});
