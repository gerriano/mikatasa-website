// The contact form validates in place. It has no destination yet (the client
// will choose the receiving address later), so it says so plainly instead of
// pretending to send.
const form = document.querySelector<HTMLFormElement>("[data-contact]");
if (form) {
  const status = form.querySelector<HTMLElement>(".form__status")!;
  const { email, phone } = form.dataset;
  const messages: Record<string, string> = {
    name: "Isi nama Anda.",
    email: "Isi email yang valid, misalnya nama@perusahaan.co.id.",
    message: "Tulis kebutuhan Anda.",
  };

  const clear = (field: HTMLInputElement | HTMLTextAreaElement) => {
    field.removeAttribute("aria-invalid");
    field.closest(".field")?.querySelector(".field__error")?.remove();
  };

  form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]").forEach((f) =>
    f.addEventListener("input", () => clear(f)),
  );

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const required = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]")];
    required.forEach(clear);
    const invalid = required.filter((f) => !f.checkValidity() || !f.value.trim());
    for (const f of invalid) {
      f.setAttribute("aria-invalid", "true");
      const note = document.createElement("p");
      note.className = "field__error";
      note.id = `${f.id}-error`;
      note.textContent = messages[f.name] ?? "Lengkapi kolom ini.";
      f.setAttribute("aria-describedby", note.id);
      f.closest(".field")?.append(note);
    }
    if (invalid.length) {
      invalid[0].focus();
      status.dataset.state = "error";
      status.textContent = "Ada kolom yang perlu dilengkapi.";
      return;
    }
    status.dataset.state = "pending";
    status.textContent = `Formulir ini belum tersambung ke email tim kami, jadi pesan belum terkirim. Untuk sementara, kirim ke ${email} atau telepon ${phone}.`;
  });
}
