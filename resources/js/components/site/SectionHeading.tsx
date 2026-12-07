import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface Props {
    title: string;
    eyebrow?: string;
    align?: 'left' | 'center';
    action?: ReactNode;
    className?: string;
}

export default function SectionHeading({ title, eyebrow, align = 'left', action, className }: Props) {
    return (
        <div
            className={cn(
                'flex flex-wrap items-end justify-between gap-4',
                align === 'center' && 'flex-col items-center text-center',
                className,
            )}
        >
            <div className={cn(align === 'center' && 'flex flex-col items-center')}>
                {eyebrow && (
                    <p className="text-xs font-semibold tracking-[0.22em] text-zinc-500 uppercase">{eyebrow}</p>
                )}
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-brand-strong md:text-3xl">{title}</h2>
                <span aria-hidden className="mt-4 block h-1 w-12 bg-gold" />
            </div>

            {action}
        </div>
    );
}
