import type { ReactNode } from 'react';
import { Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';

import { cn } from '@/lib/utils';
import { imageUrl } from '@/lib/format';

export interface Crumb {
    label: string;
    href?: string;
}

interface Props {
    breadcrumbs: Crumb[];
    title: string;
    eyebrow?: string;
    description?: string;
    image?: string | null;
    align?: 'left' | 'center';
    actions?: ReactNode;
}

export default function PageHero({
    breadcrumbs,
    title,
    eyebrow,
    description,
    image,
    align = 'center',
    actions,
}: Props) {
    const src = imageUrl(image);

    return (
        <section>
            <div className="relative h-56 overflow-hidden bg-brand md:h-80">
                {src ? (
                    <img src={src} alt="" className="size-full object-cover" />
                ) : (
                    <div
                        aria-hidden
                        className="size-full"
                        style={{
                            backgroundImage:
                                'radial-gradient(120% 120% at 15% 10%, oklch(0.42 0.07 250) 0%, transparent 55%), radial-gradient(90% 90% at 85% 0%, oklch(0.6 0.12 84 / 0.55) 0%, transparent 60%)',
                        }}
                    />
                )}
                <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-brand-strong/70 via-brand-strong/10 to-transparent"
                />

                <nav aria-label="Remah roti" className="absolute inset-x-0 top-0">
                    <ol className="mx-auto flex max-w-6xl flex-wrap items-center gap-1.5 px-6 py-4 text-xs text-white/80">
                        {breadcrumbs.map((crumb, index) => {
                            const last = index === breadcrumbs.length - 1;

                            return (
                                <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                                    {crumb.href && !last ? (
                                        <Link href={crumb.href} className="transition hover:text-white">
                                            {crumb.label}
                                        </Link>
                                    ) : (
                                        <span
                                            aria-current={last ? 'page' : undefined}
                                            className={cn(last && 'text-white')}
                                        >
                                            {crumb.label}
                                        </span>
                                    )}
                                    {!last && <ChevronRight className="size-3" aria-hidden />}
                                </li>
                            );
                        })}
                    </ol>
                </nav>
            </div>

            <div className="mx-auto max-w-6xl px-6">
                <div
                    className={cn(
                        'relative -mt-16 rounded-sm bg-white px-6 py-10 shadow-[0_24px_60px_-40px_rgba(16,41,63,0.55)] ring-1 ring-zinc-100 md:-mt-20 md:px-14 md:py-12',
                        align === 'center' ? 'text-center' : 'text-left',
                    )}
                >
                    {eyebrow && (
                        <p className="text-xs font-semibold tracking-[0.22em] text-zinc-500 uppercase">{eyebrow}</p>
                    )}

                    <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance text-brand-strong md:text-[2.6rem] md:leading-[1.12]">
                        {title}
                    </h1>

                    <span aria-hidden className={cn('mt-5 block h-1 w-14 bg-gold', align === 'center' && 'mx-auto')} />

                    {description && (
                        <p
                            className={cn(
                                'mt-5 text-[0.95rem] leading-relaxed text-zinc-600',
                                align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl',
                            )}
                        >
                            {description}
                        </p>
                    )}

                    {actions && (
                        <div className={cn('mt-8 flex flex-wrap gap-3', align === 'center' && 'justify-center')}>
                            {actions}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
