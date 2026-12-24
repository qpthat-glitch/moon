# 통과용 · 현실 에셋 프롬프트 (나무 · 바위 · 썩은 통나무 · 오래된 집 · 폐차 · 거대한 타이어)

## 만드는 순서
1. ChatGPT에 **해당 프롬프트 + 공통 문장**을 붙여넣어 그림을 만듭니다.
2. Meshy 또는 Tripo의 *Image to 3D*에 그림을 넣습니다.
3. GLB로 받습니다. (PBR 텍스처 켜기 · 면 수는 표의 숫자 이하)
4. 파일 이름은 번호로 저장합니다. (예: `LG01.glb`)

### 공통 문장 — 모든 프롬프트 끝에 붙이기
```
Photorealistic single game asset, real-world weathered materials, natural irregular shape, high detail surface, full object visible and centered, three-quarter view, plain light grey background, soft even overcast light, no people, no text, no logo.
```

### 통과용에만 더 붙이기 (★ 표시)
```
The opening is completely clear and unobstructed, you can see straight through to the other side, wide enough for a small drone to fly through.
```

> **구멍이 막혀 나오면:** Image to 3D는 뒤쪽을 추측해서 만들기 때문에 구멍을 막는 경우가 있습니다. 그럴 때는 **정면에서 구멍이 뚫려 보이는 그림**으로 다시 만들어 주세요. 그래도 막히면 그대로 보내 주세요. 제가 뚫겠습니다.

---

## 1. 썩은 통나무 ★ (가운데가 텅 빈 통과용)
목표 크기: 길이 9m · 구멍 지름 3.5m · 25,000면 이하

| 번호 | 이름 | 프롬프트 |
|---|---|---|
| LG01 | 기본 (제일 먼저) | `A gigantic fallen rotten tree log lying on its side, completely hollow through its whole length, thick cracked bark, soft decayed brown wood inside, patches of green moss on top, small shelf mushrooms.` |
| LG02 | 이끼 통나무 | `A gigantic hollow fallen log almost fully covered with thick green moss and small ferns, dark hollow interior open at both ends.` |
| LG03 | 옆이 터진 통나무 | `A gigantic hollow fallen log with a large broken hole in the side of the trunk, jagged splintered wood edges, open at both ends.` |
| LG04 | 불탄 통나무 | `A gigantic hollow fallen log with charred black burnt bark, ash grey cracks, open at both ends.` |
| LG05 | 눈 덮인 통나무 | `A gigantic hollow fallen log with fresh snow on top and icicles at the opening, open at both ends.` |
| LG06 | 뿌리 달린 통나무 | `A gigantic uprooted fallen tree with a wide root plate at one end and a hollow trunk open through the center.` |

## 2. 나무
목표 크기: 높이 10~16m · 30,000면 이하. 잎·껍질·풀 사진은 `TREE_GRASS_PROMPTS.md`에 있습니다.

| 번호 | 이름 | 프롬프트 |
|---|---|---|
| TR01 | 소나무 | `A mature Korean red pine tree, slightly twisted reddish trunk, uneven layered canopy with visible gaps between branches.` |
| TR02 | 참나무 | `A mature oak tree, thick furrowed trunk, wide uneven green canopy with visible branches.` |
| TR03 | 전나무 | `A tall fir tree with drooping layered branches, a few bare broken lower branches.` |
| TR04 | 두 갈래 나무 ★ | `A huge old tree whose trunk splits into two thick trunks near the ground, forming a wide V-shaped gap.` |
| TR05 | 뿌리 아치 나무 ★ | `A giant ancient tree standing on tall exposed roots that form a wide natural archway under the trunk.` |
| TR06 | 구멍 난 고목 ★ | `A giant ancient living tree with a large natural tunnel through the base of the trunk.` |
| TR07 | 고사목 | `A tall dead tree, silver grey bare wood, broken top, a few jagged branches.` |

## 3. 바위
목표 크기: 표 안 숫자 · 15,000면 이하

| 번호 | 이름 | 프롬프트 |
|---|---|---|
| RK01 | 큰 화강암 (4m) | `A large weathered granite boulder, rough grainy surface, cracks, patches of lichen and moss.` |
| RK02 | 바위 무더기 (5m) | `A natural pile of five granite boulders of different sizes, moss in the gaps, small ferns.` |
| RK03 | 납작 바위 (3m) | `A flat layered sedimentary rock with stacked horizontal layers and broken edges.` |
| RK04 | 바위 아치 ★ (구멍 폭 4.5m) | `A natural rock arch, massive rough stone, wide opening in the middle, moss on top.` |
| RK05 | 갈라진 바위 ★ (틈 폭 4.5m) | `One enormous boulder split cleanly into two halves with a wide straight gap between them, moss on the edges.` |
| RK06 | 동굴 입구 ★ (구멍 폭 4m) | `A rocky cliff face with a wide natural cave tunnel opening, hanging vines and roots around the entrance.` |

