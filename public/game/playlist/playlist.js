import { zhBySong } from './playlist-translations.js?build=__VERSION__';

export const songs = [
  ['lDK6wPj-b8A', 'あたま、かた、ひざ、あし（まなぼう）——头、肩、膝、脚（学习版）'],
  ['r63TEFAHfzE', 'おかたづけ——收拾整理'],
  ['Q9ocYaQs3g4', 'こんにちは！——你好'],
  ['LqxbNVC0S-8', 'あおがみえる——看见蓝色了'],
  ['WiRbpBwxhfc', 'あるこう あるこう——走一走'],
  ['vKe6Vtfcyb8', 'ちっちゃなゆび——小小手指'],
  ['z9-aptuAX3w', 'かぞえておどろう——数数动一动'],
  ['ngbBbxIZz3A', 'かぞえておどろう ぎゃくバージョン——数数动一动（倒数版）'],
  ['p8dQVYxVMlw', 'ブロッコリーアイスクリームはすき？（パペットバージョン）——你喜欢西兰花冰淇淋吗？（木偶版）'],
  ['JpIBLUynvv8', 'ハチのすみつけた——发现蜂巢'],
  ['m-xZhz8yeqw', 'おなまえは？（ヌードルとおともだち）——你叫什么名字？（面条和朋友们）'],
  ['DDb7-MSpy14', 'ピンクがみえる——我看见粉色了'],
  ['4jAmmCEJGqM', 'くつをはこう——鞋子穿上'],
  ['Kyl9xeeMbKU', 'あめ あめ あっちいけ——雨雨快走开'],
  ['lEsIZrw3zyY', 'はみがきのうた——刷牙歌'],
  ['MWbqDo34rSs', 'いない いない ばあ——躲猫猫'],
  ['ZDCivKXPVLw', 'セブンステップ——七步歌'],
  ['1-Ae5Deniqc', 'ようびのうた——星期歌'],
  ['FAcL1CGivx0', 'おなかすいた？——肚子饿了吗？'],
  ['FIfqUIwbP4A', 'グーチョキパー #1——石头剪刀布 #1'],
  ['wmezzTII8F0', 'おきがえのうた——换衣服之歌'],
  ['b1-Q9IS9aOY', 'あさのしたくのうた——早晨准备歌'],
  ['XXOTxdXNL98', 'ひらいてとじて——张开合上'],
  ['3zTnn11cQz8', 'バスのタイヤ——巴士的轮子'],
  ['8tFdX_w4fJI', 'おふろのうた——洗澡歌'],
  ['5-f3P7gWZzc', 'うれしいときは——开心的时候'],
  ['6hiiyDh9x5k', '10ぴきのきょうりゅう——十只小恐龙'],
  ['xrwxtzWHJyU', '５わのアヒル——五只小鸭'],
  ['3Ik_5vr1xpg', 'できます！——我会！'],
  ['cwW1YnKWTYQ', '５ひきのチビザル——五只小猴子'],
  ['Ol1rmtLRiaM', '🏫 おはようの歌（すずめもちゅんちゅん）——早晨'],
  ['1kf5GUoSWiM', '🏫 給食の歌——午餐'],
  ['tnqkElqRK_s', '🏫 おかえりのうた——放学'],
  ['LRmN6OfOc7g', '🏫 あわてんぼうのサンタクロース——12月'],
  ['ZDDrUWIaxXA', '🏫 雪だるまのチャチャチャ——1月'],
].map(([id, title]) => ({ id, title, url: 'https://www.youtube.com/watch?v=' + id }));

