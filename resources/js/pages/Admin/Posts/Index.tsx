import { Link } from '@inertiajs/react';

import Pagination from '@/components/Pagination';
import AdminLayout from '@/layouts/AdminLayout';
import type { Paginator } from '@/lib/pagination';

interface Post {
    id: number;
    header: string;
    slug: string;
    status: string;
    publisher: string;
    published_at: string | null;
}

interface Props {
    posts: Paginator<Post>;
}

export default function PostsIndex({ posts }: Props) {
    return (
        <AdminLayout title="Artikel">
            <div className="mb-4 flex items-center justify-between">
                <p className="text-sm text-zinc-500">{posts.total} artikel</p>
                <Link
                    href="/admin/posts/create"
                    className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
                >
                    Artikel baru
                </Link>
            </div>

            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
                <table className="w-full text-left text-sm">
                    <thead className="bg-zinc-50 text-xs tracking-wide text-zinc-500 uppercase">
                        <tr>
                            <th className="px-4 py-3">Judul</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Penulis</th>
                            <th className="px-4 py-3">Terbit</th>
                            <th className="px-4 py-3" />
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                        {posts.data.map((post) => (
                            <tr key={post.id}>
                                <td className="px-4 py-3">
                                    <p className="font-medium text-zinc-900">{post.header}</p>
                                    <code className="text-xs text-zinc-400">/{post.slug}</code>
                                </td>
                                <td className="px-4 py-3">
                                    <span
                                        className={
                                            post.status === 'published'
                                                ? 'rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-700'
                                                : 'rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600'
                                        }
                                    >
                                        {post.status === 'published' ? 'Terbit' : 'Draf'}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-zinc-600">{post.publisher}</td>
                                <td className="px-4 py-3 text-zinc-600">{formatDate(post.published_at)}</td>
                                <td className="px-4 py-3 text-right">
                                    <Link
                                        href={`/admin/posts/${post.id}/edit`}
                                        className="text-sm text-zinc-600 underline-offset-4 transition hover:text-zinc-900 hover:underline"
                                    >
                                        Ubah
                                    </Link>
                                </td>
                            </tr>
                        ))}

                        {posts.data.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-4 py-10 text-center text-sm text-zinc-500">
                                    Belum ada artikel.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Pagination links={posts.links} />
        </AdminLayout>
    );
}

function formatDate(value: string | null): string {
    if (!value) {
        return '—';
    }

    return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}
