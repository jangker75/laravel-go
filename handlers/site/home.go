package site

import (
	"context"

	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	adminsettings "app/handlers/admin/settings"
	"app/models"
)

type HomePage struct {
	Settings map[string]string `json:"settings"`
	Posts    []models.Post     `json:"posts"`
}

func (HomePage) Component() string { return "Site/Home" }

func Home(r *web.Request) *web.Response {
	settings, err := adminsettings.Cached(r)
	if err != nil {
		return web.Fail(err)
	}

	posts, err := model.Query[models.Post]().
		Scope(models.Published).
		Latest("published_at").
		Limit(3).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.RenderPage(HomePage{
		Settings: settings,
		Posts:    posts,
	})
}

// Settings exposes the name/value map to pages outside the site package.
func Settings(ctx context.Context) (map[string]string, error) {
	return adminsettings.Cached(ctx)
}
