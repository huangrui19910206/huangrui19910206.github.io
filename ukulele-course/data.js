// 尤克里里入门弹唱 — 数据
// 和弦指法：4 位数字，顺序 G-C-E-A，数字 = 品格（0 = 空弦）
const CHORDS = {
  "C":"0003","Am":"2000","F":"2010","G":"0232","G7":"0212","Em":"0432",
  "Dm":"2210","C7":"0001","A":"2100","A7":"0100","D":"2220","D7":"2223","G6":"0202",
  "Gm":"0231","Edim":"0101","B7":"2322","Em7":"0202","Dm7":"2213",
 "Cm":"0333","Bb":"3211","Bbm":"3111","F7":"2310","E7":"1402","D+":"3211","Gm7":"0211"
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
Tonight` },

{ id:"lava", lang:"en", level:1, tag:"hawaii", rank:1, note:"本组第 1 首：3 个和弦的火山情歌，唱到 'I lava you' 就是告白 — 日落海边唱给她听", title:"Lava（I Lava You）", artist:"Kuana Torres Kahele · 皮克斯短片《Lava》主题曲",
  key:"C", chords:["C","G7","F"], strum:"D D U U D U", strumNote:"视频原版：小岛扫弦，每和弦弹 2 遍小岛扫弦，谱里换和弦的位置已对齐到歌词正上方，看和弦落在哪个词上就在那里换。歌词与和弦已按 Cynthia Lin 这支教学视频逐行核对：视频字幕 + 视频说明里她自己贴的完整歌词和弦表，两边一致（全曲核实）。",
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

F               C
I have a dream, I hope will come true
G7                        C
That you're here with me, and I'm here with you
F                                  C
I wish that the earth, sea and the sky up above-a
F    G7                 C
Will send me someone to lava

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

F               C
I have a dream, I hope will come true
G7                            C
That you'll grow old with me, and I'll grow old with you
F                                  C
I wish that the earth, sea and the sky up above-a
F    G7                 C
Will send me someone to lava`},

{ id:"pearly-shells", lang:"en", level:1, tag:"hawaii", rank:2, note:"歌词直白又甜 — 'my heart tells me that I love you'；和弦是本组最简单的之一，海边散步时唱", title:"Pearly Shells（Pupu Aʻo ʻEwa）", artist:"夏威夷标准曲（Don Ho / Burl Ives）",
  key:"G", chords:["G6","C","D7","A7"], strum:"D DU UDU（建议，见说明）", strumNote:"和弦与结构按 Jason 的 G 调教学视频（只用 G6、C、D7、A7，G6 也可按普通 G）。视频没有报扫弦型，上面的小岛扫弦是本站建议、不是视频教的。歌词未核实：视频里唱段的字幕损坏严重，英文歌词用公开发行的标准版本；夏威夷语段落来自公开 club 谱，这支视频里没有教这一段 — 想唱夏威夷语段落时请注意这一点。",
  yt:"https://www.youtube.com/watch?v=dkFIMPAFt1A", ytTitle:"Pearly Shells — Monte Vista Songbook Level 1 Play-Along",
  sheet:`
A7 D7 G6

G6
Pearly shells, from the ocean
C D7
Shining in the sun, covering the shore
G6 C
When I see them, my heart tells me that I love you
G6 D7 G6
More than all those little pearly shells

D7
For every grain of sand upon the beach
G6
I've got a kiss for you
D7
And I've got more left over for each star
A7 D7
That twinkles in the blue
（重复）

G6
Pupu aʻo ʻEwa
C D7
I ka nuku na kanaka
G6 C
E lawe mai a e ʻike
G6 D7 G6
I ka mea hou o ka ʻāina
G6
He ʻāina ua kaulana
C D7
Mai nā kupuna mai
G6 C
ʻĀlahele Pūʻuloa
G6 D7 G6
He ala hele no Kaʻahupāhau

G6 D7 G6
More than all those little pearly shells`},

