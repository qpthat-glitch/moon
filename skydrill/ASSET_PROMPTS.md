# 드론교육훈련 시뮬레이션 — 3D 에셋 · 맵 분위기 생성 프롬프트 모음

GPT(이미지) → Meshy / Tripo / Rodin 같은 **이미지·텍스트 → 3D 도구**에 넣어 **GLB 파일**로 받아 주시면 됩니다.
3D 도구는 영어 프롬프트를 더 잘 알아들어서 프롬프트는 영어로, 설명은 한글로 적었습니다.

---

## 0. 모든 에셋 공통 규칙 (파일을 받을 때 꼭 확인)

| 항목 | 기준 |
|---|---|
| 파일 형식 | **GLB** (텍스처가 파일 안에 포함된 glTF 바이너리) |
| 크기 | 한 개당 **10MB 이하** 권장 (나무·풀 같은 작은 것은 3MB 이하) |
| 폴리곤 | 큰 장비(전차·건물) 3만~6만 삼각형, 작은 소품 5천~1만5천 |
| 텍스처 | PBR(색·거칠기·금속·노멀), 2048px 이하 |
| 실제 크기 | 가능하면 **미터 단위 실제 크기**로 (못 맞추면 제가 맞춥니다) |
| 원점 | 바닥 가운데 (못 맞추면 제가 맞춥니다) |
| 통과 구멍 | **속이 진짜로 비어 있어야 함** — 3D 도구가 구멍을 막아 버리는 경우가 많습니다. 받은 뒤 구멍이 뚫려 있는지 꼭 확인해 주세요 |
| 라이선스 | 도구의 상업 이용 허용 요금제인지 확인 |
| 표식 | 실제 부대 마크·국방부 마크·실제 차량 번호판은 넣지 않기 |

**3D 도구에 공통으로 붙이면 좋은 꼬리말** (각 프롬프트 끝에 붙이세요)

```
photorealistic, PBR materials, real-world scale, single object, centered, standing on flat ground, clean topology, game-ready, no background, no text, no logos, no insignia
```

**구멍이 막히지 않게 할 때 추가하는 말**

```
the opening must be a real see-through hole, hollow interior, open on both ends, you can see the sky through it
```

---

## 1. 통과용 장애물 (게이트로 쓰는 에셋)

> 괄호 안 크기는 **드론이 지나갈 구멍 크기**입니다. 이보다 좁으면 통과가 너무 어렵습니다.

### 1-1. 자연물

**① 쓰러진 속 빈 썩은 통나무** (구멍 지름 1.4~1.8m, 길이 6~8m)
```
A huge fallen hollow tree trunk lying on the forest floor, rotten and decayed, bark peeling off, moss and lichen on top, mushrooms growing on the side, the inside is completely hollow like a tunnel, diameter 2.2 meters outside, 1.6 meters hollow inside, length 7 meters, both ends open, roots torn out at one end
```

**② 쓰러진 거대 고목 아래 통과** (나무 아래 틈 폭 3m, 높이 1.5m)
```
A giant old tree fallen diagonally, resting on a large boulder on one side so the trunk forms a low arch 1.8 meters above the ground, broken branches, dry bark, moss, leaf litter under it
```

**③ 고목 뿌리 터널** (구멍 폭 2m, 높이 1.6m)
```
A massive ancient uprooted tree with a tangle of thick exposed roots forming a natural tunnel opening, earth and stones stuck in the roots, gap 2 meters wide and 1.6 meters high in the middle
```

**④ 바위 아치** (구멍 폭 4m, 높이 3m)
```
A natural granite rock arch, weathered grey stone with cracks, small shrubs on top, the arch opening is 4 meters wide and 3 meters high
```

**⑤ 나무 두 그루 사이 (갈라진 나무)** (틈 폭 2.5m)
```
Two tall pine trees growing close together with a 2.5 meter gap between trunks, low branches trimmed, realistic bark
```

**⑥ 구멍 난 큰 고사목 (서 있는 나무 줄기 구멍)** (구멍 지름 1.5m)
```
A dead standing tree trunk 6 meters tall with a large natural hole rotted through the middle of the trunk at 2 meters height, hole diameter 1.5 meters, see-through, dry grey wood, woodpecker holes
```

### 1-2. 군 장비 (모두 가상의 일반형 디자인, 실제 부대 표식 없음)

