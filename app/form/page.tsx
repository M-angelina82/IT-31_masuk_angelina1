import OrderForm from "../components/OrderForm";

export default function FormPage() {
  return (
    <main className="container">
      <h1>Оформлення замовлення</h1>
      <p>Заповніть форму, щоб оформити замовлення.</p>
      <OrderForm />
    </main>
  );
}
