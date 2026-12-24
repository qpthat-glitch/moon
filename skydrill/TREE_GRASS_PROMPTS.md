# 나무 · 풀 에셋 프롬프트 (진짜처럼 보이게)

## 0. 진짜처럼 보이게 만드는 원리 — 먼저 읽어 주세요

실제 게임에서 풀과 나뭇잎은 3D로 하나하나 만들지 않습니다. **투명 배경 사진(PNG)을 얇은 판에 붙여 여러 장 겹치는 방식(알파 카드)**을 씁니다. 그래서 필요한 것은 아래 세 가지입니다.

| 종류 | 만드는 도구 | 결과물 | 쓰는 곳 |
|---|---|---|---|
| 풀 · 잎 · 꽃 사진 | **ChatGPT 이미지** | 투명 배경 PNG | 풀밭, 나뭇잎 덩어리 (가장 중요) |
| 나무껍질 · 땅 무늬 | **ChatGPT 이미지** | 이어 붙여도 티 안 나는 정사각형 JPG/PNG | 나무 줄기, 바닥 |
| 나무 모양 전체 | **Meshy / Tripo** (Text to 3D) | GLB 파일 | 가까이 보이는 큰 나무 |
| 먼 나무 사진 | **ChatGPT 이미지** | 투명 배경 PNG (나무 한 그루 정면) | 멀리 보이는 숲 (수천 그루를 가볍게) |

### ChatGPT 이미지 만들 때 꼭 붙일 말 (모든 프롬프트 끝에 붙여 주세요)
- 투명 배경이 필요한 것(1·2·5·6번):
  `transparent background, PNG with alpha, isolated, no ground, no shadow, even soft daylight, photorealistic, high detail, 2048x2048`
- 이어 붙이는 무늬(3·4번):
  `seamless tileable texture, flat even lighting, no shadows, no perspective, top-down orthographic, photorealistic, 2048x2048`

> ChatGPT가 투명 배경을 안 해 주면 **"배경을 완전히 투명하게 다시 만들어 줘"**라고 한 번 더 말하면 됩니다. 그래도 흰 배경이면 그대로 보내 주세요 — 제가 배경을 지워서 씁니다.

### Meshy / Tripo 3D 나무 만들 때 붙일 말
`game-ready low-poly realistic tree, under 30,000 triangles, leaves as separate alpha-textured cards, PBR textures, GLB, single tree, no ground base`

---

## 1. 풀 · 들꽃 (투명 배경 PNG — 가장 효과가 큼)

| 번호 | 이름 | 프롬프트 |
|---|---|---|
| GR01 | 짧은 풀 한 포기 | `A single clump of short green lawn grass, about 15 cm tall, dense blades, front view` |
| GR02 | 긴 풀 한 포기 | `A clump of tall wild green grass, 50 cm tall, thin long blades bending slightly, some blades yellowish at the tips, front view` |
| GR03 | 이삭 달린 들풀 | `A clump of wild meadow grass with seed heads, 60 cm tall, natural green and straw colors, front view` |
| GR04 | 마른 풀 | `A clump of dry autumn grass, straw yellow and light brown, 40 cm tall, front view` |
| GR05 | 잡초 섞인 풀 | `A mixed clump of grass, clover and small broadleaf weeds, 20 cm tall, front view` |
| GR06 | 토끼풀 무더기 | `A low patch of clover leaves with a few white clover flowers, 10 cm tall, front view` |
| GR07 | 노란 들꽃 | `A small clump of wild yellow flowers like dandelions and buttercups with green stems, 25 cm tall, front view` |
| GR08 | 흰·보라 들꽃 | `A small clump of Korean wildflowers, white daisies and small purple asters, 30 cm tall, front view` |
| GR09 | 갈대 · 억새 | `A clump of silver pampas grass (Korean eulalia) with feathery plumes, 1.5 meters tall, front view` |
| GR10 | 고사리 한 줄기 | `A single green fern frond and a small cluster of fern leaves, front view` |
| GR11 | 물가 풀 | `A clump of riverside sedge and rushes, dark green, 70 cm tall, front view` |
| GR12 | 눈 덮인 풀 | `A clump of dry grass with fresh snow on the tips, 30 cm tall, winter, front view` |
| GR13 | 군 훈련장 풀 | `A clump of rough trampled field grass mixed with dirt specks, 30 cm tall, front view` |
| GR14 | 풀 여러 포기 한 장(묶음) | `A sprite sheet of 8 different grass clumps arranged in a 4 by 2 grid, each isolated, short and tall wild grass, same lighting` |