**⑦ 전차 — 차체 아래 통과** (두 궤도 사이 폭 2.3m, 높이 1.5m)
```
A modern generic main battle tank, olive drab with woodland camouflage pattern, tracks and road wheels, turret with long gun, hatches, mud on the lower hull. The hull is raised high on its tracks so there is a clear tunnel under the hull between the two tracks, 2.3 meters wide and 1.5 meters high, open from front to back, length 7 meters
```

**⑧ 위장망을 덮은 전차 — 망 아래, 전차 하부 통과** (전차 하부 2.3×1.5m / 망과 땅 사이 옆 통로 폭 2m, 높이 2.2m)
```
A camouflaged tank position: a generic main battle tank parked under a large woodland camouflage net stretched over 4 wooden poles, the net is 4.5 meters high in the middle and drapes down to the ground on the left and right sides, the front and back are open so you can see under it, leaves and branches stuck in the net, the tank hull is raised with a clear 2.3 meter wide and 1.5 meter high gap under the hull between the tracks
```

**⑨ 장갑차 두 대 사이, 위장망 아래** (차량 사이 폭 3m, 높이 2.5m)
```
Two generic tracked armored personnel carriers parked side by side 3 meters apart, olive drab camouflage, a camouflage net stretched over both vehicles at 3.5 meters height on poles, the space between the two vehicles is open front to back
```

**⑩ 군 구급차 두 대 사이 의무 지원소** (차량 사이 폭 2.8m, 높이 2.4m)
```
A field medical aid station: two military box-body ambulances, olive drab, white square panel with a red cross on the sides, rear doors open, parked side by side 3 meters apart, an olive canvas awning stretched between their roofs at 3 meters height, stretchers and medical boxes on the ground beside them
```

**⑪ 군 구급차 단독 (뒷문 열림, 장식용)**
```
A military box-body ambulance truck, olive drab, white square with red cross on both sides, rear and roof, rear double doors open, interior with stretcher racks, blue and red beacon light on the cab roof
```

**⑫ 대형 막사 텐트 — 앞문으로 들어가 뒷문으로** (문 폭 2.6m, 높이 2.1m, 길이 9m)
```
A large military general purpose tent, olive drab canvas, 9 meters long, 5.4 meters wide, 3 meters high at the ridge, vertical side walls 1.7 meters, both end doors rolled up and open, door opening 2.6 meters wide and 2.1 meters high, you can see straight through the tent from one door to the other, folding cots and a hanging lamp inside along the side walls, wooden stakes and guy ropes
```

**⑬ 지휘소 벙커 — 통로 관통** (통로 폭 2.4m, 높이 2.2m, 길이 7m)
```
A field command post bunker built from stacked sandbags, flat roof of timber beams covered with sandbags, a straight corridor through the middle open at both ends, corridor 2.4 meters wide and 2.2 meters high, inside the corridor walls have map boards and radio equipment, a large camouflage net over the whole bunker on poles, two tall radio antenna masts beside it, a small diesel generator
```

**⑭ 지휘소 컨테이너 2동 사이** (사이 폭 3m, 높이 2.6m, 위에 위장망)
```
Two olive drab shipping-container style command post shelters with doors and air conditioners, placed parallel 3 meters apart, a camouflage net roof connecting them at 3.2 meters, cables on the ground, antenna mast
```

**⑮ 군용 트럭 적재함(덮개) 관통** (덮개 안 폭 2m, 높이 1.4m)
```
A generic military 5-ton cargo truck with olive canvas cover over the cargo bed, the canvas cover is open at both the rear and the front, and the cab is low and short so you can fly in through the rear of the cargo cover and out over the top of the cab, opening 2 meters wide and 1.4 meters high
```
> 3D 도구가 이 구조를 잘 못 만들면 아래 ⑯ 트레일러가 더 쉽습니다.

**⑯ 군용 화물 트레일러 덮개 관통** (덮개 안 폭 2m, 높이 1.5m)
```
A military two-axle cargo trailer with an olive canvas cover on metal hoops, unhitched and standing on its front support leg, the canvas cover is open at both ends like a tunnel, inner space 2 meters wide and 1.5 meters high
```

**⑰ 경계 초소(감시탑) — 다리 사이 통과** (다리 사이 폭 2.8m, 높이 3.6m)
```
A wooden military guard tower 7 meters tall, four thick wooden legs 3.4 meters apart with cross bracing only on the left and right sides, the front and back between the legs are open, a platform at 4.2 meters with a sandbag wall, small corrugated metal roof, a ladder on one side, a searchlight
```

