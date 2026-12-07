import { useForm } from '@inertiajs/react';
import type { ReactNode } from 'react';

type Method = 'post' | 'put';

interface Props {
    action: string;
    method: Method;
    children: ReactNode;
    submitLabel: string;
    processingLabel?: string;
}

export default function ResourceForm({ action, method, children, submitLabel, processingLabel }: Props) {
    const { post, put, processing, errors } = useForm({});

    function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const submitter = method === 'post' ? post : put;
        submitter(action, { forceFormData: true, preserveScroll: true });
    }

    const messages = Object.entries(errors) as [string, string][];

    return (
        <form onSubmit={submit} className="space-y-5">
            {messages.length > 0 && (
                <div role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                    <ul className="list-disc space-y-1 pl-4">
                        {messages.map(([field, message]) => (
                            <li key={field}>
                                <span className="font-medium">{field}</span>: {message}
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {children}

            <button
                type="submit"
                disabled={processing}
                className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:opacity-50"
            >
                {processing ? (processingLabel ?? 'Menyimpan...') : submitLabel}
            </button>
        </form>
    );
}

export function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
    return (
        <label className="block text-sm">
            <span className="font-medium text-zinc-700">{label}</span>
            <div className="mt-1">{children}</div>
            {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
        </label>
    );
}

export const inputClass =
    'w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200';
