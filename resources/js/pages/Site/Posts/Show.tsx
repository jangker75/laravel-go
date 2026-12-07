import { Link } from '@inertiajs/react';

import PublicLayout from '@/layouts/PublicLayout';
import type { SiteSettings } from '@/layouts/PublicLayout';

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
    return (
        <PublicLayout settings={settings}>
            <article className="mx-auto max-w-3xl px-6 py-16">
                <Link href="/posts" className="text-sm text-zinc-500 transition hover:text-zinc-900">
                    ← Semua artikel
                </Link>

                <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900">{post.header}</h1>
                <p className="mt-2 text-sm text-zinc-500">
                    {post.publisher} · {formatDate(post.published_at)}
                </p>

                {post.image && (
                    <img
                        src={`/storage/${post.image}`}
                        alt={post.header}
                        className="mt-8 w-full rounded-xl border border-zinc-200 object-cover"
                    />
                )}

                <div className="mt-8 whitespace-pre-line text-zinc-700">{post.content}</div>
            </article>
        </PublicLayout>
    );
}

function formatDate(value: string | null): string {
    if (!value) {
        return '';
    }

    return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}
