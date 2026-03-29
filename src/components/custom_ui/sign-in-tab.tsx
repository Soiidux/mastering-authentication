"use client";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { useForm , SubmitHandler, Controller} from "react-hook-form";
import { Input } from "../ui/input";
import { PasswordInput } from "../ui/password-input";
import { LoadingSwap } from "../ui/loading-swap";
import { Button } from "../ui/button";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const signInSchema = z.object({
  email: z.email({ message: "Invalid email address" }),
  password: z.string().min(8, { message: "Password must be at least 8 characters" }),
})

type SignInFormData = z.infer<typeof signInSchema>;

export default function SignInTab() {
const router = useRouter();
const form = useForm<SignInFormData>({
  resolver: zodResolver(signInSchema),
  mode: "onChange",
  defaultValues: {
    email: "",
    password: "",
  },
})
const handleSignIn: SubmitHandler<SignInFormData> = async (data: SignInFormData) => {
  await authClient.signIn.email({ ...data, callbackURL: "/" }, {
    onError: (error) => {
      toast.error(error.error.message || "Failed to sign in")
    },
    onSuccess: () => {
      router.push("/");
    },
  })
  form.reset();
};
return (
  <form onSubmit={form.handleSubmit(handleSignIn)}>
    <FieldGroup>
      <Controller
        name="email"
        control={form.control}
        render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Email</FieldLabel>
              <Input type="email" id={field.name} {...field} aria-invalid={fieldState.invalid} />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
        )}
      />
      <Controller
        name="password"
        control={form.control}
        render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Password</FieldLabel>
              <PasswordInput id={field.name} {...field} aria-invalid={fieldState.invalid} />
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </Field>
        )}
      />
      <Button type="submit" disabled={form.formState.isSubmitting} className={`${form.formState.isSubmitting ? "opacity-50" : ""}`}>
        <LoadingSwap isLoading={form.formState.isSubmitting}>Sign In</LoadingSwap>
      </Button>
    </FieldGroup>
  </form>
)}