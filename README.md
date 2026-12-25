# 우리 여행

둘이 다닌 여행을 사진과 함께 차곡차곡 쌓고, 다음 여행의 일정, 길찾기, 예약, 준비물, 경비까지 한곳에서 보는 여행 웹앱이에요. 다녀온 곳은 국내 시·군과 세계 나라 지도에 색으로 칠해져요. 노르웨이 해안과 안달루시아는 걷는 길까지 나오는 지도가 들어 있고, 한 번 열면 인터넷 없이도 켜져요.

이 저장소에는 앱 화면과 지도, 여행지 이름 목록만 있어요. 여행 자료와 사진은 각자 휴대폰에만 저장되고 여기로 올라오지 않아요.

## 설치

- 안드로이드: 크롬으로 열고 ‘앱으로 설치하기’를 누르세요.
- 아이폰: 사파리로 열고 공유 → ‘홈 화면에 추가’를 누르세요.

## 쓰인 자료

- 지도: © [OpenStreetMap](https://www.openstreetmap.org/copyright) 기여자, Overture Maps Foundation, Natural Earth. 국내 시·군 경계와 지명은 Overture Maps, 나라 경계와 해외 도시 이름은 Natural Earth에서 왔어요. `data/`의 지도 자료는 ODbL 1.0을 따라요.
- 글꼴: Pretendard, 고운바탕 (SIL Open Font License 1.1, `fonts/OFL-*.txt`)
- 지도 엔진: MapLibre GL JS (BSD 3-Clause, `vendor/maplibre-LICENSE.txt`)
- 번역: 엔진 [Bergamot Translator](https://github.com/browsermt/bergamot-translator) 0.4.9 (`vendor/bergamot-translator-worker.js`, `mt/engine-0.bin`), 모델 [Mozilla Translations](https://github.com/mozilla/translations) ko-en, en-no, en-es (`mt/`). 모두 MPL 2.0(`vendor/bergamot-LICENSE.txt`)이고, 소스는 앞의 두 주소에 있어요. 번역은 휴대폰 안에서 돌고 친 글은 밖으로 나가지 않아요.
- 날씨: Open-Meteo.com (CC BY 4.0), 오로라 지수: NOAA SWPC, 환율: ExchangeRate-API

## 고칠 때

파일을 고친 다음 `node tools/offline-list.mjs`를 한 번 실행하고 올리세요. 그래야 설치된 앱에 새 버전이 내려가요. `mt/`는 회화 화면에서 따로 받는 번역기라 그 목록에 넣지 않아요.
