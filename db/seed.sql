-- 시연용 값. 실제 가게, 작가, 작품이 아니다. 값은 시제품에서 옮겼다.
-- ponytail: 골목 점수 재료(crowd, quiet, dark)는 진단 지도 담당이 실제 자료로 채울 때까지 임시값.
insert into alleys (name, district, crowd, quiet, dark, source) values
  ('창동 골목 1', '도봉구', 0.8, 0.6, 0.7, '시연용 임시값');

insert into shops (id, name, role, minutes, stay, voucher, open, offered) values
  (1, '부동산 가', '대여', 0, 0,  false, false, true),
  (2, '세탁소 나', '대여', 0, 0,  false, false, true),
  (3, '수선집 다', '대여', 0, 0,  false, false, true),
  (4, '국숫집 가', '할인', 2, 20, true,  true,  false),
  (5, '카페 나',   '할인', 3, 30, false, true,  false),
  (6, '분식집 다', '할인', 4, 15, true,  true,  false);
update shops set alley = '창동 골목 1', discount = case id when 4 then '칼국수 1,000원 할인' when 5 then '음료 10% 할인' when 6 then '떡볶이 1,000원 할인' end;

insert into artworks (id, title, artist_name, image_url, verdict, description) values
  (1, '작품 1', '작가 1', '/art/art1.svg', 'pass', '{"ko":"어두운 언덕 위로 분홍 달이 뜨고 초록 물결이 골목으로 흘러옵니다.","en":"A pink moon rises over dark hills as a green wave flows toward the alley.","ja":"暗い丘に桃色の月が昇り、緑の波が路地へ流れてきます。","zh":"粉色的月亮在暗色山丘上升起，绿色的波浪流向小巷。"}'),
  (2, '작품 2', '작가 2', '/art/art2.svg', 'pass', '{"ko":"보랏빛 밤에 민트와 분홍 지붕 두 채가 나란히 서 있습니다.","en":"Two roofs, mint and pink, stand side by side in a violet night.","ja":"紫の夜に、ミントと桃色の屋根が二つ並んでいます。","zh":"紫色的夜里，薄荷色和粉色的两座屋顶并排而立。"}'),
  (3, '작품 3', '작가 3', '/art/art3.svg', 'pass', '{"ko":"붉은 벽 한가운데 하늘빛 둥근 창이 열려 있습니다.","en":"A sky-blue round window opens in the middle of a red wall.","ja":"赤い壁の真ん中に、空色の丸い窓が開いています。","zh":"红墙中央开着一扇天蓝色的圆窗。"}');

-- 면 10개: 셔터 1~7, 바닥 8~10. 3, 6, 9번은 주거지 옆이라 상한이 15 cd/㎡.
insert into surfaces (id, kind, alley, residential, shop_id, artwork_id, apl, reflectance, limit_cd, points)
select i,
  case when i <= 7 then '셔터' else '바닥' end, '창동 골목 1', i % 3 = 0, (i - 1) % 3 + 1,
  case when i <= 3 then i end, case i when 1 then 0.2713 when 2 then 0.4867 when 3 then 0.2157 else 0 end,
  case when i <= 7 then 0.45 else 0.2 end, case when i % 3 = 0 then 15 else 25 end,
  case when i <= 7 then '[{"x":150,"y":90},{"x":645,"y":120},{"x":650,"y":415},{"x":145,"y":440}]'::jsonb
       else '[{"x":300,"y":254},{"x":527,"y":254},{"x":713,"y":464},{"x":105,"y":464}]'::jsonb end
from generate_series(1, 10) i;

insert into control default values;

-- 계정과 가게 잇기. 대시보드에서 계정을 먼저 만든 뒤 실행한다. 계정이 없으면 아무 일도 하지 않는다.
update auth.users set raw_app_meta_data = raw_app_meta_data || jsonb_build_object('role',
  case when email like 'admin%' then 'admin' when email like 'shop%' then 'shop' else 'artist' end)
  where email like '%@lightonseoul.test';
update shops set owner_id = (select id from auth.users where email = 'shop' || shops.id || '@lightonseoul.test') where true;
