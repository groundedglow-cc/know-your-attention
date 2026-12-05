export const songs = [
  ['lDK6wPj-b8A', '头、肩、膝、脚'],
  ['r63TEFAHfzE', 'おかたづけ——收拾整理'],
  ['Q9ocYaQs3g4', 'こんにちは！——你好'],
  ['LqxbNVC0S-8', 'あおがみえる——看见蓝色了'],
  ['WiRbpBwxhfc', 'あるこう あるこう——走一走'],
  ['vKe6Vtfcyb8', 'ちっちゃなゆび——小小手指'],
  ['z9-aptuAX3w', '数字 1-20'],
  ['ngbBbxIZz3A', '数字 20-1'],
  ['p8dQVYxVMlw', 'xx は好き'],
  ['JpIBLUynvv8', '被蜜蜂占了'],
  ['m-xZhz8yeqw', '你的名字是'],
  ['DDb7-MSpy14', '粉色,橙色,棕色'],
  ['4jAmmCEJGqM', 'くつをはこう- 鞋子穿上'],
  ['Kyl9xeeMbKU', 'あめ あめ あっちいけ - 雨雨快走开'],
  ['lEsIZrw3zyY', '刷牙'],
  ['MWbqDo34rSs', 'いない いない ばあ——躲猫猫'],
  ['ZDCivKXPVLw', 'セブンステップ——七步歌'],
  ['1-Ae5Deniqc', 'ようびのうた——星期歌'],
  ['FAcL1CGivx0', 'おなかすいた？——肚子饿了吗？'],
  ['FIfqUIwbP4A', 'グーチョキパー #1——石头剪刀布 #1'],
  ['wmezzTII8F0', 'おきがえのうた——换衣服之歌'],
  ['b1-Q9IS9aOY', 'あさのしたくのうた——早晨准备之歌'],
  ['XXOTxdXNL98', 'ひらいてとじて——张开、合上'],
  ['3zTnn11cQz8', 'バスのタイヤ——巴士的轮子'],
  ['8tFdX_w4fJI', 'おふろのうた——洗澡歌'],
  ['5-f3P7gWZzc', 'うれしいときは——开心的时候'],
  ['6hiiyDh9x5k', '10ぴきのきょうりゅう——十只小恐龙'],
  ['xrwxtzWHJyU', '５わのアヒル——五只小鸭'],
  ['3Ik_5vr1xpg', 'できます！——我会！'],
  ['cwW1YnKWTYQ', '５ひきのチビザル——五只小猴子'],
].map(([id, title]) => ({ id, title, url: 'https://www.youtube.com/watch?v=' + id }));

export const levels = ['不熟练', '一般熟练', '熟练'];
export const defaults = { minutes: 15, repeats: [3, 2, 1] };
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
const intervals = [1, 2, 4];

export function latest(records, id) {
  return records.findLast(record => record.id === id)?.level;
}

export function repeatTarget(data, id) {
  return data.settings.repeats[latest(data.history, id) ?? 0];
}

export function nextSong(data, unavailable = new Set()) {
  let { index, round } = data.cursor;
  if (unavailable.size === songs.length) return null;

  // With intervals of at most four rounds, the first playable song
  // will become due within four complete passes.
  for (let step = 0; step < songs.length * 4; step++) {
    index++;
    if (index === songs.length) {
      index = 0;
      round++;
    }
    const { id } = songs[index];
    const lastRound = data.lastRound[id];
    const interval = intervals[latest(data.history, id) ?? 0];
    if (!unavailable.has(id) && (lastRound === undefined || round - lastRound >= interval)) {
      return { index, round, completed: 0 };
    }
  }
  return null;
}
