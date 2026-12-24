# 자연 지형 맵 에셋 프롬프트 (숲 · 산악 · 가을 · 설원 · 사막)

---

## 0. 이렇게 하시면 됩니다 (해결 방법)

**ChatGPT만으로는 3D 모델(GLB)을 제대로 만들지 못합니다.** 그래서 두 가지 도구를 나눠 씁니다.

| 만들 것 | 쓸 도구 | 받을 파일 |
|---|---|---|
| **하늘 · 바닥 무늬** (2D 그림) | ChatGPT 이미지 생성 | PNG 또는 JPG |
| **나무 · 통나무 · 바위** (3D 모델) | **Meshy**(meshy.ai) 또는 **Tripo**(tripo3d.ai) — 둘 다 무료로 시작 가능 | **GLB** |

**3D 모델 만드는 순서 (Meshy 기준)**
1. Meshy에 접속해 **Text to 3D**를 누릅니다.
2. 아래 표의 영어 프롬프트를 그대로 붙여 넣습니다.
3. 4개 후보 중 마음에 드는 것을 고르고 **Refine(텍스처 입히기)** 를 누릅니다.
4. **Download → GLB**로 받습니다.
5. 파일 이름을 **번호_이름.glb**(예: `N01_hollow_log.glb`)로 바꿔서 보내 주시면 됩니다.

**잘 안 나올 때**
- 텍스트로 모양이 이상하게 나오면: ChatGPT에 같은 프롬프트로 **그림을 먼저 만들고**, Meshy의 **Image to 3D**에 그 그림을 넣으세요. 훨씬 정확합니다.
- 구멍(통과하는 곳)이 막혀서 나오면: 프롬프트 끝에 `the hole goes completely through, you can see through it`를 한 번 더 붙이세요.

**모든 3D 프롬프트 끝에 이 문장을 붙여 주세요**
```
photorealistic, PBR materials, real-world scale, single object, centered, on flat ground, game-ready, low poly friendly, no background, no text
```

---

## 1. 통과용 자연물 (드론이 지나가는 게이트)

| 번호 | 이름 | 통과 크기 | 프롬프트 |
|---|---|---|---|
| N01 | 쓰러진 속 빈 썩은 통나무 | 구멍 지름 1.6m, 길이 7m | `A huge fallen hollow tree trunk lying on the forest floor, rotten and decayed, bark peeling off, moss and lichen on top, small mushrooms on the side, the inside is completely hollow like a tunnel, hole diameter 1.6 meters, length 7 meters, the hole goes completely through` |
| N02 | 바위에 걸친 쓰러진 고목 | 아래 틈 폭 3m, 높이 1.8m | `A giant old tree fallen diagonally, one end resting on a large boulder so the trunk forms a low arch 1.8 meters above the ground, broken branches, dry bark, moss` |
| N03 | 뿌리 뽑힌 고목 뿌리 터널 | 폭 2m, 높이 1.8m | `A massive uprooted ancient tree, thick exposed roots forming a natural tunnel opening 2 meters wide and 1.8 meters high, soil and stones stuck in the roots` |
| N04 | 바위 아치 | 폭 4m, 높이 3m | `A natural granite rock arch, weathered grey stone with cracks and lichen, small shrubs on top, opening 4 meters wide and 3 meters high` |
| N05 | 좁은 바위 틈 | 폭 2.5m, 높이 5m | `Two tall vertical granite cliff rocks standing close together with a narrow gap 2.5 meters wide between them, mossy, 6 meters tall` |
| N06 | 구멍 뚫린 고사목 | 구멍 지름 1.5m | `A dead standing tree trunk 6 meters tall with a large natural hole rotted through the trunk at 2 meters height, hole diameter 1.5 meters, see-through` |
| N07 | 붙어 자란 소나무 두 그루 | 틈 폭 2.5m | `Two tall Korean red pine trees growing close together with a 2.5 meter gap between the trunks, low branches removed, twisted reddish bark` |
| N08 | 휘어진 나무 아치 | 폭 3m, 높이 2.5m | `A young tree bent over into a natural arch, the top touching the ground on the other side, opening 3 meters wide and 2.5 meters high, green leaves` |
| N09 | 덩굴 터널 | 폭 2.5m, 높이 2.2m, 길이 8m | `A natural tunnel made of overgrown vines and bushes arching over a forest path, opening 2.5 meters wide and 2.2 meters high, 8 meters long, light at the end` |
| N10 | 계곡 위 통나무 다리 아래 | 아래 틈 폭 4m, 높이 2m | `An old wooden log bridge crossing a small rocky stream, the space under the bridge is 4 meters wide and 2 meters high` |
| N11 | 동굴 입구 → 출구 | 폭 3.5m, 높이 3m, 길이 15m | `A short natural rock cave passage with an entrance and exit on both sides, 3.5 meters wide, 3 meters high, 15 meters long, rough granite walls` |
| N12 | 폭포 옆 바위 틈 | 폭 3m, 높이 4m | `A small waterfall falling beside a rock gap 3 meters wide and 4 meters high, wet dark stones, mist` |
| N13 | 설원: 눈 덮인 쓰러진 통나무 | 구멍 지름 1.6m | `A fallen hollow log covered with thick snow on top, icicles hanging from the edge, the hollow inside is clear, hole diameter 1.6 meters, see-through` |
| N14 | 설원: 얼음 아치 | 폭 3.5m, 높이 3m | `A natural ice arch made of blue glacier ice and snow, opening 3.5 meters wide and 3 meters high, translucent` |
| N15 | 사막: 사암 아치 | 폭 5m, 높이 4m | `A red sandstone desert arch, wind-eroded layers, opening 5 meters wide and 4 meters high` |
| N16 | 사막: 말라 죽은 큰 나무 사이 | 틈 폭 3m | `Two large dead desert trees with twisted bare branches, 3 meters apart, dry cracked ground` |

