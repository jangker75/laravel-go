package site

import (
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/web"

	adminsettings "app/handlers/admin/settings"
)

func Contact(r *web.Request) *web.Response {
	values, err := adminsettings.Cached(r)
	if err != nil {
		return web.Fail(err)
	}

	head.Merge(r, head.Head{
		Title:       "Kontak",
		Description: values["address_company"],
	})

	return inertia.Render("Site/Contact", inertia.Props{"settings": values})
}
