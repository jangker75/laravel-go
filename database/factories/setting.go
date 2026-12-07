package factories

import (
	"go.laravel.com/factory"

	"app/models"
)

var Setting = factory.New(func(fake *factory.Faker) models.Setting {
	value := fake.Sentence()

	return models.Setting{
		Name:      "setting_" + fake.Unique().Word(),
		Label:     fake.Words(2),
		Value:     &value,
		Type:      models.SettingText,
		GroupName: "general",
	}
})
