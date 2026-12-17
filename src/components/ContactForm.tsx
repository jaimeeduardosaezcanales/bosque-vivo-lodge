"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/site";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");
    const form = e.currentTarget;
    const fd = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(fd.get("name") || ""),
          email: String(fd.get("email") || ""),
          company: String(fd.get("company") || ""),
          message: String(fd.get("message") || ""),
          website: String(fd.get("website") || ""),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "No se pudo enviar el mensaje.");
      setStatus("sent");
      setFeedback("Recibimos tu solicitud. Te contactaremos a la brevedad.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Error inesperado al enviar.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block text-on-surface-variant">Nombre completo</span>
          <input
            required
            name="name"
            type="text"
            placeholder="Tu nombre"
            className="h-11 w-full rounded-[10px] border border-ghost-strong bg-bg px-3.5 text-sm text-on-surface placeholder:text-outline"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-on-surface-variant">Correo corporativo</span>
          <input
            required
            name="email"
            type="email"
            placeholder="nombre@empresa.cl"
            className="h-11 w-full rounded-[10px] border border-ghost-strong bg-bg px-3.5 text-sm text-on-surface placeholder:text-outline"
          />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block text-on-surface-variant">Empresa (opcional)</span>
        <input
          name="company"
          type="text"
          placeholder="Nombre de tu organización"
          className="h-11 w-full rounded-[10px] border border-ghost-strong bg-bg px-3.5 text-sm text-on-surface placeholder:text-outline"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-on-surface-variant">¿Qué necesitas resolver?</span>
        <textarea
          required
          name="message"
          rows={4}
          placeholder="Cuéntanos brevemente tu proyecto y objetivo..."
          className="w-full rounded-[10px] border border-ghost-strong bg-bg p-3.5 text-sm text-on-surface placeholder:text-outline"
        />
      </label>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Enviando..." : "Solicitar diagnóstico"}
        </Button>
        <a
          href={SITE.whatsappHref("Hola, me gustaría coordinar un diagnóstico.")}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-medium text-on-surface-variant underline-offset-4 hover:text-on-surface hover:underline"
        >
          O escribir directo por WhatsApp →
        </a>
      </div>

      {feedback && (
        <p
          role="status"
          aria-live="polite"
          className={`text-sm ${status === "error" ? "text-red-400" : "text-accent"}`}
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
