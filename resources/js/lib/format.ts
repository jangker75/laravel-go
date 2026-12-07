export function formatDate(value: string | null): string {
    if (!value) {
        return '';
    }

    return new Date(value).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

// Settings and posts store uploads as a storage-relative path; absolute and
// external values pass through untouched.
export function imageUrl(path: string | null | undefined): string | null {
    if (!path) {
        return null;
    }

    if (/^(https?:)?\/\//.test(path) || path.startsWith('/')) {
        return path;
    }

    if (path.startsWith('storage/')) {
        return `/${path}`;
    }

    return `/storage/${path}`;
}
