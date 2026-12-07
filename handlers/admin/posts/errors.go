package posts

import (
	"errors"
)

var (
	errSlugTaken   = errors.New("slug sudah dipakai artikel lain")
	errInvalidDate = errors.New("tanggal terbit tidak valid")
)
