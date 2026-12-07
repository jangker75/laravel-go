import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

import Pagination from '@/components/Pagination';
import PageHero from '@/components/site/PageHero';
import PostCard from '@/components/site/PostCard';
import type { PostSummary } from '@/components/site/PostCard';
import PublicLayout from '@/layouts/PublicLayout';
import type { SiteSettings } from '@/layouts/PublicLayout';
import type { Paginator } from '@/lib/pagination';

interface Props {
    settings: SiteSettings;
    posts: Paginator<PostSummary>;
}

export default function PostsIndex({ settings, posts }: Props) {
    return (
        <PublicLayout settings={settings}>
            <PageHero
                breadcrumbs={[{ label: 'Beranda', href: '/' }, { label: 'Artikel' }]}
                eyebrow="Publikasi"
                title="Artikel"
                description={settings.meta_description}
                image={settings.hero_image}
            />

            <div className="mx-auto max-w-6xl px-6 py-16">
                {posts.data.length === 0 ? (
                    <div className="rounded-sm border border-dashed border-zinc-300 bg-paper px-8 py-16 text-center">
                        <p className="text-lg font-medium text-brand-strong">Belum ada artikel yang diterbitkan.</p>
                        <p className="mt-2 text-sm text-zinc-600">Silakan kembali lagi nanti.</p>
                        <Link
                            href="/"
                            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand transition hover:gap-2.5"
                        >
                            <ArrowLeft className="size-4" aria-hidden />
                            Kembali ke beranda
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {posts.data.map((post) => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>
                )}

                <Pagination links={posts.links} />
            </div>
        </PublicLayout>
    );
}