**⑱ 훈련장 정문 (차단기 올라간 상태)** (통로 폭 4.2m, 높이 3.6m)
```
A military training area entrance gate: two walls of tan fabric gabion barriers (HESCO style) 2.2 meters high, a steel overhead beam at 4.2 meters with a blank sign board, a red and white boom barrier raised up, a small guard booth beside the gate
```

**⑲ 철조망 위 통과** (철조망 위 높이 1.8~3.8m, 폭 6m)
```
Three rolls of concertina razor wire stacked in a pyramid, 12 meters long, steel pickets, two tall steel posts 6.4 meters apart with a red and white bar across the top at 4 meters height
```

**⑳ 정비고(반원형 쉘터) 관통** (통로 폭 3m, 높이 3m)
```
A military semicircular corrugated metal maintenance shelter (quonset hut), 8.4 meters wide, 4.2 meters high, 12 meters long, both ends completely open, concrete floor, workbench, oil drums and a jeep parked along one inner wall, hanging work lamps
```

**㉑ 방호벽 지그재그 통로** (통로 폭 3m)
```
A zigzag entry lane made of tan HESCO-style fabric barrier walls 2.4 meters high, lane 3 meters wide with two 90 degree turns, sandbags at the corners
```

**㉒ 교량(베일리 다리) 아래** (다리 아래 폭 6m, 높이 3m)
```
A short military steel panel bridge (Bailey bridge style) over a dry ditch, steel truss sides, wooden deck, the space under the bridge is 6 meters wide and 3 meters high
```

**㉓ 폭파된 건물 벽 구멍** (구멍 폭 2.2m, 높이 2m)
```
A damaged concrete building wall with a large irregular breach hole blown through it, rebar sticking out, rubble pile at the base, hole about 2.2 meters wide and 2 meters high, see-through
```

**㉔ 배수 터널(콘크리트 관)** (지름 2m)
```
A large concrete drainage culvert pipe under a dirt road embankment, inner diameter 2 meters, length 10 meters, both ends open, some water stains and moss
```

### 1-3. 도심 · 공사장

**㉕ 짓다 만 철근콘크리트 건물** (층 사이 높이 3.4m, 기둥 간격 5m)
```
An unfinished reinforced concrete building skeleton, 3 floors, concrete slabs and columns only, no walls, rebar sticking out of the top columns, scaffolding on one side, columns 5 meters apart, floor height 3.6 meters
```

**㉖ 폐건물 창문 (들어가서 반대편 창으로)** (창문 1.4×1.2m)
```
An abandoned two-story brick house, broken windows with no glass, window openings 1.4 meters wide and 1.2 meters high aligned on the front and back walls so you can see through the house, peeling paint, debris inside
```

**㉗ 육교 아래** (아래 폭 8m, 높이 5m)
```
A concrete pedestrian overpass bridge with blue steel railings and stairs at both ends, span 22 meters, clearance 5 meters
```

**㉘ 버스(창문 열림)**
```
An old abandoned city bus with all side windows broken and open, window openings 1.4 meters wide, rusty, flat tires
```

### 1-4. 연습용 기본 게이트

**㉙ 레이싱 게이트 (사각)** (2m × 2m)
```
A drone racing gate, square inflatable-style frame 2 by 2 meters inside, padded orange and black, weighted base, LED strip around the inner edge
```

**㉚ 공중 링** (안지름 3.5m)
```
A floating ring target for drone training, inner diameter 3.5 meters, padded orange tube, held by a thin cable to a weighted base on the ground
```

---

## 2. 장식 에셋 (통과용 아님 — 맵을 채우는 소품)

