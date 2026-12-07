// Package contact stores messages from the public contact form and emails the
// company the ones that reach the database.
package contact

import (
	"go.laravel.com/inertia"
	"go.laravel.com/mail"
	"go.laravel.com/model"
	"go.laravel.com/rate"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	adminsettings "app/handlers/admin/settings"
	"app/mails"
	"app/models"
)

type SendMessage struct {
	Name    string `json:"name"`
	Email   string `json:"email" transform:"lowercase"`
	Subject string `json:"subject"`
	Message string `json:"message"`
	Website string `json:"website"`
}

func (f *SendMessage) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(255)),
		rule.Field(&f.Email, rule.Required, rule.Email, rule.Max(255)),
		rule.Field(&f.Subject, rule.Max(255)),
		rule.Field(&f.Message, rule.Required, rule.Max(5000)),
		rule.Field(&f.Website, rule.Max(255)),
	)
}

// Store saves the message, then queues the notification. The honeypot field
// answers like a success so a bot keeps believing it worked.
func Store(r *web.Request) *web.Response {
	if _, err := rate.Attempt(r, "contact:"+r.IP(), rate.PerMinute(3), rate.PerDay(20)); err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[SendMessage]()
	if err != nil {
		return web.Fail(err)
	}

	if form.Website != "" {
		inertia.Flash(r, "toast", "Pesan terkirim. Terima kasih.")

		return web.Back()
	}

	message := models.ContactMessage{Name: form.Name, Email: form.Email, Message: form.Message}
	if form.Subject != "" {
		message.Subject = &form.Subject
	}

	if err := model.Create(r, &message); err != nil {
		return web.Fail(err)
	}

	if address := notifyAddress(r); address != "" {
		if err := mail.To(mail.Addr(address)).Queue(r, mails.ContactMessage{Sender: message}); err != nil {
			return web.Fail(err)
		}
	}

	inertia.Flash(r, "toast", "Pesan terkirim. Terima kasih.")

	return web.Back()
}

func notifyAddress(r *web.Request) string {
	settings, err := adminsettings.Cached(r)
	if err != nil {
		return ""
	}

	return settings["email_company"]
}
