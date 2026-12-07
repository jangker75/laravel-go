package site

import (
	"fmt"
	"strings"

	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

// Sitemap lists every published article plus the static pages, so search
// engines discover new content without a redeploy.
func Sitemap(r *web.Request) *web.Response {
	posts, err := model.Query[models.Post]().Scope(models.Published).OrderBy("published_at").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	var b strings.Builder

	b.WriteString(`<?xml version="1.0" encoding="UTF-8"?>` + "\n")
	b.WriteString(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` + "\n")

	for _, path := range []string{"/", "/posts", "/contact"} {
		fmt.Fprintf(&b, "  <url><loc>%s</loc></url>\n", r.Root()+path)
	}

	for _, post := range posts {
		fmt.Fprintf(&b, "  <url><loc>%s/posts/%s</loc><lastmod>%s</lastmod></url>\n",
			r.Root(), post.Slug, post.UpdatedAt.Format("2006-01-02"))
	}

	b.WriteString("</urlset>\n")

	return web.Text(b.String()).WithHeader("Content-Type", "application/xml; charset=utf-8")
}

func Robots(*web.Request) *web.Response {
	return web.Text("User-agent: *\nDisallow: /admin\nSitemap: /sitemap.xml\n")
}
