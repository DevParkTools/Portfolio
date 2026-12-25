---
title: "윈드체스 - 안드로이드 보드게임 (Wind Chess)"
heading: "윈드체스 (Wind Chess)"
description: "픽셀아트 캐릭터 블록으로 겨루는 전략 보드게임 윈드체스입니다. PVP 대결, 유물과 별 3개 목표가 있는 모험 모드, 스토리를 소개합니다."
game: "윈드체스"
game_url: "https://play.google.com/store/apps/details?id=com.bluebook.windchess"
genre: "보드·카드"
platform: "Android"
image: "https://play-lh.googleusercontent.com/pcsb/AEecphZOwLoyLAYidYPjrDx4eSZHVfwkwvsSMrs4jlWikFD9Jw7Db9fpak1i0jtBveo14KGdUX3zOAV_BLIB1VDJ_ga_1K_T_A=w526"
last_modified_at: 2026-12-25
---

윈드체스는 픽셀아트 캐릭터 블록으로 즐기는 액션 모바일 보드게임입니다. 매 판 달라지는 패턴을 읽고, 내가 고른 빌드로 돌파합니다.

<div class="shots"><img src="https://play-lh.googleusercontent.com/pcsb/AEecphZ4Su441oRTPYhXB73oJ84VqgFS1oQDAzmji3eNEox5w4_xU84k4u2OkCKQi6S4i2CZDzwG3pNIEvC9a8Oq2Fi9cuR0HoM=w526-h296" alt="윈드체스 게임 화면 1" loading="lazy" width="526" height="296"><img src="https://play-lh.googleusercontent.com/pcsb/AEecphZtmp7NZxRtOFgIfc1ay9JiXXrAwzlg9KbqkEUcYzyptOdZtXDQQXhGKPTqB3UN4hy92K_GAsnUoervcVCeyMF4gs2XhSse=w526-h296" alt="윈드체스 게임 화면 2" loading="lazy" width="526" height="296"><img src="https://play-lh.googleusercontent.com/pcsb/AEecphZCePkcZWcu2N9bjhiFgzpdtx0fkRKH-KtXV7-rvVDji0L2fm6HcxX8ePq4kfGXJoMW_yNwqwenM8kOj_gdU04C7XFOcFm-=w526-h296" alt="윈드체스 게임 화면 3" loading="lazy" width="526" height="296"><img src="https://play-lh.googleusercontent.com/pcsb/AEecphYMaFQY3I7Rk-1kU8Llf-5DIzMuHGr0ZbyRMn_eAAKvvbn3C_RO8H4bHkwbHT3_2O792NzLvcLqF5sqRe8X3bjhAe3kFKs=w526-h296" alt="윈드체스 게임 화면 4" loading="lazy" width="526" height="296"></div>

## 윈드체스는 어떤 게임인가요

- 캐릭터 블록의 조합과 타이밍에 따라 플레이 방식이 달라집니다
- 다른 플레이어와 겨루는 PVP가 있습니다
- 팀을 이끌고 성장하며 인연을 쌓는 스토리가 있습니다

## 최근 업데이트

- 튜토리얼 퀘스트를 따라가면 기능이 순서대로 열립니다
- 대전 속도가 빨라지고 진행이 짧아졌습니다
- 유물과 별 3개 목표가 있는 모험 모드를 더했습니다
- 주간·특별·시즌 이벤트를 추가했습니다

## 처음 시작하는 분께

튜토리얼 퀘스트를 먼저 따라간 뒤, 모험 모드에서 별 3개를 노리며 블록 조합을 익히고 PVP에 도전하는 순서를 권합니다.

## 플레이하기

구글 플레이에서 설치할 수 있고, 스토브 인디에는 PC판이 있습니다.

[윈드체스 바로 가기](https://play.google.com/store/apps/details?id=com.bluebook.windchess)

## 개발 이야기: 세로 게임을 PC 가로 화면으로

윈드체스는 원래 세로 모바일 게임이라, 스토브 인디 PC판을 만들 때 16:9 가로 화면이 가장 큰 숙제였습니다.

처음에는 세로 화면을 가운데 두고 양옆을 비우거나 카드를 붙여 봤지만 둘 다 버렸습니다. 결국 모바일 화면의 오브젝트는 그대로 살려 둔 채 보이지만 않게 하고, 그 위에 PC 전용 화면을 새로 얹었습니다. PC 화면의 버튼은 원래 버튼의 동작을 대신 불러 주기 때문에 기존 연결이 깨지지 않았습니다.

막혔던 문제도 있었습니다.

- 에디터에서는 멀쩡한데 Windows 빌드만 로딩에서 멈췄습니다. 로그인 성공 뒤의 플랫폼 분기에 Windows가 빠져 있었습니다
- 코드로 만든 글자가 통째로 비어 나왔습니다. 문자열 필드의 기본값이 없던 것이 원인이었고, 실제 빌드 화면을 찍어 보고서야 찾았습니다

새 플랫폼을 추가할 때는 플랫폼 분기를 전부 검색하고, 에디터가 아닌 빌드로 확인해야 한다는 점을 배웠습니다.

## 함께 보면 좋은 게임

- [푸드 어드벤처]({{ '/blog/2026/12/24/food-adventure/' | relative_url }})
- [깨면 레전드]({{ '/blog/2026/12/24/legend-if-clear/' | relative_url }})
- [던전 앞 잡화점]({{ '/blog/2026/12/24/dungeon-front-shop/' | relative_url }})

---

## English

### Wind Chess

An action board game played with pixel art character blocks. Read the pattern of each match and break through with your own build.

- Block combinations and timing change the way you play
- Face other players in PVP
- A story about leading and growing a team
- Recent updates added tutorial quests, faster matches, an adventure mode with relics and three-star goals, and new events

#### How to start

Follow the tutorial quests, practice combinations in adventure mode, then try PVP. Available on Google Play, with a PC version on STOVE Indie.

#### Development notes

Wind Chess started as a portrait mobile game, so the 16:9 PC version was the hard part. I kept the original mobile objects, hid them, and built PC screens on top that forward clicks to the original buttons. Two bugs showed up only in builds: the Windows build froze on loading because a platform branch was missing, and labels created in code came out blank because a string field had no default value.

[Play Wind Chess](https://play.google.com/store/apps/details?id=com.bluebook.windchess)
