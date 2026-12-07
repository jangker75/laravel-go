import AdminLayout from '@/layouts/AdminLayout';

interface Props {
    stats: {
        posts: number;
        published: number;
        drafts: number;
        messages: number;
    };
}

export default function Dashboard({ stats }: Props) {
    const cards = [
        { label: 'Total artikel', value: stats.posts },
        { label: 'Terbit', value: stats.published },
        { label: 'Draf', value: stats.drafts },
        { label: 'Pesan kontak', value: stats.messages },
    ];

    return (
        <AdminLayout title="Dashboard">
            <div className="grid gap-4 sm:grid-cols-4">
                {cards.map((card) => (
                    <div key={card.label} className="rounded-xl border border-zinc-200 bg-white p-5">
                        <p className="text-sm text-zinc-500">{card.label}</p>
                        <p className="mt-2 text-2xl font-semibold text-zinc-900">{card.value}</p>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
}
