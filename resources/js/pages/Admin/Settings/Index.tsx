import { useForm } from '@inertiajs/react';

import AdminLayout from '@/layouts/AdminLayout';

interface Setting {
    id: number;
    name: string;
    label: string;
    value: string | null;
    type: string;
    group_name: string;
}

interface Group {
    name: string;
    settings: Setting[];
}

interface Props {
    groups: Group[];
}

const groupTitles: Record<string, string> = {
    header: 'Header',
    profile: 'Profil',
    contact: 'Kontak',
    seo: 'SEO',
    general: 'Umum',
};

export default function SettingsIndex({ groups }: Props) {
    const initial = Object.fromEntries(groups.flatMap((group) => group.settings.map((s) => [s.name, s.value ?? ''])));
    const { data, setData, put, processing, errors, recentlySuccessful } = useForm<Record<string, string>>(initial);

    return (
        <AdminLayout title="Pengaturan">
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    put('/admin/settings', { preserveScroll: true });
                }}
                className="space-y-8"
            >
                {groups.map((group) => (
                    <section key={group.name} className="rounded-xl border border-zinc-200 bg-white p-6">
                        <h2 className="text-base font-semibold text-zinc-900">
                            {groupTitles[group.name] ?? group.name}
                        </h2>

                        <div className="mt-4 space-y-4">
                            {group.settings.map((setting) => (
                                <label key={setting.id} className="block text-sm">
                                    <span className="font-medium text-zinc-700">{setting.label}</span>

                                    {setting.type === 'textarea' || setting.type === 'richtext' ? (
                                        <textarea
                                            rows={4}
                                            className={inputClass}
                                            value={data[setting.name] ?? ''}
                                            onChange={(event) => setData(setting.name, event.target.value)}
                                        />
                                    ) : (
                                        <input
                                            className={inputClass}
                                            value={data[setting.name] ?? ''}
                                            onChange={(event) => setData(setting.name, event.target.value)}
                                        />
                                    )}

                                    <span className="mt-1 flex gap-2 text-xs text-zinc-400">
                                        <code>{setting.name}</code>
                                        {errors[setting.name] && (
                                            <span className="text-red-600">{errors[setting.name]}</span>
                                        )}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </section>
                ))}

                <div className="flex items-center gap-3">
                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:opacity-50"
                    >
                        {processing ? 'Menyimpan...' : 'Simpan pengaturan'}
                    </button>

                    {recentlySuccessful && <span className="text-sm text-emerald-600">Tersimpan</span>}
                </div>
            </form>
        </AdminLayout>
    );
}

const inputClass =
    'mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200';
