"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { submitLead } from "@/lib/api";
import { CheckCircle, Loader2 } from "lucide-react";
import type { LeadFormData } from "@/types";

const schema = z.object({
  name: z.string().min(2, "Введите имя"),
  company: z.string().optional(),
  phone: z.string().min(10, "Введите корректный телефон"),
  email: z.string().email("Некорректный email").optional().or(z.literal("")),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

interface Props {
  productId?: number;
  onSuccess?: () => void;
}

export function LeadForm({ productId, onSuccess }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormValues) {
    setError(null);
    try {
      const payload: LeadFormData = {
        ...data,
        product: productId,
      };
      await submitLead(payload);
      setSubmitted(true);
      reset();
      onSuccess?.();
    } catch {
      setError("Не удалось отправить заявку. Позвоните нам напрямую.");
    }
  }

  if (submitted) {
    return (
      <div className="card p-8 text-center animate-fade-in">
        <CheckCircle size={48} className="text-graphite mx-auto mb-4" strokeWidth={1.5} />
        <h3 className="font-display font-bold text-primary text-xl mb-2">
          Заявка отправлена!
        </h3>
        <p className="text-graphite text-sm">
          Мы свяжемся с вами в ближайшее время.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="card p-6 md:p-8 space-y-4"
      noValidate
    >
      <h3 className="font-display font-bold text-primary text-xl mb-2">
        Запросить коммерческое предложение
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <input
            {...register("name")}
            placeholder="Имя *"
            className="input-field w-full"
          />
          {errors.name && (
            <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>
        <div>
          <input
            {...register("company")}
            placeholder="Компания"
            className="input-field w-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <input
            {...register("phone")}
            placeholder="Телефон *"
            type="tel"
            className="input-field w-full"
          />
          {errors.phone && (
            <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>
          )}
        </div>
        <div>
          <input
            {...register("email")}
            placeholder="Email"
            type="email"
            className="input-field w-full"
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <textarea
          {...register("message")}
          placeholder="Сообщение: что нужно, объёмы, сроки..."
          rows={3}
          className="input-field w-full resize-none"
        />
      </div>

      {error && (
        <p className="text-red-400 text-sm bg-red-900/20 border border-red-900/30 px-4 py-2 rounded-sm">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full justify-center"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Отправка...
          </>
        ) : (
          "Отправить заявку"
        )}
      </button>

      <p className="text-steel text-caption text-center">
        Нажимая кнопку, вы соглашаетесь с{" "}
        <a href="/legal/privacy" className="text-graphite hover:underline">
          политикой конфиденциальности
        </a>
      </p>
    </form>
  );
}