export const levels = ['不熟练', '一般熟练', '熟练'];
export const defaults = { minutes: 20, repeats: [3, 2, 1] };
export const captions = {
  'MWbqDo34rSs': [
    [8, 'いない いない ばあ みいつけた', 'Peek-a-boo, I see you'],
    [15, 'いない いない ばあ みいつけた', 'Peek-a-boo, I see you'],
    [25, 'いない いない ばあ いない いない ばあ いない いない ばあ', 'Peek-a-boo, peek-a-boo, peek-a-boo'],
    [34, 'いない いない ばあ いない いない ばあ みいつけた', 'Peek-a-boo, peek-a-boo, I see you'],
    [44, 'いない いない ばあ みいつけた', 'Peek-a-boo, I see you'],
    [53, 'いない いない ばあ いない いない ばあ いない いない ばあ', 'Peek-a-boo, peek-a-boo, peek-a-boo'],
    [63, 'いない いない ばあ いない いない ばあ いない いない ばあ', 'Peek-a-boo, peek-a-boo, peek-a-boo'],
    [72, 'いない いない ばあ いない いない ばあ みいつけた', 'Peek-a-boo, peek-a-boo, I see you'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 92, ja, en })),
  'ZDCivKXPVLw': [
    [14, '一 二 三 四 五 六 七', 'One two three four five six seven'],
    [22, '一 二 三 一 二 三 一 二 三 四 五 六 七', 'One two three. One two three. One two three four five six seven'],
    [39, '一 二 三 四 五 六 七 一 二 三 四 五 六 七', 'One two three four five six seven. One two three four five six seven'],
    [47, '一 二 三 一 二 三 一 二 三 四 五 六 七', 'One two three. One two three. One two three four five six seven'],
    [54, '一 二 三 一 二 三 一 二 三 四 五 六 七', 'One two three. One two three. One two three four five six seven'],
    [71, '七 六 五 四 三 二 一 七 六 五 四 三 二 一', 'Seven six five four three two one. Seven six five four three two one'],
    [79, '七 六 五 七 六 五 七 六 五 四 三 二 一', 'Seven six five. Seven six five. Seven six five four three two one'],
    [96, '七 六 五 四 三 二 一 七 六 五 四 三 二 一', 'Seven six five four three two one. Seven six five four three two one'],
    [104, '七 六 五 七 六 五 七 六 五 四 三 二 一', 'Seven six five. Seven six five. Seven six five four three two one'],
    [111, '七 六 五 七 六 五 七 六 五 四 三 二 一', 'Seven six five. Seven six five. Seven six five four three two one'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 127, ja, en })),
  '1-Ae5Deniqc': [
    [11, '日曜日 月曜日 火曜日 水曜日 木曜日 金曜日 土曜日', 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'],
    [26, '日曜日 月曜日 火曜日 水曜日 木曜日 金曜日 土曜日', 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'],
    [41, '日曜日 月曜日 火曜日 水曜日 木曜日 金曜日 土曜日', 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'],
    [56, '日曜日 月曜日 火曜日 水曜日 木曜日 金曜日 土曜日', 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 34, ja, en })),
  'FAcL1CGivx0': [
    [11, 'お腹空いた？ 空いたよ', 'Are you hungry? Yes, I am. Are you hungry?'],
    [22, '空いたよ ん～ バナナ', 'Yes, I am. Mmm...a banana!'],
    [30, 'もぐもぐもぐもぐ もぐもぐ 美味しいな お腹空いた？', 'Yum, yum, yum, yum, yum, yum, yum, yum, yum! Are you hungry?'],
    [41, 'お腹空いた？ 空いたよ お腹空いた？ 空いたよ', 'Are you hungry? Yes, I am. Are you hungry? Yes, I am.'],
    [52, 'ん～ リンゴ もぐもぐもぐもぐ もぐもぐ 美味しいな', 'Mmm...an apple! Yum, yum, yum, yum, yum, yum, yum, yum, yum!'],
    [62, 'お腹空いた？ 空いたよ お腹空いた？', 'Are you hungry? Yes, I am. Are you hungry?'],
    [73, '空いたよ ん～ ブドウ', 'Yes, I am. Mmm...grapes!'],
    [81, 'もぐもぐもぐもぐ もぐもぐ 美味しいな お腹空いた？', 'Yum, yum, yum, yum, yum, yum, yum, yum, yum! Are you hungry?'],
    [91, 'お腹空いた？ 空いたよ お腹空いた？ 空いたよ', 'Are you hungry? Yes, I am. Are you hungry? Yes, I am.'],
    [103, 'ん～ スイカ もぐもぐもぐもぐ もぐもぐ 美味しいな', 'Mmm...watermelon! Yum, yum, yum, yum, yum, yum, yum, yum, yum!'],
    [112, 'ごちそうさま！', "I'm full!"],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 119, ja, en })),
  'FIfqUIwbP4A': [
    [13, 'グーチョキパーで グーチョキパーで なにつくろう なにつくろう', 'Rock, scissors, paper. Rock, scissors, paper. What can you make? What can you make?'],
    [20, '右手はパーで 左手もパーで チョウチョウ', 'Right hand paper! Left hand paper! It\'s a butterfly!'],
    [34, 'グーチョキパーで グーチョキパーで なにつくろう なにつくろう', 'Rock, scissors, paper. Rock, scissors, paper. What can you make? What can you make?'],
    [43, '右手はグーで 左手はチョキで カタツムリ', 'Right hand rock! Left hand scissors! It\'s a snail!'],
    [56, 'グーチョキパーで グーチョキパーで なにつくろう なにつくろう', 'Rock, scissors, paper. Rock, scissors, paper. What can you make? What can you make?'],
    [64, '右手はチョキで 左手もチョキで カニさん', 'Right hand scissors! Left hand scissors! It\'s a crab!'],
    [78, 'グーチョキパーで グーチョキパーで なにつくろう なにつくろう', 'Rock, scissors, paper. Rock, scissors, paper. What can you make? What can you make?'],
    [86, '右手はパーで 左手もパーで うわー ライオンだ', 'Right hand paper! Left hand paper! Oh no! It\'s a lion!'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 99, ja, en })),
  'wmezzTII8F0': [
    [10, 'Tシャツを着よう こうやって 着よう', 'This is the way we put on our t-shirt. Put on our t-shirt like this.'],
    [17, 'Tシャツを着よう 毎朝着よう', 'This is the way we put on our t-shirt. We get dressed every day.'],
    [27, 'ズボンをはこう こうやって はこう', 'This is the way we put on our pants. Put on our pants like this.'],
    [34, 'ズボンをはこう 毎朝はこう', 'This is the way we put on our pants. We get dressed every day.'],
    [43, 'ボタンをとめよう こうやって とめよう', 'This is the way we button our shirt. Button our shirt like this.'],
    [50, 'ボタンをとめよう 毎朝とめよう', 'This is the way we button our shirt. We get dressed every day.'],
    [60, '靴下をはこう こうやって はこう', 'This is the way we put on our socks. Put on our socks like this.'],
    [66, '靴下をはこう 毎朝はこう', 'This is the way we put on our socks. We get dressed every day.'],
    [76, '靴紐を結ぼう こうやって 結ぼう', 'This is the way we tie our shoes. Tie our shoes like this.'],
    [83, '靴紐を結ぼう 毎朝結ぼう', 'This is the way we tie our shoes. We get dressed every day.'],
    [93, 'チャックをしめよう こうやって しめよう', 'This is the way we zip up our jacket. Zip up our jacket like this.'],
    [99, 'チャックをしめよう 毎朝しめよう', 'This is the way we zip up our jacket. We get dressed every day.'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 114, ja, en })),
  'b1-Q9IS9aOY': [
    [14, 'お顔を洗おう こうやって洗おう', 'Let’s wash our face, wash it like this, let’s wash our face'],
    [21, 'お顔を洗おう 毎朝洗おう', 'Wash it every morning, let’s wash it'],
    [31, 'お顔を洗おう 髪の毛をとかそう', 'Let’s wash it, let’s comb our hair'],
    [41, '髪の毛をとかそう こうやってとかそう 髪の毛をとかそう 毎朝とかそう', 'Comb it like this, let’s comb our hair, comb it every morning'],
    [50, '髪の毛をとかそう 髪の毛をとかそう', 'Let’s comb our hair, let’s comb it'],
    [62, '歯磨きをしよう こうやって歯磨きしよう 歯磨きをしよう', 'Let’s brush our teeth, brush them like this, let’s brush our teeth'],
    [70, '歯磨きをしよう 毎朝歯磨きしよう', 'Brush them every morning, let’s brush them'],
    [79, '歯磨きをしよう 洋服を着よう', 'Let’s brush them, let’s get dressed'],
    [89, '洋服を着よう こうやって着よう 洋服を着よう 毎朝着よう', 'Get dressed like this, let’s get dressed, get dressed every morning'],
    [111, '学校へ行こう こうやって行こう 学校へ行こう', 'Let’s go to school, go to school like this, let’s go to school'],
    [118, 'さようなら', 'See you later'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 132, ja, en })),
  'XXOTxdXNL98': [
    [9, '開いて閉じて 開いて閉じて おててを叩こう パンパンパン', 'Open shut, open shut. Let’s clap your hands, clap clap clap.'],
    [18, '開いて閉じて 開いて閉じて おひざの上で トントントン', 'Open shut, open shut. On your lap, tap tap tap.'],
    [31, '大きい 小さい 大きい小さい 大きい小さい', 'Big. Small. Big small, big small.'],
    [39, '大きい大きい 小さい 大きい小さい 大きい小さい', 'Big big, small. Big small, big small.'],
    [53, 'ください 結構です ください 結構です', 'Please. No, thank you. Please. No, thank you.'],
    [62, 'ください 結構です ください ください 結構です', 'Please. No, thank you. Please. Please. No, thank you.'],
    [72, '早い 遅い', 'Fast. Slow.'],
    [75, '早い 遅い 早い 遅い 早い早い 早い 遅い', 'Fast slow, fast slow. Fast fast fast fast slow.'],
    [84, '早い 遅い 早い 遅い 早い早い 早い 遅い 大きい声 静かな声', 'Fast slow, fast slow. Fast fast fast fast slow. Loud. Quiet.'],
    [98, '大きい声 静かな声 大きい声 静かな声 大きい大きい シーッ 静かな声', 'Loud quiet, loud quiet. Loud loud. Shhh. Quiet.'],
    [107, '大きい声 静かな声 大きい声 静かな声 大きい大きい シーッ 静かな声', 'Loud quiet, loud quiet. Loud loud. Shhh. Quiet.'],
    [117, 'いないいないばあ！', 'Peek-a-boo!'],
    [121, 'いないいないばあ いないいないばあ いないいないばあ！', 'Peek-a-boo, peek-a-boo. Peek-a peek-a peek-a-boo!'],
    [130, 'いないいないばあ いないいないばあ いないいないばあ！', 'Peek-a-boo, peek-a-boo. Peek-a peek-a peek-a-boo!'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 156, ja, en })),
  '3zTnn11cQz8': [
    [27, 'バスのタイヤ 回る 回る 回る 回る 回る バスのタイヤ 回る 回る', 'The wheels on the bus go round and round, round and round, round and round. The wheels on the bus go round and round'],
    [36, 'バスのタイヤ 回る 回る', 'Round and round.'],
    [47, 'バスの扉 開いて閉じて 開いて閉じて 開いて閉じて', 'The door on the bus goes open and shut, open and shut, open and shut'],
    [61, 'バスのワイパー シュッシュッシュ シュッシュッシュ シュッシュッシュ', 'The wipers on the bus go swish swish swish, swish swish swish, swish swish swish'],
    [70, 'バスのワイパー シュッシュッシュ シュッシュッシュ バスのクラクション ブッブッブー', 'The wipers on the bus go swish swish swish. The horn on the bus goes beep beep beep'],
    [81, 'バスのクラクション ブッブッブー ブッブッブー ブッブッブー', 'Beep beep beep, beep beep beep. The horn on the bus goes beep beep beep'],
    [95, 'バスのお客さん 上がって下がって 上がって下がって 上がって下がって', 'The people on the bus go up and down, up and down, up and down'],
    [101, 'バスのお客さん 上がって下がって 赤ちゃんは わんわんわん', 'The people on the bus go up and down, up and down. The babies on the bus go wah wah wah'],
    [112, '赤ちゃんは わんわんわん わんわんわん バスのママは シーッ シーッ シーッ', 'The babies on the bus go wah wah wah, wah wah wah. The mommies on the bus go shhh shhh shhh'],
    [134, 'バスのママは シーッ シーッ シーッ バスのパパは シーッ シーッ シーッ', 'Shhh shhh shhh, shhh shhh shhh. The daddies on the bus go shhh shhh shhh'],
    [142, 'バスのパパは シーッ シーッ シーッ', 'Shhh shhh shhh'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 157, ja, en })),
  '8tFdX_w4fJI': [
    [13, '髪洗えるかな？', 'Can you wash your hair?'],
    [17, '髪洗えるよ 足洗えるかな？', 'I can wash my hair. Can you wash your feet?'],
    [25, '足洗えるよ 顔洗えるかな？', 'I can wash my feet. Can you wash your face?'],
    [33, '顔洗えるよ ひざ洗えるかな？', 'I can wash my face. Can you wash your knees?'],
    [41, 'ひざ洗えるよ 髪洗えるよ', 'I can wash my knees. I can wash my hair'],
    [49, '足洗えるよ 顔洗えるよ', 'I can wash my feet. I can wash my face'],
    [58, 'ひざ洗えるよ お風呂の入り方', 'I can wash my knees. This is the way we take a bath'],
    [69, '肩洗えるかな？', 'Can you wash your shoulders?'],
    [73, '肩洗えるよ つま先洗えるかな？', 'I can wash my shoulders. Can you wash your toes?'],
    [81, 'つま先洗えるよ 手は洗えるかな？', 'I can wash my toes. Can you wash your hands?'],
    [89, '手も洗えるよ 鼻洗えるかな？', 'I can wash my hands. Can you wash your nose?'],
    [97, '鼻洗えるよ 肩洗えるよ', 'I can wash my nose. I can wash my shoulders'],
    [105, 'つま先洗えるよ 手も洗えるよ', 'I can wash my toes. I can wash my hands'],
    [113, '鼻洗えるよ お風呂の入り方', 'I can wash my nose. This is the way we take a bath'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 130, ja, en })),
  '5-f3P7gWZzc': [
    [13, '嬉しい時は 拍手しよう', "When you're happy, clap your hands. When you're happy, clap your hands"],
    [21, '嬉しい時は 拍手しよう パンパン', "When you're happy, clap your hands, clap clap. When you're happy, clap your hands"],
    [34, '怒ってる時は 足鳴らそう', "When you're angry, stomp your feet. When you're angry, stomp your feet"],
    [42, '怒ってる時は 足鳴らそう ドンドン', "When you're angry, stomp your feet, stomp stomp. When you're angry, stomp your feet"],
    [55, '怖い時は 叫ぼう キャーキャー', "When you're scared, scream (scream). When you're scared, scream (scream)"],
    [63, '怖い時は 叫ぼう キャーキャー', "When you're scared, scream (scream). When you're scared, scream (scream)"],
    [76, '眠い時は 昼寝しよう', "When you're sleepy, take a nap. When you're sleepy, take a nap"],
    [84, '眠い時は 昼寝しよう スヤスヤ', "When you're sleepy, take a nap. When you're sleepy, take a nap, sleepy sleepy"],
    [96, '嬉しい時は 拍手しよう', "When you're happy, clap your hands. When you're happy, clap your hands"],
    [105, '嬉しい時は 拍手しよう パンパン', "When you're happy, clap your hands, clap clap. When you're happy, clap your hands"],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 119, ja, en })),
  '6hiiyDh9x5k': [
    [9, 'ステゴサウルス いっぴき にひき さんびきのきょうりゅう', 'Stegosaurus. One two three dinosaurs'],
    [16, 'よんひき ごひき ろっぴきのきょうりゅう ななひき はっぴき きゅうひきのきょうりゅう', 'Four five six dinosaurs. Seven eight nine dinosaurs'],
    [24, 'じっぴきのあかちゃんきょうりゅう トリケラトプス', 'Ten dinosaur babies. Triceratops'],
    [36, 'いっぴき にひき さんびきのきょうりゅう よんひき ごひき ろっぴきのきょうりゅう', 'One two three dinosaurs. Four five six dinosaurs'],
    [44, 'ななひき はっぴき きゅうひきのきょうりゅう じっぴきのあかちゃんきょうりゅう', 'Seven eight nine dinosaurs. Ten dinosaur babies'],
    [56, 'テロダクティル いっぴき にひき さんびきのきょうりゅう', 'Pterodactyl. One two three dinosaurs'],
    [63, 'よんひき ごひき ろっぴきのきょうりゅう ななひき はっぴき きゅうひきのきょうりゅう', 'Four five six dinosaurs. Seven eight nine dinosaurs'],
    [71, 'じっぴきのあかちゃんきょうりゅう ブロントサウルス', 'Ten dinosaur babies. Brontosaurus'],
    [83, 'いっぴき にひき さんびきのきょうりゅう よんひき ごひき ろっぴきのきょうりゅう', 'One two three dinosaurs. Four five six dinosaurs'],
    [91, 'ななひき はっぴき きゅうひきのきょうりゅう じっぴきのあかちゃんきょうりゅう', 'Seven eight nine dinosaurs. Ten dinosaur babies'],
    [102, 'ティラノサウルス・レックス いっぴき にひき さんびきのきょうりゅう', 'Tyrannosaurus Rex. One two three dinosaurs'],
    [111, 'よんひき ごひき ろっぴきのきょうりゅう ななひき はっぴき きゅうひきのきょうりゅう', 'Four five six dinosaurs. Seven eight nine dinosaurs'],
    [119, 'じっぴきのあかちゃんきょうりゅう', 'Ten dinosaur babies'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 132, ja, en })),
  'xrwxtzWHJyU': [
    [12, '５羽のアヒルがお出かけ 丘を越えて遠くへ', 'Five little ducks went out, over the hill and far away'],
    [21, 'ママが呼んだ ガーガーガーガー でも戻って来たのは４羽だけ', 'Mother duck said, quack quack quack quack, but only four little ducks came back'],
    [29, '１、２、３、４', 'One, two, three, four'],
    [37, '４羽のアヒルがお出かけ 丘を越えて遠くへ', 'Four little ducks went out, over the hill and far away'],
    [46, 'ママが呼んだ ガーガーガーガー でも戻って来たのは３羽だけ', 'Mother duck said, quack quack quack quack, but only three little ducks came back'],
    [54, '１、２、３ ３羽のアヒルがお出かけ', 'One, two, three. Three little ducks went out'],
    [64, '丘を越えて遠くへ ママが呼んだ ガーガーガーガー', 'Over the hill and far away. Mother duck said, quack quack quack quack'],
    [72, 'でも戻って来たのは２羽だけ １、２', 'But only two little ducks came back. One, two'],
    [81, '２羽のアヒルがお出かけ 丘を越えて遠くへ', 'Two little ducks went out, over the hill and far away'],
    [89, 'ママが呼んだ ガーガーガーガー でも戻って来たのは１羽だけ', 'Mother duck said, quack quack quack quack, but only one little duck came back'],
    [97, '１ １羽のアヒルがお出かけ 丘を越えて遠くへ', 'One. One little duck went out, over the hill and far away'],
    [108, 'ママが呼んだ ガーガーガーガー でも１羽も戻って来なかった', 'Mother duck said, quack quack quack quack, but none of the five little ducks came back'],
    [120, '寂しいママがお出かけ 丘を越えて遠くへ', 'Sad mother duck went out, over the hill and far away'],
    [129, 'ママが呼んだ ガーガーガーガー そして５羽のアヒルが戻って来た', 'Mother duck said, quack quack quack quack, and all five little ducks came back'],
    [137, '５羽のアヒルがお出かけ 丘を越えて遠くへ', 'Five little ducks went out, over the hill and far away'],
    [145, 'ママが呼んだ ガーガーガーガー そして５羽のアヒルが戻って来た', 'Mother duck said, quack quack quack quack, and all five little ducks came back'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 161, ja, en })),
  '3Ik_5vr1xpg': [
    [7, 'トリさん 拍手できますか？', 'Little bird, can you clap?'],
    [14, 'いいえ 拍手できません', "No, I can't clap."],
    [20, 'トリさん 空を飛べますか？', 'Little bird, can you fly?'],
    [26, '飛べます 飛べます 飛べます', 'I can fly. I can fly. I can fly.'],
    [35, 'ゾウさん 空を飛べますか？', 'Elephant, can you fly?'],
    [41, 'いいえ 空を飛べません', "No, I can't fly."],
    [48, 'ゾウさん 足を鳴らせますか？', 'Elephant, can you stomp?'],
    [54, '鳴らせます 鳴らせます 鳴らせます', 'I can stomp. I can stomp. I can stomp.'],
    [63, 'サカナさん 足を鳴らせますか？', 'Little fish, can you stomp?'],
    [69, 'いいえ 足を鳴らせません', "No, I can't stomp."],
    [75, 'サカナさん 泳げますか？', 'Little fish, can you swim?'],
    [82, '泳げます 泳げます 泳げます', 'I can swim. I can swim. I can swim.'],
    [91, 'ゴリラさん 泳げますか？', 'Gorilla, can you swim?'],
    [97, 'いいえ 泳げません', "No, I can't swim."],
    [103, 'ゴリラさん 登れますか？', 'Gorilla, can you climb?'],
    [110, '登れます 登れます 登れます', 'I can climb. I can climb. I can climb.'],
    [119, 'バッファローさん 登れますか？', 'Buffalo, can you climb?'],
    [125, 'いいえ 登れません', "No, I can't climb."],
    [131, 'バッファローさん 走れますか？', 'Buffalo, can you run?'],
    [137, '走れます 走れます 走れます', 'I can run. I can run. I can run.'],
    [147, '男の子 女の子 歌えますか？', 'Boys and girls, can you sing?'],
    [153, '歌えます 歌えます 歌えます', 'We can sing. We can sing. We can sing.'],
    [159, '男の子 女の子 踊れますか？', 'Boys and girls, can you dance?'],
    [165, '踊れます 踊れます 踊れます', 'We can dance. We can dance. We can dance.'],
    [171, '歌えます 踊れます できます！', 'We can sing. We can dance. Yes, we can.'],
    [184, 'できます できます できます', 'Yes, we can. Yes, we can. Yes, we can.'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 210, ja, en })),
  'cwW1YnKWTYQ': [
    [19, '５匹のチビザル ベッドでピョン', 'Five little monkeys jumping on the bed'],
    [27, '１匹落ちて頭をドン ママがお医者に話したら ピョンピョンだめよと叱られた', 'One fell off and bumped his head. When mama talked to the doctor, she was scolded, “No more jumping!”'],
    [41, '４匹のチビザル ベッドでピョン', 'Four little monkeys jumping on the bed'],
    [49, '１匹落ちて頭をドン ママがお医者に話したら ピョンピョンだめよと叱られた', 'One fell off and bumped his head. When mama talked to the doctor, she was scolded, “No more jumping!”'],
    [63, '３匹のチビザル ベッドでピョン', 'Three little monkeys jumping on the bed'],
    [71, '１匹落ちて頭をドン ママがお医者に話したら ピョンピョンだめよと叱られた', 'One fell off and bumped her head. When mama talked to the doctor, she was scolded, “No more jumping!”'],
    [85, '２匹のチビザル ベッドでピョン', 'Two little monkeys jumping on the bed'],
    [93, '１匹落ちて頭をドン ママがお医者に話したら ピョンピョンだめよと叱られた', 'One fell off and bumped his head. When mama talked to the doctor, she was scolded, “No more jumping!”'],
    [107, '１匹のチビザル ベッドでピョン', 'One little monkey jumping on the bed'],
    [115, '１匹落ちて頭をドン ママがお医者に話したら ピョンピョンだめよと叱られた', 'She finally fell off and bumped her head. When mama talked to the doctor, she was scolded, “No more jumping!”'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 130, ja, en })),
  'lDK6wPj-b8A': [
    [11, 'あたま かた ひざ あし', 'Head, shoulders, knees, toes'],
    [18, 'あたま かた ひざ あし', 'Head, shoulders, knees, toes'],
    [26, 'め みみ くち はな', 'Eyes, ears, mouth and nose'],
    [34, 'あたま かた ひざ あし', 'Head, shoulders, knees, toes'],
    [48, 'あたま かた ひざ あし ひざ あし', 'Head, shoulders, knees and toes, knees and toes'],
    [54, 'め と みみ と くち と はな', 'Eyes and ears and mouth and nose'],
    [61, 'あたま かた ひざ あし ひざ あし', 'Head, shoulders, knees and toes, knees and toes'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 77, ja, en })),
  'r63TEFAHfzE': [
    [12, '片付け 片付け 片付けしましょう', "Clean up, clean up, let's clean up"],
    [22, '片付け 片付け 片付けよう', "Clean up, clean up, let's clean up"],
    [36, '片付け 片付け 片付けしましょう', "Clean up, clean up, let's clean up"],
    [46, '片付け 片付け 片付けよう', "Clean up, clean up, let's clean up"],
    [57, '片付け 片付け 片付け お片付け', 'Clean up, clean up, clean up, put your things away'],
    [67, 'おもちゃをしまって 本をしまって 靴をしまって 片付けよう', 'Pick up your toys, pick up your books, pick up your shoes, put your things away'],
    [76, '片付け 片付け 片付けしましょう', "Clean up, clean up, let's clean up"],
    [86, '片付け 片付け 片付けよう', "Clean up, clean up, let's clean up"],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 101, ja, en })),
  'Q9ocYaQs3g4': [
    [11, 'こんにちは！ こんにちは！ 今日は元気？ こんにちは！ こんにちは！ 今日は元気？', 'Hello! Hello! How are you today? Hello! Hello! How are you today?'],
    [21, '元気！ バツグン！ 気分はサイコー！', "I'm good! I'm great! I'm wonderful! I'm good!"],
    [30, '元気！ バツグン！ 気分はサイコー！', "I'm great! I'm wonderful!"],
    [37, 'こんにちは！ こんにちは！ 今日は元気？ こんにちは！ こんにちは！ 今日は元気？', 'Hello! Hello! How are you today? Hello! Hello! How are you today?'],
    [46, '疲れた お腹すいた 元気ないよ 疲れた', "I'm tired. I'm hungry. I'm not so good. I'm tired."],
    [56, 'お腹すいた 元気ないよ こんにちは！ こんにちは！ 今日は元気？', "I'm hungry. I'm not so good. Hello! Hello! How are you today?"],
    [67, 'こんにちは！ こんにちは！ 今日は元気？ こんにちは！ こんにちは！ 今日は元気？', 'Hello! Hello! How are you today? Hello! Hello! How are you today?'],
    [77, 'こんにちは！ こんにちは！ 今日は元気？', 'Hello! Hello! How are you today?'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 89, ja, en })),
  'LqxbNVC0S-8': [
    [15, '青！', 'Blue!'],
    [17, '青が見える', 'I see blue. Blue!'],
    [21, '青 青 青が見える', 'I see blue. Blue! Blue! I see blue.'],
    [29, '青色の物を探そう！', "Let's find something blue."],
    [50, '黄色！', 'Yellow!'],
    [52, '黄色が見える', 'I see yellow. Yellow!'],
    [57, '黄色 黄色 黄色が見える', 'I see yellow. Yellow! Yellow! I see yellow.'],
    [64, '黄色の物を探そう！', "Let's find something yellow."],
    [86, '赤！', 'Red!'],
    [88, '赤が見える', 'I see red. Red!'],
    [92, '赤 赤 赤が見える 赤色の物を探そう！', "I see red. Red! Red! I see red. Let's find something red."],
    [121, '紫！', 'Purple!'],
    [123, '紫が見える', 'I see purple. Purple!'],
    [128, '紫 紫 紫が見える 紫色の物を探そう！', "I see purple. Purple! Purple! I see purple. Let's find something purple."],
    [157, '青 黄色 赤 紫', 'Blue, yellow, red, purple.'],
    [166, 'いろんな色が見える', 'I see so many colors.'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 180, ja, en })),
  'WiRbpBwxhfc': [
    [18, '歩こう 歩こう ピョンピョンピョン 走ろう 走ろう さあ止まれ', "Walking walking. Hop hop hop. Running running. Now let's stop. Now let's stop."],
    [31, '歩こう 歩こう ピョンピョンピョン', 'Walking walking. Hop hop hop.'],
    [37, '走ろう 走ろう さあ止まれ', "Running running. Now let's stop. Now let's stop."],
    [44, 'つま先歩き', 'Tiptoe.'],
    [50, 'ジャンプ ジャンプ ジャンプ', 'Jump jump jump.'],
    [57, 'スイスイ泳いで', 'Swimming.'],
    [63, 'さあ寝ましょう', "Now let's sleep."],
    [71, '起きて 時間だよ 早くできるかな？ やってみよう', "Wake up! It's time! Can you go fast? Let's try it!"],
    [78, '歩こう 歩こう ピョンピョンピョン 走ろう 走ろう さあ止まれ', "Walking walking. Hop hop hop. Running running. Now let's stop. Now let's stop."],
    [85, '歩こう 歩こう ピョンピョンピョン 走ろう 走ろう さあ止まれ', "Walking walking. Hop hop hop. Running running. Now let's stop. Now let's stop."],
    [93, 'ふう！', 'Whew!'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 101, ja, en })),
  'vKe6Vtfcyb8': [
    [9, 'ちっちゃな指 ちっちゃな指 ちっちゃな指 トントントン', 'Little finger, little finger, little finger. Tap tap tap.'],
    [16, '上指して 下指して 頭の上に 頭！', 'Point upward. Point downward. On your head. Head!'],
    [27, 'ちっちゃな指 ちっちゃな指 ちっちゃな指 トントントン 上指して', 'Little finger, little finger, little finger. Tap tap tap. Point upward.'],
    [36, '下指して お鼻の上に お鼻！', 'Point downward. On your nose. Nose!'],
    [45, 'ちっちゃな指 ちっちゃな指 ちっちゃな指 トントントン 上指して', 'Little finger, little finger, little finger. Tap tap tap. Point upward.'],
    [54, '下指して おあごの上に おあご！', 'Point downward. On your chin. Chin!'],
    [63, 'ちっちゃな指 ちっちゃな指 ちっちゃな指 トントントン', 'Little finger, little finger, little finger. Tap tap tap.'],
    [70, '上指して 下指して 腕の上に 腕！', 'Point upward. Point downward. On your arm. Arm!'],
    [81, 'ちっちゃな指 ちっちゃな指 ちっちゃな指 トントントン 上指して', 'Little finger, little finger, little finger. Tap tap tap. Point upward.'],
    [90, '下指して ひざの上に ひざ！', 'Point downward. On your knee. Knee!'],
    [99, 'ちっちゃな指 ちっちゃな指 ちっちゃな指 トントントン 上指して', 'Little finger, little finger, little finger. Tap tap tap. Point upward.'],
    [108, '下指して 足の上に 足！ ひざの上に ひざ！', 'Point downward. On your foot. Foot! On your knee. Knee!'],
    [117, '腕の上に 腕！ おあごの上に おあご！', 'On your arm. Arm! On your chin. Chin!'],
    [124, 'お鼻の上に お鼻！ 頭の上に 頭！', 'On your nose. Nose! On your head. Head!'],
    [131, 'さようなら！ バイバイ！', "Let's say goodbye. Goodbye!"],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 139, ja, en })),
  'z9-aptuAX3w': [
    [9, '数え歌を始めるよ！', "Let's start the counting song!"],
    [21, '二十まで数えられるかな？ やってみよう！', "Can you count to twenty? Let's try!"],
    [28, '一 二 三 四 五', 'One, two, three, four, five.'],
    [38, '六 七 八 九 十', 'Six, seven, eight, nine, ten.'],
    [48, '十一 十二 十三 十四', 'Eleven, twelve, thirteen, fourteen.'],
    [56, '十五 十六 十七 十八', 'Fifteen, sixteen, seventeen, eighteen.'],
    [64, '十九 二十 楽しかったね！', 'Nineteen, twenty. That was fun!'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 80, ja, en })),
  'ngbBbxIZz3A': [
    [9, '二十から一まで数えてみるよ 準備はいいかな？', "Let's count down from 20 to 1. Are you ready?"],
    [25, 'いくよ！', 'Here we go!'],
    [29, '二十 十九 十八 十七 十六', 'Twenty, nineteen, eighteen, seventeen, sixteen.'],
    [39, '十五 十四 十三 十二', 'Fifteen, fourteen, thirteen, twelve.'],
    [47, '十一 十 十 九 八 七', 'Eleven, ten, nine, eight, seven.'],
    [56, '六 五 四 三 二', 'Six, five, four, three, two.'],
    [67, '一 よくできたね！', 'One. Good job!'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 78, ja, en })),
  'p8dQVYxVMlw': [
    [16, 'ブロッコリーは好き？ 好きだよ 好きだよ', 'Do you like broccoli? Yes, I do. Yes, I do.'],
    [24, 'アイスクリームは好き？ 好きだよ 好きだよ', 'Do you like ice cream? Yes, I do. Yes, I do.'],
    [33, 'ブロッコリーアイスクリームは好き？ 嫌いだよ', "Do you like broccoli ice cream? No, I don't."],
    [41, 'まずい ドーナツは好き？', 'Yucky. Do you like donuts?'],
    [52, '好きだよ 好きだよ ジュースは好き？', 'Yes, I do. Yes, I do. Do you like juice?'],
    [60, '好きだよ 好きだよ ドーナツジュースは好き？', 'Yes, I do. Yes, I do. Do you like donut juice?'],
    [71, '嫌いだよ', "No, I don't."],
    [73, 'まずい ポップコーンは好き？', 'Yucky. Do you like popcorn?'],
    [84, '好きだよ 好きだよ ピザは好き？', 'Yes, I do. Yes, I do. Do you like pizza?'],
    [92, '好きだよ 好きだよ ポップコーンピザは好き？', 'Yes, I do. Yes, I do. Do you like popcorn pizza?'],
    [103, '嫌いだよ', "No, I don't."],
    [105, 'まずい バナナは好き？', 'Yucky. Do you like bananas?'],
    [116, '好きだよ 好きだよ スープは好き？', 'Yes, I do. Yes, I do. Do you like soup?'],
    [124, '好きだよ 好きだよ バナナスープは好き？', 'Yes, I do. Yes, I do. Do you like banana soup?'],
    [135, '嫌いだよ', "No, I don't."],
    [137, 'まずい', 'Yucky.'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 150, ja, en })),
  'JpIBLUynvv8': [
    [16, 'ハチの巣みつけた ハチはどこ？ 見付からないようにかくれんぼ', 'Here is the beehive. But where are all the bees? Hiding away where nobody sees.'],
    [25, 'ハチの巣からこんにちは １ ２ ３ ４ ５', 'Here they come flying out of their hive. One, two, three, four, five!'],
    [40, 'ハチの巣みつけた ハチはどこ？ 見付からないようにかくれんぼ', 'Here is the beehive. But where are all the bees? Hiding away where nobody sees.'],
    [48, 'ハチの巣からこんにちは １ ２ ３ ４ ５', 'Here they come flying out of their hive. One, two, three, four, five!'],
    [60, '高くブンブン 低くブンブン', 'Buzz up high. Buzz down low.'],
    [68, '早くブンブン ゆっくりブンブン', 'Buzzing fast. Buzzing slow.'],
    [77, '左にブンブン 右にブンブン', 'Buzz to the left. Buzz to the right.'],
    [85, 'ブンブンおやすみなさい', 'Buzz all day but sleep at night.'],
    [96, 'ハチの巣みつけた ハチはどこ？ 見付からないようにかくれんぼ', 'Here is the beehive. But where are all the bees? Hiding away where nobody sees.'],
    [105, 'ハチの巣からこんにちは １ ２ ３ ４ ５', 'Here they come flying out of their hive. One, two, three, four, five!'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 125, ja, en })),
  'm-xZhz8yeqw': [
    [12, 'こんにちは お名前は？', "Hello, hello. What's your name?"],
    [21, 'ぼくはヌードル わたしはブロッサム はじめまして', 'My name is Noodle. My name is Blossom. Nice to meet you.'],
    [34, 'こんにちは お名前は？', "Hello, hello. What's your name?"],
    [42, 'チーズィー ブロッコリー', 'My name is Cheesy. My name is Broccoli.'],
    [54, 'はじめまして こんにちは お名前は？', "Nice to meet you. Hello, hello. What's your name?"],
    [68, 'ジェリー カーネル はじめまして', 'My name is Jelly. My name is Kernel. Nice to meet you.'],
    [82, 'よろしくね', "Let's be friends!"],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 95, ja, en })),
  'DDb7-MSpy14': [
    [14, 'ピンク！', 'Pink!'],
    [16, 'ピンクが見える', 'I see pink. Pink!'],
    [21, 'ピンク ピンク ピンクが見える ピンク色の物を探そう！', "I see pink. Pink! Pink! I see pink. Let's find something pink!"],
    [49, 'オレンジ！', 'Orange!'],
    [52, 'オレンジが見える', 'I see orange. Orange!'],
    [56, 'オレンジ オレンジ オレンジが見える オレンジ色の物を探そう！', "I see orange. Orange! Orange! I see orange. Let's find something orange!"],
    [85, '茶色！', 'Brown!'],
    [87, '茶色が見える', 'I see brown. Brown!'],
    [92, '茶色 茶色 茶色が見える 茶色の物を探そう！', "I see brown. Brown! Brown! I see brown. Let's find something brown!"],
    [121, '緑！', 'Green!'],
    [123, '緑が見える', 'I see green. Green!'],
    [127, '緑 緑 緑が見える', 'I see green. Green! Green! I see green.'],
    [134, '緑色の物を探そう！', "Let's find something green!"],
    [156, 'ピンク オレンジ 茶色 緑', 'Pink, orange, brown, green.'],
    [165, 'いろんな色が見える', 'I see many colors.'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 178, ja, en })),
  '4jAmmCEJGqM': [
    [20, '靴を履こう 履こう 履こう', "Let's put on your shoes, put them on, put them on."],
    [28, '靴を履こう 履こう 履こう', "Let's put on your shoes, put them on, put them on."],
    [37, '靴を履こう 出かけるよ 急げ 急げ さあ急げ', "Let's put on your shoes. Let's go outside. Hurry up, hurry up, let's hurry up."],
    [54, 'ジャケット着よう 着よう 着よう', "Let's put on your jacket, put it on, put it on."],
    [62, 'ジャケット着よう 着よう 着よう', "Let's put on your jacket, put it on, put it on."],
    [71, 'ジャケット着よう 出かけるよ 急げ 急げ さあ急げ', "Let's put on your jacket. Let's go outside. Hurry up, hurry up, let's hurry up."],
    [88, 'スカーフ巻こう 巻こう 巻こう', "Let's put on your scarf, put it on, put it on."],
    [97, 'スカーフ巻こう 巻こう 巻こう', "Let's put on your scarf, put it on, put it on."],
    [105, 'スカーフ巻こう 出かけるよ 急げ 急げ さあ急げ', "Let's put on your scarf. Let's go outside. Hurry up, hurry up, let's hurry up."],
    [122, '帽子かぶろう かぶろう かぶろう', "Let's put on your hat, put it on, put it on."],
    [131, '帽子かぶろう かぶろう かぶろう', "Let's put on your hat, put it on, put it on."],
    [139, '帽子かぶろう 出かけるよ 急げ 急げ さあ急げ', "Let's put on your hat. Let's go outside. Hurry up, hurry up, let's hurry up."],
    [157, '早く靴を履こう ジャケット着よう', "Let's put on your shoes quickly. Let's put on your jacket."],
    [166, 'スカーフ巻こう 帽子かぶろう', "Let's put on your scarf. Let's put on your hat."],
    [174, '急げ 急げ さあ急げ', "Hurry up, hurry up, let's hurry up."],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 192, ja, en })),
  'Kyl9xeeMbKU': [
    [20, '雨 雨 あっち行け 出直しておいで お父さん 遊びたい', 'Rain rain go away. Come again another day. Daddy wants to play.'],
    [29, '雨 雨 あっち行け 雨 雨 あっち行け', 'Rain rain go away. Rain rain go away.'],
    [41, '出直しておいで お母さん 遊びたい 雨 雨 あっち行け', 'Come again another day. Mommy wants to play. Rain rain go away.'],
    [57, '雨 雨 あっち行け 出直しておいで お兄ちゃん 遊びたい', 'Rain rain go away. Come again another day. Older brother wants to play.'],
    [65, '雨 雨 あっち行け 雨 雨 あっち行け', 'Rain rain go away. Rain rain go away.'],
    [78, '出直しておいで お姉ちゃん 遊びたい 雨 雨 あっち行け', 'Come again another day. Older sister wants to play. Rain rain go away.'],
    [94, '雨 雨 あっち行け 出直しておいで 赤ちゃん 遊びたい', 'Rain rain go away. Come again another day. Baby wants to play.'],
    [102, '雨 雨 あっち行け 雨 雨 あっち行け', 'Rain rain go away. Rain rain go away.'],
    [115, '出直しておいで みんな 遊びたい 雨 雨 あっち行け', 'Come again another day. All the family wants to play. Rain rain go away.'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 135, ja, en })),
  'lEsIZrw3zyY': [
    [15, '歯を磨こう 縦に 歯を磨こう 丸く', 'Brush your teeth up and down. Brush your teeth round and round.'],
    [23, '歯を磨こう 横に 歯を磨こう 朝も 夜も', 'Brush your teeth from left to right. Brush your teeth in the morning and night.'],
    [30, 'ゴッシュッシュ ゴッシュッシュ 歯を磨こう 朝も 夜も', 'Brush brush brush, brush brush brush. Brush your teeth in the morning and night.'],
    [41, '歯を磨こう 真っ白に 歯を磨こう 笑顔がキラリ', 'Brush your teeth to keep them white. Brush your teeth so your smile is bright.'],
    [48, '歯磨きは楽しいね 歯を磨こう おはようしたら', "Brush your teeth. It’s so much fun. Brush your teeth when the day’s begun."],
    [55, 'ゴッシュッシュ ゴッシュッシュ 歯を磨こう おはようしたら', 'Brush brush brush, brush brush brush. Brush your teeth when the day’s begun.'],
    [66, '歯を磨こう 口開けて 歯を磨こう みぎひだり', 'Brush your teeth, just open wide. Brush your teeth from side to side.'],
    [73, '歯を磨こう 眠いあなた 歯を磨こう 寝る前に', 'Brush your teeth, you sleepy head. Brush your teeth before you go to bed.'],
    [81, 'ゴッシュッシュ ゴッシュッシュ 歯を磨こう 寝る前に', 'Brush brush brush, brush brush brush. Brush your teeth before you go to bed.'],
    [103, '歯を磨こう 縦に 歯を磨こう 丸く', 'Brush your teeth up and down. Brush your teeth round and round.'],
    [110, '歯を磨こう 横に 歯を磨こう 朝も 夜も', 'Brush your teeth from left to right. Brush your teeth in the morning and night.'],
    [117, 'ゴッシュッシュ ゴッシュッシュ 歯を磨こう 朝も 夜も', 'Brush brush brush, brush brush brush. Brush your teeth in the morning and night.'],
  ].map(([start, ja, en], index, rows) => ({ start, end: rows[index + 1]?.[0] ?? 134, ja, en })),
};

