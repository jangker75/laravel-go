import { useForm } from '@inertiajs/react';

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
            <div className="mx-auto grid max-w-5xl gap-10 px-6 py-16 sm:grid-cols-2">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">Kontak</h1>
                    <p className="mt-4 whitespace-pre-line text-zinc-600">{settings.address_company}</p>

                    <dl className="mt-6 space-y-2 text-sm text-zinc-700">
                        {settings.phone_company && (
                            <div>
                                <dt className="text-zinc-500">Telepon</dt>
                                <dd>{settings.phone_company}</dd>
                            </div>
                        )}
                        {settings.email_company && (
                            <div>
                                <dt className="text-zinc-500">Email</dt>
                                <dd>
                                    <a href={`mailto:${settings.email_company}`} className="underline">
                                        {settings.email_company}
                                    </a>
                                </dd>
                            </div>
                        )}
                    </dl>
                </div>

                <form onSubmit={submit} className="space-y-4 rounded-xl border border-zinc-200 p-6">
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

                    <Field label="Subjek" error={errors.subject}>
                        <input
                            className={inputClass}
                            value={data.subject}
                            onChange={(event) => setData('subject', event.target.value)}
                        />
                    </Field>

                    <Field label="Pesan" error={errors.message}>
                        <textarea
                            rows={5}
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
                        className="w-full rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:opacity-50"
                    >
                        {processing ? 'Mengirim...' : 'Kirim pesan'}
                    </button>
                </form>
            </div>
        </PublicLayout>
    );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
    return (
        <label className="block text-sm">
            <span className="font-medium text-zinc-700">{label}</span>
            <div className="mt-1">{children}</div>
            {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
        </label>
    );
}

const inputClass =
    'w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200';
