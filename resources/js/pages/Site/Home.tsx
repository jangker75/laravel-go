import { Link } from '@inertiajs/react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';

import PageHero from '@/components/site/PageHero';
import PostCard from '@/components/site/PostCard';
import type { PostSummary } from '@/components/site/PostCard';
import SectionHeading from '@/components/site/SectionHeading';
import PublicLayout from '@/layouts/PublicLayout';
import type { SiteSettings } from '@/layouts/PublicLayout';

interface Props {
    settings: SiteSettings;
    posts: PostSummary[];
}

const buttonPrimary =
    'inline-flex items-center gap-1.5 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-strong';
const buttonOutline =
    'inline-flex items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-brand-strong transition hover:border-brand hover:text-brand';

export default function Home({ settings, posts }: Props) {
    const hasContact =
        settings.address_company || settings.phone_company || settings.email_company || settings.maps_url;

    return (
        <PublicLayout settings={settings}>
            <PageHero
                breadcrumbs={[{ label: 'Beranda' }]}
                eyebrow={settings.tagline}
                title={settings.hero_heading ?? settings.site_title ?? 'Company Profile'}
                description={settings.hero_subheading}
                image={settings.hero_image}
                actions={
                    <>
                        <Link href="/contact" className={buttonPrimary}>
                            Hubungi kami
                            <ArrowRight className="size-4" aria-hidden />
                        </Link>
                        <Link href="/posts" className={buttonOutline}>
                            Baca artikel
                        </Link>
                    </>
                }
            />

            <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1.5fr_1fr]">
                <div>
                    <SectionHeading eyebrow="Tentang kami" title={settings.profile_heading ?? 'Profil perusahaan'} />
                    <div className="mt-6 max-w-2xl leading-relaxed whitespace-pre-line text-zinc-600">
                        {settings.profile_text}
                    </div>
                </div>

                {hasContact && (
                    <aside className="h-fit rounded-sm border border-zinc-200 bg-paper p-8">
                        <h2 className="text-sm font-semibold tracking-[0.18em] text-zinc-500 uppercase">Sekilas</h2>

                        <ul className="mt-6 space-y-5 text-sm text-zinc-700">
                            {settings.address_company && (
                                <li className="flex gap-3">
                                    <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                                    <span className="whitespace-pre-line">{settings.address_company}</span>
                                </li>
                            )}
                            {settings.phone_company && (
                                <li className="flex gap-3">
                                    <Phone className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                                    <a href={`tel:${settings.phone_company}`} className="transition hover:text-brand">
                                        {settings.phone_company}
                                    </a>
                                </li>
                            )}
                            {settings.email_company && (
                                <li className="flex gap-3">
                                    <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                                    <a
                                        href={`mailto:${settings.email_company}`}
                                        className="transition hover:text-brand"
                                    >
                                        {settings.email_company}
                                    </a>
                                </li>
                            )}
                        </ul>

                        <Link
                            href="/contact"
                            className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-brand transition hover:gap-2.5"
                        >
                            Lihat halaman kontak
                            <ArrowRight className="size-4" aria-hidden />
                        </Link>
                    </aside>
                )}
            </section>

            {posts.length > 0 && (
                <section className="border-t border-zinc-200 bg-paper">
                    <div className="mx-auto max-w-6xl px-6 py-20">
                        <SectionHeading
                            eyebrow="Artikel"
                            title="Kabar terbaru"
                            align="center"
                            action={
                                <Link
                                    href="/posts"
                                    className="inline-flex items-center gap-1.5 text-sm font-medium text-brand transition hover:gap-2.5"
                                >
                                    Lihat semua artikel
                                    <ArrowRight className="size-4" aria-hidden />
                                </Link>
                            }
                        />

                        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {posts.map((post) => (
                                <PostCard key={post.id} post={post} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="bg-brand">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-14">
                    <div>
                        <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">Mari bekerja sama</p>
                        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                            Punya pertanyaan atau ingin menjajaki kerja sama?
                        </h2>
                    </div>

                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-brand-strong transition hover:bg-gold-soft"
                    >
                        Kirim pesan
                        <ArrowRight className="size-4" aria-hidden />
                    </Link>
                </div>
            </section>
        </PublicLayout>
    );
}
