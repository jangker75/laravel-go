package feature_test

import (
	"net/url"
	"testing"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestAnAdminUpdatesASetting(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User, func(user *models.User) {
		user.IsAdmin = true
	})
	client.Create(factories.Setting, func(setting *models.Setting) {
		setting.Name = "address_company"
	})

	client.ActingAs(&admin).Put("/admin/settings", url.Values{
		"address_company": {"Jalan Kupang"},
	}).AssertRedirect("/admin/settings")

	client.AssertDatabaseHas("settings", map[string]any{"name": "address_company", "value": "Jalan Kupang"})
}

func TestASignedInNonAdminIsForbidden(t *testing.T) {
	client := tests.New(t)
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/admin/dashboard").AssertForbidden()
}

func TestAnAdminCreatesAPost(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User, func(user *models.User) {
		user.IsAdmin = true
	})

	client.ActingAs(&admin).Post("/admin/posts", url.Values{
		"header":       {"Layanan baru"},
		"content":      {"Kami membuka layanan baru."},
		"publisher":    {"Tim Pemasaran"},
		"status":       {models.PostPublished},
		"published_at": {"2026-01-02T09:00"},
	}).AssertRedirectToRoute("admin.posts.edit", "post", 1)

	client.AssertDatabaseHas("posts", map[string]any{
		"header": "Layanan baru",
		"slug":   "layanan-baru",
		"status": models.PostPublished,
	})
}

func TestAStoredSlugIsRejected(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User, func(user *models.User) {
		user.IsAdmin = true
	})
	client.Create(factories.Post, func(post *models.Post) {
		post.Slug = "sudah-ada"
	})

	client.ActingAs(&admin).From("/admin/posts/create").Post("/admin/posts", url.Values{
		"header":    {"Artikel lain"},
		"slug":      {"sudah-ada"},
		"content":   {"Isi."},
		"publisher": {"Tim"},
		"status":    {models.PostDraft},
	}).AssertRedirectBackWithErrors("slug")
}

func TestADraftIsHiddenFromVisitors(t *testing.T) {
	client := tests.New(t)

	client.Create(factories.Post, func(post *models.Post) {
		post.Slug = "masih-draf"
	})

	client.Get("/posts/masih-draf").AssertNotFound()
}

func TestAnAdminDeletesAPost(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User, func(user *models.User) {
		user.IsAdmin = true
	})
	post := client.Create(factories.Post)

	client.ActingAs(&admin).Delete("/admin/posts/1").AssertRedirectToRoute("admin.posts.index")

	client.AssertDatabaseMissing("posts", map[string]any{"id": post.ID, "deleted_at": nil})
}
