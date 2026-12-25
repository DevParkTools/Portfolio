---
title: "탕탕메이플 - 메이플스토리 월드 서바이버 게임 (TangTang Maple)"
heading: "탕탕메이플 (TangTang Maple)"
description: "적을 밀쳐 연쇄 충돌을 일으키는 로그라이크 서바이버 탕탕메이플입니다. 47개 맵, 동료 32명, 스킬 진화를 소개합니다. 메이플스토리 월드 베타."
game: "탕탕메이플"
game_url: "https://maplestoryworlds.nexon.com/ko/play/7b2e9497886d4d94bd0f7a1d8610eccf/"
genre: "액션"
platform: "MapleStory Worlds"
image: "https://mod-file.dn.nexoncdn.co.kr/game/7b2e9497886d4d94bd0f7a1d8610eccf/20372001443086861_1798004813328_b5d75054-629a-4f2f-9f22-588669596d94.jpg"
last_modified_at: 2026-12-25
---

탕탕메이플은 적을 밀쳐 연쇄 충돌을 일으키는 로그라이크 서바이버 게임입니다. 메이플스토리 월드에서 베타로 운영하고 있습니다.

<div class="shots"><img src="https://mod-file.dn.nexoncdn.co.kr/game/7b2e9497886d4d94bd0f7a1d8610eccf/20372001443086861_1798004826884_2939c4af-b107-4f2b-b48b-b6197d151671.jpg" alt="탕탕메이플 게임 화면 1" loading="lazy" width="526" height="296"><img src="https://mod-file.dn.nexoncdn.co.kr/game/7b2e9497886d4d94bd0f7a1d8610eccf/20372001443086861_1798004830916_e4bb9655-cb8c-4a31-9481-1f94209116c4.jpg" alt="탕탕메이플 게임 화면 2" loading="lazy" width="526" height="296"><img src="https://mod-file.dn.nexoncdn.co.kr/game/7b2e9497886d4d94bd0f7a1d8610eccf/20372001443086861_1798004834943_c5a3aa43-bd3d-49c1-8032-149d4f1e8c1f.jpg" alt="탕탕메이플 게임 화면 3" loading="lazy" width="526" height="296"><img src="https://mod-file.dn.nexoncdn.co.kr/game/7b2e9497886d4d94bd0f7a1d8610eccf/20372001443086861_1798004838977_928593a7-54c3-4069-b224-0e4a2c90eae7.jpg" alt="탕탕메이플 게임 화면 4" loading="lazy" width="526" height="296"></div>

## 탕탕메이플 전투

- 맞은 적이 밀려나 다른 적과 부딪히며 연쇄 피해를 줍니다
- 콤보를 이어 갈수록 강해집니다
- 대시로 몬스터 무리를 뚫고 지나갑니다

## 한 판의 흐름

- 47개 맵 중 무작위로 이어지는 8개 맵을 돌파합니다
- 맵마다 2분 뒤 보스가 등장합니다
- 레벨업 때 스킬 3개 중 1개를 고르고, 스킬은 진화하거나 합쳐집니다
- 메이플 직업 캐릭터 32명 중 메인 1명과 서브 3명으로 팀을 짭니다

## 그 밖의 콘텐츠

챌린지 모드, 60층 무릉도장, 생존 랭킹, 120개 스테이지의 스토리, 월드 보스가 있습니다.

## 플레이하기

[탕탕메이플 바로 가기](https://maplestoryworlds.nexon.com/ko/play/7b2e9497886d4d94bd0f7a1d8610eccf/)

## 개발 이야기: 만들면서 부딪힌 것들

탕탕메이플은 메이플스토리 월드 Maker에서 AI 도구(Claude Code)를 함께 써서 만들었습니다. 수정하고, 새로고침하고, 플레이해서 로그를 확인하는 과정을 반복했습니다.

- 특정 무기가 한 번도 공격하지 않는 일이 있었습니다. 데이터 표의 설명에 들어간 쉼표 때문에 열이 밀린 것이었습니다
- 좁은 화면에서 창이 잘렸습니다. 팝업 애니메이션이 화면에 맞춘 배율을 1로 덮어쓰고 있었습니다
- 보스는 플레이어 키의 3배 이상이어야 보스처럼 보였습니다

화면에 보이지 않는 오류가 많아서, 확인용 로그를 넣고 한 번의 플레이에서 모아 보는 방식이 가장 도움이 됐습니다.

## 함께 보면 좋은 게임

- [푸드 어드벤처]({{ '/blog/2026/12/24/food-adventure/' | relative_url }})
- [던전 앞 잡화점]({{ '/blog/2026/12/24/dungeon-front-shop/' | relative_url }})
- [윈드체스]({{ '/blog/2026/12/24/windchess/' | relative_url }})

---

## English

### TangTang Maple

A chain-collision roguelike survivor game, currently in beta on MapleStory Worlds.

- Knocked-back enemies crash into others for chain damage
- Keep combos going to grow stronger, and dash through crowds
- Each run links 8 random maps out of 47, with a boss after 2 minutes on each
- Choose 1 of 3 skills on level up; skills evolve and merge
- Team up 1 main and 3 sub companions from 32 MapleStory job characters
- Challenge modes, a 60-floor Mu Lung Dojo, survival ranking, a 120-stage story and a world boss

#### Development notes

Built in MapleStory Worlds Maker together with an AI coding tool. One weapon never attacked because a comma in a data table shifted the columns, and popups were cut off on narrow screens because an animation reset the fitted scale to 1. Bosses only felt like bosses at three times the player's height or more.

[Play TangTang Maple](https://maplestoryworlds.nexon.com/ko/play/7b2e9497886d4d94bd0f7a1d8610eccf/)
