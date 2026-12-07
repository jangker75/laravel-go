import type { ReactNode } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

import { cn } from '@/lib/utils';

export interface SiteSettings {
    [key: string]: string | undefined;
}

interface Props {
    settings?: SiteSettings;
    children: ReactNode;
}

const navigation = [
    { href: '/', label: 'Beranda', match: (url: string) => url === '/' },
    { href: '/posts', label: 'Artikel', match: (url: string) => url.startsWith('/posts') },
    { href: '/contact', label: 'Kontak', match: (url: string) => url.startsWith('/contact') },
];

export default function PublicLayout({ settings = {}, children }: Props) {
    const page = usePage<{ url: string; flash: { toast?: unknown } }>();
    const toast = page.flash?.toast;
    const title = settings.site_title ?? 'Company Profile';
    const tagline = settings.tagline;

    return (
        <div className="flex min-h-screen flex-col bg-white text-zinc-700">
            <div className="hidden border-b border-zinc-200 bg-paper text-xs text-zinc-500 md:block">
                <div className="mx-auto flex max-w-7xl items-center justify-end gap-6 px-6 py-2">
                    {settings.phone_company && (
                        <a
                            href={`tel:${settings.phone_company}`}
                            className="flex items-center gap-1.5 transition hover:text-brand"
                        >
                            <Phone className="size-3.5" aria-hidden />
                            {settings.phone_company}
                        </a>
                    )}
                    {settings.email_company && (
                        <a
                            href={`mailto:${settings.email_company}`}
                            className="flex items-center gap-1.5 transition hover:text-brand"
                        >
                            <Mail className="size-3.5" aria-hidden />
                            {settings.email_company}
                        </a>
                    )}
                    <Link href="/contact" className="transition hover:text-brand">
                        Bantuan &amp; dukungan
                    </Link>
                    <span className="border-l border-zinc-300 pl-6 font-medium text-zinc-700">Indonesia</span>
                </div>
            </div>

            <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-6 py-3">
                    <Link href="/" className="group flex items-center gap-3">
                        <span className="relative grid size-10 place-items-center overflow-hidden rounded-md bg-brand text-base font-bold text-gold">
                            {title.slice(0, 1).toUpperCase()}
                            <span className="absolute -right-3 -bottom-3 size-6 rotate-45 bg-gold/90" aria-hidden />
                        </span>
                        <span className="flex flex-col leading-tight">
                            <span className="text-base font-semibold tracking-tight text-brand-strong">{title}</span>
                            {tagline && (
                                <span className="text-[0.68rem] font-medium tracking-[0.16em] text-zinc-500 uppercase">
                                    {tagline}
                                </span>
                            )}
                        </span>
                    </Link>

                    <nav
                        aria-label="Navigasi utama"
                        className="order-3 flex w-full items-center gap-7 text-sm md:order-2 md:ml-4 md:w-auto"
                    >
                        {navigation.map((item) => {
                            const active = item.match(page.url);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    aria-current={active ? 'page' : undefined}
                                    className={cn(
                                        'relative -mb-px border-b-[3px] py-4 font-medium transition',
                                        active
                                            ? 'border-gold text-brand-strong'
                                            : 'border-transparent text-zinc-600 hover:border-zinc-300 hover:text-brand',
                                    )}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <Link
                        href="/contact"
                        className="order-2 ml-auto inline-flex items-center gap-1.5 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-strong md:order-3"
                    >
                        Hubungi kami
                        <ArrowUpRight className="size-4" aria-hidden />
                    </Link>
                </div>
            </header>

            {typeof toast === 'string' && (
                <div role="status" className="border-b border-emerald-200 bg-emerald-50">
                    <p className="mx-auto max-w-7xl px-6 py-3 text-sm text-emerald-800">{toast}</p>
                </div>
            )}

            <main className="flex-1">{children}</main>

            <footer className="mt-20 border-t border-zinc-200 bg-paper">
                <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
                    <div>
                        <div className="flex items-center gap-3">
                            <span className="grid size-9 place-items-center rounded-md bg-brand text-sm font-bold text-gold">
                                {title.slice(0, 1).toUpperCase()}
                            </span>
                            <span className="text-base font-semibold tracking-tight text-brand-strong">{title}</span>
                        </div>
                        {settings.address_company && (
                            <p className="mt-4 max-w-xs text-sm leading-relaxed whitespace-pre-line text-zinc-600">
                                {settings.address_company}
                            </p>
                        )}
                    </div>

                    <nav aria-label="Jelajahi">
                        <h2 className="text-sm font-semibold text-brand-strong">Jelajahi</h2>
                        <ul className="mt-4 space-y-2.5 text-sm text-zinc-600">
                            {navigation.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className="transition hover:text-brand">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h2 className="text-sm font-semibold text-brand-strong">Hubungi</h2>
                        <ul className="mt-4 space-y-2.5 text-sm text-zinc-600">
                            {settings.phone_company && (
                                <li>
                                    <a href={`tel:${settings.phone_company}`} className="transition hover:text-brand">
                                        {settings.phone_company}
                                    </a>
                                </li>
                            )}
                            {settings.email_company && (
                                <li>
                                    <a
                                        href={`mailto:${settings.email_company}`}
                                        className="transition hover:text-brand"
                                    >
                                        {settings.email_company}
                                    </a>
                                </li>
                            )}
                            {settings.maps_url && (
                                <li>
                                    <a
                                        href={settings.maps_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="transition hover:text-brand"
                                    >
                                        Lokasi kantor
                                    </a>
                                </li>
                            )}
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-sm font-semibold text-brand-strong">Terhubung</h2>
                        <div className="mt-4 grid w-fit grid-cols-2 gap-2">
                            {settings.email_company && (
                                <a
                                    href={`mailto:${settings.email_company}`}
                                    aria-label="Email"
                                    className="grid size-11 place-items-center rounded border border-zinc-200 bg-white text-zinc-500 transition hover:border-brand hover:text-brand"
                                >
                                    <Mail className="size-4" aria-hidden />
                                </a>
                            )}
                            {settings.phone_company && (
                                <a
                                    href={`tel:${settings.phone_company}`}
                                    aria-label="Telepon"
                                    className="grid size-11 place-items-center rounded border border-zinc-200 bg-white text-zinc-500 transition hover:border-brand hover:text-brand"
                                >
                                    <Phone className="size-4" aria-hidden />
                                </a>
                            )}
                            {settings.maps_url && (
                                <a
                                    href={settings.maps_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="Lokasi"
                                    className="grid size-11 place-items-center rounded border border-zinc-200 bg-white text-zinc-500 transition hover:border-brand hover:text-brand"
                                >
                                    <MapPin className="size-4" aria-hidden />
                                </a>
                            )}
                            <Link
                                href="/contact"
                                aria-label="Formulir kontak"
                                className="grid size-11 place-items-center rounded border border-zinc-200 bg-white text-zinc-500 transition hover:border-brand hover:text-brand"
                            >
                                <ArrowUpRight className="size-4" aria-hidden />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-zinc-200">
                    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-6 py-5 text-xs text-zinc-500">
                        <p>
                            © {new Date().getFullYear()} {title}. Seluruh hak cipta dilindungi.
                        </p>
                        <p>Dibangun dengan Laravel for Go</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
