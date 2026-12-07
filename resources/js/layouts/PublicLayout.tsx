import type { ReactNode } from 'react';
import { Link } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';

export interface SiteSettings {
    [key: string]: string | undefined;
}

interface Props {
    settings: SiteSettings;
    children: ReactNode;
}

export default function PublicLayout({ settings, children }: Props) {
    const { flash } = usePage();
    const toast = flash.toast;

    const navigation = [
        { href: '/', label: 'Beranda' },
        { href: '/posts', label: 'Artikel' },
        { href: '/contact', label: 'Kontak' },
    ];

    return (
        <div className="flex min-h-screen flex-col bg-white text-zinc-800">
            <header className="border-b border-zinc-200">
                <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
                    <Link href="/" className="text-lg font-semibold tracking-tight text-zinc-900">
                        {settings.site_title ?? 'Company Profile'}
                    </Link>

                    <nav className="flex items-center gap-6 text-sm">
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-zinc-600 transition hover:text-zinc-900"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </header>

            {typeof toast === 'string' && (
                <div
                    role="status"
                    className="mx-auto mt-4 w-full max-w-5xl rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                >
                    {toast}
                </div>
            )}

            <main className="flex-1">{children}</main>

            <footer className="mt-16 border-t border-zinc-200 bg-zinc-50">
                <div className="mx-auto grid max-w-5xl gap-6 px-6 py-10 text-sm text-zinc-600 sm:grid-cols-3">
                    <div>
                        <p className="font-semibold text-zinc-900">{settings.site_title ?? 'Company Profile'}</p>
                        <p className="mt-2 whitespace-pre-line">{settings.address_company}</p>
                    </div>
                    <div>
                        <p className="font-semibold text-zinc-900">Kontak</p>
                        <p className="mt-2">{settings.phone_company}</p>
                        <p>{settings.email_company}</p>
                    </div>
                    <div>
                        <p className="font-semibold text-zinc-900">Tautan</p>
                        <Link href="/posts" className="mt-2 block transition hover:text-zinc-900">
                            Artikel
                        </Link>
                        <Link href="/contact" className="block transition hover:text-zinc-900">
                            Kontak
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