> GR14처럼 **여러 포기를 한 장에** 받으면 제가 잘라서 섞어 쓰기 좋습니다. 풀은 3~5종만 있어도 훨씬 진짜 같아집니다. 꼭 필요한 것: **GR01 · GR02 · GR03 · GR05 · GR14**

---

## 2. 나뭇잎 · 가지 덩어리 (투명 배경 PNG — 3D 나무의 잎으로 씀)

| 번호 | 이름 | 프롬프트 |
|---|---|---|
| L01 | 소나무 가지 | `A Korean red pine branch with long dense green needles in clusters, 60 cm long, front view` |
| L02 | 전나무 가지 | `A fir tree branch with short flat dark green needles, layered, 60 cm long, front view` |
| L03 | 참나무 잎 덩어리 | `A dense cluster of green oak leaves on small twigs, summer, about 70 cm wide, front view` |
| L04 | 넓은잎 덩어리(일반) | `A dense cluster of broadleaf tree foliage, mixed light and dark green leaves on thin twigs, 80 cm wide, front view` |
| L05 | 단풍잎 덩어리 | `A cluster of maple leaves on twigs in bright red and orange autumn colors, 70 cm wide, front view` |
| L06 | 은행잎 덩어리 | `A cluster of ginkgo leaves on twigs in bright yellow autumn color, 70 cm wide, front view` |
| L07 | 자작나무 잎 | `A cluster of small light green birch leaves on thin drooping twigs, 70 cm wide, front view` |
| L08 | 잎 없는 잔가지 | `A bare winter tree branch with many fine twigs, no leaves, dark grey brown, 1 meter wide, front view` |
| L09 | 눈 쌓인 솔가지 | `A pine branch covered with fresh snow on top of the needles, 60 cm long, front view` |
| L10 | 덩굴 · 담쟁이 | `A hanging cluster of green ivy vines with leaves, 1 meter long, front view` |

> 꼭 필요한 것: **L01 · L04 · L05 · L08**

---

## 3. 나무껍질 (이어 붙이는 무늬)

| 번호 | 이름 | 프롬프트 |
|---|---|---|
| B01 | 소나무 껍질 | `Korean red pine tree bark, reddish brown flaky plates with dark cracks` |
| B02 | 참나무 껍질 | `Oak tree bark, deep vertical grey brown furrows` |
| B03 | 자작나무 껍질 | `White birch tree bark with black horizontal marks and peeling paper layers` |
| B04 | 이끼 낀 껍질 | `Old tree bark covered with green moss patches and lichen` |
| B05 | 죽은 나무 | `Weathered dead tree wood without bark, silver grey with cracks` |
| B06 | 통나무 단면 | `Cross-section of a cut tree log showing growth rings, cracks and bark edge, top view, round shape on transparent background` |
| B07 | 썩은 통나무 속 | `Inside of a hollow rotten log, soft decayed brown wood fibers and moss` |

> 꼭 필요한 것: **B01 · B02 · B04 · B07** (B07은 속 빈 통나무 게이트 안쪽에 씁니다)

---

## 4. 땅 무늬 (이어 붙이는 무늬 — 풀과 같이 깔면 진짜 같아짐)

| 번호 | 이름 | 프롬프트 |
|---|---|---|
| G11 | 풀 섞인 흙 | `Ground with short patchy grass and bare soil spots, small pebbles` |
| G12 | 낙엽 덮인 숲 바닥 | `Forest floor covered with fallen brown and orange leaves, twigs and moss` |
| G13 | 솔잎 깔린 바닥 | `Pine forest floor covered with brown fallen pine needles and small cones` |
| G14 | 짙은 풀밭 | `Dense green meadow grass seen from above, natural variation in color` |
| G15 | 물기 있는 진흙 | `Wet dark mud with puddles and tire tracks` |

---

## 5. 바닥에 흩뿌리는 작은 것 (투명 배경 PNG)

