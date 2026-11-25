alter table public.callback_requests
  drop constraint callback_requests_interest_check,
  add constraint callback_requests_interest_check
    check (interest in ('google', 'meta', 'website', 'social', 'production'));
