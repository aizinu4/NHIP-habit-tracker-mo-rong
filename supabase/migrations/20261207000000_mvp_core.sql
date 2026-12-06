-- Nhịp · MVP: hồ sơ, mảng sống, thói quen, check-in.
--
-- Nguyên tắc:
-- * Mỗi dòng thuộc về đúng một người dùng (user_id); Row Level Security chỉ cho
--   người dùng thấy và sửa dữ liệu của chính mình.
-- * Khoá ngoại ghép (id, user_id) bảo đảm thói quen chỉ gắn với mảng sống của cùng
--   người dùng, và check-in chỉ gắn với thói quen của cùng người dùng.
-- * Chu kỳ thói quen = period + target_per_period, nên "3 lần/tuần" hay "2 lần/tháng"
--   dùng chung bảng check_ins với thói quen hằng ngày.
-- * Cột date là ngày theo múi giờ của người dùng, do ứng dụng tính rồi gửi lên.

-- ---------------------------------------------------------------------------
-- Hàm dùng chung: tự cập nhật updated_at
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- profiles: bảng "users" trong kế hoạch, một dòng cho mỗi tài khoản Supabase Auth
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 60),
  timezone text not null default 'Asia/Ho_Chi_Minh',
  -- 1 = tuần bắt đầu từ Thứ 2, 0 = từ Chủ nhật
  week_start smallint not null default 1 check (week_start in (0, 1)),
  locale text not null default 'vi' check (locale in ('vi', 'en')),
  theme text not null default 'system' check (theme in ('light', 'dark', 'system')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- areas: mảng sống (Sức khỏe, Học tập, ...), mỗi mảng một màu pastel
-- ---------------------------------------------------------------------------
create table public.areas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  color text not null check (color in ('mint', 'sky', 'butter', 'lavender', 'peach')),
  icon text not null default 'sprout',
  sort_order integer not null default 0,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id)
);

create index areas_user_id_idx on public.areas (user_id, sort_order);

create trigger areas_set_updated_at
  before update on public.areas
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- habits: thói quen
-- ---------------------------------------------------------------------------
create table public.habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  area_id uuid,
  name text not null check (char_length(name) between 1 and 80),
  icon text not null default 'sprout',
  -- null = dùng màu của mảng sống
  color text check (color in ('mint', 'sky', 'butter', 'lavender', 'peach')),
  -- Chu kỳ: day / week / month, và số lần cần đạt trong mỗi chu kỳ
  period text not null default 'day' check (period in ('day', 'week', 'month')),
  target_per_period integer not null default 1,
  -- Chỉ cho thói quen theo ngày: các thứ cần làm (0 = Chủ nhật ... 6 = Thứ 7); null = mọi ngày
  days_of_week smallint[],
  -- Kiểu đo: có/không, đếm số, thời lượng (phút), thói quen cần bỏ
  measure text not null default 'check' check (measure in ('check', 'count', 'duration', 'avoid')),
  unit text check (char_length(unit) <= 20),
  -- Mục tiêu mỗi lần check-in cho count/duration (vd 8 ly, 30 phút)
  target_value numeric(10, 2) check (target_value > 0),
  -- Buổi hiển thị trên màn hình Hôm nay
  time_of_day text not null default 'anytime'
    check (time_of_day in ('morning', 'afternoon', 'evening', 'anytime')),
  start_date date not null default current_date,
  end_date date,
  sort_order integer not null default 0,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id),
  foreign key (area_id, user_id) references public.areas (id, user_id) on delete set null (area_id),
  check (
    target_per_period between 1 and case period when 'day' then 1 when 'week' then 7 else 31 end
  ),
  check (
    days_of_week is null
    or (
      period = 'day'
      and cardinality(days_of_week) between 1 and 7
      and days_of_week <@ array[0, 1, 2, 3, 4, 5, 6]::smallint[]
    )
  ),
  check (measure not in ('count', 'duration') or target_value is not null),
  check (end_date is null or end_date >= start_date)
);

create index habits_user_id_idx on public.habits (user_id, archived_at, sort_order);
create index habits_area_id_idx on public.habits (area_id);

create trigger habits_set_updated_at
  before update on public.habits
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- check_ins: mỗi thói quen tối đa 1 dòng mỗi ngày
-- ---------------------------------------------------------------------------
create table public.check_ins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid(),
  habit_id uuid not null,
  date date not null,
  -- check/avoid: 1 = đã làm; count/duration: số đếm hoặc số phút
  value numeric(10, 2) not null default 1 check (value >= 0),
  note text check (char_length(note) <= 500),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (habit_id, date),
  foreign key (habit_id, user_id) references public.habits (id, user_id) on delete cascade
);

create index check_ins_user_date_idx on public.check_ins (user_id, date);

create trigger check_ins_set_updated_at
  before update on public.check_ins
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.areas enable row level security;
alter table public.habits enable row level security;
alter table public.check_ins enable row level security;

-- Hồ sơ do trigger tạo, xoá theo tài khoản, nên người dùng chỉ xem và sửa.
create policy "profiles_select_own" on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id);

create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy "areas_all_own" on public.areas
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "habits_all_own" on public.habits
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "check_ins_all_own" on public.check_ins
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Khách chưa đăng nhập (anon) không cần chạm vào bảng nào.
revoke all on public.profiles, public.areas, public.habits, public.check_ins from anon;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.areas, public.habits, public.check_ins to authenticated;

-- ---------------------------------------------------------------------------
-- Tài khoản mới: tạo hồ sơ và 4 mảng sống mặc định
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    left(
      coalesce(
        nullif(new.raw_user_meta_data ->> 'full_name', ''),
        nullif(new.raw_user_meta_data ->> 'name', ''),
        split_part(coalesce(new.email, ''), '@', 1)
      ),
      60
    )
  );

  insert into public.areas (user_id, name, color, icon, sort_order)
  values
    (new.id, 'Sức khỏe', 'mint', 'heart-pulse', 0),
    (new.id, 'Học tập', 'sky', 'book-open', 1),
    (new.id, 'Tài chính', 'butter', 'wallet', 2),
    (new.id, 'Tinh thần', 'lavender', 'sparkles', 3);

  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
