import React from "react";
import { useForm } from "react-hook-form";
import { DevTool } from "@hookform/devtools";
import "./App.css";

interface FormData {
  username: string;
  email: string;
  channel: string;
}

const App = () => {
  return <MyForm />;
};

const MyForm: React.FC = () => {
  const form = useForm<FormData>({
    defaultValues: {
      username: "",
      email: "",
      channel: "",
    },
  });
  const { register, control, handleSubmit, formState } = form;
  const { errors } = formState;
  const onSubmit = (data: FormData) => {
    console.log("Success data: ", data);
  };
  return (
    <div>
      <form
        className="mx-auto my-5 flex w-100 flex-col rounded-md border border-slate-500 p-6"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <label htmlFor="username">Username</label>
        <input
          type="text"
          placeholder="khant@dev"
          id="username"
          className="mt-2 mb-0 rounded border border-slate-500 p-1"
          {...register("username", { required: "Username is required." })}
        />
        <p className="error">{errors.username?.message}</p>
        <label htmlFor="email">Email</label>
        <input
          type="text"
          placeholder="bob67@gmail.com"
          id="email"
          className="mt-2 mb-0 rounded border border-slate-500 p-1"
          {...register("email", {
            pattern: {
              value:
                /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
              message: "Invalid email format",
            },
            validate: {
              notAdmin: (fieldValue) =>
                fieldValue !== "admin@example.com" ||
                "Please enter a different email address.",
            },
          })}
        />
        <p className="error">{errors.email?.message}</p>

        <label htmlFor="channel">Channel Name</label>
        <input
          type="text"
          placeholder="Mr Beast"
          id="channel"
          className="mt-2 mb-0 rounded border border-slate-500 p-1"
          {...register("channel", {
            required: "Channel name should be included.",
          })}
        />
        <p className="error">{errors.channel?.message}</p>

        <button
          type="submit"
          className="my-4 cursor-pointer rounded bg-slate-200 py-1 text-black hover:bg-slate-400 hover:text-white hover:outline hover:outline-white"
        >
          Submit
        </button>
      </form>
      <DevTool control={control} />
    </div>
  );
};

export default App;
