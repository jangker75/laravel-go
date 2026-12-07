import { useForm } from '@inertiajs/react';

import { Field, inputClass } from '@/components/ResourceForm';
import type { Post } from './Edit';

interface Props {
    action: string;
    method: 'post' | 'put';
    submitLabel: string;
    post?: Post;
}

export default function PostForm({ action, method, submitLabel, post }: Props) {
    const {
        data,
        setData,
        post: send,
        put,
        processing,
        errors,
        progress,
    } = useForm({
        header: post?.header ?? '',
        slug: post?.slug ?? '',
        excerpt: post?.excerpt ?? '',
        content: post?.content ?? '',
        publisher: post?.publisher ?? '',
        status: post?.status ?? 'draft',
        published_at: toLocalInput(post?.published_at ?? null),
        image: null as File | null,
    });

    function submit(event: React.FormEvent) {
        event.preventDefault();

        const options = { forceFormData: true, preserveScroll: true };

        if (method === 'post') {
            send(action, options);

            return;
        }

        put(action, options);
    }

    return (
        <form onSubmit={submit} className="max-w-3xl space-y-5 rounded-xl border border-zinc-200 bg-white p-6">
            <Field label="Judul" error={errors.header}>
                <input
                    className={inputClass}
                    value={data.header}
                    onChange={(event) => setData('header', event.target.value)}
                />
            </Field>

            <Field label="Slug" error={errors.slug}>
                <input
                    className={inputClass}
                    value={data.slug}
                    placeholder="dibuat otomatis dari judul bila kosong"
                    onChange={(event) => setData('slug', event.target.value)}
                />
            </Field>

            <Field label="Ringkasan" error={errors.excerpt}>
                <textarea
                    rows={2}
                    className={inputClass}
                    value={data.excerpt}
                    onChange={(event) => setData('excerpt', event.target.value)}
                />
            </Field>

            <Field label="Isi artikel" error={errors.content}>
                <textarea
                    rows={12}
                    className={inputClass}
                    value={data.content}
                    onChange={(event) => setData('content', event.target.value)}
                />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Penulis" error={errors.publisher}>
                    <input
                        className={inputClass}
                        value={data.publisher}
                        onChange={(event) => setData('publisher', event.target.value)}
                    />
                </Field>

                <Field label="Status" error={errors.status}>
                    <select
                        className={inputClass}
                        value={data.status}
                        onChange={(event) => setData('status', event.target.value)}
                    >
                        <option value="draft">Draf</option>
                        <option value="published">Terbit</option>
                    </select>
                </Field>
            </div>

            <Field label="Tanggal terbit" error={errors.published_at}>
                <input
                    type="datetime-local"
                    className={inputClass}
                    value={data.published_at}
                    onChange={(event) => setData('published_at', event.target.value)}
                />
            </Field>

            <Field label="Gambar" error={errors.image}>
                <input
                    type="file"
                    accept="image/*"
                    className={inputClass}
                    onChange={(event) => setData('image', event.target.files?.[0] ?? null)}
                />
                {progress && (
                    <span className="mt-1 block text-xs text-zinc-500">Mengunggah {progress.percentage}%</span>
                )}
                {post?.image && (
                    <img src={`/storage/${post.image}`} alt="" className="mt-2 h-24 rounded-md object-cover" />
                )}
            </Field>

            <button
                type="submit"
                disabled={processing}
                className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:opacity-50"
            >
                {processing ? 'Menyimpan...' : submitLabel}
            </button>
        </form>
    );
}

function toLocalInput(value: string | null): string {
    if (!value) {
        return '';
    }

    const date = new Date(value);
    const pad = (n: number) => String(n).padStart(2, '0');

    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
