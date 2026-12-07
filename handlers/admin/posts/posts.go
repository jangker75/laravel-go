package posts

import (
	"time"

	"go.laravel.com/date"
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/storage"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

const imageDirectory = "posts"

type SavePost struct {
	Header      string      `json:"header"`
	Slug        string      `json:"slug"`
	Excerpt     *string     `json:"excerpt"`
	Content     string      `json:"content"`
	Publisher   string      `json:"publisher"`
	Status      string      `json:"status"`
	PublishedAt *string     `json:"published_at"`
	Image       *web.Upload `json:"image"`
}

func (f *SavePost) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Header, rule.Required, rule.Max(255)),
		rule.Field(&f.Slug, rule.Max(255), rule.Regex(`^[a-z0-9]+(-[a-z0-9]+)*$`)),
		rule.Field(&f.Excerpt, rule.Max(500)),
		rule.Field(&f.Content, rule.Required),
		rule.Field(&f.Publisher, rule.Required, rule.Max(255)),
		rule.Field(&f.Status, rule.In(models.PostDraft, models.PostPublished)),
		rule.Field(&f.PublishedAt, rule.Date),
		rule.Field(&f.Image, rule.Image, rule.Max(4096)),
	)
}

func Index(r *web.Request) *web.Response {
	posts, err := model.Query[models.Post]().Latest("created_at").Paginate(r, r.Page(15))
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Posts/Index", inertia.Props{"posts": posts.WithQueryString()})
}

func Create(r *web.Request) *web.Response {
	return inertia.Render("Admin/Posts/Create")
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[SavePost]()
	if err != nil {
		return web.Fail(err)
	}

	values, err := form.attributes(r, nil)
	if err != nil {
		return web.Fail(err)
	}

	post := models.Post{}
	if err := model.Create(r, &post); err != nil {
		return web.Fail(err)
	}
	if err := model.Update(r, &post, values); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Artikel dibuat.")

	return web.RedirectRoute("admin.posts.edit", "post", &post)
}

func Edit(r *web.Request) *web.Response {
	post, err := model.FromRoute[models.Post](r, "post")
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Admin/Posts/Edit", inertia.Props{"post": post})
}

func Update(r *web.Request) *web.Response {
	post, err := model.FromRoute[models.Post](r, "post")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[SavePost]()
	if err != nil {
		return web.Fail(err)
	}

	values, err := form.attributes(r, &post)
	if err != nil {
		return web.Fail(err)
	}

	if err := model.Update(r, &post, values); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Artikel diperbarui.")

	return web.RedirectRoute("admin.posts.edit", "post", &post)
}

// Destroy hides the post from every route without losing the row, so a
// mistaken delete is recoverable straight from the database.
func Destroy(r *web.Request) *web.Response {
	post, err := model.FromRoute[models.Post](r, "post")
	if err != nil {
		return web.Fail(err)
	}

	deleted := date.Now(r)
	if err := model.Update(r, &post, db.Values{"deleted_at": deleted}); err != nil {
		return web.Fail(err)
	}

	if post.Image != nil {
		_ = storage.Use("public").Delete(r, *post.Image)
	}

	inertia.Flash(r, "toast", "Artikel dihapus.")

	return web.RedirectRoute("admin.posts.index")
}

// attributes maps the validated form onto the columns to write, deriving the
// slug from the header when the admin leaves it empty.
func (f *SavePost) attributes(r *web.Request, current *models.Post) (db.Values, error) {
	slug := f.Slug
	if slug == "" {
		slug = models.Slugify(f.Header)
	}

	if current == nil || current.Slug != slug {
		taken, err := model.Query[models.Post]().WhereEq("slug", slug).Exists(r)
		if err != nil {
			return nil, err
		}
		if taken {
			return nil, errSlugTaken
		}
	}

	if current != nil && current.Image != nil && f.Image != nil {
		_ = storage.Use("public").Delete(r, *current.Image)
	}

	image := current.Image
	if f.Image != nil {
		path, err := f.Image.Store(r, storage.Use("public"), imageDirectory)
		if err != nil {
			return nil, err
		}
		image = &path
	}

	values := db.Values{
		"header":    f.Header,
		"slug":      slug,
		"excerpt":   f.Excerpt,
		"content":   f.Content,
		"publisher": f.Publisher,
		"status":    f.Status,
		"image":     image,
	}

	if f.PublishedAt != nil && *f.PublishedAt != "" {
		at, err := time.Parse("2006-01-02T15:04", *f.PublishedAt)
		if err != nil {
			return nil, errInvalidDate
		}
		values["published_at"] = at
	} else if f.Status == models.PostPublished {
		values["published_at"] = date.Now(r)
	}

	return values, nil
}