| 번호 | 에셋 | 프롬프트 |
|---|---|---|
| ㉛ | 군용 지프 | `A generic military utility jeep, olive drab, soft top folded down, spare tire on the back, mud splashes` |
| ㉜ | 군용 트럭 | `A generic 5-ton military cargo truck, olive drab camouflage, canvas covered cargo bed, six wheels` |
| ㉝ | 장갑차 | `A generic tracked armored personnel carrier, olive drab woodland camouflage, rear ramp, roof hatches, machine gun mount` |
| ㉞ | 전차 (장식) | `A generic modern main battle tank parked, woodland camouflage, mud on tracks` |
| ㉟ | 군 구급차 | ⑪ 참고 |
| ㊱ | 소형 막사 텐트 | `A small two-person military field tent, olive canvas, pegs and ropes` |
| ㊲ | 모래주머니 진지 | `A U-shaped sandbag fighting position wall 1.2 meters high, burlap sandbags` |
| ㊳ | 방호벽 블록 | `A tan fabric gabion barrier block filled with sand, steel wire mesh frame, 1.1 by 1.1 by 2.2 meters` |
| ㊴ | 드럼통 묶음 | `A group of six olive and blue 200 liter steel fuel drums on a wooden pallet` |
| ㊵ | 발전기 | `A trailer-mounted military diesel generator, olive drab, cables` |
| ㊶ | 안테나 마스트 | `A tall telescopic military radio antenna mast with guy wires, 9 meters` |
| ㊷ | 헬기장 표지 | `A flat circular helipad marking on the ground, white H inside a circle, top-down texture, 14 meters` (텍스처 이미지) |
| ㊸ | 탄약 상자 | `Stack of olive green wooden military supply crates with stenciled numbers` |
| ㊹ | 위장망 | `A large woodland camouflage net with leaf garnish, draped over poles, transparent gaps` |
| ㊺ | 표지판 | `A military training area warning sign on a post, blank yellow board` |
| ㊻ | 가로등 · 투광등 | `A tall stadium floodlight tower with 8 lamp panels, steel lattice mast, 25 meters` |
| ㊼ | 건초더미 | `A round hay bale wrapped in twine, 1.5 meters diameter` |
| ㊽ | 나무 울타리 | `A rustic wooden rail fence segment 3 meters long` |
| ㊾ | 눈 덮인 소나무 | `A tall pine tree covered with heavy snow on the branches` |
| ㊿ | 단풍나무 | `A broadleaf maple tree with bright red and orange autumn leaves, some leaves on the ground` |
| 51 | 활엽수 | `A realistic summer oak tree, full green canopy, 12 meters tall` |
| 52 | 소나무 | `A realistic Korean red pine tree with reddish bark and twisted trunk, 14 meters tall` |
| 53 | 덤불 | `A low dense green shrub bush, 1.5 meters` |
| 54 | 바위 | `A large mossy granite boulder, 3 meters` |
| 55 | 야자수 | `A desert date palm tree, 8 meters` |
| 56 | 소형 항공기 | `A small single-engine high-wing light airplane parked, white with blue stripe, no registration markings` |
| 57 | 격납고 | `A large aircraft hangar with curved corrugated metal roof, big sliding doors half open` |
| 58 | 관제탑 | `A small airfield control tower, concrete base, glass cab on top, 15 meters` |
| 59 | 크레인 | `A yellow construction tower crane, 40 meters tall, long jib` |
| 60 | 컨테이너 | `A weathered olive green shipping container, doors open on both ends so you can see through it` |

---

## 3. 맵 전체 분위기 프롬프트

맵마다 **① 하늘(스카이박스) ② 바닥 텍스처 ③ 전체 분위기 참고 이미지** 세 가지입니다.

- 하늘: GPT로 **가로:세로 2:1 파노라마(equirectangular)** 이미지로 받아 주세요. 크기는 4096×2048 이상이면 좋습니다.
- 바닥: **이음새 없이 반복되는 정사각형(seamless tileable) 텍스처**로 받아 주세요. 크기는 2048×2048이면 됩니다.
- 분위기 이미지는 제가 색감·조명·소품 배치를 맞출 때 참고용으로 씁니다.

### 3-1. 군 전술 훈련장 (실전 ⑧ — 새로 만드는 맵)
- **하늘**: `360 degree equirectangular panorama sky, early morning, soft golden sunlight low on the horizon, thin haze, scattered stratocumulus clouds, distant low green mountains on the horizon, Korean countryside`
- **바닥**: `seamless tileable texture, top-down view of a muddy military training ground, packed brown dirt with tank track marks, tire ruts, small puddles, patches of trampled grass, gravel`
- **분위기**: `Wide aerial view of a military field training base in Korea at early morning, rows of olive drab tents, parked tanks and trucks under camouflage nets, sandbag positions, tan gabion barrier walls, wooden guard towers, dirt roads with tracks, distant forested hills, light morning mist, photorealistic`

