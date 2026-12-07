package mails

import (
	"go.laravel.com/mail"

	"app/models"
)

type ContactMessage struct {
	Sender models.ContactMessage
}

func (m ContactMessage) Build() mail.Message {
	subject := "Pesan baru dari website"
	if m.Sender.Subject != nil && *m.Sender.Subject != "" {
		subject = "Pesan baru: " + *m.Sender.Subject
	}

	return mail.Message{
		Subject: subject,
		View:    "mails.contact-message",
		Data:    m,
	}
}
