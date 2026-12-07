import { router } from '@inertiajs/react';

import AdminLayout from '@/layouts/AdminLayout';

import PostForm from './PostForm';

export interface Post {
    id: number;
    header: string;
    slug: string;
    excerpt: string | null;
    content: string;
    image: string | null;
    publisher: string;
    status: string;
    published_at: string | null;
}

export default function Edit({ post }: { post: Post }) {
    return (
        <AdminLayout title="Ubah artikel">
            <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-zinc-500">
                    Status saat ini: <span className="font-medium text-zinc-800">{post.status}</span>
                </p>

                <div className="flex items-center gap-4 text-sm">
                    <a
                        href={`/posts/${post.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-600 underline-offset-4 hover:underline"
                    >
                        Lihat di website
                    </a>

                    <button
                        type="button"
                        onClick={() => {
                            if (confirm('Hapus artikel ini?')) {
                                router.delete(`/admin/posts/${post.id}`);
                            }
                        }}
                        className="text-red-600 underline-offset-4 hover:underline"
                    >
                        Hapus
                    </button>
                </div>
            </div>

            <PostForm action={`/admin/posts/${post.id}`} method="put" submitLabel="Perbarui artikel" post={post} />
        </AdminLayout>
    );
}
