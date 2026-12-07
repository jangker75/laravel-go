package models

import (
	"net/netip"
	"time"
)

type ContactMessage struct {
	ID        int64       `json:"id"`
	Name      string      `json:"name"`
	Email     string      `json:"email"`
	Subject   *string     `json:"subject"`
	Message   string      `json:"message"`
	IP        *netip.Addr `json:"ip"`
	CreatedAt time.Time   `json:"created_at"`
	UpdatedAt time.Time   `json:"updated_at"`
}
