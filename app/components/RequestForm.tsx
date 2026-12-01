"use client";

import { useActionState } from "react";
import { submitRequest, type FormState } from "../actions";

const initialState: FormState = {
  success: false,
  message: "",
  errors: {},
};

export default function RequestForm() {
  const [state, formAction, isPending] = useActionState(
    submitRequest,
    initialState
  );

  return (
    <form action={formAction} noValidate>
      <div>
        <label htmlFor="fullName">ПІБ студента</label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          placeholder="Введіть ваше ім’я та прізвище"
        />
        {state.errors.fullName?.map((error, index) => (
          <p key={index} className="error">{error}</p>
        ))}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="example@gmail.com"
        />
        {state.errors.email?.map((error, index) => (
          <p key={index} className="error">{error}</p>
        ))}
      </div>

      <div>
        <label htmlFor="topic">Тема консультації</label>
        <select id="topic" name="topic" defaultValue="">
          <option value="" disabled>Оберіть тему</option>
          <option value="HTML">HTML</option>
          <option value="CSS">CSS</option>
          <option value="Next.js">Next.js</option>
        </select>
        {state.errors.topic?.map((error, index) => (
          <p key={index} className="error">{error}</p>
        ))}
      </div>

      <div>
        <label htmlFor="details">Ваше запитання до викладача</label>
        <textarea
          id="details"
          name="details"
          rows={5}
          placeholder="Опишіть, що саме вас цікавить..."
        />
        {state.errors.details?.map((error, index) => (
          <p key={index} className="error">{error}</p>
        ))}
      </div>

      <button type="submit" disabled={isPending}>
        {isPending ? "Надсилання..." : "Надіслати"}
      </button>

      {state.message && (
        <p aria-live="polite" className={state.success ? "success" : "error"}>
          {state.message}
        </p>
      )}
    </form>
  );
}
