import { Link } from '@inertiajs/react';

import type { PaginationLink } from '@/lib/pagination';
import { cn } from '@/lib/utils';

export default function Pagination({ links }: { links: PaginationLink[] }) {
    if (links.length <= 3) {
        return null;
    }

    return (
        <nav aria-label="Navigasi halaman" className="mt-12 flex flex-wrap items-center justify-center gap-1.5 text-sm">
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
                        aria-current={link.active ? 'page' : undefined}
                        className={cn(
                            'rounded-md px-3 py-1.5 transition',
                            link.active
                                ? 'bg-brand font-medium text-white'
                                : 'border border-zinc-200 bg-white text-zinc-700 hover:border-brand hover:text-brand',
                        )}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ),
            )}
        </nav>
    );
}
