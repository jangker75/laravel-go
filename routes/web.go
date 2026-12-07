package routes

import (
	"net/http"

	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/head"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	adminaccess "app/handlers/admin"
	"app/handlers/admin/dashboard"
	adminposts "app/handlers/admin/posts"
	adminsettings "app/handlers/admin/settings"
	"app/handlers/contact"
	"app/handlers/sessions"
	"app/handlers/site"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", site.Home)
	route.Get("/posts", site.PostsIndex).Name("posts.index")
	route.Get("/posts/{post}", site.Post).Name("posts.show")
	route.Get("/contact", site.Contact)
	route.Post("/contact", contact.Store).Name("contact.store")
	route.Get("/sitemap.xml", site.Sitemap)
	route.Get("/robots.txt", site.Robots)

	guest := route.Middleware(auth.RedirectIfAuthenticated{})
	guest.Get("/login", sessions.Create).Name("login")
	guest.Post("/login", sessions.Store)
	guest.Post("/logout", sessions.Destroy).Name("logout")

	admin := route.Prefix("/admin").
		Name("admin.").
		Middleware(auth.Authenticate{}, adminaccess.Access{}).
		WithHead(head.Head{Title: "Admin", Robots: "noindex, nofollow"})

	admin.Get("/", func(*web.Request) *web.Response {
		return web.RedirectRoute("admin.dashboard")
	})
	admin.Get("/dashboard", dashboard.Show).Name("dashboard")

	admin.Get("/settings", adminsettings.Index).Name("settings.index")
	admin.Put("/settings", adminsettings.Update).Name("settings.update")

	admin.Get("/posts", adminposts.Index).Name("posts.index")
	admin.Get("/posts/create", adminposts.Create).Name("posts.create")
	admin.Post("/posts", adminposts.Store).Name("posts.store")
	admin.Get("/posts/{post}/edit", adminposts.Edit).Name("posts.edit")
	admin.Put("/posts/{post}", adminposts.Update).Name("posts.update")
	admin.Delete("/posts/{post}", adminposts.Destroy).Name("posts.destroy")

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
