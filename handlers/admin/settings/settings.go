package admin

import (
	"context"
	"time"

	"go.laravel.com/cache"
	"go.laravel.com/db"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/web"

	"app/models"
)

// settingCacheKey holds the public name/value map built by models.Values.
const settingCacheKey = "settings:values"

// UpdateSettings receives one value per setting key, so the page submits the
// whole form in a single request. A string map binds every body field as is.
type UpdateSettings map[string]string

func (f *UpdateSettings) Rules() validation.Rules {
	return validation.For(f)
}

func Index(r *web.Request) *web.Response {
	settings, err := models.Grouped(r)
	if err != nil {
		return web.Fail(err)
	}

	groups := make([]SettingsGroup, 0, 4)
	index := make(map[string]int, 4)

	for _, setting := range settings {
		position, ok := index[setting.GroupName]
		if !ok {
			position = len(groups)
			index[setting.GroupName] = position
			groups = append(groups, SettingsGroup{Name: setting.GroupName})
		}

		groups[position].Settings = append(groups[position].Settings, setting)
	}

	return inertia.Render("Admin/Settings/Index", inertia.Props{"groups": groups})
}

func Update(r *web.Request) *web.Response {
	form, err := r.Validate[UpdateSettings]()
	if err != nil {
		return web.Fail(err)
	}

	settings, err := model.Query[models.Setting]().Get(r)
	if err != nil {
		return web.Fail(err)
	}

	for i := range settings {
		value, ok := form[settings[i].Name]
		if !ok || settings[i].Value != nil && *settings[i].Value == value {
			continue
		}

		if err := model.Update(r, &settings[i], db.Values{"value": value}); err != nil {
			return web.Fail(err)
		}
	}

	if err := cache.Forget(r, settingCacheKey); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Pengaturan tersimpan.")

	return web.Back()
}

// Cached returns the public name/value map, reading the database at most once
// per ttl.
func Cached(ctx context.Context) (map[string]string, error) {
	return cache.Remember(ctx, settingCacheKey, 10*time.Minute, models.Values)
}

type SettingsGroup struct {
	Name     string           `json:"name"`
	Settings []models.Setting `json:"settings"`
}
