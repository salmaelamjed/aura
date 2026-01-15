import z from "zod";

const MAX_UPLOAD_SIZE = 1024 * 1024 * 2; // 2MB
const ACCEPTED_FILE_TYPES = ["image/png", "image/jpg", "image/jpeg"];

export const ConvesationSearchSchema=z.object({
    query: z.string().min(1, {message:"You must entery a search query"}),
    domain : z.string().min(1 , {message : "You must select a domain"}),
})
export type ConvesationSearchProps = z.infer<typeof ConvesationSearchSchema>;
export type ChatBotMessageProps ={
    content?: string ;
    image?: any;
}

export const ChatBotMessageSchema= z
  .object({
    content: z
      .string()
      .min(1)
      .optional()
      .or(z.literal("").transform(() => undefined)),
    image: z.any().optional(),
  })
  .refine(
    (schema) => {
      if (schema.image?.length) {
        if (
          ACCEPTED_FILE_TYPES.includes(schema.image?.[0]?.type!) &&
          schema.image?.[0]?.size <= MAX_UPLOAD_SIZE
        ) {
          return true;
        }
        return true;
      }
      if (!schema.image?.length) {
        return true;
      }
    },
    {
      message: "Invalid file type or size",
    }
  );