| 번호 | 이름 | 프롬프트 |
|---|---|---|
| S11 | 낙엽 몇 장 | `A few scattered fallen autumn leaves, oak and maple, top view` |
| S12 | 작은 돌 몇 개 | `A small group of grey pebbles and small rocks, top view` |
| S13 | 마른 잔가지 | `A few fallen dry twigs and small sticks, top view` |
| S14 | 버섯 무리 | `A small cluster of wild brown mushrooms, front view` |
| S15 | 솔방울 | `Two pine cones lying on the ground, front view` |

---

## 6. 먼 숲 · 먼 나무 사진 (투명 배경 PNG — 멀리 수천 그루를 가볍게)

| 번호 | 이름 | 프롬프트 |
|---|---|---|
| F01 | 소나무 한 그루 | `A full realistic Korean red pine tree, 12 meters tall, whole tree visible from roots to top, side view` |
| F02 | 참나무 한 그루 | `A full realistic summer oak tree with round green canopy, whole tree visible, side view` |
| F03 | 전나무 한 그루 | `A full tall conical fir tree, dark green, whole tree visible, side view` |
| F04 | 단풍나무 한 그루 | `A full maple tree in autumn with red and orange canopy, whole tree visible, side view` |
| F05 | 자작나무 한 그루 | `A full slender white birch tree with light green leaves, whole tree visible, side view` |
| F06 | 눈 덮인 전나무 | `A full fir tree covered with snow, whole tree visible, side view` |
| F07 | 겨울 잎 없는 나무 | `A full bare deciduous tree in winter, no leaves, whole tree visible, side view` |
| F08 | 숲 가장자리 띠 | `A wide strip of dense forest edge, many mixed pine and broadleaf trees side by side, horizontal panorama, transparent sky above` |

> F01~F03만 있어도 먼 숲이 확 달라집니다.

---

## 7. 3D 나무 (Meshy / Tripo — 가까이 보이는 큰 나무)

| 번호 | 이름 | 프롬프트 |
|---|---|---|
| T01 | 한국 소나무 | `A realistic Korean red pine tree, twisted reddish trunk, umbrella-shaped dark green canopy, 12 m tall` |
| T02 | 참나무 | `A realistic oak tree, thick trunk, full round green summer canopy, 12 m tall` |
| T03 | 전나무 | `A realistic tall conical fir tree, dense dark green layered branches, 14 m tall` |
| T04 | 단풍나무 | `A realistic maple tree with red and orange autumn canopy, 10 m tall` |
| T05 | 자작나무 | `A realistic slender white birch tree, light green small leaves, 11 m tall` |
| T06 | 뿌리 드러난 큰 나무 | `A huge old tree with exposed roots forming an arch at the base big enough for a small drone to fly through, 15 m tall` |
| T07 | 죽은 나무 | `A dead grey tree with broken branches and no leaves, 9 m tall` |
| T08 | 덤불 | `A dense realistic green shrub bush, 1.5 m tall, 2 m wide` |
| T09 | 어린 소나무 | `A young small pine tree, 3 m tall, dense needles` |

> Meshy·Tripo에서 받은 나무는 **잎이 덩어리 한 개로 붙어 나오면** 가짜처럼 보입니다. 그럴 때는 2번 잎 사진(L01·L04)을 같이 보내 주시면 제가 잎을 알파 카드로 바꿔 붙입니다.

---

## 8. 보내 주실 때

- **이름을 번호로**: `GR01.png`, `L04.png`, `B01.jpg`, `T01.glb` 처럼 위 번호를 그대로 파일 이름으로 써 주세요.
- 바탕화면 `시뮬` 폴더에 넣으셨으면 이 대화창에 **사진을 바로 올려 주시면** 됩니다 (제가 교관님 PC 폴더를 직접 열 수는 없습니다). GLB 파일은 GitHub 저장소 `skydrill/assets/` 폴더에 올려 주시면 됩니다.
- **먼저 보내 주시면 좋은 순서**: GR14(풀 묶음) → GR02 → L04 → L01 → B01 → B07 → F01 → F02
- 이 8개만 와도 숲·풀밭이 사진처럼 바뀝니다. 나머지는 천천히 보내 주세요.
