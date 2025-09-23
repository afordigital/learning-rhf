import { useForm, type SubmitHandler } from "react-hook-form";
import "./App.css";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Step1 } from "./form/Step1";
import { schema } from "./config/schema";
import { DEFAULT_VALUES } from "./config/defaultValues";
import { Step2 } from "./form/Step2";
import { Step3 } from "./form/Step3";

type Inputs = {
  name: string;
  number: string;
  email: string;
  location: string;
};

export type FormData = z.infer<typeof schema>;

function App() {
  const formMethods = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: DEFAULT_VALUES,
  });

  const { handleSubmit, watch } = formMethods;

  const [step, setStep] = useState(1);

  const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data);

  console.log(watch("name"), "app.tsx");

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 text-black"
    >
      {step === 1 && <Step1 formMethods={formMethods} />}
      {step === 2 && <Step2 formMethods={formMethods} />}
      {step === 3 && <Step3 formMethods={formMethods} />}
      <button>Submit</button>
    </form>
  );
}

export default App;
