# Company Profile (Scaffolding)

Website profil perusahaan: halaman publik untuk pengunjung + area `/admin` untuk mengelola konten.

## Isi

| Bagian | Lokasi |
| --- | --- |
| Halaman publik | `handlers/site`, `resources/js/pages/Site` |
| Admin | `handlers/admin/{dashboard,settings,posts}`, `resources/js/pages/Admin` |
| Login/logout | `handlers/sessions`, `resources/js/pages/Auth/Login.tsx` |
| Master data | `models/setting.go`, `models/post.go` |
| Pesan kontak | `handlers/contact`, `models/contact_message.go`, `mails/contact_message.go` |
| Penjaga admin | `handlers/admin/admin.go` + `policies/admin.go` |

## Route

| Method | URI | Nama | Keterangan |
| --- | --- | --- | --- |
| GET | `/` | — | Beranda dari master setting + 3 artikel terbaru |
| GET | `/posts` | `posts.index` | Daftar artikel terbit (paginasi) |
| GET | `/posts/{post}` | `posts.show` | Detail artikel (draf = 404) |
| GET/POST | `/contact` | `contact.store` | Form kontak + simpan pesan |
| GET | `/sitemap.xml` | — | Sitemap artikel terbit |
| GET | `/robots.txt` | — | Robots, melarang `/admin` |
| GET/POST | `/login` | `login` | Login admin |
| POST | `/logout` | `logout` | Keluar |
| GET | `/admin/dashboard` | `admin.dashboard` | Statistik |
| GET/PUT | `/admin/settings` | `admin.settings.*` | Master setting (satu form) |
| GET/POST | `/admin/posts` | `admin.posts.*` | Master artikel |
| GET | `/admin/posts/{post}/edit` | `admin.posts.edit` | Ubah artikel |
| PUT/DELETE | `/admin/posts/{post}` | `admin.posts.update/destroy` | Perbarui / hapus (soft delete) |

## Master setting

Kolom: `name`, `label`, `value`, `type`, `group_name`, `sort_order`.

- `name` adalah kontrak dengan template (`address_company`, `hero_heading`, …). Admin mengubah `value`/`label`/`group_name`; menambah key baru berarti mengubah halaman.
- `type` menentukan widget admin: `text`, `textarea`, `richtext`, `image`, `url`, `email`.
- Nilai dibaca lewat `adminsettings.Cached(r)` (cache 10 menit, di-`Forget` saat disimpan) dan dikirim ke halaman sebagai prop `settings`.

## Master artikel

Kolom: `header`, `slug` (unik, `RouteKeyName`), `excerpt`, `content`, `image`, `publisher`, `status` (`draft`/`published`), `published_at`, `deleted_at`, timestamps.

- Pengunjung hanya melihat `models.Published`: status `published`, `published_at` terisi, dan sudah lewat.
- Slug otomatis dari `header` bila dikosongkan; duplikat ditolak validasi.
- Hapus = soft delete (`deleted_at`) + hapus file gambar.

## Menyiapkan

```shell
laravel migrate --force
ADMIN_EMAIL=admin@contoh.co.id ADMIN_PASSWORD=rahasia laravel db:seed --force
```

Seeder idempoten: setting hanya memperbarui `label`/`type`/`group`, artikel hanya menyegarkan `status`/`published_at`.

## Verifikasi

```shell
go build ./... && go vet ./...
npm run types:check && npm run check
npm run build
go test ./tests/feature
```

Catatan: `go test` membutuhkan user PostgreSQL yang boleh `CREATE DATABASE` (framework membuat salinan DB per package tes).

---


<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

## About Laravel

Laravel for Go is a full-stack web framework built for ambitious applications. We believe building software should be a productive, rewarding experience from day one. Laravel gives you everything you need out of the box by handling the foundational pieces of modern web development, such as:

- [Simple, fast routing engine](https://laravel.com/go/docs/routing).
- Expressive [request validation](https://laravel.com/go/docs/validation).
- Multiple back-ends for [session](https://laravel.com/go/docs/session) and [cache](https://laravel.com/go/docs/cache) storage.
- Expressive, intuitive [database ORM](https://laravel.com/go/docs/models).
- Database agnostic [schema migrations](https://laravel.com/go/docs/migrations).
- [Robust background job processing](https://laravel.com/go/docs/queues).
- [Concurrent task management](https://laravel.com/go/docs/tasks).
- [Durable, fault-tolerant workflows](https://laravel.com/go/docs/workflows).
- [Real-time event broadcasting](https://laravel.com/go/docs/broadcasting).
- Modern full-stack frontend integration with [Inertia](https://laravel.com/go/docs/inertia).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## Learning Laravel

Laravel for Go has extensive and thorough [documentation](https://laravel.com/go/docs), making it a breeze to get started with the framework. If you're new to Laravel for Go, start with the [installation guide](https://laravel.com/go/docs/installation).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

Laravel for Go is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
