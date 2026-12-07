package models

import (
	"context"
	"fmt"
	"time"

	"go.laravel.com/model"
)

// Setting types decide which widget the admin form renders for a value.
const (
	SettingText     = "text"
	SettingTextarea = "textarea"
	SettingRichtext = "richtext"
	SettingImage    = "image"
	SettingURL      = "url"
	SettingEmail    = "email"
)

type Setting struct {
	ID        int64     `json:"id"`
	Name      string    `json:"name"`
	Label     string    `json:"label"`
	Value     *string   `json:"value"`
	Type      string    `json:"type" db:",default"`
	GroupName string    `json:"group_name" db:",default"`
	SortOrder int64     `json:"sort_order" db:",default"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

// Values returns every setting keyed by name, the shape the public pages read.
func Values(ctx context.Context) (map[string]string, error) {
	rows, err := model.Query[Setting]().OrderBy("group_name").OrderBy("sort_order").Get(ctx)
	if err != nil {
		return nil, fmt.Errorf("load settings: %w", err)
	}

	values := make(map[string]string, len(rows))
	for _, row := range rows {
		if row.Value != nil {
			values[row.Name] = *row.Value
		}
	}

	return values, nil
}

// Grouped returns the settings in display order for the admin form.
func Grouped(ctx context.Context) ([]Setting, error) {
	rows, err := model.Query[Setting]().OrderBy("group_name").OrderBy("sort_order").Get(ctx)
	if err != nil {
		return nil, fmt.Errorf("load settings: %w", err)
	}

	return rows, nil
}
