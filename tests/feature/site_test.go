package feature_test

import (
	"testing"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestTheHomePageShowsSettings(t *testing.T) {
	client := tests.New(t)
	value := "Jalan Kupang No. 10"

	client.Create(factories.Setting, func(setting *models.Setting) {
		setting.Name = "address_company"
		setting.Label = "Alamat Perusahaan"
		setting.Value = &value
		setting.GroupName = "contact"
	})

	client.Get("/").
		AssertOK().
		AssertInertia("Site/Home").
		AssertProp("settings.address_company", value)
}

func TestTheHomePageListsPublishedPosts(t *testing.T) {
	client := tests.New(t)

	client.Create(factories.Post.State(factories.Published), func(post *models.Post) {
		post.Header = "Artikel terbit"
	})
	client.Create(factories.Post, func(post *models.Post) {
		post.Header = "Artikel draf"
	})

	client.Get("/").
		AssertOK().
		AssertInertia("Site/Home").
		AssertProp("posts.0.header", "Artikel terbit")
}

func TestTheLoginPageRenders(t *testing.T) {
	client := tests.New(t)

	client.Get("/login").AssertOK().AssertInertia("Auth/Login")
}

func TestGuestsCannotReachTheAdminArea(t *testing.T) {
	client := tests.New(t)

	client.Get("/admin/dashboard").AssertRedirect("/login")
}

func TestTheSitemapListsPublishedPosts(t *testing.T) {
	client := tests.New(t)

	client.Create(factories.Post.State(factories.Published), func(post *models.Post) {
		post.Slug = "artikel-terbit"
	})

	client.Get("/sitemap.xml").AssertOK().AssertSee("/posts/artikel-terbit")
}
