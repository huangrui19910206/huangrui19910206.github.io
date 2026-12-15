// 尤克里里入门弹唱 — 数据
// 和弦指法：4 位数字，顺序 G-C-E-A，数字 = 品格（0 = 空弦）
const CHORDS = {
  "C":"0003","Am":"2000","F":"2010","G":"0232","G7":"0212","Em":"0432",
  "Dm":"2210","C7":"0001","A":"2100","A7":"0100","D":"2220","D7":"2223","G6":"0202",
  "Gm":"0231","Edim":"0101","B7":"2322","Em7":"0202","Dm7":"2213"
};

const SONGS = [
{ id:"xiaoxingxing", lang:"zh", level:1, title:"小星星", artist:"传统儿歌（Twinkle Twinkle Little Star）",
  key:"C", chords:["C","F","G7"], strum:"D  D  D  D", strumNote:"每小节 4 下向下扫，先慢后快；这是最适合练的第一首。视频教的是英文版 Twinkle Twinkle（与 ABC song 同旋律），谱面用的是同旋律的中文歌词。",
  yt:"https://www.youtube.com/watch?v=_0Llo_UltUE", ytTitle:"EASY Twinkle Twinkle Little Star for Ukulele (Tutorial)", ytChannel:"Bernadette Teaches Music",
  sheet:`C        F        C
一闪一闪亮晶晶
F        C        G7       C
满天都是小星星
C        F        C        G7
挂在天空放光明
C        F        C        G7
好像许多小眼睛
C        F        C
一闪一闪亮晶晶
F        C        G7       C
满天都是小星星` },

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
  key:"C", chords:["C","F","G"], strum:"D  D  D  D", strumNote:"Cynthia Lin 官方编配就是 C 调（C/F/G）：每和弦 4 下全下扫，视频 12:24 起逐句走歌、22:22 起完整下扫跟弹；熟练后换视频 24:54 教的雷鬼反拍扫弦再弹一遍全曲。",
  yt:"https://www.youtube.com/watch?v=A0mJxQbXWAc", ytTitle:"Your first ukulele lesson - Three Little Birds", ytChannel:"Cynthia Lin",
  sheet:`【Chorus】
C                C
Don't worry about a thing
F                                         C
'Cause every little thing gonna be all right
C                C
Singin' don't worry about a thing
F                                         C
'Cause every little thing gonna be all right
【Verse】
C                G
Rise up this morning, smiled with the rising sun
C                F
Three little birds pitch by my doorstep
C                G
Singing sweet songs of melodies pure and true
F                                         C
Sayin' "this is my message to you"
【Chorus】（原曲结尾回唱一遍；视频两次跟弹都以 Verse 结尾、未回 Chorus）` },

{ id:"love-me-do", lang:"en", level:1, title:"Love Me Do", artist:"The Beatles",
  key:"G", chords:["G","C","D7"], strum:"D  D  U  D  D", strumNote:"视频原版扫弦：down-down-up-down-down（数 1、2-&、3、4）。只用 G、C、D7 三个和弦；D7 用视频教的夏威夷 D7 按法（2020；站内和弦图 D7=2223 为标准 D7，可替代）。视频是合集，Love Me Do 在 00:45，桥段在该段后半，弹完桥段回到主歌。",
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
  key:"C", chords:["Am","G","C"], strum:"D  D  U  D  U", strumNote:"视频原版：主歌扫弦 D-DU-DU，Am 上弹 1 遍 → G 上 1 遍 → C 上 2 遍，循环 4 轮就是主歌；副歌和弦不变，但扫弦换小岛扫弦 D-DU-UDU。视频是合集，Riptide 在开头 0:00，该段（约 0:00–2:23）含主歌+副歌完整示范。",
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
  key:"C", chords:["C","Am","F","G"], strum:"D  D  U  U  D  U", strumNote:"【未核实】所链视频（ZOPKyOHtWC8）字幕已关闭（subtitles disabled），无法用字幕核对，本站这份谱没有对照该视频核实过。下面是移调到 C 调的入门节选版：只收副歌一段，C-Am-F-G 循环，歌词按正式发表版本填；扫弦 D-DU-UDU（谱面写作 D D U U D U）是通用练习建议，不是视频教的。找到带字幕的教程后再逐项核对。",
  yt:"https://www.youtube.com/watch?v=ZOPKyOHtWC8", ytTitle:"Love Confession (告白氣球) - Jay Chou | Easy Ukulele Tabs Lesson - Strumming Uke", ytChannel:"",
  sheet:`C                  Am
亲爱的 爱上你 从那天起
F               G
甜蜜的很轻易
C                  Am
亲爱的 别任性 你的眼睛
F            G
在说我愿意` },

