import LeadForm from "@/app/component/LeadForm";

export default function Home() {
  return (
    <main
      style={{
        maxWidth: 500,
        margin: "80px auto",
        padding: 20,
        fontFamily: "sans-serif",
      }}
    >
      <h1 style={{ fontSize: 28 }}>Book Your Appointment 🚀</h1>

      <p style={{ marginBottom: 20 }}>
        Fill the form and we will contact you on WhatsApp
      </p>

      <LeadForm />
    </main>
  );
}
