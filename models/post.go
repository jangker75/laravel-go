package models

import (
	"strings"
	"time"

	"go.laravel.com/model"
)

const (
	PostDraft     = "draft"
	PostPublished = "published"
)

type Post struct {
	ID          int64      `json:"id"`
	Header      string     `json:"header"`
	Slug        string     `json:"slug"`
	Excerpt     *string    `json:"excerpt"`
	Content     string     `json:"content"`
	Image       *string    `json:"image"`
	Publisher   string     `json:"publisher"`
	Status      string     `json:"status" db:",default"`
	PublishedAt *time.Time `json:"published_at"`
	DeletedAt   *time.Time `json:"deleted_at"`
	CreatedAt   time.Time  `json:"created_at"`
	UpdatedAt   time.Time  `json:"updated_at"`
}

func (Post) RouteKeyName() string { return "slug" }

// Published limits a query to posts a visitor may read: marked published and
// scheduled no later than now.
func Published(q *model.Builder[Post]) *model.Builder[Post] {
	return q.WhereEq("status", PostPublished).
		WhereNotNull("published_at").
		WherePast("published_at")
}

// Slugify turns a header into a URL segment, so an admin form may leave the
// slug empty and still get a readable URL.
func Slugify(text string) string {
	var b strings.Builder
	dash := false

	for _, r := range strings.ToLower(text) {
		switch {
		case r >= 'a' && r <= 'z', r >= '0' && r <= '9':
			if dash && b.Len() > 0 {
				b.WriteByte('-')
			}
			dash = false
			b.WriteRune(r)
		default:
			dash = true
		}
	}

	return b.String()
}
