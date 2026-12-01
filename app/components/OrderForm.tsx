"use client";

import { useActionState } from "react";
import { submitOrder, type OrderState } from "../actions";

const initialState: OrderState = {
  success: false,
  message: "",
  errors: {},
};

export default function OrderForm() {
  const [state, formAction, isPending] = useActionState(
    submitOrder,
    initialState
  );

  return (
    <form action={formAction} noValidate className="order-form">
      <label htmlFor="fullName">Ваше ім’я та прізвище</label>
      <input id="fullName" name="fullName" type="text" placeholder="Ім’я та прізвище" />
      {state.errors.fullName?.map((error, i) => <p className="error" key={i}>{error}</p>)}

      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" placeholder="example@gmail.com" />
      {state.errors.email?.map((error, i) => <p className="error" key={i}>{error}</p>)}

      <label htmlFor="product">Назва товару</label>
      <input id="product" name="product" type="text" placeholder="Введіть назву товару" />
      {state.errors.product?.map((error, i) => <p className="error" key={i}>{error}</p>)}

      <label htmlFor="quantity">Кількість</label>
      <input id="quantity" name="quantity" type="number" min="1" max="100" defaultValue="1" />
      {state.errors.quantity?.map((error, i) => <p className="error" key={i}>{error}</p>)}

      <button className="button" type="submit" disabled={isPending}>
        {isPending ? "Надсилання..." : "Оформити замовлення"}
      </button>

      {state.message && (
        <p aria-live="polite" className={state.success ? "success" : "error"}>
          {state.message}
        </p>
      )}
    </form>
  );
}
