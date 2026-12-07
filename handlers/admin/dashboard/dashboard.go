package dashboard

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	posts, err := model.Query[models.Post]().Count(r)
	if err != nil {
		return web.Fail(err)
	}

	published, err := model.Query[models.Post]().Scope(models.Published).Count(r)
	if err != nil {
		return web.Fail(err)
	}

	messages, err := model.Query[models.ContactMessage]().Count(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Dashboard", inertia.Props{
		"stats": inertia.Props{
			"posts":     posts,
			"published": published,
			"drafts":    posts - published,
			"messages":  messages,
		},
	})
}