### 3-2. 기본 훈련장 (교육 ①·⑧, 실전 ①)
- **하늘**: `360 degree equirectangular panorama, clear summer midday sky, bright blue with a few cumulus clouds, flat green fields to the horizon`
- **바닥**: `seamless tileable texture, top-down short mowed green grass field with slight color variation and a few dirt spots`
- **분위기**: `A wide open drone training field on a sunny summer day, short green grass, orange and black racing gates, military jeeps parked at the edge, sandbag walls, distant tree line, photorealistic`

### 3-3. 가을 들판 (교육 ②·⑤)
- **하늘**: `360 degree equirectangular panorama, autumn morning, warm golden sunlight, pale blue sky with wispy cirrus clouds, distant hills with red and orange foliage`
- **바닥**: `seamless tileable texture, top-down dry autumn grass field, golden and brown grass with scattered fallen red and orange maple leaves`
- **분위기**: `An autumn countryside field in Korea, maple trees with bright red and orange leaves, round hay bales, wooden fences, warm morning light, long shadows, photorealistic`

### 3-4. 설원 (교육 ③·⑨)
- **하늘**: `360 degree equirectangular panorama, overcast winter sky, soft grey clouds, light snowfall, snowy mountains and pine forests on the horizon`
- **바닥**: `seamless tileable texture, top-down fresh snow surface with soft drifts and footprints, slight blue shadows`
- **분위기**: `A snow covered training field in winter, pine trees heavy with snow, light snowfall, soft diffuse light, a few snow covered military jeeps, cold blue atmosphere, photorealistic`

### 3-5. 비행장 활주로 (교육 ④·⑦)
- **하늘**: `360 degree equirectangular panorama, clear afternoon sky, very high thin clouds, flat airfield horizon with distant hangars`
- **바닥 1 (잔디)**: `seamless tileable texture, top-down airfield grass, slightly dry, uniform`
- **바닥 2 (활주로)**: `seamless tileable texture, top-down old asphalt runway surface with tire rubber marks and small cracks`
- **분위기**: `A small airfield with a long asphalt runway, white runway markings, curved roof hangars, a small control tower, parked light airplanes, orange windsock, bright afternoon, photorealistic`

### 3-6. 야간 LED 경기장 (교육 ⑥·⑩)
- **하늘**: `360 degree equirectangular panorama, clear night sky with stars, dark blue gradient, faint city glow on the horizon`
- **바닥**: `seamless tileable texture, top-down artificial turf with mowing stripes, dark green, under stadium lights`
- **분위기**: `A drone racing arena at night, glowing neon LED gates in orange, cyan and magenta, stadium floodlight towers, empty grandstands, light reflections on the turf, cinematic, photorealistic`

### 3-7. 도심 시가지 (실전 ②)
- **하늘**: `360 degree equirectangular panorama, sunset over a city, orange and pink sky, silhouettes of high-rise buildings on the horizon`
- **바닥 1 (도로)**: `seamless tileable texture, top-down asphalt city road with worn white lane markings`
- **바닥 2 (보도)**: `seamless tileable texture, top-down grey concrete sidewalk tiles`
- **분위기**: `An empty Korean city street at sunset, apartment and office buildings, pedestrian overbridge, parked cars, street lamps turning on, warm orange light between buildings, photorealistic`

### 3-8. 폐건물 · 공사장 (실전 ③)
- **하늘**: `360 degree equirectangular panorama, hazy midday sky, dusty atmosphere, construction cranes on the horizon`
- **바닥**: `seamless tileable texture, top-down construction site ground, compacted brown dirt with gravel, concrete fragments, tire tracks`
- **분위기**: `An abandoned construction site, unfinished concrete building skeletons, yellow tower cranes, piles of rebar and concrete blocks, shipping containers, dust in the air, photorealistic`

### 3-9. 산악 계곡 (실전 ④)
- **하늘**: `360 degree equirectangular panorama, early morning in the mountains, mist in the valleys, layered mountain ridges fading into haze, soft sunlight`
- **바닥 1 (풀)**: `seamless tileable texture, top-down mountain meadow grass with small rocks`
- **바닥 2 (바위)**: `seamless tileable texture, top-down grey granite rock surface with lichen`
- **분위기**: `A narrow mountain valley in Korea with pine forests on steep slopes, a rocky stream bed, a natural stone arch, morning mist, photorealistic`

