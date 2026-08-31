"use client";

import { cloneElement, isValidElement, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  rfqSchema,
  units,
  incotermOptions,
  packagingOptions,
  type RfqInput,
} from "@/lib/rfq-schema";
import { products } from "@/data/products";
import { company } from "@/config/company";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error";

const fieldBase =
  "w-full min-h-11 rounded-sm border bg-white px-3.5 py-2.5 text-body text-[#101c26] transition-colors placeholder:text-[#6b7c8d] focus:outline-none disabled:bg-sunken disabled:text-muted";

export function RFQForm({ defaultProduct }: { defaultProduct?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RfqInput>({
    resolver: zodResolver(rfqSchema),
    defaultValues: {
      product: defaultProduct ?? "",
      unit: units[0],
      incoterm: "",
      packaging: "",
      website: "",
    },
  });

  async function onSubmit(values: RfqInput) {
    setStatus("submitting");
    setServerMessage(null);

    const subject = `Sourcing requirement — ${values.product}`;
    const body = [
      `Full name: ${values.fullName}`,
      `Company: ${values.companyName}`,
      `Email: ${values.email}`,
      `Phone / WhatsApp: ${values.phone}`,
      `Country: ${values.country}`,
      "",
      `Product: ${values.product}`,
      `Quantity: ${values.quantity} ${values.unit}`,
      `Packaging: ${values.packaging}`,
      `Destination port: ${values.destinationPort}`,
      `Preferred Incoterm: ${values.incoterm}`,
      `Target shipment date: ${values.shipmentDate || "Not specified"}`,
      "",
      "Target specification:",
      values.specification,
      "",
      "Additional requirements:",
      values.notes || "None",
    ].join("\n");

    const whatsappText = `${subject}\n\n${body}`;
    if (company.whatsapp) {
      window.open(
        `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(whatsappText)}`,
        "_blank",
        "noopener,noreferrer",
      );
    } else {
      window.open(
        `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
        "_self",
      );
    }
    setStatus("success");
    setServerMessage(
      company.whatsapp
        ? "WhatsApp has been opened with the requirement details. Review the message and press send."
        : "Your email application has been opened with the requirement details. Review the message and press send.",
    );
    reset();
  }

  if (status === "success") {
    return (
      <div className="surface-raised p-8 text-center sm:p-10">
        <CheckCircle2 aria-hidden="true" className="mx-auto size-9 text-success" />
        <h3 className="mt-5 text-h3 text-primary">Request received</h3>
        <p className="mx-auto mt-3 max-w-md text-body text-secondary">
          {serverMessage ??
            `Your requirement has reached our sourcing desk. ${company.responseCommitment}`}
        </p>
        <Button
          variant="secondary"
          className="mt-7"
          onClick={() => {
            setStatus("idle");
            setServerMessage(null);
          }}
        >
          Submit another request
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="surface-raised p-6 sm:p-8"
      aria-describedby="rfq-intro"
    >
      <p id="rfq-intro" className="text-small text-secondary">
        The more precisely you describe the parameters that govern acceptance,
        the firmer the offer we can return. Fields marked with an asterisk are
        required.
      </p>

      {/* Honeypot — hidden from humans and from assistive technology */}
      <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <fieldset className="mt-8 transition-opacity duration-200 disabled:opacity-60" disabled={status === "submitting"}>
        <legend className="label w-full border-b border-hairline pb-2 text-muted">
          Your details
        </legend>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field label="Full name" name="fullName" required error={errors.fullName?.message}>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="Jane Whitfield"
              className={cn(fieldBase, borderFor(errors.fullName))}
              {...register("fullName")}
            />
          </Field>

          <Field label="Company name" name="companyName" required error={errors.companyName?.message}>
            <input
              id="companyName"
              type="text"
              autoComplete="organization"
              placeholder="Whitfield Energy Ltd"
              className={cn(fieldBase, borderFor(errors.companyName))}
              {...register("companyName")}
            />
          </Field>

          <Field label="Work email" name="email" required error={errors.email?.message}>
            <input
              id="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="jane@company.com"
              className={cn(fieldBase, borderFor(errors.email))}
              {...register("email")}
            />
          </Field>

          <Field
            label="Phone or WhatsApp"
            name="phone"
            required
            error={errors.phone?.message}
            hint="Include your country code."
          >
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="+44 20 0000 0000"
              className={cn(fieldBase, borderFor(errors.phone))}
              {...register("phone")}
            />
          </Field>

          <Field label="Country" name="country" required error={errors.country?.message}>
            <input
              id="country"
              type="text"
              autoComplete="country-name"
              placeholder="United Kingdom"
              className={cn(fieldBase, borderFor(errors.country))}
              {...register("country")}
            />
          </Field>
        </div>
      </fieldset>

      <fieldset className="mt-9 transition-opacity duration-200 disabled:opacity-60" disabled={status === "submitting"}>
        <legend className="label w-full border-b border-hairline pb-2 text-muted">
          Requirement
        </legend>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field label="Product" name="product" required error={errors.product?.message}>
            <select
              id="product"
              className={cn(fieldBase, borderFor(errors.product))}
              {...register("product")}
            >
              <option value="">Select a product</option>
              {products.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name}
                </option>
              ))}
              <option value="Other / not listed">Other — not listed</option>
            </select>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Quantity" name="quantity" required error={errors.quantity?.message}>
              <input
                id="quantity"
                type="text"
                inputMode="numeric"
                placeholder="500"
                className={cn(fieldBase, borderFor(errors.quantity))}
                {...register("quantity")}
              />
            </Field>

            <Field label="Unit" name="unit" required error={errors.unit?.message}>
              <select
                id="unit"
                className={cn(fieldBase, borderFor(errors.unit))}
                {...register("unit")}
              >
                {units.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field label="Packaging preference" name="packaging" required error={errors.packaging?.message}>
            <select
              id="packaging"
              className={cn(fieldBase, borderFor(errors.packaging))}
              {...register("packaging")}
            >
              <option value="">Select packaging</option>
              {packagingOptions.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Destination port" name="destinationPort" required error={errors.destinationPort?.message}>
            <input
              id="destinationPort"
              type="text"
              placeholder="Rotterdam"
              className={cn(fieldBase, borderFor(errors.destinationPort))}
              {...register("destinationPort")}
            />
          </Field>

          <Field label="Preferred Incoterm" name="incoterm" required error={errors.incoterm?.message}>
            <select
              id="incoterm"
              className={cn(fieldBase, borderFor(errors.incoterm))}
              {...register("incoterm")}
            >
              <option value="">Select a term</option>
              {incotermOptions.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>

          <Field
            label="Target shipment date"
            name="shipmentDate"
            error={errors.shipmentDate?.message}
            hint="Optional."
          >
            <input
              id="shipmentDate"
              type="date"
              className={cn(fieldBase, borderFor(errors.shipmentDate))}
              {...register("shipmentDate")}
            />
          </Field>
        </div>

        <div className="mt-5 grid gap-5">
          <Field
            label="Target specification"
            name="specification"
            required
            error={errors.specification?.message}
            hint="Moisture, ash, calorific value, grade, size — whichever parameters govern acceptance for you."
          >
            <textarea
              id="specification"
              rows={4}
              placeholder="Moisture 15% max, ash 5% max, foreign matter 2% max, size 5–25 mm screened."
              className={cn(fieldBase, "min-h-28 resize-y", borderFor(errors.specification))}
              {...register("specification")}
            />
          </Field>

          <Field
            label="Additional requirements"
            name="notes"
            error={errors.notes?.message}
            hint="Optional. Inspection arrangements, documentation needs, marking, schedule."
          >
            <textarea
              id="notes"
              rows={3}
              placeholder="Third-party inspection at loading required. Phytosanitary certificate needed for destination."
              className={cn(fieldBase, "min-h-24 resize-y", borderFor(errors.notes))}
              {...register("notes")}
            />
          </Field>
        </div>
      </fieldset>

      {status === "error" && serverMessage && (
        <p
          role="alert"
          className="mt-7 flex items-start gap-2.5 rounded-sm bg-danger-wash px-4 py-3 text-small text-danger"
        >
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {serverMessage}
        </p>
      )}

      {/* Progress is announced, not only shown on the button. */}
      <p aria-live="polite" className="sr-only">
        {status === "submitting" ? "Sending your request" : ""}
      </p>

      <div className="mt-8 flex flex-col gap-4 border-t border-hairline pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-small text-muted">{company.responseCommitment}</p>
        <Button type="submit" size="lg" loading={status === "submitting"} loadingLabel="Sending request">
          Send request
          <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </form>
  );
}

function borderFor(error: unknown) {
  return error
    ? "border-danger focus:border-danger"
    : "border-hairline focus:border-accent";
}

function Field({
  label,
  name,
  required = false,
  hint,
  error,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  const hintId = hint ? `${name}-hint` : undefined;
  const errorId = error ? `${name}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ");

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-small font-medium text-primary">
        {label}
        {required && (
          <>
            <span aria-hidden="true" className="ml-1 text-accent">
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        )}
      </label>

      {/*
        aria-describedby and aria-invalid are injected onto the control itself
        so the association is real, rather than sitting on a wrapper where
        assistive technology would never find it.
      */}
      {isValidElement<Record<string, unknown>>(children)
        ? cloneElement(children, {
            "aria-describedby": describedBy || undefined,
            "aria-invalid": error ? true : undefined,
          })
        : children}

      {hint && (
        <p id={hintId} className="mt-1.5 text-small text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 flex items-center gap-1.5 text-small text-danger">
          <AlertCircle aria-hidden="true" className="size-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
