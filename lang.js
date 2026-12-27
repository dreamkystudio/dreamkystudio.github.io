// build_site.py가 strings.csv로 만듦. 손으로 고치지 않음
const LANGS = [["ko","한국어"],["en","English"],["zh-Hant","繁體中文"],["zh-Hans","简体中文"],["ja","日本語"],["fr","Français"],["es","Español"],["vi","Tiếng Việt"],["id","Bahasa Indonesia"]];
const TEXT = {"Idle Pop Star: Idol Clicker":{"ko":"Idle Pop Star: 월드스타 키우기","zh-Hant":"Idle Pop Star","zh-Hans":"Idle Pop Star","ja":"Idle Pop Star","fr":"Idle Pop Star","es":"Idle Pop Star","vi":"Idle Pop Star","id":"Idle Pop Star"},
"Idol Clicker":{"ko":"월드스타 키우기","zh-Hant":"Idol Clicker","zh-Hans":"Idol Clicker","ja":"Idol Clicker","fr":"Idol Clicker","es":"Idol Clicker","vi":"Idol Clicker","id":"Idol Clicker"},
"Idle clicker":{"ko":"방치형 클리커","zh-Hant":"放置點擊","zh-Hans":"放置点击","ja":"放置系クリッカー","fr":"Clicker idle","es":"Clicker idle","vi":"Idle clicker","id":"Idle clicker"},
"Android":{"ko":"안드로이드","zh-Hant":"Android","zh-Hans":"Android","ja":"Android","fr":"Android","es":"Android","vi":"Android","id":"Android"},
"See more":{"ko":"자세히 보기","zh-Hant":"查看更多","zh-Hans":"查看更多","ja":"くわしく見る","fr":"En savoir plus","es":"Ver más","vi":"Xem thêm","id":"Selengkapnya"},
"Rise or Fall: Three Kingdoms":{"ko":"흥망의 선택 : 삼국지","zh-Hant":"興亡的抉擇：三國志","zh-Hans":"兴亡的抉择：三国志","ja":"興亡の選択：三国志","fr":"Rise or Fall: Three Kingdoms","es":"Rise or Fall: Three Kingdoms","vi":"Rise or Fall: Three Kingdoms","id":"Rise or Fall: Three Kingdoms"},
"In development":{"ko":"개발 중","zh-Hant":"開發中","zh-Hans":"开发中","ja":"開発中","fr":"En développement","es":"En desarrollo","vi":"Đang phát triển","id":"Dalam pengembangan"},
"Strategy":{"ko":"전략","zh-Hant":"策略","zh-Hans":"策略","ja":"ストラテジー","fr":"Stratégie","es":"Estrategia","vi":"Chiến thuật","id":"Strategi"},
"Privacy Policy":{"ko":"개인정보 처리방침","zh-Hant":"隱私權政策","zh-Hans":"隐私政策","ja":"プライバシーポリシー","fr":"Politique de confidentialité","es":"Política de privacidad","vi":"Chính sách quyền riêng tư","id":"Kebijakan Privasi"},
"Raise your own anime streamer!":{"ko":"나만의 스트리머를 키워 보세요!","zh-Hant":"養成你的\n專屬實況主！","zh-Hans":"养成你的\n专属主播！","ja":"推し配信者を\n育てよう！","fr":"Fais briller ta streameuse !","es":"¡Haz brillar a tu streamer!","vi":"Nâng tầm streamer của bạn!","id":"Orbitkan streamer-mu!"},
"Mina goes live from a tiny, shabby room. Tap, chat and upgrade until she stands on the big stage.":{"ko":"낡은 단칸방에서 방송을 시작한 미나. 탭하고, 대화하고, 방을 넓히며 큰 무대까지 데려가 주세요.","zh-Hant":"美娜在老舊套房裡開始直播。點擊、聊天、升級，陪她一路站上大舞台！","zh-Hans":"美娜在破旧单间里开始直播。点击、聊天、升级，陪她一路站上大舞台！","ja":"ボロいワンルームで配信を始めたミナを、大きなステージまで連れていこう。","fr":"Accompagne Mina d'un studio vétuste jusqu'à la grande scène.","es":"Acompaña a Mina desde un cuarto modesto hasta el gran escenario.","vi":"Cùng Mina đi từ phòng trọ cũ đến sân khấu lớn.","id":"Temani Mina dari kamar sempit sampai ke panggung besar."},
"Get it on Google Play":{"ko":"Google Play에서 받기","zh-Hant":"前往 Google Play 下載","zh-Hans":"在 Google Play 下载","ja":"Google Play で手に入れよう","fr":"Disponible sur Google Play","es":"Disponible en Google Play","vi":"Tải trên Google Play","id":"Dapatkan di Google Play"},
"She answers your questions!":{"ko":"나의 질문에 대답하는 스트리머","zh-Hant":"她會回答你的問題！","zh-Hans":"她会回答你的问题！","ja":"質問に\n答えてくれる！","fr":"Elle répond à tes questions !","es":"¡Responde a tus preguntas!","vi":"Cô ấy trả lời câu hỏi của bạn!","id":"Dia menjawab pertanyaanmu!"},
"Send a question during the stream and Mina replies on the spot.":{"ko":"방송 중에 질문을 보내면 미나가 바로 대답해요.","zh-Hant":"直播時送出提問，美娜馬上回答你。","zh-Hans":"直播时发送提问，美娜马上回答你。","ja":"配信中に質問を送ると、ミナがその場で答えてくれます。","fr":"Envoie une question pendant le live et Mina te répond aussitôt.","es":"Envía una pregunta durante el directo y Mina te responde al momento.","vi":"Gửi câu hỏi trong buổi stream, Mina sẽ trả lời ngay.","id":"Kirim pertanyaan saat live, Mina langsung menjawab."},
"What's today's topic?":{"ko":"오늘 방송 주제 뭐야?","zh-Hant":"今天直播要做什麼？","zh-Hans":"今天直播要做什么？","ja":"今日の配信テーマは？","fr":"C'est quoi le thème du jour ?","es":"¿Cuál es el tema de hoy?","vi":"Hôm nay stream chủ đề gì thế?","id":"Topik hari ini apa?"},
"Chatting with you!":{"ko":"너랑 수다 떠는 거!","zh-Hant":"跟你聊天呀！","zh-Hans":"跟你聊天呀！","ja":"あなたとおしゃべり！","fr":"Papoter avec toi !","es":"¡Charlar contigo!","vi":"Trò chuyện với bạn đó!","id":"Ngobrol sama kamu!"},
"She replied!!":{"ko":"답장해 줬다!!","zh-Hant":"她回我了！！","zh-Hans":"她回我了！！","ja":"返事くれた！！","fr":"Elle m'a répondu !!","es":"¡¡Me respondió!!","vi":"Cô ấy trả lời mình rồi!!","id":"Dia balas aku!!"},
"Ask me anything!":{"ko":"뭐든 물어봐!","zh-Hant":"什麼都可以問我喔！","zh-Hans":"什么都可以问我哦！","ja":"なんでも聞いてね！","fr":"Pose-moi toutes tes questions !","es":"¡Pregúntame lo que quieras!","vi":"Cứ hỏi mình bất cứ điều gì nhé!","id":"Tanya apa saja!"},
"See it in action!":{"ko":"실제 게임 화면","zh-Hant":"實際遊戲畫面","zh-Hans":"实际游戏画面","ja":"実際のゲーム画面","fr":"Le jeu en images","es":"Así es el juego","vi":"Hình ảnh trong game","id":"Cuplikan gamenya"},
"Real screens from the game.":{"ko":"지금 보시는 것은 영어 버전 화면이에요. 게임에서 언어를 바꿀 수 있어요.","zh-Hant":"以下為英文版畫面，遊戲內可以切換語言。","zh-Hans":"以下为英文版画面。","ja":"画面は英語版です。","fr":"Captures de la version anglaise.","es":"Pantallas de la versión en inglés.","vi":"Hình chụp từ bản tiếng Anh.","id":"Tampilan dari versi bahasa Inggris."},
"Tap to earn coins":{"ko":"탭하면 코인이 쌓여요","zh-Hant":"點擊就能賺金幣","zh-Hans":"点击就能赚金币","ja":"タップでコインを稼ごう","fr":"Tape pour gagner des pièces","es":"Toca para ganar monedas","vi":"Chạm để kiếm xu","id":"Ketuk untuk dapat koin"},
"Train her stats":{"ko":"연습으로 능력치 올리기","zh-Hant":"練習提升能力值","zh-Hans":"练习提升能力值","ja":"レッスンでステータスアップ","fr":"Améliore ses stats","es":"Entrena sus atributos","vi":"Luyện tập tăng chỉ số","id":"Latih statistiknya"},
"Pick an outfit":{"ko":"마음에 드는 옷 고르기","zh-Hant":"挑選喜歡的服裝","zh-Hans":"挑选喜欢的服装","ja":"お気に入りの衣装を選ぼう","fr":"Choisis sa tenue","es":"Elige su atuendo","vi":"Chọn trang phục","id":"Pilih kostumnya"},
"Enter contests":{"ko":"대회에 도전하기","zh-Hant":"挑戰各種比賽","zh-Hans":"挑战各种比赛","ja":"大会に挑戦","fr":"Participe aux concours","es":"Participa en concursos","vi":"Tham gia cuộc thi","id":"Ikuti lomba"},
"Rank up!":{"ko":"랭크 업!","zh-Hant":"等級提升！","zh-Hans":"等级提升！","ja":"ランクアップ！","fr":"Monte en rang !","es":"¡Sube de rango!","vi":"Tăng hạng!","id":"Naik peringkat!"},
"A new stream every day!":{"ko":"매일 다른 방송!","zh-Hant":"每天都有新直播！","zh-Hans":"每天都有新直播！","ja":"毎日ちがう配信！","fr":"Un nouveau live chaque jour !","es":"¡Un directo nuevo cada día!","vi":"Mỗi ngày một buổi stream mới!","id":"Live baru setiap hari!"},
"Games today, cooking tomorrow. Mina changes with every stream you pick.":{"ko":"오늘은 게임, 내일은 요리. 고른 방송마다 미나의 모습도 달라져요.","zh-Hant":"今天玩遊戲，明天做料理。選不同的直播，美娜的模樣也會跟著變。","zh-Hans":"今天玩游戏，明天做料理。选不同的直播，美娜的样子也会跟着变。","ja":"今日はゲーム、明日はお料理。選ぶ配信でミナの姿も変わります。","fr":"Jeux aujourd'hui, cuisine demain. Mina change à chaque live que tu choisis.","es":"Hoy juegos, mañana cocina. Mina cambia con cada directo que elijas.","vi":"Hôm nay chơi game, mai nấu ăn. Mina thay đổi theo từng buổi stream bạn chọn.","id":"Hari ini main game, besok masak. Penampilan Mina berubah sesuai live pilihanmu."},
"Game":{"ko":"게임","zh-Hant":"遊戲","zh-Hans":"游戏","ja":"ゲーム","fr":"Jeux","es":"Juegos","vi":"Game","id":"Game"},
"Cook":{"ko":"요리","zh-Hant":"料理","zh-Hans":"料理","ja":"料理","fr":"Cuisine","es":"Cocina","vi":"Nấu ăn","id":"Masak"},
"Workout":{"ko":"운동","zh-Hant":"運動","zh-Hans":"运动","ja":"運動","fr":"Sport","es":"Ejercicio","vi":"Tập luyện","id":"Olahraga"},
"Cat":{"ko":"고양이","zh-Hant":"貓咪","zh-Hans":"猫咪","ja":"ねこ","fr":"Chat","es":"Gato","vi":"Mèo","id":"Kucing"},
"Build your dream studio!":{"ko":"꿈의 스튜디오로!","zh-Hant":"打造夢想直播間！","zh-Hans":"打造梦想直播间！","ja":"夢のスタジオへ！","fr":"Crée le studio de tes rêves !","es":"¡Crea el estudio de tus sueños!","vi":"Xây studio trong mơ!","id":"Bangun studio impian!"},
"Upgrade the camera, mic and lights, then move somewhere bigger.":{"ko":"카메라, 마이크, 조명을 좋은 것으로 바꾸고 더 넓은 곳으로 옮겨 가세요.","zh-Hant":"升級攝影機、麥克風和燈光，再搬到更寬敞的地方。","zh-Hans":"升级摄像机、麦克风和灯光，再搬到更宽敞的地方。","ja":"カメラ、マイク、照明をグレードアップして、もっと広い場所へ引っ越そう。","fr":"Améliore la caméra, le micro et l'éclairage, puis déménage dans plus grand.","es":"Mejora la cámara, el micrófono y la iluminación, y múdate a un lugar más grande.","vi":"Nâng cấp camera, micro và ánh sáng rồi chuyển đến nơi rộng hơn.","id":"Upgrade kamera, mikrofon, dan lampu, lalu pindah ke tempat yang lebih luas."},
"Starter room":{"ko":"낡은 단칸방","zh-Hant":"老舊套房","zh-Hans":"破旧单间","ja":"ボロいワンルーム","fr":"Studio vétuste","es":"Cuarto modesto","vi":"Phòng trọ cũ","id":"Kamar Sempit"},
"Cozy studio":{"ko":"아늑한 원룸","zh-Hant":"溫馨套房","zh-Hans":"温馨公寓","ja":"居心地のいい部屋","fr":"Studio cosy","es":"Estudio acogedor","vi":"Phòng trọ ấm cúng","id":"Studio Nyaman"},
"Picnic park":{"ko":"피크닉 공원","zh-Hant":"公園","zh-Hans":"公园","ja":"公園","fr":"Parc","es":"Parque","vi":"Công viên","id":"Taman"},
"Dress your style!":{"ko":"취향대로 꾸미기!","zh-Hant":"穿出你的風格！","zh-Hans":"穿出你的风格！","ja":"好みの衣装に\n着せ替え！","fr":"Habille-la à ton goût !","es":"¡Vístela a tu estilo!","vi":"Phối đồ theo ý bạn!","id":"Dandani sesuai gayamu!"},
"Every outfit unlocks its own poses, Fever clips and donation reactions.":{"ko":"옷을 얻으면 그 옷만의 포즈와 피버 영상, 후원 리액션이 함께 열려요.","zh-Hant":"每套服裝都有專屬姿勢、狂熱影片和打賞反應。","zh-Hans":"每套服装都有专属姿势、狂热视频和打赏反应。","ja":"衣装ごとに専用ポーズ、フィーバー動画、投げ銭リアクションが解放されます。","fr":"Chaque tenue débloque ses poses, ses vidéos Fever et ses réactions aux dons.","es":"Cada atuendo desbloquea sus propias poses, videos Fever y reacciones a donaciones.","vi":"Mỗi trang phục mở khóa tư thế, clip Fever và phản ứng Donate riêng.","id":"Tiap kostum membuka pose, klip Fever, dan reaksi donasi tersendiri."},
"Heart tee":{"ko":"하트 티셔츠","zh-Hant":"愛心T恤","zh-Hans":"爱心T恤","ja":"ハートTシャツ","fr":"T-shirt cœur","es":"Camiseta de corazón","vi":"Áo thun trái tim","id":"Kaos Hati"},
"Casual look":{"ko":"캐주얼 룩","zh-Hant":"休閒穿搭","zh-Hans":"休闲穿搭","ja":"カジュアルコーデ","fr":"Look casual","es":"Look casual","vi":"Đồ thường ngày","id":"Gaya Kasual"},
"Blue sundress":{"ko":"파란 선드레스","zh-Hant":"藍色洋裝","zh-Hans":"蓝色吊带裙","ja":"ブルーサンドレス","fr":"Robe d'été bleue","es":"Vestido azul de verano","vi":"Váy xanh mùa hè","id":"Gaun Santai Biru"},
"Win the crown!":{"ko":"대회 1등에 도전!","zh-Hant":"挑戰比賽第一名！","zh-Hans":"挑战比赛第一名！","ja":"大会優勝を\nめざそう！","fr":"Vise la première place !","es":"¡A por el primer puesto!","vi":"Chinh phục ngôi vô địch!","id":"Rebut juara pertama!"},
"Train looks, grades, singing and dance, power up with Talent Cards and take first place in contest after contest.":{"ko":"외모, 성적, 가창력, 춤을 훈련하고 재능 카드로 힘을 더해 수많은 대회에서 이겨 보세요.","zh-Hant":"鍛鍊顏值、成績、歌喉和舞技，搭配才能卡，贏下一場又一場比賽。","zh-Hans":"锻炼颜值、成绩、唱功和舞技，搭配才能卡，赢下一场又一场比赛。","ja":"ビジュアル、成績、歌唱力、ダンスを鍛え、タレントカードで力を加えて、数々の大会を勝ち抜こう。","fr":"Travaille le look, les notes, le chant et la danse, ajoute des Cartes Talent et enchaîne les victoires en concours.","es":"Entrena estilo, notas, voz y baile, suma Cartas de Talento y gana concurso tras concurso.","vi":"Rèn ngoại hình, học lực, giọng hát và vũ đạo, thêm Thẻ Tài Năng để thắng hết cuộc thi này đến cuộc thi khác.","id":"Latih penampilan, nilai, vokal, dan tari, tambah Kartu Bakat, lalu menangkan lomba demi lomba."},
"Annie comes too!":{"ko":"애니도 함께해요!","zh-Hant":"安妮也一起來！","zh-Hans":"安妮也一起来！","ja":"アニーも一緒！","fr":"Annie est de la partie !","es":"¡Annie también viene!","vi":"Có cả Annie nữa!","id":"Annie juga ikut!"},
"Between streams, short episodes follow Mina and her dog Annie. Close the game and donations keep coming in for up to 12 hours.":{"ko":"방송이 끝나면 미나와 반려견 애니의 짧은 이야기가 이어져요. 게임을 꺼 두어도 최대 12시간 동안 후원이 쌓입니다.","zh-Hant":"直播結束後，還有美娜和愛犬安妮的小故事。關掉遊戲，打賞也會繼續累積，最多12小時。","zh-Hans":"直播结束后，还有美娜和爱犬安妮的小故事。关掉游戏，打赏也会继续累积，最多12小时。","ja":"配信のあとは、ミナと愛犬アニーの短いお話も。ゲームを閉じていても、最大12時間まで投げ銭がたまります。","fr":"Entre deux lives, suis les petites histoires de Mina et de sa chienne Annie. Jeu fermé, les dons continuent d'arriver jusqu'à 12 heures.","es":"Entre directos, sigue las historias cortas de Mina y su perrita Annie. Con el juego cerrado, las donaciones siguen llegando hasta 12 horas.","vi":"Giữa các buổi stream là những mẩu chuyện ngắn về Mina và cún cưng Annie. Tắt game, Donate vẫn tích lũy tối đa 12 giờ.","id":"Di sela live, ada cerita pendek Mina dan anjingnya, Annie. Saat game ditutup, donasi tetap terkumpul hingga 12 jam."},
"Open Mina's first live stream.":{"ko":"미나의 첫 방송을 켜 주세요.","zh-Hant":"為美娜開啟第一場直播吧。","zh-Hans":"为美娜开启第一场直播吧。","ja":"ミナの初配信をスタートさせてください。","fr":"Lance le tout premier live de Mina.","es":"Inicia el primer directo de Mina.","vi":"Hãy mở buổi livestream đầu tiên của Mina.","id":"Mulai live pertama Mina."},
"Scroll down":{"ko":"아래로 내려 보세요","zh-Hant":"往下滑看更多","zh-Hans":"往下滑看更多","ja":"下にスクロール","fr":"Fais défiler","es":"Desliza hacia abajo","vi":"Cuộn xuống","id":"Gulir ke bawah"}};
// 게임과 같은 언어로 나옴. 순서는 ?lang= → 전에 고른 것 → 기기 언어, 없는 언어는 영어
function pickLang(code) {
  const c = (code || "").toLowerCase();
  if (c.startsWith("zh")) return /hans|-cn|-sg/.test(c) ? "zh-Hans" : "zh-Hant";
  const two = c.split(/[-_]/)[0].replace(/^in$/, "id"); // 옛 안드로이드는 인도네시아어를 in으로 보냄
  return LANGS.some(([l]) => l === two) ? two : "en";
}
function startLang() {
  const menu = document.querySelector(".lang");
  const words = [...document.querySelectorAll("[data-t]")].map((el) => [el, el.textContent]);
  for (const [code, name] of LANGS) { const o = new Option(name, code); o.lang = code; menu.add(o); }
  const setLang = (lang) => {
    document.documentElement.lang = menu.value = lang;
    for (const [el, en] of words) el.textContent = TEXT[en]?.[lang] ?? en;
  };
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch {} // 저장이 막힌 브라우저에서도 화면은 나와야 함
  setLang(pickLang(new URLSearchParams(location.search).get("lang") || saved || navigator.language));
  menu.addEventListener("change", () => { setLang(menu.value); try { localStorage.setItem("lang", menu.value); } catch {} });
}
