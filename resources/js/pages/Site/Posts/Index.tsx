import { Link } from '@inertiajs/react';

import Pagination from '@/components/Pagination';
import type { Paginator } from '@/lib/pagination';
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
    posts: Paginator<Post>;
}

export default function PostsIndex({ settings, posts }: Props) {
    return (
        <PublicLayout settings={settings}>
            <div className="mx-auto max-w-3xl px-6 py-16">
                <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">Artikel</h1>

                {posts.data.length === 0 ? (
                    <p className="mt-6 text-zinc-600">Belum ada artikel yang diterbitkan.</p>
                ) : (
                    <ul className="mt-8 divide-y divide-zinc-200">
                        {posts.data.map((post) => (
                            <li key={post.id} className="py-6">
                                <Link href={`/posts/${post.slug}`} className="group block">
                                    <h2 className="text-xl font-semibold text-zinc-900 transition group-hover:text-zinc-600">
                                        {post.header}
                                    </h2>
                                    <p className="mt-2 text-sm text-zinc-600">{post.excerpt}</p>
                                    <p className="mt-2 text-xs text-zinc-500">
                                        {post.publisher} · {formatDate(post.published_at)}
                                    </p>
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}

                <Pagination links={posts.links} />
            </div>
        </PublicLayout>
    );
}

function formatDate(value: string | null): string {
    if (!value) {
        return '';
    }

    return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}
