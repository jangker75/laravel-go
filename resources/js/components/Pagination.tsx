import { Link } from '@inertiajs/react';

import type { PaginationLink } from '@/lib/pagination';

export default function Pagination({ links }: { links: PaginationLink[] }) {
    if (links.length <= 3) {
        return null;
    }

    return (
        <nav className="mt-8 flex flex-wrap items-center gap-1 text-sm">
            {links.map((link, index) =>
                link.url === null ? (
                    <span
                        key={index}
                        className="rounded-md px-3 py-1.5 text-zinc-400"
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    <Link
                        key={index}
                        href={link.url}
                        className={
                            link.active
                                ? 'rounded-md bg-zinc-900 px-3 py-1.5 text-white'
                                : 'rounded-md border border-zinc-200 px-3 py-1.5 transition hover:bg-zinc-100'
                        }
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ),
            )}
        </nav>
    );
}
