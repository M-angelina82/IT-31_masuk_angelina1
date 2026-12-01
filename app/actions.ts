"use server";

import { z } from "zod";

const orderSchema = z.object({
  fullName: z.string().trim().min(2, "Введіть мінімум 2 символи"),
  email: z.email("Введіть правильну email-адресу"),
  product: z.string().trim().min(2, "Вкажіть назву товару"),
  quantity: z.coerce.number().int().min(1, "Мінімум 1 товар").max(100, "Максимум 100 товарів"),
});

export type OrderState = {
  success: boolean;
  message: string;
  errors: {
    fullName?: string[];
    email?: string[];
    product?: string[];
    quantity?: string[];
  };
};

export async function submitOrder(
  _prevState: OrderState,
  formData: FormData
): Promise<OrderState> {
  const result = orderSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    product: formData.get("product"),
    quantity: formData.get("quantity"),
  });

  if (!result.success) {
    return {
      success: false,
      message: "Перевірте правильність заповнення полів",
      errors: z.flattenError(result.error).fieldErrors,
    };
  }

  return {
    success: true,
    message: "Замовлення успішно оформлено!",
    errors: {},
  };
}
