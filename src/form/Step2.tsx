import type { UseFormReturn } from "react-hook-form";
import type { FormData } from "../App";

export const Step2 = ({
  formMethods,
}: {
  formMethods: UseFormReturn<FormData>;
}) => {
  const {
    register,
    formState: { errors },
  } = formMethods;

  return (
    <>
      <input
        {...register("name", {
          required: true,
          validate: (name) => {
            return name === "hola" || "valor no válido";
          },
        })}
        placeholder="Name"
      />
      {errors.name && <p>This field is required</p>}
      <input {...register("number", { required: true })} placeholder="Number" />
      <input {...register("email", { required: true })} placeholder="Email" />
    </>
  );
};
