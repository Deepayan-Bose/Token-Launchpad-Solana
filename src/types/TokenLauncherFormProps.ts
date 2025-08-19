import z from "zod";

export const TokenLauncherFormProps = z.object({
    tokenName : z
        .string()
        .min(1, "Token name must be at least 1 character")
        .max(15, "Token Name can have at most 20 characters long"),
    tokenSymbol : z
        .string()
        .min(1, "Token Symbol must have at learn 1 character")
        .max(5, "Token Symbol can have at most 5 characters long"),
    imageURL : z
        .url("Invalid URL")
        .optional(),
    decimals : z
        .coerce.number("Please enter a valid number")
        .refine((val) => val !== 0, {
            message : "Please enter a non-zero number"
        })
        .int("Decimal should have only integral values"),
    initialSupply : z
        .coerce.number("Please enter a valid number")
        .refine((val) => val !== 0, {
            message : "Please enter a non-zero number"
        })
        .int("Initial Supply should have only integral values"),
});



export type TokenLauncherFormPropsType = z.infer<typeof TokenLauncherFormProps >;