import { TRPCError } from "@trpc/server";

type GenerateEnv = {
  API_KEY: string;
  API_URL: string;
  MODEL: string;
};

export async function generateImage(
  imageData: string,
  prompt: string,
  { API_KEY, API_URL, MODEL }: GenerateEnv
) {
  if (!imageData || !prompt) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Missing imageDataUrl or prompt",
    });
  }

  const match = imageData.match(/^data:image\/(\w+);base64,(.*)$/);
  if (!match) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Invalid image data URL format. Expected "data:image/...;base64,..."`,
    });
  }

  let resultUrl: string | null = null;

  try {
    const res = await fetch(
      API_URL
        ? API_URL + "/chat/completions"
        : "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: MODEL || "google/gemini-2.5-flash-image-preview:free",
          messages: [
            {
              role: "user",
              content: [
                { type: "text", text: prompt },
                { type: "image_url", image_url: { url: imageData } },
              ],
            },
          ],
        }),
      }
    );
    const data = (await res.json()) as any;
    console.log("🏃‍♀️🏃‍♀️🏃‍♀️:", data)

    if (!data) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "unknow error!",
      });
    } else if (data.error && data.error.message && data.error.code === 429) {
      throw new TRPCError({
        code: "TOO_MANY_REQUESTS",
        message: data.error.message,
      });
    }

    resultUrl =
      data.choices?.[0]?.message?.images?.[0].type === "image_url"
        ? data.choices?.[0]?.message?.images?.[0].image_url?.url
        : null;
    return { imageUrl: resultUrl };
  } catch (error) {
    throw error;
  }
}