### 3-10. 숲 · 수풀 (실전 ⑤)
- **하늘**: `360 degree equirectangular panorama, sky seen from inside a forest clearing, bright overcast, tree canopy around the edges`
- **바닥**: `seamless tileable texture, top-down forest floor, fallen leaves, moss, twigs, small ferns, dark soil`
- **분위기**: `A dense temperate forest with tall trees, sun rays through the canopy, a huge fallen hollow log on the forest floor, ferns and moss, photorealistic`

### 3-11. 사막 (실전 ⑥)
- **하늘**: `360 degree equirectangular panorama, desert at midday, pale hot blue sky, heat haze on the horizon, distant sand dunes`
- **바닥**: `seamless tileable texture, top-down fine desert sand with wind ripples`
- **분위기**: `A desert training area with sand dunes, rock arches, palm trees at an oasis, sand colored military vehicles, harsh sunlight, photorealistic`

### 3-12. 공중 링 코스 (실전 ⑦)
- **하늘**: `360 degree equirectangular panorama, high altitude view above scattered cumulus clouds, bright blue sky, green farmland far below`
- **분위기**: `Floating orange training rings at different heights above green fields, held by thin cables to balloons, fluffy clouds, photorealistic`

---

## 5. 군용 에셋 추가 모음 (미군 스타일 차량·텐트·헬기·비행기)

> 모두 **세워 둔(주기된) 상태**의 일반형 디자인입니다. 실제 국가 표식, 부대 마크, 기체 번호는 넣지 않습니다.
> 프롬프트 끝에 0장의 **공통 꼬리말**을 붙여 주세요. 통과용은 **구멍 막힘 방지 문구**도 함께 붙여 주세요.

### 5-1. 통과용 (게이트로 쓰는 것)

