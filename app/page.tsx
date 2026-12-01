import RequestForm from "./components/RequestForm";

export default function Home() {
  return (
    <main style={{
      maxWidth: "600px",
      margin: "50px auto",
      padding: "30px",
      fontFamily: "Arial, sans-serif"
    }}>
      <h1>Запис на консультацію</h1>
      <p>Заповніть форму, щоб надіслати запит викладачу.</p>
      <RequestForm />
    </main>
  );
}
