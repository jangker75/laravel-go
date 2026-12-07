import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

import { formatDate, imageUrl } from '@/lib/format';

export interface PostSummary {
    id: number;
    header: string;
    slug: string;
    excerpt: string | null;
    image?: string | null;
    publisher: string;
    published_at: string | null;
}

export default function PostCard({ post }: { post: PostSummary }) {
    const src = imageUrl(post.image);

    return (
        <Link
            href={`/posts/${post.slug}`}
            className="group flex flex-col overflow-hidden rounded-sm border border-zinc-200 bg-white transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_24px_50px_-38px_rgba(16,41,63,0.6)]"
        >
            <div className="relative h-48 overflow-hidden bg-brand-soft">
                {src ? (
                    <img
                        src={src}
                        alt=""
                        className="size-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                ) : (
                    <div
                        aria-hidden
                        className="grid size-full place-items-center bg-brand"
                        style={{
                            backgroundImage:
                                'radial-gradient(90% 120% at 10% 0%, oklch(0.42 0.07 250) 0%, transparent 60%), radial-gradient(80% 90% at 100% 100%, oklch(0.8 0.16 84 / 0.45) 0%, transparent 65%)',
                        }}
                    >
                        <span className="text-3xl font-semibold text-white/70">
                            {post.header.slice(0, 1).toUpperCase()}
                        </span>
                    </div>
                )}
            </div>

            <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium tracking-wide text-zinc-500">
                    {formatDate(post.published_at)}
                    {post.publisher && <span className="text-zinc-400"> · {post.publisher}</span>}
                </p>

                <h3 className="mt-2 text-lg leading-snug font-semibold text-brand-strong transition group-hover:text-brand">
                    {post.header}
                </h3>

                {post.excerpt && (
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-600">{post.excerpt}</p>
                )}

                <span className="mt-6 inline-flex items-center gap-1.5 border-t border-zinc-100 pt-4 text-sm font-medium text-brand">
                    Baca artikel
                    <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
            </div>
        </Link>
    );
}
