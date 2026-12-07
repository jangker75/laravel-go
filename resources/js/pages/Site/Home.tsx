import { Link } from '@inertiajs/react';

import PublicLayout from '@/layouts/PublicLayout';
import type { SiteSettings } from '@/layouts/PublicLayout';

interface Post {
    id: number;
    header: string;
    slug: string;
    excerpt: string | null;
    publisher: string;
    published_at: string | null;
}

interface Props {
    settings: SiteSettings;
    posts: Post[];
}

export default function Home({ settings, posts }: Props) {
    return (
        <PublicLayout settings={settings}>
            <section className="border-b border-zinc-200 bg-zinc-50">
                <div className="mx-auto max-w-5xl px-6 py-20">
                    <p className="text-sm font-medium tracking-wide text-zinc-500 uppercase">{settings.tagline}</p>
                    <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
                        {settings.hero_heading ?? settings.site_title}
                    </h1>
                    <p className="mt-4 max-w-xl text-zinc-600">{settings.hero_subheading}</p>

                    <div className="mt-8 flex gap-3">
                        <Link
                            href="/contact"
                            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
                        >
                            Hubungi kami
                        </Link>
                        <Link
                            href="/posts"
                            className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium transition hover:bg-zinc-100"
                        >
                            Baca artikel
                        </Link>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-5xl px-6 py-16">
                <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">{settings.profile_heading}</h2>
                <div className="mt-4 max-w-3xl whitespace-pre-line text-zinc-700">{settings.profile_text}</div>
            </section>

            {posts.length > 0 && (
                <section className="mx-auto max-w-5xl px-6 pb-16">
                    <div className="flex items-end justify-between">
                        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">Artikel terbaru</h2>
                        <Link href="/posts" className="text-sm text-zinc-600 transition hover:text-zinc-900">
                            Lihat semua
                        </Link>
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-3">
                        {posts.map((post) => (
                            <Link
                                key={post.id}
                                href={`/posts/${post.slug}`}
                                className="rounded-xl border border-zinc-200 p-5 transition hover:border-zinc-400"
                            >
                                <p className="text-xs text-zinc-500">{formatDate(post.published_at)}</p>
                                <h3 className="mt-2 font-semibold text-zinc-900">{post.header}</h3>
                                <p className="mt-2 line-clamp-3 text-sm text-zinc-600">{post.excerpt}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </PublicLayout>
    );
}

export function formatDate(value: string | null): string {
    if (!value) {
        return '';
    }

    return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}
