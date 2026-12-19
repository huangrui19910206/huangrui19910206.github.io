// 尤克里里入门弹唱 — 数据
// 和弦指法：4 位数字，顺序 G-C-E-A，数字 = 品格（0 = 空弦）
const CHORDS = {
  "C":"0003","Am":"2000","F":"2010","G":"0232","G7":"0212","Em":"0432",
  "Dm":"2210","C7":"0001","A":"2100","A7":"0100","D":"2220","D7":"2223","G6":"0202",
  "Gm":"0231","Edim":"0101","B7":"2322","Em7":"0202","Dm7":"2213",
 "Cm":"0333","Bb":"3211","Bbm":"3111","F7":"2310","E7":"1402","D+":"3211","Gm7":"0211",
 "Eb":"3331","Bm":"4222","B":"4322","Cmaj7":"0002","Fm":"1013","Am7":"0000","Dsus4":"0230","Gmaj7":"0222","D6":"2222"
};

const SONGS = [
{ id:"xiaoxingxing", lang:"zh", level:1, title:"小星星", artist:"传统儿歌（Twinkle Twinkle Little Star）",
  key:"C", meter:"4/4", rhythm:"4/4 拍。每行 = 2 小节，行里靠后的和弦都是半小节（2 拍）一换：第 1、5 行 C 先弹满 1 小节，接着 F、C 各 2 拍；第 2、6 行 F、C、G7、C 各 2 拍；第 3、4 行 C、F、C、G7 各 2 拍。下扫数着 1、2、3、4，看到和弦变了就在那一拍换。", chords:["C","F","G7"], strum:"D - D - D - D", strumNote:"视频里老师教的就是最基础的弹法：每拍一下向下扫，一小节 4 拍扫 4 下（心里数 1、2、3、4），和弦照谱面歌词上方标的位置换。先用拇指或食指慢慢扫匀，熟练后再加速；视频结尾老师加了一点扫弦变化“调味”，但没有口头拆解，不用管它，先把每拍一下练稳。注意：视频教的是同旋律的英文版 Twinkle Twinkle，谱面用的是中文歌词。",
  yt:"https://www.youtube.com/watch?v=_0Llo_UltUE", ytTitle:"EASY Twinkle Twinkle Little Star for Ukulele (Tutorial)", ytChannel:"Bernadette Teaches Music",
  sheet:`C       F   C
一闪一闪亮晶晶
F   C   G7  C
满天都是小星星
C   F   C   G7
挂在天空放光明
C   F   C   G7
好像许多小眼睛
C       F   C
一闪一闪亮晶晶
F   C   G7  C
满天都是小星星` },

{ id:"sunshine", lang:"en", level:1, title:"You Are My Sunshine", artist:"Traditional（传统民谣）",
  key:"C", meter:"4/4", rhythm:"4/4 拍，小岛扫弦弹 1 遍 = 1 小节。每段（主歌、副歌都一样）四行的遍数是老师数好的：第 1 行整行一个 C，连弹 4 遍；第 2、3 行 F 弹 2 遍、C 弹 2 遍；第 4 行 C 弹 1 遍、G 弹 1 遍、最后的 C 弹 2 遍（第 2 遍顺势带进下一段）。", chords:["C","F","G"], strum:"D - DU - UDU", strumNote:"视频里老师教的是小岛扫弦（island strum），他原话就是 down, down, up, up, down, up。一小节 4 拍这样落：第 1 拍 D、第 2 拍 D、第 2 拍的后半拍 U、第 3 拍的后半拍 U、第 4 拍 D、第 4 拍的后半拍 U；手腕全程不停地上下摆，该空的地方摆过去不碰弦。老师的弹法在第一个 D 和紧接着的第一个 U 上加了重音（多一点“推”的感觉，不是扫得更响）。速度 90 BPM，每个和弦一般弹 1 遍这个型。跟不上就先全程 D-D-D-D 下扫，顺了再换回来。",
  yt:"https://www.youtube.com/watch?v=rCfIjlUN_jo", ytTitle:"You Are My Sunshine Ukulele Tutorial | Beginner Ukulele Series Episode 1", ytChannel:"Cory Teaches Music",
  sheet:`【Verse 1】
C
The other night dear, as I lay sleeping
F                          C
I dreamed I held you in my arms
F                          C
But when I woke dear, I was mistaken
C                 G                C
And I hung my head and I cried
【Chorus】
C
You are my sunshine, my only sunshine
F                          C
You make me happy when skies are gray
F                          C
You'll never know dear, how much I love you
C                 G                C
Please don't take my sunshine away
【Verse 2】
C
I'll always love you and make you happy
F                          C
If you will only say the same
F                          C
But if you leave me and love another
C                 G                C
You'll regret it all someday
【Chorus】
C
You are my sunshine, my only sunshine
F                          C
You make me happy when skies are gray
F                          C
You'll never know dear, how much I love you
C                 G                C
Please don't take my sunshine away
【Verse 3】
C
You told me once dear, you really loved me
F                          C
And no one else could come between
F                          C
But now you've left me and love another
C                 G                C
You have shattered all of my dreams
【Chorus】
C
You are my sunshine, my only sunshine
F                          C
You make me happy when skies are gray
F                          C
You'll never know dear, how much I love you
C                 G                C
Please don't take my sunshine away
（全曲完 — 与视频一致：Verse→Chorus 共三轮；视频 9:05 起是完整跟弹）` },

{ id:"three-little-birds", lang:"en", level:1, title:"Three Little Birds", artist:"Bob Marley",
  key:"C", meter:"4/4", rhythm:"4/4 拍。全曲规整：每个和弦弹 1 小节（下扫 4 下，数 1、2、3、4 就换）。副歌第 1 行谱上连写两个 C，就是同一个 C 连弹 2 小节；其余每行两个和弦各 1 小节。", chords:["C","F","G"], strum:"D - D - D - D", strumNote:"视频里老师这节课只用下扫：每个和弦扫 4 下、一下占一拍（数 1、2、3、4 就换和弦），她明确说这节课不用上扫、保持最基础。下扫用拇指指肚或食指都可以，先把换和弦踩准拍。进阶：视频 24:54 老师加教了 backbeat（后拍）扫法，扫得更快、重音落在第 2、4 拍，熟练后换上它再弹一遍全曲，就是雷鬼的味道。",
  yt:"https://www.youtube.com/watch?v=A0mJxQbXWAc", ytTitle:"Your first ukulele lesson - Three Little Birds", ytChannel:"Cynthia Lin",
  sheet:`【Chorus】
C                C
Don't worry about a thing
F                                            C
'Cause every little thing is gonna be all right
C                C
Singin' don't worry about a thing
F                                            C
'Cause every little thing is gonna be all right
【Verse】
C                    G
Rise up this morning, smiled with the rising sun
C                  F
Three little birds pitch by my doorstep
C                   G
Singing sweet songs of melodies pure and true
F                                         C
Sayin' "this is my message to you"
【Chorus】（原曲结尾回唱一遍；视频两次跟弹都以 Verse 结尾、未回 Chorus）` },

{ id:"love-me-do", lang:"en", level:1, title:"Love Me Do", artist:"The Beatles",
  key:"G", meter:"4/4", rhythm:"4/4 拍。主歌很规整：每个和弦弹 1 小节（扫型弹 1 遍），每行两个和弦 = 2 小节。例外在 Bridge：D7 占 2 小节、C 占 1 小节，第 2 行末尾的 G 再占 1 小节。", chords:["G","C","D7"], strum:"D - DU - D - D", strumNote:"视频里老师教的扫型就是 down-down-up-down-down，数拍是“1、2-&、3、4”：第 1 拍下扫，第 2 拍下扫、后半拍接一个上扫，第 3、4 拍各一下下扫，一小节弹一遍。每个和弦弹几遍看谱面（主歌里 G 和 C 都要连弹好几遍这个型）。老师提醒保持匀速、手腕放松连续摆动，换和弦时不要停。D7 用视频教的夏威夷 D7 按法（2020；站内和弦图 D7=2223 为标准 D7，可替代）。视频是合集，Love Me Do 在 00:45。Cynthia Lin 歌本版与视频版不同：用 D（不加 7）、扫型是 shuffle 版小岛扫弦、Bridge 第一行末尾多一个 G，且歌本是完整版（有拖长的 pleeease 行、“Love me do-o, whoa-oh, love me do” 行、口琴 Bridge 反复和结尾 “Yeah, love me do!” 行）——本站跟 Barry 视频的简版，不采用歌本版。",
  yt:"https://www.youtube.com/watch?v=iI0DSBvIAjA", ytTitle:"4 Easy Beatles Songs for Ukulele (Older Beginner Lesson)", ytChannel:"Ukulele with Barry",
  sheet:`【Verse】
G           C
Love, love me do
G                C
You know I love you
G           C
I'll always be true
C                 G
So please, love me do
【Bridge】
D7                 C
Someone to love, somebody new
D7                 C          G
Someone to love, someone like you
（回到 Verse 再唱一遍）` },

{ id:"riptide", lang:"en", level:1, title:"Riptide", artist:"Vance Joy",
  key:"C", meter:"4/4", rhythm:"4/4 拍，扫型弹 1 遍 = 1 小节。主歌的循环是 Am 弹 1 遍、G 弹 1 遍、C 弹 2 遍（共 4 小节），循环 4 轮就是一整段主歌。副歌和弦和遍数完全一样（老师原话：chords are exactly the same），只是扫型换成小岛扫弦。", chords:["Am","G","C"], strum:"D - DU - DU（副歌换 D - DU - UDU）", strumNote:"视频里老师（The Ukulele Teacher）教了两个扫型。主歌：down-down-up-down-up——第 1 拍 D、第 2 拍 D、后半拍 U、第 3 拍 D、后半拍 U；Am 上弹 1 遍、G 上弹 1 遍、C 上弹 2 遍，这样循环 4 轮就是一整段主歌。副歌和弦不变，扫型换成小岛扫弦 down-down-up-up-down-up（数法和 You Are My Sunshine 那首一样）。先把主歌扫型在单个和弦上练到不用想，再接换和弦。视频是合集，Riptide 在开头 0:00。Cynthia Lin 歌本版与视频版不同：主歌用 island strum variation、副歌用带切音的 chucking island strum，歌词作 “words wrong”，且歌本是完整版（含第二段主歌、SOLO 指弹、带 F 和弦的 Bridge 和 “Michelle Pfeiffer” 单扫段）——本站只跟视频教的第一段主歌＋副歌，歌词跟视频作 “words incorrectly”。",
  yt:"https://www.youtube.com/watch?v=vDt-HlPQblA", ytTitle:"PLAY TEN SONGS WITH JUST C, Am, F and G! (Riptide …)", ytChannel:"The Ukulele Teacher",
  sheet:`【Verse】
Am             G                C
I was scared of dentists and the dark
Am             G                C
I was scared of pretty girls and starting conversations
Am             G                C
Oh, all my friends are turning green
Am             G                C
You're the magician's assistant in their dreams
Am             G                C
Oh, oh, and they come unstuck
【Chorus】
Am             G                C
Lady, running down to the riptide
Am               G                 C
Taken away to the dark side
Am             G                C
I wanna be your left hand man
Am             G                C
I love you when you're singing that song and
Am             G                C
I got a lump in my throat 'cause
Am             G                C
You're gonna sing the words incorrectly` },

{ id:"gaobai-qiqiu", lang:"zh", level:1, title:"告白气球", artist:"周杰伦",
  key:"C", meter:"4/4", rhythm:"4/4 拍。主歌每行 1 小节（单和弦行整行弹小岛扫弦 1 遍）；第 3、6 行是 2 小节：F 弹 1 小节，G、C 各半小节（各 2 拍）。预副歌每行 2 小节、两个和弦各 1 小节。副歌每行 2 小节：C、Am、F、G 每个和弦弹 1 小节（小岛扫弦 1 遍），四和弦循环；副歌共三轮，最后一轮后半换成「恋爱日记」歌词。（时长按通行出版谱的短语结构，视频未逐拍核实）", chords:["C","Am","F","G","Em7"], strum:"D - DU - UDU（通用建议，见说明）", strumNote:"【未核实】所链视频字幕已关闭，视频里老师怎么扫没法核对，本站这份谱也没有对照该视频核实过。下面是通用建议：用小岛扫弦 D-DU-UDU（第 1 拍 D、第 2 拍 D、2 的后半拍 U、3 的后半拍 U、第 4 拍 D、4 的后半拍 U），每个和弦弹 1 遍、C-Am-F-G 循环，慢速先练换和弦。全曲歌词完整收录（主歌、预副歌各两轮，副歌三轮，含结尾「恋爱日记」段），歌词按正式发表版本填；为方便弹唱，全曲统一在 C 调编配：主歌、预副歌按通行出版谱（tan8、chord4 的 C 调版）用 Am、Em7、F、G、C，副歌沿用本站原有的 C–Am–F–G 循环；原曲桥段（预副歌）的转调处理未采用。新增的 Em7 是 0202，两根手指，不难。",
  yt:"https://www.youtube.com/watch?v=ZOPKyOHtWC8", ytTitle:"Love Confession (告白氣球) - Jay Chou | Easy Ukulele Tabs Lesson - Strumming Uke", ytChannel:"",
  sheet:`Am
塞纳河畔 左岸的咖啡
Em7
我手一杯 品尝你的美
F     G   C
留下唇印的嘴
Am
花店玫瑰 名字写错谁
Em7
告白气球 风吹到对街
F     G   C
微笑在天上飞
    Am             G
你说你有点难追 想让我知难而退
    Em7            Am
礼物不需挑最贵 只要香榭的落叶
F              C
营造浪漫的约会 不害怕搞砸一切
F            G
拥有你就拥有 全世界
C             Am
亲爱的 爱上你 从那天起
F     G
甜蜜的很轻易
C             Am
亲爱的 别任性 你的眼睛
F     G
在说我愿意
Am
塞纳河畔 左岸的咖啡
Em7
我手一杯 品尝你的美
F     G   C
留下唇印的嘴
Am
花店玫瑰 名字写错谁
Em7
告白气球 风吹到对街
F     G   C
微笑在天上飞
    Am             G
你说你有点难追 想让我知难而退
    Em7            Am
礼物不需挑最贵 只要香榭的落叶
F              C
营造浪漫的约会 不害怕搞砸一切
F            G
拥有你就拥有 全世界
C             Am
亲爱的 爱上你 从那天起
F     G
甜蜜的很轻易
C             Am
亲爱的 别任性 你的眼睛
F     G
在说我愿意
C             Am
亲爱的 爱上你 恋爱日记
F     G
飘香水的回忆
C             Am
一整瓶 的梦境 全都有你
F     G
搅拌在一起
C             Am
亲爱的 别任性 你的眼睛
F     G
在说我愿意` },

{ id:"yueliang", lang:"zh", level:2, title:"月亮代表我的心", artist:"邓丽君",
  key:"C", meter:"4/4", rhythm:"4/4 拍。全曲四段，每段四行、每行 2 小节：第 1、3 行 C、Em 各 1 小节，第 2 行 F、G7 各 1 小节；每段最后一行 F 占 1 小节，G7 和 C 各半小节（各 2 拍）。（时长按标准版结构，视频未逐拍核实）", chords:["C","Em","F","G7"], strum:"D - D - D - D（弹唱版建议，见说明）", strumNote:"【改编说明】视频是 Ken Phang（Rainy Day Studio）编曲的指弹 TAB 独奏版：全程纯器乐、无演唱、不教和弦与扫弦，所以不存在“视频教的扫型”。下面这份是另行改编的 C 调弹唱简化版（全曲四段完整收录；调与视频的 F 调不同）：伴唱用最慢的下扫即可，每小节 4 拍、每拍一下 D，心里默数 1、2、3、4；想柔和一点就用拇指指肚扫。TAB 谱在 Musicnotes（视频简介有链接）。",
  yt:"https://www.youtube.com/watch?v=PTImU6ucLN0", ytTitle:"月亮代表我的心 / 鄧麗君 The Moon Represents My Heart (Ukulele) [TAB]", ytChannel:"Rainy Day Studio",
  sheet:`C             Em
你问我爱你有多深
F         G7
我爱你有几分
C                  Em
我的情也真 我的爱也真
F       G7  C
月亮代表我的心
C             Em
你问我爱你有多深
F         G7
我爱你有几分
C                  Em
我的情不移 我的爱不变
F       G7  C
月亮代表我的心
C         Em
轻轻的一个吻
F           G7
已经打动我的心
C         Em
深深的一段情
F       G7  C
叫我思念到如今
C             Em
你问我爱你有多深
F         G7
我爱你有几分
C                  Em
你去想一想 你去看一看
F       G7  C
月亮代表我的心` },

{ id:"tianmimi", lang:"zh", level:2, title:"甜蜜蜜", artist:"邓丽君",
  key:"D", meter:"4/4", rhythm:"4/4 拍。每行 2 小节：单 D 的行整行一个 D，占满 2 小节；Em、A 对开的行两和弦各 1 小节；带结尾 D 的行 Em 占 1 小节，A 和结尾的 D 各半小节（各 2 拍）。全曲三段同此格局。（时长按标准版结构，视频未逐拍核实）", chords:["D","Em","A"], strum:"D - DU - DU（通用建议，见说明）", strumNote:"【改编说明，与所链视频不一致】所链视频是 Daniel Purnomo 的课程片段合集，不是《甜蜜蜜》的分步教程，里面没有教扫弦。下面这份是通行的 D 调弹唱版（D/Em/A），扫型给一个通用建议：D-DU-DU——第 1 拍下扫，第 2 拍下扫+后半拍上扫，第 3 拍下扫+后半拍上扫，慢速轻扫，配这首慢歌正好；每个和弦弹 1–2 遍、按谱面换。歌词按正式发表版本完整收录（三段）。",
  yt:"https://www.youtube.com/watch?v=fYHqgpWDfbc", ytTitle:"Tian Mi Mi 甜蜜蜜 (Dayung Sampan) - Solo Duo Guitar Daniel Purnomo, Online Ukulele Course Snippets", ytChannel:"Daniel Purnomo",
  sheet:`D
甜蜜蜜 你笑得甜蜜蜜
Em                 A
好像花儿开在春风里 开在春风里
D
在哪里 在哪里见过你
Em               A         D
你的笑容这样熟悉 我一时想不起
D
啊 在梦里
Em             A
梦里梦里见过你 甜蜜笑得多甜蜜
Em        A         D
是你 是你 梦见的就是你
D
在哪里 在哪里见过你
Em               A         D
你的笑容这样熟悉 我一时想不起
D
啊 在梦里` },

{ id:"xiaoxingyun", lang:"zh", level:2, title:"小幸运", artist:"田馥甄（Hebe）",
  key:"C", meter:"4/4", rhythm:"4/4 拍。全曲规整：C、G、Am、F 每个和弦弹 1 小节（小岛扫弦 1 遍），四和弦循环，每行两个和弦 = 2 小节，第二个和弦落在每行最后一个字上；主歌、过渡、副歌各段都从 C 重新起循环。全曲最后一行行末的 C 是收尾和弦，再弹 1 小节。（无视频教程，时长按通行出版谱的短语结构）", chords:["C","G","Am","F"], strum:"D - DU - UDU（通用建议，见说明）", strumNote:"无视频教程（暂未找到核实过的 YouTube 尤克里里教程），扫型是通用建议：小岛扫弦 D-DU-UDU，一小节一遍——第 1 拍 D、第 2 拍 D、2 的后半拍 U、3 的后半拍 U、第 4 拍 D、4 的后半拍 U。全曲歌词完整收录（主歌两段、过渡两段、副歌两轮，含「与你相遇」段）；原曲是 F 调，为方便弹唱，全曲移调并统一在 C 调，只用 C-G-Am-F 循环，每个和弦弹 1 遍这个型就换；先慢速把 C→G→Am→F 的转换练顺，再开口唱。",
  yt:"", ytTitle:"", ytChannel:"",
  sheet:`C                   G
我听见雨滴落在青青草地
Am                  F
我听见远方下课钟声响起
C                   G
可是我没有听见你的声音
Am           F
认真 呼唤我姓名
C                   G
爱上你的时候还不懂感情
Am                F
离别了才觉得刻骨铭心
C                   G
为什么没有发现遇见了你
Am            F
是生命最好的事情
C                   G
也许当时忙着微笑和哭泣
Am                F
忙着追逐天空中的流星
C             G
人理所当然的忘记
Am                          F
是谁风里雨里一直默默守护在原地
C                     G
原来你是我最想留住的幸运
Am                        F
原来我们和爱情曾经靠得那么近
C                 G
那为我对抗世界的决定
Am                     F
那陪我淋的雨 一幕幕都是你
C           G
一尘不染的真心
Am           F
与你相遇 好幸运
C                         G
可我已失去为你泪流满面的权利
Am                F
但愿在我看不到的天际
C         G
你张开了双翼
Am        F
遇见你的注定
C         G
她会有多幸运
C                   G
青春是段跌跌撞撞的旅行
Am                F
拥有着后知后觉的美丽
C                   G
来不及感谢是你给我勇气
Am            F
让我能做回我自己
C                   G
也许当时忙着微笑和哭泣
Am                F
忙着追逐天空中的流星
C             G
人理所当然的忘记
Am                          F
是谁风里雨里一直默默守护在原地
C                     G
原来你是我最想留住的幸运
Am                        F
原来我们和爱情曾经靠得那么近
C                 G
那为我对抗世界的决定
Am                     F
那陪我淋的雨 一幕幕都是你
C           G
一尘不染的真心
Am           F
与你相遇 好幸运
C                         G
可我已失去为你泪流满面的权利
Am                F
但愿在我看不到的天际
C         G
你张开了双翼
Am        F
遇见你的注定
C         G C
她会有多幸运` },

{ id:"tonghua", lang:"zh", level:2, title:"童话", artist:"光良",
  key:"C", meter:"4/4", rhythm:"4/4 拍。主歌、预副歌每行 2 小节、两个和弦各 1 小节（每拍一下下扫，数满 4 拍就换）；副歌每行也是 2 小节，段末一行 F、G 各 1 小节，结尾的 C 占 2 小节收尾；全曲最后一行「一起写我们的结局」F、G、C 各 1 小节。（无视频教程，时长按通行出版谱结构）", chords:["C","Am","F","G","Em"], strum:"D - D - D - D（通用建议，见说明）", strumNote:"无视频教程（暂未找到核实过的 YouTube 尤克里里教程），扫型是通用建议：慢速下扫，每小节 4 拍、每拍一下 D，数 1、2、3、4 换和弦——这首是慢歌，不用赶。想换个味道可以用 4-3-2-1 分解和弦（从 G 弦往 A 弦逐根拨）代替扫弦，同样一小节一轮。全曲歌词完整收录（主歌、预副歌两轮、副歌三轮——「我愿变成」「我要变成」「我会变成」，含结尾「一起写我们的结局」）；为方便弹唱，全曲统一在 C 调编配，原曲后两轮副歌的升调转调未采用。预副歌用到 Em（0432），是全曲唯一的新和弦。",
  yt:"", ytTitle:"", ytChannel:"",
  sheet:`C          Am
忘了有多久 再没听到你
F        G
对我说你 最爱的故事
C          Am
我想了很久 我开始慌了
F         G
是不是我又做错了什么
Em           Am
你哭着对我说 童话里都是骗人的
F       G
我不可能是你的王子
Em           Am
也许你不会懂 从你说爱我以后
F        G
我的天空 星星都亮了
C              Am
我愿变成童话里 你爱的那个天使
F        G
张开双手 变成翅膀守护你
C        Am
你要相信 相信我们会像童话故事里
F     G     C
幸福和快乐是结局
Em           Am
你哭着对我说 童话里都是骗人的
F       G
我不可能是你的王子
Em           Am
也许你不会懂 从你说爱我以后
F        G
我的天空 星星都亮了
C              Am
我要变成童话里 你爱的那个天使
F        G
张开双手 变成翅膀守护你
C        Am
你要相信 相信我们会像童话故事里
F     G     C
幸福和快乐是结局
C              Am
我会变成童话里 你爱的那个天使
F        G
张开双手 变成翅膀守护你
C        Am
你要相信 相信我们会像童话故事里
F     G     C
幸福和快乐是结局
F     G     C
一起写我们的结局` },

{ id:"molihua", lang:"zh", level:2, title:"茉莉花", artist:"中国传统民歌",
  key:"C", meter:"4/4", rhythm:"4/4 拍。弹唱版每行 2 小节：行里两个和弦各占 1 小节；第 4、7 行（'又香又白人人夸'、'茉莉花呀 茉莉花'）是 Am 占 1 小节，G 和 C 各半小节（各 2 拍）。（时长按标准版结构，视频未逐拍核实）", chords:["C","F","G","Am"], strum:"D - D - D - D（弹唱建议，见说明）", strumNote:"视频是高音 G（high G）独奏指弹版，不教扫弦：老师用三指法——拇指管 G、C 两根弦，食指管 E 弦，中指管 A 弦，逐根拨；第 1、3 拍弹双音（double stop，两根弦同时拨）代替整和弦来突出旋律，全曲 16 小节（旋律 A 1–8 小节 + 旋律 B 9–16 小节）。想照本站谱弹唱的话，用慢速下扫伴唱即可：每小节每拍一下 D、轻轻扫。注意指弹版和弹唱版是两种弹法，别混。",
  yt:"https://www.youtube.com/watch?v=TQcZq071poQ", ytTitle:"Learn a Beautiful Chinese Folk Song on Ukulele || 'Jasmine Flower'", ytChannel:"Rock Class 101",
  sheet:`C     F
好一朵美丽的茉莉花
C               G
好一朵美丽的茉莉花
F           C
芬芳美丽满枝桠
Am      G   C
又香又白人人夸
C   G
让我来将你摘下
F       C
送给别人家
Am       G   C
茉莉花呀 茉莉花` },

{ id:"im-yours", lang:"en", level:2, title:"I'm Yours", artist:"Jason Mraz",
  key:"C", meter:"4/4", rhythm:"4/4 拍。全曲规整：C、G、Am、F 每个和弦弹 1 小节（连续下上扫扫满 4 拍），四和弦一循环到底（老师说这就是全曲的 99.9%）。唯一例外：副歌唱到 'God-forsaken right to be loved' 处的 Edim 也要按满 1 小节（数满 1、2、3、4）再回到循环。", chords:["C","G","Am","F","Edim"], strum:"DU - DU - DU - DU", strumNote:"视频是 C 调新手版（原曲 B 调，整体上移半音）。老师没有给固定扫型，他示范的就是连续不断的下-上扫律动：一小节数 1、2、3、4，每个正拍和反拍都扫（D-U-D-U-D-U-D-U），手腕像钟摆一样不停。C、G、Am、F 各占一小节循环到底——老师说这就是全曲的 99.9%。唯一例外：唱到 God-forsaken right to be loved 处换 Edim，按满一小节（数满 1-2-3-4）再回循环。跟不上先全下扫、每拍一下，顺了再加上下扫。Cynthia Lin 歌本版与视频版不同：扫型是 backbeat（d D，每拍两下、重音落在后拍），“god forsaken right” 处用 D(hold) 而非 Edim，且歌本含 “There's no need to complicate, our time is short, this is our fate” 等完整段落——本站跟 TenThumbsPro 视频版。",
  yt:"https://www.youtube.com/watch?v=5l2ASKiFlF8", ytTitle:"I'm Yours - Jason Mraz - Easy Beginner Song Ukulele Tutorial", ytChannel:"TenThumbsPro",
  sheet:`【Verse 1】
C                          G
Well, you done done me and you bet I felt it
Am                         F
I tried to be chill but you're so hot that I melted
C                          G
I fell right through the cracks
Am                         F
Now I'm trying to get back
【Pre-Chorus】
C                          G
But I won't hesitate no more, no more
Am                         F
It cannot wait, I'm yours
【Chorus】
C                          G
Well, open up your mind and see like me
Am                         F
Open up your plans and damn you're free
C                          G
Look into your heart and you'll find love, love, love, love
Am                         F
Listen to the music of the moment, people dance and sing
C                          G
We're just one big family
Am                         Edim
And it's our God-forsaken right to be loved, loved, loved, loved, loved
（其余段落同一循环：C → G → Am → F，每和弦一小节）` },

{ id:"over-the-rainbow", lang:"en", level:2, title:"Somewhere Over the Rainbow", artist:"Israel Kamakawiwo'ole (IZ) 版",
  key:"C", meter:"4/4", rhythm:"4/4 拍。老师的单位是'组'：一组 tap-down-up（x-D-U）约占 1 拍，每个和弦弹 4 组 = 1 小节再换（他练习时就是每个和弦先连弹 4 组）。例外：'Once in a lullaby' 一行的 Am、F 各只弹 2 组（各半小节）；'Someday I'll wish upon a star' 一行整行一个 C，弹 8 组（2 小节）。", chords:["C","G6","Am","F"], strum:"x - D - U", strumNote:"视频里老师教的扫法只有三个动作：tap（拍弦）-down-up，循环不停。tap 是用手在弦上轻拍一下、打出打击乐的声响（本站符号写作 x，类似切音）。老师练习时每个和弦先连弹 4 组 x-D-U 再换和弦；动作要小、手腕放松，拍弦不用大力。和弦只用 C/G6/Am/F、只用两根手指：老师的替换规则是原谱里看到 Em、G、G7、E7 一律用 G6 代替，Dm 用 F 代替。跟弹段唱了彩虹段 + Someday 桥段，并接 IZ 版 What a Wonderful World 的开头。Cynthia Lin 歌本版与此不同：用 C、Em、F、G、Am 五和弦配 picking island strum（每和弦弹 2 遍），歌词作 “There's a place that I heard of”，且结尾是彩虹段回唱 “…dreams that you dare to, why, oh why can't I?”、没有 Wonderful World 串烧——本站跟 IZ／视频版。",
  yt:"https://www.youtube.com/watch?v=bQNQ1qdg9zc", ytTitle:"Somewhere Over the Rainbow Iz Ukulele Tutorial Easiest Version", ytChannel:"JJ Milare",
  sheet:`C                G6
Somewhere over the rainbow
F     C
Way up high
F                 C
There's a land that I heard of
G6       Am   F
Once in a lullaby
C                G6
Somewhere over the rainbow
F         C
Bluebirds fly
F                 C
And the dreams that you dreamed of
G6     Am        F
Dreams really do come true
C
Someday I'll wish upon a star
G6               Am             F
Wake up where the clouds are far behind me
C
Where trouble melts like lemon drops
G6                          Am        F
High above the chimney tops, that's where you'll find me
【What a Wonderful World（IZ 串烧段，跟弹唱到这里）】
C                G6
I see trees of green and red roses too
Am               F
I'll watch them bloom for me and you
C             G6       Am     F
And I think to myself, what a wonderful world
C                G6
I see skies of blue and clouds of white
Am                        F
The colors of the rainbow so pretty in the sky
C                G6              Am       F
Are also on the faces of people going by
C             G6       Am     F
And I think to myself, what a wonderful world
（注：视频跟弹在这一段之后还有续段，谱面只收到这里，是节选）` },

{ id:"stand-by-me", lang:"en", level:2, title:"Stand By Me", artist:"Ben E. King",
  key:"C", meter:"4/4", rhythm:"4/4 拍。和弦不是一样长的：全曲就一个 8 小节循环——C 弹 2 小节 → Am 2 小节 → F 1 小节 → G 1 小节 → C 2 小节，循环到底（每小节只扫两下：第 1 拍一下、反拍一下）。谱上单独成行的 C、Am 就是各占 2 小节，'And the moon…' 这类行里 F、G 各 1 小节、行末的 C 占 2 小节并连到下一行开头。", chords:["C","Am","F","G"], strum:"D - D（第二下在反拍，见说明）", strumNote:"视频里老师教的不是小岛扫弦，是很克制的两下下扫：每个和弦（= 一小节）只扫两下，第一下在第 1 拍，第二下落在反拍（数“and”的位置）上，其余拍子不扫、手腕轻轻摆着保持律动——听他 2:15 起的示范数拍最直观。全曲只有一个进行：C（2 小节）→ Am（2 小节）→ F（1 小节）→ G（1 小节）→ C（2 小节），循环到底。视频后半还教了和弦之间的小拨弦（picking）过门，熟练后再加。Cynthia Lin 歌本版与视频版不同：用 G7（不是 G）配 island strum（每和弦弹 1 遍），副歌是把 “And darlin', darlin'” 放在主歌末尾作 pickup、结尾副歌唱两遍——本站跟 Ukulele Cheats 视频版的 G 和单遍结尾副歌。",
  yt:"https://www.youtube.com/watch?v=prkKoD0tR8A", ytTitle:"Ben E. King - Stand By Me - Ukulele Tutorial - Easy Chords And Picking Pattern", ytChannel:"Ukulele Cheats",
  sheet:`【Verse 1】
C
When the night has come
Am
And the land is dark
F                   G          C
And the moon is the only light we'll see
C
No, I won't be afraid
Am
Oh, I won't be afraid
F                     G      C
Just as long as you stand, stand by me
【Chorus】
C
So darling, darling, stand by me
Am
Oh, stand by me
F         G           C
Oh stand, stand by me, stand by me
【Verse 2】
C
If the sky that we look upon
Am
Should tumble and fall
F                       G          C
Or the mountains should crumble to the sea
C
I won't cry, I won't cry
Am
No, I won't shed a tear
F                     G      C
Just as long as you stand, stand by me
【Chorus】
C
So darling, darling, stand by me
Am
Oh, stand by me
F         G           C
Oh stand, stand by me, stand by me` },

{ id:"let-it-be", lang:"en", level:2, title:"Let It Be", artist:"The Beatles",
  key:"C", meter:"4/4", rhythm:"4/4 拍。全曲规整：每个和弦弹 1 小节（4 拍），每行两个和弦 = 2 小节；'Let it be' 那一短行 F、C 各 1 小节。（时长按标准版结构，视频未逐拍核实）", chords:["C","G","Am","F"], strum:"D - D - D - D（通用建议，见说明）", strumNote:"视频没有教扫弦：字幕已关闭，视频简介和章节里只有“和弦复习”和 2:58 起的完整跟弹，没有扫弦讲解，扫型无法核实。通用建议：先全下扫，每小节 4 拍、每拍一下 D，慢速把 C/G/Am/F 的换和弦位置踩准；熟了可以自己把第 2、4 拍换成 DU 增加流动感，但那不是视频教的。视频只确认了四个和弦 C/G/Am/F 和跟弹段，跟弹段的实际扫法与歌词逐行未核实。",
  yt:"https://www.youtube.com/watch?v=3AwjHl18FYM", ytTitle:"Let it Be by The Beatles - easy Ukulele tutorial with CHORDS", ytChannel:"Kathryn Claire",
  sheet:`【Verse 1】
C                     G
When I find myself in times of trouble
Am                   F
Mother Mary comes to me
C                     G
Speaking words of wisdom
F      C
Let it be
C                     G
And in my hour of darkness
Am                   F
She is standing right in front of me
C                     G
Speaking words of wisdom
F      C
Let it be
【Chorus】
Am                    G
Let it be, let it be
F                     C
Let it be, let it be
C                     G
Whisper words of wisdom
F      C
Let it be
【Verse 2】
C                     G
And when the broken-hearted people
Am                   F
Living in the world agree
C                     G
There will be an answer
F      C
Let it be
C                     G
For though they may be parted
Am                   F
There is still a chance that they will see
C                     G
There will be an answer
F      C
Let it be
【Chorus】
Am                    G
Let it be, let it be
F                     C
Let it be, let it be
C                     G
There will be an answer
F      C
Let it be
【Verse 3】
C                     G
And when the night is cloudy
Am                   F
There is still a light that shines on me
C                     G
Shine on until tomorrow
F      C
Let it be
C                     G
I wake up to the sound of music
Am                   F
Mother Mary comes to me
C                     G
Speaking words of wisdom
F      C
Let it be
【Chorus】
Am                    G
Let it be, let it be
F                     C
Let it be, let it be
C                     G
Whisper words of wisdom
F      C
Let it be` },

{ id:"perfect", lang:"en", level:2, title:"Perfect", artist:"Ed Sheeran",
  key:"C", meter:"6/8", rhythm:"6/8 拍（原曲拍号）。每个和弦占 1 小节（6 拍），连续下上扫扫满一小节再换和弦；整行只有一个和弦的行（开头 'I found a love for me' 和 'Well, I found a girl' 的 C）占 2 小节；副歌每行 4 个和弦各 1 小节。（时长按标准版结构，视频未逐拍核实）", chords:["C","Am","F","G"], strum:"DU - DU - DU - DU", strumNote:"视频里老师是教了扫弦的：约 2:18 起他明确示范 down-up、down-up、down-up，就是连续的下-上交替，一小节数 1、2、3、4、每个正拍和反拍各一下（D-U-D-U-D-U-D-U）；他说这首歌很 chill、节奏稳定，用这一种扫法从头弹到尾就行。练法：慢速、手腕放松、上下幅度小一点，换和弦时手不要停。视频用 C-Am-F-G 版本。（本站之前写的 D DU DU DU 是通用慢歌扫法、未逐拍核实，现已按视频改正。）",
  yt:"https://www.youtube.com/watch?v=aro5Iw4vxQM", ytTitle:"[Ed Sheeran] \"Perfect\" Ukulele Tutorial", ytChannel:"Rin Melo with Uke",
  sheet:`【Verse】
C
I found a love for me
Am                      F
Oh darling, just dive right in and follow my lead
C
Well, I found a girl
Am        F    G
Beautiful and sweet
C                           Am
Oh, I never knew you were the someone
F              G
waiting for me
C                     Am
'Cause we were just kids when we fell in love
F                     G
Not knowing what it was
C                     Am          F          G
I will not give you up this time
C                     Am
But darling, just kiss me slow
F                     G
Your heart is all I own
C                     Am          F          G
And in your eyes, you're holding mine
【Chorus】
Am                 F                C              G
Baby, I'm dancing in the dark, with you between my arms
Am                 F                C              G
Barefoot on the grass, listening to our favorite song
F                    C                 G                    Am
When you said you looked a mess, I whispered underneath my breath
F                    C                 G                    C
But you heard it, darling, you look perfect tonight` },

{ id:"la-bamba", lang:"en", level:2, title:"La Bamba / Twist and Shout", artist:"Ritchie Valens / The Beatles",
  key:"C", meter:"4/4", rhythm:"4/4 拍。换和弦是固定的 2 小节一轮：C 和 F 同占第 1 小节（各 2 拍），第 4 拍的后半拍就提前换到 G，G 再占满第 2 小节。Twist and Shout 和 La Bamba 都这样，只是 La Bamba 速度更快。例外：两首之间的过渡，G 先保持 3 小节，再换 G7 把声音推上去。", chords:["C","F","G","G7"], strum:"DU - DU - DU - DU", strumNote:"视频是意大利语四首串烧教学，这两首（Twist and Shout / La Bamba）用同一套扫法：连续的下-上扫，每个正拍和反拍都扫（数 1-&、2-&、3-&、4-&，D-U-D-U-D-U-D-U 不停）。特别之处：C 和 F 同占一小节（各半小节），在第 4 拍的反拍就提前换到 G，G 再占满一小节。La Bamba 用完全相同的扫法、只是速度更快（老师原话）；视频里的小岛扫弦是最后减速转去下一首 Bandiera Gialla 时才用的，不是这两首的扫法。原速很快，先放慢一半练换和弦的位置。G7 只出现在两首之间的过渡。",
  yt:"https://www.youtube.com/watch?v=9jtBM9guIcw", ytTitle:"MEDLEY - Twist & Shout / La Bamba - UKULELE PARTY tutorial", ytChannel:"Ukulele Coach",
  sheet:`【Twist and Shout】
C                  F               G
Well, shake it up, baby, now (shake it up, baby)
C               F         G
Twist and shout (twist and shout)
（过渡：G 保持 3 小节 → G7，把声音推上去，再进 La Bamba）
【La Bamba】
C           F  G
Para bailar La Bamba
C                    F           G
Para bailar La Bamba se necesita una poca de gracia
C           F       G
Una poca de gracia pa' mí, pa' ti
C  F       G
Ay arriba, y arriba
C  F                 G
Ay arriba, y arriba, por ti seré, por ti seré, por ti seré
C     F  G
Yo no soy marinero
C     F            G
Yo no soy marinero, soy capitán, soy capitán, soy capitán` },

{ id:"count-on-me", lang:"en", level:3, title:"Count On Me", artist:"Bruno Mars",
  key:"C", meter:"4/4", rhythm:"4/4 拍。基本规整：每个和弦弹 1 小节（扫型弹 1 遍就换），主歌、Pre-Chorus、Bridge 都这样。例外：副歌里单独成行的 F（'Cause that's what friends are supposed to do'）占 2 小节，全曲最后一句的 C 也占 2 小节收尾。", chords:["C","Em","Am","G","F","Dm"], strum:"D - D - DU - DU（跟弹建议，见说明）", strumNote:"视频是带和弦歌词的跟弹版，没有教扫弦（简介里说教程版还是 Coming Soon），所以没有“视频教的扫型”。本站给一个跟弹建议：每小节 D-D-DU-DU——第 1、2 拍各一下下扫，第 3、4 拍各一组下+上，手腕保持摆动；每个和弦弹 1 遍这个型就换。这首和弦有 6 个但都不难，先慢速把换和弦练顺，再加速跟上视频。",
  yt:"https://www.youtube.com/watch?v=ypMLrN_sBww", ytTitle:"COUNT ON ME - Bruno Mars (Ukulele Play Along with Chords and Lyrics)", ytChannel:"Ricky Somborn",
  sheet:`【Verse 1】
C                      Em
If you ever find yourself stuck in the middle of the sea
Am                   G                F
I'll sail the world to find you
C                      Em
If you ever find yourself lost in the dark and you can't see
Am                   G                F
I'll be the light to guide you
【Pre-Chorus】
Dm                     Em
Find out what we're made of
F                      G
When we are called to help our friends in need
【Chorus】
C                      Em
You can count on me like one, two, three
Am                   G
I'll be there
F                           C                      Em
And I know when I need it, I can count on you like four, three, two
Am                   G
You'll be there
F
'Cause that's what friends are supposed to do, oh yeah
C                      Em
Ooh-ooh-ooh-ooh-ooh, ooh-ooh-ooh-ooh-ooh
Am                   G                F          G
Yeah, yeah
【Verse 2】
C                      Em
If you're tossing and you're turning and you just can't fall asleep
Am                   G                F
I'll sing a song beside you
C                      Em
And if you ever forget how much you really mean to me
Am                   G                F
Every day I will remind you
【Pre-Chorus】
Dm                     Em
Find out what we're made of
F                      G
When we are called to help our friends in need
【Chorus】（同上）
【Bridge】
Dm                     Em                Am          G
You'll always have my shoulder when you cry
Dm                     Em                F           G
I'll never let go, never say goodbye, you know you can
【Chorus】（同上）
C
You can count on me 'cause I can count on you` },

{ id:"cant-help-falling", lang:"en", level:3, title:"Can't Help Falling In Love", artist:"Elvis Presley",
  key:"C", meter:"6/8", rhythm:"6/8 拍（每小节 6 拍）。每个和弦占 1 小节：主歌每行 8 个和弦 = 8 小节；Bridge 的 Em、B7 以及后半的 Em7、A7、Dm7、G7 也各 1 小节，全曲没有半小节的快速换和弦。时长与拍号按 Cynthia Lin 官方歌本（Ukulele 101 Beginner Songbook，谱上注 timing: 6/8 time, 6 beats per measure）；Bridge 后半的 Em7、Dm7 按链接视频（Consordini）的和弦表（歌本此处作 Em、Dm，本站跟视频版）。", chords:["C","Em","Am","F","G","G7","B7","Em7","A7","Dm7"], strum:"指弹 [1 - 2 - 3 - 4 - 3 - 2]（每和弦 1 遍）；扫弦 [D - d - d - D - d - d]", strumNote:"和弦以链接视频（Consordini）为准：他视频说明里列的和弦表是 C、G、Am、F、Em、E7、A7、B7、Dm7、Em7、G7，Bridge 第二行因此用 Em7、A7、Dm7、G7——Cynthia Lin 歌本版此处作 Em、Dm，本站跟视频版（他列的 E7 本站谱面未用）。视频没有文字说明拍号，拍子（6/8）和右手型采用 Cynthia Lin 官方歌本（Ukulele 101 Beginner Songbook）：主歌指弹 [1 - 2 - 3 - 4 - 3 - 2]（数字是拨弦次序，每和弦弹 1 遍 = 1 小节），Bridge 转扫弦 [D - d - d - D - d - d]（第 1、4 下重扫）。B7 是全曲唯一要横按的和弦（2 品横按），先单独练熟 Em→B7 的转换；想先上手可以只弹 Verse，熟了再加 Bridge。",
  yt:"https://www.youtube.com/watch?v=qnbfYtYeHyI", ytTitle:"How to play CAN'T HELP FALLING IN LOVE by Elvis Presley on UKULELE?", ytChannel:"Consordini",
  sheet:`【Verse 1】
C    Em  Am  Am   F     C    G   G
Wise men say only fools rush in
F     G     Am   F          C    G7   C   C
But I can't help falling in love with you
【Verse 2】
C     Em Am   Am    F  C  G G
Shall I stay? Would it be a sin
F     G     Am   F          C    G7   C   C
If I can't help falling in love with you
【Bridge】
Em          B7          Em          B7
Like a river flows surely to the sea
Em       B7          Em7  A7         Dm7      G7
Darling, so it goes, some things are meant to be
【Verse 3】
C    Em Am    Am   F  C     G    G
Take my hand, take my whole life too
F     G     Am   F          C    G7   C   C
For I can't help falling in love with you
【Bridge】（同上）
【Verse 3】（同上）` },

{ id:"hallelujah", lang:"en", level:3, title:"Hallelujah", artist:"Leonard Cohen",
  key:"C", meter:"6/8", rhythm:"6/8 拍。基本规矩：每个和弦弹 1 小节（6 拍，型 1 扫 1 遍）。两个例外：每段 'It goes like this, the fourth, the fifth' 一行，C 占满 1 小节，F、G 各只占 3 拍（半小节，各带一下下扫）；每段最后一行（'The baffled king composing Hallelujah'）的 Am 占 2 小节（12 拍，型 1 弹 2 遍）。副歌同样每和弦 1 小节。", chords:["C","Am","F","G","Em"], strum:"D - U D - -", strumNote:"6/8 拍：每小节数 1-2-3、4-5-6。视频教了 4 种型，先学型 1（扫弦型）：第 1 拍下扫、第 3 拍上扫、第 4 拍下扫，其余两拍空着（手继续摆），每个和弦弹一遍这个型就换。两个例外：第 4 行 C 占满 6 拍，F、G 各只占 3 拍（各带一下下扫）；每段最后一行 Am 占 12 拍，弹两遍型。后面 3 种是指弹型，熟了可以和扫弦型交替用。",
  yt:"https://www.youtube.com/watch?v=MDVmUR2CV84", ytTitle:"Hallelujah Ukulele Tutorial | 4 Beautiful Strumming & Fingerpicking Patterns", ytChannel:"Lara Markowitz",
  sheet:`【Verse 1】
C                  Am
Now I've heard there was a secret chord
C                     Am
That David played and it pleased the Lord
F                     G                  C         G
But you don't really care for music, do you?
C                  F          G
It goes like this, the fourth, the fifth
Am                 F
The minor fall, the major lift
G                  Em         Am
The baffled king composing Hallelujah
【Chorus】
F                  Am
Hallelujah, Hallelujah
F                  C          G        C
Hallelujah, Hallelujah
【Verse 2】
C                  Am
Your faith was strong but you needed proof
C                     Am
You saw her bathing on the roof
F                     G                  C         G
Her beauty and the moonlight overthrew you
C                  F          G
She tied you to a kitchen chair
Am                 F
She broke your throne and she cut your hair
G                  Em         Am
And from your lips she drew the Hallelujah
【Chorus】（同上）
【Verse 3】
C                  Am
You say I took the name in vain
C                     Am
I don't even know the name
F                     G                  C         G
But if I did, well really, what's it to you?
C                  F          G
There's a blaze of light in every word
Am                 F
It doesn't matter which you heard
G                  Em         Am
The holy or the broken Hallelujah
【Chorus】（同上）
【Verse 4】
C                  Am
I did my best, it wasn't much
C                     Am
I couldn't feel, so I tried to touch
F                     G                  C         G
I've told the truth, I didn't come to fool you
C                  F          G
And even though it all went wrong
Am                 F
I'll stand before the Lord of Song
G                  Em         Am
With nothing on my tongue but Hallelujah
【Final Chorus】（重复一遍；第一行结尾落在 G 而不是 C）
F                  Am
Hallelujah, Hallelujah
F                  C          G        C
Hallelujah, Hallelujah` },

{ id:"hey-soul-sister", lang:"en", level:3, title:"Hey, Soul Sister（加分曲）", artist:"Train",
  key:"C", meter:"4/4", rhythm:"4/4 拍，扫型弹 1 遍 = 1 小节。主歌：每个和弦连弹 2 遍（= 2 小节），但第 2、4 行最后的 F 只弹 1 遍，第 4 行紧跟的 G 也只弹 1 遍。副歌换小岛扫弦：F 弹 2 遍，G、C 各 1 遍，快速换和弦处把扫型缩短成 D-DU 带过。", chords:["C","G","Am","F"], strum:"D - DU - DU - DU（副歌换 DDU - UDU）", strumNote:"视频里老师分开教了主歌和副歌两种扫型。主歌：down-down-up-down-up-down-up——第 1 拍 D，第 2、3、4 拍各是 D+后半拍 U，每个和弦连弹 2 遍；但主歌第 2、4 行最后的 F 只弹 1 遍、紧接着的 G 也只弹 1 遍。副歌换小岛扫弦 down-down-up-up-down-up（D-DU-UDU）：F 弹 2 遍、G 弹 1 遍，中间快速换和弦处缩短成 D-DU。夹变调夹 4 品按 C 调指法弹（视频同款、与原曲同调）。原速快，先慢练；觉得主歌扫型难，老师说可以先用单下扫代替。本站谱是节选（Verse 1 前半 + Chorus），视频还教了 Verse 2、Verse 3 和 Outro，和弦进行相同，可照着往下弹。",
  capo:"4 品", yt:"https://www.youtube.com/watch?v=vhE10Z0D2lU", ytTitle:"Hey, Soul Sister - Train | EASY UKULELE TUTORIAL", ytChannel:"Elise Ecklund",
  sheet:`【Verse】
C                  G
Your lipstick stains
Am                 F
On the front lobe of my left side brains
C                  G
I knew I wouldn't forget you
Am                 F                G
And so I went and let you blow my mind
【Chorus】
F                  G                C              G
Hey, soul sister, ain't that Mr. Mister on the radio, stereo
F                  G                C              G
The way you move ain't fair, you know
F                  G                C              G
Hey, soul sister, I don't want to miss a single thing you do
F                  G
Tonight` },

{ id:"lava", lang:"en", level:1, tag:"hawaii", rank:1, note:"本组第 1 首：3 个和弦的火山情歌，旋律简单、副歌抓耳，海边弹唱的经典入门曲", title:"Lava（I Lava You）", artist:"Kuana Torres Kahele · 皮克斯短片《Lava》主题曲",
  key:"C", meter:"4/4", rhythm:"4/4 拍。每个和弦弹 2 遍小岛扫弦（1 遍 = 1 小节 4 拍，所以一个和弦 = 2 小节）。短和弦（只弹 1 遍）不止三处：每段主歌 F 行上的那个 C 都是短和弦（'middle of the'、'had someone'、'brink of extinction' 前、'listening to his song' 前、'meant for her' 前、'for the last time' 前，每段都有），副歌最后一行 'Will send me someone to lava' 的 F 和 G7 也是（最后一个 C 恢复 2 遍）——她官方歌本里这些短和弦都标了 [ ]，本站谱面按位置对齐、未加括号。结尾收尾：'We thank the earth…' 一行后，'I lava you' 连唱三遍，每遍 F、G7 各只弹 1 遍小岛扫弦（歌本标 [ ] 的短和弦），C 弹 2 遍收尾。（已与她官方歌本 Ukulele 101 Beginner Songbook 对照：歌本同样收有第四段主歌与 “We thank the earth… I lava you ×3” 的完整结尾。）", chords:["C","G7","F"], strum:"D - DU - UDU", strumNote:"视频里老师（Cynthia Lin）用的是小岛扫弦（island strum），一小节 4 拍这样落：第 1 拍 D、第 2 拍 D、2 的后半拍 U、3 的后半拍 U、第 4 拍 D、4 的后半拍 U——口头就是 down, down-up, up-down-up，手腕全程不停摆动，空拍摆过去不碰弦。她原话：每个和弦弹 2 遍小岛扫弦，只有谱里带括号的和弦弹 1 遍（谱面已把换和弦的位置对齐到歌词正上方，看和弦落在哪个词上就在那里换）。练法：先不唱、只在一个和弦上把这个型扫顺，再加换和弦。歌词与和弦已按这支视频逐行核对（视频字幕 + 视频说明里她贴的完整歌词和弦表，两边一致，全曲核实）。",
  yt:"https://www.youtube.com/watch?v=GoblMNlyffs", ytTitle:"Lava Ukulele Play-along // Cynthia Lin (Chords + Lyrics)", ytChannel:"Cynthia Lin Music",
  sheet:`
C                     G7
A long long time ago, there was a volcano
F                       C             G7
Living all alone in the middle of the sea
C                          G7
He sat high above his bay, watching all the couples play
F                   C           G7
And wishing that he had someone too
C                           G7
And from his lava came this song of hope that he sang
F                 C             G7
Out loud everyday for years and years

F               C                G7                       C
I have a dream, I hope will come true, That you're here with me, and I'm here with you
F                                  C                F    G7                 C
I wish that the earth, sea and the sky up above-a, Will send me someone to lava

C                          G7
Years of singing all alone turned his lava into stone
F                   C          G7
Until he was on the brink of extinction
C                           G7
But little did he know that living in the sea below
F                   C                G7
Another volcano was listening to his song
C                            G7
Everyday she heard his tune, her lava grew and grew
F                        C                  G7
Because she believed his song was meant for her
C                       G7
Now she was so ready to meet him above the sea
F                      C                 G7
As he sang his song of hope for the last time
（Chorus 重复）

C                         G7
Rising from the sea below stood a lovely volcano
F                      C             G7
Looking all around but she could not see him
C                                G7
He tried to sing to let her know that she was not there alone
F                    C            G7
But with no lava his song was all gone
C                                G7
He filled the sea with his tears and watched his dreams disappear
F                 C                      G7
As she remembered what his song meant to her
（Chorus 重复）

C                        G7
Oh they were so happy to finally meet above the sea
F                      C             G7
All together now their lava grew and grew
C                             G7
No longer are they all alone, with aloha as their new home
F                       C                 G7
And when you visit them this is what they sing

F               C                G7                          C
I have a dream, I hope will come true, That you'll grow old with me and I'll grow old with you
F                                  C                F    G7   C
We thank the earth, sea and the sky we thank too, I lava you
F G7   C
I lava you
F G7   C
I lava you
`},

{ id:"pearly-shells", lang:"en", level:1, tag:"hawaii", rank:2, note:"歌词直白又甜 — 'my heart tells me that I love you'；和弦是本组最简单的之一，海边散步时唱", title:"Pearly Shells（Pupu Aʻo ʻEwa）", artist:"夏威夷标准曲（Don Ho / Burl Ives）",
  key:"G", meter:"4/4", rhythm:"4/4 拍。每行 2 小节：整行一个和弦的行（'Pearly shells, from the ocean' 的 G6）占满 2 小节；两个和弦的行各占 1 小节；三个和弦的行（'More than all those little pearly shells'）G6 占 1 小节，D7、G6 各半小节（各 2 拍）。开头无歌词的 A7、D7、G6 过门各 1 小节，夏威夷语段落同理。（时长按标准版结构，视频未逐拍核实）", chords:["G6","C","D7","A7"], strum:"D - DU - UDU（本站建议，见说明）", strumNote:"视频（Jason 的 G 调教学）只教了和弦（G6、C、D7、A7，G6 也可按普通 G）和弹唱示范，没有报扫弦型。上面是本站建议的小岛扫弦 D-DU-UDU：第 1 拍 D、第 2 拍 D、2 的后半拍 U、3 的后半拍 U、第 4 拍 D、4 的后半拍 U，每个和弦弹 1 遍——这不是视频教的。另注意歌词未核实：视频唱段字幕损坏严重，英文歌词用公开发行的标准版本；夏威夷语段落来自公开 club 谱，这支视频里没有教这一段。",
  yt:"https://www.youtube.com/watch?v=dkFIMPAFt1A", ytTitle:"Pearly Shells — Monte Vista Songbook Level 1 Play-Along",
  sheet:`
A7 D7 G6

G6
Pearly shells, from the ocean
C                   D7
Shining in the sun, covering the shore
G6              C
When I see them, my heart tells me that I love you
G6                  D7            G6
More than all those little pearly shells

D7
For every grain of sand upon the beach
G6
I've got a kiss for you
D7
And I've got more left over for each star
A7               D7
That twinkles in the blue
（重复）

G6
Pupu aʻo ʻEwa
C           D7
I ka nuku na kanaka
G6         C
E lawe mai a e ʻike
G6            D7   G6
I ka mea hou o ka ʻāina
G6
He ʻāina ua kaulana
C      D7
Mai nā kupuna mai
G6       C
ʻĀlahele Pūʻuloa
G6          D7 G6
He ala hele no Kaʻahupāhau

G6                  D7            G6
More than all those little pearly shells`},

{ id:"island-style", lang:"en", level:1, tag:"hawaii", rank:3, note:"本组最容易上手 — 只有 3 个和弦；傍晚在沙滩边 jam 的松弛感，不是情歌但气氛满分", title:"Island Style", artist:"John Cruz",
  key:"C", meter:"4/4", rhythm:"4/4 拍。过门 C、G7、C、C 各 1 小节。副歌第 1 行 F、F、C、C 各 1 小节，第 2 行 C、G7、C、C 各 1 小节。主歌每行 = 1 个整小节 + 1 个分小节：先弹 1 小节 C，后一小节里 F（或 G7）占半小节、C 占半小节，分小节扫法缩成半遍 [d du – d du]；结尾 Tag（C/ G7/ C/）同样是分小节。时长与分小节位置按 Cynthia Lin 官方歌本（Ukulele 101 Beginner Songbook）核对。", chords:["C","F","G7"], strum:"D - DU - UDU", strumNote:"视频（Cynthia Lin 课堂跟弹）用小岛扫弦：一小节 4 拍，第 1 拍 D、第 2 拍 D、2 的后半拍 U、3 的后半拍 U、第 4 拍 D、4 的后半拍 U，每个和弦弹 1 遍就换；遇到半小节就换和弦的地方，扫法缩成 [d du – d du]（轻下、下+上、空半拍、下+上）。关键是手腕保持摆动，空的地方摆过去不碰弦。歌词与分小节位置按她官方歌本（Ukulele 101 Beginner Songbook）逐行核对：主歌每行后半都是分小节 [F–C] 或 [G7–C]，副歌每行 4 个和弦各 1 小节。这首全英文（带一点夏威夷 pidgin），唯一的夏威夷词是 Kanikapila（即兴弹唱聚会）。",
  yt:"https://www.youtube.com/watch?v=6qsSi0RkxF8", ytTitle:"Island Style // Cynthia Lin Ukulele Class Play-Along", ytChannel:"Cynthia Lin Music",
  sheet:`
C G7 C C

F              F        C      C
On the island, we do it island style
C                             G7                        C             C
From the mountain to the ocean, from the windward to the leeward side
（副歌重复一次）

C                             F           C
Mama's in the kitchen cooking dinner real nice
C                           G7               C
Beef stew on the stove, lomi salmon with the ice
C                        F       C
We eat and drink and we sing all day
C                 G7           C
Kanikapila in the old Hawaiian way
（副歌）

C                            F             C
We go grandma's house on the weekend clean yard
C                    G7         C
If we no go, grandma gotta work hard
C                                  F       C
You know my grandma, she like the poi real sour
C                       G7            C
I love my grandma every minute, every hour


F              F        C      C
On the island, we do it island style
C                             G7                        C             C
From the mountain to the ocean, from the windward to the leeward side
C                             G7                        C             C
From the mountain to the ocean, from the windward to the leeward side
（结尾 Tag：C/ G7/ C/）`},

{ id:"white-sandy-beach", lang:"en", level:2, tag:"hawaii", rank:4, note:"IZ 的梦境情歌 — '梦里牵手走在白色沙滩上'，就是为夏威夷的海边写的；指弹弹好了非常动人", title:"White Sandy Beach of Hawai'i", artist:"Israel Kamakawiwo'ole (IZ)",
  key:"G", meter:"4/4", rhythm:"4/4 拍。她官方歌本（Ukulele 101 Beginner Songbook）注：指弹 [1-2-3-4] 每和弦连拨两轮（= 2 小节）；若用小岛扫弦替代，每和弦只扫 1 遍（= 1 小节）——视频教的是指弹版。Bridge 每行是 D7、D7、C、D7 四个和弦；结尾段最后一行是 C、Cm、Cm、Cm、G、G 逐个换。", chords:["G","C","Cm","D7"], strum:"指弹 1-2-3-4 ×2（每和弦）；扫弦替代 D - DU - UDU（每和弦 1 遍）", strumNote:"视频（Cynthia Lin 跟弹版）教的不是扫弦、是指弹：每个和弦按 1-2-3-4 的次序逐根拨弦、连拨两轮（[1-2-3-4]×2），慢速抒情地弹。她这个 G 调版是给初学者移调过的（IZ 原唱是 F 调、有 Bb/Bbm 横按，这版避开了），新和弦只有 Cm（0333）。跟不上指弹时，可以用小岛扫弦 D-DU-UDU 扫全曲——这不是本站乱配的：她歌本（Ukulele 101 Beginner Songbook）本身就给了这个替代选项——island strum 每和弦扫 1 遍；视频教的是指弹版。歌词全英文、已按视频跟弹逐行核对，并与她官方歌本（Ukulele 101 Beginner Songbook）对照核对（Bridge 和弦与结尾段以歌本为准修正）。（这首歌本身没有夏威夷语段落）",
  yt:"https://www.youtube.com/watch?v=1xF4hMu8dEA", ytTitle:"White Sandy Beach of Hawai'i (Bruddah Iz) Ukulele Fingerpicking // Cynthia Lin Play-Along", ytChannel:"Cynthia Lin Music",
  sheet:`
G

G
I saw you in my dream, we were walking hand in hand
C          Cm    G       D7
On a white sandy beach of Hawai'i
G
We were playing in the sun, we were having so much fun
C          Cm    G       G
On a white sandy beach of Hawai'i

D7               D7    C                   D7
The sound of the ocean soothes my restless soul
D7               D7    C                  D7
The sound of the ocean rocks me all night long

G
Those hot long summer days, lying there in the sun
C          Cm    G       G
On a white sandy beach of Hawai'i
（重复）

G
Last night in my dream, I saw your face again
C          Cm    G       G
We were there in the sun, on a white sandy beach of Hawai'i
C          Cm    G       G
On a white sandy beach of Hawai'i
C          Cm    Cm    Cm    G       G
On a white sandy beach of Hawai'i（最后一遍渐弱收尾）`},

{ id:"mele-kalikimaka", lang:"en", level:2, tag:"hawaii", rank:5, note:"夏威夷圣诞的气氛担当 — 欢快应景，适合大家一起摇头晃脑地合唱", title:"Mele Kalikimaka", artist:"Bing Crosby（夏威夷圣诞歌）",
  key:"C", meter:"4/4", rhythm:"4/4 拍。她官方歌本（Beginner Holiday Songbook）：每个和弦弹 2 遍扫弦（= 2 小节），分小节里的每个和弦弹完整 1 遍：主歌第 1 行 C、C、C、G7，第 2 行 G7、G7、G7、C；“Here we know…” 行 C7、F；“The sun will shine…” 行 A7 后在行尾接分小节 [D–G7]。结尾段每个短句一个分小节 [D–G7]，最后一句以 C/ G7/ C/ 各单扫一下收尾。开头单独的 C 同样弹 2 遍再进歌。", chords:["C","G7","C7","F","A7","D"], strum:"d - D - d - D（后拍扫弦）", strumNote:"视频（Cynthia Lin & Ben Ahn 跟弹）用后拍扫弦：一小节 4 拍、每拍一下下扫，但轻重交替——第 1、3 拍轻轻带过（小写 d），第 2、4 拍重扫（大写 D），重音落在后拍上，听起来一晃一晃的。分小节里的每个和弦仍扫完整一遍（歌本原注 on split measure, play 1 per chord：[d D d D - d D d D]），不是半遍。视频还给了另一个选择：shuffle 小岛扫弦 d- du -udu（带摇摆感的小岛扫弦）。歌词已核对：视频说明里印了完整歌词，加上她免费《Beginner Holiday Songbook》里的同款带和弦歌词，两处一致。另一个教学版（One Music School）把谱里的 D 换成 Dm，其余相同。",
  yt:"https://www.youtube.com/watch?v=IR4PPfmHu3c", ytTitle:"Mele Kalikimaka - Fun, Easy Ukulele Play-Along! Cynthia Lin & Ben Ahn", ytChannel:"Cynthia Lin Music",
  sheet:`
C

C                      C        C                        G7
Mele Kalikimaka is the thing to say on a bright Hawaiian Christmas day
G7                                 G7                   G7                    C
That's the island greeting that we send to you from the land where palm trees sway

C7                                    F
Here we know that Christmas will be green and bright
    A7                                D     G7
The sun will shine by day and all the stars at night
C                  A7              D   G7                 C   C
Mele Kalikimaka is Hawaii's way to say Merry Christmas to you

C                  A7
Mele Kalikimaka is Hawaii's way
D            G7        D            G7
to say Merry Christmas, a very merry Christmas
D                       G7        C  G7 C
a very very merry merry Christmas to you`},

{ id:"hawaiian-roller-coaster", lang:"en", level:2, tag:"hawaii", rank:6, note:"《星际宝贝》的冲浪歌 — 一起玩一起嗨；难点只有 Bb 横按和夏威夷语的语速", title:"Hawaiian Roller Coaster Ride", artist:"Lilo & Stitch《星际宝贝》",
  key:"F", meter:"4/4", rhythm:"4/4 拍。老师全程数着 4 拍教：绝大多数和弦占满 4 拍（1 小节，进阶扫型 D-DU-D 弹 1 遍）。开头 'Aloha e' 两行 F 连弹，每行 2 小节；'There's no place I'd rather be…' 和 'Lingering in the ocean blue…' 两行是 F 弹 4 拍、Bb 弹 2 拍、F 弹 2 拍；'I'd surf till the sun sets…' 行 C、Bb、F 各 4 拍；唱到 'Hawaiian roller coaster ride' 那句，停在 F 上按满 4 拍再继续。后面的 wiki wiki 段和 rap 段沿用同一规则：整行一个和弦的弹满 2 小节，行里两个和弦各 1 小节。", chords:["F","Bb","C"], strum:"D - DU - D（每和弦一遍）", strumNote:"视频（One Music School）分两步教：初学者先全程下扫，每个和弦数满 4 拍（1、2、3、4）再换，老师强调扫弦不要停、手指慢慢会跟上。进阶扫型：每个和弦弹一遍 down, down-up, down——第 1 拍 D，第 2 拍 D+后半拍 U，第 3 拍 D，第 4 拍空着准备换和弦。唱到 'Hawaiian roller coaster ride' 时停住、按满 4 拍再继续。速度约 96 BPM。全曲只有 F、Bb、C 三个和弦，Bb 是小横按（3211），是这首唯一的坎。歌词（夏威夷语 + 英语）已按跟弹字幕逐行核对；电影里另有一段 Verse 2，视频没有唱。",
  yt:"https://www.youtube.com/watch?v=eU1jwBIWa1g", ytTitle:"Hawaiian Rollercoaster Ride - EASY Ukulele Tutorial with Play Along Chords", ytChannel:"One Music School",
  sheet:`
F
Aloha e, aloha e, 'ano 'ai ke aloha e
F
Aloha e, aloha e, a nu ay ki aloha e

F                             Bb
There's no place I'd rather be than on my surfboard out at sea
F                            Bb
Lingering in the ocean blue, and if I had one wish come true
C                          Bb         F
I'd surf till the sun sets beyond the horizon

F
A wiki wiki mai lohi lohi, lawe mai i ko papa he'e nalu
C                  Bb                    F
Flyin' by on the Hawaiian roller coaster ride
F
A wiki wiki mai lohi lohi, lawe mai i ko papa he'e nalu
F
Pi'i na nalu la lahalaha, o ka moana hanupanupa
C
Lalala i kala hanahana, me ke kai ho'ene i ka pu'e one
Bb                    F
Helehele mai kakou e, Hawaiian roller coaster ride（按住 4 拍）
（重复）
（重复）

F                     Bb
Hang loose, hang ten, howzit, shake a shaka
F
No worry, no fear, ain't no biggie braddah
F                       Bb
Cuttin' in, cuttin' up, cuttin' back, cuttin' out
F
Frontside, backside, goofy footed, wipe out
C
Let's get jumpin', surf's up and pumpin'
Bb                      F
Coastin' with the motion of the ocean
F
Whirlpools swirling, twisting and turning
F
Hawaiian roller coaster ride
（重复）
（重复 ×2，F 收尾）`},

{ id:"blue-hawaii", lang:"en", level:3, tag:"hawaii", rank:7, note:"歌词最浪漫的一首 — 'dreams come true in blue Hawaii… with you'；9 个和弦，值得专门练", title:"Blue Hawai'i", artist:"Elvis Presley",
  key:"G", meter:"4/4", rhythm:"4/4 拍，慢板。每行 2 小节：两个和弦的行各占 1 小节；三个和弦的行是第一个和弦占 1 小节、后两个各半小节（各 2 拍）——主歌 'Night and you…' 行 G 弹 1 小节、C 和 G 各 2 拍，'The night is heavenly…' 行 E7 弹 1 小节、A7 和 D7 各 2 拍。例外：桥段 'The night is young…' 行 A7 占 1 小节，D 占 2 拍，D7 和 D+ 各只占 1 拍（D+ 是经过和弦，扫一下带过）；纯和弦过门行（G Am D7 等）每个和弦 1 小节。（时长按标准版结构，视频未逐拍核实）", chords:["G","C","D","E7","A7","D7","Am","G7","F7","D+"], strum:"D - D - D - D（本站建议，见说明）", strumNote:"视频（Uke Mullum / Stukulele 的教学）讲了和弦与结构（G 调、慢速抒情），但没有教固定扫弦型。上面是本站建议：慢速下扫，每小节每拍一下 D、轻轻带过，配这首慢歌——这不是视频教的。歌词按老师自己网站上这支教学配套的 songsheet 核对（唱段字幕不完整，没法逐句对字幕）。难点：E7-A7-D7 的连续转位和弦、结尾 D+ 增和弦（3211）；老师开场用的高把位 G 不用学，谱面用的是他 songsheet 的开放把位版本，初学者照谱弹即可。",
  yt:"https://www.youtube.com/watch?v=QA58XJ4-Wcc", ytTitle:"Blue Hawaii // Ukulele Tutorial", ytChannel:"Uke Mullum",
  sheet:`
G

G                 C    G
Night and you and blue Hawaii
E7                     A7          D7
The night is heavenly, and you are heaven to me
G Am D7

G              C    G
Lovely you and blue Hawaii
E7                        A7               D7
With all this loveliness, there should be love
G C G G7

C                      G
Come with me while the moon is on the sea
A7           D          D7           D+
The night is young and so are we, so are we

G                  C    G
Dreams come true in blue Hawaii
E7                             A7                          D7
And mine could all come true, this magic night of nights with you
G C G`},

{ id:"tiny-bubbles", lang:"en", level:3, tag:"hawaii", rank:8, note:"举杯小酌的 toast 歌 — 'here's a toast to you and me'，晚餐后小酌时唱最对味；F 调有横按", title:"Tiny Bubbles", artist:"Don Ho",
  key:"F", meter:"4/4", rhythm:"4/4 拍。第 1 行 F、C7 各 1 小节；第 2 行整行一个 F，占 2 小节；第 3 行 F、F7、Bb、Bbm 各 1 小节（这一行共 4 小节）；第 4 行 F、C7 各 1 小节、结尾的 F 占 2 小节。Bridge：整行一个 Bb 的行占 2 小节，'And mostly here's a toast…' 行 Bbm、G7、C7 各 1 小节。（时长按标准版结构，视频未逐拍核实）", chords:["F","C7","F7","Bb","Bbm","G7"], strum:"- D - D（只扫第 2、4 拍，见说明）", strumNote:"主视频（Rex 的 Tulsa Ukulele Club 跟弹）是纯跟弹，没有报扫弦型。“只扫第 2、4 拍”来自同曲另一个简化版教学（Jeffrey Thomas，C 调）：一小节数 1、2、3、4，只在第 2 和第 4 拍各下扫一下，重音落在后拍上，和原唱的律动一致；跟弹时也可以先每拍一下下扫找感觉。歌词已按主视频逐行核对——这是本组少数唱段字幕完整的视频，全曲 Verse→Bridge 1→Verse→Bridge 2→Verse 都对上了。和弦：视频原版用 F、C、Bb、G、Bbm，本站谱面用 club 常用版把部分和弦换成 C7/F7/G7（更好按、进行等价），Bb 和 Bbm 仍是横按。原唱里那句夏威夷语 tag（Hua liʻi…）教学视频里没有唱，谱面未收。",
  yt:"https://www.youtube.com/watch?v=7uOBO4-qnsQ", ytTitle:"Tiny Bubbles, Play along, Tutorial, Lesson, Hawaiian, Ukulele",
  sheet:`
F                             C7
Tiny bubbles (tiny bubbles), in the wine (in the wine)
F
Make me happy (make me happy), make me feel fine (make me feel fine)
F           F7       Bb       Bbm
Tiny bubbles make me warm all over
F                        C7                     F
With a feeling that I'm gonna love you till the end of time

Bb                            F
So here's to the golden moon, and here's to the silver sea
Bbm                 G7           C7
And mostly here's a toast to you and me
（重复）

Bb                          F
So here's to the ginger lei, I give to you today
Bbm               G7            C7
And here's a kiss that will not fade away
（重复，F 收尾）`},

{ id:"ke-kali-nei-au", lang:"en", level:3, tag:"hawaii", rank:9, note:"真正的婚礼誓言歌 — 全组最浪漫的一首（'I will love you longer than forever'），也最难，留作压轴挑战", title:"Hawaiian Wedding Song（Ke Kali Nei Au）", artist:"Charles E. King 作曲 · Elvis Presley 唱红",
  key:"F", meter:"4/4", rhythm:"4/4 拍，慢板。基本每个和弦 1 小节：主歌每行 2–4 个和弦各占 1 小节，开头过门 G7、C、F 也各 1 小节。例外：'Soon bells will be ringing' 一行和弦最密——F、Am、Dm 各 1 小节，行末的 G7、C7 各半小节（各 2 拍）快速带过。（时长按标准版结构，视频未逐拍核实）", chords:["F","C7","F7","Bb","Am","Dm","G7","Gm7","C","G"], strum:"DU - DU - DU - DU（通用建议，见说明）", strumNote:"这支跟弹视频字幕关闭：视频简介说开头有屏幕上的上下扫（up and down strokes）说明、多跟几遍就能上手，但具体顺序无法逐拍核实，所以上面是通用建议——连续下上扫 DU-DU-DU-DU、慢速轻扫，不要当作视频教的型。它是本组最难的一首：F 调、10 个和弦，含 Bb、Gm7。谱面的歌词与和弦来自视频说明里的章节索引（每句歌词都标了时间和和弦），拼写照抄章节原文；原曲完整的夏威夷语全文这支视频只唱了桥段的 3 句，本站没有核实过的全夏威夷语版本，就不冒充了。",
  yt:"https://www.youtube.com/watch?v=hjq0ssCj5Gw", ytTitle:"Hawaiian Wedding Song duet in F with ukulele chords",
  sheet:`
G7 C F

F                  C7   F      F7
This is the moment I've waited for
Bb            F
I can hear my heart singing
F    Am    Dm   G7 C7
Soon bells will be ringing
F                  G  C7    F
This is the moment of sweet aloha
F               Gm7
I will love you longer than forever
C7                        F
Promise me that you will leave me never
F7            Bb
Here and now, dear
C              F
All my love I vow, dear
F               Gm7
Promise me that you will leave me never
C7                        F
I will love you longer than forever

F7      Bb   C       F
Ua sila pa'a 'ia me 'oe
F        Bb
Ko aloha makamae e ipo
C          F
Ka'u ia e lei a'e nei la

F7                   Bb
Now that we are one (my darling)
Gm7         C
Clouds won't hide the sun
F7            Bb
Blue skies of Hawai'i smile
C7           F
On this, our wedding day
F    G
I do love you
C    C7     F
With all my heart
F    G
I do love you
C    C7     F
With all my heart`},

{ id:"aloha-oe", lang:"haw", level:1, tag:"hawaii", rank:10, note:"夏威夷最经典的告别歌 — 它是送别不是情歌，留给旅程的最后一晚唱，刚刚好", title:"Aloha 'Oe", artist:"Queen Liliʻuokalani（夏威夷末代女王作曲）",
  key:"C", meter:"4/4", rhythm:"4/4 拍。老师逐句报和弦、间隔基本均匀：每个和弦弹 1 小节（down-up-down 循环扫满 4 拍），主歌、副歌每行的 2–3 个和弦顺次各弹 1 小节。例外：以 G7 开头的行（'Ke nihi aʻela…'、'Pua ʻāhihi lehua…'、副歌 'E ke onaona…' 等）G7 占 2 小节，再落到 C 收尾。", chords:["C","F","G7","C7"], strum:"D - U - D（循环）", strumNote:"视频里老师教的扫型他自己就叫 down-up-down：下扫、上扫、下扫三个动作一组、不停循环（他先带大家在 C 和弦上数着 1、2、3、4 热身找感觉）。他强调的要点：下扫用食指、力气大一点；上扫是拇指顺势带过去的，要轻——下扫永远比上扫重。每个和弦按谱面弹若干组、循环不要断。和弦（C、F、G7）和结构（主歌 1→副歌→主歌 2→副歌）都按老师逐句报的和弦核对过；Ukulele Underground 的版本副歌多一个 C7，可选。歌词未逐行核实：老师唱的是夏威夷语，但字幕只录到了他报和弦的声音、没录到唱词——谱面用的是这首歌公开发行的公共领域标准歌词（Liliʻuokalani 原词），拼写按官方版本。",
  yt:"https://www.youtube.com/watch?v=u_Cy6a3wEG0", ytTitle:"Aloha 'Oe - Ukulele Tutorial",
  sheet:`
C            F     C
Haʻaheo ka ua i nā pali
G7                C
Ke nihi aʻela i ka nahele
C                F     C
E hahai ana paha i ka liko
G7                C
Pua ʻāhihi lehua o uka

C           F     C
Aloha ʻoe, aloha ʻoe
G7                    C
E ke onaona noho i ka lipo
C                F          C
One fond embrace, a hoʻi aʻe au
G7            C
Until we meet again

C                   F      C
ʻO ka haliʻa aloha i hiki mai
G7                   C
Ke hone aʻe nei i kuʻu manawa
C              F   C
ʻO ʻoe nō kaʻu ipo aloha
G7            C
A loko e hana nei
（重复）`},
{ id:"lion-sleeps-tonight", lang:"en", level:1, title:"The Lion Sleeps Tonight", artist:"The Tokens",
  key:"C", meter:"4/4", rhythm:"4/4 拍。每个和弦 1 小节。主歌每行 C、F、C、G7 各只单扫一下（single strum，官方谱标 C/ F/ C/ G7/）；副歌（A-wim-o-weh 与 A-weee 两型）才用切音扫弦、每和弦扫 1 遍。副歌顺序按官方谱：丛林主歌后唱 A-wim 型 ×2，村庄主歌后改唱 A-weee 型 ×2，安睡主歌后再唱 A-weee 型 ×2。和弦时长与换弦点按 Cynthia Lin 官方谱（Crowd Favorites Songbook）+ 教学视频讲解核对。", chords:["C", "F", "G7"], strum:"副歌 D U X U - D U X U；主歌每和弦单扫 1 下", strumNote:"Cynthia Lin 官方谱：主歌段每个和弦只单扫一下（C/ F/ C/ G7/）；副歌段用切音扫弦（chucking strum）：一小节 8 下，数 1& 2& 3& 4&，第 3 下和第 7 下是 X（切音：扫下去立刻用手掌侧闷住弦，发出“咔”的打击声），每个和弦扫 1 遍。她的数拍是 [d u X u - d u X u]，重音在切音上。练法：先把弦闷住只练右手 down-up 连续摆动，再把 X 的位置换成闷音，最后加和弦。歌词、和弦、结构按她的 Crowd Favorites 官方谱，并与教学视频讲解（C–F–C–G7 全程循环、副歌加切音）核对一致（全曲核实）。歌本另有两个可选变奏（视频里她也示范了）：村庄主歌可在第 2、4 拍加敲击（knock），安睡主歌可闷住弦用小岛扫弦轻扫；初学可先全程单扫 + 副歌切音，熟练后再加。",
  yt:"https://www.youtube.com/watch?v=d6iPnBZJR1E", ytTitle:"The Lion Sleeps Tonight Ukulele Tutorial // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
C                  F                  C              G7
In the jungle, the mighty jungle, the lion sleeps to-night
C                  F                 C              G7
In the jungle, the quiet jungle, the lion sleeps to-night

C                         F
A-wim-o-weh A-wim-o-weh A-wim-o-weh A-wim-o-weh
C                         G7
A-wim-o-weh A-wim-o-weh A-wim-o-weh A-wim-o-weh
（副歌 ×2）

C                     F                     C              G7
Near the village, the peaceful village, the lion sleeps to-night
C                     F                  C              G7
Near the village, the quiet village, the lion sleeps to-night

C     F      C       G7
A-weee-e-e-e-ee-um-o-weh
（A-weee 副歌 ×2，第二声部叠 A-wim-o-weh）

C                      F                    C              G7
Hush my darling, don't fear my darling, the lion sleeps to-night
C                      F                   C              G7
Hush my darling, don't cry my darling, the lion sleeps to-night

C     F      C       G7
A-weee-e-e-e-ee-um-o-weh
（副歌 ×2，第二声部叠 A-wim-o-weh）

C                   F                       C              G7          C
Dee-dee-dee-dee-dee Dee-dee-dee-dee-dee the lion sleeps to-night`},
{ id:"brown-eyed-girl", lang:"en", level:1, title:"Brown Eyed Girl", artist:"Van Morrison",
  key:"C", meter:"4/4", rhythm:"4/4 拍。主歌每行四个和弦 C、F、C、G7 各 1 小节；副歌 F、G7、C 各 1 小节，Am 是句尾一小节过门；Bridge 只有一句，G7 连占 3 小节（最后一个 G7 只扫两下停住）；Break 是 2 行 Sha la la，第 2 行结尾的 C 按住（HOLD C）。和弦时长按 Cynthia Lin 官方谱（Crowd Favorites Songbook）的段落结构（时长按谱面结构，视频未逐拍核实）。", chords:["C", "F", "G7", "Am"], strum:"D - DU - UDU（通用建议，见说明）", strumNote:"跟弹视频里没有口头讲解扫弦，谱面与结构按 Cynthia Lin 的 Crowd Favorites 官方谱。本站给的扫法是小岛扫弦 D - DU - UDU（她大多数 C 调跟弹歌的默认型，标注为通用建议，不是视频原教）。每个和弦扫 1 遍；前奏她谱上有 TAB 旋律（C–F–C–G7 各一小节），先练弹唱版即可。歌词与和弦按官方谱核对（与原曲一致）。",
  yt:"https://www.youtube.com/watch?v=nuMiguF7gdw", ytTitle:"Brown Eyed Girl Ukulele Play-along // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
（前奏：C F C G7 各 1 小节 ×2）

C                    F
Hey, where did we go days when the rain came
C                  G7
Down in the hollow playing a new game
C                                 F
Laughing, and a-running, hey, hey skipping and a-jumping
C                             G7
In the misty morning fog with our hearts a-thumpin'
F        G7            C   Am
and you, my brown eyed girl
F    G7            C   G7
You, my brown eyed girl

C                 F
Whatever happened to Tuesday and so slow
C                                 G7
Going down to the old mine with a transistor radio
C                                 F
Standing in the sunlight laughing hide behind a rainbow's wall
C                      G7
Slipping and a-sliding all along the waterfall
F         G7            C   Am
with you, my brown eyed girl
F    G7            C
You, my brown eyed girl

G7               G7               G7
Do you remember when we used to sing
C                  F           C     G7
Sha la la la la la la la la la la te da, just like that
C                  F           C     G7       C
Sha la la la la la la la la la la te da, la te da

C                      F
So hard to find my way now that I'm all on my own
C                             G7
I saw you just the other day, my, how you have grown
C                               F
Cast my memory back there, Lord sometimes I'm overcome thinking about it
C                              G7
Playing uke in the green grass behind the stadium
F         G7            C   Am
with you, my brown eyed girl
F    G7            C
You, my brown eyed girl
（重复 Bridge + Break ×2，结束停在 C）`},
{ id:"whats-up", lang:"en", level:1, title:"What's Up?", artist:"4 Non Blondes",
  key:"G", meter:"4/4", rhythm:"4/4 拍。全曲 G、Am、C、G 循环，每个和弦 1 小节：主歌每行两个和弦各 1 小节，副歌每行 G、Am、C、G 各 1 小节。和弦时长与换弦点按 Cynthia Lin 官方谱，并与视频内嵌和弦字幕逐行核对一致。", chords:["G", "Am", "C"], strum:"D d D du - D d D du", strumNote:"Cynthia Lin 官方谱给的基础摇滚扫弦（basic rock strum）：数 1 & 2 & 3 & 4 &，落法是 D（重）d D du - D d D du，一小节一遍、每个和弦扫 1 遍；大写 D 是重音下扫，小写是轻扫，手腕保持八分音符摆动。进阶版 extended rock strum 和雷鬼版谱上也有，先练基础版。歌词与和弦按她的 Crowd Favorites 官方谱，并与视频手动字幕里内嵌的和弦标记逐行核对（两边一致，全曲核实）。",
  yt:"https://www.youtube.com/watch?v=iDvVQ28YmF8", ytTitle:"What's Up? Ukulele Play-along // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
（前奏：G Am C G）

G                             Am
25 years and my life is still tryin' to get up that great big hill of
C    G
hope for a desti-nation
G                                       Am
I realized quickly when I knew I should that the world was made up of this brotherhood of
C    G
man, or whatever that means

G                                                                    Am
And so I cry sometimes when I'm lying in bed, just to get it all out what's in my head
C                   G
and I, I am feeling a little pe-culiar
G                                                                     Am
So I wake in the morning and I step outside, and I take a deep breath and I get real high
C                                     G
And I scream from the top of my lungs "What's going on?"

G                    Am        C           G
And I say, hey-ey-ey Hey-ey-ey I say "Hey, what's going on?"
（副歌 ×2）

G                              Am        C         G
And I try, oh my God, do I try I try all the time in this insti-tution
G                               Am            C          G
And I pray, oh my God, do I pray I pray every single day for a revo-lution

（重复 Pre-Chorus + 副歌 ×2）

G                             Am
25 years and my life is still tryin' to get up that great big hill of
C    G
hope for a desti-nation`},
{ id:"dancing-in-the-moonlight", lang:"en", level:2, title:"Dancing in the Moonlight", artist:"King Harvest",
  key:"G", meter:"4/4", rhythm:"4/4 拍。每段 4 小节：Am 1 小节、D 1 小节、第三小节是分小节（G 半小节 + D 半小节）、Em7 1 小节。和弦时长与分小节按 Cynthia Lin 官方谱（Crowd Favorites Songbook）（时长按谱面结构，视频未逐拍核实）。", chords:["Am", "D", "G", "Em7"], strum:"d du -udu（小岛扫弦）", strumNote:"Cynthia Lin 官方谱给的是小岛扫弦 island strum：d du -udu，每和弦 1 遍；分小节（G–D 各半小节）用压缩版 [d d - u udu]。她谱上还给了切音版 chucking island strum（d Xu -uXu）作为进阶，先练普通小岛扫弦。重音在每小节第一下。歌词、和弦与结构（主歌 1→Break→主歌 2→副歌→Break→主歌 3→副歌 ×2→主歌 1 单扫版→副歌 ×2）按官方谱，并与跟弹视频唱段顺序核对一致。",
  yt:"https://www.youtube.com/watch?v=oWTF6hH5JA8", ytTitle:"Dancing in the Moonlight Ukulele Tutorial // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
（前奏：Am D G D Em7 ×2，第三小节 G、D 各半小节）

Am
We get it on most every night
D
when that moon gets big and bright
G                   D
It's a supernatural delight
Em7
everybody was dancing in the moonlight

Am                              D
Everybody here is out of sight, they don't bark and they don't bite
G                      D
They keep things loose, they keep things light
Em7
everybody was dancing in the moonlight

Am
Dancing in the moonlight
D
everybody's feeling warm and bright
G                            D
It's such a fine and natural sight,
Em7
everybody's dancing in the moonlight

Am                                  D
We like our fun and we never fight, you can't dance and stay uptight
G                   D
It's a supernatural delight
Em7
everybody was dancing in the moonlight

（副歌 ×2 → Break → 主歌 1（单下扫版）→ 副歌 ×2，最后一句重复收尾）`},
{ id:"free-fallin", lang:"en", level:2, title:"Free Fallin'", artist:"Tom Petty",
  key:"F", meter:"4/4", rhythm:"4/4 拍。每句歌词是一个两小节的 riff 循环：F 数 1-2-3、Bb 数 1-2-3、最后 2 拍 Bb→F 快速一换（她称作 three-beat pattern，8 拍分成 3+3+2），C 落在每组结尾持续到下一句。初学版：在 F、Bb、Bb、F、C 五个落点各扫一下即可。计数按视频讲解整理（时长按视频讲解结构，非逐拍核对谱面）。", chords:["F", "Bb", "C"], strum:"D - - D - - D D（初学：落点单扫）", strumNote:"视频里 Cynthia Lin 给了三档：①初学版——在 riff 的五个落点（F、Bb、Bb、F、C）各下扫一下；②进阶版——把每个落点之间的小拍用轻扫（小写的 d）填满；③切音版——副歌加 chuck，重音落在按 4/4 数时的 2 和 4 拍。难点是 Bb→F 的快速回换：她教的方法是中指上移、食指只抬离 A 弦（保持按 E 弦），多练这个‘Bb TV exercise’。本站谱面先用初学版落点标和弦。歌词与三和弦（F、Bb、C，与原曲同调）按视频讲解核对；和弦落点按她免费谱的 riff 结构对齐到歌词短语。",
  yt:"https://www.youtube.com/watch?v=tpIJJVPXUsM", ytTitle:"Free Fallin' Ukulele Tutorial // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
（每句 = F Bb Bb F C 的 riff 循环，下面按短语标和弦）

F                  Bb        F
She's a good girl, loves her mama
F               Bb      C
Loves Jesus and America too
F                  Bb          F
She's a good girl, crazy 'bout Elvis
F                Bb            C
Loves horses and her boyfriend too

F               Bb          F
It's a long day livin' in Reseda
F                 Bb                  C
There's a freeway runnin' through the yard
F                Bb                  F
All the vampires walkin' through the valley
F              Bb           C
Move west down Ventura Boulevard

F       Bb    C
And I'm free, free fallin'
F        Bb    C
Yeah I'm free, free fallin'

F              Bb                  F
I'm a bad boy, 'cause I don't even miss her
F             Bb               C
I'm a bad boy for breakin' her heart
（副歌重复）

F                  Bb      F
I wanna glide down over Mulholland
F                 Bb          C
I wanna write her name in the sky
F                   Bb       F
I'm gonna free fall out into nothin'
F                Bb          C
Gonna leave this world for a while
（副歌 ×2 收尾）`},
{ id:"hold-your-hand", lang:"en", level:2, title:"I Want to Hold Your Hand", artist:"The Beatles",
  key:"G", meter:"4/4", rhythm:"4/4 拍。主歌每行 G、D、Em、B7 各 1 小节；副歌 C、D、G、Em 与 C、D、G 各 1 小节；Bridge Dm、G、C、Am 各 1 小节。（时长按标准版结构，视频未逐拍核实）", chords:["G", "D", "Em", "B7", "C", "Dm", "Am"], strum:"D - DU - UDU（通用建议，见说明）", strumNote:"这是跟弹版视频：全程跟唱 + 中段有一段 riff 讲解——riff 在 C 弦 1、2、3 品上用食指逐个滑过，数 1 2 3 and 4 落到 Em（视频里可确认的信息）。扫弦视频未讲解，本站给小岛扫弦 D - DU - UDU 作为通用建议。和弦按原曲 G 调结构编配（主歌 G–D–Em–B7 是这首歌的标准进行），未与她的免费谱（Gumroad）逐行核对——标注为改编/未核实，歌词按跟弹视频唱段核对。",
  yt:"https://www.youtube.com/watch?v=RrehKQUhvhw", ytTitle:"I Want to Hold Your Hand Ukulele Play-along // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
G                      D         Em             B7
Oh yeah, I'll tell you something I think you'll understand
G               D         Em                  B7
When I say that something I want to hold your hand
C         D         G   Em
I want to hold your hand
C         D         G
I want to hold your hand

G                    D
Oh please, say to me you'll let me be your man
G                    D
And please say to me you'll let me hold your hand
C          D         G   Em
Now let me hold your hand
C         D         G
I want to hold your hand

Dm         G                C       Am
And when I touch you I feel happy inside
Dm          G               C
It's such a feeling that my love
C       G     C       G     C       D
I can't hide, I can't hide, I can't hide

G                  D         Em             B7
Yeah, you got that something I think you'll understand
G                D         Em                  B7
When I feel that something I want to hold your hand
C         D         G   Em
I want to hold your hand
C         D         G
I want to hold your hand`},
{ id:"last-christmas", lang:"en", level:1, tag:"holiday", title:"Last Christmas", artist:"Wham!",
  key:"C", meter:"4/4", rhythm:"4/4 拍。全曲 C、Am、Dm、G7 四和弦循环，每个和弦弹 2 遍小岛扫弦（= 2 小节）。和弦时长按 Cynthia Lin 官方谱（Holiday Songbook，谱上注 TIMING: 2 strums per chord），视频开头也亲口确认四和弦 + 小岛扫弦。", chords:["C", "Am", "Dm", "G7"], strum:"D - DU - UDU", strumNote:"视频里 Cynthia Lin 亲口讲：只有 C、Am、Dm、G7 四个和弦，全曲循环，用小岛扫弦（她示范的口头版是 down, down-up, up-down-up）。她官方 Holiday Songbook 注明每个和弦扫 2 遍。练法：先把四和弦循环扫顺，唱的时候注意她谱上的小贴士——重读音节落在下扫上，唱弹会稳很多。歌词与结构（副歌 ×2 → 主歌 1 → 副歌 → 主歌 2 → 副歌 → 尾段副歌）按官方谱，并与视频内嵌歌词和弦字幕核对一致。",
  yt:"https://www.youtube.com/watch?v=8qO__6rD3x4", ytTitle:"Last Christmas Ukulele Play-along // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
（前奏：C Am Dm G7）

C                                  Am
Last Christmas I gave you my heart but the very next day you gave it away
Dm                              G7
This year to save me from tears I'll give it to someone special
（副歌 ×2）

C                         Am
Once bitten and twice shy I keep my distance, but you still catch my eye
Dm                                 G7
Tell me baby, do you recognize me? Well, it's been a year, it doesn't surprise me
C                                            Am
Happy Christmas, I wrapped it up and sent it with a note saying "I love you", I meant it
Dm                                                         G7
Now I know what a fool I've been, but if you kissed me now I know you'd fool me again
（副歌 ×2）

C                                     Am
Crowded room, friends with tired eyes I'm hiding from you and your soul of ice
Dm                                            G7
My god, I thought you were someone to rely on Me? I guess I was a shoulder to cry on
C                                          Am
A face on a lover with a fire in his heart a man under cover but you tore me apart
Dm                                G7
Oh oh, now I've found a real love you'll never fool me again
（副歌 ×2）

C                                          Am
A face on a lover with a fire in his heart a man under cover but you tore me apart
Dm     G7                                          C/
Oh, I'll give it to someone, give it to someone special`},
{ id:"feliz-navidad", lang:"en", level:1, tag:"holiday", title:"Feliz Navidad", artist:"José Feliciano",
  key:"C", meter:"4/4", rhythm:"4/4 拍。只有 F、G7、C 三个和弦，每个和弦弹 1 遍小岛扫弦（= 1 小节）：西班牙段每行 F、G7、C、C 各 1 小节，英文段同样；但每段的第 2、4 行（Prospero 行与 from the bottom 行）第二个 C 只扫一下就停住（歌本标 C/，她在视频里也专门讲了这个停顿）。结尾最后一句 C 扫一下停住、再补三下 ///（cha-cha-cha 收尾）。时长按 Cynthia Lin 官方谱（Holiday Songbook，谱上注 TIMING: 1 strum per chord），视频里她也确认三和弦 + 小岛扫弦。", chords:["F", "G7", "C"], strum:"D - DU - UDU", strumNote:"视频里 Cynthia Lin 亲口确认：只有 F、G7、C 三个和弦，用小岛扫弦（island strum，d-du-udu），每个和弦扫 1 遍。她的 Holiday Songbook 同样注明 TIMING: 1 strum per chord，前奏是 C 弹一小节 + 一下停顿。结尾按她谱上的玩法：最后一句唱完 C 扫一下、再快速补三下（cha-cha-cha）。歌词与结构（西班牙段 ×2 轮 → 英文段 ×2 轮 → 结尾段）按官方谱核对。",
  yt:"https://www.youtube.com/watch?v=oH6X4cfqk2s", ytTitle:"Feliz Navidad Ukulele Tutorial // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
（前奏：C 弹 1 小节，停一下）

F              G7    C     C
Feliz Navidad, Feliz Navidad
F                       G7    C         C/
Feliz Navidad, Prospero año y felicidad
F              G7    C     C
Feliz Navidad, Feliz Navidad
F                       G7    C         C/
Feliz Navidad, Prospero año y felicidad

                   F                G7                 C              C
I wanna wish you a Merry Christmas, I wanna wish you a Merry Christmas
                   F                         G7           C     C/
I wanna wish you a Merry Christmas from the bottom of my heart
                   F                G7                 C              C
I wanna wish you a Merry Christmas, I wanna wish you a Merry Christmas
                   F                         G7           C     C/
I wanna wish you a Merry Christmas from the bottom of my heart

                   F                         G7           C     C/ ///
I wanna wish you a Merry Christmas from the bottom of my heart（结尾 C 一下 + 三下快扫）`},
{ id:"jingle-bells", lang:"en", level:1, tag:"holiday", title:"Jingle Bells", artist:"传统圣诞歌 · J.S. Pierpont 作曲",
  key:"C", meter:"4/4", rhythm:"4/4 拍。反拍扫弦每小节一遍、每个和弦 1 小节：主歌每行 4 个和弦（多为 C、C、C、F 或 F、G7、G7、C），行尾 “- oh!” 处有 C/ G7/ 两下；副歌 “Oh, what fun…” 行的 D 在 “one” 处占 1 小节、G7 在 “sleigh” 与结尾各一下；全曲最后有一行结尾行（F C G7 G7 C F C C/ 依次单扫）。时长按 Cynthia Lin 官方谱（Holiday Songbook，谱上注 TIMING: 1 strum per chord），已按该歌本逐行复核修正。", chords:["C", "F", "G7", "D"], strum:"d D d D（反拍）", strumNote:"Cynthia Lin 官方 Holiday Songbook 给的是反拍扫弦（backbeat strum）：一小节四下 d D d D，第 2、4 下是重音下扫（像拍手打反拍），每个和弦扫 1 遍。核实说明：这支视频（Cynthia Lin × Ukulenny）只有西班牙语自动字幕、内容基本是现场杂音不可用，所以本站谱面按她官方 Holiday Songbook 的和弦与段落 + 视频画面歌词核对，扫弦与时长都以官方谱为准。歌词是 Pierpont 公共领域原词。",
  yt:"https://www.youtube.com/watch?v=sFD-CqfPrDo", ytTitle:"Jingle Bells Ukulele Play-along // Cynthia Lin x Ukulenny", ytChannel:"Cynthia Lin Music",
  sheet:`
（前奏：C 1 小节）

C                    C    C                  F
Dashing through the snow in a one-horse open sleigh
F                  G7   G7              C
O'er the fields we go, laughing all the way
C                 C    C              F
Bells on bob-tail ring, making spirits bright
F                 G7              G7             C          G7
What fun it is to ride and sing a sleighing song to-night - oh!

C             C             C          C
Jingle bells, jingle bells, jingle all the way
F                    C          D              G7     G7
Oh, what fun it is to ride in a one-horse open sleigh, hey!
C             C             C          C
Jingle bells, jingle bells, jingle all the way
F                    C     G7                  C       C
Oh, what fun it is to ride in a one-horse open sleigh

C                 C      C                  F
Now the ground is white, go it while you're young
F              G7          G7                 C
Take the girls tonight and sing this sleighing song
C                     C    C                F
Just get a bob-tailed bay, two forty as his speed
F                    G7     G7                         C      G7
Hitch him to an open sleigh and crack! you'll take the lead - oh!
（副歌重复一次，最后加结尾行：）
F            C        G7   G7   C         F    C      C/
Oh, what fun it is to ride in a one-horse open sleigh`},
{ id:"dont-stop-believin", lang:"en", level:2, title:"Don't Stop Believin'", artist:"Journey",
  key:"C", meter:"4/4", rhythm:"4/4 拍。主歌每行 C、G、Am、F 各 1 小节；Pre-Chorus 每行 F、F、C、C 各 1 小节，最后一行结尾是 G/ C/ G/ C/ F/ 的单下扫 hits；副歌每行四个和弦各 1 小节，第二、四行的第三个和弦换成 Em。和弦时长按 Cynthia Lin 官方谱（Crowd Favorites Songbook）的扫弦版结构（时长按谱面结构，视频未逐拍核实）。", chords:["C", "G", "Am", "F", "Em"], strum:"D Xu - U Xu（切音小岛）", strumNote:"Cynthia Lin 官方谱给两个右手版本：指弹版 [ (134)-2-(34)-2… ] 每和弦一组，和切音小岛扫弦 chucking island strum [D- Xu -u Xu] 每和弦 1 遍。本站用扫弦版（跟弹视频也是以扫弦合唱为主）。注意：本站链接的视频是 Ukulenny 频道的户外合弹版（Cynthia Lin 合弹），不是她个人频道的教学版；本站谱面按她 Crowd Favorites 官方谱的扫弦版，与视频唱段顺序（主歌→Pre-Chorus→主歌 2→Pre-Chorus→副歌）核对一致。Em 句（'share the night' / 'movie never ends'）她谱上标 hits：轻扫起、渐强收。",
  yt:"https://www.youtube.com/watch?v=D_ZcX4xTc_A", ytTitle:"Don't Stop Believin' Ukulele Play-along // Cynthia Lin x Ukulenny", ytChannel:"Ukulenny",
  sheet:`
C      G           Am          F
Just a small town girl living in a lonely world
C            G              Am    F
She took the midnight train going anywhere
C      G                 Am        F
Just a city boy born and raised in south Detroit
C           G              Am    F
He took the midnight train going anywhere

C             G              Am                F
A singer in a smoky room the smell of wine and cheap perfume
C                                             G                    Em F
For a smile they can share the night, it goes on and on and on and on

F         F       C              C
Strangers waiting up and down the boulevard
F     F       C                C
Their shadows searching in the night
F            F      C                   C
Streetlights, people living just to find emotion
F      F         G/ C/ G/ C/ F/
Hiding somewhere in the night

C                      G              Am      F
Working hard to get my fill everybody wants a thrill
C                  G                  Am       F
Paying anything to roll the dice just one more time
C              G              Am                     F
Some will win, some will lose some were born to sing the blues
C                                 G                    Em F
Oh, the movie never ends, it goes on and on and on and on
（Pre-Chorus 重复）

C             G       Am             F
Don't stop be-lievin' hold on to the feeling
C            G     Em F
Streetlights people   
C             G       Am             F
Don't stop be-lievin' hold on to the feeling
C            G     Em F
Streetlights people
（结尾：C 两下重扫，唱 Don't stop）`},
{ id:"proud-mary", lang:"en", level:2, title:"Proud Mary", artist:"Creedence Clearwater Revival",
  key:"D", meter:"4/4", rhythm:"4/4 拍。主歌全程 D：每个短语 1 小节，她谱上每两行歌词连成一段、共 4 个 D 小节（本站每行 2 个 D）。副歌 A、A、Bm、G 各 1 小节，接 D 每句 1 小节。前奏/间奏的 riff 是 [C 两下 A 一下] ×2 + [C 两下 A 一下 G 一下] + F 连扫 + D 两小节。和弦时长按 Cynthia Lin 官方谱（Crowd Favorites Songbook）。", chords:["C", "A", "G", "F", "D", "Bm"], strum:"du Xu du Xu（每和弦 1 遍）", strumNote:"Cynthia Lin 官方谱给的切音扫弦 chucking strum：[du Xu du Xu] 每和弦一遍，X 是切音重音；前奏和间奏改用下扫 + 在尤克里里琴身上敲一下（谱上标 *knock）。核实说明：这支视频只有荷兰语自动字幕且基本是杂音，无法用字幕核对——本站歌词、和弦与结构全部按她 Crowd Favorites 官方谱核对（谱上有完整歌词与和弦），视频只用于确认曲目与演奏形式。",
  yt:"https://www.youtube.com/watch?v=flKtJkBBsFc", ytTitle:"Proud Mary Ukulele Play-along // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
（前奏 riff：C C A | C C A | C C A G | F 连扫 6 下 | D D）

D                      D
Left a good job in the city
D                                   D
Workin' for the man every night and day
D                              D
And I never lost one minute of sleepin'
D                                        D
Worryin' 'bout the way things might have been
A                 A
Big wheel keep on turnin' 
Bm                 G
Proud Mary keep on burnin'
D       D       D       D
Rollin' rollin' rollin' on the river

D                          D
Cleaned a lot of plates in Memphis
D                                D
Pumped a lot of pain down in New Orleans
D                                    D
But I never saw the good side of the city
D                                     D
Till I hitched a ride on a river boat queen
（副歌重复）
（间奏 riff 同前奏）

D                       D
If you come down to the river
D                                     D
Bet you're gonna find some people who live
D                                     D
You don't have to worry if you got no money
D                                D
People on the river are happy to give
（副歌重复，最后 'Rollin' 段 ×2，riff 收尾停在 D）`},
{ id:"yellow", lang:"en", level:2, title:"Yellow", artist:"Coldplay",
  key:"C", meter:"4/4", rhythm:"4/4 拍。主歌每行：C 占 2 小节、G 1 小节、F 1 小节、回到 C 1 小节收尾；桥段 F、Am、G 每和弦 1 小节循环。和弦位置按视频内嵌和弦字幕（手动字幕带 [C] [G] 等标记）逐行核对；时长按字幕位置推定（时长按标准版结构，视频未逐拍核实）。", chords:["C", "G", "F", "Am", "Gm7"], strum:"D - DU - UDU（通用建议，见说明）", strumNote:"这支跟弹视频的手动字幕里内嵌了和弦标记（[C]、[G]、[F]…），本站和弦与换弦点按字幕逐行核对——这是视频本身给的谱面信息。扫弦字幕未讲解，本站给小岛扫弦 D - DU - UDU 作为通用建议（标注：非视频原教）。桥段 'Your skin and bones' 的 F–Am–G 循环和结尾 'look how they shine' 的反复都按字幕核对，结尾有一处 Gm7（字幕标在最后一个 shine 句）。",
  yt:"https://www.youtube.com/watch?v=DCV6M-E481s", ytTitle:"Yellow Ukulele Play-along // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
C                                          G
Look at the stars, look how they shine for you
F                                       C
And everything you do, yeah, it was all yellow
C                                G
I came along, I wrote a song for you
F                                            C
And all the things you do, and it was called Yellow
C                 G
So then I took my turn
F                                             C
Oh, what a thing to have done, and it was all yellow

F          Am            G
Your skin, oh yeah, your skin and bones
F      Am           G
Turn into something beautiful
F         Am         G
You know, you know I love you so
F                   C
You know I love you so

C                                  G
I swam across, I jumped across for you
F                                           C
Oh, what a thing to do, 'cause you were all yellow
C                                G
I drew a line, I drew a line for you
F                                      C
Oh, what a thing to do, and it was all yellow

F          Am            G
Your skin, oh yeah, your skin and bones
F      Am           G
Turn into something beautiful
F         Am          G
You know, for you I'd bleed myself dry
F                        C
For you I'd bleed myself dry

C                                  G
It's true, look how they shine for you
C                       F                            C
Look how they shine for you, look how they shine for you
F
Look how they shine for you, look how they shine
Gm7                                                 F
Look how they shine for you, and all the things you do`},
{ id:"your-song", lang:"en", level:2, title:"Your Song", artist:"Elton John",
  key:"C", meter:"4/4", rhythm:"4/4 拍。主歌每行两个和弦各 1 小节；副歌 Am、Em、Am、Em、Am、Dm、G 依次各 1 小节，最后两行 C、G、F、C 各 1 小节。（时长按标准版结构，视频未逐拍核实）", chords:["C", "F", "G", "Em", "Am", "Dm"], strum:"D - DU - UDU（通用建议，见说明）", strumNote:"跟弹视频里 Cynthia Lin 的安排是：主歌用指弹（从简单指弹起步、逐渐加花），副歌转扫弦——视频唱段顺序（主歌 1→副歌→主歌 2→副歌）本站按字幕核对。扫弦段本站给小岛扫弦 D - DU - UDU 作为通用建议。和弦说明：她的免费谱（Gumroad）未能取得逐行内容，本站和弦是把原曲和声（Eb 调）整体移调到 C 调的通行编配（C–F–G–Em–Am–Dm），标注为改编/未核实；想弹她的原版谱可从视频说明的 Gumroad 链接下载。",
  yt:"https://www.youtube.com/watch?v=l3e4xZRysZ4", ytTitle:"Your Song Ukulele Play-along // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
C                       F
It's a little bit funny this feeling inside
Em                           G
I'm not one of those who can easily hide
C                       G
I don't have much money but boy if I did
C                         F             C
I'd buy a big house where we both could live
C                    F
If I was a sculptor, but then again, no
Em                              G
Or a man who makes potions in a traveling show
C                                 G
I know it's not much but it's the best I can do
C                      F              C
My gift is my song and this one's for you

Am               Em        Am           Em
And you can tell everybody this is your song
Am              Em         Dm            G
It may be quite simple but now that it's done
C                      G
I hope you don't mind, I hope you don't mind 
F                  C
that I put down in words
C             G             F             C
How wonderful life is while you're in the world

C                 F
I sat on the roof and kicked off the moss
Em                        G
Well, a few of the verses well, they've got me quite cross
C                             G
But the sun's been quite kind while I wrote this song
C                             F              C
It's for people like you that keep it turned on
C                       F
So excuse me forgetting but these things I do
Em                                G
You see I've forgotten if they're green or they're blue
C                   G
Anyway the thing is what I really mean
C                           F         C
Yours are the sweetest eyes I've ever seen
（副歌重复）`},
{ id:"dont-dream-its-over", lang:"en", level:2, title:"Don't Dream It's Over", artist:"Crowded House",
  key:"C", meter:"4/4", rhythm:"4/4 拍。主歌每行两个和弦各 1 小节（C 与 Am 交替）；副歌 F、C 各 1 小节，最后 'they won't win' 前 Dm、G 各 1 小节。（时长按标准版结构，视频未逐拍核实）", chords:["C", "Am", "F", "G", "Dm"], strum:"D - DU - UDU（通用建议，见说明）", strumNote:"跟弹视频的字幕只有歌词、没有和弦信息，她的和弦谱是视频说明里链接的外部文件，未能逐行取得。本站和弦按通行 C 调编配（原曲 Eb 调移调：C–Am 主歌、F–C 副歌），标注为改编/未核实；歌词与段落顺序（主歌 1→副歌→主歌 2→副歌）按视频字幕核对。扫弦给小岛扫弦 D - DU - UDU 作为通用建议。",
  yt:"https://www.youtube.com/watch?v=b1LlkFY6WBE", ytTitle:"Don't Dream It's Over Ukulele Play-along // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
C                        Am
There is freedom within, there is freedom without
C                       Am
Try to catch the deluge in a paper cup
C                       Am
There's a battle ahead, many battles are lost
F                                                     G
But you'll never see the end of the road while you're traveling with me

F                 C
Hey now, hey now, don't dream it's over
F                 C
Hey now, hey now, when the world comes in
F                    C
They come, they come to build a wall between us
Dm      G          C
We know they won't win

C                      Am
Now I'm towing my car, there's a hole in the roof
C                             Am
My possessions are causing me suspicion but there's no proof
C                  Am
In the paper today tales of war and of waste
F                              G
But you turn right over to the T.V. page
（副歌重复）

C                     Am
Now I'm walking again to the beat of a drum
C                          Am
And I'm counting the steps to the door of your heart
C                  Am
Only shadows ahead barely clearing the roof
F                          G
Get to know the feeling of liberation and release
（副歌重复 ×2）`},
{ id:"both-sides-now", lang:"en", level:3, title:"Both Sides Now", artist:"Joni Mitchell",
  key:"G", meter:"4/4", rhythm:"4/4 拍。基本型是分小节：G 半小节 + Am 半小节凑一小节，接着 C 一小节——每句歌词就是 [G–Am] + C 两小节。副歌转接处 D 占 1 小节；'illusions I recall' 句是 C 半 + Bm 半、Am 半 + G 半。和弦位置按视频手动字幕内嵌的和弦标记逐行核对（字幕直接给出了她的谱面进行）。", chords:["G", "Am", "C", "D", "Bm", "Am7", "Dsus4"], strum:"D - DU - UDU（通用建议，见说明）", strumNote:"这支视频的手动字幕内嵌了她和弦谱的全部标记（[G - Am] 表示一小节里 G、Am 各半小节），本站和弦与换弦点按字幕逐行核对，是视频本身给的谱面。她的谱上副歌结尾标的是 D7sus4，本站用指法相近的 Dsus4（0230）替代并在此注明。扫弦字幕未讲解，给小岛扫弦 D - DU - UDU 作为通用建议；分小节处半小节只扫前半型 [d du]。三段歌词（clouds / love / life）+ 每段副歌都按字幕完整收录。",
  yt:"https://www.youtube.com/watch?v=JP7_MRlnyUM", ytTitle:"Both Sides Now Ukulele Play-along // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
（前奏：G Am C）

G                 Am             C
Rows and flows of angel hair and ice cream castles in the air
G                   Am          C
And feather canyons everywhere, I've looked at clouds that way
G                 Am                  C
But now they only block the sun, they rain and snow on everyone
G                Am              C                    D
So many things I would have done but clouds got in my way
G                          Am         C    D
I've looked at clouds from both sides now, 
G           Am       C         D
From up and down and still somehow
C           Bm        Am  G
It's clouds illusions I recall
Am                  Am7    Dsus4
I really don't know clouds at all

G                   Am                 C
Moons and Junes and Ferris wheels, the dizzy dancing way you feel
G              Am               C
As every fairy tale comes real, I've looked at love that way
G                  Am               C
But now it's just another show, you leave 'em laughing when you go
G                      Am             C                    D
And if you care, don't let them know, don't give yourself away
G                        Am         C    D
I've looked at love from both sides now, 
G             Am       C         D
From give and take and still somehow
C           Bm        Am  G
It's love's illusions I recall
Am                  Am7  Dsus4
I really don't know love at all

G                   Am                C
Tears and fears and feeling proud, to say "I love you" right out loud
G                      Am             C
Dreams and schemes and circus crowds, I've looked at life that way
G                       Am                   C
But now old friends are acting strange, they shake their heads, they say I've changed
G                    Am                 C               D
Something's lost but something's gained in living every day
G                        Am         C    D
I've looked at life from both sides now, 
G            Am       C         D
From win and lose and still somehow
C           Bm        Am  G
It's life's illusions I recall
Am                  Am7  Dsus4
I really don't know life at all
C           Bm        Am  G
It's life's illusions I recall
Am                  Am7  Dsus4
I really don't know life at all`},
{ id:"build-me-up-buttercup", lang:"en", level:2, title:"Build Me Up Buttercup", artist:"The Foundations",
  key:"C", meter:"4/4", rhythm:"4/4 拍。副歌每行两个和弦各 1 小节（C 与 G 交替，'say you will' 句 F、G 各 1 小节）；主歌每行 C、F、G 轮换各 1 小节。（时长按标准版结构，视频未逐拍核实）", chords:["C", "G", "F", "Em", "G7"], strum:"D - DU - UDU（通用建议，见说明）", strumNote:"本站链接的是她的跟弹版（不是那支中级切音教学版）。跟弹视频的唱段顺序（副歌→主歌→副歌→副歌）按字幕核对；和弦她的免费谱（Gumroad）未能逐行取得，本站按通行 C 调编配（原曲 C 调：C–G 主副歌骨架、F 在 'say you will' 句），标注为改编/未核实。扫弦给小岛扫弦 D - DU - UDU 作为通用建议，这首速度快、保持手腕放松。",
  yt:"https://www.youtube.com/watch?v=AI6X1Onu5v4", ytTitle:"Build Me Up Buttercup Ukulele Play-along // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
C                       G
Why do you build me up, build me up, buttercup baby
C                    G
Just to let me down, let me down, and mess me around
C                      G
And then worst of all, worst of all, you never call baby
F                      G
When you say you will, say you will, but I love you still
C           Em
I need you, I need you, more than anyone, darling
F                             G
You know that I have from the start
C               G7                                     C
So build me up, build me up, buttercup, don't break my heart

C                                F                          G
I'll be over at ten, you told me time and again, but you're late
C                                     F                     G
I wait around and then, I went to the door, I can't take anymore
C                        F                     G
It's not you, you let me down again (hey, hey, hey!)
C                       F                               G
Baby, baby, try to find a little time and I'll make you happy
C                                F                 G
I'll be home, I'll be beside the phone waiting for you
C
Ooh, ooh, ooh
（副歌 ×2 收尾）`},
{ id:"happy-birthday", lang:"en", level:2, title:"Happy Birthday", artist:"传统生日歌",
  key:"F", meter:"3/4", rhythm:"3/4 拍（三拍子）。指弹版：一小节 3 拍，按 TAB 一音一音弹。下面弹唱版和弦：每行 F、C7 各占一小节（3 拍），第三行 F、Bb 各一小节，最后一行 Bb、F、C7、F 收尾。", chords:["F", "C7", "Bb"], strum:"指弹 TAB（弹唱版：D - D - 每小节）", strumNote:"这支视频是 Cynthia Lin 的 TAB 入门课：用 Happy Birthday 教读指弹谱（TAB 四条线从上到下是 A、E、C、G 弦，数字 = 品格，0 = 空弦）。本站把她课上逐音讲的旋律完整记下来了（F 调旋律：第一句在 C 弦 0-0-2-0 起）。她视频只教旋律指弹、不教和弦伴奏；下面的弹唱版和弦是同调（F 调）的标准编配，标注为本站补充。弹唱版扫弦：3/4 每小节 D - D -（第一拍重）。",
  yt:"https://www.youtube.com/watch?v=duLO5qUvpQc", ytTitle:"Happy Birthday Ukulele TAB Lesson // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
（指弹 TAB — 线从上到下：A / E / C / G 弦，数字 = 品格）

Happy birthday to you（第一句）
A | - - - - - -
E | - - - - 1 0
C | 0 0 2 0 - -
G | - - - - - -

Happy birthday to you（第二句）
A | - - - - - -
E | - - - - 3 1
C | 0 0 2 0 - -
G | - - - - - -

Happy birthday dear ___（第三句）
A | - - 3 0 - -
E | - - - - 1 0
C | 0 0 - - - 2
G | - - - - - -

Happy birthday to you（第四句）
A | 1 0 - - - -
E | - - 1 - 3 1
C | - - - - - -
G | - - - - - -

（弹唱版和弦 — F 调标准编配，非视频内容）
F                 C7
Happy birthday to you
C7                F
Happy birthday to you
F                   Bb
Happy birthday dear ___
F              C7 F
Happy birthday to you`},
{ id:"creep", lang:"en", level:2, title:"Creep", artist:"Radiohead",
  key:"G", meter:"4/4", rhythm:"4/4 拍。全曲 G、B、C、Cm 循环，每个和弦 1 小节；指弹副歌（首、末遍）与 Break 的 Cm 标 hold on 3：Cm 按到第 3 拍再收；扫弦副歌的 Cm 不停。和弦时长按 Cynthia Lin 官方谱（Crowd Favorites Songbook）。", chords:["G", "B", "C", "Cm"], strum:"d d D d（每和弦 4 下）", strumNote:"按 Cynthia Lin 的初学者弹唱版：她谱上给的下扫型 [d d D d]，每个和弦扫 4 下（一小节），第三下重。她的教学视频主推指弹版（指弹型 [1 - 2 - (34) - 2]，1=拇指、2=食指、(34)=中指无名指同拨），主歌指弹、第二段主歌起转扫弦——本站谱面用她的初学者扫弦版全曲统一，指弹版请看视频。B 是半横按和弦（食指同时压下面两弦 2 品），她视频里专门教了 G→B 的‘swivel’换法：手腕下转、食指躺平、再阶梯式放中指无名指。歌词与结构按官方谱 + 视频讲解核对。",
  yt:"https://www.youtube.com/watch?v=PycQDrIRLSU", ytTitle:"Creep Ukulele Tutorial // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
G                         B
When you were here before couldn't look you in the eye
C                      Cm
You look like an angel your skin makes me cry
G                        B
You float like a feather in a beautiful world
C                    Cm
I wish I was special you're so very special

G                B
But I'm a creep, I'm a weirdo 
C                              Cm
What the hell am I doing here? I don't belong here

G                        B
I don't care if it hurts I wanna have control
C                    Cm
I wanna perfect body I want a perfect soul
G                    B
I want you to notice when I'm not around
C                      Cm
You're so very special I wish I was special
（副歌重复）

G                        B                 C   Cm
She's running out again, she's running out, she runs runs runs
G        B    C        Cm
ruuuuuuu-uns, Ruuuuuuu-un

G                        B
Whatever makes you happy whatever you want
C                      Cm
You're so very special I wish I was special
（副歌重复，结尾 G 一下：I don't belong here）`},
{ id:"shallow", lang:"en", level:2, title:"Shallow", artist:"Lady Gaga & Bradley Cooper",
  key:"G", meter:"4/4", rhythm:"4/4 拍。主歌每行两个和弦各 1 小节（Em–D 起句、G–C 收句）；副歌 Em、D、G、D 轮换各 1 小节；'In the shallow' 段 Am、D 各 1 小节、Em 收尾。（时长按标准版结构，视频未逐拍核实）", chords:["Em", "D", "G", "C", "Am"], strum:"D - DU - UDU（通用建议，见说明）", strumNote:"本站用的是课堂跟弹版（classroom play-along，非那支 5 分钟指弹短视频）。跟弹字幕只有歌词、没有和弦信息，本站和弦按通行 G 调编配（Em–D–G–C 主歌骨架，与原曲和声一致），标注为改编/未核实；歌词与段落（男声主歌→I'm falling→女声主歌→I'm falling→副歌→shallow 段）按视频字幕核对。扫弦给小岛扫弦 D - DU - UDU 作为通用建议。",
  yt:"https://www.youtube.com/watch?v=BUIjKH7cq5c", ytTitle:"Shallow Ukulele Classroom Play-along // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
Em                 D
Tell me something, girl
G                     C
Are you happy in this modern world?
Em             D
Or do you need more?
G                              C
Is there something else you're searching for?
Em  D
I'm falling
G                                   C
In all the good times I find myself longing for change
G                      D
And in the bad times I fear myself

Em                 D
Tell me something, boy
G                             C
Aren't you tired of trying to fill that void?
Em             D
Or do you need more?
G                        C
Ain't it hard keeping it so hardcore?
Em  D
I'm falling
G                                   C
In all the good times I find myself longing for change
G                      D
And in the bad times I fear myself

Em                    D
I'm off the deep end, watch as I dive in
G                   D
I'll never meet the ground
Em                         D
Crash through the surface, where they can't hurt us
G                  D
We're far from the shallow now

Am                    D
In the sha-ha, sha-ha-low
Am                    D
In the sha-ha, sha-ha-low
Em                         D
We're far from the shallow now`},
{ id:"havana", lang:"en", level:2, title:"Havana", artist:"Camila Cabello",
  key:"Gm", meter:"4/4", rhythm:"4/4 拍。两小节一个循环：第一小节 Gm、Eb 各半小节，第二小节 D7 一整小节。和弦时长与切音型按 Cynthia Lin 官方谱（Crowd Favorites Songbook）的 counts 表（两小节的切音型完整写在谱上），视频里她也确认全曲只有这三个和弦循环。", chords:["Gm", "Eb", "D7"], strum:"d X U d U X U | U X U U X U（两小节型）", strumNote:"Cynthia Lin 官方谱给的切音型（两小节一循环）：第 1 小节 d X u d u X u（Gm 半小节 + Eb 半小节），第 2 小节 u X u u X u（D7 一整小节），X 是切音。视频里她先教单下扫版过副歌，再教这个切音型，并专门教了三个和弦的省力换法：Gm→Eb 只动中指过一品 + 无名指下移，Eb→D7 换全横按（食指压满 2 品、中指叠在上面加力）。新手先用每小节 D - D - 的下扫版练熟换和弦，再上切音型。歌词与结构按官方谱 + 视频讲解核对（她的谱到第二遍副歌结束，无原曲的说唱段）。",
  yt:"https://www.youtube.com/watch?v=cpBhDpQRuq4", ytTitle:"Havana Ukulele Tutorial // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
（前奏：Gm Eb | D7 两小节循环）

Gm Eb       D7
Ha-vana ooh na-na, half of my heart is in
Gm Eb       D7
Ha-vana ooh na-na, he took me back to East
Gm Eb       D7
At-lanta na-na-na, all of my heart is in
Gm Eb                                D7
Ha-vana, there's somethin' 'bout his manners, Havana

Gm                Eb                        D7
He didn't walk up with that "how you doin'" (when he came in the room)
Gm                             Eb            D7
He said there's a lot of girls I can do with (but I can't without you)
Gm                Eb          D7
I'm doin' forever in a minute (that summer night in June)
Gm               Eb              D7
And Papa says he got malo in him he got me feelin' like

Gm   Eb               D7
Ooh, ooh-ooh-ooh-ooh, ooh, I knew it when I met him
Gm          Eb               D7
I loved him when I left him, got me feelin' like
Gm   Eb               D7
Ooh, ooh-ooh-ooh-ooh, ooh, and then I had to tell him
Gm    Eb     D7
I had to go, oh na-na-na-na-na
（副歌重复一遍，最后一次副歌的结尾行改唱：）
Gm       Eb             D7             Gm
Ha-vana, my heart is in Havana, Havana ooh na na`},
{ id:"cant-take-my-eyes", lang:"en", level:3, title:"Can't Take My Eyes Off You", artist:"Frankie Valli",
  key:"C", meter:"4/4", rhythm:"4/4 拍。主歌每行两个和弦各 1 小节（最后一行 D7、Fm 各半小节凑一小节 + C 两小节）；副歌 Dm、G7、Cmaj7、Am 各 1 小节。和弦时长按 Cynthia Lin 官方谱（Crowd Favorites Songbook）。", chords:["C", "Cmaj7", "C7", "F", "Fm", "D7", "Dm", "G7", "Am"], strum:"D d D du - D d D du", strumNote:"Cynthia Lin 官方谱给三档右手：初学者 basic rock strum [D d D du - D d D du] 每和弦一遍（本站用这档）；进阶 extended rock strum；高级在第 2 拍加 pump-mute。9 个和弦但进行很顺：主歌是 C→Cmaj7→C7→F 的下行‘自豪’进行，Fm 是唯一的横按难点（食指压 G 弦 1 品）。歌词与结构（主歌 1→主歌 2→副歌→主歌 1→副歌尾段）按官方谱核对，跟弹视频唱段与谱一致（视频唱段字幕为节选）。",
  yt:"https://www.youtube.com/watch?v=fH4ZvU97NLE", ytTitle:"Can't Take My Eyes Off You Ukulele Play-along // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
C                                Cmaj7
You're just too good to be true, can't take my eyes off of you
C7                             F
You'd be like heaven to touch, I wanna hold you so much
Fm                            C
At long last love has arrived and I thank God I'm alive
D7              Fm               C
You're just too good to be true, can't take my eyes off of you

C                            Cmaj7
Pardon the way that I stare, there's nothin' else to compare
C7                               F
The sight of you leaves me weak, there are no words left to speak
Fm                           C
But if you feel like I feel, please let me know that it's real
D7             Fm               C                              C
You're just too good to be true, can't take my eyes off of you, I love you

Dm                    G7
I love you, baby, and if it's quite alright
Cmaj7                Am
I need you, baby, to warm the lonely night
Dm                G7                 Cmaj7
I love you, baby, trust in me when I say
Dm                    G7
Oh pretty baby, don't bring me down, I pray
Cmaj7                         Am
Oh pretty baby, now that I've found you, stay
Dm                   G7               Cmaj7  Am
And let me love you, let me love you, oh baby
（重复主歌 1 → 副歌；她谱上另有一段可选 Horn Break（Dm G7 Cmaj7 Am ×2）本站未收；尾段（Last Time）唱 And let me love you baby, let me love you, oh baby：Dm 连扫接 G7 两下，停在 Cmaj7）`},
{ id:"hey-jude", lang:"en", level:3, title:"Hey Jude", artist:"The Beatles",
  key:"G", meter:"4/4", rhythm:"4/4 拍。摇滚扫弦每和弦扫 2 遍（= 每和弦 1 小节）。主歌每行 G、D、D7、G 各 1 小节，转接行 C、G、D 各 1 小节 + G 收尾；Bridge 第 1 行：G7 1 小节、[C–G] 分小节、[Am–Am7] 分小节、D 1 小节、[G–Gmaj7] 分小节收尾；第 2 行 D、G 之后接 [G7–D] 与收尾 riff（D D6 D7 D7）。和弦时长按 Cynthia Lin 官方谱（Crowd Favorites Songbook，谱上注 rock strum, 2 per chord）。", chords:["G", "D", "D7", "C", "Gmaj7", "G7", "Am", "Am7", "D6", "F"], strum:"D (d) D du | D (d) D du（每和弦 2 遍）", strumNote:"Cynthia Lin 官方谱给的 rock strum：每小节 D (d) D du 两组、每个和弦扫 2 遍；进阶版 extended rock strum 是 D (d) D dU | ud dudu。本站谱面用她的完整版和弦（10 个，含 Bridge 的 Gmaj7、Am7 和 riff 里的 D6）；只想先弹主歌+副歌的话，主歌四和弦 G、D、D7、C 就能唱全。歌词与结构（四段主歌各带不同转接：V1→V2、V2→Bridge 1、V3→Bridge 2、V4→Coda→Outro）按官方谱完整收录。",
  yt:"https://www.youtube.com/watch?v=hKpLOiqu2sc", ytTitle:"Hey Jude Ukulele Play-along // Cynthia Lin", ytChannel:"Cynthia Lin Music",
  sheet:`
G               D            D7                  G
Hey Jude, don't make it bad, take a sad song and make it better
C                     G              D            G
Remember to let her into your heart, then you can start to make it better

G               D          D7               G
Hey Jude, don't be afraid, you were made to go out and get her
C                      G                D          G                     Gmaj7
The minute you let her under your skin, then you begin to make it better

G7                       C     G         Am       Am7             D     G         Gmaj7
And anytime you feel the pain, hey Jude, refrain, don't carry the world upon your shoulders
G7                            C    G            Am   Am7
For well you know that it's a fool who plays it cool 
          D           G
by making his world a little colder
G7       D         D
Da da da da da da, da da da
（riff：D D6 D7 D7 各单扫一下）

G               D            D7                  G
Hey Jude, don't let me down, you have found her, now go and get her
C                     G              D            G
Remember to let her into your heart, then you can start to make it better

G7                      C    G         Am     Am7                           D       G    Gmaj7
So let it out and let it in, hey Jude, begin, you're waiting for someone to perform with
G7                                C    G                Am  Am7
And don't you know that it's just you, hey Jude, you'll do, 
                 D       G
the movement you need is on your shoulders
G7       D         D
Da da da da da da, da da da
（riff：D D6 D7 D7 各单扫一下）

G               D            D7                  G
Hey Jude, don't make it bad, take a sad song and make it better
C                   G                D          G
Remember to let her under your skin, then you begin to make it better
G
Better, better, better, better, better, better, ow!

G         F            C            G
Na na na, na-na-na-na, na na na na, hey Jude
（Outro ×4）`}
];
