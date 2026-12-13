"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { CheckboxField, SelectField, TextArea, TextField } from "./Field";
import { InquiryForm } from "./InquiryForm";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

/**
 * The customization inquiry (client amend P6): one form, no steps. The
 * visitor ticks the options they want as chips; the selection travels as one
 * comma-separated `options` value. "Other" is the way to ask for anything
 * not listed, described in the project field.
 */
export function CustomizeForm({ locale, dictionary: d }: { locale: Locale; dictionary: Dictionary }) {
  const c = d.customize;
  const f = d.forms.fields;
  /* The form lists short chip labels (client amend, Dec): "Asset tracking"
     without "connectivity", and no "Size and door options". */
  const choices = [
    ...c.options.flatMap((option) => {
      const chip = "chip" in option ? option.chip : option.title;
      return chip ? [chip as string] : [];
    }),
    c.otherOption,
  ];
  const [picked, setPicked] = useState<string[]>([]);

  const toggle = (value: string) =>
    setPicked((current) =>
      current.includes(value) ? current.filter((v) => v !== value) : [...current, value],
    );

  return (
    <InquiryForm kind="customize" locale={locale} dictionary={d} submitLabel={c.submit}>
      {(state) => (
        <>
          <input type="hidden" name="options" value={picked.join(", ")} />

          <div className="grid gap-5 sm:grid-cols-2">
            <TextField name="fullName" label={f.fullName} required autoComplete="name" error={state.errors.fullName} defaultValue={state.values?.fullName} />
            <TextField name="company" label={f.company} required autoComplete="organization" error={state.errors.company} defaultValue={state.values?.company} />
            <TextField name="email" type="email" label={f.email} required autoComplete="email" error={state.errors.email} defaultValue={state.values?.email} />
            <TextField name="phone" type="tel" label={f.phone} optionalSuffix={d.forms.optionalSuffix} autoComplete="tel" error={state.errors.phone} defaultValue={state.values?.phone} />
            <TextField name="country" label={f.country} required autoComplete="country-name" error={state.errors.country} defaultValue={state.values?.country} />
            <SelectField
              name="quantity"
              label={f.quantity}
              optionalSuffix={d.forms.optionalSuffix}
              placeholder={c.quantityPlaceholder}
              options={c.quantities.map((q) => ({ value: q, label: q }))}
              defaultValue={state.values?.quantity}
            />
          </div>

          <fieldset>
            <legend className="text-sm font-medium text-ink-strong">
              {f.options}
              <span className="ms-1 font-normal text-ink-muted">{d.forms.optionalSuffix}</span>
            </legend>
            <ul className="mt-3 flex flex-wrap gap-2">
              {choices.map((choice) => {
                const on = picked.includes(choice);
                return (
                  <li key={choice}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(choice)}
                      className={cn(
                        "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
                        on
                          ? "border-glacier-400 bg-glacier-400/15 text-white"
                          : "border-hairline-strong text-ink-strong hover:border-glacier-400",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "grid h-4 w-4 place-items-center rounded border",
                          on ? "border-glacier-400 bg-glacier-400 text-navy-950" : "border-hairline-strong",
                        )}
                      >
                        {on ? <Icon name="check" size={16} className="scale-75" /> : null}
                      </span>
                      {choice}
                    </button>
                  </li>
                );
              })}
            </ul>
          </fieldset>

          <TextArea name="message" label={f.project} required rows={5} error={state.errors.message} defaultValue={state.values?.message} />
          <CheckboxField name="consent" label={f.consent} error={state.errors.consent} />
        </>
      )}
    </InquiryForm>
  );
}
