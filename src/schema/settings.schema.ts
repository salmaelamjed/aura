import {  z } from "zod";

const MAX_UPLOAD_SIZE = 1024 * 1024 * 2; // 2MB
const ACCEPTED_FILE_TYPES = ["image/png", "image/jpg", "image/jpeg"];

export const AddDomainSchema = z.object({
  domain: z
    .string()
    .min(4, { message: "A domain must have atleast 3 characters" })
    .refine(
      (value) =>
        /^([a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.)*[a-zA-Z]{2,}$/.test(
          value ?? ""
        ),
      "This is not a valid domain"
    ),
  image: z
    .any()
    .refine((files) => files?.[0]?.size <= MAX_UPLOAD_SIZE, {
      message: "Your file size must be less then 2MB",
    })
    .refine((files) => ACCEPTED_FILE_TYPES.includes(files?.[0]?.type), {
      message: "Only JPG, JPEG & PNG are accepted file formats",
    }),
});

export const DomainSettingsSchema= z.object({
  domain: z
    .string()
    .min(4, { message: "A domain must have at least 3 characters" })
    .refine(
      (value) =>
        /^([?!-]*[A-Za-z0-9-][?!-]*\.)+[A-Za-z]{2,}$/.test(value ?? ""),
      "This is not a valid domain"
    )
    .optional()
    .or(z.literal("").transform(() => undefined)),
  image: z.any().optional(),
  welcomeMessage: z
    .string()
    .min(6, "The message must be at least 6 characters")
    .optional()
    .or(z.literal("").transform(() => undefined)),
})
.refine(
 (schema)=>{
  if(schema.image?.length){
    if(
      ACCEPTED_FILE_TYPES.includes(schema.image?.[0].type!) && 
      schema.image?.[0].size <= MAX_UPLOAD_SIZE
    ){
      return true
    }
  }
  if(!schema.image?.length){
   return true
  }
 },
 {
  message:'The fill be less then 2MB, and on PNG, JPEG & JPG files are accepted',
  path:['image'],
 }
)


export type HelpDeskQuestionsProps={
  question : string 
  answer : string 
}
export const HelpDeskQuestionsSchema = z.object({
  question: z.string().min(1,{message:"Question cannot be left empty"}),
  answer: z.string().min(1,{message:"Question cannot be left empty"})
})

export const FilterQuestionsSchema = z.object({
  question: z.string().min(1,{message:"Question cannot be left empty"})
})

export const AddProductSchema = z.object({
  name: z
  .string()
  .min(3, {message:"the name must have atleast 3 characters"}),
  image: z
  .any()
  .refine((files)=> files?.[0]?.size <= MAX_UPLOAD_SIZE,{
    message:"Your file size must be less the 2MB",
  })
  .refine((files)=>ACCEPTED_FILE_TYPES.includes(files?.[0]?.type),{
    message:"Only JPG, JPEG & PNG are accepted file formats "
  }),
  price:z.string(),
})

export type FilterQuestionsProps = z.infer<typeof FilterQuestionsSchema>;

export type DomainSettingsProps = z.infer<typeof DomainSettingsSchema>;
export type AddProductProps = z.infer<typeof AddProductSchema>;
