import { useForm } from '@inertiajs/react';
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react';

import PageHero from '@/components/site/PageHero';
import PublicLayout from '@/layouts/PublicLayout';
import type { SiteSettings } from '@/layouts/PublicLayout';

interface Props {
    settings: SiteSettings;
}

export default function Contact({ settings }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
        website: '',
    });

    function submit(event: React.FormEvent) {
        event.preventDefault();

        post('/contact', {
            preserveScroll: true,
            onSuccess: () => reset('name', 'email', 'subject', 'message'),
        });
    }

    return (
        <PublicLayout settings={settings}>
            <PageHero
                breadcrumbs={[{ label: 'Beranda', href: '/' }, { label: 'Kontak' }]}
                eyebrow="Hubungi kami"
                title="Kontak"
                description="Sampaikan pertanyaan, masukan, atau permintaan kerja sama. Tim kami akan menanggapi secepat mungkin."
                image={settings.hero_image}
            />

            <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-[1fr_1.15fr]">
                <section aria-labelledby="contact-details">
                    <h2
                        id="contact-details"
                        className="text-sm font-semibold tracking-[0.18em] text-zinc-500 uppercase"
                    >
                        Informasi
                    </h2>

                    <ul className="mt-6 space-y-6 text-sm text-zinc-700">
                        {settings.address_company && (
                            <li className="flex gap-4 rounded-sm border border-zinc-200 bg-paper p-5">
                                <MapPin className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                                <div>
                                    <p className="font-medium text-brand-strong">Kantor</p>
                                    <p className="mt-1 whitespace-pre-line leading-relaxed text-zinc-600">
                                        {settings.address_company}
                                    </p>
                                    {settings.maps_url && (
                                        <a
                                            href={settings.maps_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="mt-2 inline-block text-sm font-medium text-brand transition hover:underline"
                                        >
                                            Buka di Google Maps
                                        </a>
                                    )}
                                </div>
                            </li>
                        )}

                        {settings.phone_company && (
                            <li className="flex gap-4 rounded-sm border border-zinc-200 bg-paper p-5">
                                <Phone className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                                <div>
                                    <p className="font-medium text-brand-strong">Telepon</p>
                                    <a
                                        href={`tel:${settings.phone_company}`}
                                        className="mt-1 block text-zinc-600 transition hover:text-brand"
                                    >
                                        {settings.phone_company}
                                    </a>
                                </div>
                            </li>
                        )}

                        {settings.email_company && (
                            <li className="flex gap-4 rounded-sm border border-zinc-200 bg-paper p-5">
                                <Mail className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                                <div>
                                    <p className="font-medium text-brand-strong">Email</p>
                                    <a
                                        href={`mailto:${settings.email_company}`}
                                        className="mt-1 block text-zinc-600 transition hover:text-brand"
                                    >
                                        {settings.email_company}
                                    </a>
                                </div>
                            </li>
                        )}

                        <li className="flex gap-4 rounded-sm border border-zinc-200 bg-paper p-5">
                            <Clock className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                            <div>
                                <p className="font-medium text-brand-strong">Jam layanan</p>
                                <p className="mt-1 text-zinc-600">Senin – Jumat, 08.00 – 17.00 WIB</p>
                            </div>
                        </li>
                    </ul>
                </section>

                <section aria-labelledby="contact-form">
                    <form
                        onSubmit={submit}
                        className="space-y-5 rounded-sm border border-zinc-200 bg-white p-8 shadow-[0_24px_60px_-48px_rgba(16,41,63,0.6)]"
                    >
                        <div>
                            <h2 id="contact-form" className="text-xl font-semibold text-brand-strong">
                                Kirim pesan
                            </h2>
                            <span aria-hidden className="mt-3 block h-1 w-10 bg-gold" />
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <Field label="Nama" error={errors.name}>
                                <input
                                    className={inputClass}
                                    value={data.name}
                                    onChange={(event) => setData('name', event.target.value)}
                                />
                            </Field>

                            <Field label="Email" error={errors.email}>
                                <input
                                    type="email"
                                    className={inputClass}
                                    value={data.email}
                                    onChange={(event) => setData('email', event.target.value)}
                                />
                            </Field>
                        </div>

                        <Field label="Subjek" error={errors.subject}>
                            <input
                                className={inputClass}
                                value={data.subject}
                                onChange={(event) => setData('subject', event.target.value)}
                            />
                        </Field>

                        <Field label="Pesan" error={errors.message}>
                            <textarea
                                rows={6}
                                className={inputClass}
                                value={data.message}
                                onChange={(event) => setData('message', event.target.value)}
                            />
                        </Field>

                        <input
                            type="text"
                            tabIndex={-1}
                            autoComplete="off"
                            aria-hidden
                            className="hidden"
                            value={data.website}
                            onChange={(event) => setData('website', event.target.value)}
                        />

                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-strong disabled:opacity-50 sm:w-auto"
                        >
                            <Send className="size-4" aria-hidden />
                            {processing ? 'Mengirim...' : 'Kirim pesan'}
                        </button>
                    </form>
                </section>
            </div>
        </PublicLayout>
    );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
    return (
        <label className="block text-sm">
            <span className="font-medium text-zinc-700">{label}</span>
            <div className="mt-1.5">{children}</div>
            {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
        </label>
    );
}

const inputClass =
    'w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-brand focus:ring-2 focus:ring-gold/40';