| 번호 | 에셋 | 통과 위치 · 구멍 크기 | 프롬프트 |
|---|---|---|---|
| 61 | 대형 수송헬기 (탠덤 로터) | 뒤 화물 램프로 들어가 앞쪽 옆문으로 나가기 · 화물칸 폭 2.2m, 높이 1.9m | `A large generic tandem rotor heavy transport helicopter parked on the ground, olive drab, rear cargo ramp lowered and front crew door open, the cargo cabin is an empty tunnel 2.2 meters wide and 1.9 meters high from the ramp to the front, rotor blades stopped and drooping, no markings` |
| 62 | 중형 다목적 헬기 | 열린 양쪽 미닫이문으로 객실 가로 통과 · 문 폭 1.8m, 높이 1.4m | `A generic medium utility helicopter parked on a helipad, olive drab, both large side sliding doors fully open on the left and right so you can see straight through the cabin, cabin opening 1.8 meters wide and 1.4 meters high, rotor blades stopped, no markings` |
| 63 | 헬기 꼬리날개 아래 | 꼬리 붐 아래 · 폭 2.5m, 높이 1.6m | `A generic utility helicopter parked, long tail boom raised about 2 meters above the ground, the space under the tail boom is clear, rotor tied down, no markings` |
| 64 | 대형 수송기 (뒤 화물문 열림) | 뒤 램프로 들어가 화물칸 끝까지 → 앞 측면 출입문으로 나가기 · 화물칸 폭 3.5m, 높이 3m | `A large generic four-engine military cargo transport airplane parked on an airfield, grey, high wing, rear cargo ramp lowered and the side crew door at the front open, huge empty cargo hold 3.5 meters wide and 3 meters high, no markings` |
| 65 | 대형 수송기 날개 아래 | 날개 아래와 엔진 사이 · 폭 4m, 높이 2.5m | `A large generic military cargo airplane with high wings, parked, the space under the wing between the fuselage and the inner engine is clear, 4 meters wide and 2.5 meters high, no markings` |
| 66 | 전투기 2대 사이 · 날개 아래 | 주기된 전투기 2대 사이 · 폭 3m, 높이 2.5m | `Two generic modern twin-engine fighter jets parked side by side on an airfield apron with canopies open, grey camouflage, wheel chocks, a 3 meter gap between the wingtips, no markings` |
| 67 | 항공기 쉘터 (아치형 격납고) | 앞 대문으로 들어가 뒷문으로 · 폭 6m, 높이 4m | `A hardened aircraft shelter, concrete arch hangar covered with grass on top, front blast doors fully open and a rear exhaust door open, you can see straight through, inner opening 6 meters wide and 4 meters high` |
| 68 | 험비형 다목적 차량 2대 사이 위장망 | 차량 사이 · 폭 3m, 높이 2.4m | `Two generic wide four-door military utility vehicles (humvee style), desert tan, parked side by side 3 meters apart under a camouflage net on poles, no markings` |
| 69 | 지뢰방호 차량 (MRAP 형) 아래 | 높은 차체 아래 · 폭 1.6m, 높이 0.9m (상급) | `A generic tall mine-resistant armored vehicle with a high V-shaped hull and big wheels, tan color, the space under the hull between the axles is clear, no markings` |
| 70 | 대형 군용 텐트 (아치형 · 반원형) | 앞문 → 뒷문 · 폭 3m, 높이 2.4m | `A large modern military arch-frame shelter tent, tan colored fabric, 6 meters wide and 15 meters long, both end doors rolled up and open, see-through tunnel inside, cots and equipment boxes along the side walls` |
| 71 | 이동식 야전병원 텐트 연결 통로 | 텐트 3동을 잇는 연결 통로 · 폭 2.2m, 높이 2m | `A field hospital made of three connected military tents linked by fabric tunnels, white panels with red cross, both outer doors open so you can fly through all three tents in a straight line` |
| 72 | 야전 취사 텐트 | 옆면 걷어 올림 · 폭 3m, 높이 2.2m | `A military field kitchen tent with the side walls rolled up, long serving tables and cooking equipment along one side, the other side open, tan canvas` |
| 73 | 탄약·보급품 컨테이너 터널 | 양쪽 문 열린 컨테이너 3개 일렬 · 폭 2.2m, 높이 2.3m | `Three tan military shipping containers placed end to end with all doors open, forming a straight 18 meter tunnel, supply crates along the inner walls` |
| 74 | 부교(리본 브리지) 아래 | 다리 아래 수면 위 · 폭 5m, 높이 2m | `A military floating ribbon bridge across a small river, grey aluminum bays, the space under the bridge deck above the water is 2 meters high` |
| 75 | 전차 운반 트레일러 아래 | 트레일러 아래 · 폭 2m, 높이 0.9m (상급) | `A generic heavy equipment transporter truck with a long low trailer carrying a tank, tan, the trailer is raised so there is a gap under it, no markings` |
| 76 | 자주포 포신 아래 | 길게 뻗은 포신 아래 · 폭 3m, 높이 2m | `A generic tracked self-propelled artillery vehicle parked with its long barrel horizontal and pointing forward, the space under the barrel in front of the vehicle is clear, no markings` |
| 77 | 다연장 발사대 차량 발사관 아래 | 발사관 상자 아래 · 폭 2m, 높이 1.5m | `A generic tracked multiple launch rocket system vehicle parked with the launcher box raised at a low angle toward the rear, the gap under the raised launcher box is clear, no markings` |
| 78 | 방공 레이더 차량 사이 | 레이더 트레일러 2대 사이 · 폭 3m | `Two generic military radar trailers with folded antennas parked 3 meters apart, olive drab, cables on the ground, no markings` |
| 79 | 활주로 차단 그물(어레스팅 바리어) | 그물 아래 · 폭 8m, 높이 2m | `An aircraft arresting barrier net raised across the end of a runway on two stanchions, the bottom of the net 2 meters above the ground` |
| 80 | 격납고 지붕 위 환기구 | 지붕 위 큰 환기구 관통 · 지름 2m (상급) | `A large rooftop industrial ventilation duct on a hangar roof, round duct 2 meters in diameter open at both ends` |

### 5-2. 장식용 (맵을 채우는 것)

