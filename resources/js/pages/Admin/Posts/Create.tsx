import AdminLayout from '@/layouts/AdminLayout';

import PostForm from './PostForm';

export default function Create() {
    return (
        <AdminLayout title="Artikel baru">
            <PostForm action="/admin/posts" method="post" submitLabel="Simpan artikel" />
        </AdminLayout>
    );
}
