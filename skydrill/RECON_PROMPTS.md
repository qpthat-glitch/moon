# 정찰 드론 화면용 그림 프롬프트

정찰 드론은 위에서 비스듬히 내려다보므로, 나무는 **비스듬히 본 모습**과 **바로 위에서 본 모습** 두 장이 한 쌍입니다.

## 공통 문장 (모든 프롬프트 뒤에 붙이기)
```
Photorealistic, natural overcast daylight with no strong cast shadow, single object centered and fully visible with margin, transparent background PNG, no ground, no text, no watermark, 1024x1024.
```

## 1. 나무 · 수풀 (먼저)
| 번호 | 프롬프트 |
|---|---|
| T1 | A mature Korean red pine tree, full tree from trunk base to top, seen from a drone at about 30 degrees above horizontal |
| T2 | The same Korean red pine tree seen from directly above, irregular round crown, top-down view |
| T3 | A mature oak tree with dense green summer leaves, full tree, seen from a drone at about 30 degrees above horizontal |
| T4 | The same oak tree seen from directly above, dense leafy crown, top-down view |
| T5 | A tall narrow larch tree, full tree, seen from a drone at about 30 degrees above horizontal |
| T6 | A bare dead tree with grey branches, full tree, seen from a drone at about 30 degrees above horizontal |
| T7 | A wild shrub thicket with mixed grasses, seen from a drone at about 45 degrees above horizontal |

## 2. 바닥 (배경 투명 문장 대신: seamless tileable texture, top-down, even lighting, no objects, no text)
| 번호 | 프롬프트 |
|---|---|
| G1 | Wild hillside grass with patches of soil and small weeds |
| G2 | Forest floor with fallen leaves, pine needles and thin undergrowth |
| G3 | Dirt track soil with small stones and faint tire marks |

## 3. 위장막 (seamless tileable texture, top-down)
| 번호 | 프롬프트 |
|---|---|
| N1 | Woodland camouflage netting with cut fabric leaves in green and brown, dense, no gaps |

## 4. 건물 표면 (마을에 바로 입힐 수 있어 효과가 큽니다)
공통 문장 대신 이 문장을 붙이기:
```
Photorealistic, perfectly flat orthographic view, no perspective, even overcast lighting, no cast shadow, fills the whole frame, no text, no signs, no people, 1024x1024.
```
| 번호 | 프롬프트 |
|---|---|
| H1 | Front wall of a small rural Korean single-storey house, cream plaster, aluminium sliding windows, wooden door, slight weathering |
| H2 | Front wall of a two-storey Korean town house, red brick, white framed windows in a regular grid |
| H3 | Front wall of a three-storey Korean elementary school building, beige paint, long rows of windows |
| H4 | Corrugated metal warehouse wall, pale blue-grey, one large rolling shutter door, light rust |
| R1 | Korean rural house roof seen from directly above, dark grey ribbed tiles, seamless tileable texture |
| R2 | Weathered blue painted metal sheet roof seen from directly above, seamless tileable texture |
| R3 | Flat concrete rooftop with green waterproof paint seen from directly above, worn patches, seamless tileable texture |
| F1 | Rice paddy with rows of young green rice seen from directly above, seamless tileable texture |
| F2 | Ploughed brown vegetable field with straight ridges seen from directly above, seamless tileable texture |
| F3 | Worn asphalt rural road surface seen from directly above, fine cracks, no lane markings, seamless tileable texture |

## 5. 차량 · 전차 · 건물 — 3D 변환용 그림
네 방향(앞 · 뒤 · 옆 · 위)을 같은 기체로 만든 뒤 3D 변환 도구에서 GLB로 바꾸면 가장 좋습니다.
```
Vehicle reference sheet, four views of the same vehicle: front, rear, side, top. Orthographic, consistent proportions, plain light grey background, even lighting, photorealistic, no text, 16:9.
```
앞에 붙일 말: V1 `Parked olive drab military utility truck with canvas cover` · V2 `Parked olive drab 4x4 military jeep` · V3 `Parked main battle tank, woodland camouflage paint` · B1 `Small rural Korean concrete house with tiled roof`

## 먼저 만들 순서
T1 → T2 (소나무 한 쌍) → H1 → R1 (집 한 채) → T3 → T4 → G1 → F1