{ id:"island-style", lang:"en", level:1, tag:"hawaii", rank:3, note:"本组最容易上手 — 只有 3 个和弦；傍晚在沙滩边 jam 的松弛感，不是情歌但气氛满分", title:"Island Style", artist:"John Cruz",
  key:"C", chords:["C","F","G7"], strum:"D DU UDU（小岛扫弦）", strumNote:"视频原版（Cynthia Lin 课堂跟弹）：小岛扫弦每和弦 1 遍，半小节换和弦时弹 [d du – d du]。歌词按她官方和弦谱核对（视频说明里有免费谱链接，歌词全印在谱上）；视频字幕对唱段只对到片段，所以歌词的依据是老师自己的谱，不是逐句字幕。这首全英文（带一点夏威夷 pidgin），唯一的夏威夷词是 Kanikapila（即兴弹唱聚会）。",
  yt:"https://www.youtube.com/watch?v=6qsSi0RkxF8", ytTitle:"Island Style // Cynthia Lin Ukulele Class Play-Along", ytChannel:"Cynthia Lin Music",
  sheet:`
C G7 C C

F C
On the island, we do it island style
C G7 C
From the mountain to the ocean, from the windward to the leeward side

C F C
Mama's in the kitchen cooking dinner real nice
C G7 C
Beef stew on the stove, lomi salmon with the ice
C F C
We eat and drink and we sing all day
C G7 C
Kanikapila in the old Hawaiian way


C F C
We go grandma's house on the weekend clean yard
C G7 C
If we no go, grandma gotta work hard
C F C
You know my grandma, she like the poi real sour
C G7 C
I love my grandma every minute, every hour

F C
On the island, we do it island style
C G7 C
From the mountain to the ocean, from the windward to the leeward side
C G7 C
From the mountain to the ocean, from the windward to the leeward side
（结尾 Tag：C/ G7/ C/）`},

{ id:"white-sandy-beach", lang:"en", level:2, tag:"hawaii", rank:4, note:"IZ 的梦境情歌 — '梦里牵手走在白色沙滩上'，就是为 Maui 的海边写的；指弹弹好了非常动人", title:"White Sandy Beach of Hawai'i", artist:"Israel Kamakawiwo'ole (IZ)",
  key:"G", chords:["G","C","Cm","D7"], strum:"指弹 1-2-3-4 ×2（每和弦）", strumNote:"视频原版是不是扫弦（Cynthia Lin 跟弹版）：每个和弦按 [1-2-3-4]×2 的指弹型走，慢速抒情。她这个 G 调版是给初学者移调过的（IZ 原唱是 F 调、有 Bb/Bbm 横按，这版避开了）。跟不上指弹时用小岛扫弦 D DU UDU 扫全曲也可以 — 那是本站的简化替代，不是视频教的。歌词全英文、已按视频跟弹逐行核对（这首歌本身没有夏威夷语段落）。新和弦只有 Cm（0333）。",
  yt:"https://www.youtube.com/watch?v=1xF4hMu8dEA", ytTitle:"White Sandy Beach of Hawai'i (Bruddah Iz) Ukulele Fingerpicking // Cynthia Lin Play-Along", ytChannel:"Cynthia Lin Music",
  sheet:`
G

G
I saw you in my dream, we were walking hand in hand
C Cm G D7
On a white sandy beach of Hawai'i
G
We were playing in the sun, we were having so much fun
C Cm G
On a white sandy beach of Hawai'i

D7
The sound of the ocean soothes my restless soul
D7
The sound of the ocean rocks me all night long

G
Those hot long summer days, lying there in the sun
C Cm G
On a white sandy beach of Hawai'i
（重复）

G
Last night in my dream, I saw your face again
C Cm G
We were there in the sun, on a white sandy beach of Hawai'i

G
On a white sandy beach of Hawai'i（反复，渐弱）
（最后再唱一次收尾）`},