for (const [id, lines] of Object.entries(captions)) {
  const translations = zhBySong[id] ?? [];
  lines.forEach((line, index) => { line.zh = translations[index] ?? line.en; });
}

const intervals = [1, 2, 4];

export function latest(records, id) {
  return records.findLast(record => record.id === id)?.level;
}

export function repeatTarget(data, id) {
  return data.settings.repeats[latest(data.history, id) ?? 0];
}

// Default display/playback order is separate from catalog indexes used by saved progress.
const defaultSongIds = songs.map(song => song.id);
function moveDefaultSong(id, position) {
  defaultSongIds.splice(defaultSongIds.indexOf(id), 1);
  defaultSongIds.splice(position - 1, 0, id);
}
moveDefaultSong('ZDCivKXPVLw', 2);
moveDefaultSong('MWbqDo34rSs', 3);
moveDefaultSong('vKe6Vtfcyb8', 3);
for (const [id, afterId] of [['m-xZhz8yeqw', 'Q9ocYaQs3g4'], ['p8dQVYxVMlw', 'm-xZhz8yeqw']]) {
  moveDefaultSong(id, defaultSongIds.indexOf(afterId) + 2);
}
moveDefaultSong('1-Ae5Deniqc', defaultSongIds.length);
moveDefaultSong('DDb7-MSpy14', defaultSongIds.indexOf('LqxbNVC0S-8') + 3);
moveDefaultSong('FAcL1CGivx0', defaultSongIds.indexOf('LqxbNVC0S-8') + 2);
moveDefaultSong('3Ik_5vr1xpg', defaultSongIds.indexOf('3zTnn11cQz8') + 2);
moveDefaultSong('b1-Q9IS9aOY', 27);

