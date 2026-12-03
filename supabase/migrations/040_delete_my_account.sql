-- Let a signed-in member delete their own CILMI account from inside the app
-- (App Store guideline 5.1.1(v)).
--
-- auth.users is shared with other apps in this Supabase project, so we do NOT
-- delete the auth user here. Instead we remove everything this app holds about
-- the login, as described on docs/data-deletion.html:
--   * unlink the login from the family-tree profile (the tree entry stays as a
--     family record, like the ON DELETE SET NULL rule in migration 014)
--   * clear phone, email, profile photo link, occupation and city
--   * drop the member back to family_member and delete their claim requests
-- Contribution and treasury records stay for the family's accounts.

CREATE OR REPLACE FUNCTION reer_sh_yoonis.delete_my_account()
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = reer_sh_yoonis
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_profile_id UUID;
  v_role reer_sh_yoonis.user_role;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'not_signed_in';
  END IF;

  SELECT id, role INTO v_profile_id, v_role
  FROM reer_sh_yoonis.profiles
  WHERE auth_user_id = v_uid;

  -- Never leave the family without a super admin.
  IF v_role = 'super_admin' AND NOT EXISTS (
    SELECT 1 FROM reer_sh_yoonis.profiles
    WHERE role = 'super_admin'
      AND auth_user_id IS NOT NULL
      AND id <> v_profile_id
  ) THEN
    RAISE EXCEPTION 'last_super_admin';
  END IF;

  DELETE FROM reer_sh_yoonis.profile_claim_requests
  WHERE auth_user_id = v_uid;

  IF v_profile_id IS NOT NULL THEN
    UPDATE reer_sh_yoonis.profiles
    SET auth_user_id = NULL,
        phone_number = NULL,
        email = NULL,
        avatar_url = NULL,
        occupation = NULL,
        city = NULL,
        role = 'family_member'
    WHERE id = v_profile_id;
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION reer_sh_yoonis.delete_my_account() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION reer_sh_yoonis.delete_my_account() TO authenticated;

NOTIFY pgrst, 'reload config';
