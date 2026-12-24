# 멋진 FPV 레이싱 드론 · 맵 분위기 · 에셋 프롬프트

## 만드는 순서
1. **ChatGPT**에 아래 프롬프트를 붙여넣어 그림을 만듭니다.
2. 마음에 드는 그림을 **Meshy** 또는 **Tripo**의 *Image to 3D*에 넣습니다.
3. **GLB**로 내려받아 번호 이름(`DR01.glb`)으로 저장합니다.

글만으로 3D를 만드는 것보다 그림을 먼저 만드는 쪽이 모양이 훨씬 잘 나옵니다.

---

## 1. FPV 드론 (아케이드 레이싱 머신처럼 멋지게)

### 공통 문장 — 드론 프롬프트 끝에 항상 붙이기
```
Original design FPV racing quadcopter styled like a high-end arcade racing machine: low, wide, aggressive stance, compact body, sculpted aerodynamic shell, sharp character lines, glossy car paint with metallic flakes, glowing LED accents. Real drone structure clearly visible: carbon fiber X frame, four large brushless motors, three-blade propellers, front camera, battery. Premium 3D game vehicle render, realistic materials. Full drone visible, three-quarter front view from slightly above, plain dark grey background, studio rim light, no text, no logo, no people.
```

| 번호 | 이름 | 프롬프트 (뒤에 공통 문장 붙이기) |
|---|---|---|
| DR01 | 레드 스피드 (제일 먼저) | `Glossy candy red racing drone, black carbon arms, silver trim, white LED headlights, small rear wing.` |
| DR02 | 블루 볼트 | `Electric blue and white racing drone, sharp wedge-shaped nose, cyan glowing lines along the arms.` |
| DR03 | 블랙 스텔스 | `Matte black angular racing drone, faceted panels, thin red glowing lines, hidden camera behind a dark visor.` |
| DR04 | 골드 챔피언 (상점 최고가) | `Polished gold and black champion racing drone, chrome motors, twin rear fins, warm golden glow.` |
| DR05 | 화이트 프로토 | `Pearl white futuristic prototype racing drone, smooth flowing shell, orange accents, light blue LED rings around the motors.` |
| DR06 | 옐로 터보 | `Bright yellow racing drone with black racing stripes, large side air intakes, exposed carbon frame.` |
| DR07 | 퍼플 네온 | `Deep metallic purple racing drone, pink and cyan neon underglow, translucent propellers.` |
| DR08 | 그린 머신 | `Metallic lime green racing drone, wide front bumper, black mesh grilles, glowing green motor rings.` |
| DR09 | 오프로드 | `Rugged off-road racing drone, orange armor panels, protective roll-cage bars, round front lamps.` |
| DR10 | 플레임 | `Black racing drone with a red-to-orange flame gradient on the shell, orange propellers, glowing rear lights.` |
| DR11 | 크롬 | `Liquid chrome racing drone, mirror-like shell, dark carbon arms, blue rim lights.` |
| DR12 | 가드형 (초보용) | `Sporty beginner racing drone with four sleek aerodynamic propeller guard rings, white and red, integrated LED strips.` |

### 색만 바꾸기 (경쟁할 때 구분용)
DR01 그림이 나온 대화에서 이어서 입력합니다.
```
Keep exactly the same drone, angle and lighting. Change only the shell and accent color to blue.
```
`blue` 자리에 `red`, `white`, `black`, `yellow`를 넣으면 5색이 됩니다.

### 3D 변환 설정
- 형식 GLB, 면 수 **20,000 이하**, PBR 텍스처 켜기
- **프로펠러가 없는 그림도 한 장** 만들어 주세요. 프로그램에서 프로펠러를 따로 붙여 돌립니다.
```
Same drone, same angle, but with all four propellers removed, motors visible.
```

---

## 2. 맵 전체 분위기 그림 (색감과 배치의 기준)

공통 문장:
```
Wide game environment concept art, photorealistic, clear open flight path between obstacles, drone view from 5 meters high, no people, no text, 16:9.
```

| 번호 | 맵 | 프롬프트 (뒤에 공통 문장 붙이기) |
|---|---|---|
| MP01 | 햇살 숲 | `Sunny Korean mountain forest in early morning, light rays through pine trees, mossy rocks, stream with a wooden bridge, hollow fallen log.` |
| MP02 | 가을 산 | `Korean mountain valley in peak autumn, red maple and yellow ginkgo trees, fallen leaves on a dirt trail, late afternoon golden light.` |
| MP03 | 눈 덮인 숲 | `Snowy fir forest after fresh snowfall, small wooden cabin with warm window light, frozen stream, soft blue shadows.` |
| MP04 | 동굴 계곡 | `Rocky canyon with a large cave entrance, natural stone arch, small waterfall, ferns and vines.` |
| MP05 | 폐도시 | `Abandoned city overgrown with ivy, cracked road, rusty bus and cars, empty concrete buildings, soft overcast light.` |
| MP06 | 야간 도심 | `Empty city construction site at night, scaffolding, stacked shipping containers, warm street lamps, wet road reflections.` |
| MP07 | 사막 | `Desert canyon with sandstone arches, old wooden water tower, dry bushes, bright sunset sky.` |
| MP08 | 군 훈련장 | `Outdoor training field, olive tents, parked utility trucks, camouflage nets, sandbag walls, dirt roads, surrounding green hills.` |

---

## 3. 통과용 · 장식용 에셋

공통 문장:
```
Single isolated game asset, photorealistic, realistic weathered materials, full object visible, three-quarter view, plain light grey background, soft even light, no text, no people.
```

| 번호 | 이름 | 프롬프트 (뒤에 공통 문장 붙이기) |
|---|---|---|
| AS01 | 속 빈 통나무 | `A huge fallen hollow log, open at both ends, wide clear round tunnel through the center, moss on top.` |
| AS02 | 뿌리 아치 | `A giant old tree whose exposed roots form a wide open arch at the base.` |
| AS03 | 바위 아치 | `A natural granite rock arch with a wide opening, moss and small ferns.` |
| AS04 | 동굴 입구 | `A rocky cave entrance with a wide dark opening, hanging vines.` |
| AS05 | 나무다리 | `An old wooden footbridge with open space underneath, rope railings.` |
| AS06 | 나무 오두막 | `A small old wooden cabin with a large open doorway and an open back window.` |
| AS07 | 낡은 버스 | `An old rusty bus with no windshield and no rear window, seats removed, clear path through the inside.` |
| AS08 | 폐승합차 | `An abandoned van with all side windows missing, rust and faded paint.` |
| AS09 | 대형 타이어 | `A giant mining truck tire standing upright, large open center.` |
| AS10 | 컨테이너 | `A shipping container with both ends open, faded blue paint, rust.` |
| AS11 | 군용 텐트 | `A large olive canvas tent with both ends open, ropes and wooden poles.` |
| AS12 | 위장망 전차 | `A parked old tank under a wide camouflage net held up by tall poles, open space between the net and the tank.` |
| AS13 | 비계 | `A two-story construction scaffold, steel pipes, wooden planks, open bays.` |
| AS14 | 정찰 트럭 | `A parked olive utility truck with an open cargo bed frame and no canvas cover.` |

나무·풀은 `TREE_GRASS_PROMPTS.md`에 따로 있습니다.

---

## 4. 먼저 만들면 좋은 순서
**DR01 → MP01 → AS01 → AS07 → DR02**

그림은 대화창에 바로 올리면 됩니다. GLB 파일은 GitHub `skydrill/assets/` 폴더에 올려 주세요.
