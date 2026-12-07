package seeders

import (
	"context"
	"fmt"
	"os"
	"strings"

	laravel "go.laravel.com"
	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/hash"
	"go.laravel.com/model"

	"app/models"
)

var All = []laravel.Seeder{
	{Name: "database", Run: database},
}

func database(ctx context.Context) error {
	if err := seedSettings(ctx); err != nil {
		return err
	}
	if err := seedAdmin(ctx); err != nil {
		return err
	}
	if err := seedPosts(ctx); err != nil {
		return err
	}

	_, _, err := model.FirstOrCreate[models.User](ctx,
		map[string]any{"email": "test@example.com"},
		map[string]any{"name": "Test User"},
	)

	return err
}

func seedSettings(ctx context.Context) error {
	rows := []models.Setting{
		{Name: "site_title", Label: "Judul Website", Type: models.SettingText, GroupName: "header", SortOrder: 1},
		{Name: "tagline", Label: "Tagline", Type: models.SettingText, GroupName: "header", SortOrder: 2},
		{Name: "hero_heading", Label: "Judul Hero", Type: models.SettingText, GroupName: "header", SortOrder: 3},
		{Name: "hero_subheading", Label: "Subjudul Hero", Type: models.SettingTextarea, GroupName: "header", SortOrder: 4},
		{Name: "hero_image", Label: "Gambar Hero", Type: models.SettingImage, GroupName: "header", SortOrder: 5},
		{Name: "profile_heading", Label: "Judul Profil", Type: models.SettingText, GroupName: "profile", SortOrder: 1},
		{Name: "profile_text", Label: "Teks Profil", Type: models.SettingRichtext, GroupName: "profile", SortOrder: 2},
		{Name: "address_company", Label: "Alamat Perusahaan", Type: models.SettingTextarea, GroupName: "contact", SortOrder: 1},
		{Name: "phone_company", Label: "Telepon", Type: models.SettingText, GroupName: "contact", SortOrder: 2},
		{Name: "email_company", Label: "Email", Type: models.SettingEmail, GroupName: "contact", SortOrder: 3},
		{Name: "maps_url", Label: "URL Google Maps", Type: models.SettingURL, GroupName: "contact", SortOrder: 4},
		{Name: "meta_title", Label: "Meta Title", Type: models.SettingText, GroupName: "seo", SortOrder: 1},
		{Name: "meta_description", Label: "Meta Description", Type: models.SettingTextarea, GroupName: "seo", SortOrder: 2},
	}

	defaults := map[string]string{
		"site_title":       "PT Contoh Sejahtera",
		"tagline":          "Solusi terpercaya sejak 1998",
		"hero_heading":     "Mitra terbaik untuk kebutuhan industri Anda",
		"hero_subheading":  "Kami membantu perusahaan Anda tumbuh dengan layanan yang terukur dan tim yang berpengalaman.",
		"profile_heading":  "Tentang Kami",
		"profile_text":     "PT Contoh Sejahtera berdiri sejak 1998 dan telah dipercaya oleh lebih dari 200 klien di seluruh Indonesia.",
		"address_company":  "Jalan Kupang No. 10, Surabaya, Jawa Timur",
		"phone_company":    "+62 31 1234567",
		"email_company":    "halo@contoh.co.id",
		"meta_title":       "PT Contoh Sejahtera — Solusi Industri",
		"meta_description": "PT Contoh Sejahtera menyediakan layanan industri terpercaya di Indonesia sejak 1998.",
	}

	for i := range rows {
		if value, ok := defaults[rows[i].Name]; ok {
			rows[i].Value = &value
		}

		existing, err := model.Query[models.Setting]().WhereEq("name", rows[i].Name).First(ctx)
		if err == nil {
			if _, err := model.Query[models.Setting]().WhereEq("id", existing.ID).Update(ctx, map[string]any{
				"label":      rows[i].Label,
				"type":       rows[i].Type,
				"group_name": rows[i].GroupName,
				"sort_order": rows[i].SortOrder,
			}); err != nil {
				return fmt.Errorf("update setting %s: %w", rows[i].Name, err)
			}

			continue
		}

		if err := model.Create(ctx, &rows[i]); err != nil {
			return fmt.Errorf("create setting %s: %w", rows[i].Name, err)
		}
	}

	return nil
}

func seedAdmin(ctx context.Context) error {
	email := strings.ToLower(os.Getenv("ADMIN_EMAIL"))
	password := os.Getenv("ADMIN_PASSWORD")

	if email == "" || password == "" {
		return nil
	}

	hashed, err := hash.Make(ctx, password)
	if err != nil {
		return fmt.Errorf("hash admin password: %w", err)
	}

	user, created, err := model.UpdateOrCreate[models.User](ctx,
		map[string]any{"email": email},
		map[string]any{"name": "Administrator", "password": hashed, "is_admin": true},
	)
	if err != nil {
		return fmt.Errorf("seed admin: %w", err)
	}
	if created || !user.IsAdmin {
		if err := model.Update(ctx, &user, map[string]any{"is_admin": true}); err != nil {
			return fmt.Errorf("promote admin: %w", err)
		}
	}

	return nil
}

func seedPosts(ctx context.Context) error {
	published := date.Now(ctx)

	posts := []models.Post{
		{
			Header:      "Selamat datang di website baru kami",
			Slug:        "selamat-datang-di-website-baru-kami",
			Excerpt:     new("Kami baru saja meluncurkan website baru untuk memudahkan Anda menghubungi tim kami."),
			Content:     "Kami baru saja meluncurkan website baru. Silakan jelajahi layanan kami dan hubungi tim kami bila ada pertanyaan.",
			Publisher:   "Tim Pemasaran",
			Status:      models.PostPublished,
			PublishedAt: &published,
		},
		{
			Header:    "Layanan konsultasi industri kini tersedia",
			Slug:      "layanan-konsultasi-industri-kini-tersedia",
			Content:   "Mulai bulan ini kami membuka layanan konsultasi industri untuk membantu perencanaan proyek Anda.",
			Publisher: "Tim Pemasaran",
			Status:    models.PostDraft,
		},
	}

	for i := range posts {
		current, err := model.Query[models.Post]().WhereEq("slug", posts[i].Slug).First(ctx)
		if err == nil {
			if err := model.Update(ctx, &current, db.Values{
				"status":       posts[i].Status,
				"published_at": posts[i].PublishedAt,
			}); err != nil {
				return fmt.Errorf("update post %s: %w", posts[i].Slug, err)
			}

			continue
		}

		if err := model.Create(ctx, &posts[i]); err != nil {
			return fmt.Errorf("create post %s: %w", posts[i].Slug, err)
		}
	}

	return nil
}
