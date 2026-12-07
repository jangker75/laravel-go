import { useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function submit(event: React.FormEvent) {
        event.preventDefault();
        post('/login');
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-100 px-6">
            <form
                onSubmit={submit}
                className="w-full max-w-sm space-y-4 rounded-xl border border-zinc-200 bg-white p-8"
            >
                <div>
                    <h1 className="text-lg font-semibold text-zinc-900">Masuk ke admin</h1>
                    <p className="mt-1 text-sm text-zinc-500">Gunakan akun administrator Anda.</p>
                </div>

                <label className="block text-sm">
                    <span className="font-medium text-zinc-700">Email</span>
                    <input
                        type="email"
                        autoComplete="email"
                        className={inputClass}
                        value={data.email}
                        onChange={(event) => setData('email', event.target.value)}
                    />
                    {errors.email && <span className="mt-1 block text-xs text-red-600">{errors.email}</span>}
                </label>

                <label className="block text-sm">
                    <span className="font-medium text-zinc-700">Password</span>
                    <input
                        type="password"
                        autoComplete="current-password"
                        className={inputClass}
                        value={data.password}
                        onChange={(event) => setData('password', event.target.value)}
                    />
                    {errors.password && <span className="mt-1 block text-xs text-red-600">{errors.password}</span>}
                </label>

                <label className="flex items-center gap-2 text-sm text-zinc-600">
                    <input
                        type="checkbox"
                        checked={data.remember}
                        onChange={(event) => setData('remember', event.target.checked)}
                    />
                    Ingat saya
                </label>

                <button
                    type="submit"
                    disabled={processing}
                    className="w-full rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:opacity-50"
                >
                    {processing ? 'Memproses...' : 'Masuk'}
                </button>
            </form>
        </div>
    );
}

const inputClass =
    'mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200';
