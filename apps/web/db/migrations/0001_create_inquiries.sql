BEGIN;

CREATE ROLE siemiran_inquiry_app LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE
  NOREPLICATION NOBYPASSRLS;
ALTER ROLE siemiran_inquiry_app SET log_statement = 'none';
ALTER ROLE siemiran_inquiry_app SET log_min_duration_statement = -1;
ALTER ROLE siemiran_inquiry_app SET log_min_error_statement = 'panic';
ALTER ROLE siemiran_inquiry_app SET log_error_verbosity = 'terse';
ALTER ROLE siemiran_inquiry_app SET log_parameter_max_length = 0;
ALTER ROLE siemiran_inquiry_app SET log_parameter_max_length_on_error = 0;

CREATE SCHEMA siemiran_inquiry;

CREATE TABLE siemiran_inquiry.inquiries (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  idempotency_key uuid NOT NULL UNIQUE,
  tracking_reference uuid NOT NULL UNIQUE,
  payload_hash text NOT NULL CHECK (payload_hash ~ '^[0-9a-f]{64}$'),
  product_id varchar(128) NOT NULL CHECK (btrim(product_id) <> ''),
  quantity integer NOT NULL CHECK (quantity >= 1),
  contact_name varchar(120) NOT NULL CHECK (btrim(contact_name) <> ''),
  contact_email varchar(254) NOT NULL CHECK (btrim(contact_email) <> ''),
  message varchar(2000),
  created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status text NOT NULL DEFAULT 'new' CHECK (status = 'new')
);

GRANT USAGE ON SCHEMA siemiran_inquiry TO siemiran_inquiry_app;
GRANT INSERT (
  idempotency_key, tracking_reference, payload_hash, product_id, quantity,
  contact_name, contact_email, message
) ON siemiran_inquiry.inquiries TO siemiran_inquiry_app;
GRANT SELECT (idempotency_key, tracking_reference, payload_hash)
  ON siemiran_inquiry.inquiries TO siemiran_inquiry_app;

COMMIT;
