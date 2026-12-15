// 尤克里里入门弹唱 — 数据
// 和弦指法：4 位数字，顺序 G-C-E-A，数字 = 品格（0 = 空弦）
const CHORDS = {
  "C":"0003","Am":"2000","F":"2010","G":"0232","G7":"0212","Em":"0432",
  "Dm":"2210","C7":"0001","A":"2100","A7":"0100","D":"2220","D7":"2223","G6":"0202"
};

const SONGS = [
{ id:"xiaoxingxing", lang:"zh", level:1, title:"小星星", artist:"传统儿歌（Twinkle Twinkle Little Star）",
  key:"C", chords:["C","F","G7"], strum:"D  D  D  D", strumNote:"每小节 4 下向下扫，先慢后快；这是最适合练的第一首。",
  yt:"https://www.youtube.com/watch?v=_0Llo_UltUE", ytTitle:"EASY Twinkle Twinkle Little Star for Ukulele (Tutorial)", ytChannel:"Bernadette Teaches Music",
  sheet:`C        F        C
一闪一闪亮晶晶
F        C        G7       C
满天都是小星星
C        F        C
挂在天空放光明
F        C        G7       C
好像许多小眼睛` },

{ id:"sunshine", lang:"en", level:1, title:"You Are My Sunshine", artist:"Traditional（传统民谣）",
  key:"C", chords:["C","F","G"], strum:"D  D  U  U  D  U", strumNote:"视频原版扫弦：小岛扫弦 D-DU-UDU（口头数作 down down up up down up），重音落在第一个下扫和第一个上扫；90 BPM。跟不上时先全程下扫 D D D D 练熟再换。",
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
  key:"C", chords:["C","F","G"], strum:"D  D  D  D", strumNote:"雷鬼味：先全下扫，熟练后在反拍轻扫。原曲是 A 调，这里移成 C 调更好按。",
  yt:"https://www.youtube.com/watch?v=A0mJxQbXWAc", ytTitle:"Your first ukulele lesson - Three Little Birds", ytChannel:"Cynthia Lin",
  sheet:`C
Don't worry about a thing
F                                         C
'Cause every little thing gonna be all right
C
Singin' don't worry about a thing
F                                         C
'Cause every little thing gonna be all right` },

{ id:"love-me-do", lang:"en", level:1, title:"Love Me Do", artist:"The Beatles",
  key:"G", chords:["G","C","D"], strum:"D  D  D  D", strumNote:"慢速下扫，G 和 C 之间换和弦是主要练习点。视频是合集，Love Me Do 在 00:45。",
  yt:"https://www.youtube.com/watch?v=iI0DSBvIAjA", ytTitle:"4 Easy Beatles Songs for Ukulele (Older Beginner Lesson)", ytChannel:"Ukulele with Barry",
  sheet:`G           C
Love, love me do
G                C
You know I love you
G           C
I'll always be true
D                 G
So please, love me do` },

{ id:"riptide", lang:"en", level:1, title:"Riptide", artist:"Vance Joy",
  key:"C", chords:["Am","G","C"], strum:"D  D  U  D  U", strumNote:"Am（1 小节）→ G（1 小节）→ C（2 小节）循环到底。视频是合集，Riptide 在开头 0:00。",
  yt:"https://www.youtube.com/watch?v=vDt-HlPQblA", ytTitle:"PLAY TEN SONGS WITH JUST C, Am, F and G! (Riptide …)", ytChannel:"The Ukulele Teacher",
  sheet:`Am             G                C
Lady, running down to the riptide
Am               G                 C
Taken away to the dark side
Am             G                C
I wanna be your left hand man` },

{ id:"gaobai-qiqiu", lang:"zh", level:1, title:"告白气球", artist:"周杰伦",
  key:"C", chords:["C","Am","F","G"], strum:"D  D  U  U  D  U", strumNote:"原曲调很难，这里是移调到 C 调的入门版（和视频课一致）：C-Am-F-G 循环。",
  yt:"https://www.youtube.com/watch?v=ZOPKyOHtWC8", ytTitle:"Love Confession (告白氣球) - Jay Chou | Easy Ukulele Tabs Lesson - Strumming Uke", ytChannel:"YouTube（经 Chordify 课程页核对标题与视频 ID）",
  sheet:`C                  Am
亲爱的 爱上你 从那天起
F               G
甜蜜的很轻易
C                  Am
亲爱的 别任性 你的眼睛
F            G
在说我愿意` },

{ id:"yueliang", lang:"zh", level:2, title:"月亮代表我的心", artist:"邓丽君",
  key:"C", chords:["C","Em","F","G7"], strum:"D  D  D  D", strumNote:"慢歌：先全下扫，熟了换 D-du-du-D。视频是 TAB 指弹跟弹版，可以跟着看指法。",
  yt:"https://www.youtube.com/watch?v=PTImU6ucLN0", ytTitle:"月亮代表我的心 / 鄧麗君 The Moon Represents My Heart (Ukulele) [TAB]", ytChannel:"Rainy Day Studio",
  sheet:`C               Em
你问我爱你有多深
F               G7
我爱你有几分
C               Em
我的情也真 我的爱也真
F          G7         C
月亮代表我的心` },

{ id:"tianmimi", lang:"zh", level:2, title:"甜蜜蜜", artist:"邓丽君",
  key:"D", chords:["D","Em","A"], strum:"D  D  U  D  U", strumNote:"轻轻扫，别赶拍。视频是尤克里里课程片段里的演奏示范（非完整分步教程），主要看手型和节奏。",
  yt:"https://www.youtube.com/watch?v=fYHqgpWDfbc", ytTitle:"Tian Mi Mi 甜蜜蜜 – Daniel Purnomo, Online Ukulele Course Snippets", ytChannel:"Daniel Purnomo",
  sheet:`D
甜蜜蜜 你笑得甜蜜蜜
Em                     A
好像花儿开在春风里 开在春风里
D
在哪里 在哪里见过你
Em                    A           D
你的笑容这样熟悉 我一时想不起` },

{ id:"xiaoxingyun", lang:"zh", level:2, title:"小幸运", artist:"田馥甄（Hebe）",
  key:"C", chords:["C","G","Am","F"], strum:"D  DU  UDU", strumNote:"简化版只用 C-G-Am-F 循环（原曲和弦更多）。暂未找到核实过的 YouTube 尤克里里教程，先照谱练。",
  yt:"", ytTitle:"", ytChannel:"",
  sheet:`C                     G
原来你是我最想留住的幸运
Am                    F
原来我们和爱情曾经靠得那么近
C                     G
那为我对抗世界的决定
Am                     F
那陪我淋的雨 一幕幕都是你` },

{ id:"tonghua", lang:"zh", level:2, title:"童话", artist:"光良",
  key:"C", chords:["C","Am","F","G"], strum:"D  D  D  D", strumNote:"移调到 C 调的简化版，慢速下扫或 4-3-2-1 分解都可以。暂未找到核实过的 YouTube 尤克里里教程，先照谱练。",
  yt:"", ytTitle:"", ytChannel:"",
  sheet:`C                    Am
我愿变成童话里 你爱的那个天使
F                     G
张开双手 变成翅膀守护你
C                    Am
你要相信 相信我们会像童话故事里
F               G           C
幸福和快乐是结局` },

{ id:"molihua", lang:"zh", level:2, title:"茉莉花", artist:"中国传统民歌",
  key:"C", chords:["C","F","G","Am"], strum:"D  D  D  D", strumNote:"视频课是指弹版（旋律为主）；弹唱时用慢速下扫伴唱即可。",
  yt:"https://www.youtube.com/watch?v=TQcZq071poQ", ytTitle:"Learn a Beautiful Chinese Folk Song on Ukulele || 'Jasmine Flower'", ytChannel:"Rock Class 101",
  sheet:`C                 F
好一朵美丽的茉莉花
C                 G
好一朵美丽的茉莉花
F                 C
芬芳美丽满枝桠
Am                G          C
又香又白人人夸` },

{ id:"im-yours", lang:"en", level:2, title:"I'm Yours", artist:"Jason Mraz",
  key:"C", chords:["C","G","Am","F"], strum:"D  DU  UDU", strumNote:"经典小岛扫弦（island strum），放松、带一点雷鬼律动。",
  yt:"https://www.youtube.com/watch?v=5l2ASKiFlF8", ytTitle:"I'm Yours - Jason Mraz - Easy Beginner Song Ukulele Tutorial", ytChannel:"TenThumbsPro",
  sheet:`C
Well open up your mind and see like me
G
Open up your plans and damn you're free
Am                       F
Look into your heart and you'll find love, love, love, love` },

{ id:"over-the-rainbow", lang:"en", level:2, title:"Somewhere Over the Rainbow", artist:"Israel Kamakawiwo'ole (IZ) 版",
  key:"C", chords:["C","Em","F","G","Am"], strum:"D  DU  UDU", strumNote:"IZ 式小岛扫弦。视频里还有只用 C / G6 / Am / F 的最简版，新手可以先看那个。",
  yt:"https://www.youtube.com/watch?v=bQNQ1qdg9zc", ytTitle:"Somewhere Over the Rainbow Iz Ukulele Tutorial Easiest Version", ytChannel:"JJ Milare",
  sheet:`C                Em
Somewhere over the rainbow
F                C
Way up high
F                 C
There's a land that I heard of
G                 Am        F
Once in a lullaby` },

{ id:"stand-by-me", lang:"en", level:2, title:"Stand By Me", artist:"Ben E. King",
  key:"C", chords:["C","Am","F","G7"], strum:"D  DU  UDU", strumNote:"全曲就是 C-Am-F-G7 一个循环，换和弦练熟就能整首弹完。",
  yt:"https://www.youtube.com/watch?v=prkKoD0tR8A", ytTitle:"Ben E. King - Stand By Me - Ukulele Tutorial - Easy Chords And Picking Pattern", ytChannel:"Ukulele Cheats",
  sheet:`C
When the night has come
Am
And the land is dark
F                 G7               C
And the moon is the only light we'll see` },

{ id:"let-it-be", lang:"en", level:2, title:"Let It Be", artist:"The Beatles",
  key:"C", chords:["C","G","Am","F"], strum:"D  D  D  D", strumNote:"慢速民谣：每小节一个和弦，先全下扫，熟练后 D-DU-D-DU。",
  yt:"https://www.youtube.com/watch?v=3AwjHl18FYM", ytTitle:"Let it Be by The Beatles - easy Ukulele tutorial with CHORDS", ytChannel:"Kathryn Claire",
  sheet:`C                     G
When I find myself in times of trouble
Am                   F
Mother Mary comes to me
C                     G
Speaking words of wisdom
F           C
Let it be` },

{ id:"perfect", lang:"en", level:2, title:"Perfect", artist:"Ed Sheeran",
  key:"C", chords:["C","Am","F","G"], strum:"D  DU  DU  DU", strumNote:"慢歌，先单下扫找准换和弦位置，再加上下扫。视频用的是 C-Am-F-G 版本。",
  yt:"https://www.youtube.com/watch?v=aro5Iw4vxQM", ytTitle:"[Ed Sheeran] \"Perfect\" Ukulele Tutorial", ytChannel:"Rin Melo with Uke",
  sheet:`C
I found a love for me
Am                      F
Oh darling, just dive right in and follow my lead
C
Well, I found a girl
Am                     F          G
Beautiful and sweet` },

{ id:"la-bamba", lang:"en", level:2, title:"La Bamba / Twist and Shout", artist:"Ritchie Valens / The Beatles",
  key:"C", chords:["C","F","G7"], strum:"D  DU  UDU", strumNote:"两首歌同一个 C-F-G7 循环，学会一个等于会两个；难点是速度。视频是串烧教程，含这两首。",
  yt:"https://www.youtube.com/watch?v=9jtBM9guIcw", ytTitle:"MEDLEY - Twist & Shout / La Bamba - UKULELE PARTY tutorial", ytChannel:"Ukulele Coach",
  sheet:`C           F        G7
Para bailar La Bamba
C           F        G7
Para bailar La Bamba se necesita una poca de gracia

C           F        G7
Well, shake it up, baby, now (shake it up, baby)
C           F        G7
Twist and shout (twist and shout)` },

{ id:"count-on-me", lang:"en", level:3, title:"Count On Me", artist:"Bruno Mars",
  key:"C", chords:["C","Em","Am","G","F","Dm"], strum:"D  D  DUDU", strumNote:"和弦多一点（6 个），但都是简单和弦；视频是带和弦歌词的跟弹版。",
  yt:"https://www.youtube.com/watch?v=ypMLrN_sBww", ytTitle:"COUNT ON ME - Bruno Mars (Ukulele Play Along with Chords and Lyrics)", ytChannel:"Ricky Somborn",
  sheet:`C                      Em
If you ever find yourself stuck in the middle of the sea
Am                   G                F
I'll sail the world to find you
C
You can count on me like one, two, three
G
I'll be there` },

{ id:"cant-help-falling", lang:"en", level:3, title:"Can't Help Falling In Love", artist:"Elvis Presley",
  key:"C", chords:["C","Em","A7","Am","F","G"], strum:"D  D  U  D  U", strumNote:"3 拍子感觉，轻轻摇摆着扫。这是简化版（原版教程还有 B7，先跳过）。",
  yt:"https://www.youtube.com/watch?v=qnbfYtYeHyI", ytTitle:"How to play CAN'T HELP FALLING IN LOVE by Elvis Presley on UKULELE?", ytChannel:"Consordini",
  sheet:`C           Em          A7
Wise men say only fools rush in
F           G           C
But I can't help falling in love with you
C           Em           A7
Shall I stay? Would it be a sin
F           G           C
If I can't help falling in love with you` },

{ id:"hallelujah", lang:"en", level:3, title:"Hallelujah", artist:"Leonard Cohen",
  key:"C", chords:["C","Am","F","G","Em"], strum:"D  DU  UDU", strumNote:"6/8 拍：慢慢数 1-2-3 4-5-6。视频教 4 种扫弦/指弹型，从最简单的开始。",
  yt:"https://www.youtube.com/watch?v=MDVmUR2CV84", ytTitle:"Hallelujah Ukulele Tutorial | 4 Beautiful Strumming & Fingerpicking Patterns", ytChannel:"Lara Markowitz",
  sheet:`C                  Am
I heard there was a secret chord
C                     Am
That David played and it pleased the Lord
F                     G                  C         G
But you don't really care for music, do you?
F                  Am
Hallelujah, Hallelujah
F                  C          G        C
Hallelujah, Hallelujah` },

{ id:"hey-soul-sister", lang:"en", level:3, title:"Hey, Soul Sister（加分曲）", artist:"Train",
  key:"C", chords:["C","G","Am","F"], strum:"D  DUDUDU", strumNote:"和弦本身简单，但原速快、扫弦密；夹上变调夹 4 品按 C 调指法弹（视频同款）。",
  capo:"4 品", yt:"https://www.youtube.com/watch?v=vhE10Z0D2lU", ytTitle:"Hey, Soul Sister - Train | EASY UKULELE TUTORIAL", ytChannel:"Elise Ecklund",
  sheet:`C                  G
Hey soul sister
Am                 F                G
Ain't that Mr. Mister on the radio, stereo
C                  G
The way you move ain't fair, you know` }
];
