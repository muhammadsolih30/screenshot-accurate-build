CREATE TABLE public.contact_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 name text NOT NULL,
 phone text NOT NULL,
 message text NOT NULL,
 rate_key text NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.contact_requests TO service_role;
ALTER TABLE public.contact_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX contact_requests_rate_idx ON public.contact_requests(rate_key, created_at);
CREATE OR REPLACE FUNCTION public.submit_contact_request(p_name text, p_phone text, p_message text, p_rate_key text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE receipt uuid;
BEGIN
 PERFORM pg_advisory_xact_lock(hashtextextended(p_rate_key, 0));
 IF (SELECT count(*) FROM public.contact_requests WHERE rate_key = p_rate_key AND created_at > now() - interval '10 minutes') >= 3 THEN
 RAISE EXCEPTION 'RATE_LIMIT';
 END IF;
 INSERT INTO public.contact_requests(name, phone, message, rate_key) VALUES (p_name, p_phone, p_message, p_rate_key) RETURNING id INTO receipt;
 RETURN receipt;
END;
$$;
REVOKE ALL ON FUNCTION public.submit_contact_request(text,text,text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_contact_request(text,text,text,text) TO service_role;