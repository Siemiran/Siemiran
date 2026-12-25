BEGIN;

CREATE ROLE siemiran_inquiry_lookup_owner NOLOGIN NOSUPERUSER NOCREATEDB
  NOCREATEROLE NOREPLICATION NOBYPASSRLS NOINHERIT;
CREATE ROLE siemiran_inquiry_lookup LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE
  NOREPLICATION NOBYPASSRLS NOINHERIT;

GRANT USAGE ON SCHEMA siemiran_inquiry
  TO siemiran_inquiry_lookup_owner, siemiran_inquiry_lookup;
GRANT SELECT (
  tracking_reference, product_id, quantity, contact_name, contact_email,
  message, created_at, status
) ON TABLE siemiran_inquiry.inquiries TO siemiran_inquiry_lookup_owner;

GRANT CREATE ON SCHEMA siemiran_inquiry TO siemiran_inquiry_lookup_owner;
GRANT siemiran_inquiry_lookup_owner TO CURRENT_USER WITH SET TRUE;
SET LOCAL ROLE siemiran_inquiry_lookup_owner;

CREATE FUNCTION siemiran_inquiry.lookup_by_tracking_reference(p_reference uuid)
RETURNS TABLE (
  tracking_reference uuid,
  product_id varchar,
  quantity integer,
  contact_name varchar,
  contact_email varchar,
  message varchar,
  created_at timestamptz,
  status text
)
LANGUAGE sql
STABLE
STRICT
SECURITY DEFINER
SET search_path = pg_catalog, pg_temp
AS $lookup$
  SELECT i.tracking_reference, i.product_id, i.quantity, i.contact_name,
         i.contact_email, i.message, i.created_at, i.status
  FROM siemiran_inquiry.inquiries AS i
  WHERE i.tracking_reference = $1;
$lookup$;

REVOKE EXECUTE ON FUNCTION siemiran_inquiry.lookup_by_tracking_reference(uuid)
  FROM PUBLIC;
GRANT EXECUTE ON FUNCTION siemiran_inquiry.lookup_by_tracking_reference(uuid)
  TO siemiran_inquiry_lookup;

RESET ROLE;
REVOKE siemiran_inquiry_lookup_owner FROM CURRENT_USER;
REVOKE CREATE ON SCHEMA siemiran_inquiry FROM siemiran_inquiry_lookup_owner;

COMMIT;
