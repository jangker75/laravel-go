import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

import PageHero from '@/components/site/PageHero';
import PublicLayout from '@/layouts/PublicLayout';
import type { SiteSettings } from '@/layouts/PublicLayout';
import { formatDate } from '@/lib/format';

interface Post {
    id: number;
    header: string;
    slug: string;
    excerpt: string | null;
    content: string;
    image: string | null;
    publisher: string;
    published_at: string | null;
}

interface Props {
    settings: SiteSettings;
    post: Post;
}

export default function PostShow({ settings, post }: Props) {
    const meta = [post.publisher, formatDate(post.published_at)].filter(Boolean).join(' · ');

    return (
        <PublicLayout settings={settings}>
            <PageHero
                breadcrumbs={[
                    { label: 'Beranda', href: '/' },
                    { label: 'Artikel', href: '/posts' },
                    { label: post.header },
                ]}
                eyebrow={meta}
                title={post.header}
                description={post.excerpt ?? undefined}
                image={post.image}
            />

            <article className="mx-auto max-w-3xl px-6 py-16">
                <div className="border-t border-zinc-200 pt-10 leading-loose whitespace-pre-line text-zinc-700">
                    {post.content}
                </div>

                <div className="mt-12 border-t border-zinc-200 pt-8">
                    <Link
                        href="/posts"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand transition hover:gap-2.5"
                    >
                        <ArrowLeft className="size-4" aria-hidden />
                        Semua artikel
                    </Link>
                </div>
            </article>
        </PublicLayout>
    );
}
