-- Ensure bio column exists on public.pages (ordered after 20260530000000_explicit_api_grants.sql
-- so `supabase db push` applies it cleanly even if 20260523221447 was skipped due to timestamp order)
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS bio TEXT;

-- Sync the current About page biography into the database if bio is still empty
UPDATE public.pages
SET bio = $bio$Jacky Ho is a Toronto-based multidisciplinary artist working across painting, sculpture, photography, music, poetry, watchmaking, design, and object-making. His practice moves fluidly between mediums, guided by the belief that each form offers a different way to hold memory, emotion, and presence.

Known creatively as Wei In Sight, Jacky builds work that lingers. The name reflects his desire to create pieces that remain in people’s sight not merely as decoration, but as memory, atmosphere, and emotional trace. His artistic identity is also rooted in the name Wei Ho, given to him by his grandfather, a fine art teacher whose quiet devotion to art left a lasting mark on the way he sees creation, resilience, and purpose.

Influenced by migration, longing, craftsmanship, cinema, romance, and science fiction, Jacky creates works that exist in the space between tenderness and structure, intimacy and futurism, the handmade and the imagined. His pieces often carry a cinematic quality, inviting viewers not only to observe, but to step into an atmosphere shaped by feeling, texture, and story.

Rather than pursuing perfection, Jacky approaches art as an act of translation — a way of giving form to what is difficult to name. Through color, material, sound, image, and language, he builds works that function as emotional vessels, holding traces of what has been lived, remembered, and transformed. His multidisciplinary practice reflects a continuous search for the right language for each idea, whether that language becomes a painting, a sculpture, a melody, a poem, or an object shaped by hand.

Outside the studio, Jacky is also an entrepreneur and educator who has taught in colleges and universities for years, building spaces where craft, curiosity, and confidence can grow. That same spirit of exploration runs through all of his work, where tradition, technology, and human emotion are often brought into conversation with one another.

His creative world also extends into literature. Writing a novel had long been one of his childhood dreams, and that dream came to life through The Dinner, a contemporary romance born from a romantic watercolor series and shaped by his enduring interest in intimacy, memory, healing, and human connection. Like the rest of his practice, the work is grounded in the belief that ordinary moments can carry extraordinary emotional weight.

At the core of Jacky’s philosophy is a simple but enduring truth: art is not about perfection, but expression. In this way, each work becomes more than an object. It becomes evidence of being, a fragment of the inner world made visible, and a lasting echo of what it means to feel deeply.$bio$
WHERE section_key = 'heart'
  AND slug = 'about'
  AND (bio IS NULL OR BTRIM(bio) = '');

-- Refresh PostgREST schema cache so the new column is immediately visible to the API
NOTIFY pgrst, 'reload schema';
