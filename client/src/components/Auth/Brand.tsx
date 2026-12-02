import { ShieldCheck, Sparkles, Users } from 'lucide-react';
import type { TranslationKeys } from '~/hooks';
import { useLocalize } from '~/hooks';

const features: { icon: typeof Users; text: TranslationKeys }[] = [
  { icon: ShieldCheck, text: 'com_auth_brand_feature_secure' },
  { icon: Sparkles, text: 'com_auth_brand_feature_models' },
  { icon: Users, text: 'com_auth_brand_feature_team' },
];

/** The sign-in side panel. It is hidden below the `lg` breakpoint, where the layout shows the logo above the form instead. */
export default function Brand({ title }: { title: string }) {
  const localize = useLocalize();

  return (
    <aside className="auth-brand relative hidden flex-col justify-between overflow-hidden p-12 text-white lg:flex">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="auth-brand-shape auth-brand-shape-1" />
        <div className="auth-brand-shape auth-brand-shape-2" />
        <div className="auth-brand-shape auth-brand-shape-3" />
      </div>

      <div className="relative z-10 flex items-center gap-3 self-start">
        <img src="assets/logo.svg" alt="" className="h-9 w-auto" />
        <span className="text-xl font-semibold tracking-tight">{title}</span>
      </div>

      <div className="relative z-10 max-w-md">
        <h2 className="text-4xl leading-tight font-semibold tracking-tight text-balance">
          {localize('com_auth_brand_headline')}
        </h2>
        <p className="mt-4 text-base text-white/70">{localize('com_auth_brand_subtitle')}</p>
        <ul className="mt-10 space-y-5">
          {features.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3.5">
              <span className="auth-brand-icon mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="text-sm leading-relaxed text-white/80">{localize(text)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 flex items-end justify-between gap-6">
        <img
          src="assets/mimos-logo.png"
          alt={localize('com_auth_brand_owner_logo')}
          className="h-10 w-auto"
        />
        <p className="text-right text-xs leading-relaxed text-white/60">
          {localize('com_auth_brand_copyright', { 0: String(new Date().getFullYear()) })}
          <br />
          {localize('com_auth_brand_owner')}
        </p>
      </div>
    </aside>
  );
}
