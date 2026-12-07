package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createSettingsTable(ctx context.Context) error {
	return schema.Create(ctx, "settings", func(table *schema.Blueprint) {
		table.ID()
		table.String("name").Unique()
		table.String("label")
		table.Text("value").Nullable()
		table.String("type").Default("text")
		table.String("group_name").Default("general")
		table.Integer("sort_order").Default(0)
		table.Timestamps()
	})
}
