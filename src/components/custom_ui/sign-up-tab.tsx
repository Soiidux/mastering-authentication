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

const signUpSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  email: z.email({ message: "Invalid email address" }),
  password: z.string().min(8, { message: "Password must be at least 8 characters" }),
})

type SignUpFormData = z.infer<typeof signUpSchema>;

type OpenEmailVerificationTab = (user: { email: string; name: string } | null) => void;
export default function SignUpTab({openEmailVerificationTab} : {openEmailVerificationTab: OpenEmailVerificationTab}) {
  const router = useRouter();
  const form = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  })
  const handleSignUp: SubmitHandler<SignUpFormData> = async (data: SignUpFormData) => {
    const res = await authClient.signUp.email({ ...data, callbackURL: "/" }, {
      onError: (error) => {
        toast.error(error.error.message || "Failed to sign up")
      },
    });
    form.reset();
    if (res.error == null && !res.data.user.emailVerified) {
      const user = { email: res.data.user.email, name: res.data.user.name }
      openEmailVerificationTab(user);
    }
  };
  return (
    <form onSubmit={form.handleSubmit(handleSignUp)}>
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                <Input type="text" id={field.name} {...field} aria-invalid={fieldState.invalid} />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
          )}
        />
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
          <LoadingSwap isLoading={form.formState.isSubmitting}>Create</LoadingSwap>
        </Button>
      </FieldGroup>
    </form>
  )
}