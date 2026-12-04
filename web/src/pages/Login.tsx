import { useEffect, useState } from 'react';
import { config } from '../../app.config.ts';
import { api } from '../lib/api.ts';
import { useAuth } from '../lib/auth.tsx';
import { useI18n } from '../lib/i18n.tsx';
import { useTheme } from '../lib/theme.tsx';
import { Button, Card, Input, Label } from '../components/ui/index.tsx';
import { Moon, Sun } from 'lucide-react';

export function Login() {
  const { t, l, lang, setLang } = useI18n();
  const { mode, toggle } = useTheme();
  const { login } = useAuth();
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const [demo, setDemo] = useState<{ email: string; role: string }[]>([]);
  useEffect(() => { api('/public').then((p) => setDemo(p.demoUsers)).catch(() => {}); }, []);
  return (
    <div className="grid min-h-full lg:grid-cols-2">
      <div className="relative hidden lg:block"><img src={import.meta.env.BASE_URL + 'img/courier.jpg'} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-black/70 p-8 text-white"><div className="text-3xl font-bold">{l(config.brand.name)}</div><p className="mt-1 text-white/80">{l(config.brand.tagline)}</p></div></div>
      <div className="relative flex items-center justify-center p-4">
      <div className="absolute end-3 top-3 flex gap-2">
        {config.languages.enabled.length > 1 && <Button variant="outline" size="sm" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>{lang === 'en' ? 'العربية' : 'English'}</Button>}
        <Button variant="outline" size="sm" aria-label={t('theme')} onClick={toggle}>{mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}</Button>
      </div>
      <Card className="w-full max-w-sm p-6">
        <div className="mb-6 flex flex-col items-center gap-2 text-center">
          <img src={mode === 'dark' ? config.brand.logoDark : config.brand.logo} alt="" className="h-14 w-14" />
          <h1 className="text-xl font-semibold">{l(config.brand.name)}</h1>
          <p className="text-sm text-muted-foreground">{l(config.brand.tagline)}</p>
        </div>
        <form className="space-y-4" onSubmit={async (e) => { e.preventDefault(); setBusy(true); setErr(''); try { await login(email, password); } catch (x: any) { setErr(x.message); } finally { setBusy(false); } }}>
          <div><Label>{t('email')}</Label><Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" dir="ltr" /></div>
          <div><Label>{t('password')}</Label><Input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" dir="ltr" /></div>
          {err && <p className="text-sm text-danger" role="alert">{err}</p>}
          <Button className="w-full" disabled={busy}>{t('signIn')}</Button>
        </form>
        {demo.length > 0 && (
          <div className="mt-5 border-t pt-4 text-xs text-muted-foreground">
            <p className="mb-2 font-medium">{t('demoLogins')}</p>
            <ul className="space-y-1">{demo.map((d) => (
              <li key={d.email}><button type="button" className="cursor-pointer underline" dir="ltr" onClick={() => { setEmail(d.email); setPassword('demo1234'); }}>{d.email}</button> <span className="opacity-70">({config.roles.find((r) => r.key === d.role)?.label[lang] ?? d.role})</span></li>))}</ul>
          </div>)}
      </Card>
      </div>
    </div>
  );
}