// Explicit saved preferences take precedence over the default order.
export function songOrder(preferences = {}) {
  const ids = Array.isArray(preferences.order) ? preferences.order : [];
  return [...new Set([...ids, ...defaultSongIds])]
    .map(id => songs.findIndex(song => song.id === id)).filter(index => index >= 0);
}

export function visibleSongOrder(preferences = {}) {
  const hidden = new Set(Array.isArray(preferences.hidden) ? preferences.hidden : []);
  return songOrder(preferences).filter(index => !hidden.has(songs[index].id));
}

export function nextSong(data, unavailable = new Set()) {
  let { index, round } = data.cursor;
  const order = songOrder(data.library);
  const hidden = new Set(data.library?.hidden || []);
  if (!order.some(index => !hidden.has(songs[index].id) && !unavailable.has(songs[index].id))) return null;
  let position = order.indexOf(index);

  // With intervals of at most four rounds, the first playable song
  // will become due within four complete passes.
  for (let step = 0; step < songs.length * 4; step++) {
    position++;
    if (position === order.length) {
      position = 0;
      round++;
    }
    index = order[position];
    const { id } = songs[index];
    const lastRound = data.lastRound[id];
    const interval = intervals[latest(data.history, id) ?? 0];
    if (!hidden.has(id) && !unavailable.has(id) && (lastRound === undefined || round - lastRound >= interval)) {
      return { index, round, completed: 0 };
    }
  }
  return null;
}
