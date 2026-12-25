# 우리 신혼여행

일정, 지도와 길찾기, 예약, 준비물, 경비를 한곳에서 보는 여행 웹앱이에요. 노르웨이 해안과 안달루시아 지도가 들어 있고, 한 번 열면 인터넷 없이도 켜져요.

이 저장소에는 앱 화면과 지도만 있어요. 여행 자료는 각자 휴대폰에만 저장되고 여기로 올라오지 않아요.

## 설치

- 안드로이드: 크롬으로 열고 ‘앱으로 설치하기’를 누르세요.
- 아이폰: 사파리로 열고 공유 → ‘홈 화면에 추가’를 누르세요.

## 쓰인 자료

- 지도: © [OpenStreetMap](https://www.openstreetmap.org/copyright) 기여자, Overture Maps Foundation, Natural Earth. `data/`의 지도 자료는 ODbL 1.0을 따라요.
- 글꼴: Pretendard, 고운바탕 (SIL Open Font License 1.1, `fonts/OFL-*.txt`)
- 지도 엔진: MapLibre GL JS (BSD 3-Clause, `vendor/maplibre-LICENSE.txt`)
- 날씨: Open-Meteo.com (CC BY 4.0), 오로라 지수: NOAA SWPC, 환율: ExchangeRate-API

## 고칠 때

파일을 고친 다음 `node tools/offline-list.mjs`를 한 번 실행하고 올리세요. 그래야 설치된 앱에 새 버전이 내려가요.
