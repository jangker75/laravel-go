package site

import (
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	adminsettings "app/handlers/admin/settings"
	"app/models"
)

func PostsIndex(r *web.Request) *web.Response {
	posts, err := model.Query[models.Post]().
		Scope(models.Published).
		Latest("published_at").
		Paginate(r, r.Page(9))
	if err != nil {
		return web.Fail(err)
	}

	values, _ := adminsettings.Cached(r)
	head.Merge(r, head.Head{
		Title:       "Artikel",
		Description: values["meta_description"],
	})

	return inertia.Render("Site/Posts/Index", inertia.Props{
		"settings": values,
		"posts":    posts.WithQueryString(),
	})
}

// Post shows a published article by slug. Drafts stay a 404 for visitors, so an
// unpublished post never leaks through a guessed URL.
func Post(r *web.Request) *web.Response {
	post, err := model.Query[models.Post]().
		Scope(models.Published).
		FromRoute(r, "post")
	if err != nil {
		return web.Fail(err)
	}

	metadata := head.Head{Title: post.Header, Description: post.Content, Type: "article"}

	if post.Excerpt != nil {
		metadata.Description = *post.Excerpt
	}
	if post.Image != nil {
		metadata.Images = []head.Image{{URL: "/storage/" + *post.Image, Alt: post.Header}}
	}

	head.Merge(r, metadata)

	values, _ := adminsettings.Cached(r)

	return inertia.Render("Site/Posts/Show", inertia.Props{
		"settings": values,
		"post":     post,
	})
}
