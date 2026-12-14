-- Enable Supabase Cron first, then run as the migration owner.
select cron.schedule('wishmagic-retention','17 3 * * *','select public.wm_cleanup()');