---

## 2. 장식용 자연물 (맵을 채우는 것 — 통과 안 함)

**나무는 크기를 3MB 이하로 받아 주세요.** 여러 그루를 복제해서 숲을 만들기 때문입니다.

| 번호 | 이름 | 프롬프트 |
|---|---|---|
| D01 | 한국 소나무 | `A realistic Korean red pine tree, twisted trunk with reddish bark, umbrella shaped canopy, 14 meters tall` |
| D02 | 참나무(여름) | `A realistic oak tree with a full green summer canopy, 12 meters tall` |
| D03 | 단풍나무(가을) | `A maple tree with bright red and orange autumn leaves, some fallen leaves on the ground, 9 meters tall` |
| D04 | 은행나무(가을) | `A ginkgo tree with bright yellow autumn leaves, 11 meters tall` |
| D05 | 자작나무 | `A slender white birch tree with black marks on the bark, light green leaves, 10 meters tall` |
| D06 | 눈 덮인 전나무 | `A tall fir tree with heavy snow on every branch, 12 meters tall` |
| D07 | 잎 없는 겨울나무 | `A bare deciduous tree in winter with no leaves, a little snow on the branches, 9 meters tall` |
| D08 | 고사목(서 있는 죽은 나무) | `A dead grey tree with broken branches and no bark, 8 meters tall` |
| D09 | 덤불 | `A dense green shrub bush, 1.5 meters tall and 2 meters wide` |
| D10 | 고사리 무리 | `A cluster of forest ferns, 0.8 meters tall` |
| D11 | 이끼 낀 바위 | `A large mossy granite boulder, 3 meters wide` |
| D12 | 바위 무더기 | `A pile of grey rocks of different sizes, 4 meters wide` |
| D13 | 그루터기 | `An old cut tree stump with moss and small mushrooms, 0.6 meters tall` |
| D14 | 쓰러진 통나무(속 꽉 참) | `A fallen solid tree log with bark, 6 meters long, lying on the ground` |
| D15 | 갈대 | `A clump of tall reeds and pampas grass, 2 meters tall, autumn colors` |
| D16 | 선인장 | `A tall desert saguaro-like cactus, 4 meters tall` |
| D17 | 야자수 | `A desert date palm tree, 8 meters tall` |
| D18 | 사막 마른 덤불 | `A dry tumbleweed desert shrub, 1 meter` |
| D19 | 눈 덮인 바위 | `A granite boulder covered with snow on top, 2.5 meters wide` |
| D20 | 계곡 돌 | `Smooth rounded river stones, a cluster 3 meters wide, wet` |

---

## 3. 바닥 무늬 (ChatGPT 이미지로 만들기)

