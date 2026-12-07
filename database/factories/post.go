package factories

import (
	"go.laravel.com/factory"

	"app/models"
)

var Post = factory.New(func(fake *factory.Faker) models.Post {
	header := fake.Sentence()
	published := fake.Now()

	return models.Post{
		Header:      header,
		Slug:        fake.Unique().Slug(),
		Content:     fake.Paragraph(),
		Publisher:   fake.Name(),
		Status:      models.PostDraft,
		PublishedAt: &published,
	}
})

func Published(_ *factory.Faker, post *models.Post) {
	post.Status = models.PostPublished
}
