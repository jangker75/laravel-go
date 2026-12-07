package migrations

import "go.laravel.com/db"

var All = []db.Migration{
	{Name: "0001_01_01_000000_create_users_table", Run: createUsersTable},
	{Name: "0001_01_01_000001_create_cache_table", Run: createCacheTable},
	{Name: "0001_01_01_000002_create_jobs_table", Run: createJobsTable},
	{Name: "0001_01_01_000003_create_settings_table", Run: createSettingsTable},
	{Name: "0001_01_01_000004_create_posts_table", Run: createPostsTable},
	{Name: "0001_01_01_000005_create_contact_messages_table", Run: createContactMessagesTable},
	{Name: "0001_01_01_000006_add_is_admin_to_users_table", Run: addIsAdminToUsersTable},
}