{ id:"mele-kalikimaka", lang:"en", level:2, tag:"hawaii", rank:5, note:"圣诞正好在 Maui — 全组的气氛担当，欢快应景，适合两个人一起摇头晃脑地唱", title:"Mele Kalikimaka", artist:"Bing Crosby（夏威夷圣诞歌）",
  key:"C", chords:["C","G7","C7","F","A7","D"], strum:"d D d D（后拍扫弦）", strumNote:"视频原版（Cynthia Lin & Ben Ahn 跟弹）：后拍扫弦 d-D-d-D，每和弦 2 下、半小节换和弦时 1 下；也可以用 shuffle 小岛扫弦 ddu-udu。歌词已核对：视频说明里印了完整歌词 + 她免费《Beginner Holiday Songbook》里的同款带和弦歌词，两处一致。另一个教学版（One Music School）把谱里的 D 换成 Dm，其余相同。",
  yt:"https://www.youtube.com/watch?v=IR4PPfmHu3c", ytTitle:"Mele Kalikimaka - Fun, Easy Ukulele Play-Along! Cynthia Lin & Ben Ahn", ytChannel:"Cynthia Lin Music",
  sheet:`
C

C G7
Mele Kalikimaka is the thing to say
G7 C
On a bright Hawaiian Christmas day
C G7
That's the island greeting that we send to you
G7 C
From the land where palm trees sway

C7 F
Here we know that Christmas will be green and bright
A7 D G7
The sun will shine by day and all the stars at night

C A7 D G7 C
Mele Kalikimaka is Hawaii's way to say Merry Christmas to you

C A7 D G7
Mele Kalikimaka is Hawaii's way
D G7 D G7 C G7 C
...to say merry, very merry, merry Christmas to you`},

{ id:"hawaiian-roller-coaster", lang:"en", level:2, tag:"hawaii", rank:6, note:"《星际宝贝》的冲浪歌 — 一起玩一起嗨；难点只有 Bb 横按和夏威夷语的语速", title:"Hawaiian Roller Coaster Ride", artist:"Lilo & Stitch《星际宝贝》",
  key:"F", chords:["F","Bb","C"], strum:"D DU D（每小节，见说明）", strumNote:"视频原版（One Music School）：初学者先全程下扫；完整型是每小节 Down, down-up, down 重复，唱到 'Hawaiian roller coaster ride' 时停住按满 4 拍。约 96 BPM。全曲只有 F、Bb、C 三个和弦，Bb 是小横按（3211），是这首唯一的坎。歌词（夏威夷语 + 英语）已按跟弹字幕逐行核对，夏威夷语拼写用公开发行版校正了字幕的乱码。注意：视频教的是这个版本 — 电影里另有一段 Verse 2，视频没有唱。",
  yt:"https://www.youtube.com/watch?v=eU1jwBIWa1g", ytTitle:"Hawaiian Rollercoaster Ride - EASY Ukulele Tutorial with Play Along Chords", ytChannel:"One Music School",
  sheet:`
F
Aloha e, aloha e, 'ano 'ai ke aloha e
F
Aloha e, aloha e, a nu ay ki aloha e

F Bb
There's no place I'd rather be than on my surfboard out at sea
F Bb
Lingering in the ocean blue, and if I had one wish come true
C Bb F
I'd surf till the sun sets beyond the horizon

F
A wiki wiki mai lohi lohi, lawe mai i ko papa he'e nalu
C Bb F
Flyin' by on the Hawaiian roller coaster ride
F
A wiki wiki mai lohi lohi, lawe mai i ko papa he'e nalu
F
Pi'i na nalu la lahalaha, o ka moana hanupanupa
C
Lalala i kala hanahana, me ke kai ho'ene i ka pu'e one
Bb F
Helehele mai kakou e, Hawaiian roller coaster ride（按住 4 拍）
（重复）
（重复）

F Bb
Hang loose, hang ten, howzit, shake a shaka
F
No worry, no fear, ain't no biggie braddah
F Bb
Cuttin' in, cuttin' up, cuttin' back, cuttin' out
F
Frontside, backside, goofy footed, wipe out
C
Let's get jumpin', surf's up and pumpin'
Bb F
Coastin' with the motion of the ocean
F
Whirlpools swirling, twisting and turning
F
Hawaiian roller coaster ride
（重复）
（重复 ×2，F 收尾）`},