{ id:"yueliang", lang:"zh", level:2, title:"月亮代表我的心", artist:"邓丽君",
  key:"C", chords:["C","Em","F","G7"], strum:"D  D  D  D", strumNote:"【改编说明】视频是 Ken Phang（Rainy Day Studio）编曲的指弹 TAB 独奏版：全程纯器乐、无演唱、不教和弦与扫弦，TAB 谱在 Musicnotes（视频简介有链接），视频编配为 F 调（调号为听辨所得，视频简介与字幕未标注）。下面这份是另行改编的 C 调弹唱简化版（C/Em/F/G7、慢速下扫即可）——调不同、弹法也不同（指弹独奏 vs 扫弦弹唱），不是视频里的编配。",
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
  key:"D", chords:["D","Em","A"], strum:"D  D  U  D  U", strumNote:"【改编说明，与所链视频不一致】所链视频是 Daniel Purnomo 的课程片段合集（含一段双吉他演奏），不是《甜蜜蜜》的分步教程：全片唯一能听清的教学片段只提到 Dm、Gm、C7 三个和弦，但没有说明那就是在教这首歌、也没提到调号，无法据此确认视频教的是 F 调版本。下面这份是通行的 D 调弹唱版（D/Em/A），歌词按正式发表的第一段填；扫弦 D-DU-DU 是伴唱练习建议，视频没有教扫弦。",
  yt:"https://www.youtube.com/watch?v=fYHqgpWDfbc", ytTitle:"Tian Mi Mi 甜蜜蜜 (Dayung Sampan) - Solo Duo Guitar Daniel Purnomo, Online Ukulele Course Snippets", ytChannel:"Daniel Purnomo",
  sheet:`D
甜蜜蜜 你笑得甜蜜蜜
Em                     A
好像花儿开在春风里 开在春风里
D
在哪里 在哪里见过你
Em                    A          D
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
  key:"C", chords:["C","F","G","Am"], strum:"D  D  D  D", strumNote:"视频课是高音 G（high G）独奏指弹版：三指法（拇指管 G、C 弦，食指 E 弦，中指 A 弦），第 1、3 拍用双音（double stop，两音齐弹）代替整和弦突出旋律，全曲 16 小节（旋律 A 1–8 小节 + 旋律 B 9–16 小节）。视频不教扫弦；弹唱时用慢速下扫伴唱即可。",
  yt:"https://www.youtube.com/watch?v=TQcZq071poQ", ytTitle:"Learn a Beautiful Chinese Folk Song on Ukulele || 'Jasmine Flower'", ytChannel:"Rock Class 101",
  sheet:`C                 F
好一朵美丽的茉莉花
C                 G
好一朵美丽的茉莉花
F                 C
芬芳美丽满枝桠
Am                G          C
又香又白人人夸
C                 G
让我来将你摘下
F                 C
送给别人家
Am                G          C
茉莉花呀 茉莉花` },

{ id:"im-yours", lang:"en", level:2, title:"I'm Yours", artist:"Jason Mraz",
  key:"C", chords:["C","G","Am","F","Edim"], strum:"D  U  D  U  D  U  D  U", strumNote:"视频是 C 调新手版（原曲 B 调，整体上移半音）：C（1 小节）→ G（1 小节）→ Am（1 小节）→ F（1 小节）循环到底，老师说这就是全曲的 99.9%。唯一例外：唱到 God-forsaken right to be loved 处换 Edim，按满一小节（数 1-2-3-4）再回循环。扫弦是连续的下上扫律动，跟不上先全下扫。",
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
  key:"C", chords:["C","G6","Am","F"], strum:"T  D  U", strumNote:"视频就是「最简版」本身：只用 C / G6 / Am / F 四个和弦、只用两根手指。扫弦只有三个动作：T（拍弦）- D（下扫）- U（上扫），循环。老师的替换规则：原谱里看到 Em、G、G7、E7 一律用 G6 代替，看到 Dm 用 F 代替。跟弹段唱了彩虹段 + Someday 桥段，并接 IZ 版 What a Wonderful World 的开头。",
  yt:"https://www.youtube.com/watch?v=bQNQ1qdg9zc", ytTitle:"Somewhere Over the Rainbow Iz Ukulele Tutorial Easiest Version", ytChannel:"JJ Milare",
  sheet:`C                G6
Somewhere over the rainbow
F                C
Way up high
F                 C
There's a land that I heard of
G6                Am        F
Once in a lullaby
C                G6
Somewhere over the rainbow
F                C
Bluebirds fly
F                 C
And the dreams that you dreamed of
G6                Am        F
Dreams really do come true
C
Someday I'll wish upon a star
G6                       Am       F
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
C                G6              Am       F
And I think to myself, what a wonderful world
C                G6
I see skies of blue and clouds of white
Am                    F
The colors of the rainbow so pretty in the sky
C                G6              Am       F
Are also on the faces of people going by
C                G6              Am       F
And I think to myself, what a wonderful world
（注：视频跟弹在这一段之后还有续段，谱面只收到这里，是节选）` },

{ id:"stand-by-me", lang:"en", level:2, title:"Stand By Me", artist:"Ben E. King",
  key:"C", chords:["C","Am","F","G"], strum:"D  D", strumNote:"视频教的不是小岛扫弦：每个和弦扫两下下扫，第一下在正拍、第二下在反拍，就这么重复到底。全曲只有一个进行：C（2 小节）→ Am（2 小节）→ F（1 小节）→ G（1 小节）→ C（2 小节），循环。视频后半还教了和弦之间的小拨弦（picking）过门，熟练后再加。",
  yt:"https://www.youtube.com/watch?v=prkKoD0tR8A", ytTitle:"Ben E. King - Stand By Me - Ukulele Tutorial - Easy Chords And Picking Pattern", ytChannel:"Ukulele Cheats",
  sheet:`【Verse 1】
C
When the night has come
Am
And the land is dark
F                 G               C
And the moon is the only light we'll see
C
No, I won't be afraid
Am
Oh, I won't be afraid
F                 G               C
Just as long as you stand, stand by me
【Chorus】
C
So darling, darling, stand by me
Am
Oh, stand by me
F                 G               C
Oh stand, stand by me, stand by me
【Verse 2】
C
If the sky that we look upon
Am
Should tumble and fall
F                 G               C
Or the mountains should crumble to the sea
C
I won't cry, I won't cry
Am
No, I won't shed a tear
F                 G               C
Just as long as you stand, stand by me
【Chorus】
C
So darling, darling, stand by me
Am
Oh, stand by me
F                 G               C
Oh stand, stand by me, stand by me` },

{ id:"let-it-be", lang:"en", level:2, title:"Let It Be", artist:"The Beatles",
  key:"C", chords:["C","G","Am","F"], strum:"D  D  D  D", strumNote:"视频字幕已关闭、简介未写扫弦，只确认四个和弦 C/G/Am/F 和 2:58 起的完整跟弹段。先全下扫慢练；跟弹段的实际扫法与歌词逐行未核实。",
  yt:"https://www.youtube.com/watch?v=3AwjHl18FYM", ytTitle:"Let it Be by The Beatles - easy Ukulele tutorial with CHORDS", ytChannel:"Kathryn Claire",
  sheet:`【Verse 1】
C                     G
When I find myself in times of trouble
Am                   F
Mother Mary comes to me
C                     G
Speaking words of wisdom
F           C
Let it be
C                     G
And in my hour of darkness
Am                   F
She is standing right in front of me
C                     G
Speaking words of wisdom
F           C
Let it be
【Chorus】
Am                    G
Let it be, let it be
F                     C
Let it be, let it be
C                     G
Whisper words of wisdom
F           C
Let it be
【Verse 2】
C                     G
And when the broken-hearted people
Am                   F
Living in the world agree
C                     G
There will be an answer
F           C
Let it be
C                     G
For though they may be parted
Am                   F
There is still a chance that they will see
C                     G
There will be an answer
F           C
Let it be
【Chorus】
Am                    G
Let it be, let it be
F                     C
Let it be, let it be
C                     G
There will be an answer
F           C
Let it be
【Verse 3】
C                     G
And when the night is cloudy
Am                   F
There is still a light that shines on me
C                     G
Shine on until tomorrow
F           C
Let it be
C                     G
I wake up to the sound of music
Am                   F
Mother Mary comes to me
C                     G
Speaking words of wisdom
F           C
Let it be
【Chorus】
Am                    G
Let it be, let it be
F                     C
Let it be, let it be
C                     G
Whisper words of wisdom
F           C
Let it be` },

{ id:"perfect", lang:"en", level:2, title:"Perfect", artist:"Ed Sheeran",
  key:"C", chords:["C","Am","F","G"], strum:"D  DU  DU  DU", strumNote:"慢歌，先单下扫找准换和弦位置，再加上下扫。视频用的是 C-Am-F-G 版本；视频口头示范的扫弦字幕较乱（约 2:18 起只听清 down-up 反复和放慢的 down-down-up…），站内 D DU DU DU 是通用慢歌扫法、未逐拍核实。",
  yt:"https://www.youtube.com/watch?v=aro5Iw4vxQM", ytTitle:"[Ed Sheeran] \"Perfect\" Ukulele Tutorial", ytChannel:"Rin Melo with Uke",
  sheet:`【Verse】
C
I found a love for me
Am                      F
Oh darling, just dive right in and follow my lead
C
Well, I found a girl
Am                     F          G
Beautiful and sweet
C                                   Am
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
  key:"C", chords:["C","F","G","G7"], strum:"D  U  D  U  D  U  D  U", strumNote:"视频其实是四首串烧（Gianna / Twist and Shout / La Bamba / Bandiera Gialla），这两首共用 C-F-G 循环：C 和 F 同占一小节，在第 4 拍的反拍换到 G、G 再占满一小节；连续快速上下扫，La Bamba 同一扫法只是更快。G7 只出现在两首之间的过渡（G 保持 3 小节后换 G7 推上去）。视频里的 D-DU-UDU 小岛扫弦是后面减速进 Bandiera Gialla 用的，不是这两首的扫法。",
  yt:"https://www.youtube.com/watch?v=9jtBM9guIcw", ytTitle:"MEDLEY - Twist & Shout / La Bamba - UKULELE PARTY tutorial", ytChannel:"Ukulele Coach",
  sheet:`【Twist and Shout】
C           F        G
Well, shake it up, baby, now (shake it up, baby)
C           F        G
Twist and shout (twist and shout)
（过渡：G 保持 3 小节 → G7，把声音推上去，再进 La Bamba）
【La Bamba】
C           F        G
Para bailar La Bamba
C           F        G
Para bailar La Bamba se necesita una poca de gracia
C           F        G
Una poca de gracia pa' mí, pa' ti
C           F        G
Ay arriba, y arriba
C           F        G
Ay arriba, y arriba, por ti seré, por ti seré, por ti seré
C           F        G
Yo no soy marinero
C           F        G
Yo no soy marinero, soy capitán, soy capitán, soy capitán` },

