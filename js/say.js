/* What travellers say most, in English, Norwegian and Spanish: checked sentences, and sentence patterns with a word list. Typed Korean is matched against both before any machine translation. */
(function () {
  const HM = (globalThis.HM = globalThis.HM || {});

  /* ---- sentences: Korean (other ways to say it) = English = Norwegian = Spanish ---- */
  const BANK = `
# 인사
안녕하세요|안녕하십니까|안녕 = Hello = Hei = Hola
좋은 아침이에요|좋은 아침입니다|굿모닝 = Good morning = God morgen = Buenos días
좋은 저녁이에요|좋은 저녁입니다 = Good evening = God kveld = Buenas noches
고맙습니다|감사합니다|고마워요|감사해요 = Thank you = Takk = Gracias
정말 고맙습니다|정말 감사합니다|너무 고마워요|너무 감사해요|대단히 감사합니다 = Thank you so much = Tusen takk = Muchas gracias
도와주셔서 감사합니다|도와주셔서 고마워요 = Thank you for your help = Takk for hjelpen = Gracias por su ayuda
천만에요|별말씀을요 = You're welcome = Bare hyggelig = De nada
미안합니다|죄송합니다|미안해요|죄송해요 = I'm sorry = Beklager = Lo siento
실례합니다|저기요|지나갈게요|잠시만 지나갈게요 = Excuse me = Unnskyld = Perdón
네|예|맞아요|네 맞아요 = Yes = Ja = Sí
아니요|아니에요|아뇨 = No = Nei = No
네 괜찮아요|네 좋아요|좋아요 그렇게 해 주세요|네 그렇게 해 주세요 = Yes, that's fine = Ja, det er fint = Sí, está bien
아니요 괜찮아요|괜찮아요|괜찮습니다|됐어요|안 할게요|필요 없어요 = No, thank you = Nei takk = No, gracias
걱정 마세요|신경 쓰지 마세요|문제없어요|괜찮아요 신경 쓰지 마세요|괜찮아요 걱정 마세요 = It's fine, don't worry = Det går bra, ikke tenk på det = No pasa nada, no se preocupe
괜찮으세요?|괜찮아요?|괜찮나요?|괜찮으신가요? = Are you okay? = Går det bra? = ¿Está bien?
알겠습니다|알겠어요|네 알겠습니다 = Okay, I understand = Greit, jeg forstår = De acuerdo, entiendo
잘 모르겠어요|모르겠어요|이해를 못 했어요|못 알아들었어요|무슨 말인지 모르겠어요 = I don't understand = Jeg forstår ikke = No entiendo
영어 하세요?|영어 할 줄 아세요?|영어 돼요?|영어 가능하세요? = Do you speak English? = Snakker du engelsk? = ¿Habla inglés?
노르웨이어를 못 해요|노르웨이어 못 해요|노르웨이 말을 못 해요 = I don't speak Norwegian = Jeg snakker ikke norsk = No hablo noruego
스페인어를 못 해요|스페인어 못 해요 = I don't speak Spanish = Jeg snakker ikke spansk = No hablo español
영어를 못 해요|영어 못해요|영어 못 해요 = I don't speak English = Jeg snakker ikke engelsk = No hablo inglés
영어를 잘 못해요|영어 잘 못해요|영어를 잘 못 해요|영어를 조금밖에 못 해요 = I only speak a little English = Jeg snakker bare litt engelsk = Solo hablo un poco de inglés
천천히 말해 주세요|조금 천천히 말씀해 주세요|천천히 말씀해 주세요 = Could you speak more slowly, please? = Kan du snakke litt saktere? = ¿Puede hablar más despacio, por favor?
다시 한번 말해 주세요|다시 말해 주세요|한 번 더 말씀해 주세요|다시 말씀해 주세요|뭐라고 하셨어요? = Could you say that again, please? = Kan du si det en gang til? = ¿Puede repetirlo, por favor?
여기에 써 주세요|적어 주세요|종이에 써 주세요|여기 적어 주세요 = Could you write it down, please? = Kan du skrive det ned? = ¿Me lo puede escribir, por favor?
영어로 써 주세요|영어로 적어 주세요 = Could you write it in English, please? = Kan du skrive det på engelsk? = ¿Me lo puede escribir en inglés, por favor?
잠시만 기다려 주세요|잠깐만요|잠시만요|잠깐만 기다려 주세요 = Just a moment, please = Et øyeblikk = Un momento, por favor
도와주세요|좀 도와주시겠어요?|도와주실 수 있나요? = Could you help me, please? = Kan du hjelpe meg? = ¿Me puede ayudar, por favor?
여쭤볼 게 있어요|뭐 좀 물어봐도 돼요?|물어볼 게 있어요|질문 있어요 = Can I ask you something? = Kan jeg spørre om noe? = ¿Le puedo hacer una pregunta?
만나서 반가워요|반갑습니다|만나서 반갑습니다|반가워요 = Nice to meet you = Hyggelig å møte deg = Mucho gusto
좋은 하루 보내세요|좋은 하루 되세요 = Have a nice day = Ha en fin dag = Que tenga un buen día
안녕히 계세요|안녕히 가세요|잘 있어요|갈게요 = Goodbye = Ha det bra = Adiós
또 만나요|다음에 또 봐요|또 봐요 = See you again = Vi ses igjen = Hasta la próxima
안녕히 주무세요|잘 자요|굿나잇 = Good night = God natt = Buenas noches
한국어 하는 분 있어요?|한국어 할 줄 아는 사람 있어요?|한국말 하는 사람 있어요? = Does anyone speak Korean? = Er det noen som snakker koreansk? = ¿Hay alguien que hable coreano?
정말 친절하시네요|친절하시네요|정말 친절하세요 = You're very kind = Så snilt av deg = Es usted muy amable
# 식당
두 명이에요|두 명이요|두 사람이에요|2명이에요|2명이요|두 명 자리 있어요?|두 명 자리 주세요|2명 자리 있어요? = A table for two, please = Et bord til to, takk = Una mesa para dos, por favor
두 명 예약했어요|두 명으로 예약했어요|두 사람 예약했어요|저희 두 명 예약했어요 = We have a reservation for two = Vi har en reservasjon for to = Tenemos una reserva para dos
예약했어요|예약했는데요|예약하고 왔어요|예약이 있어요 = We have a reservation = Vi har en reservasjon = Tenemos una reserva
예약 안 했는데 자리 있어요?|예약 안 했어요|예약 없이 왔는데 자리 있나요?|예약을 안 했는데 괜찮아요?|예약 안 해도 돼요? = We don't have a reservation. Do you have a table? = Vi har ikke bestilt. Har dere et ledig bord? = No tenemos reserva. ¿Tienen una mesa libre?
오늘 저녁 두 명 예약되나요?|오늘 저녁 예약할 수 있어요?|오늘 저녁에 자리 있어요? = Can we book a table for two tonight? = Kan vi bestille et bord til to i kveld? = ¿Podemos reservar una mesa para dos esta noche?
창가 자리로 주세요|창가 자리 있어요?|창가에 앉을 수 있어요?|창가 자리로 앉을 수 있을까요?|창가 자리로 부탁해요|창가에 앉고 싶어요 = Could we have a table by the window? = Kan vi få et bord ved vinduet? = ¿Nos puede dar una mesa junto a la ventana?
밖에 앉을 수 있어요?|야외 자리 있어요?|테라스 자리 있어요?|밖에 앉아도 돼요?|밖에 앉고 싶어요 = Can we sit outside? = Kan vi sitte ute? = ¿Podemos sentarnos fuera?
얼마나 기다려야 해요?|대기 얼마나 돼요?|몇 분 기다려야 해요?|오래 기다려야 해요? = How long is the wait? = Hvor lenge må vi vente? = ¿Cuánto hay que esperar?
메뉴판 주세요|메뉴 주세요|메뉴판 좀 볼 수 있을까요?|메뉴 보여 주세요|메뉴판 볼 수 있어요? = Could we see the menu, please? = Kan vi få se menyen? = ¿Nos trae la carta, por favor?
영어 메뉴 있어요?|영어 메뉴판 있어요?|영어로 된 메뉴 있어요?|영어 메뉴판 주세요 = Do you have a menu in English? = Har dere en meny på engelsk? = ¿Tienen la carta en inglés?
한국어 메뉴 있어요?|한국어 메뉴는 없어요?|한국어 메뉴판 있어요? = Do you have a menu in Korean? = Har dere en meny på koreansk? = ¿Tienen la carta en coreano?
추천 메뉴가 뭐예요?|추천해 주세요|뭐가 맛있어요?|뭐가 제일 맛있어요?|제일 잘 나가는 메뉴가 뭐예요?|인기 메뉴가 뭐예요?|메뉴 추천해 주세요|제일 유명한 메뉴가 뭐예요? = What do you recommend? = Hva anbefaler du? = ¿Qué me recomienda?
주문할게요|주문해도 돼요?|주문 받아 주세요|주문하고 싶어요 = We'd like to order, please = Vi vil gjerne bestille = Queremos pedir, por favor
조금 이따 주문할게요|아직 못 정했어요|아직 안 정했어요|조금만 더 보고 주문할게요|아직 고르는 중이에요 = We need a little more time, please = Vi trenger litt mer tid = Necesitamos un poco más de tiempo, por favor
이거 주세요|이걸로 주세요|이거 하나 주세요|이걸로 할게요|이거 살게요|이걸로 살게요|이거로 주세요 = I'll have this one, please = Jeg tar denne, takk = Quiero este, por favor
이거 두 개 주세요|이거 두 개요|이거 2개요|두 개 주세요|두 개요|이걸로 두 개 주세요|이거 2개 주세요 = Two of these, please = To av disse, takk = Dos de estos, por favor
하나 더 주세요|이거 하나 더 주세요|한 잔 더 주세요|같은 걸로 하나 더 주세요 = One more, please = En til, takk = Uno más, por favor
저도 같은 거 주세요|같은 걸로 주세요|저도 같은 걸로 할게요|저도 그거 주세요 = I'll have the same, please = Jeg tar det samme, takk = Para mí lo mismo, por favor
저 사람이 먹는 거 주세요|저분이 드시는 걸로 주세요|저 사람이 먹는 게 뭐예요?|옆 테이블이랑 같은 거 주세요 = I'd like what that person is having, please = Jeg vil gjerne ha det samme som den personen der = Quiero lo mismo que esa persona, por favor
이게 뭐예요?|이거 뭐예요?|이건 뭐예요?|저게 뭐예요? = What is this? = Hva er dette? = ¿Qué es esto?
이거 어떻게 먹어요?|어떻게 먹는 거예요?|이건 어떻게 먹나요? = How do you eat this? = Hvordan spiser man dette? = ¿Cómo se come esto?
나눠 먹을게요|둘이 나눠 먹을 거예요|둘이 나눠 먹을게요 = We'd like to share this = Vi vil gjerne dele denne = Lo vamos a compartir
양이 얼마나 돼요?|양이 많아요?|둘이 먹기에 충분해요? = Is it enough for two? = Er det nok til to? = ¿Es suficiente para dos?
맵지 않게 해 주세요|안 맵게 해 주세요|안 매운 걸로 주세요 = Not spicy, please = Ikke for sterkt, takk = Sin picante, por favor
너무 매워요|매워요 = It's too spicy = Det er for sterkt = Pica demasiado
이거 매워요?|많이 매워요?|매워요?|매운가요?|이거 매운가요? = Is this spicy? = Er dette sterkt? = ¿Pica?
덜 달게 해 주세요|안 달게 해 주세요|설탕 조금만 넣어 주세요|설탕은 조금만요 = Less sweet, please = Litt mindre søtt, takk = Menos dulce, por favor
덜 짜게 해 주세요|조금 덜 짜게 해 주세요|짜지 않게 해 주세요|소금 조금만 넣어 주세요|소금은 조금만요|소금 조금만 주세요|안 짜게 해 주세요 = Less salt, please = Litt mindre salt, takk = Con poca sal, por favor
너무 짜요|음식이 너무 짜요 = It's too salty = Det er for salt = Está demasiado salado
잘 익혀 주세요|완전히 익혀 주세요|웰던으로 해 주세요|웰던으로 주세요|바싹 익혀 주세요 = Well done, please = Godt stekt, takk = Muy hecho, por favor
미디엄으로 해 주세요|미디엄으로 주세요|미디엄 레어로 해 주세요 = Medium, please = Medium stekt, takk = Al punto, por favor
고기 말고 생선으로 주세요|고기 대신 생선 주세요|고기 말고 생선 주세요 = Fish instead of meat, please = Fisk i stedet for kjøtt, takk = Pescado en vez de carne, por favor
채식 메뉴 있어요?|채식주의자예요|비건 메뉴 있어요? = Do you have vegetarian dishes? = Har dere vegetarretter? = ¿Tienen platos vegetarianos?
음식이 아직 안 나왔어요|음식이 안 나와요|주문한 음식이 안 나왔어요|음식 언제 나와요? = Our food hasn't come yet = Maten vår har ikke kommet ennå = Todavía no ha llegado nuestra comida
음료가 아직 안 나왔어요|커피가 아직 안 나왔어요|음료가 안 나왔어요|커피는 언제 나와요?|음료 언제 나와요? = Our drinks haven't come yet = Drikken vår har ikke kommet ennå = Todavía no han llegado nuestras bebidas
고기가 덜 익었어요|덜 익었어요|안 익었어요 = It's undercooked = Det er ikke gjennomstekt = Está poco hecho
음식에서 머리카락이 나왔어요|머리카락이 나왔어요|머리카락이 들어 있어요 = There's a hair in my food = Det er et hår i maten min = Hay un pelo en mi comida
너무 달아요 = It's too sweet = Det er for søtt = Está demasiado dulce
포크 새 걸로 주세요|포크가 떨어졌어요|포크 떨어뜨렸어요|새 포크 주세요 = Could I have a clean fork, please? = Kan jeg få en ren gaffel? = ¿Me da un tenedor limpio, por favor?
음료를 쏟았어요|물 쏟았어요|물을 쏟았어요|커피 쏟았어요 = Sorry, I spilled my drink = Beklager, jeg sølte = Perdón, se me ha derramado la bebida
디저트 뭐 있어요?|디저트 있어요?|디저트 메뉴 보여 주세요|디저트 메뉴 있어요? = What desserts do you have? = Hva har dere til dessert? = ¿Qué tienen de postre?
이거 뜨거워요?|뜨거워요? = Is this hot? = Er dette varmt? = ¿Está caliente?
알레르기 없어요|저는 알레르기 없어요|못 먹는 거 없어요 = I don't have any allergies = Jeg har ingen allergier = No tengo ninguna alergia
이거 안 시켰어요|이거 주문 안 했어요|주문한 거랑 달라요|주문한 게 아니에요 = This isn't what we ordered = Dette er ikke det vi bestilte = Esto no es lo que hemos pedido
다시 데워 주세요|이거 데워 주세요|음식이 식었어요|데워 주세요 = Could you heat this up, please? = Kan du varme opp dette? = ¿Me lo puede calentar, por favor?
맛있어요?|이거 맛있어요?|맛있나요? = Is it good? = Er det godt? = ¿Está rico?
맛있어요|정말 맛있어요|너무 맛있어요|진짜 맛있어요 = It's delicious = Det smaker veldig godt = Está muy rico
잘 먹었습니다|맛있게 먹었습니다|잘 먹었어요|맛있게 먹었어요|맛있었어요 = That was delicious, thank you = Det var veldig godt, takk for maten = Estaba todo muy rico, gracias
물 주세요|물 좀 주세요 = Some water, please = Vann, takk = Agua, por favor
수돗물 주세요|수돗물도 괜찮아요|그냥 물 주세요 = Tap water, please = Vann fra springen, takk = Agua del grifo, por favor
얼음물 주세요|얼음 넣은 물 주세요|찬물 주세요 = Water with ice, please = Vann med is, takk = Agua con hielo, por favor
얼음 많이 주세요|얼음 많이 넣어 주세요 = Lots of ice, please = Mye is, takk = Con mucho hielo, por favor
얼음 조금만 주세요|얼음 조금만 넣어 주세요|얼음은 조금만요 = Just a little ice, please = Bare litt is, takk = Con poco hielo, por favor
따뜻한 물 주세요|뜨거운 물 주세요 = Some hot water, please = Varmt vann, takk = Agua caliente, por favor
계산서 주세요|계산할게요|계산해 주세요|계산이요|계산 부탁드려요|빌 주세요|계산서 부탁해요 = The bill, please = Kan vi få regningen, takk? = La cuenta, por favor
카드로 계산할게요|카드로 할게요|카드로 결제할게요|카드요|카드로 낼게요 = I'll pay by card = Jeg betaler med kort = Pago con tarjeta
카드 돼요?|카드로 계산할 수 있어요?|카드 결제 돼요?|카드 받아요?|카드로 결제할 수 있어요?|카드로 계산해도 돼요? = Can I pay by card? = Kan jeg betale med kort? = ¿Puedo pagar con tarjeta?
현금으로 낼게요|현금으로 할게요|현금으로 계산할게요|현금이요 = I'll pay in cash = Jeg betaler kontant = Pago en efectivo
현금 돼요?|현금 받아요?|현금으로 계산할 수 있어요? = Can I pay in cash? = Kan jeg betale kontant? = ¿Puedo pagar en efectivo?
따로 계산해 주세요|각자 계산할게요|따로따로 계산할게요|따로 계산할게요 = We'd like to pay separately = Vi vil gjerne betale hver for oss = Queremos pagar por separado
영수증 주세요|영수증 부탁해요 = Could I have the receipt, please? = Kan jeg få kvittering? = ¿Me da el recibo, por favor?
방으로 달아 주세요|방 번호로 달아 주세요|객실로 달아 주세요|방에 달아 주세요 = Please charge it to our room = Kan du sette det på rommet? = Cárguelo a la habitación, por favor
카드 안 돼요?|카드 안 받아요? = Don't you take cards? = Tar dere ikke kort? = ¿No aceptan tarjeta?
계산이 잘못된 것 같아요|계산이 잘못됐어요|계산서가 틀린 것 같아요|계산이 안 맞아요|계산서가 잘못됐어요 = I think there's a mistake in the bill = Jeg tror det er en feil på regningen = Creo que hay un error en la cuenta
거스름돈이 잘못된 것 같아요|거스름돈이 안 맞아요|잔돈이 잘못된 것 같아요 = I think the change is wrong = Jeg tror jeg har fått feil vekslepenger = Creo que el cambio no está bien
포장해 주세요|포장이요|가져갈게요|테이크아웃이요|포장할게요|테이크아웃할게요|포장 돼요?|포장해 갈게요 = To take away, please = Til å ta med, takk = Para llevar, por favor
남은 음식 포장해 주세요|남은 거 싸 주세요|남은 거 포장해 주세요|남은 음식 싸 주세요 = Could we take the leftovers with us? = Kan vi få med oss restene? = ¿Nos pone lo que ha sobrado para llevar?
여기서 먹을게요|여기서 먹고 갈게요|먹고 갈게요|매장에서 먹을게요 = For here, please = Vi spiser her = Para tomar aquí
리필 돼요?|리필해 주세요 = Can I get a refill? = Kan jeg få påfyll? = ¿Me lo puede rellenar?
이 자리 비었어요?|여기 앉아도 돼요?|여기 자리 있어요?|앉아도 돼요?|여기 자리 비었나요? = Is this seat free? = Er det ledig her? = ¿Está libre?
자리 바꿔 주세요|자리 옮겨도 돼요?|다른 자리로 바꿔 주세요|자리 바꿀 수 있어요? = Could we move to another table? = Kan vi få et annet bord? = ¿Podemos cambiarnos de mesa?
건배|짠|건배해요 = Cheers! = Skål! = ¡Salud!
술 도수가 얼마나 돼요?|이 술은 도수가 얼마나 돼요?|몇 도예요?|이거 몇 도예요? = How strong is this drink? = Hvor sterk er denne drikken? = ¿Qué graduación tiene?
싱거워요|조금 싱거워요|간이 싱거워요 = It needs a little more salt = Det trenger litt mer salt = Está un poco soso
같이 계산할게요|계산 같이 해 주세요|한꺼번에 계산할게요|한 번에 계산할게요 = One bill for both of us, please = Vi betaler samlet = Todo junto, por favor
잔돈은 가지세요|거스름돈은 괜찮아요|잔돈은 괜찮아요 = Keep the change = Behold resten = Quédese con el cambio
생선 신선해요?|이 생선은 오늘 잡은 거예요?|이거 신선해요? = Is the fish fresh? = Er fisken fersk? = ¿El pescado es fresco?
접시 치워 주세요|접시 좀 치워 주세요|테이블 좀 치워 주세요 = Could you clear the table, please? = Kan du rydde bordet? = ¿Puede retirar los platos, por favor?
조용한 자리로 주세요|조용한 자리 있어요?|조용한 자리로 부탁드려요 = A quiet table, please = Et rolig bord, takk = Una mesa tranquila, por favor
자리 있어요?|자리 있나요?|테이블 있어요?|두 자리 있어요?|저희 둘인데 자리 있어요? = Do you have a table for two? = Har dere et bord til to? = ¿Tienen mesa para dos?
# 공항
짐 하나 부칠게요|짐 하나 부칠 거예요|짐 1개 부칠게요 = One bag to check in, please = Vi har én koffert som skal sjekkes inn = Una maleta para facturar, por favor
짐 두 개 부칠게요|짐 2개 부칠게요|짐 두 개 부칠 거예요 = Two bags to check in, please = Vi har to kofferter som skal sjekkes inn = Dos maletas para facturar, por favor
기내에 가지고 탈게요|이건 들고 탈게요|기내 수하물이에요|들고 탈게요 = This is carry-on = Dette er håndbagasje = Esto es equipaje de mano
짐은 최종 목적지까지 가요?|이 짐은 말라가까지 가요?|짐이 말라가까지 가요?|짐은 말라가까지 바로 가요? = Is our luggage checked through to the final destination? = Er bagasjen sjekket inn helt til siste flyplass? = ¿El equipaje va facturado hasta el destino final?
짐은 어디서 찾아요?|환승하는데 짐은 어디서 찾아요?|짐 어디서 찾아요? = Where do we pick up our luggage? = Hvor henter vi bagasjen? = ¿Dónde recogemos el equipaje?
탑승구가 어디예요?|게이트가 어디예요?|몇 번 게이트예요?|몇 번 탑승구예요? = Which gate is it? = Hvilken gate er det? = ¿Qué puerta de embarque es?
비행기가 연착됐어요?|비행기 지연됐어요?|비행기가 늦어져요?|비행기 연착이에요? = Is the flight delayed? = Er flyet forsinket? = ¿El vuelo va con retraso?
비행기가 취소됐어요|항공편이 취소됐어요 = Our flight was cancelled = Flyet vårt er innstilt = Han cancelado nuestro vuelo
다음 비행기로 바꿔 주세요|다른 비행기로 바꿔 주세요|다음 비행기 탈 수 있어요? = Could you put us on the next flight? = Kan dere booke oss om til neste fly? = ¿Nos pueden poner en el próximo vuelo?
환승 시간이 얼마 없어요|비행기 시간이 얼마 안 남았어요|환승해야 해서 급해요 = We have a tight connection = Vi har dårlig tid til neste fly = Tenemos poco tiempo para la conexión
신고할 거 없어요|신고할 물건 없어요|신고할 게 없어요 = Nothing to declare = Ingenting å deklarere = Nada que declarar
관광하러 왔어요|여행 왔어요|여행하러 왔어요|관광이에요|관광 왔어요 = We're here on holiday = Vi er her på ferie = Estamos aquí de vacaciones
호텔에서 머물러요|호텔에 묵어요|호텔에서 지내요 = We're staying at a hotel = Vi bor på hotell = Nos alojamos en un hotel
비행기에 들고 탈 수 있어요?|비행기에 가지고 탈 수 있어요?|이거 기내 반입 돼요? = Can I take this on the plane? = Kan jeg ta med dette på flyet? = ¿Puedo llevar esto en el avión?
자리가 떨어져 있어요|자리가 붙어 있지 않아요|저희 자리가 떨어져 있어요 = Our seats aren't together = Vi har ikke plasser ved siden av hverandre = Nuestros asientos no están juntos
공항에 가려면 몇 시에 출발해야 해요?|공항까지 몇 시에 출발해야 해요?|공항에 몇 시까지 가야 해요?|여기서 공항까지 몇 시에 출발해야 안 늦을까요? = When should we leave for the airport? = Når bør vi dra til flyplassen? = ¿A qué hora deberíamos salir para el aeropuerto?
# 길과 교통
이 주소로 가 주세요|여기로 가 주세요|여기 가 주세요|이 주소까지 가 주세요 = To this address, please = Til denne adressen, takk = A esta dirección, por favor
여기서 세워 주세요|여기서 내려 주세요|여기 세워 주세요 = Please stop here = Du kan stoppe her, takk = Pare aquí, por favor
택시 어디서 타요?|택시 어디서 잡아요? = Where can we get a taxi? = Hvor kan vi få tak i en taxi? = ¿Dónde podemos coger un taxi?
택시 불러 주세요|택시 잡아 주세요|택시 좀 불러 주시겠어요? = Could you call us a taxi, please? = Kan du bestille en taxi til oss? = ¿Nos puede pedir un taxi, por favor?
트렁크 열어 주세요|트렁크 좀 열어 주세요 = Could you open the boot, please? = Kan du åpne bagasjerommet? = ¿Puede abrir el maletero, por favor?
표 어디서 사요?|표는 어디서 사나요?|티켓 어디서 사요?|버스표 어디서 사요?|표 어디서 살 수 있어요? = Where can I buy a ticket? = Hvor kan jeg kjøpe billett? = ¿Dónde puedo comprar un billete?
표 어떻게 사요?|승차권 어떻게 사요?|티켓 어떻게 사요? = How do I buy a ticket? = Hvordan kjøper jeg billett? = ¿Cómo se compra el billete?
교통카드 어디서 사요? = Where can I buy a travel card? = Hvor kan jeg kjøpe reisekort? = ¿Dónde puedo comprar una tarjeta de transporte?
24시간권 두 장 주세요|1일권 두 장 주세요|1일권 2장 주세요|24시간권 2장 주세요 = Two 24-hour tickets, please = To 24-timersbilletter, takk = Dos billetes de 24 horas, por favor
24시간권 주세요|1일권 주세요|1일권 한 장 주세요|24시간권 한 장 주세요 = A 24-hour ticket, please = En 24-timersbillett, takk = Un billete de 24 horas, por favor
몇 번 출구예요?|어느 출구로 나가요?|몇 번 출구로 나가요? = Which exit is it? = Hvilken utgang er det? = ¿Qué salida es?
렌터카 예약했어요|차 예약했어요|렌트카 예약했어요 = We've booked a rental car = Vi har bestilt leiebil = Hemos reservado un coche de alquiler
렌터카 반납하러 왔어요|차 반납하러 왔어요|렌트카 반납하러 왔어요 = We're here to return the rental car = Vi skal levere tilbake leiebilen = Venimos a devolver el coche de alquiler
자전거 빌릴 수 있어요?|자전거 대여돼요? = Can we rent bikes here? = Kan vi leie sykler her? = ¿Se pueden alquilar bicicletas aquí?
어른 두 장이요|어른 두 명이요|성인 두 명이요|성인 두 장 주세요|어른 두 장 주세요|어른 2명이요|성인 2명이요 = Two adults, please = To voksne, takk = Dos adultos, por favor
왕복으로 주세요|왕복 두 장 주세요|왕복이요|왕복표 두 장 주세요 = Two return tickets, please = To tur-retur-billetter, takk = Dos billetes de ida y vuelta, por favor
편도로 주세요|편도 두 장 주세요|편도요|편도표 두 장 주세요 = Two one-way tickets, please = To enkeltbilletter, takk = Dos billetes de ida, por favor
이거 타면 돼요?|이거 타는 거 맞아요?|이 버스 맞아요?|이 버스 타면 돼요? = Is this the right bus? = Er dette riktig buss? = ¿Este es el autobús correcto?
어디서 내려야 해요?|어디서 내려요?|어디서 내리면 돼요? = Where do I get off? = Hvor skal jeg gå av? = ¿Dónde tengo que bajarme?
내릴 때 알려 주세요|도착하면 알려 주세요|내려야 할 때 말해 주세요 = Could you tell me when to get off? = Kan du si fra når jeg skal av? = ¿Me avisa cuando tenga que bajarme?
다음에 내려요|다음 정류장에서 내려요|다음 정류장에서 내릴게요 = We're getting off at the next stop = Vi skal av på neste stopp = Nos bajamos en la próxima parada
다음 정류장에서 내려야 해요?|다음에 내리면 돼요? = Do I get off at the next stop? = Skal jeg av på neste stopp? = ¿Tengo que bajarme en la próxima parada?
갈아타야 해요?|환승해야 해요? = Do I have to change? = Må jeg bytte? = ¿Tengo que hacer transbordo?
어디서 갈아타요?|어디서 환승해요?|어디서 갈아타야 해요?|어디서 환승해야 해요? = Where do I have to change? = Hvor må jeg bytte? = ¿Dónde tengo que hacer transbordo?
몇 번 승강장이에요?|몇 번 플랫폼이에요?|어느 승강장이에요? = Which platform is it? = Hvilket spor er det? = ¿Qué andén es?
몇 번 버스 타야 해요?|몇 번 버스예요?|몇 번 버스 타요?|어떤 버스 타야 해요? = Which bus should I take? = Hvilken buss skal jeg ta? = ¿Qué autobús tengo que coger?
길을 잃었어요|길을 잃어버렸어요|길을 모르겠어요 = We're lost = Vi har gått oss bort = Nos hemos perdido
여기가 어디예요?|지금 여기가 어디예요?|우리 지금 어디에 있어요? = Where are we now? = Hvor er vi nå? = ¿Dónde estamos ahora?
여기 어떻게 가요?|여기 가려면 어떻게 해요?|이 주소로 어떻게 가요?|여기에 어떻게 가요? = How do we get here? = Hvordan kommer vi oss hit? = ¿Cómo se llega a este sitio?
지도에서 보여 주세요|지도에서 알려 주세요|지도에 표시해 주세요|지도로 보여 주세요 = Could you show me on the map? = Kan du vise meg på kartet? = ¿Me lo puede enseñar en el mapa?
도착까지 얼마나 남았어요?|얼마나 남았어요?|얼마나 더 가야 해요? = How much longer until we get there? = Hvor lenge er det til vi er framme? = ¿Cuánto falta para llegar?
걸어서 갈 수 있어요?|걸어갈 수 있어요?|걸어갈 만해요? = Can we walk there? = Kan vi gå dit? = ¿Se puede ir andando?
걸어서 얼마나 걸려요?|걸어서 몇 분 걸려요?|걸어가면 얼마나 걸려요? = How long does it take on foot? = Hvor lang tid tar det å gå? = ¿Cuánto se tarda andando?
얼마나 걸려요?|몇 분 걸려요?|시간이 얼마나 걸려요?|오래 걸려요?|몇 시간 걸려요? = How long does it take? = Hvor lang tid tar det? = ¿Cuánto se tarda?
여기서 멀어요?|먼가요?|멀어요? = Is it far from here? = Er det langt herfra? = ¿Está lejos de aquí?
짐이 안 왔어요|짐이 안 나왔어요|제 짐이 없어요|수하물이 안 왔어요|짐이 안 나와요|캐리어가 안 왔어요|캐리어가 안 나왔어요 = Our luggage hasn't arrived = Bagasjen vår har ikke kommet = No ha llegado nuestro equipaje
캐리어 바퀴가 부러졌어요|캐리어 바퀴가 빠졌어요|캐리어 바퀴가 고장났어요 = A wheel on my suitcase is broken = Et hjul på kofferten min er ødelagt = Se ha roto una rueda de mi maleta
캐리어가 망가졌어요|캐리어가 부서졌어요|짐이 파손됐어요 = My suitcase is damaged = Kofferten min er ødelagt = Mi maleta está rota
창가 좌석으로 주세요|창가석으로 주세요|창문 쪽 좌석으로 주세요 = A window seat, please = Vindusplass, takk = Asiento de ventanilla, por favor
나란히 앉고 싶어요|같이 앉고 싶어요|같이 앉게 해 주세요|붙어 있는 자리로 주세요 = We'd like to sit together = Vi vil gjerne sitte sammen = Queremos sentarnos juntos
여기 주차해도 돼요?|여기 세워도 돼요?|주차해도 돼요? = Can I park here? = Kan jeg parkere her? = ¿Se puede aparcar aquí?
조금 더 빨리 가 주세요|급해요|빨리 가 주세요 = We're in a hurry = Vi har det travelt = Tenemos prisa
오늘 버스 다녀요?|눈이 와도 버스 다녀요?|버스가 안 다녀요?|버스 다녀요? = Are the buses running? = Går bussene som normalt? = ¿Funcionan los autobuses?
오늘 케이블카 운행해요?|케이블카 운행해요?|산 위에 케이블카 운행해요?|케이블카 해요?|푸니쿨라 운행해요? = Is the cable car running today? = Går taubanen i dag? = ¿Funciona hoy el teleférico?
여기 줄 서는 거예요?|여기가 줄이에요?|줄 서신 거예요? = Is this the queue? = Er dette køen? = ¿Es esta la cola?
내릴게요|저희 내릴게요|저희 먼저 내려도 돼요?|저 내려요 = Excuse me, we're getting off = Unnskyld, vi skal av = Perdón, nos bajamos
조금만 비켜 주세요|조금만 옆으로 가 주세요|좀 비켜 주세요|비켜 주세요|옆으로 조금만 가 주세요 = Could you move over a little, please? = Kan du flytte deg litt? = ¿Se puede mover un poco, por favor?
문 좀 잡아 주세요|문 잡아 주세요 = Could you hold the door, please? = Kan du holde døra? = ¿Puede sujetar la puerta, por favor?
이 카드로 탈 수 있어요?|이 버스 카드로 탈 수 있어요?|버스에서 카드 돼요? = Can I pay by card on the bus? = Kan jeg betale med kort på bussen? = ¿Se puede pagar con tarjeta en el autobús?
# 숙소
체크인할게요|체크인하고 싶어요|체크인이요|체크인하러 왔어요|체크인해 주세요 = We'd like to check in = Vi vil gjerne sjekke inn = Queremos hacer el check-in
체크아웃할게요|체크아웃하고 싶어요|체크아웃이요|체크아웃해 주세요 = We'd like to check out = Vi vil gjerne sjekke ut = Queremos hacer el check-out
체크아웃 몇 시예요?|체크아웃 몇 시까지예요?|몇 시까지 체크아웃해야 해요? = What time is check-out? = Når er utsjekking? = ¿A qué hora es la salida?
체크인 몇 시예요?|체크인 몇 시부터예요?|몇 시부터 체크인할 수 있어요? = What time is check-in? = Når er innsjekking? = ¿A qué hora es la entrada?
몇 시까지 체크인할 수 있어요?|체크인 몇 시까지예요?|체크인 몇 시까지 돼요? = How late can we check in? = Hvor sent kan vi sjekke inn? = ¿Hasta qué hora podemos entrar?
늦게 도착해요|체크인이 늦을 것 같아요|밤늦게 도착할 것 같아요|늦게 도착할 것 같아요 = We'll arrive late = Vi kommer sent = Vamos a llegar tarde
일찍 체크인할 수 있어요?|얼리 체크인 돼요?|지금 체크인할 수 있어요?|빨리 체크인할 수 있어요? = Can we check in early? = Kan vi sjekke inn tidligere? = ¿Podemos entrar antes?
늦게 체크아웃할 수 있어요?|레이트 체크아웃 돼요? = Can we check out later? = Kan vi sjekke ut senere? = ¿Podemos salir más tarde?
짐 맡길 수 있어요?|짐 맡아 주세요|짐 보관해 주세요|짐 맡겨도 돼요?|짐 맡기고 싶어요|캐리어 맡길 수 있어요?|짐 보관할 수 있어요?|짐 보관 돼요? = Can we leave our luggage here? = Kan vi sette igjen bagasjen her? = ¿Podemos dejar aquí el equipaje?
짐 찾으러 왔어요|맡긴 짐 찾으러 왔어요|맡긴 짐 주세요 = We're here to pick up our luggage = Vi skal hente bagasjen vår = Venimos a recoger nuestro equipaje
아침 식사는 몇 시부터예요?|조식 몇 시예요?|조식 몇 시부터예요?|아침 식사 몇 시예요?|조식 시간이 어떻게 돼요?|아침 몇 시부터 먹을 수 있어요? = What time is breakfast? = Når er det frokost? = ¿A qué hora es el desayuno?
조식 포함이에요?|아침 식사 포함이에요?|조식 포함인가요? = Is breakfast included? = Er frokost inkludert? = ¿Está incluido el desayuno?
조식은 어디서 먹어요?|아침은 어디서 먹어요?|아침 식사는 어디서 해요? = Where is breakfast served? = Hvor serveres frokosten? = ¿Dónde se sirve el desayuno?
와이파이 비밀번호가 뭐예요?|와이파이 비번 뭐예요?|와이파이 비밀번호 알려 주세요|와이파이 돼요?|와이파이 있어요?|와이파이 비번 알려 주세요 = What's the Wi-Fi password? = Hva er passordet til Wi-Fi? = ¿Cuál es la contraseña del wifi?
와이파이가 안 돼요|인터넷이 안 돼요|와이파이가 안 잡혀요|와이파이가 안 터져요|와이파이 연결이 안 돼요 = The Wi-Fi isn't working = Wi-Fi virker ikke = El wifi no funciona
물이 안 나와요|수돗물이 안 나와요 = There's no water = Det kommer ikke vann = No sale agua
불이 안 꺼져요|불 어떻게 꺼요?|전등이 안 꺼져요 = How do I turn off the light? = Hvordan slår jeg av lyset? = ¿Cómo se apaga la luz?
난방 온도 올려 주세요|온도 좀 올려 주세요|난방 틀어 주세요|방 좀 따뜻하게 해 주세요 = Could you turn up the heating? = Kan dere skru opp varmen? = ¿Pueden subir la calefacción?
뜨거운 물이 안 나와요|온수가 안 나와요|따뜻한 물이 안 나와요 = There's no hot water = Det er ikke varmt vann = No hay agua caliente
너무 추워요|추워요 = I'm really cold = Jeg fryser = Tengo mucho frío
너무 더워요|더워요 = I'm really hot = Jeg er veldig varm = Tengo mucho calor
방이 너무 추워요|방이 추워요|방 안이 추워요 = It's too cold in the room = Det er for kaldt på rommet = Hace demasiado frío en la habitación
방이 너무 더워요|방이 더워요 = It's too hot in the room = Det er for varmt på rommet = Hace demasiado calor en la habitación
너무 시끄러워요|방이 너무 시끄러워요|방이 시끄러워요|시끄러워요 = It's too noisy = Det er for mye støy = Hay demasiado ruido
옆방이 너무 시끄러워요|옆방이 시끄러워요 = It's too noisy next door = Det er for mye bråk fra naborommet = Hay demasiado ruido en la habitación de al lado
방 바꿔 주세요|방 바꿀 수 있어요?|다른 방으로 바꿔 주세요|방을 바꾸고 싶어요 = Could we change rooms, please? = Kan vi få bytte rom? = ¿Podemos cambiar de habitación?
전망 좋은 방으로 주세요|전망 좋은 방 있어요? = A room with a nice view, please = Et rom med fin utsikt, takk = Una habitación con buenas vistas, por favor
바다 보이는 방 있어요?|바다 보이는 방으로 주세요 = Do you have a room with a sea view? = Har dere et rom med havutsikt? = ¿Tienen una habitación con vistas al mar?
침대 하나로 주세요|더블 침대로 주세요|큰 침대 하나로 바꿔 주세요|더블룸으로 주세요 = We'd like one double bed, please = Vi vil gjerne ha én dobbeltseng = Queremos una cama de matrimonio, por favor
열쇠를 방에 두고 나왔어요|카드키를 방에 두고 나왔어요|키를 방에 두고 나왔어요|방에 열쇠를 놓고 나왔어요|키를 놓고 나왔어요 = We locked ourselves out of the room = Vi har låst oss ute fra rommet = Nos hemos dejado la llave dentro de la habitación
창문 열어도 돼요? = Can I open the window? = Kan jeg åpne vinduet? = ¿Puedo abrir la ventana?
창문 닫아 주세요|창문 좀 닫아 주세요 = Could you close the window, please? = Kan du lukke vinduet? = ¿Puede cerrar la ventana, por favor?
에어컨 꺼 주세요 = Could you turn off the air conditioning? = Kan du slå av klimaanlegget? = ¿Puede apagar el aire acondicionado?
소리 좀 줄여 주세요|음악 소리 좀 줄여 주세요|조용히 해 주세요 = Could you turn it down a bit, please? = Kan dere skru ned lyden litt? = ¿Pueden bajar un poco el volumen, por favor?
문이 안 열려요|방문이 안 열려요|문이 안 열려요 도와주세요 = The door won't open = Døra går ikke opp = La puerta no se abre
변기가 막혔어요|화장실이 막혔어요|변기가 안 내려가요|화장실 물이 안 내려가요|변기 물이 안 내려가요 = The toilet is blocked = Toalettet er tett = El váter está atascado
수건 더 주세요|수건 더 갖다 주세요|수건이 부족해요|수건 좀 더 주세요 = Could we have more towels, please? = Kan vi få flere håndklær? = ¿Nos puede traer más toallas, por favor?
방 청소해 주세요|청소해 주세요|방 좀 치워 주세요 = Could you clean our room, please? = Kan dere vaske rommet vårt? = ¿Pueden limpiar nuestra habitación?
청소 안 해 주셔도 돼요|청소는 괜찮아요|청소 안 해도 돼요 = No need to clean the room, thanks = Dere trenger ikke å vaske rommet = No hace falta limpiar la habitación
충전기 빌릴 수 있어요?|충전기 빌려주세요|충전기 좀 빌려주실 수 있어요? = Could I borrow a charger? = Kan jeg låne en lader? = ¿Me puede dejar un cargador?
휴대폰 충전할 수 있어요?|폰 충전해도 돼요?|여기서 충전해도 돼요?|핸드폰 충전할 수 있어요?|충전할 수 있어요? = Can I charge my phone here? = Kan jeg lade telefonen min her? = ¿Puedo cargar el móvil aquí?
세탁기 쓸 수 있어요?|세탁할 수 있어요?|빨래할 수 있어요?|빨래할 데 있어요? = Is there a washing machine we can use? = Er det en vaskemaskin vi kan bruke? = ¿Hay una lavadora que podamos usar?
하루 더 묵고 싶어요|한 박 더 하고 싶어요|하룻밤 더 있을 수 있어요? = We'd like to stay one more night = Vi vil gjerne bli en natt til = Queremos quedarnos una noche más
빈방 있어요?|오늘 방 있어요?|방 있어요? = Do you have a room available? = Har dere et ledig rom? = ¿Tienen una habitación libre?
숙소 앞에 도착했어요|숙소에 도착했어요|건물 앞에 도착했어요|지금 문 앞이에요 = We're in front of the building = Vi står utenfor bygningen = Estamos delante del edificio
열쇠는 어디서 받아요?|열쇠 어디서 찾아요?|열쇠 어디 있어요? = Where do we pick up the key? = Hvor henter vi nøkkelen? = ¿Dónde recogemos la llave?
몇 층이에요?|방이 몇 층이에요? = Which floor is it on? = Hvilken etasje er det i? = ¿En qué piso está?
와이파이 무료예요?|와이파이가 무료예요?|이 배는 와이파이가 무료예요? = Is the Wi-Fi free? = Er Wi-Fi gratis? = ¿El wifi es gratis?
조식을 포장해 갈 수 있어요?|아침을 포장해 갈 수 있어요?|조식 도시락 돼요?|조식 포장 돼요? = Could we have breakfast to take with us? = Kan vi få med oss frokost? = ¿Nos pueden preparar el desayuno para llevar?
이불이 더러워요|이불 바꿔 주세요|침대 시트 바꿔 주세요|이불이 젖어 있어요 = Could you change the bedding, please? = Kan dere skifte sengetøyet? = ¿Pueden cambiar la ropa de cama, por favor?
방에 벌레가 있어요|벌레가 나왔어요|방에서 벌레가 나왔어요 = There's an insect in our room = Det er et insekt på rommet vårt = Hay un insecto en nuestra habitación
방에서 담배 냄새가 나요|방에서 냄새가 나요 = Our room smells of smoke = Det lukter røyk på rommet vårt = Nuestra habitación huele a tabaco
창문이 안 닫혀요 = The window won't close = Vinduet lar seg ikke lukke = La ventana no se cierra
보증금은 언제 돌려받아요?|보증금 언제 돌려줘요? = When do we get the deposit back? = Når får vi tilbake depositumet? = ¿Cuándo nos devuelven la fianza?
룸서비스 돼요?|룸서비스 있어요? = Do you have room service? = Har dere romservice? = ¿Hay servicio de habitaciones?
# 쇼핑
얼마예요?|이거 얼마예요?|이건 얼마예요?|저거 얼마예요? = How much is this? = Hvor mye koster denne? = ¿Cuánto cuesta esto?
전부 얼마예요?|다 해서 얼마예요?|총 얼마예요?|모두 얼마예요? = How much is it altogether? = Hvor mye blir det til sammen? = ¿Cuánto es en total?
너무 비싸요|비싸네요|비싸요 = It's too expensive = Det er for dyrt = Es demasiado caro
더 싼 거 있어요?|더 싼 거 보여 주세요 = Do you have anything cheaper? = Har dere noe billigere? = ¿Tienen algo más barato?
할인 돼요?|깎아 주세요|할인해 주세요|조금 깎아 주세요|싸게 해 주세요|세일해요? = Is there a discount? = Er det noen rabatt? = ¿Hay algún descuento?
그냥 구경하는 거예요|그냥 보는 거예요|구경 좀 할게요|그냥 둘러보는 거예요|구경만 할게요 = I'm just looking, thanks = Jeg bare ser meg rundt, takk = Solo estoy mirando, gracias
입어 봐도 돼요?|입어 볼 수 있어요?|신어 봐도 돼요?|신어 볼 수 있어요? = Can I try this on? = Kan jeg prøve denne? = ¿Me lo puedo probar?
더 큰 사이즈 있어요?|더 큰 거 있어요?|한 사이즈 큰 거 있어요?|한 치수 큰 거 있어요? = Do you have a bigger size? = Har dere en større størrelse? = ¿Tienen una talla más grande?
더 작은 사이즈 있어요?|더 작은 거 있어요?|한 사이즈 작은 거 있어요?|한 치수 작은 거 있어요? = Do you have a smaller size? = Har dere en mindre størrelse? = ¿Tienen una talla más pequeña?
다른 색 있어요?|다른 색깔 있어요?|다른 색 보여 주세요 = Do you have this in another color? = Har dere denne i en annen farge? = ¿Lo tienen en otro color?
새 거 있어요?|새 제품 있어요?|새 거로 주세요 = Do you have a new one? = Har dere en ny? = ¿Tienen uno nuevo?
거울 있어요?|거울 어디 있어요? = Is there a mirror? = Er det et speil her? = ¿Hay un espejo?
환불 안 돼요?|이거 환불 안 돼요? = Can't I return this? = Kan jeg ikke få pengene tilbake? = ¿No se puede devolver?
교환하고 싶어요|교환해 주세요|이거 교환하고 싶어요|이거 바꿔 주세요|교환 돼요? = I'd like to exchange this = Jeg vil gjerne bytte denne = Quiero cambiar esto
환불해 주세요|환불하고 싶어요|환불받고 싶어요|환불 돼요? = I'd like a refund, please = Jeg vil gjerne ha pengene tilbake = Quiero que me devuelvan el dinero
선물 포장해 주세요|선물용으로 포장해 주세요|선물이에요 포장해 주세요 = Could you gift-wrap it, please? = Kan du pakke den inn som gave? = ¿Me lo envuelve para regalo, por favor?
봉투 주세요|봉투 하나 주세요|쇼핑백 주세요|비닐봉지 주세요 = A bag, please = En pose, takk = Una bolsa, por favor
봉투 필요 없어요|봉투 괜찮아요|봉투 안 주셔도 돼요 = I don't need a bag = Jeg trenger ikke pose = No necesito bolsa
면세 서류 주세요|택스 리펀 돼요?|세금 환급 돼요?|면세 돼요?|택스 리펀 해 주세요|텍스 리펀 돼요?|텍스리펀 해 주세요|세금 환급 서류 주세요 = Could I have the tax-free form, please? = Kan jeg få tax free-skjemaet? = ¿Me da el formulario de tax free, por favor?
한국으로 보낼 수 있어요?|한국으로 보내 주세요|한국으로 배송돼요?|한국까지 배송돼요? = Can you ship it to Korea? = Kan dere sende det til Korea? = ¿Lo pueden enviar a Corea?
유통기한이 언제까지예요?|며칠까지 먹을 수 있어요?|유통기한 언제예요? = What is the expiry date? = Når går det ut på dato? = ¿Cuándo caduca?
깨지지 않게 포장해 주세요|깨지기 쉬우니 잘 싸 주세요|잘 포장해 주세요 = It's fragile. Could you wrap it well? = Det er skjørt. Kan du pakke det godt inn? = Es frágil. ¿Me lo puede envolver bien?
몇 시에 문 닫아요?|몇 시까지 해요?|오늘 몇 시에 문 닫아요?|오늘 몇 시까지 해요?|오늘 몇 시까지 열어요?|몇 시에 닫아요?|언제 문 닫아요?|몇 시까지 열어요?|몇 시까지 영업해요? = What time do you close? = Når stenger dere? = ¿A qué hora cierran?
몇 시에 문 열어요?|몇 시에 열어요?|오늘 몇 시에 열어요?|내일 몇 시에 열어요?|언제 열어요?|몇 시부터 해요? = What time do you open? = Når åpner dere? = ¿A qué hora abren?
오늘 열어요?|오늘 영업해요?|오늘 문 열어요?|지금 열었어요? = Are you open today? = Har dere åpent i dag? = ¿Abren hoy?
내일 열어요?|내일 영업해요?|내일 문 열어요? = Are you open tomorrow? = Har dere åpent i morgen? = ¿Abren mañana?
일요일에도 열어요?|일요일에 문 열어요?|일요일에 열어요?|일요일에 영업해요? = Are you open on Sundays? = Har dere åpent på søndager? = ¿Abren los domingos?
방수 돼요?|이거 방수예요?|이거 방수 돼요?|이 옷은 방수 돼요? = Is it waterproof? = Er den vanntett? = ¿Es impermeable?
세탁기에 돌려도 돼요?|이 옷 세탁기에 돌려도 돼요?|세탁기 돌려도 돼요? = Is it machine washable? = Kan den vaskes i maskin? = ¿Se puede lavar a máquina?
냉장고에 넣어야 해요?|냉장 보관해야 해요? = Does it need to be kept in the fridge? = Må det stå i kjøleskap? = ¿Hay que guardarlo en la nevera?
선물로 뭐가 좋아요?|선물 추천해 주세요|선물로 살 만한 거 추천해 주세요|기념품 추천해 주세요 = What would make a good gift? = Hva passer som gave? = ¿Qué me recomienda para regalar?
두 번 결제된 것 같아요|카드가 두 번 결제된 것 같아요|두 번 결제됐어요 = I think I was charged twice = Jeg tror jeg er belastet to ganger = Creo que me han cobrado dos veces
결제 취소해 주세요|카드 결제 취소해 주세요 = Could you cancel the payment, please? = Kan du annullere betalingen? = ¿Puede anular el pago, por favor?
# 배와 투어
배가 몇 시에 떠나요?|배가 몇 시에 떠나는지 아세요?|배 몇 시에 출발해요?|배 언제 출발해요? = What time does the ship leave? = Når går skipet? = ¿A qué hora sale el barco?
배가 몇 시에 도착해요?|배 언제 도착해요?|몇 시에 도착해요?|언제 도착해요?|오늘 배가 몇 시에 도착해요?|도착 시간이 언제예요? = What time do we arrive? = Når kommer vi fram? = ¿A qué hora llegamos?
몇 시까지 돌아와야 해요?|몇 시까지 오면 돼요?|몇 시까지 배로 돌아와야 해요?|언제까지 돌아와야 해요?|몇 시까지 와야 해요? = What time do we have to be back? = Når må vi være tilbake? = ¿A qué hora tenemos que volver?
여기서 얼마나 머물러요?|이 항구에 얼마나 서요?|여기 얼마나 있어요?|여기서 얼마나 있어요?|배가 여기 얼마나 있어요? = How long do we stay here? = Hvor lenge blir vi her? = ¿Cuánto tiempo nos quedamos aquí?
지금 내려도 돼요?|지금 내릴 수 있어요?|배에서 내려도 돼요? = Can we go ashore now? = Kan vi gå i land nå? = ¿Podemos bajar ya?
오로라 뜨면 깨워 주세요|오로라 보이면 깨워 주세요|오로라 나오면 알려 주세요|오로라 뜨면 알려 주세요|오로라 보이면 알려 주세요 = Please wake us up if the northern lights appear = Kan dere vekke oss hvis det blir nordlys? = ¿Nos puede despertar si sale la aurora boreal?
오로라 뜨면 전화 주세요|오로라 뜨면 전화해 주세요|오로라 보이면 전화 주세요|오로라 보이면 전화해 주세요 = Please call us if the northern lights appear = Kan dere ringe oss hvis det blir nordlys? = ¿Nos puede llamar si sale la aurora boreal?
지금 오로라 떴어요?|지금 오로라 보여요?|오로라 떴어요? = Are the northern lights out now? = Er det nordlys nå? = ¿Se ve ahora la aurora boreal?
오늘 밤 오로라 볼 수 있어요?|오로라 볼 수 있을까요?|오늘 오로라 떠요?|오로라 보여요?|오늘 오로라 볼 수 있어요?|오로라 볼 수 있어요? = Will we be able to see the northern lights tonight? = Kan vi få se nordlys i kveld? = ¿Podremos ver la aurora boreal esta noche?
오로라 어디서 봐요?|어디서 오로라가 잘 보여요?|오로라 보기 좋은 곳이 어디예요?|오로라 잘 보이는 곳이 어디예요? = Where is the best place to see the northern lights? = Hvor ser man nordlyset best? = ¿Dónde se ve mejor la aurora boreal?
개썰매 예약했어요|개썰매 투어 예약했어요|개썰매 예약하고 왔어요 = We've booked dog sledding = Vi har bestilt hundesledetur = Hemos reservado un paseo en trineo de perros
투어 예약했어요|투어 예약하고 왔어요|예약한 투어 하러 왔어요 = We've booked a tour = Vi har bestilt en tur = Hemos reservado una excursión
개썰매 타고 싶어요|개썰매 예약할 수 있어요?|개썰매 탈 수 있어요? = We'd like to go dog sledding = Vi vil gjerne kjøre hundeslede = Queremos montar en trineo de perros
몇 시에 만나요?|몇 시에 모여요?|내일 몇 시에 만나요?|내일 몇 시에 모여요?|몇 시까지 모여요? = What time do we meet? = Når møtes vi? = ¿A qué hora quedamos?
어디서 모여요?|집합 장소가 어디예요?|어디서 만나요?|어디로 가면 돼요?|만나는 곳이 어디예요? = Where do we meet? = Hvor møtes vi? = ¿Dónde quedamos?
몇 시에 시작해요?|언제 시작해요?|공연 몇 시에 시작해요? = What time does it start? = Når begynner det? = ¿A qué hora empieza?
몇 시에 출발해요?|언제 출발해요?|몇 시에 떠나요? = What time do we leave? = Når drar vi? = ¿A qué hora salimos?
몇 시에 끝나요?|언제 끝나요? = What time does it finish? = Når er det ferdig? = ¿A qué hora termina?
취소하면 환불돼요?|취소하면 환불되나요?|취소하면 돈 돌려줘요? = Do we get a refund if we cancel? = Får vi pengene tilbake hvis vi avbestiller? = Si cancelamos, ¿nos devuelven el dinero?
예약 취소해 주세요|예약 취소하고 싶어요|취소하고 싶어요|취소해 주세요 = I'd like to cancel my booking = Jeg vil gjerne avbestille = Quiero cancelar mi reserva
예약 시간을 바꾸고 싶어요|예약 변경하고 싶어요|예약 시간 바꿀 수 있어요?|예약 바꿔 주세요|예약 변경해 주세요 = I'd like to change my booking = Jeg vil gjerne endre bestillingen = Quiero cambiar mi reserva
비 와도 해요?|눈 와도 해요?|날씨가 나쁘면 취소돼요?|날씨가 안 좋아도 해요? = Does it go ahead in bad weather? = Blir turen gjennomført selv om været er dårlig? = ¿Se hace aunque haga mal tiempo?
따뜻한 옷 빌릴 수 있어요?|방한복 빌려주나요?|방한복 빌릴 수 있어요?|옷 빌려줘요? = Can we borrow warm clothes? = Kan vi låne varme klær? = ¿Nos pueden prestar ropa de abrigo?
사진 좀 찍어 주세요|사진 찍어 주세요|저희 사진 좀 찍어 주실 수 있어요?|사진 한 장만 찍어 주실 수 있나요?|우리 사진 찍어 주세요|사진 한 장 찍어 주세요 = Could you take a photo of us, please? = Kan du ta et bilde av oss? = ¿Nos puede hacer una foto, por favor?
사진 찍지 마세요 = Please don't take photos = Vær så snill, ikke ta bilder = No haga fotos, por favor
한 장 더 찍어 주세요|한 번 더 찍어 주세요|다시 찍어 주세요 = Could you take one more, please? = Kan du ta ett til? = ¿Puede hacer otra, por favor?
내일 날씨 어때요?|내일 날씨가 어때요?|내일 날씨 좋아요?|내일 비 와요? = What will the weather be like tomorrow? = Hvordan blir været i morgen? = ¿Qué tiempo va a hacer mañana?
오늘 날씨 어때요?|오늘 날씨가 어때요?|오늘 비 와요? = What will the weather be like today? = Hvordan blir været i dag? = ¿Qué tiempo va a hacer hoy?
무료예요?|공짜예요?|이거 무료예요?|돈 내야 해요? = Is it free? = Er det gratis? = ¿Es gratis?
이거 써도 돼요?|이거 사용해도 돼요?|써도 돼요?|이 의자 써도 돼요? = Can I use this? = Kan jeg bruke denne? = ¿Puedo usar esto?
들어가도 돼요?|여기 들어가도 돼요?|들어갈 수 있어요? = Can we go in? = Kan vi gå inn? = ¿Se puede entrar?
표 있어요?|티켓 있어요?|표 남았어요?|티켓 남았어요?|자리 남았어요?|표 아직 있어요? = Are there any tickets left? = Er det noen billetter igjen? = ¿Quedan entradas?
표 있어요|티켓 있어요|티켓 샀어요|표 샀어요|티켓 예매했어요 = We already have tickets = Vi har allerede billetter = Ya tenemos entradas
사진 찍어도 돼요?|사진 찍으면 안 돼요?|여기서 사진 찍어도 돼요?|사진 촬영 돼요? = Can I take photos here? = Kan jeg ta bilder her? = ¿Se pueden hacer fotos aquí?
같이 사진 찍어도 돼요?|같이 사진 찍을래요?|같이 찍어도 돼요? = Can we take a photo with you? = Kan vi ta et bilde sammen med deg? = ¿Nos podemos hacer una foto con usted?
학생 할인 돼요?|학생 할인 있어요? = Is there a student discount? = Har dere studentrabatt? = ¿Hay descuento para estudiantes?
한국어 오디오 가이드 있어요?|오디오 가이드 있어요?|한국어 안내문 있어요?|한국어 가이드 있어요? = Do you have an audio guide in Korean? = Har dere audioguide på koreansk? = ¿Tienen audioguía en coreano?
해가 몇 시에 져요?|몇 시에 해가 져요?|여기서 해가 몇 시에 져요?|일몰이 몇 시예요?|몇 시에 어두워져요? = What time is sunset? = Når er det solnedgang? = ¿A qué hora se pone el sol?
해가 몇 시에 떠요?|몇 시에 해가 떠요?|일출이 몇 시예요? = What time is sunrise? = Når er det soloppgang? = ¿A qué hora sale el sol?
노을 보기 좋은 곳이 어디예요?|일몰 보기 좋은 곳이 어디예요?|해 지는 거 보기 좋은 곳이 어디예요? = Where is the best place to watch the sunset? = Hvor er det finest å se solnedgangen? = ¿Dónde se ve mejor la puesta de sol?
강아지 만져 봐도 돼요?|개 만져 봐도 돼요?|개들 만져 봐도 돼요? = Can I pet the dogs? = Kan jeg klappe hundene? = ¿Puedo acariciar a los perros?
만져 봐도 돼요?|이거 만져 봐도 돼요? = Can I touch it? = Kan jeg ta på den? = ¿Puedo tocarlo?
가이드가 영어로 설명해 줘요?|영어 가이드 있어요?|영어 투어 있어요? = Is there a guide in English? = Har dere guide på engelsk? = ¿Hay guía en inglés?
# 아플 때, 급할 때
살려 주세요|사람 살려|살려줘요 = Help! = Hjelp! = ¡Socorro!
경찰 불러 주세요|신고해 주세요|경찰에 신고해 주세요 = Please call the police = Ring politiet, er du snill = Llame a la policía, por favor
구급차 불러 주세요|앰뷸런스 불러 주세요|119 불러 주세요 = Please call an ambulance = Ring etter ambulanse, er du snill = Llame a una ambulancia, por favor
의사 불러 주세요|의사가 필요해요|의사 선생님 불러 주세요 = We need a doctor = Vi trenger lege = Necesitamos un médico
병원 가야 해요|병원에 가고 싶어요|병원에 데려다주세요|병원 가고 싶어요 = I need to go to a hospital = Jeg må til sykehuset = Necesito ir al hospital
몸이 안 좋아요|아파요|컨디션이 안 좋아요 = I don't feel well = Jeg føler meg ikke bra = No me encuentro bien
머리가 아파요|두통이 있어요|머리가 너무 아파요 = I have a headache = Jeg har vondt i hodet = Me duele la cabeza
배가 아파요|복통이 있어요|배가 너무 아파요 = I have a stomachache = Jeg har vondt i magen = Me duele el estómago
속이 안 좋아요|속이 울렁거려요|메스꺼워요 = I feel nauseous = Jeg er kvalm = Tengo náuseas
목이 아파요 = I have a sore throat = Jeg har vondt i halsen = Me duele la garganta
이가 아파요|치통이 있어요 = I have a toothache = Jeg har tannpine = Me duele una muela
다리가 아파요 = My leg hurts = Jeg har vondt i beinet = Me duele la pierna
발이 아파요|발목이 아파요 = My foot hurts = Jeg har vondt i foten = Me duele el pie
눈이 아파요 = My eyes hurt = Jeg har vondt i øynene = Me duelen los ojos
귀가 아파요 = I have an earache = Jeg har vondt i øret = Me duele el oído
가슴이 아파요|가슴이 답답해요 = I have chest pain = Jeg har vondt i brystet = Me duele el pecho
숨쉬기 힘들어요|숨을 못 쉬겠어요|숨이 안 쉬어져요 = I can't breathe properly = Jeg får ikke puste ordentlig = No puedo respirar bien
허리가 아파요 = My back hurts = Jeg har vondt i ryggen = Me duele la espalda
여기가 아파요|여기 아파요 = It hurts here = Det gjør vondt her = Me duele aquí
열이 나요|열이 있어요 = I have a fever = Jeg har feber = Tengo fiebre
감기 걸렸어요|감기에 걸린 것 같아요|감기인 것 같아요 = I have a cold = Jeg er forkjølet = Tengo un resfriado
기침이 나요|기침을 해요 = I have a cough = Jeg har hoste = Tengo tos
토할 것 같아요|토하고 싶어요 = I think I'm going to throw up = Jeg tror jeg må kaste opp = Creo que voy a vomitar
토했어요 = I threw up = Jeg har kastet opp = He vomitado
설사해요|설사를 해요|설사가 나요 = I have diarrhea = Jeg har diaré = Tengo diarrea
어지러워요|머리가 어지러워요 = I feel dizzy = Jeg er svimmel = Tengo mareos
멀미가 나요|뱃멀미가 나요|멀미해요|배멀미가 심해요 = I feel seasick = Jeg er sjøsyk = Me estoy mareando
넘어졌어요|넘어져서 다쳤어요|다쳤어요|넘어졌어요 도와주세요 = I fell and hurt myself = Jeg har falt og slått meg = Me he caído y me he hecho daño
손을 베였어요|피가 나요|손가락을 베였어요 = I'm bleeding = Jeg blør = Estoy sangrando
남편이 아파요 = My husband is ill = Mannen min er syk = Mi marido está enfermo
아내가 아파요|와이프가 아파요 = My wife is ill = Kona mi er syk = Mi mujer está enferma
아내가 넘어졌어요|와이프가 넘어졌어요 = My wife has fallen = Kona mi har falt = Mi mujer se ha caído
남편이 넘어졌어요 = My husband has fallen = Mannen min har falt = Mi marido se ha caído
하루에 몇 번 먹어요?|이 약 하루에 몇 번 먹어요?|약은 어떻게 먹어요? = How many times a day do I take this? = Hvor mange ganger om dagen skal jeg ta dette? = ¿Cuántas veces al día lo tomo?
식후에 먹어요?|밥 먹고 먹어요?|식전에 먹어요? = Do I take it before or after meals? = Skal jeg ta det før eller etter maten? = ¿Se toma antes o después de comer?
임신 중이에요|임신했어요|임산부예요 = I'm pregnant = Jeg er gravid = Estoy embarazada
임신 중이라 술은 못 마셔요|임신 중이라 술을 못 마셔요 = I'm pregnant, so I can't drink alcohol = Jeg er gravid, så jeg kan ikke drikke alkohol = Estoy embarazada, no puedo beber alcohol
임산부가 먹어도 돼요?|임신부도 먹을 수 있어요?|임신 중인데 먹어도 돼요?|이거 임산부가 먹어도 돼요? = I'm pregnant. Can I eat this? = Jeg er gravid. Kan jeg spise dette? = Estoy embarazada. ¿Puedo comer esto?
이 약 임산부가 먹어도 돼요?|임산부가 먹어도 되는 약이에요? = Is this medicine safe during pregnancy? = Er denne medisinen trygg for gravide? = ¿Este medicamento es seguro durante el embarazo?
술을 못 마셔요|술은 못 마셔요|술 안 마셔요 = I don't drink alcohol = Jeg drikker ikke alkohol = No bebo alcohol
여행자 보험 있어요|보험 있어요|여행자 보험 들었어요 = We have travel insurance = Vi har reiseforsikring = Tenemos seguro de viaje
진단서 주세요|보험용 서류 주세요|진단서 써 주세요 = I need a medical certificate for my insurance = Jeg trenger en legeerklæring til forsikringen = Necesito un certificado médico para el seguro
소매치기 당했어요|소매치기당했어요|도둑맞았어요|도둑 맞았어요|물건을 도둑맞았어요 = I've been robbed = Noen har stjålet fra meg = Me han robado
도난 신고하고 싶어요|도난 신고하러 왔어요|도난 신고서 써 주세요 = I want to report a theft = Jeg vil anmelde et tyveri = Quiero denunciar un robo
분실 신고하고 싶어요|분실 신고하러 왔어요|분실 신고서 써 주세요 = I want to report something lost = Jeg vil melde fra om noe jeg har mistet = Quiero denunciar una pérdida
한국 대사관에 연락해 주세요|한국 대사관에 연락하고 싶어요|대사관에 연락해 주세요 = Could you contact the Korean embassy, please? = Kan du kontakte den koreanske ambassaden? = ¿Puede llamar a la embajada de Corea, por favor?
조심하세요|조심해요 = Be careful! = Vær forsiktig! = ¡Cuidado!
따라오지 마세요|건드리지 마세요|저리 가세요|하지 마세요 = Leave me alone! = La meg være i fred! = ¡Déjeme en paz!
불이야|불났어요 = Fire! = Brann! = ¡Fuego!
발목을 삐었어요|발목을 접질렀어요 = I've sprained my ankle = Jeg har forstuet ankelen = Me he torcido el tobillo
얼음팩 있어요?|얼음찜질할 거 있어요?|얼음찜질할 수 있는 거 있어요? = Do you have an ice pack? = Har dere en ispose? = ¿Tienen una bolsa de hielo?
배가 아픈데 약 있어요?|배가 아픈데 먹을 수 있는 약 있어요?|배탈약 있어요?|배탈 났어요 = Do you have something for an upset stomach? = Har dere noe mot urolig mage? = ¿Tienen algo para el dolor de estómago?
휴대폰 배터리가 없어요|배터리가 없어요|휴대폰이 꺼졌어요|폰이 꺼졌어요|배터리가 다 됐어요 = My phone has died = Telefonen min er tom for strøm = Me he quedado sin batería
전화 좀 써도 돼요?|전화 한 통만 써도 돼요?|전화 좀 빌릴 수 있어요?|전화 한 통만 해도 돼요? = Could I use your phone for a moment? = Kan jeg få låne telefonen din et øyeblikk? = ¿Me deja usar su teléfono un momento?
# 우리 이야기
신혼여행 중이에요|신혼여행 왔어요|신혼여행으로 왔어요|신혼여행이에요|저희 신혼여행 중이에요|신혼부부예요 = We're on our honeymoon = Vi er på bryllupsreise = Estamos de luna de miel
얼마 전에 결혼했어요|결혼했어요|며칠 전에 결혼했어요|지난주에 결혼했어요|막 결혼했어요|갓 결혼했어요 = We just got married = Vi har nettopp giftet oss = Nos acabamos de casar
한국에서 왔어요|저희는 한국에서 왔어요|한국 사람이에요|저희는 한국 사람이에요 = We're from Korea = Vi er fra Korea = Somos de Corea
노르웨이는 처음이에요|노르웨이 처음 왔어요 = It's our first time in Norway = Det er første gang vi er i Norge = Es nuestra primera vez en Noruega
스페인은 처음이에요|스페인 처음 왔어요 = It's our first time in Spain = Det er første gang vi er i Spania = Es nuestra primera vez en España
여기 정말 예뻐요|정말 아름다워요|너무 예뻐요|경치가 정말 좋아요|너무 아름다워요|정말 예뻐요 = It's so beautiful here = Det er så vakkert her = Esto es precioso
제 남편이에요|이쪽은 제 남편이에요 = This is my husband = Dette er mannen min = Este es mi marido
제 아내예요|이쪽은 제 아내예요|제 와이프예요 = This is my wife = Dette er kona mi = Esta es mi mujer
축하해 주셔서 감사합니다|축하 감사합니다|축하해 주셔서 고마워요 = Thank you for your good wishes = Takk for gratulasjonen = Gracias por la felicitación
사랑해요|사랑해 = I love you = Jeg elsker deg = Te quiero
축하해요|축하합니다|결혼 축하해요 = Congratulations! = Gratulerer! = ¡Enhorabuena!
이름이 뭐예요?|성함이 어떻게 되세요? = What's your name? = Hva heter du? = ¿Cómo se llama?
어디서 왔어요?|어디서 오셨어요?|어느 나라 사람이에요? = Where are you from? = Hvor kommer du fra? = ¿De dónde es?
내일 떠나요|저희 내일 떠나요 = We're leaving tomorrow = Vi reiser i morgen = Nos vamos mañana
내일 다시 올게요|내일 또 올게요 = We'll come back tomorrow = Vi kommer tilbake i morgen = Volvemos mañana
나중에 다시 올게요|이따가 다시 올게요|조금 이따 올게요 = We'll come back later = Vi kommer tilbake senere = Volvemos más tarde
정말 좋아요|너무 좋아요|마음에 들어요 = We love it = Vi elsker det = Nos encanta
여기 사세요?|이 동네 사세요?|여기 살아요? = Do you live here? = Bor du her? = ¿Vive aquí?
정말 즐거웠어요|덕분에 정말 즐거웠어요|너무 즐거웠어요|재미있었어요|정말 재미있었어요 = We had a wonderful time, thank you = Vi hadde det kjempefint, takk = Lo hemos pasado genial, gracias
또 오고 싶어요|다음에 또 오고 싶어요|꼭 다시 올게요|또 올게요 = We'd love to come back = Vi vil gjerne komme tilbake = Nos encantaría volver
결혼기념일이에요|오늘 결혼기념일이에요 = It's our wedding anniversary = Det er bryllupsdagen vår = Es nuestro aniversario de boda
아내 생일이에요|오늘 아내 생일이에요|와이프 생일이에요 = It's my wife's birthday = Kona mi har bursdag = Es el cumpleaños de mi mujer
남편 생일이에요|오늘 남편 생일이에요 = It's my husband's birthday = Mannen min har bursdag = Es el cumpleaños de mi marido
`;

  /* ---- words ---- */
  // places: Korean ; * = many of them, so "the nearest" ; English ; Norwegian with article / definite ; Spanish gender + word
  const PLACE = `
화장실|변소;;toilet;et toalett/toalettet;m baño
약국|드럭스토어;*;pharmacy;et apotek/apoteket;f farmacia
마트|슈퍼|슈퍼마켓|식료품점|대형마트;*;supermarket;en matbutikk/matbutikken;m supermercado
편의점;*;convenience store;en kiosk/kiosken;f tienda de conveniencia
현금인출기|에이티엠|atm|atm기;*;ATM;en minibank/minibanken;m cajero automático
은행;*;bank;en bank/banken;m banco
환전소|환전하는곳;*;currency exchange;et vekslingskontor/vekslingskontoret;f oficina de cambio
병원;*;hospital;et sykehus/sykehuset;m hospital
응급실;*;emergency room;en legevakt/legevakten;f sala de urgencias
치과;*;dentist;en tannlege/tannlegen;m dentista
경찰서;*;police station;en politistasjon/politistasjonen;f comisaría
우체국;*;post office;et postkontor/postkontoret;f oficina de correos
버스정류장|버스타는곳|정류장|버스정류소;*;bus stop;et busstopp/busstoppet;f parada de autobús
트램정류장|트램타는곳;*;tram stop;et trikkestopp/trikkestoppet;f parada de tranvía
지하철역|전철역|메트로역;*;metro station;en T-banestasjon/T-banestasjonen;f estación de metro
택시정류장|택시승강장|택시타는곳;*;taxi stand;en taxiholdeplass/taxiholdeplassen;f parada de taxis
카페|커피숍;*;café;en kafé/kafeen;f cafetería
식당|레스토랑|음식점|밥집;*;restaurant;en restaurant/restauranten;m restaurante
빵집|베이커리|제과점;*;bakery;et bakeri/bakeriet;f panadería
술집|바|펍|맥줏집;*;bar;en bar/baren;m bar
세탁소|빨래방|코인세탁소|코인빨래방;*;laundromat;et vaskeri/vaskeriet;f lavandería
주차장;*;car park;en parkeringsplass/parkeringsplassen;m aparcamiento
주유소;*;petrol station;en bensinstasjon/bensinstasjonen;f gasolinera
서점|책방;*;bookshop;en bokhandel/bokhandelen;f librería
기념품가게|기념품점|선물가게|기념품샵|기념품파는곳;*;souvenir shop;en suvenirbutikk/suvenirbutikken;f tienda de recuerdos
쇼핑몰|백화점|쇼핑센터;*;shopping centre;et kjøpesenter/kjøpesenteret;m centro comercial
공원;*;park;en park/parken;m parque
엘리베이터|승강기;;lift;en heis/heisen;m ascensor
에스컬레이터;;escalator;en rulletrapp/rulletrappen;f escalera mecánica
계단;;staircase;en trapp/trappen;f escalera
출구|나가는곳|나가는문;;exit;en utgang/utgangen;f salida
입구|들어가는곳|들어가는문;;entrance;en inngang/inngangen;f entrada
관광안내소|안내소|안내데스크|인포메이션;;tourist information;en turistinformasjon/turistinformasjonen;f oficina de turismo
매표소|표파는곳|티켓파는곳|표사는곳|티켓오피스;;ticket office;et billettkontor/billettkontoret;f taquilla
짐보관소|물품보관소|코인로커|코인락커|락커|로커|사물함|짐맡기는곳;;luggage storage;en bagasjeoppbevaring/bagasjeoppbevaringen;f consigna
수하물찾는곳|짐찾는곳;;baggage claim;et bagasjebånd/bagasjebåndet;f recogida de equipajes
분실물센터|분실물보관소;;lost property office;et hittegodskontor/hittegodskontoret;f oficina de objetos perdidos
체크인카운터|체크인데스크|탑승수속하는곳|체크인하는곳;;check-in desk;en innsjekkingsskranke/innsjekkingsskranken;m mostrador de facturación
보안검색대|보안검색;;security check;en sikkerhetskontroll/sikkerhetskontrollen;m control de seguridad
택스리펀받는곳|세금환급받는곳|택스리펀카운터|세금환급카운터|택스리펀하는곳|텍스리펀하는곳;;tax-free desk;en tax free-skranke/tax free-skranken;m mostrador de tax free
흡연실|흡연구역|담배피우는곳|흡연장;;smoking area;et røykeområde/røykeområdet;f zona de fumadores
프런트|프론트|로비|리셉션|호텔프런트;;reception;en resepsjon/resepsjonen;f recepción
조식당|조식먹는곳|아침먹는곳|조식식당;;breakfast room;en frokostsal/frokostsalen;f sala del desayuno
수영장;;swimming pool;et svømmebasseng/svømmebassenget;f piscina
사우나;;sauna;en badstue/badstuen;f sauna
헬스장|짐|운동하는곳|피트니스;;gym;et treningsrom/treningsrommet;m gimnasio
탈의실|피팅룸|입어보는곳;;fitting room;et prøverom/prøverommet;m probador
계산대|계산하는곳|카운터;;checkout;en kasse/kassen;f caja
갑판|데크;;deck;et dekk/dekket;f cubierta
항구|부두|선착장|크루즈터미널|배타는곳|페리터미널;;port;en havn/havnen;m puerto
버스터미널|시외버스터미널|버스역;;bus station;en bussterminal/bussterminalen;f estación de autobuses
기차역|역|중앙역|열차역;;train station;en togstasjon/togstasjonen;f estación de tren
공항;;airport;en flyplass/flyplassen;m aeropuerto
시내|시내중심|중심가|다운타운|시내중심가|센터;;city centre;et sentrum/sentrum;m centro
구시가지|올드타운;;old town;en gamleby/gamlebyen;m casco antiguo
해변|바닷가|해수욕장|비치;;beach;en strand/stranden;f playa
박물관;;museum;et museum/museet;m museo
미술관;;art museum;et kunstmuseum/kunstmuseet;m museo de arte
성당|대성당;;cathedral;en domkirke/domkirken;f catedral
교회;;church;en kirke/kirken;f iglesia
시장;;market;et marked/markedet;m mercado
어시장|수산시장;;fish market;et fisketorg/fisketorget;m mercado del pescado
호텔;;hotel;et hotell/hotellet;m hotel
전망대;;viewpoint;et utsiktspunkt/utsiktspunktet;m mirador
성|요새;;fortress;en festning/festningen;f fortaleza
한국대사관|대사관;;Korean embassy;en koreansk ambassade/den koreanske ambassaden;f embajada de Corea
`;
  // proper names: Korean ; English ; Norwegian ; Spanish
  const TOWN = `
오슬로;Oslo
베르겐|베르근;Bergen
키르케네스|시르케네스;Kirkenes
트롬쇠|트롬소;Tromsø
트론헤임;Trondheim
올레순;Ålesund
보되;Bodø
호닝스보그;Honningsvåg
함메르페스트;Hammerfest
스볼베르;Svolvær
스탐순;Stamsund
로포텐;Lofoten
플롬;Flåm
보스;Voss
노르카프|노스케이프;North Cape;Nordkapp;Cabo Norte
말라가;Málaga
그라나다;Granada
네르하;Nerja
프리힐리아나;Frigiliana
론다;Ronda
미하스;Mijas
토레몰리노스;Torremolinos
베날마데나;Benalmádena
마르베야;Marbella
세비야;Seville;Sevilla;Sevilla
코르도바;Córdoba
마드리드;Madrid
바르셀로나;Barcelona
한국;Korea;Korea;Corea
오슬로중앙역|오슬로역;Oslo Central Station;Oslo S;la estación central de Oslo
오슬로공항|가르데르모엔공항|가르데르모엔;Oslo Airport;Oslo lufthavn;el aeropuerto de Oslo
베르겐역;Bergen station;Bergen stasjon;la estación de Bergen
말라가공항;Málaga airport;flyplassen i Málaga;el aeropuerto de Málaga
말라가역|마리아삼브라노역|마리아삼브라노;María Zambrano station;María Zambrano-stasjonen;la estación María Zambrano
오페라하우스|오슬로오페라하우스;the Opera House;Operahuset;la Ópera
뭉크미술관|뭉크박물관|뭉크뮤지엄;the Munch Museum;Munchmuseet;el Museo Munch
국립미술관|내셔널뮤지엄;the National Museum;Nasjonalmuseet;el Museo Nacional
비겔란공원|비겔란조각공원|비겔란;the Vigeland Park;Vigelandsparken;el parque Vigeland
아케르스후스|아케르스후스요새;Akershus Fortress;Akershus festning;la fortaleza de Akershus
아케르브뤼게|아케르브리게;Aker Brygge
홀멘콜렌;Holmenkollen
왕궁;the Royal Palace;Slottet;el Palacio Real
브뤼겐|브리겐;Bryggen
플뢰위엔|플뢰엔|플뢰이엔산;Mount Fløyen;Fløyen;Fløyen
플뢰이바넨|플뢰위바넨|푸니쿨라;the Fløibanen funicular;Fløibanen;el funicular Fløibanen
스노우호텔|스노호텔;the Snowhotel;Snowhotel;el Snowhotel
하빌라|하빌라크루즈|하빌라배;the Havila ship;Havila-skipet;el barco de Havila
알람브라|알함브라|알람브라궁전|알함브라궁전;the Alhambra;Alhambra;la Alhambra
알카사바;the Alcazaba;Alcazaba;la Alcazaba
히브랄파로|히브랄파로성|히브랄파로성채;Gibralfaro Castle;Gibralfaro-slottet;el castillo de Gibralfaro
피카소미술관|피카소박물관;the Picasso Museum;Picassomuseet;el Museo Picasso
아타라사나스|아타라사나스시장;Atarazanas Market;Atarazanas-markedet;el Mercado de Atarazanas
말라게타|말라게타해변|말라게타해수욕장;La Malagueta beach;La Malagueta-stranden;la playa de la Malagueta
라리오스거리|라리오스;Calle Larios
`;
  // things: Korean ; d drink, f food, t thing, x as it is ; one / several in English, Norwegian, Spanish ; @ for another container
  const THING = `
커피;d;a coffee/coffees;en kaffe/kaffe;un café/cafés
아메리카노|블랙커피;d;an Americano/Americanos;en americano/americano;un café americano/cafés americanos
라떼|라테|카페라떼|카페라테;d;a latte/lattes;en caffe latte/caffe latte;un café con leche/cafés con leche
카푸치노;d;a cappuccino/cappuccinos;en cappuccino/cappuccino;un capuchino/capuchinos
에스프레소;d;an espresso/espressos;en espresso/espresso;un café solo/cafés solos
아이스커피|아이스아메리카노|아아;d;an iced coffee/iced coffees;en iskaffe/iskaffe;un café con hielo/cafés con hielo
디카페인커피|디카페인;d;a decaf coffee/decaf coffees;en koffeinfri kaffe/koffeinfri kaffe;un café descafeinado/cafés descafeinados
차|홍차|따뜻한차|티;d;a cup of tea/cups of tea;en kopp te/kopper te;un té/tés
녹차;d;a cup of green tea/cups of green tea;en kopp grønn te/kopper grønn te;un té verde/tés verdes
핫초코|코코아|핫초콜릿;d;a hot chocolate/hot chocolates;en kopp kakao/kopper kakao;un chocolate caliente/chocolates calientes
맥주|생맥주;d;a beer/beers;en øl/øl;una cerveza/cervezas;@병;a bottle of beer/bottles of beer;en flaske øl/flasker øl;un botellín de cerveza/botellines de cerveza
무알코올맥주|논알코올맥주|무알콜맥주;d;an alcohol-free beer/alcohol-free beers;en alkoholfri øl/alkoholfrie øl;una cerveza sin alcohol/cervezas sin alcohol
와인|포도주;d;a glass of wine/glasses of wine;et glass vin/glass vin;una copa de vino/copas de vino;@병;a bottle of wine/bottles of wine;en flaske vin/flasker vin;una botella de vino/botellas de vino
레드와인;d;a glass of red wine/glasses of red wine;et glass rødvin/glass rødvin;una copa de vino tinto/copas de vino tinto;@병;a bottle of red wine/bottles of red wine;en flaske rødvin/flasker rødvin;una botella de vino tinto/botellas de vino tinto
화이트와인;d;a glass of white wine/glasses of white wine;et glass hvitvin/glass hvitvin;una copa de vino blanco/copas de vino blanco;@병;a bottle of white wine/bottles of white wine;en flaske hvitvin/flasker hvitvin;una botella de vino blanco/botellas de vino blanco
샴페인|스파클링와인|스파클링|카바;d;a glass of sparkling wine/glasses of sparkling wine;et glass musserende vin/glass musserende vin;una copa de cava/copas de cava;@병;a bottle of sparkling wine/bottles of sparkling wine;en flaske musserende vin/flasker musserende vin;una botella de cava/botellas de cava
샹그리아|상그리아;d;a glass of sangria/glasses of sangria;et glass sangria/glass sangria;una sangría/sangrías
콜라;d;a Coke/Cokes;en cola/cola;una Coca-Cola/Coca-Colas
제로콜라|콜라제로|다이어트콜라;d;a Coke Zero/Coke Zeros;en cola uten sukker/cola uten sukker;una Coca-Cola Zero/Coca-Colas Zero
사이다|스프라이트;d;a Sprite/Sprites;en Sprite/Sprite;un Sprite/Sprites
오렌지주스|주스;d;an orange juice/orange juices;en appelsinjuice/appelsinjuice;un zumo de naranja/zumos de naranja
사과주스;d;an apple juice/apple juices;en eplejuice/eplejuice;un zumo de manzana/zumos de manzana
물|생수;d;a bottle of water/bottles of water;en flaske vann/flasker vann;una botella de agua/botellas de agua;@잔컵;a glass of water/glasses of water;et glass vann/glass vann;un vaso de agua/vasos de agua
탄산수;d;a bottle of sparkling water/bottles of sparkling water;en flaske vann med kullsyre/flasker vann med kullsyre;un agua con gas/aguas con gas
우유;d;a glass of milk/glasses of milk;et glass melk/glass melk;un vaso de leche/vasos de leche
얼음;x;some ice;litt is;hielo
빵;x;some bread;litt brød;pan
버터;x;some butter;litt smør;mantequilla
샌드위치;f;a sandwich/sandwiches;et smørbrød/smørbrød;un sándwich/sándwiches
핫도그|소시지;f;a hot dog/hot dogs;en pølse/pølser;un perrito caliente/perritos calientes
치즈버거;f;a cheeseburger/cheeseburgers;en cheeseburger/cheeseburgere;una hamburguesa con queso/hamburguesas con queso
연어스테이크|연어필레;f;a salmon fillet/salmon fillets;en laksefilet/laksefileter;un filete de salmón/filetes de salmón
요거트|요구르트;f;a yoghurt/yoghurts;en yoghurt/yoghurter;un yogur/yogures
바나나;f;a banana/bananas;en banan/bananer;un plátano/plátanos
사과;f;an apple/apples;et eple/epler;una manzana/manzanas
과일;x;some fruit;litt frukt;fruta
초콜릿|초콜렛;x;some chocolate;litt sjokolade;chocolate
브라운치즈|갈색치즈|브루노스트;x;some brown cheese;litt brunost;queso marrón noruego
라면|컵라면;x;some instant noodles;nudler;fideos instantáneos
간장;x;some soy sauce;litt soyasaus;salsa de soja
식초;x;some vinegar;litt eddik;vinagre
올리브오일|올리브유;x;some olive oil;litt olivenolje;aceite de oliva
레몬;x;some lemon;litt sitron;limón
햄버거|버거;f;a burger/burgers;en burger/burgere;una hamburguesa/hamburguesas
피자;f;a pizza/pizzas;en pizza/pizzaer;una pizza/pizzas
파스타|스파게티;f;a plate of pasta/plates of pasta;en pastarett/pastaretter;un plato de pasta/platos de pasta
수프|스프;f;a soup/soups;en suppe/supper;una sopa/sopas
생선수프|피시수프|생선스프;f;a fish soup/fish soups;en fiskesuppe/fiskesupper;una sopa de pescado/sopas de pescado
연어|연어구이|연어요리;f;a salmon dish/salmon dishes;en lakserett/lakseretter;un plato de salmón/platos de salmón
대구|대구요리;f;a cod dish/cod dishes;en torskerett/torskeretter;un plato de bacalao/platos de bacalao
스테이크;f;a steak/steaks;en biff/biffer;un filete/filetes
샐러드;f;a salad/salads;en salat/salater;una ensalada/ensaladas
감자튀김|프렌치프라이|감튀;f;a portion of fries/portions of fries;en porsjon pommes frites/porsjoner pommes frites;una ración de patatas fritas/raciones de patatas fritas
케이크|케익|조각케이크;f;a piece of cake/pieces of cake;et kakestykke/kakestykker;un trozo de tarta/trozos de tarta
시나몬롤|시나몬번|카넬볼레|계피빵;f;a cinnamon bun/cinnamon buns;en kanelbolle/kanelboller;un rollo de canela/rollos de canela
와플;f;a waffle/waffles;en vaffel/vafler;un gofre/gofres
크루아상|크로와상;f;a croissant/croissants;en croissant/croissanter;un cruasán/cruasanes
아이스크림;f;an ice cream/ice creams;en is/is;un helado/helados
추로스|츄러스|추러스;f;a portion of churros/portions of churros;en porsjon churros/porsjoner churros;una ración de churros/raciones de churros
빠에야|파에야;f;a paella/paellas;en paella/paellaer;una paella/paellas
하몽|하몬;f;a portion of jamón/portions of jamón;en porsjon spekeskinke/porsjoner spekeskinke;una ración de jamón/raciones de jamón
에스페토|정어리꼬치구이|정어리꼬치|정어리구이;f;a sardine skewer/sardine skewers;et sardinspyd/sardinspyd;un espeto de sardinas/espetos de sardinas
감바스|감바스알아히요;f;a portion of garlic prawns/portions of garlic prawns;en porsjon hvitløksreker/porsjoner hvitløksreker;una ración de gambas al ajillo/raciones de gambas al ajillo
타파스;f;a tapa/tapas;en tapasrett/tapasretter;una tapa/tapas
올리브;x;some olives;noen oliven;unas aceitunas
치즈;x;some cheese;litt ost;queso
밥|공깃밥|쌀밥;x;some rice;litt ris;arroz
소스;x;some sauce;litt saus;salsa
케첩;x;some ketchup;litt ketchup;kétchup
마요네즈;x;some mayonnaise;litt majones;mayonesa
소금;x;some salt;litt salt;sal
후추;x;some pepper;litt pepper;pimienta
설탕;x;some sugar;litt sukker;azúcar
핫소스|매운소스;x;some hot sauce;litt sterk saus;salsa picante
냅킨|휴지|티슈;x;some napkins;noen servietter;unas servilletas
화장지|두루마리휴지|화장실휴지;x;some toilet paper;toalettpapir;papel higiénico
물티슈;x;some wet wipes;noen våtservietter;unas toallitas húmedas
컵|잔|유리컵;t;a glass/glasses;et glass/glass;un vaso/vasos
와인잔;t;a wine glass/wine glasses;et vinglass/vinglass;una copa/copas
접시|앞접시;t;a plate/plates;en tallerken/tallerkener;un plato/platos
포크;t;a fork/forks;en gaffel/gafler;un tenedor/tenedores
나이프|칼;t;a knife/knives;en kniv/kniver;un cuchillo/cuchillos
숟가락|스푼|수저;t;a spoon/spoons;en skje/skjeer;una cuchara/cucharas
젓가락;x;some chopsticks;spisepinner;unos palillos
빨대;t;a straw/straws;et sugerør/sugerør;una pajita/pajitas
수건|타월;t;a towel/towels;et håndkle/håndklær;una toalla/toallas
담요|이불;t;a blanket/blankets;et teppe/tepper;una manta/mantas
베개;t;a pillow/pillows;en pute/puter;una almohada/almohadas
슬리퍼;x;some slippers;tøfler;unas zapatillas
칫솔;m;a toothbrush/toothbrushes;en tannbørste/tannbørster;un cepillo de dientes/cepillos de dientes
치약;x;some toothpaste;tannkrem;pasta de dientes
샴푸;x;some shampoo;sjampo;champú
린스|컨디셔너;x;some conditioner;balsam;acondicionador
비누;x;some soap;såpe;jabón
면도기;t;a razor/razors;en barberhøvel/barberhøvler;una maquinilla de afeitar/maquinillas de afeitar
드라이기|드라이어|헤어드라이어|헤어드라이기;t;a hairdryer/hairdryers;en hårføner/hårfønere;un secador de pelo/secadores de pelo
다리미;t;an iron/irons;et strykejern/strykejern;una plancha/planchas
커피포트|전기포트|주전자|전기주전자;t;a kettle/kettles;en vannkoker/vannkokere;un hervidor/hervidores
옷걸이;t;a hanger/hangers;en kleshenger/kleshengere;una percha/perchas
충전기;t;a charger/chargers;en lader/ladere;un cargador/cargadores
충전케이블|케이블|충전선;t;a charging cable/charging cables;en ladekabel/ladekabler;un cable de carga/cables de carga
어댑터|변환플러그|멀티어댑터|돼지코;t;a plug adapter/plug adapters;en adapter/adaptere;un adaptador/adaptadores
보조배터리;t;a power bank/power banks;en powerbank/powerbanker;una batería externa/baterías externas
유심|유심칩|심카드|유심카드;t;a SIM card/SIM cards;et SIM-kort/SIM-kort;una tarjeta SIM/tarjetas SIM
우산;m;an umbrella/umbrellas;en paraply/paraplyer;un paraguas/paraguas
장갑;m;a pair of gloves/pairs of gloves;et par hansker/par hansker;un par de guantes/pares de guantes
목도리|머플러;m;a scarf/scarves;et skjerf/skjerf;una bufanda/bufandas
모자|비니|털모자;m;a warm hat/warm hats;en lue/luer;un gorro/gorros
스웨터|니트;m;a sweater/sweaters;en genser/gensere;un jersey/jerséis
노르웨이스웨터|노르웨이니트;m;a Norwegian sweater/Norwegian sweaters;en norsk strikkegenser/norske strikkegensere;un jersey noruego/jerséis noruegos
트롤인형|트롤;m;a troll figure/troll figures;et troll/troll;un trol/troles
양말;m;a pair of socks/pairs of socks;et par sokker/par sokker;un par de calcetines/pares de calcetines
아이젠;m;a pair of ice cleats/pairs of ice cleats;et par brodder/par brodder;un par de crampones/pares de crampones
핫팩|손난로;x;some hand warmers;noen håndvarmere;unos calentadores de manos
선크림|썬크림|자외선차단제;x;some sunscreen;solkrem;crema solar
선글라스;m;a pair of sunglasses/pairs of sunglasses;et par solbriller/par solbriller;unas gafas de sol/pares de gafas de sol
지도|관광지도|시내지도;t;a map/maps;et kart/kart;un mapa/mapas
엽서;m;a postcard/postcards;et postkort/postkort;una postal/postales
우표;m;a stamp/stamps;et frimerke/frimerker;un sello/sellos
냉장고자석|마그넷|자석|마그네틱;m;a fridge magnet/fridge magnets;en kjøleskapsmagnet/kjøleskapsmagneter;un imán/imanes
표|티켓|입장권;t;a ticket/tickets;en billett/billetter;una entrada/entradas
버스표|기차표|배표|승차권;t;a ticket/tickets;en billett/billetter;un billete/billetes
구명조끼;t;a life jacket/life jackets;en redningsvest/redningsvester;un chaleco salvavidas/chalecos salvavidas
볼펜|펜;t;a pen/pens;en penn/penner;un bolígrafo/bolígrafos
라이터;t;a lighter/lighters;en lighter/lightere;un mechero/mecheros
진통제|두통약|타이레놀;x;some painkillers;smertestillende;un analgésico
감기약;x;something for a cold;noe mot forkjølelse;algo para el resfriado
해열제;x;something for a fever;noe febernedsettende;algo para la fiebre
소화제;x;something for indigestion;noe mot fordøyelsesplager;algo para la indigestión
지사제|설사약;x;something for diarrhea;noe mot diaré;algo para la diarrea
멀미약|뱃멀미약|배멀미약;x;something for motion sickness;noe mot reisesyke;algo para el mareo
알레르기약|알러지약;x;something for allergies;noe mot allergi;algo para la alergia
반창고|밴드|대일밴드|일회용밴드;x;some plasters;noen plaster;unas tiritas
연고|상처연고;x;some ointment for a wound;en salve til et sår;una pomada para heridas
마스크;m;a face mask/face masks;et munnbind/munnbind;una mascarilla/mascarillas
생리대;x;some sanitary pads;bind;unas compresas
탐폰;x;some tampons;tamponger;unos tampones
체온계;t;a thermometer/thermometers;et termometer/termometre;un termómetro/termómetros
안약|인공눈물;x;some eye drops;øyedråper;un colirio
립밤;t;a lip balm/lip balms;en leppepomade/leppepomader;un bálsamo labial/bálsamos labiales
`;
  // what is in the food, and what makes people ill: Korean ; English ; Norwegian ; Spanish with article
  const FOOD = `
견과류|견과;nuts;nøtter;los frutos secos
땅콩;peanuts;peanøtter;los cacahuetes
호두;walnuts;valnøtter;las nueces
아몬드;almonds;mandler;las almendras
새우;shrimp;reker;las gambas
게;crab;krabbe;el cangrejo
갑각류;crustaceans;skalldyr;los crustáceos
해산물|해물;seafood;sjømat;el marisco
조개|조개류|홍합;mussels and clams;skjell;los moluscos
굴;oysters;østers;las ostras
오징어;squid;blekksprut;los calamares
문어;octopus;blekksprut;el pulpo
생선;fish;fisk;el pescado
날생선|회|날것|생회;raw fish;rå fisk;el pescado crudo
돼지고기;pork;svinekjøtt;el cerdo
소고기|쇠고기;beef;storfekjøtt;la ternera
닭고기|닭;chicken;kylling;el pollo
양고기;lamb;lam;el cordero
순록고기|순록|사슴고기;reindeer;reinkjøtt;la carne de reno
고래고기;whale meat;hvalkjøtt;la carne de ballena
고기|육류;meat;kjøtt;la carne
계란|달걀;eggs;egg;el huevo
우유;milk;melk;la leche
유제품;dairy products;melkeprodukter;los productos lácteos
유당;lactose;laktose;la lactosa
치즈;cheese;ost;el queso
버터;butter;smør;la mantequilla
크림|생크림;cream;fløte;la nata
밀가루|밀;wheat;hvete;el trigo
글루텐;gluten;gluten;el gluten
콩|대두;soy;soya;la soja
고수;coriander;koriander;el cilantro
양파;onion;løk;la cebolla
마늘;garlic;hvitløk;el ajo
오이;cucumber;agurk;el pepino
토마토;tomato;tomat;el tomate
피클;pickles;sylteagurk;los pepinillos
버섯;mushrooms;sopp;las setas
파프리카|피망;bell pepper;paprika;el pimiento
고추|매운고추;chili;chili;la guindilla
올리브;olives;oliven;las aceitunas
가지;aubergine;aubergine;la berenjena
당근;carrots;gulrøtter;la zanahoria
딜;dill;dill;el eneldo
샐러리|셀러리;celery;selleri;el apio
아보카도;avocado;avokado;el aguacate
참깨|깨;sesame;sesam;el sésamo
소스;sauce;saus;la salsa
마요네즈;mayonnaise;majones;la mayonesa
케첩;ketchup;ketchup;el kétchup
머스터드|겨자;mustard;sennep;la mostaza
소금;salt;salt;la sal
설탕;sugar;sukker;el azúcar
후추;pepper;pepper;la pimienta
얼음;ice;is;el hielo
시나몬|계피;cinnamon;kanel;la canela
꿀;honey;honning;la miel
술|알코올|알콜;alcohol;alkohol;el alcohol
카페인;caffeine;koffein;la cafeína
복숭아;peaches;fersken;el melocotón
사과;apples;epler;la manzana
키위;kiwi;kiwi;el kiwi
바나나;bananas;banan;el plátano
레몬;lemon;sitron;el limón
꽃가루;pollen;pollen;el polen
고양이;cats;katter;los gatos
개|강아지;dogs;hunder;los perros
페니실린;penicillin;penicillin;la penicilina
`;
  // our own things: Korean ; English ; Norwegian definite + my ; Spanish
  const OWN = `
지갑;wallet;lommeboken min;la cartera
여권;passport;passet mitt;el pasaporte
휴대폰|핸드폰|폰|스마트폰|휴대전화|전화기;phone;telefonen min;el móvil
가방|핸드백;bag;vesken min;el bolso
배낭|백팩;backpack;ryggsekken min;la mochila
캐리어|여행가방|트렁크;suitcase;kofferten min;la maleta
짐|수하물;luggage;bagasjen min;el equipaje
카드|신용카드|체크카드;bank card;bankkortet mitt;la tarjeta
카드키|방열쇠|방키|열쇠|키;room key;romnøkkelen min;la llave de la habitación
카메라;camera;kameraet mitt;la cámara
결혼반지|반지;wedding ring;gifteringen min;el anillo de boda
시계|손목시계;watch;klokken min;el reloj
안경;glasses;brillene mine;las gafas
이어폰|에어팟|버즈;earphones;øretelefonene mine;los auriculares
모자;hat;luen min;el gorro
장갑;gloves;hanskene mine;los guantes
목도리;scarf;skjerfet mitt;la bufanda
우산;umbrella;paraplyen min;el paraguas
표|티켓;ticket;billetten min;el billete
탑승권;boarding pass;boardingkortet mitt;la tarjeta de embarque
선실카드|크루즈카드;cabin card;lugarkortet mitt;la tarjeta del camarote
재킷|자켓|외투|코트|패딩;jacket;jakken min;la chaqueta
`;
  // things that stop working: Korean ; English ; Norwegian ; Spanish
  const KIT = `
샤워기|샤워;The shower;Dusjen;La ducha
에어컨;The air conditioning;Klimaanlegget;El aire acondicionado
난방|히터|보일러|라디에이터;The heating;Varmen;La calefacción
티비|tv|텔레비전;The TV;TV-en;La tele
불|전등|조명|전기;The light;Lyset;La luz
카드키|키|열쇠|방키;The key;Nøkkelen;La llave
엘리베이터|승강기;The lift;Heisen;El ascensor
드라이기|드라이어|헤어드라이어|헤어드라이기;The hairdryer;Hårføneren;El secador
냉장고;The fridge;Kjøleskapet;La nevera
콘센트|플러그;The power socket;Stikkontakten;El enchufe
발권기|티켓기계|표기계;The ticket machine;Billettautomaten;La máquina de billetes
기계|자판기;The machine;Maskinen;La máquina
변기;The toilet;Toalettet;El váter
전자레인지;The microwave;Mikrobølgeovnen;El microondas
세탁기;The washing machine;Vaskemaskinen;La lavadora
인덕션|가스레인지|가스렌지;The stove;Komfyren;La cocina
도어락|잠금장치;The lock;Låsen;La cerradura
금고;The safe;Safen;La caja fuerte
카드|제카드;My card;Kortet mitt;Mi tarjeta
`;
  // Korean ; English ; Norwegian this / next / definite ; Spanish
  const RIDE = `
버스;bus;denne bussen/neste buss/bussen;autobús
트램|노면전차;tram;denne trikken/neste trikk/trikken;tranvía
기차|열차;train;dette toget/neste tog/toget;tren
지하철|전철|메트로;metro;denne T-banen/neste T-bane/T-banen;metro
배|페리|보트|크루즈;boat;denne båten/neste båt/båten;barco
비행기|항공편;flight;dette flyet/neste fly/flyet;vuelo
셔틀버스|셔틀|공항버스;shuttle bus;denne shuttlebussen/neste shuttlebuss/shuttlebussen;autobús lanzadera
`;

  const lines = s => s.trim().split('\n').map(x => x.split(';')), dict = (s, f) => { const m = new Map(); for (const r of lines(s)) { const v = f(r); for (const k of r[0].split('|')) if (!m.has(k)) m.set(k, v); } return m; };
  const AN = w => (/^[aeiou]/i.test(w) && !/^(euro|uni)/i.test(w) ? 'an ' : 'a ') + w;
  const places = dict(PLACE, r => { const [ni, nd] = r[3].split('/'), g = r[4][0], e = r[4].slice(2), bare = ni.replace(/^(en|et|ei) (koreansk )?/, '$2'); return { near: r[1] === '*', en: { d: 'the ' + r[2], i: AN(r[2]), n: 'the nearest ' + r[2] }, no: { d: nd, i: ni, n: 'nærmeste ' + bare }, es: { d: (g === 'f' ? 'la ' : 'el ') + e, i: (g === 'f' ? 'una ' : 'un ') + e, n: (g === 'f' ? 'la ' : 'el ') + e + (g === 'f' ? ' más cercana' : ' más cercano'), b: e } }; });
  const towns = dict(TOWN, r => { const [e, n = r[1], s = r[1]] = r.slice(1); return { en: { d: e, i: e }, no: { d: n, i: n }, es: { d: s, i: s } }; });
  const things = dict(THING, r => { const w = i => { const [e, n, s] = [r[i], r[i + 1], r[i + 2]].map(x => x.split('/')); return { en: e, no: n, es: s }; }; return { k: r[1], ...w(2), alt: r[5]?.startsWith('@') ? { c: r[5].slice(1), ...w(6) } : null }; });
  const foods = dict(FOOD, r => ({ en: r[1], no: r[2], es: r[3], esb: r[3].replace(/^(el|la|los|las) /, '') }));
  const own = dict(OWN, r => ({ en: r[1], no: r[2], es: r[3], pl: /s$/.test(r[1]) && !/ass$/.test(r[1]) }));
  const kit = dict(KIT, r => ({ en: r[1], no: r[2], es: r[3] }));
  const rides = dict(RIDE, r => { const [t, n, d] = r[2].split('/'); return { en: r[1], this: t, next: n, any: n.replace('neste ', ''), def: d, es: r[3] }; });

  /* ---- Korean, written many ways, brought to one form ---- */
  const END = '해|돼|있어|없어|싶어|가|와|타|사|걸려|열어|닫아|떠나|끝나|내려|먹어|마셔|매워|추워|더워|아파|비싸|멀어|맛있어|예뻐|좋아|몰라|고마워|미안해|필요해|봐|줘요|했어|왔어|갔어|났어|렸어|았어|었어|할게|갈게|올게|볼게|먹을게|살게';
  const FIX = [[/비번/g, '비밀번호'], [/와파(?=\s|가|비|있|돼)/g, '와이파이'], 
    [/[?!.,~…·"'“”‘’()\-:;^ㅠㅜㅋㅎ]/g, ' '], [/\bwi\s?fi\b/gi, '와이파이'], [/\batm\b/gi, 'atm'], [/되요/g, '돼요'], [/됬/g, '됐'], [/할께/g, '할게'], [/([을ㄹ갈올살낼먹])께요/g, '$1게요'], [/에요(?=\s|$)/g, '예요'], [/이예요/g, '이에요'], [/어딨/g, '어디 있'], [/어디에\s*있/g, '어디 있'], [/세여|세용|세염/g, '세요'], [/텍스/g, '택스'], [/알러지/g, '알레르기'], [/화장실이요/g, '화장실'],
    [/^\s*((저기요?|혹시|저어?|음+|아+|실례지만|실례합니다만|죄송한데요?|죄송하지만|미안하지만|미안한데요?|그럼|그러면|그리고|근데|그런데|자)\s+)+(?=\S)/, ''], [/(^|\s)(좀|혹시|지금 바로|제발)(?=\s)/g, ' '],
    [/(해|아|어|여|워|려|겨|켜|펴|춰|와|봐|둬|줘|써|꺼|러|려|져|쳐|혀|내|대|돼|서|놔|채|배|세|가|구|빼|까|깎아|싸|풀어|다)\s*(주시겠어요|주시겠습니까|주실래요|주실\s*수\s*(있나요|있어요|있을까요|있으세요|있으신가요|있습니까)|주시면\s*(감사하겠습니다|좋겠어요|안\s*될까요|안\s*돼요)|주십시오|주시죠|줄래요?|줄\s*수\s*(있나요|있어요?|있을까요?)|줘요|줘|주라)(?=\s|$)/g, '$1 주세요'],
    [/(주시겠어요|주시겠습니까|주실래요|주실\s*수\s*(있나요|있어요|있을까요|있으세요|있으신가요|있습니까)|주십시오|부탁해요|부탁해|부탁드려요|부탁드립니다|부탁합니다|부탁드릴게요|부탁드려도\s*될까요)(?=\s|$)/g, ' 주세요'], [/\s(줘요?|줄래요?|주라)(?=\s|$)/g, ' 주세요'],
    [/있(나요|을까요?|습니까|으세요|으신가요|으십니까|죠|는지요|는가요|나|어)(?=\s|$)/g, '있어요'], [/없(나요|을까요|습니까|습니다|죠|어|네요)(?=\s|$)/g, '없어요'],
    [/(인가요|입니까|이에요|이죠|일까요|인지요|이지요|인데요|입니다|이야)(?=\s|$)/g, '예요'], [/(뭐|어디|누구|얼마|언제|거|때)(죠|지요|야|냐|임)(?=\s|$)/g, '$1예요'], [/뭔가요|뭡니까|뭐임|무엇예요/g, '뭐예요'], [/어딘가요|어딥니까|어딘지요/g, '어디예요'], [/얼만가요|얼맙니까/g, '얼마예요'],
    [/(되나요|될까요|됩니까|되죠|되는지요|되는가요|돼|되나|되는데요)(?=\s|$)/g, '돼요'], [/해야\s*(되나요|돼요|하나요|합니까|할까요|되는데요|합니다|하죠)/g, '해야 해요'], [/([가-힣])야\s*(돼요|하나요|합니까|할까요|합니다|하죠)(?=\s|$)/g, '$1야 해요'],
    [/([^가-힣]|[가-힣]\s|어떻게|걸어)가(나요|죠|는\s*거\s*맞아요|는\s*거예요|는\s*건가요|는\s*거\s*맞나요|는\s*건지)(?=\s|$)/g, '$1가요'], [/갑니까/g, '가요'], [/걸리(나요|죠|는지요)|걸릴까요|걸립니까/g, '걸려요'], [/타나요|타죠|탑니까|타면\s*돼요/g, '타요'], [/여나요|엽니까|열죠|여는지요/g, '열어요'], [/닫나요|닫습니까|닫죠/g, '닫아요'], [/(출발하|시작하|영업하|환승하|배송하|운행하|설명하)나요/g, '$1여요'], [/((?:시에|언제|어디서|어떻게|까지|부터|뭐|안|못)\s*)하나요/g, '$1해요'], [/다니나요/g, '다녀요'], [/하여요/g, '해요'], [/오나요|옵니까/g, '와요'], [/(^|\s|서)사나요|삽니까|사죠/g, '$1사요'], [/살\s*수\s*있어요/g, '사요'], [/파나요|팝니까|팔아요|팔죠/g, '있어요'], [/먹나요|먹습니까/g, '먹어요'], [/떠나나요|떠납니까/g, '떠나요'], [/끝나나요|끝납니까/g, '끝나요'], [/내리나요|내립니까/g, '내려요'], [/갈아타나요/g, '갈아타요'], [/만나나요/g, '만나요'], [/받나요/g, '받아요'], [/보이나요/g, '보여요'], [/나오나요/g, '나와요'], [/머무나요|머무르나요/g, '머물러요'],
    [/싶(습니다|은데요|은데|네요|어|거든요)(?=\s|$)/g, '싶어요'], [/(했|왔|갔|났|졌|렸|었|았|였|됐|겼|쳤)(습니다|는데요|는데|거든요|네요|어)(?=\s|$)/g, '$1어요'], [/아픕니다|아픈데요|아프네요/g, '아파요'], [/필요(합니다|한데요|하네요)(?=\s|$)/g, '필요해요'], [/할래요|하겠습니다|하려고요|하려구요/g, '할게요'], [/고장\s*났/g, '고장났'], [/(작동|동작)이?\s*(안\s*(해요|돼요)|하지\s*않아요)|안\s*(켜져요|켜지네요)/g, '안 돼요'], [/잃어\s*버렸/g, '잃어버렸'], [/못\s*먹(습니다|는데요|어)(?=\s|$)/g, '못 먹어요'],
    [new RegExp(`(${END})$`), '$1요'],
  ];
  const clean = s => { s = ` ${String(s).normalize('NFC').toLowerCase()} `; for (const [a, b] of FIX) s = s.replace(/\s+$/, '').replace(a, b); return s.replace(/요요$/, '요').replace(/\s+/g, ' ').trim(); };
  const PART = /(?<=[가-힣a-z0-9])(은|는|이|가|을|를|도|에|에서|으로|로|요)$/, strip = w => (w.length > 1 ? w.replace(PART, '') : w);
  const NUMS = { 한: 1, 하나: 1, 두: 2, 둘: 2, 세: 3, 셋: 3, 네: 4, 넷: 4, 다섯: 5, 여섯: 6 };
  const words = s => clean(s).split(' ').map(strip), key = s => words(s).join(''), bag = s => words(s).sort().join('|');
  const facts = s => [/안(?!녕|내|주|경|약|녕)|못|말고|없|않|마세요|지 마/.test(s), (s.match(/\d+|하나|둘|셋|넷|한(?=\s?(개|잔|병|장|명|번|박))|두(?=\s?(개|잔|병|장|명|번|박))|세(?=\s?(개|잔|병|장|명|번|박))|네(?=\s?(개|잔|병|장|명|번|박))|다섯|여섯/g) || []).map(x => NUMS[x] || x).join()].join();
  const grams = s => { const o = []; for (let i = 0; i < s.length - 1; i++) o.push(s.slice(i, i + 2)); if (s.length === 1) o.push(s); return o; };
  const like = (a, b) => { const A = grams(a), B = [...grams(b)], n = A.length + B.length; let k = 0; for (const x of A) { const i = B.indexOf(x); if (i >= 0) { k++; B.splice(i, 1); } } return n ? (2 * k) / n : 0; };

  const groups = []; for (const l of BANK.trim().split('\n')) { if (l[0] === '#') { groups.push([l.slice(2), []]); continue; } const [ko, en, no, es] = l.split(' = '); groups[groups.length - 1][1].push({ ko: ko.split('|')[0], all: ko.split('|'), en, no, es, g: groups.length - 1 }); }
  // "맛있어요" and "맛있어요?" are two sentences, so questions are kept apart from statements
  const bank = groups.flatMap(g => g[1]), keys = [], exact = { q: new Map(), s: new Map() }, bags = { q: new Map(), s: new Map() }, asked = s => /\?\s*$/.test(s), ko1 = /[가-힣]/;
  for (const b of bank) for (const a of b.all) { const t = asked(a) ? 'q' : 's', k = key(a), g = bag(a); keys.push([k, facts(clean(a)), b, t]); if (!exact[t].has(k)) exact[t].set(k, b); if (!bags[t].has(g)) bags[t].set(g, b); }
  const both = (m, k, q) => (q ? m.q.get(k) || (/주세$/.test(k) ? m.s.get(k) : null) : m.s.get(k) || m.q.get(k)) || null;
  HM.SAY = { groups, bank };

  /* ---- patterns ---- */
  const cap = s => s[0].toUpperCase() + s.slice(1), al = s => s.replace(/^el (?=[a-zñáéíóú])/, 'al ').replace(/^(?!al )/, 'a '), out = (en, no, es) => ({ en: cap(en), no: cap(no), es: /^[¿¡]/.test(es) ? es[0] + cap(es.slice(1)) : cap(es) });
  const PRE = /^(이근처에?|근처에?|주변에?|여기에?|이쪽에?|제일가까운|가장가까운|가까운|제|저희|우리|내|이|저|남편|아내)/, TAIL = /(은|는|이|가|을|를|도|만|에|에서|에는|으로|로|까지|까지는|의|좀|요|쪽으로|쪽)$/;
  const find = (m, w, pre = true) => { if (!w) return null; if (m.has(w)) return m.get(w); const t = w.replace(TAIL, ''); if (t && m.has(t)) return m.get(t); if (pre) { const p = w.replace(PRE, ''); if (p && p !== w) return find(m, p, true); } return null; };
  // a place that is not in the list: the couple's own places and the city lists know its local name
  const named = w => { const n = w.replace(TAIL, ''), x = n.length > 1 && HM.SAY.place?.(n); return x ? { en: { d: x, i: x }, no: { d: x, i: x }, es: { d: x, i: x } } : null; };
  const place = w => find(places, w) || find(towns, w) || named(w), W = { en: ['', 'one', 'two', 'three', 'four', 'five', 'six'], no: ['', 'én', 'to', 'tre', 'fire', 'fem', 'seks'], es: ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis'] };
  const near = p => (p.near ? 'n' : 'd');
  // "커피 두 잔" → two coffees
  const amount = w => {
    w = w.replace(/(만|요|이요)$/, ''); const m = w.match(/^(.+?)(\d+|하나|한|두|둘|세|셋|네|넷|다섯|여섯)(개|잔|병|장|명|인분|조각|접시|캔|봉지|그릇|판|컵|세트|켤레)?$/); let n = 1, c = '', t = find(things, w, false);
    if (!t && m) { t = find(things, m[1], false); n = NUMS[m[2]] || +m[2]; c = m[3] || ''; } if (!t || n < 1 || n > 6) return null; const a = t.alt && c && t.alt.c.includes(c) ? t.alt : t, f = l => (n === 1 || !a[l][1] ? a[l][0] : `${W[l][n]} ${a[l][1]}`); return { en: f('en'), no: f('no'), es: f('es') };
  };
  const list = w => { const L = w.split(/(?:이랑|랑|하고|그리고|(?<=[개잔병장나둘셋])와|(?<=[가-힣])과(?=[가-힣]{2})|,)/).filter(Boolean).map(amount); return L.length && L.length < 5 && L.every(Boolean) ? L : null; };
  const and = (L, l) => { const w = { en: ' and ', no: ' og ', es: ' y ' }[l], x = L.map(i => i[l]); return x.length < 2 ? x[0] : x.slice(0, -1).join(', ') + w + x[x.length - 1]; };
  const many2 = t => ({ en: t.en[1].replace(/^pairs of /, ''), no: t.no[1].replace(/^par /, ''), es: t.es[1].replace(/^pares de /, '') });
  const have = t => (t.k === 'm' ? many2(t) : { en: t.k === 'd' ? t.en[0].replace(/^an? (glass|cup|bottle|portion|plate|piece) of |^an? /, '') : t.k === 'f' ? t.en[1] : t.k === 'x' ? t.en[0].replace(/^some /, '') : t.en[0], no: t.k === 'd' ? t.no[0].replace(/^(en|et) (glass |kopp |flaske )?/, '') : t.k === 'f' ? t.no[1] : t.no[0].replace(/^(litt|noen) /, ''), es: t.k === 'd' ? t.es[0].replace(/^(un|una) (copa de |vaso de |botella de |botellín de )?/, '') : t.k === 'f' ? t.es[1] : t.k === 'x' ? t.es[0].replace(/^(unos|unas) /, '') : t.es[0] });
  const HOUR = { 한: 1, 두: 2, 세: 3, 네: 4, 다섯: 5, 여섯: 6, 일곱: 7, 여덟: 8, 아홉: 9, 열: 10, 열한: 11, 열두: 12 }, HN = ['', 'ett', 'to', 'tre', 'fire', 'fem', 'seks', 'sju', 'åtte', 'ni', 'ti', 'elleve', 'tolv'], HS = ['', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
  // "내일 아침 6시 반" → tomorrow at half past six
  const when = s => {
    const m = s.match(/(오늘|내일|모레)?\s*(새벽|아침|오전|낮|점심|오후|저녁|밤)?\s*에?\s*(\d{1,2}|열한|열두|한|두|세|네|다섯|여섯|일곱|여덟|아홉|열)\s*(?:시(?!간)|:)\s*(반|\d{1,2})?\s*분?/); if (!m) return null; let h = HOUR[m[3]] || +m[3]; const half = m[4] === '반' || m[4] === '30', mi = half ? 30 : +(m[4] || 0), p = m[2] || ''; if (h > 23 || mi > 59 || !h) return null;
    const pm = h > 12 || /오후|저녁|밤/.test(p) || (/낮|점심/.test(p) && h < 6), am = /새벽|아침|오전/.test(p); if (h > 12) h -= 12; const part = am ? 0 : pm ? (/저녁|밤/.test(p) || h >= 6 ? 2 : 1) : -1, nx = h % 12 + 1;
    const day = m[1] === '내일' ? ['tomorrow', 'i morgen', 'mañana'] : m[1] === '모레' ? ['the day after tomorrow', 'i overmorgen', 'pasado mañana'] : part === 2 ? ['tonight', 'i kveld', 'esta noche'] : m[1] ? ['today', 'i dag', 'hoy'] : ['', '', ''], said = part === 2 && !/내일|모레/.test(m[1] || '');
    const t = [`at ${h}${mi ? ':' + String(mi).padStart(2, '0') : ''}${am ? ' a.m.' : pm && !said ? ' p.m.' : ''}`, half ? `klokka halv ${HN[nx]}` : mi ? `klokka ${pm && h < 12 ? h + 12 : h}.${String(mi).padStart(2, '0')}` : `klokka ${HN[h]}`, `a la${h === 1 ? '' : 's'} ${HS[h]}${half ? ' y media' : mi === 15 ? ' y cuarto' : mi ? ` y ${mi}` : ''}`], fin = said ? ['', ''] : [['', ''], [' om morgenen', ' de la mañana'], [' om ettermiddagen', ' de la tarde'], [' om kvelden', ' de la noche']][part + 1];
    if (day[1] === 'i morgen' && am) { day[1] = 'i morgen tidlig'; fin[0] = ''; }
    return { rest: s.replace(m[0], ' ').replace(/^\s*에\s*/, ''), en: `${day[0]} ${t[0]}`.trim(), no: `${day[1]} ${t[1]}${fin[0]}`.trim(), es: `${day[2]} ${t[2]}${fin[1]}`.trim(), day: day[0] };
  };
  const PPL = s => { const m = s.match(/(\d+|한|두|세|네|다섯|여섯)\s*(명|사람)/); return m ? NUMS[m[1]] || +m[1] : 2; };
  // names the way passports usually write them
  const SUR = { 김: 'Kim', 이: 'Lee', 박: 'Park', 최: 'Choi', 정: 'Jeong', 강: 'Kang', 조: 'Cho', 윤: 'Yoon', 장: 'Jang', 임: 'Lim', 한: 'Han', 오: 'Oh', 서: 'Seo', 신: 'Shin', 권: 'Kwon', 황: 'Hwang', 안: 'Ahn', 송: 'Song', 류: 'Ryu', 유: 'Yoo', 홍: 'Hong', 전: 'Jeon', 고: 'Ko', 문: 'Moon', 양: 'Yang', 손: 'Son', 배: 'Bae', 백: 'Baek', 허: 'Heo', 남: 'Nam', 심: 'Shim', 노: 'Noh', 하: 'Ha', 곽: 'Kwak', 성: 'Sung', 차: 'Cha', 주: 'Joo', 우: 'Woo', 구: 'Koo', 민: 'Min', 나: 'Na', 진: 'Jin', 지: 'Ji', 엄: 'Eom', 채: 'Chae', 원: 'Won', 천: 'Cheon', 방: 'Bang', 공: 'Kong', 현: 'Hyun', 함: 'Ham', 변: 'Byun', 염: 'Yeom', 여: 'Yeo', 추: 'Choo', 도: 'Do', 소: 'So', 석: 'Seok', 선: 'Sun', 설: 'Seol', 마: 'Ma', 길: 'Gil', 연: 'Yeon', 위: 'Wi', 표: 'Pyo', 명: 'Myung', 기: 'Ki', 반: 'Ban', 라: 'Ra', 왕: 'Wang', 금: 'Keum', 옥: 'Ok', 육: 'Yook', 인: 'In', 맹: 'Maeng', 제: 'Je', 모: 'Mo', 탁: 'Tak', 국: 'Kook', 어: 'Eo', 은: 'Eun', 편: 'Pyun', 용: 'Yong', 예: 'Ye', 경: 'Kyung', 봉: 'Bong', 사: 'Sa', 부: 'Boo', 가: 'Ka', 복: 'Bok', 태: 'Tae', 목: 'Mok' };
  const SAID = {}, rr = s => { if (!ko1.test(s)) return cap(s); const o = rom(s); SAID[o] = s; return o; }, rom = s => { const C = 'g,kk,n,d,tt,r,m,b,pp,s,ss,,j,jj,ch,k,t,p,h'.split(','), V = 'a,ae,ya,yae,eo,e,yeo,ye,o,wa,wae,oe,yo,u,wo,we,wi,yu,eu,ui,i'.split(','), F = ',k,k,k,n,n,n,t,l,k,m,l,l,l,p,l,m,p,p,t,t,ng,t,t,k,t,p,t'.split(','), r = t => cap([...t].map(c => { const u = c.charCodeAt(0) - 44032; return u >= 0 && u < 11172 ? C[Math.floor(u / 588)] + V[Math.floor((u % 588) / 28)] + F[u % 28] : c; }).join('')); return s.length === 3 && SUR[s[0]] ? `${r(s.slice(1))} ${SUR[s[0]]}` : r(s); };
  const WHO = [[/^(제|저희|우리)?남편(은|는|이|이가|한테)?/, ['My husband', 'Mannen min', 'Mi marido']], [/^(제|저희|우리)?(아내|와이프)(은|는|가|한테)?/, ['My wife', 'Kona mi', 'Mi mujer']], [/^(제가|저는|전|나는|저)/, null]];
  const who = s => { for (const [r, w] of WHO) if (r.test(s)) { const t = s.replace(r, ''); if (t) return [w, t]; } return [null, s]; };
  const VEH = '버스|트램|기차|열차|지하철|전철|메트로|배|페리|셔틀버스|셔틀|공항버스|보트|크루즈', BY = { 걸어서: [' on foot', ' til fots', ' andando'], 버스로: [' by bus', ' med buss', ' en autobús'], 택시로: [' by taxi', ' med taxi', ' en taxi'], 차로: [' by car', ' med bil', ' en coche'], 기차로: [' by train', ' med tog', ' en tren'], 트램으로: [' by tram', ' med trikk', ' en tranvía'] }, GOOD = { 카페: ['a good café', 'en god kafé', 'una buena cafetería'], 바: ['a good bar', 'en god bar', 'un buen bar'], 술집: ['a good bar', 'en god bar', 'un buen bar'], 빵집: ['a good bakery', 'et godt bakeri', 'una buena panadería'] };

  const RULES = [
    // where is …
    [/^(.+?)(은|는|이|가)?(어디예요|어디있어요|어디쪽예요|어디쯤예요|어디로가야해요|어디로가면돼요|어디로가요)$/, m => { const p = place(m[1]); return p && out(`Where is ${p.en[near(p)] || p.en.d}?`, `Hvor er ${p.no[near(p)] || p.no.d}?`, `¿Dónde está ${p.es[near(p)] || p.es.d}?`); }],
    // where can I buy …
    [/^(.+?)(은|는|을|를)?(어디서사요|어디사요|어디있어요|어디서있어요|어디서구할수있어요|어디서구해요|있는데가어디예요|있는곳이어디예요|사려면어디로가야해요)$/, m => { const t = find(things, m[1]); if (!t) return null; const h = have(t); return out(`Where can I buy ${h.en}?`, `Hvor kan jeg kjøpe ${h.no}?`, `¿Dónde puedo comprar ${h.es}?`); }],
    // the bus to …
    [new RegExp(`^(.+?)(로|으로|에|까지)?가는(${VEH})(은|는|이|가|를|을)?(어디서타요|어디서와요|어디예요|어디있어요|타는곳이어디예요|어디서출발해요)$`), m => { const p = place(m[1]), r = rides.get(m[3]); return p && out(`Where does the ${r.en} to ${p.en.d} leave from?`, `Hvor går ${r.def} til ${p.no.d} fra?`, `¿De dónde sale el ${r.es} ${al(p.es.d)}?`); }],
    [new RegExp(`^(.+?)(로|으로|에|까지)?가는(다음)?(${VEH})(은|는|이|가)?(몇시예요|몇시에있어요|언제와요|언제있어요|언제예요|몇시에와요|몇시에출발해요|언제출발해요|몇시에떠나요|언제떠나요)$`), m => { const p = place(m[1]), r = rides.get(m[4]); return p && out(`When is the next ${r.en} to ${p.en.d}?`, `Når går ${r.next} til ${p.no.d}?`, `¿Cuándo sale el próximo ${r.es} ${al(p.es.d)}?`); }],
    [new RegExp(`^(.+?)(로|으로|에|까지)?가는(${VEH})(은|는|이|가)?있어요$`), m => { const p = place(m[1]), r = rides.get(m[3]); return p && out(`Is there a ${r.en} to ${p.en.d}?`, `Går det ${r.any} til ${p.no.d}?`, `¿Hay algún ${r.es} ${al(p.es.d)}?`); }],
    [new RegExp(`^(${VEH})(은|는|을|를)?어디서(타요|타야해요|출발해요)$`), m => { const r = rides.get(m[1]); return out(`Where does the ${r.en} leave from?`, `Hvor går ${r.def} fra?`, `¿De dónde sale el ${r.es}?`); }],
    [new RegExp(`^다음(${VEH}|비행기)(은|는|이|가)?(몇시예요|몇시에있어요|언제와요|언제있어요|언제예요|몇시에와요|몇시에출발해요|언제출발해요)$`), m => { const r = rides.get(m[1]); return out(`When is the next ${r.en}?`, `Når går ${r.next}?`, `¿Cuándo sale el próximo ${r.es}?`); }],
    [new RegExp(`^(이거|이건|이|저)?(${VEH})?(은|는|이|가)?(.+?)(에|로|으로|까지|행)?(가요|가는버스예요|가는거예요|행예요|가는거맞아요|가는버스맞아요)$`), m => { if ((!m[1] && !m[2]) || /어떻게|걸어서|언제|몇시/.test(m[4])) return null; const p = place(m[4]), r = rides.get(m[2] || '버스'); return p && out(`Does this ${r.en} go to ${p.en.d}?`, `Går ${r.this} til ${p.no.d}?`, `¿Este ${r.es} va ${al(p.es.d)}?`); }],
    [new RegExp(`^(이거|이건|이|저)?(${VEH})?(은|는|이|가)?어디(로|까지|에)?가(요|는거예요|는버스예요)$`), m => { if (!m[1] && !m[2]) return null; const r = rides.get(m[2] || '버스'); return out(`Where does this ${r.en} go?`, `Hvor går ${r.this}?`, `¿Adónde va este ${r.es}?`); }],
    [new RegExp(`^(${VEH}|비행기)(를|을)?놓쳤어요$`), m => { const r = rides.get(m[1]); return out(`We missed our ${r.en}`, `Vi rakk ikke ${r.def}`, `Hemos perdido el ${r.es}`); }],
    // how do we get to …, how long does it take
    [/^(여기서)?(.+?)(까지|에|로|으로|까지는)?(어떻게가요|어떻게가면돼요|어떻게가야해요|가는길좀알려주세요|가는길알려주세요|가려면어떻게해야해요|가려면어떻게해요|가려면어떻게가야해요|가는길이어디예요)$/, m => { const p = place(m[2]); return p && out(`How do we get to ${p.en[near(p)] || p.en.d}?`, `Hvordan kommer vi oss til ${p.no[near(p)] || p.no.d}?`, `¿Cómo se va ${al(p.es[near(p)] || p.es.d)}?`); }],
    [/^(여기서)?(.+?)(까지|에|로|으로)(는)?(걸어서|버스로|택시로|차로|기차로|트램으로)?(얼마나걸려요|몇분걸려요|오래걸려요|시간이얼마나걸려요|몇시간걸려요|가는데얼마나걸려요)$/, m => { const p = place(m[2]), h = BY[m[5]] || ['', '', '']; return p && out(`How long does it take to get to ${p.en.d}${h[0]}?`, `Hvor lang tid tar det til ${p.no.d}${h[1]}?`, `¿Cuánto se tarda en llegar ${al(p.es.d)}${h[2]}?`); }],
    [/^(여기서)?(.+?)(까지|으로|로|에)(는)?(걸어서갈수있어요|걸어갈수있어요|걸어서가요|걸어갈만해요)$/, m => { const p = place(m[2]); return p && out(`Can we walk to ${p.en.d}?`, `Kan vi gå til ${p.no.d}?`, `¿Se puede ir andando ${al(p.es.d)}?`); }],
    [/^(여기서)?(.+?)(까지|으로|로|에)(택시|택시로|가는데|가면)?(얼마예요|얼마나나와요|얼마정도예요|요금이얼마예요|얼마정도나와요)$/, m => { const p = place(m[2]); return p && out(`How much is it to ${p.en.d}?`, `Hvor mye koster det til ${p.no.d}?`, `¿Cuánto cuesta ir ${al(p.es.d)}?`); }],
    [/^(.+?)(까지|으로|로|에)가주세요$/, m => { const p = place(m[1]); return p && out(`To ${p.en.d}, please`, `Til ${p.no.d}, takk`, `${al(p.es.d)}, por favor`); }],
    [/^(.+?)(까지|으로|로|에)?(가고싶어요|갈거예요|갈게요|가려고해요)$/, m => { const p = place(m[1]); return p && out(`We'd like to go to ${p.en.d}`, `Vi vil gjerne dra til ${p.no.d}`, `Queremos ir ${al(p.es.d)}`); }],
    [/^(?:여기서)?(.+?)(은|는|이|가)?(여기서)?(멀어요|가까워요|많이멀어요)$/, m => { const p = place(m[1]); return p && out(`Is ${p.en.d} far from here?`, `Er det langt til ${p.no.d}?`, `¿Está lejos ${p.es.d}?`); }],
    [/^(.+?)(은|는|이|가)?(몇시에|언제|몇시까지|몇시부터)(문)?(열어요|닫아요|해요|영업해요|이용할수있어요|쓸수있어요)$/, m => { const p = place(m[1]), o = !/닫/.test(m[5]) && !/까지/.test(m[3]); return p && out(`What time does ${p.en.d} ${o ? 'open' : 'close'}?`, `Når ${o ? 'åpner' : 'stenger'} ${p.no.d}?`, `¿A qué hora ${o ? 'abre' : 'cierra'} ${p.es.d}?`); }],
    [/^(이근처|근처|주변|여기근처|이근처에서|근처에서)?(에|에있는)?(맛집|맛있는식당|괜찮은식당|좋은식당|맛있는데|맛있는곳|맛있는집|식당|카페|좋은카페|바|술집|빵집)(을|를|은|는|이)?(추천해주세요|추천|어디예요|있어요|알려주세요)$/, m => { if (!m[1] && !/추천|맛|좋은|괜찮/.test(m[0])) return null; const k = GOOD[m[3].replace('좋은', '')] || ['a good restaurant', 'en god restaurant', 'un buen restaurante']; return out(`Could you recommend ${k[0]} near here?`, `Kan du anbefale ${k[1]} i nærheten?`, `¿Me puede recomendar ${k[2]} cerca de aquí?`); }],
    // allergies and what is in the food
    [/^(.+?)(에|에는)?(알레르기|알레르기가|알레르기도)(가)?있어요$/, m => { const [w, r] = who(m[1]), f = find(foods, r); return f && (w ? out(`${w[0]} is allergic to ${f.en}`, `${w[1]} er allergisk mot ${f.no}`, `${w[2]} tiene alergia ${al(f.es)}`) : out(`I'm allergic to ${f.en}`, `Jeg er allergisk mot ${f.no}`, `Tengo alergia ${al(f.es)}`)); }],
    [/^(.+?)(을|를|은|는)?(못먹어요|안먹어요|먹으면안돼요|못마셔요|안마셔요)$/, m => { const [w, r] = who(m[1]), f = find(foods, r), d = /마셔/.test(m[3]) || /술|알코올|우유|카페인/.test(r), v = d ? ['drink', 'drikke', 'beber'] : ['eat', 'spise', 'comer']; if (f && /^안/.test(m[3])) return w ? out(`${w[0]} doesn't ${v[0]} ${f.en}`, `${w[1]} ${d ? 'drikker' : 'spiser'} ikke ${f.no}`, `${w[2]} no ${d ? 'bebe' : 'come'} ${f.esb}`) : out(`I don't ${v[0]} ${f.en}`, `Jeg ${d ? 'drikker' : 'spiser'} ikke ${f.no}`, `No ${d ? 'bebo' : 'como'} ${f.esb}`); return f && (w ? out(`${w[0]} can't ${v[0]} ${f.en}`, `${w[1]} kan ikke ${v[1]} ${f.no}`, `${w[2]} no puede ${v[2]} ${f.esb}`) : out(`I can't ${v[0]} ${f.en}`, `Jeg kan ikke ${v[1]} ${f.no}`, `No puedo ${v[2]} ${f.esb}`)); }],
    [/^(이거안에|이음식에|이요리에|이안에|여기안에|이거에|여기에|이거|여기|안에)?(.+?)(이|가|은|는|도)?(들어있어요|들어가요|들었어요|들어갔어요|들어가있어요)$/, m => { const f = find(foods, m[2]); return f && out(`Does this have ${f.en} in it?`, `Er det ${f.no} i dette?`, `¿Esto lleva ${f.esb}?`); }],
    [/^(.+?)(은|는|을|를)?(빼주세요|빼고주세요|넣지마세요|넣지말아주세요|없이주세요|안넣어주세요|빼고해주세요|없이해주세요|넣지말고주세요)$/, m => { const L = m[1].split(/이랑|랑|하고|와|과/).filter(Boolean).map(x => find(foods, x)); return L.length && L.every(Boolean) ? out(`Without ${L.map(f => f.en).join(' and ')}, please`, `Uten ${L.map(f => f.no).join(' og ')}, takk`, `Sin ${L.map(f => f.esb).join(' ni ')}, por favor`) : null; }],
    // our things
    [/^(.+?)(을|를|이|가)?(잃어버렸어요|잃어버린것같아요|없어졌어요|분실했어요|안보여요)$/, m => { const [w, r] = who(m[1]), o = find(own, r); return o && !w ? out(`I've lost my ${o.en}`, `Jeg har mistet ${o.no}`, `He perdido ${o.es}`) : null; }],
    [/^(.+?)에(.+?)(을|를)?(두고왔어요|놓고왔어요|두고내렸어요|놓고내렸어요|두고온것같아요)$/, m => { const o = find(own, m[2]), r = rides.get(m[1]) || (m[1] === '택시' ? { en: 'taxi', def: 'taxien', es: 'taxi' } : null), p = r ? null : place(m[1]) || (/^방$|객실/.test(m[1]) ? { en: { d: 'our room' }, no: { d: 'rommet vårt' }, es: { d: 'la habitación' } } : null); return o && (r ? out(`I left my ${o.en} on the ${r.en}`.replace('on the taxi', 'in the taxi'), `Jeg har glemt ${o.no} på ${r.def}`.replace('på taxien', 'i taxien'), `Me he dejado ${o.es} en el ${r.es}`) : p && !named(m[1]) ? out(`I left my ${o.en} at ${p.en.d}`.replace('at our room', 'in our room'), `Jeg har glemt ${o.no} på ${p.no.d}`, `Me he dejado ${o.es} en ${p.es.d}`) : null); }],
    [/^(.+?)(을|를|이|가)?(두고왔어요|놓고왔어요)$/, m => { const o = find(own, m[1]); return o && out(`I left my ${o.en} behind`, `Jeg har glemt ${o.no}`, `Me he dejado ${o.es}`); }],
    [/^(.+?)(을|를|이|가)?(도둑맞았어요|훔쳐갔어요|누가훔쳐갔어요|소매치기당했어요|털렸어요)$/, m => { const o = find(own, m[1]); return o && out(`My ${o.en} ${o.pl ? 'were' : 'was'} stolen`, `Noen har stjålet ${o.no}`, `Me han robado ${o.es}`); }],
    [/^(.+?)(이|가|은|는)?(안돼요|고장났어요|안켜져요|고장난것같아요|안나와요)$/, m => { const k = find(kit, m[1], false); return k && out(`${k.en} isn't working`, `${k.no} virker ikke`, `${k.es} no funciona`); }, 's'],
    // prices
    [/^(입장료|입장권|티켓|표)(은|는|이|가)?얼마예요$/, () => out('How much is the entrance fee?', 'Hva koster inngangsbilletten?', '¿Cuánto cuesta la entrada?')],
    [/^(이|저)?(.+?)(은|는|이|가)?(한개에|하나에|한잔에)?(얼마예요)$/, m => { const a = amount(m[2]); return a && out(`How much is ${a.en}?`, `Hva koster ${a.no}?`, `¿Cuánto cuesta ${a.es}?`); }],
    // may I have …, do you have …, I need …
    [/^(.+?)말고(.+?)(으로|로)?(주세요|할게요)$/, m => { const a = find(things, m[1]) || find(foods, m[1]), b = amount(m[2]); if (!a || !b) return null; const h = a.k ? have(a) : { en: a.en, no: a.no, es: a.esb }; return out(`${b.en} instead of ${h.en}, please`, `${b.no} i stedet for ${h.no}, takk`, `${b.es} en vez de ${h.es}, por favor`); }],
    [/^(.+?)더(갖다|가져다)?(주세요|주문할게요|시킬게요)$/, m => { if (!/(하나|둘|셋|넷|[한두세네](개|잔|병|장|인분|조각|접시|캔|컵)|\d+(개|잔|병|장|인분))$/.test(m[1])) return null; const a = amount(m[1]); return a && out(`${a.en.replace(/^an? /, 'one more ').replace(/^(two|three|four|five|six) /, '$1 more ')}, please`, `${a.no} til, takk`, `${a.es} más, por favor`); }],
    [/^(.+?)(을|를|은|는)?(더|조금더|좀더)(갖다)?주세요$/, m => { const t = find(things, m[1]); if (!t) return null; const u = t.k === 'x' || t.k === 'd', h = have(t); return out(`Some more ${u ? h.en : t.en[1] || t.en[0]}, please`, `${u ? 'Litt mer ' + h.no : 'Flere ' + (t.no[1] || t.no[0])}, takk`, `Más ${u ? h.es : t.es[1] || t.es[0]}, por favor`); }],
    [/^(.+?)(을|를|은|는|로|으로)?(갖다|가져다|추가로|추가)?(주세요|할게요|주문할게요|시킬게요|먹을게요|마실게요|추가할게요)$/, m => { const L = list(m[1]); return L && out(`${and(L, 'en')}, please`, `${and(L, 'no')}, takk`, `${and(L, 'es')}, por favor`); }],
    [/^(.+?)(만)?$/, m => { if (!/(하나|둘|셋|넷|[한두세네](개|잔|병|장|인분|조각|접시|캔|컵)|\d+(개|잔|병|장|인분))(요|이요)?$/.test(m[1])) return null; const L = list(m[1]); return L && out(`${and(L, 'en')}, please`, `${and(L, 'no')}, takk`, `${and(L, 'es')}, por favor`); }],
    [/^(이근처에|근처에|주변에|이근처|근처|여기에|여기)?(.+?)(은|는|이|가|도)?(있어요)$/, m => { const nr = /근처|주변/.test(m[1] || ''), p = find(places, m[2]); if (p) return nr || p.near ? out(`Is there ${p.en.i} near here?`, `Er det ${p.no.i} i nærheten?`, `¿Hay ${p.es.i} cerca de aquí?`) : out(`Is there ${p.en.i} here?`, `Er det ${p.no.i} her?`, `¿Hay ${p.es.i} aquí?`); const t = find(things, m[2]), f = !t && find(foods, m[2]); if (!t && !f) return null; const h = t ? have(t) : { en: f.en, no: f.no, es: f.esb }; return out(`Do you have ${h.en}?`, `Har dere ${h.no}?`, `¿Tienen ${h.es}?`); }],
    [/^(방에|저희방에|우리방에|화장실에)?(.+?)(이|가|은|는|도)?(없어요|다떨어졌어요|떨어졌어요|부족해요)$/, m => { const o = !m[1] && m[4] === '없어요' && find(own, m[2]); if (o) return out(`I can't find my ${o.en}`, `Jeg finner ikke ${o.no}`, `No encuentro ${o.es}`); const t = find(things, m[2]); if (!t) return null; const h = t.k === 't' || t.k === 'm' ? many2(t) : have(t); return out(`We don't have any ${h.en}`, `Vi mangler ${h.no}`, `No tenemos ${h.es}`); }],
    [/^(이근처에|근처에|여기에|여기)?(.+?)(은|는|이|가)?없어요$/, m => { const p = find(places, m[2]); return p && out(`Is there ${p.en.i} ${p.near ? 'near here' : 'here'}?`, `Er det ${p.no.i} ${p.near ? 'i nærheten' : 'her'}?`, `¿Hay ${p.es.i} ${p.near ? 'cerca de aquí' : 'aquí'}?`); }, 'q'],
    [/^(.+?)(이|가|은|는|도)?필요해요$/, m => { const a = amount(m[1]); return a && out(`We need ${a.en}`, `Vi trenger ${a.no}`, `Necesitamos ${a.es}`); }],
    [/^(.+?)(을|를|은|는)?(사고싶어요|사려고요|찾고있어요|찾아요|사러왔어요|찾는데요|찾고있는데요)$/, m => { const p = find(places, m[1]), t = !p && find(things, m[1]); if (p) return /찾/.test(m[3]) ? out(`We're looking for ${p.en.i}`, `Vi ser etter ${p.no.i}`, `Estamos buscando ${p.es.i}`) : null; if (!t) return null; const h = t.k === 't' ? { en: t.en[0], no: t.no[0], es: t.es[0] } : have(t); return out(`I'm looking for ${h.en}`, `Jeg ser etter ${h.no}`, `Estoy buscando ${h.es}`); }],
    [/^(.+?)(을|를|은|는)?(빌릴수있어요|빌려주세요|빌리고싶어요)$/, m => { const a = amount(m[1]); return a && out(`Could we borrow ${a.en}?`, `Kan vi låne ${a.no}?`, `¿Nos puede dejar ${a.es}?`); }],
    [/^(이거|이옷)?(xs|s|m|l|xl|에스|엠|엘|스몰|미디엄|라지)(사이즈)?(로|으로)?(은|는)?(있어요|주세요)$/, m => { const z = { 에스: 's', 스몰: 's', 엠: 'm', 미디엄: 'm', 엘: 'l', 라지: 'l' }[m[2]] || m[2], w = { s: 'small', m: 'medium', l: 'large' }[z] || z.toUpperCase(); return out(`Do you have this in ${w}?`, `Har dere denne i ${w}?`, `¿Lo tienen en la talla ${z.toUpperCase()}?`); }],
    [/^(저희|우리|제)?(방|객실)?(번호)?(은|는|가)?(\d{3,4})(호|호실|번)?(예요|요)?$/, m => (m[2] || m[6] ? out(`Our room number is ${m[5]}`, `Romnummeret vårt er ${m[5]}`, `Nuestra habitación es la ${m[5]}`) : null)],
    [/^(여기에|여기서|저희는?|신혼여행으로)*(이틀|사흘|나흘|닷새|일주일|이주일|이주|(\d{1,2})(일|박|주))(동안|간)?(있어요|있을거예요|여행해요|머물러요|지내요|묵어요)$/, m => { const n = { 이틀: 2, 사흘: 3, 나흘: 4, 닷새: 5 }[m[2]] || (m[4] === '주' ? 0 : +m[3]), wk = /주/.test(m[2]) ? +m[3] || (m[2] === '일주일' ? 1 : 2) : 0, N = m[4] === '박'; if (!n && !wk) return null; const e = wk ? (wk === 1 ? 'a week' : `${W.en[wk] || wk} weeks`) : `${W.en[n] || n} ${N ? 'night' : 'day'}${n > 1 ? 's' : ''}`, o = wk ? (wk === 1 ? 'en uke' : `${W.no[wk] || wk} uker`) : `${W.no[n] || n} ${N ? (n > 1 ? 'netter' : 'natt') : n > 1 ? 'dager' : 'dag'}`, x = wk ? (wk === 1 ? 'una semana' : `${W.es[wk] || wk} semanas`) : `${n === 1 ? (N ? 'una' : 'un') : W.es[n] || n} ${N ? 'noche' : 'día'}${n > 1 ? 's' : ''}`; return out(`We're staying for ${e}`, `Vi blir her i ${o}`, `Nos quedamos ${x}`); }],
    // names
    [/^(저는|제가|저희는)?([가-힣]{2,4}?)(이름)?(으로|로)예약(했어요|돼있어요|되어있어요)$/, m => (m[3] || (m[2].length === 3 && SUR[m[2][0]] && !/^(이메일|여행사|인터넷|한국어|전화로)/.test(m[2])) ? (n => out(`The booking is under ${n}`, `Bestillingen står på ${n}`, `La reserva está a nombre de ${n}`))(rr(m[2].replace(/(?<=[가-힣]{2})이$/, ''))) : null)],
    [/^(제|저의|예약자)?이름(은|이)(.+?)(예요|라고해요|이라고해요)$/, m => { const n = m[3].replace(/(?<=[가-힣]{2})이$/, ''); return /^(뭐|무엇|어떻게)/.test(n) || n.length > 12 ? null : out(`My name is ${rr(n)}`, `Jeg heter ${rr(n)}`, `Me llamo ${rr(n)}`); }],
  ];
  const timed = c => {
    const w = when(c); if (!w) return null; const r = w.rest.replace(/\s/g, '');
    if (/택시.*(불러|예약|잡아|부르)/.test(r)) return out(`Could you book us a taxi ${w.en}, please?`, `Kan du bestille en taxi til oss ${w.no}?`, `¿Nos puede pedir un taxi para ${w.es}, por favor?`.replace(/para a la(s?) /, 'para la$1 '));
    if (/깨워|모닝콜/.test(r) && !/오로라/.test(r)) return out(`Could you wake us up ${w.en}, please?`, `Kan dere vekke oss ${w.no}?`, `¿Nos puede despertar ${w.es}, por favor?`);
    if (/^(저녁|점심|식사)?(에)?((\d+|한|두|세|네|다섯|여섯)(명|사람)(으로|이)?)?(자리|테이블)?(을|를)?예약(하고싶|돼요|할수있|해주|할게|가능)/.test(r)) { const n = PPL(c); return out(`I'd like to book a table for ${W.en[n] || n} ${w.en}, please`, `Jeg vil gjerne bestille et bord til ${W.no[n] || n} ${w.no}`, `Quiero reservar una mesa para ${W.es[n] || n} ${w.es}, por favor`); }
    if (/^(에|로)?(두명|2명)?예약(했어요|하고왔어요|이있어요|자예요)$/.test(r)) return out(`We have a reservation ${w.en}`, `Vi har en reservasjon ${w.no}`, `Tenemos una reserva ${w.es}`);
    if (/^(에)?투어(를|을)?예약(했어요|하고왔어요|이있어요)$/.test(r)) return out(`We've booked a tour ${w.en}`, `Vi har bestilt en tur ${w.no}`, `Hemos reservado una excursión ${w.es}`);
    if (/^(에|로)?(예약|시간)?(을|를)?(바꿔주세요|변경해주세요|바꿀수있어요|바꾸고싶어요|변경하고싶어요)$/.test(r)) return out(`Could you change our booking to ${w.en.replace(/^at /, '')}?`, `Kan du endre bestillingen til ${w.no}?`, `¿Puede cambiar la reserva para ${w.es}?`.replace(/para a la(s?) /, 'para la$1 '));
    return null;
  };

  /* ---- one entry point ---- */
  const cache = new Map(), REQ = /주세요\s*$/;
  // one sentence that is certain, or null
  const one = text => {
    const q = asked(text), c = clean(text); if (!c) return null; const k = key(text); let r = both(exact, k, q) || both(bags, bag(text), q); if (r) return r; r = timed(c); const t = when(c);
    if (!r && !t) { const flat = c.replace(/\s/g, ''); for (const [re, go, only] of RULES) { if (only === 'q' && !q) continue; const m = flat.match(re), x = m && go(m); if (x && (!q || REQ.test(c) || /\?$/.test(x.en))) { r = x; break; } } }
    if (r) return { ko: text.trim(), made: 1, ...r }; const m = text.trim().match(/^(여기(?:는|서|요)?|혹시|근데|그런데|일단|그럼|그러면|저기|아|어|음)[,\s]+(.{3,})$/); return m ? one(m[2]) : null;
  };
  // several sentences in one go: "안녕하세요 체크인할게요"
  const many = (w, n = 0) => { const s = w.join(' '), r = one(s); if (r) return [r]; if (n > 3) return null; for (let i = w.length - 1; i > 0; i--) { const a = one(w.slice(0, i).join(' ')); if (!a) continue; const b = many(w.slice(i), n + 1); if (b) return [a, ...b]; } return null; };
  const join = (L, l) => L.map((x, i) => x[l] + (i < L.length - 1 && !/[?!.]$/.test(x[l]) ? '.' : '')).join(' ');
  // find(text): {sure} when the whole text is certain, and near: similar ready sentences
  HM.SAY.find = text => {
    text = String(text || '').trim(); const c = clean(text), id = c + asked(text); if (!c) return { sure: null, near: [] }; if (cache.has(id)) return cache.get(id);
    const k = key(text), f = facts(c), q = asked(text); let sure = one(text); if (!sure && c.length < 90) { const L = many(text.replace(/([?!.])\s*/g, '$1 ').trim().split(/\s+/).slice(0, 24)); if (L) sure = L.length > 1 ? { ko: text, made: 1, en: join(L, 'en'), no: join(L, 'no'), es: join(L, 'es') } : L[0]; }
    const seen = new Map(); for (const [a, g, b, t] of keys) { let s = like(k, a); if (k.length > 1 && a.startsWith(k)) s = Math.max(s, .62 + .3 * k.length / a.length); else if (k.length > 1 && a.includes(k)) s = Math.max(s, .5 + .3 * k.length / a.length); if (g !== f) s -= .16; if (q && t === 's') s -= .2; if (s > (seen.get(b) || 0)) seen.set(b, s); }
    const near = [...seen].filter(x => x[1] > .4 && x[0] !== sure).sort((x, y) => y[1] - x[1]).slice(0, 4); if (!sure && near[0]?.[1] > .88 && k.length > 5) sure = near.shift()[0];
    const r = { sure, near: near.map(x => x[0]) }; if (cache.size > 200) cache.clear(); cache.set(id, r); return r;
  };
  HM.SAY.reset = () => cache.clear();

  /* ---- how to read it, in Korean letters ---- */
  // spelling → sounds: consonants p t k b d g s S(시) h l r m n N(ng) f v, J (glide), vowels a e i o u y(위) E(애) O(외); a capital P T K closes a short syllable
  const NOX = Object.fromEntries(`jeg야이 meg마이 deg다이 seg사이 det데 de디 dere데레 er에르 og오 å오 i이 du뒤 vi비 en엔 én엔 et엣 ett엣 at앗 av아브 på포 så소 nå노 når노르 hva바 hvor부르 hvis비스 hvem벰 ha하 hei하이 nei나이 ja야 god구 godt곳 med메 ved베 to투 ta타 tar타르 ut위트 ute위테 uten위텐 utenfor위텐포르 bruke브뤼케 hus휘스 oss오스 noe누에 noen누엔 mye뮈에 bord부르 dag다그 gjør요르 gjerne야르네 kjører쇠레르 være배레 været배레 vært배르트 vær배르 fra프라 til틸 tid티 sted스테드 stedet스테데 si시 skal스칼 skål스콜 kan칸 kona쿠나 mannen만넨 min민 mi미 mitt밋 mine미네 bo부 bor부르 morgen모르엔 morgenen모르에넨 kveld크벨 kvelden크벨렌 land란 natt낫 rød뢰 rødvin뢰빈 brød브뢰 smørbrød스뫼르브뢰 brodder브로데르 regningen라이닝엔 bryllupsreise브뤼룹스라이세 reiseforsikring라이세포르시크링 toalettet토알레테 toalett토알렛 unnskyld운쉴 unnskylde운쉴레 beklager베클라게르 vondt본트 vann반 springen스프링엔 takk탁 maten마텐 mat마트 syk쉬크 sykehus쉬케휘스 sykehuset쉬케휘세 sjøsyk쇠쉬크 lege레게 legeerklæring레게에르클래링 legevakt레게박트 legevakten레게박텐 politiet폴리티에 politistasjon폴리티스타슌 politistasjonen폴리티스타슈넨 stasjon스타슌 stasjonen스타슈넨 togstasjon토그스타슌 togstasjonen토그스타슈넨 bensinstasjon벤신스타슌 bensinstasjonen벤신스타슈넨 reservasjon레세르바슌 informasjon인포르마슌 turistinformasjon투리스트인포르마슌 turistinformasjonen투리스트인포르마슈넨 gratulasjonen그라툴라슈넨 øyeblikk외이에블릭 øynene외이네네 øret외레 øl욀 søndager쇤다게르 første푀르스테 forstår포르스토르 før푀르 føler푈레르 tilbake틸바케 vaske바스케 igjen이옌 gjennomført옌놈푀르트 giftet이프테트 gift이프트 gifteringen이프테링엔 gave가베 gi이 går고르 gå고 gått곳 kjøpe쇠페 kjøre쇠레 kjøtt숏 kjøkken쇠켄 kirke시르케 kirken시르켄 kylling쉴링 skipet시페 skjemaet셰마에 skjørt쇠르트 skje셰 skjeer셰에르 skjell셸 skjerf셰르프 skjerfet셰르페 skive시베 kiosk시오스크 kiosken시오스켄 engelsk엥엘스크 norsk노르스크 norge노르게 spansk스판스크 koreansk코레안스크 koreanske코레안스케 korea코레아 spania스파니아 snakker스나케르 snakke스나케 hyggelig휘겔리 hjelp옐프 hjelpe옐페 hjelpen옐펜 hodet후데 kontant콘탄트 kort코르트 kortet코르테 annen안넨 annet안네 bare바레 allergisk알레르기스크 tusen투센 frokost프루코스트 frokosten프루코스텐 frokostsal프루코스트살 frokostsalen프루코스트살렌 nordlys누르뤼스 nordlyset누르뤼세 nøkkelen뇌켈렌 bagasjen바가셴 bagasjerommet바가셰롬메 bagasjebånd바가셰본 bagasjebåndet바가셰보네 bagasjeoppbevaring바가셰옵베바링 bagasjeoppbevaringen바가셰옵베바링엔 bagasje바가셰 enkeltbilletter엥켈트빌레테르 studentrabatt스투덴트라밧 rabatt라밧 regning라이닝 ønsker왼스케르 pengene펭에네 penger펭에르 vekslepenger벡슬레펭에르 vekslingskontor벡슬링스콘투르 kontor콘투르 kontoret콘투레 postkontor포스트콘투르 postkontoret포스트콘투레 billettkontor빌렛콘투르 billettkontoret빌렛콘투레 minibank미니방크 minibanken미니방켄 bank방크 banken방켄 butikk부틱 matbutikk마트부틱 matbutikken마트부티켄 suvenirbutikk수베니르부틱 suvenirbutikken수베니르부티켄 apotek아포테크 apoteket아포테케 kafé카페 kafeen카페엔 restaurant레스투랑 restauranten레스투랑엔 restene레스테네 hotell후텔 hotellet후텔레 buss부스 bussen부센 busstopp부스톱 busstoppet부스토페 trikk트릭 trikken트리켄 trikkestopp트리케스톱 trikkestoppet트리케스토페 tog토그 toget토게 fly플뤼 flyet플뤼에 flyplass플뤼플라스 flyplassen플뤼플라센 båt보트 båten보텐 taxi탁시 taxiholdeplass탁시홀데플라스 taxiholdeplassen탁시홀데플라센 sentrum센트룸 havn하븐 havnen하브넨 utgang위트강 utgangen위트강엔 inngang인강 inngangen인강엔 inngangsbilletten인강스빌레텐 heis하이스 heisen하이센 mobil모빌 telefonen텔레푸넨 lommeboken롬메부켄 passet파세 passordet파소르데 romnøkkelen룸뇌켈렌 vesken베스켄 ryggsekken뤼그세켄 kofferten코페르텐 klokka클로카 klokken클로켄 brillene브릴레네 jakken야켄 jakke야케 skrive스크리베 skrevet스크레베 saktere삭테레 sagt삭트 spørre스푀레 spør스푀르 veldig벨디 dårlig돌리 ledig레디 ferdig페르디 riktig릭티 gravid그라비드 kaldt칼트 kald칼 halv할 ettermiddagen에테르미다겐 overmorgen오베르모르엔 tolv톨 sju슈 tjue슈에 åtte오테 seks섹스 fem펨 fire피레 tre트레 ti티 ni니 elleve엘베 ettall엣탈 kveldsmat크벨스마트 nærheten내르헤텐 nærmeste내르메스테 huseier휘스아이에르 hundeslede훈네슬레데 hundesledetur훈네슬레데투르 hunder훈데르 hender헨네르 hansker한스케르 hanskene한스케네 votter보테르 sammen삼멘 samme삼메 mange망에 mang망 lang랑 lenge렝에 langt랑트 ganger강에르 gang강 enn엔 ennå엔노 inn인 innsjekking인셰킹 innsjekkingsskranke인셰킹스크랑케 innsjekkingsskranken인셰킹스크랑켄 utsjekking위트셰킹 sjekke셰케 sikkerhetskontroll시케르헤츠콘트롤 sikkerhetskontrollen시케르헤츠콘트롤렌 billetten빌레텐 snill스닐 snilt스닐트 dyrt뒤르트 fyll퓔 fylle퓔레 utsikt위트식트 havutsikt하브위트식트 vakkert바케르트 storfekjøtt스투르페숏 svinekjøtt스비네숏 hvalkjøtt발숏 reinkjøtt라인숏 skalldyr스칼뒤르 sjømat쇠마트 fisk피스크 kanelbolle카넬볼레 kanelboller카넬볼레르 sterkt스테르크트 sterk스테르크 vegetarretter베게타르레테르 regnbue라인부에 stor스투르 større스퇴레 størrelse스퇴렐세 bok부크 bokhandel부크한델 bokhandelen부크한델렌 kjøpesenter쇠페센테르 kjøpesenteret쇠페센테레 kjøleskapet쇨레스카페 kjøleskapsmagnet쇨레스캅스망네트 kjøleskapsmagneter쇨레스캅스망네테르 lugarkortet루가르코르테 egg에그 melk멜크 ost우스트 os우스 smør스뫼르 is이스 iskaffe이스카페 kaffe카페 kopp콥 kopper코페르 te테 flaske플라스케 flasker플라스케르 glass글라스 bølge뵐게 tørr퇴르 ødelagt외델라그트 virker비르케르 døra되라 dør되르 tett텟 blør블뢰르 blø블뢰 brystet브뤼스테 tannpine탄피네 tannlege탄레게 tannlegen탄레겐 svimmel스빔멜 kvalm크발름 hoste후스테 feber페베르 forkjølet포르쇨레트 forkjølelse포르쇨렐세 kaste카스테 kastet카스테트 opp옵 puste푸스테 ordentlig오르덴틀리 bilde빌데 bilder빌데르 hvilken빌켄 hvilket빌케 hver베르 hvit비트 hvitvin비트빈 hvete베테 hvitløk비틀뢰크 hvitløksreker비틀뢰크스레케르 elsker엘스케르 vil빌 var바르 voksne복스네 bestille베스틸레 bestilt베스틸트 bestilte베스틸테 bestillingen베스틸링엔 anbefaler안베팔레르 anbefale안베팔레 trenger트렝에르 stenger스텡에르 åpner옵네르 åpne옵네 åpent오펜트 åpen오펜 komme콤메 kommer콤메르 kommet콤메트 rom룸 rommet룸메 naborommet나보롬메 restaurantens레스투랑엔스 adressen아드레센 ambulanse암불랑세 ambassaden암바사덴 ambassade암바사데 taxien탁시엔 tax택스 free프리 wifi와이파이 wi와이 fi파이 tv테베 lunsj룬시 sjokolade쇼콜라데 kakao카카오 juice유스 appelsinjuice아펠신유스 eplejuice에플레유스 cola콜라 pizza핏사 pasta파스타 latte라테 caffe카페 cappuccino카푸치노 espresso에스프레소 americano아메리카노 burger뵈르게르 kyllingkjøtt쉴링숏 håndkle혼클레 håndklær혼클래르 klær클래르 varme바르메 varmen바르멘 varm바름 varmt바름트 oslo우슬루 bergen베르겐 tromsø트롬쇠 kirkenes시르케네스 ålesund올레순 trondheim트론헤임 hjemme옘메 hjem옘 slå슬로 slått슬롯 dusjen두셴 vaskemaskin바스케마신 vaskemaskinen바스케마시넨 maskin마신 maskinen마시넨 stikkontakten스틱콘탁텐 kontakten콘탁텐 billettautomaten빌레타우토마텐 tax-free택스프리 selv셀 seng셍 senga셍아 senger셍에르 dobbeltseng도벨트셍 ung웅 smertestillende스메르테스틸레네 reisesyke라이세쉬케 barberhøvel바르베르회벨 vannkoker반쿠케르 lader라데르 lade라데 laderen라데렌 ladekabel라데카벨 powerbank파워방크 sukker수케르 uke위케 uken위켄 stjålet스숄레트 mistet미스테트 badstue바스튀에 badstuen바스튀엔 chili칠리 churros추로스 croissant크로아상 croissanter크로아상에르 domkirke돔시르케 domkirken돔시르켄 pommes폼 frites프리트 hittegodskontor히테고스콘투르 hittegodskontoret히테고스콘투레 håndvarmere혼바르메레 ketchup케첩 kiwi키위 koffein코페인 koffeinfri코페인프리 lighter라이테르 lightere라이테레 marked마르케드 nok녹 paella파에야 paellaer파에야에르 pizzaer핏사에르 powerbanker파워방케르 pute퓌테 puter퓌테르 rundt룬트 sangria상그리아 shuttlebuss셔틀부스 shuttlebussen셔틀부센 sprite스프라이트 tidligere틸리에레 utsiktspunkt위트식츠풍크트 utsiktspunktet위트식츠풍크테 vannkokere반쿠케레 vekslingskontoret벡슬링스콘투레 vinduet빈뒤에 vindusplass빈뒤스플라스 audioguide아우디오가이드 aubergine오베르신 burgere뵈르게레 boardingkortet보딩코르테 begynner베위네르 begynne베위네 personen페르수넨 spor스푸르 tror트루르 belastet벨라스테트 forsinket포르싱케트 forstuet포르스투에트 sjekket셰케트 samlet삼레트 bryllupsdagen브뤼룹스다겐 bygningen뷔그닝엔 gjennomstekt옌놈스테크트 guide가이드 guiden가이덴 håndbagasje혼바가셰 mot무트 pose푸세 posen푸센 ispose이스푸세 rolig룰리 urolig우룰리 rolige룰리에 solnedgang술네강 solnedgangen술네강엔 soloppgang술옵강 soloppgangen술옵강엔 sol술 solen술렌 solkrem술크렘 solbriller술브릴레르 holde홀레 sende센네 anmelde안멜레 melde멜레 hundene훈네네 hundesledeturen훈네슬레데투렌 booke부케 booket부케트 telefon텔레푼 foten푸텐 fot푸트 tom툼 stol스툴 stolen스툴렌 boken부켄 blomst블롬스트 blomster블롬스테르 cheeseburger치스뵈르게르 munchmuseet뭉크무세에 munch뭉크 lufthavn루프트하븐 lufthavnen루프트하브넨 jeans진스`.split(' ').map(x => { const m = x.match(/^([^가-힣]+)(.+)$/); return [m[1], m[2]]; }));
  const NOR = [[/^sjon/, 'Sun'], [/^(skj|sch|sj|kj|tj)/, 'S'], [/^sk(?=[iyø])/, 'S'], [/^(gj|hj|lj)/, 'J'], [/^hv/, 'v'], [/^ngs/, 'Ns'], [/^ng/, 'N'], [/^nk/, 'Nk'], [/^gn/, 'Nn'], [/^(lig|dig|tig|sig)$/, m => m[0] + 'i'], [/^ig$/, 'i'], [/^(ld|nd|rd)$/, m => m[0]], [/^eg(?=n|l|$)/, 'ai'], [/^(ei|ai)/, 'ai'], [/^øy/, 'Oi'], [/^au/, 'au'], [/^kk/, 'K'], [/^ck/, 'K'], [/^pp/, 'P'], [/^tt/, 'T'], [/^([bdfglmnrsv])\1/, m => m[0]], [/^ph/, 'f'], [/^th/, 't'], [/^qu/, 'kv'], [/^x/, 'Ks'], [/^c(?=[eiyæø])/, 's'], [/^c/, 'k'], [/^w/, 'v'], [/^z/, 's'], [/^j/, 'J'], [/^[åó]/, 'o'], [/^æ/, 'E'], [/^[øö]/, 'O'], [/^[éè]/, 'e'], [/^à/, 'a'], [/^[a-z]/, m => m]];
  const ESR = [[/^ch/, 'C'], [/^ll/, 'J'], [/^ñ/, 'nJ'], [/^qu(?=[eéií])/, 'k'], [/^gu(?=[eéií])/, 'g'], [/^gü/, 'gW'], [/^[gj](?=[eéií])/, 'h'], [/^j/, 'h'], [/^c(?=[eéií])/, 's'], [/^c/, 'k'], [/^z/, 's'], [/^h/, ''], [/^v/, 'b'], [/^x/, 'Ks'], [/^rr/, 'r'], [/^y$/, 'i'], [/^y(?=[aeouáéóú])/, 'J'], [/^y/, 'i'], [/^w/, 'W'], [/^á/, 'a'], [/^é/, 'e'], [/^í/, 'i'], [/^ó/, 'o'], [/^[úü]/, 'u'], [/^[a-z]/, m => m]];
  const ONS = { g: 0, n: 2, d: 3, r: 5, l: 5, m: 6, b: 7, v: 7, s: 9, S: 9, C: 14, k: 15, K: 15, t: 16, T: 16, p: 17, P: 17, f: 17, h: 18 }, VOW = { a: 0, E: 1, e: 5, o: 8, O: 11, u: 13, y: 16, i: 20 }, YV = { a: 2, E: 3, e: 7, o: 12, u: 17, i: 20, O: 11, y: 16 }, WV = { a: 9, e: 15, i: 16, o: 14 }, COD = { n: 4, l: 8, m: 16, P: 17, T: 19, K: 1, N: 21 };
  const hang = p => { // sounds → syllables
    const o = []; let on = -1, y = 0, w = 0; const put = (c, v, z = 0) => o.push([c, v, z]), last = () => o[o.length - 1];
    for (let i = 0; i < p.length; i++) { const c = p[i], n = p[i + 1], V = c in VOW;
      if (c === 'J') { y = 1; continue; } if (c === 'W') { w = 1; continue; }
      if (V) { put(on < 0 ? 11 : on, w ? WV[c] ?? VOW[c] : y ? YV[c] : VOW[c]); on = -1; y = w = 0; continue; }
      const next = n in VOW || n === 'J' || n === 'W'; if (c === 'S') { if (next) { on = 9; y = 1; } else put(9, 20); continue; } if (c === 'N') { if (last() && !last()[2]) last()[2] = 21; continue; }
      if (c === 'l' && last() && !last()[2]) { last()[2] = 8; if (next) on = 5; continue; }
      if (next) { on = ONS[c]; continue; } if (c in COD && last() && !last()[2]) { last()[2] = COD[c]; continue; }
      put(ONS[c], c === 'C' ? 20 : 18); }
    return o.map(([c, v, z]) => String.fromCharCode(44032 + (c * 21 + v) * 28 + z)).join('');
  };
  const spell = (w, R) => { let o = ''; while (w) { const r = R.find(([re]) => re.test(w)); if (!r) { w = w.slice(1); continue; } const m = w.match(r[0])[0]; o += typeof r[1] === 'function' ? r[1](m) : r[1]; w = w.slice(m.length); } return o; };
  const ESX = { tax: '택스', bergen: '베르겐', munch: '뭉크', m: '에메', s: '에세', l: '엘레', xl: '엑스엘', check: '체크', in: '인', out: '아웃', sándwich: '산드위치', sándwiches: '산드위체스', free: '프리', pizza: '핏사', pizzas: '핏사스', kétchup: '케추프', sprite: '스프라이트', wifi: '위피', medium: '미디엄' };
  const word = (w, l) => { if (l === 'es') { if (ESX[w]) return ESX[w]; let p = spell(w, ESR).replace(/u(?=[aeio])/g, (m, i, s) => (/[kgbh]/.test(s[i - 1] || '') && s[i + 1] !== 'o' ? 'u' : 'u')).replace(/n(?=[kgh])/g, 'N'); return hang(p); }
    if (NOX[w]) return NOX[w]; let t = w.replace(/rom(?=$|met$|mene$)/, 'rum'); if (/et$/.test(w) && w.length > 4) t = t.slice(0, -1); else if (/[aeiouyæøå]d$/.test(w)) t = t.slice(0, -1); t = t.replace(/^k(?=[iy])/, 'kj').replace(/^g(?=[iy])/, 'gj'); return hang(spell(t, NOR)); };
  HM.SAY.read = (s, l) => (l === 'en' ? '' : Object.keys(SAID).reduce((t, k) => t.split(k).join(SAID[k]), s).toLowerCase().replace(/[¿¡]/g, '').replace(/\b24\b/g, l === 'es' ? '베인티쿠아트로' : '슈에피레').replace(/[a-zæøåéèàóáíúñüö]+/g, w => word(w, l)).replace(/([가-힣])-(?=[가-힣])/g, '$1').replace(/\s+/g, ' ').trim());
  HM.SAY.clean = clean;
})();
