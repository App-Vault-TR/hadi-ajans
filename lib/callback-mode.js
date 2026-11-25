export function isLiveCallbackEnabled() {
  return (
    process.env.VERCEL_ENV !== "preview" &&
    process.env.CALLBACK_MODE === "live" &&
    Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY)
  );
}