{ id:"count-on-me", lang:"en", level:3, title:"Count On Me", artist:"Bruno Mars",
  key:"C", chords:["C","Em","Am","G","F","Dm"], strum:"D  D  DUDU", strumNote:"和弦多一点（6 个），但都是简单和弦；视频是带和弦歌词的跟弹版，不教扫弦（简介里教程版还是 Coming Soon）——站内 D D DUDU 只是跟弹建议扫法，不是视频教的。",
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
F                      C                      Em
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
  key:"C", chords:["C","Em","Am","F","G","G7","B7","Em7","A7","Dm7"], strum:"D  D  U  D  U", strumNote:"3 拍子感觉，轻轻摇摆着扫。视频教的是完整版，含 Bridge 的 B7——B7 是全曲唯一要横按的和弦（2 品横按），先单独练熟 Em→B7 的转换；想先上手可以只弹 Verse 段落，熟了再加 Bridge。注意：视频简介列出的和弦共 11 个（含 E7），下面这份谱的 Bridge 用 Em7–A7–Dm7–G7、未用 E7，是略简化的版本。扫弦型视频字幕未口头说明，谱上的 D-DU-DU 是按 3 拍子给的练习建议，不是逐字核对视频得出的。",
  yt:"https://www.youtube.com/watch?v=qnbfYtYeHyI", ytTitle:"How to play CAN'T HELP FALLING IN LOVE by Elvis Presley on UKULELE?", ytChannel:"Consordini",
  sheet:`【Verse 1】
C           Em          Am         F           C          G
Wise men say only fools rush in
F           G           Am          F           C          G7         C
But I can't help falling in love with you
【Verse 2】
C           Em          Am         F           C          G
Shall I stay? Would it be a sin
F           G           Am          F           C          G7         C
If I can't help falling in love with you
【Bridge】
Em          B7          Em          B7
Like a river flows surely to the sea
Em          B7          Em7         A7          Dm7         G7
Darling, so it goes, some things are meant to be
【Verse 3】
C           Em          Am         F           C          G
Take my hand, take my whole life too
F           G           Am          F           C          G7         C
For I can't help falling in love with you
【Bridge】（同上）
【Verse 3】（同上）` },

{ id:"hallelujah", lang:"en", level:3, title:"Hallelujah", artist:"Leonard Cohen",
  key:"C", chords:["C","Am","F","G","Em"], strum:"D  ·  U  D  ·  ·", strumNote:"6/8 拍：每小节数 1-2-3 4-5-6。视频教 4 种型：先学型 1 扫弦（下扫在 1、上扫在 3、下扫在 4，每个和弦弹一遍这个型），后面 3 种是指弹型，熟了可以交替用。第 4 行例外：C 占 6 拍，F、G 各 3 拍；每段最后一行 Am 占 12 拍。",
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
  key:"C", chords:["C","G","Am","F"], strum:"D  DU  DU  DU", strumNote:"夹变调夹 4 品按 C 调指法弹（视频同款，和原曲同调）。主歌扫弦 D-DU-DU-DU、每个和弦弹两遍，第 2、4 行最后一个 F 只弹一遍、再接一个 G（同样一遍）；副歌换小岛扫弦 DDU-UDU。原速快，先慢练换和弦。本站谱只是节选：只收 Verse 1 的前半段 + Chorus；视频还教了 Verse 2、Verse 3 和 Outro（和弦进行同 Verse），想弹全曲照同一进行往下唱即可。",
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
Tonight` }
];
