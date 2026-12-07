import type { ReactNode } from 'react';
import { Link, usePage } from '@inertiajs/react';

interface Props {
    title: string;
    children: ReactNode;
}

export default function AdminLayout({ title, children }: Props) {
    const { flash } = usePage();
    const toast = flash.toast;

    const navigation = [
        { href: '/admin/dashboard', label: 'Dashboard' },
        { href: '/admin/settings', label: 'Pengaturan' },
        { href: '/admin/posts', label: 'Artikel' },
    ];

    return (
        <div className="flex min-h-screen bg-zinc-100 text-zinc-800">
            <aside className="hidden w-56 shrink-0 border-r border-zinc-200 bg-white p-4 sm:block">
                <p className="px-2 text-xs font-semibold tracking-wide text-zinc-400 uppercase">Admin</p>

                <nav className="mt-4 flex flex-col gap-1 text-sm">
                    {navigation.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="rounded-md px-2 py-1.5 transition hover:bg-zinc-100"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <Link
                    href="/"
                    className="mt-6 block rounded-md px-2 py-1.5 text-sm text-zinc-500 transition hover:bg-zinc-100"
                >
                    Lihat website
                </Link>

                <Link
                    href="/logout"
                    method="post"
                    as="button"
                    className="mt-1 block w-full rounded-md px-2 py-1.5 text-left text-sm text-red-600 transition hover:bg-red-50"
                >
                    Keluar
                </Link>
            </aside>

            <div className="flex-1">
                <header className="border-b border-zinc-200 bg-white px-6 py-4">
                    <h1 className="text-lg font-semibold text-zinc-900">{title}</h1>
                </header>

                {typeof toast === 'string' && (
                    <div
                        role="status"
                        className="mx-6 mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                    >
                        {toast}
                    </div>
                )}

                <div className="p-6">{children}</div>
            </div>
        </div>
    );
}
