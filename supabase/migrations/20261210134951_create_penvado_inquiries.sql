/*
# Create Penvado inquiry submissions

1. New Tables
- `inquiries` stores project inquiries submitted through the public Penvado website.
- `id` is a generated UUID for the submission.
- `name`, `email`, `company`, `target_date`, and `description` store the visitor-provided project details.
- `idempotency_key` stores the client-generated submission key and prevents duplicate sends from the same attempt.
- `created_at` records when the inquiry was received.

2. Security
- Row level security is enabled on `inquiries`.
- The public site can insert inquiries but cannot read, edit, or delete submitted contact details.
- Anonymous and authenticated roles receive only the INSERT privilege needed by the form.
- Four separate CRUD policies are defined; read, update, and delete policies intentionally deny public access.

3. Important Notes
- This is a single-tenant marketing site with no sign-in flow.
- Inquiry content is intended for the business owner and should be retained according to the approved privacy notice.
- The unique idempotency key is used to avoid duplicate records when a visitor retries the same submission.
*/

CREATE TABLE IF NOT EXISTS public.inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text,
  target_date date,
  description text NOT NULL,
  idempotency_key uuid NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON public.inquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit inquiries" ON public.inquiries;
CREATE POLICY "Public can submit inquiries"
ON public.inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Public cannot read inquiries" ON public.inquiries;
CREATE POLICY "Public cannot read inquiries"
ON public.inquiries FOR SELECT
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "Public cannot update inquiries" ON public.inquiries;
CREATE POLICY "Public cannot update inquiries"
ON public.inquiries FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete inquiries" ON public.inquiries;
CREATE POLICY "Public cannot delete inquiries"
ON public.inquiries FOR DELETE
TO anon, authenticated
USING (false);