| 번호 | 에셋 | 프롬프트 |
|---|---|---|
| 81 | 험비형 다목적 차량 | `A generic wide four-door military utility vehicle, humvee style, desert tan, no markings` |
| 82 | 험비형 구급차 | `A generic military ambulance on a wide utility vehicle chassis, tan box body with white square and red cross, no unit markings` |
| 83 | 지뢰방호 차량 (MRAP 형) | `A generic mine-resistant ambush protected armored truck, tan, tall V hull, big tires, no markings` |
| 84 | 8륜 장갑차 | `A generic eight-wheeled armored personnel carrier, olive green, remote weapon station, no markings` |
| 85 | 궤도형 보병전투차 | `A generic tracked infantry fighting vehicle with a small turret, tan camouflage, no markings` |
| 86 | 중형 전술 트럭 | `A generic medium tactical cargo truck, tan, canvas cover, six wheels, no markings` |
| 87 | 대형 유조 트럭 | `A generic military fuel tanker truck, olive drab, no markings` |
| 88 | 구난 전차 | `A generic armored recovery vehicle with a crane boom folded on top, olive drab, no markings` |
| 89 | 지게차 (군용) | `A rough terrain military forklift, tan, big tires` |
| 90 | 아치형 대형 텐트 | ⑩70 참고 (문 닫힘) |
| 91 | 일반 막사 텐트 열 | `A row of five identical olive drab military general purpose tents with wooden pallet walkways in front` |
| 92 | 야전 샤워 텐트 | `A military field shower tent with water tanks and hoses, tan` |
| 93 | 위생 이동식 화장실 | `A row of three green portable toilets` |
| 94 | 물 탱크 트레일러 | `A military two-wheel water tank trailer, olive drab` |
| 95 | 대형 수송헬기 (장식) | `A large generic tandem rotor transport helicopter parked, rotor blades tied down, no markings` |
| 96 | 공격헬기 (장식) | `A generic tandem-seat attack helicopter parked on a helipad, rotor blades tied down, empty weapon pylons, no markings` |
| 97 | 정찰헬기 (장식) | `A small generic light observation helicopter parked, no markings` |
| 98 | 수송기 (장식) | `A generic four-engine turboprop military cargo airplane parked, grey, no markings` |
| 99 | 전투기 (장식) | `A generic modern single-engine fighter jet parked with canopy open and a boarding ladder, grey, no markings` |
| 100 | 고정익 정찰 무인기 (장식) | `A generic medium-size fixed-wing reconnaissance drone parked on the ground next to a launch trailer, grey, no markings` |
| 101 | 헬기 착륙장 조명 | `Helipad edge lights, small green and yellow ground lights in a circle` |
| 102 | 항공기 견인차 | `A small low airport aircraft tow tractor, yellow` |
| 103 | 항공 유도 표지판 | `Airfield taxiway sign, black and yellow, on a low frame` |
| 104 | 연료 블래더 | `A large flexible fuel bladder tank lying on the ground inside a sandbag berm, black rubber` |
| 105 | 위성 안테나 트레일러 | `A military satellite communication dish on a small trailer, tan` |
| 106 | 경계 철조망 펜스 | `A tall chain-link security fence with razor wire on top, 3 meters, 10 meter segment` |
| 107 | 차량 정비 텐트 | `A large open-sided vehicle maintenance tent with a truck being repaired inside, tool boxes` |
| 108 | 이동식 투광등 | `A towable light tower trailer with four floodlights on a raised mast, yellow` |
| 109 | 방탄 경계초소 (콘크리트) | `A small concrete guard post bunker with a narrow firing slit window and sandbags on the roof` |
| 110 | 바리케이드 · 체코식 고슴도치 | `Steel anti-vehicle hedgehog obstacles made of welded I-beams, rusty, group of four` |

### 5-3. 이 에셋들로 만들 수 있는 코스 예시

- **비행장 기지 코스**: 기지 정문 → 주기 전투기 2대 사이 → 수송기 날개 아래 → 수송기 화물칸 관통 → 항공기 쉘터 관통 → 헬기장 중형 헬기 객실 가로 통과 → 수송헬기 화물칸 → 결승
- **야전 숙영지 코스**: 아치형 텐트 관통 → 야전병원 연결 통로 → 취사 텐트 옆 → 컨테이너 터널 → 위장망 아래 험비 사이 → 결승
- **기갑 주기장 코스**: 위장망 전차 하부 → 자주포 포신 아래 → 다연장 발사관 아래 → 구난 전차 크레인 옆 → 전차 운반 트레일러 아래 → 결승

---

## 4. 받은 파일 보내 주실 때

1. 파일 이름은 **번호_이름.glb**로 해 주세요 (예: `01_hollow_log.glb`, `08_tank_camo_net.glb`).
2. 하늘·바닥 이미지는 **맵이름_sky.jpg**, **맵이름_ground.jpg**로 해 주세요 (예: `base_sky.jpg`, `base_ground.jpg`).
3. 대화창에 올려 주시면, 제가 크기·방향·통과 구멍·충돌 판정을 맞춰서 넣겠습니다.
4. 한 번에 다 주지 않으셔도 됩니다. 받는 대로 하나씩 교체하겠습니다. 받기 전까지는 지금 제가 만든 모델이 그대로 쓰입니다.
