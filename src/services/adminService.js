import { supabase } from './supabase';

function safeFileName(name) {
  return String(name || 'image')
    .normalize('NFKD')
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(-90) || 'image';
}

export async function createAdminPost({ values, imageFile, userId }) {
  if (!supabase) throw new Error('Supabase is not configured.');

  let imagePath = null;
  let imageUrl = null;
  if (imageFile) {
    imagePath = `${userId}/${Date.now()}-${safeFileName(imageFile.name)}`;
    const { error: uploadError } = await supabase.storage
      .from('post-images')
      .upload(imagePath, imageFile, {
        cacheControl: '3600',
        contentType: imageFile.type,
        upsert: false,
      });
    if (uploadError) throw uploadError;
    imageUrl = supabase.storage.from('post-images').getPublicUrl(imagePath).data.publicUrl;
  }

  const { data, error } = await supabase
    .from('posts')
    .insert({
      title: values.title.trim(),
      game: values.game,
      summary: values.summary.trim(),
      content: values.content.trim(),
      image_url: imageUrl,
    })
    .select('id, title, game, summary, content, image_url, created_at')
    .single();

  if (error) {
    if (imagePath) await supabase.storage.from('post-images').remove([imagePath]);
    throw error;
  }
  return data;
}

export async function deleteAdminPost(postId) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { error } = await supabase.from('posts').delete().eq('id', postId);
  if (error) throw error;
}
