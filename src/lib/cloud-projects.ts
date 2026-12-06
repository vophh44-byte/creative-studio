import { supabase } from "./supabase";

export type StudioKind = "photo" | "video" | "audio" | "voice";

export async function saveCloudProject(input: {
  id?: string;
  name: string;
  studio: StudioKind;
  projectData: Record<string, unknown>;
  media?: Blob | File | null;
}) {
  const { data: auth } = await supabase.auth.getUser();
  const user = auth.user;
  if (!user) throw new Error("Sign in to back up projects to the cloud.");

  let mediaPath: string | null = null;
  if (input.media) {
    const maxUploadBytes = 50 * 1024 * 1024;
    if (input.media.size > maxUploadBytes) {
      throw new Error("This file is larger than the 50 MB cloud backup limit. Save it locally or choose a smaller image.");
    }
    const extension = input.media.type.split("/")[1]?.replace(/[^a-z0-9]/gi, "") || "bin";
    mediaPath = `${user.id}/${input.id || crypto.randomUUID()}/media.${extension}`;
    const { error: uploadError } = await supabase.storage
      .from("creative-media")
      .upload(mediaPath, input.media, { upsert: true, contentType: input.media.type });
    if (uploadError) throw uploadError;
  }

  const { data, error } = await supabase.from("creative_projects").upsert({
    ...(input.id ? { id: input.id } : {}),
    user_id: user.id,
    name: input.name,
    studio: input.studio,
    media_path: mediaPath,
    project_data: input.projectData,
    updated_at: new Date().toISOString(),
  }).select().single();
  if (error) throw error;
  return data;
}

export async function listCloudProjects() {
  const { data, error } = await supabase.from("creative_projects")
    .select("id,name,studio,media_path,project_data,created_at,updated_at")
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function downloadCloudMedia(path: string) {
  const { data, error } = await supabase.storage.from("creative-media").download(path);
  if (error) throw error;
  return data;
}

export async function deleteCloudProject(id: string, mediaPath?: string | null) {
  if (mediaPath) {
    const { error: storageError } = await supabase.storage.from("creative-media").remove([mediaPath]);
    if (storageError) throw storageError;
  }
  const { error } = await supabase.from("creative_projects").delete().eq("id", id);
  if (error) throw error;
}