{ id:"blue-hawaii", lang:"en", level:3, tag:"hawaii", rank:7, note:"歌词最浪漫的一首 — 'dreams come true in blue Hawaii… with you'；9 个和弦，值得为她专门练", title:"Blue Hawai'i", artist:"Elvis Presley",
  key:"G", chords:["G","C","D","E7","A7","D7","Am","G7","F7","D+"], strum:"D D D D（慢扫，建议）", strumNote:"和弦与结构按 Uke Mullum（Stukulele）的教学：G 调、慢速抒情。视频没有教固定扫弦型，上面的慢速下扫是本站建议（未核实）。歌词按他自己网站上这支教学配套的 songsheet 核对（唱段字幕不完整，没法逐句对字幕）。难点：E7-A7-D7 的连续转位和弦、结尾 D+ 增和弦（3211），还有老师开场用的高把位 G — 谱面用的是他 songsheet 的开放把位版本，初学者照谱弹即可。",
  yt:"https://www.youtube.com/watch?v=QA58XJ4-Wcc", ytTitle:"Blue Hawaii // Ukulele Tutorial", ytChannel:"Uke Mullum",
  sheet:`
G

G C G
Night and you and blue Hawaii
E7 A7 D7
The night is heavenly, and you are heaven to me
G Am D7

G C G
Lovely you and blue Hawaii
E7 A7 D7
With all this loveliness, there should be love
G C G G7

C G
Come with me while the moon is on the sea
A7 D D7 D+
The night is young and so are we, so are we

G C G
Dreams come true in blue Hawaii
E7 A7 D7
And mine could all come true, this magic night of nights with you
G C G`},

{ id:"tiny-bubbles", lang:"en", level:3, tag:"hawaii", rank:8, note:"举杯小酌的 toast 歌 — 'here's a toast to you and me'，晚餐后小酌时唱最对味；F 调有横按", title:"Tiny Bubbles", artist:"Don Ho",
  key:"F", chords:["F","C7","F7","Bb","Bbm","G7"], strum:"只扫第 2、4 拍（见说明）", strumNote:"歌词已按主视频（Rex 的 Tulsa Ukulele Club 跟弹）逐行核对 — 这是本组少数唱段字幕完整的视频，全曲 Verse→Bridge 1→Verse→Bridge 2→Verse 都对上了。和弦：视频原版用 F、C、Bb、G、Bbm，本站谱面用 club 常用版把部分和弦换成 C7 / F7 / G7（更好唱、进行等价），Bb 和 Bbm 仍是横按。扫弦：主视频没报节奏型；'只扫第 2、4 拍'来自同曲简化版教学（Jeffrey Thomas，C 调），与原唱律动一致。原唱里那句夏威夷语 tag（Hua liʻi…）教学视频里没有唱，谱面未收。",
  yt:"https://www.youtube.com/watch?v=7uOBO4-qnsQ", ytTitle:"Tiny Bubbles, Play along, Tutorial, Lesson, Hawaiian, Ukulele",
  sheet:`
F C7
Tiny bubbles (tiny bubbles), in the wine (in the wine)
F
Make me happy (make me happy), make me feel fine (make me feel fine)
F F7 Bb Bbm
Tiny bubbles make me warm all over
F C7 F
With a feeling that I'm gonna love you till the end of time

Bb F
So here's to the golden moon, and here's to the silver sea
Bbm G7 C7
And mostly here's a toast to you and me
（重复）

Bb F
So here's to the ginger lei, I give to you today
Bbm G7 C7
And here's a kiss that will not fade away
（重复，F 收尾）`},