ChatGPT에 아래 문장을 넣고 **정사각형(1024×1024)** 으로 받아 주세요. 이어 붙여도 경계가 안 보이는 무늬여야 합니다.

| 번호 | 맵 | 프롬프트 |
|---|---|---|
| G01 | 숲 바닥 | `Seamless tileable texture, top-down view of a forest floor with fallen leaves, pine needles, moss and small twigs, photorealistic, even lighting, no shadows` |
| G02 | 산 풀밭 | `Seamless tileable texture, top-down mountain meadow grass with small rocks, photorealistic, even lighting` |
| G03 | 바위 지면 | `Seamless tileable texture, top-down grey granite rock surface with lichen and cracks, photorealistic, even lighting` |
| G04 | 가을 들판 | `Seamless tileable texture, top-down dry autumn grass with scattered red and yellow fallen leaves, photorealistic` |
| G05 | 눈 | `Seamless tileable texture, top-down fresh snow surface with soft footprints-free bumps, photorealistic, even lighting` |
| G06 | 사막 모래 | `Seamless tileable texture, top-down desert sand with fine wind ripples, photorealistic, even lighting` |
| G07 | 흙길 | `Seamless tileable texture, top-down dirt road with tire tracks and small stones, photorealistic` |
| G08 | 계곡 자갈 | `Seamless tileable texture, top-down riverbed gravel with wet pebbles, photorealistic` |

---

## 4. 하늘 (ChatGPT 이미지로 만들기)

**가로:세로 = 2:1** 비율로 받아 주세요(예: 2048×1024). 360도로 둘러싸는 하늘에 씁니다.

| 번호 | 맵 | 프롬프트 |
|---|---|---|
| S01 | 숲 | `360 degree equirectangular panorama, sky seen from a forest clearing, bright overcast, tree tops around the horizon, photorealistic` |
| S02 | 산악 아침 | `360 degree equirectangular panorama, Korean mountain ridges at sunrise, morning mist in the valleys, soft orange sky, photorealistic` |
| S03 | 가을 아침 | `360 degree equirectangular panorama, clear autumn morning sky over gentle hills with red and yellow trees, warm light, photorealistic` |
| S04 | 설원 흐림 | `360 degree equirectangular panorama, grey overcast winter sky, snowy hills and pine forests on the horizon, light snowfall, photorealistic` |
| S05 | 사막 한낮 | `360 degree equirectangular panorama, harsh midday desert sky, distant sand dunes and rock mesas, photorealistic` |

---

## 5. 맵별 분위기 (그림 한 장으로 방향 잡기)

새로 만들 맵의 **목표 그림**입니다. ChatGPT에 넣어 16:9로 받아 보내 주시면 그 느낌으로 맵을 맞추겠습니다.

| 맵 | 프롬프트 |
|---|---|
| **숲 · 수풀** | `A dense temperate forest, tall pines and oaks, sun rays through the canopy, a huge fallen hollow log on the forest floor, ferns and moss, a small FPV racing drone flying low between the trees, photorealistic, cinematic` |
| **산악 계곡** | `A narrow mountain valley in Korea, steep slopes with pine forest, a rocky stream, a natural stone arch, morning mist, an FPV drone flying through the arch, photorealistic` |
| **가을 들판** | `An autumn countryside in Korea, maple and ginkgo trees in red and yellow, round hay bales, a wooden fence, warm morning light, FPV racing gates in the field, photorealistic` |
| **설원** | `A snow covered forest in winter, heavy snow on fir trees, a snow covered fallen hollow log, an ice arch, light snowfall, soft grey light, photorealistic` |
| **사막** | `A desert canyon with red sandstone arches, sand dunes, dry dead trees, harsh sunlight, long shadows, photorealistic` |

---

## 6. 보내 주실 때

1. 3D 모델: **GLB**, 이름은 표의 번호로(`N01_hollow_log.glb`, `D03_maple.glb`).
2. 그림: PNG 또는 JPG, 이름은 `G01_forest_floor.png`, `S02_mountain_sky.jpg`처럼.
3. 한꺼번에 안 보내셔도 됩니다. **N01 통나무 하나만 먼저** 보내 주시면, 그걸로 3D 모델 불러오기 기능을 만들고 숲 코스에 넣어 보여 드리겠습니다.
