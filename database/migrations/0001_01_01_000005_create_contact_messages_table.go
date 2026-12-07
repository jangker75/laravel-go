package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createContactMessagesTable(ctx context.Context) error {
	return schema.Create(ctx, "contact_messages", func(table *schema.Blueprint) {
		table.ID()
		table.String("name")
		table.String("email")
		table.String("subject").Nullable()
		table.Text("message")
		table.IPAddress("ip").Nullable()
		table.Timestamps()
	})
}
