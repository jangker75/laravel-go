// Package admin holds the middleware that guards every admin route: the
// visitor is signed in and is an administrator.
package admin

import (
	"net/http"

	"go.laravel.com/auth"
	"go.laravel.com/web"

	"app/policies"
)

type Access struct{}

func (Access) Handle(r *web.Request, next web.Next) *web.Response {
	if err := auth.Authorize(r, policies.AccessAdmin()); err != nil {
		return web.Abort(http.StatusForbidden)
	}

	return next(r)
}