{ id:"ke-kali-nei-au", lang:"en", level:3, tag:"hawaii", rank:9, note:"真正的婚礼誓言歌 — 全组最浪漫的一首（'I will love you longer than forever'），也最难，留作压轴挑战", title:"Hawaiian Wedding Song（Ke Kali Nei Au）", artist:"Charles E. King 作曲 · Elvis Presley 唱红",
  key:"F", chords:["F","C7","F7","Bb","Am","Dm","G7","Gm7","C","G"], strum:"上下扫（视频开头示范）", strumNote:"这支跟弹视频字幕是关闭的，没法逐行对字幕 — 谱面的歌词与和弦来自视频说明里自带的章节索引（每一句歌词都标了时间和和弦），拼写照抄章节原文。它是本组最难的一首：F 调、10 个和弦，含 Bb、Gm7。原曲完整的夏威夷语全文（Ke Kali Nei Au）这支视频只唱了桥段的 3 句，想听全夏威夷语版可以找公开 club 谱，但本站没有核实过的版本，就不冒充了。",
  yt:"https://www.youtube.com/watch?v=hjq0ssCj5Gw", ytTitle:"Hawaiian Wedding Song duet in F with ukulele chords",
  sheet:`
G7 C F

F C7 F F7
This is the moment I've waited for
Bb F
I can hear my heart singing
F Am Dm G7 C7
Soon bells will be ringing
F G C7 F
This is the moment of sweet aloha
F Gm7
I will love you longer than forever
C7 F
Promise me that you will leave me never
F7 Bb
Here and now, dear
C F
All my love I vow, dear
F Gm7
Promise me that you will leave me never
C7 F
I will love you longer than forever

F7 Bb C F
Ua sila pa'a 'ia me 'oe
F Bb
Ko aloha makamae e ipo
C F
Ka'u ia e lei a'e nei la

F7 Bb
Now that we are one (my darling)
Gm7 C
Clouds won't hide the sun
F7 Bb
Blue skies of Hawai'i smile
C7 F
On this, our wedding day
F G
I do love you
C C7 F
With all my heart
F G
I do love you
C C7 F
With all my heart`},

{ id:"aloha-oe", lang:"haw", level:1, tag:"hawaii", rank:10, note:"夏威夷最经典的告别歌 — 它是送别不是情歌，留给旅程的最后一晚唱，刚刚好", title:"Aloha 'Oe", artist:"Queen Liliʻuokalani（夏威夷末代女王作曲）",
  key:"C", chords:["C","F","G7","C7"], strum:"D U D（down-up-down）", strumNote:"和弦（C、F、G7）、扫弦型（down-up-down，老师数 '1, 2-and, 3, 4-and'）和结构（主歌 1→副歌→主歌 2→副歌）都按主教学视频里老师逐句报的和弦核对过；Ukulele Underground 的版本副歌多一个 C7，可选。歌词未逐行核实：老师是唱夏威夷语的，但字幕只录到了他报和弦的声音、没录到唱词 — 谱面用的是这首歌公开发行的公共领域标准歌词（Liliʻuokalani 原词），拼写按官方版本。",
  yt:"https://www.youtube.com/watch?v=u_Cy6a3wEG0", ytTitle:"Aloha 'Oe - Ukulele Tutorial",
  sheet:`
C F C
Haʻaheo ka ua i nā pali
G7 C
Ke nihi aʻela i ka nahele
C F C
E hahai ana paha i ka liko
G7 C
Pua ʻāhihi lehua o uka

C F C
Aloha ʻoe, aloha ʻoe
G7 C
E ke onaona noho i ka lipo
C F C
One fond embrace, a hoʻi aʻe au
G7 C
Until we meet again

C F C
ʻO ka haliʻa aloha i hiki mai
G7 C
Ke hone aʻe nei i kuʻu manawa
C F C
ʻO ʻoe nō kaʻu ipo aloha
G7 C
A loko e hana nei
（重复）`}
];
