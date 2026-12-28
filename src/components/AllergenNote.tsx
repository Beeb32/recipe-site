import type { Locale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import type { AllergenReport } from "@/lib/allergens";

// Allergens read from the ingredient list, with the reminder that this is automatic and not clinically tested.
export function AllergenNote({ allergens, locale }: { allergens: AllergenReport; locale: Locale }) {
  const strings = t(locale);
  const chip = "rounded-full border px-2.5 py-0.5 text-xs";
  return (
    <section aria-label={strings.allergensTitle} className="mt-8 rounded-2xl border border-black/10 dark:border-white/10 p-4 sm:p-5">
      <h2 className="mb-2 text-base font-semibold">{strings.allergensTitle}</h2>
      {allergens.contains.length > 0 ? (
        <div className="mb-2 flex flex-wrap items-center gap-2 text-sm">
          <span className="font-medium">{strings.allergensContains}:</span>
          {allergens.contains.map((a) => (
            <span key={a} className={`${chip} border-amber-500/60 bg-amber-500/10`}>
              {strings.allergenNames[a]}
            </span>
          ))}
        </div>
      ) : (
        <p className="mb-2 text-sm">{strings.allergensNone}</p>
      )}
      {allergens.maybe.length > 0 && (
        <div className="mb-2 flex flex-wrap items-center gap-2 text-sm">
          <span className="font-medium">{strings.allergensMaybe}:</span>
          {allergens.maybe.map((a) => (
            <span key={a} className={`${chip} border-dashed border-black/30 dark:border-white/35`}>
              {strings.allergenNames[a]}
            </span>
          ))}
        </div>
      )}
      <p className="mt-3 text-xs leading-snug opacity-65">{strings.allergensDisclaimer}</p>
    </section>
  );
}
