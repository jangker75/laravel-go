package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createPostsTable(ctx context.Context) error {
	return schema.Create(ctx, "posts", func(table *schema.Blueprint) {
		table.ID()
		table.String("header")
		table.String("slug").Unique()
		table.Text("excerpt").Nullable()
		table.Text("content")
		table.String("image").Nullable()
		table.String("publisher")
		table.String("status").Default("draft")
		table.Timestamp("published_at").Nullable()
		table.SoftDeletes()
		table.Timestamps()
	})
}