## 4. 오래된 집
목표 크기: 폭 7m · 문 폭 2m · 40,000면 이하

| 번호 | 이름 | 프롬프트 |
|---|---|---|
| HS01 | 통나무 오두막 ★ | `An abandoned old log cabin, weathered grey wood, sagging mossy shingle roof, wide open doorway with no door, and an open window on the opposite wall.` |
| HS02 | 시골 폐가 ★ | `An abandoned old Korean countryside house, faded clay walls with cracks, worn dark roof tiles with weeds, wide open sliding door frames on both sides.` |
| HS03 | 벽돌 폐가 ★ | `An abandoned small red brick house, collapsed part of the roof, empty window frames without glass, ivy on the walls, open doorway.` |
| HS04 | 낡은 헛간 ★ | `An old wooden barn with both large front and back doors open, faded red planks, gaps between the boards, rusty metal roof.` |
| HS05 | 낡은 저택 (장식) | `An abandoned two-story mansion, broken windows, peeling white paint, overgrown vines, foggy mood.` |

## 5. 버려진 자동차
목표 크기: 실제 크기 · 25,000면 이하. 실제 상표가 보이지 않게 해 주세요.

| 번호 | 이름 | 프롬프트 |
|---|---|---|
| CR01 | 녹슨 승용차 (장식) | `An abandoned generic 1980s sedan, heavy rust, faded paint, missing hood, broken windows, flat tires, weeds growing through it.` |
| CR02 | 녹슨 픽업트럭 (장식) | `An abandoned generic old pickup truck, rusted through, one door missing, moss on the cargo bed.` |
| CR03 | 승합차 ★ (창 폭 2.2m) | `An abandoned generic van seen from the side, all side windows missing on both sides, seats removed, see-through from one side to the other, rust.` |
| CR04 | 버스 ★ (앞유리 폭 2m) | `An abandoned generic city bus, windshield and rear window completely missing, empty interior with seats removed, rust streaks, faded stripe.` |
| CR05 | 뒤집힌 차 (장식) | `An abandoned generic car lying upside down on its roof, rusted underbody, missing wheels.` |
| CR06 | 화물트럭 ★ (짐칸 폭 2.4m) | `An abandoned generic box truck with both the front and rear walls of the cargo box open, forming a tunnel, rust and dents.` |

## 6. 거대한 타이어
목표 크기: 바깥 지름 5.6m · 구멍 지름 2.6m · 15,000면 이하

| 번호 | 이름 | 프롬프트 |
|---|---|---|
| TY01 | 세워 둔 타이어 ★ | `One giant mining truck tire standing upright, half-worn deep chunky tread, dusty cracked black rubber, large empty center hole, front view.` |
| TY02 | 반쯤 묻힌 타이어 ★ | `One giant mining truck tire standing upright and partly buried in dirt, moss and grass around the base, large empty center hole.` |
| TY03 | 타이어 터널 ★ | `Three giant mining truck tires standing upright in a row, forming a tunnel through their aligned center holes.` |
| TY04 | 폐타이어 더미 (장식) | `A messy pile of old worn car tires, dusty, dry leaves inside.` |

## 7. 그 밖의 통과물

| 번호 | 이름 | 프롬프트 |
|---|---|---|
| ET01 | 콘크리트 배수관 ★ | `A huge concrete drainage pipe lying on the ground, open at both ends, water stains, chipped edges, moss.` |
| ET02 | 무너진 벽 구멍 ★ | `A ruined concrete wall with a large blasted-out round hole in the middle, exposed bent rebar at the edges kept away from the opening.` |
| ET03 | 돌다리 ★ | `An old mossy stone arch bridge with one wide arch opening underneath.` |
| ET04 | 녹슨 철골 문 ★ | `A rusty industrial steel frame gateway, thick riveted beams, open rectangular passage.` |
| ET05 | 나무 물레방아집 (장식) | `An old wooden watermill house with a large broken wheel, mossy stone base.` |
| ET06 | 부서진 비행기 동체 ★ | `A section of an old abandoned airplane fuselage lying on the ground, hollow tube open at both ends, torn aluminum skin, no markings.` |

---

## 8. 먼저 만들면 좋은 순서
**LG01 → TY01 → HS01 → CR04 → RK05 → TR01**

보내는 방법: 그림은 대화창에 바로 올리고, GLB는 GitHub `skydrill/assets/` 폴더에 올려 주세요.
