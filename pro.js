"use strict";

const TEMPLATES = [
  "꧁𓊈𒆜𝓟𝓻𝓸𒆜𓊉꧂ {name}",
  "꧁༺J꙰O꙰K꙰E꙰R꙰༻꧂ {name}",
  "꧁༒☬☠KING☠︎☬༒꧂ {name}",
  "꧁ঔৣ☬✞𝓓𝖔𝖓✞☬ঔৣ꧂ {name}",
  "꧁༺Sᴋ᭄Sᴀᴋɪʟᴮᵒˢˢ༻꧂ {name}",
  "ᴾᴿᴼRᴀɪʏᴀɴ᭄ᴮᴼˢˢ࿐ {name}",
  "◥꧁དℭ℟Åℤ¥༒₭ÏḼḼ℥℟ཌ꧂◤ {name}",
  "ᴾᴿᴼⓞ₦Ї₦ℑ₳࿐ {name}",
  "༄⁷⁸⁶ᵈ᭄तेरी❶मौत〲ᴹᵃᶠⁱᵃ࿐ {name}",
  "꧁༒Ƥяσ༒νєєяυ༒꧂ {name}",
  "▄︻┻═┳一 {name}",
  "Sᴋ᭄Sᴀʙɪʀᴮᴼˢˢ {name}",
  "๖ۣۣۜIeͥgeͣnͫĐ🐉෴ {name}",
  "༄ᶦᶰᵈ᭄✿ARMY࿐ {name}",
  "░B░O░S░S░ {name}",
  "༆ᶦᶰᵈ᭄पहाडी़㋡ᴺᴼᴼᴮ༆㉿⋆ {name}",
  "ᴾᴿᴼHELLBØY {name}",
  "█▬█ █ ▀█▀ {name}",
  "『ĐʀᴀɢᴏƝ』•ᴮᴬᴰʙᴏʏツ {name}",
  "◥꧁ད🔥源₭Ï𝓝ᏳՏ͛✌ᎮḼÅ𝔂源🔥ཌ꧂◤ {name}",
  "𝓑𝓻𝓸𝓴𝓮𝓷 𝓗𝓮𝓪𝓻𝓽♡ {name}",
  "ƬψƬ ☢ ༺Ƥяσ༻ {name}",
  "﷽ {name}",
  "⎝⎝✧GͥOͣDͫ✧⎠⎠⎝⎝✧GͥOͣDͫ✧⎠⎠ {name}",
  "༈࿑ཥཽ༩ཽ࿉ཽ࿑༈ {name}",
  "꧁༺༒αℓ૯×Ƥяσ༒༻꧂ {name}",
  "ᴘʀᴏ➳͜͡Fʊʑʑʏツ {name}",
  "ѦҞ᭄尺น℘αᴍᴮᵒˢˢ {name}",
  "乂ᴜɢɪﾂ࿐S H A K I L࿐乂 {name}",
  "•乂Vᴇɴᴏɴᴾʸ乂• {name}",
  "✵➜﴾ρяσﾒρℓαуєя𒈔 {name}",
  "๖ۣۜ𝓟𝓡𝜣►_◄𝜣𝓝𝓔 🔥 {name}",
  "꧁ᴬʳʳᵒʷ᭄卂ᐯ丨༒꧂ {name}",
  "▄︻̷̿┻̿═━一 {name}",
  "☪ＰＲＯ✧　ＴＲ⚔❁☪ {name}",
  "꧁⚡✇ㄗ尺口⪻⪼ㄒ口ㄗ⦅❶⦆⚡꧂ {name}",
  "Ƀ͢Ƀ㉺ ͜͡Fʊʑʑʏツ👻Ƀ͢Ƀ㉺ ͜͡Fʊʑʑʏツ👻 {name}",
  "꧁༒☬PRO☆•₣ℓα₥єֆ☬༒꧂ {name}",
  "ᎮᏒΘ | 妥源益₀₂ {name}",
  "℘ɾᴏ?乙єℜȭ盥〆 {name}",
  "꧁ʙᴋʙ꧂Sʜɪᴘᴜ❾❶ {name}",
  "༒ ᴾᴿᴼRᴀɪʏᴀɴ᭄ᴮᴼˢˢ࿐༒ {name}",
  "『ᴾᴿᴼ』• ︎༆Շєﻮคг࿐ {name}",
  "┌∩┐(◣_◢)┌∩┐ {name}",
  "𐂂 ꪋꪶꪇꪋꪜꫀꫝ {name}",
  "ⓣⓐⓔⓗⓨⓤⓝⓖ {name}",
  "〖ρяo〗ŜŇooкz {name}",
  "㊧ᴘʀᴏ➳₠᚜⌁࿎࿎ {name}",
  "ʜʏᴅʀᴀメⓃⒶⒼⓊⓁ࿐ {name}",
  "彡★☠ČHŪPĀLØ༒★彡 {name}",
  "ᴬˢˢᵃᵐ᭄乂ⓈⒶⓃⓉⓊ {name}",
  "Xx-DΞΛDSH0T-xX {name}",
  "꧁༺ⓟ ⓡ ⓞ lalit༻꧂ {name}",
  "╰‿╯𝓟𝓡𝜣╰‿╯ {name}",
  "〖Øδ〗 кཽ࿆♛๖ۣۜ͜͡ƇꙶℒⷣᎧⷨມ𑁬 {name}",
  "𒆜Ꭾrøvat࿐ʸᵀ {name}",
  "♏₡源爪螿♐㉿螿爪橱楤⎳ {name}",
  "B░D░B░O░S░S░ {name}",
  "☠Black Mamba☠ {name}",
  "ᴳᵒᵈNICᴋ᭄T͢͢͢øXⒾ©࿐ཽ༵ᴮᴼˢˢ {name}",
  "๖ۣۣۜPℜტ᚜௺ˣⁱʳꀘ𐌏ᚱꌗ꓄᚛ {name}",
  "☜ Pͥ ͣ ͫrͥ ͣ ͫo {name}",
  "戀•ᴮᴬᴰᏦᴇᴇᴍ࿐ {name}",
  "ᴾᴿᴼʍ૨༆♪нครรคหค࿐ {name}",
  "ᴾᴿᴼAdityaᴮᴼˢˢ࿐ {name}",
  "Sk᭄omBoos {name}",
  "〖ρяo〗ђʎяʍןʎ {name}",
  "ᎮᏒΘ | 妥源益₀₃ {name}",
  "꧁𒆜𝓟𝓻𝓸𒆜 𝓗ⓤⓃⓉ€℟ ꧂ {name}",
  "🐲TheͥBͣoͫss🐲 {name}",
  "๖ۣۜ𝓟𝓡𝜣►_◄𝜣A*D𝓔 🔥😎 {name}",
  "乂ᴜɢɪﾂ࿐S H A K I L࿐ {name}",
  "アԄ⊗ 😎 アสัアสัᴮᴿ {name}",
  "E N A K N O N T O N ☂ {name}",
  "๖ۣۣۜАℳì₦Ễ☪๖ۣۣۜDÕŬ₡Ế₦Ξᵐᵃʳᵒᶜ⚝ {name}",
  "『ĐʀᴀɢᴏƝ』•ᴮᴬᴰʙᴏʏツ乂ᴜɢɪﾂ࿐S H A K {name}",
  "⎝⎝✧GͥOͣDͫ✧⎠⎠ {name}",
  "ᴮᴼˢˢܔvιshаℓ࿐ {name}",
  "℘ɾᴏ? ᴀʟᴇᴊᴏᴀɢᴀʀ {name}",
  "۞ᴳᵒᵈϑȼα͢ℜʸ๛ {name}",
  "℘ɾᴏ? ៜкᥙᩛᎠꪱ͛vᥱⲅ🔥 {name}",
  "ᴾᴿᴼⓞதளபதி₦Ї₦ℑ₳࿐ {name}",
  "☠𓊈𝓟𝓻𝓸 {name}",
  "ᴾᴿᴼJrocks {name}",
  "༄Sɪ᭄ShoFiQuL࿐ {name}",
  "๛𒁂🅙🅞🅚🅔🅡𓅂 {name}",
  "꧁ᴾᴿᴼ░B░O░S░S░ {name}",
  "ρяo?❂ᴹ̳ᴬ̳ᵀ̳ᴬ̳♚ {name}",
  "☆࿐ཽ༵༆महाकाल༆࿐ཽ༵☆ {name}",
  "Heяø༺รђŦ¥ŁŁŽΔ༻ᴳᵒᵈ {name}",
  "ͥ ͣ ͫ ꧁༺ƤℛØ༻꧂ {name}",
  "[ᴮ²ᴷ]ʙoʀɴᴋɪʟʟ {name}",
  "ᴮ²ᴷܔ〲ＤＩＢＹＡ█࿐ᴿᵉˢᵖᵉᶜᵗ {name}",
  "꧁༺Bᴋ᭄Sᴀᴋɪʟᴮᵒˢˢ༻꧂ {name}",
  "༄ᶦᶰᵈ᭄Hᴜɴᴛᴇʀ࿐ {name}",
  "×͜×ㅤ𝙰𝙻𝙾𝙽𝙴ㅤ𝙱𝙾𝚈 {name}",
  "𒆜Sαℝfαℝαz𒆜 {name}"
];

// Map standard letters to stylish unicode fonts
const FONTS = {
  "script": "𝒶𝒷𝒸𝒹𝑒𝒻𝑔𝒽𝒾𝒿𝓀𝓁𝓂𝓃𝑜𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏𝒜𝐵𝒞𝒟𝐸𝐹𝒢𝐻𝐼𝒥𝒦𝐿𝑀𝒩𝒪𝒫𝒬𝑅𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵",
  "scriptBold": "𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩",
  "fraktur": "𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷𝔄𝔅┋𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜┋",
  "frakturBold": "𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅",
  "doubleStruck": "𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ",
  "monospace": "𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉",
  "smallCaps": "ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ",
  "circles": "ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ",
  "squares": "🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉",
  "wide": "ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ",
  "bold": "𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭",
  "italic": "𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡",
  "boldItalic": "𝙖𝙗𝙘𝙙𝙚𝙛𝙜𝙝𝙞𝙟𝙠𝙡𝙢𝙣𝙤𝙥𝙦𝙧𝙨𝙩𝙪𝙫𝙬𝙭𝙮𝙯𝘼𝘽𝘾𝘿𝙀𝙁𝙂𝙃𝙄𝙅𝙆𝙇𝙈𝙉𝙊𝙋𝙌𝙍𝙎𝙏𝙐𝙑𝙒𝙓𝙔𝙕",
  "sansSerif": "𝖺𝖻𝖼𝖽𝖾𝖿𝗀𝗁𝗂𝗃𝗄𝗅𝗆𝗇𝗈𝗉𝗊𝗋𝗌𝗍𝗎𝗏𝗐𝗑𝗒𝗓𝖠𝖡𝖢𝖣𝖤𝖥𝖦𝖧𝖨𝖩𝖪𝖫𝖬𝖭𝖮𝖯𝖰𝖱𝖲𝖳𝖴𝖵𝖶𝖷𝖸𝖹",
  "sansBold": "𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭",
  "sansItalic": "𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡",
  "circledDark": "🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩",
  "squaredDark": "🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉",
  "inverted": "ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz∀ꓭƆᗡƎℲ⅁HIſʞ˥WNOԀΌᴚS⊥∩ΛMX⅄Z",
  "parenthesized": "⒜⒝⒞⒟⒠⒡⒢⒣⒤⒥⒦⒧⒨⒩⒪⒫⒬⒭⒮⒯⒰⒱⒲⒳⒴⒵🄐🄑🄒🄓🄔🄕🄖🄗🄘🄙🄚🄛🄜🄝🄞🄟🄠🄡🄢🄣🄤🄥🄦🄧🄨🄩",
  "superscript": "ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖᵠʳˢᵗᵘᵛʷˣʸᶻᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ",
  "subscript": "ₐbcdₑfgₕᵢⱼₖₗₘₙₒₚqᵣₛₜᵤᵥwₓyzₐBCDₑFGₕᵢⱼₖₗₘₙₒₚQᵣₛₜᵤᵥWₓYZ",
  "currency": "₳฿₵Đ€₣₲ⱧłJ₭Ⱡ₥₦Ø₱QⱤ₴₮ɄV₩ӾɎⱫ₳฿₵Đ€₣₲ⱧłJ₭Ⱡ₥₦Ø₱QⱤ₴₮ɄV₩ӾɎⱫ",
  "sorcery": "ค๒ƈɗﻉिﻭɦٱﻝซɭ๓กѻρ۹ɼรՇપ۷ฝซץչค๒ƈɗﻉिﻭɦٱﻝซɭ๓กѻρ۹ɼรՇપ۷ฝซץչ",
  "special": "αв¢∂єfgнιנкℓмησρqяѕтυνωχуzαв¢∂єfgнιנкℓмησρqяѕтυνωχуz",
  "medieval": "ค๒ς๔єŦﻮђเןкɭ๓ภ๏קợгรՇยשฬאץչค๒ς๔єŦﻮђเןкɭ๓ภ๏קợгรՇยשฬאץչ",
  "greek": "αвcδερgнιјκλμиορqяѕтυνωxчzΑΒCΔΕΡGНІЈΚΛΜΝΟΡQЯЅΤΥVШΧЧΖ",
  "symbols": "ꍏꌃꏳꂟꈼꄘꁅꁝꂑꀭꀗ꒒ꂵꁹꂦꉣꆰꋪꌚ꓅ꐇꏝꅐꇓꐞꁴꍏꌃꏳꂟꈼꄘꁅꁝꂑꀭꀗ꒒ꂵꁹꂦꉣꆰꋪꌚ꓅ꐇꏝꅐꇓꐞꁴ",
  "normal_strikethrough": "a̶b̶c̶d̶e̶f̶g̶h̶i̶j̶k̶l̶m̶n̶o̶p̶q̶r̶s̶t̶u̶v̶w̶x̶y̶z̶A̶B̶C̶D̶E̶F̶G̶H̶I̶J̶K̶L̶M̶N̶O̶P̶Q̶R̶S̶T̶U̶V̶W̶X̶Y̶Z̶",
  "script_strikethrough": "𝒶̶𝒷̶𝒸̶𝒹̶𝑒̶𝒻̶𝑔̶𝒽̶𝒾̶𝒿̶𝓀̶𝓁̶𝓂̶𝓃̶𝑜̶𝓅̶𝓆̶𝓇̶𝓈̶𝓉̶𝓊̶𝓋̶𝓌̶𝓍̶𝓎̶𝓏̶𝒜̶𝐵̶𝒞̶𝒟̶𝐸̶𝐹̶𝒢̶𝐻̶𝐼̶𝒥̶𝒦̶𝐿̶𝑀̶𝒩̶𝒪̶𝒫̶𝒬̶𝑅̶𝒮̶𝒯̶𝒰̶𝒱̶𝒲̶𝒳̶𝒴̶𝒵̶",
  "bold_strikethrough": "𝗮̶𝗯̶𝗰̶𝗱̶𝗲̶𝗳̶𝗴̶𝗵̶𝗶̶𝗷̶𝗸̶𝗹̶𝗺̶𝗻̶𝗼̶𝗽̶𝗾̶𝗿̶𝘀̶𝘁̶𝘂̶𝘃̶𝘄̶𝘅̶𝘆̶𝘇̶𝗔̶𝗕̶𝗖̶𝗗̶𝗘̶𝗙̶𝗚̶𝗛̶𝗜̶𝗝̶𝗞̶𝗟̶𝗠̶𝗡̶𝗢̶𝗣̶𝗤̶𝗥̶𝗦̶𝗧̶𝗨̶𝗩̶𝗪̶𝗫̶𝗬̶𝗭̶",
  "normal_underline": "a̲b̲c̲d̲e̲f̲g̲h̲i̲j̲k̲l̲m̲n̲o̲p̲q̲r̲s̲t̲u̲v̲w̲x̲y̲z̲A̲B̲C̲D̲E̲F̲G̲H̲I̲J̲K̲L̲M̲N̲O̲P̲Q̲R̲S̲T̲U̲V̲W̲X̲Y̲Z̲",
  "script_underline": "𝒶̲𝒷̲𝒸̲𝒹̲𝑒̲𝒻̲𝑔̲𝒽̲𝒾̲𝒿̲𝓀̲𝓁̲𝓂̲𝓃̲𝑜̲𝓅̲𝓆̲𝓇̲𝓈̲𝓉̲𝓊̲𝓋̲𝓌̲𝓍̲𝓎̲𝓏̲𝒜̲𝐵̲𝒞̲𝒟̲𝐸̲𝐹̲𝒢̲𝐻̲𝐼̲𝒥̲𝒦̲𝐿̲𝑀̲𝒩̲𝒪̲𝒫̲𝒬̲𝑅̲𝒮̲𝒯̲𝒰̲𝒱̲𝒲̲𝒳̲𝒴̲𝒵̲",
  "bold_underline": "𝗮̲𝗯̲𝗰̲𝗱̲𝗲̲𝗳̲𝗴̲𝗵̲𝗶̲𝗷̲𝗸̲𝗹̲𝗺̲𝗻̲𝗼̲𝗽̲𝗾̲𝗿̲𝘀̲𝘁̲𝘂̲𝘃̲𝘄̲𝘅̲𝘆̲𝘇̲𝗔̲𝗕̲𝗖̲𝗗̲𝗘̲𝗙̲𝗚̲𝗛̲𝗜̲𝗝̲𝗞̲𝗟̲𝗠̲𝗡̲𝗢̲𝗣̲𝗤̲𝗥̲𝗦̲𝗧̲𝗨̲𝗩̲𝗪̲𝗫̲𝗬̲𝗭̲",
  "normal_doubleUnderline": "a̳b̳c̳d̳e̳f̳g̳h̳i̳j̳k̳l̳m̳n̳o̳p̳q̳r̳s̳t̳u̳v̳w̳x̳y̳z̳A̳B̳C̳D̳E̳F̳G̳H̳I̳J̳K̳L̳M̳N̳O̳P̳Q̳R̳S̳T̳U̳V̳W̳X̳Y̳Z̳",
  "script_doubleUnderline": "𝒶̳𝒷̳𝒸̳𝒹̳𝑒̳𝒻̳𝑔̳𝒽̳𝒾̳𝒿̳𝓀̳𝓁̳𝓂̳𝓃̳𝑜̳𝓅̳𝓆̳𝓇̳𝓈̳𝓉̳𝓊̳𝓋̳𝓌̳𝓍̳𝓎̳𝓏̳𝒜̳𝐵̳𝒞̳𝒟̳𝐸̳𝐹̳𝒢̳𝐻̳𝐼̳𝒥̳𝒦̳𝐿̳𝑀̳𝒩̳𝒪̳𝒫̳𝒬̳𝑅̳𝒮̳𝒯̳𝒰̳𝒱̳𝒲̳𝒳̳𝒴̳𝒵̳",
  "bold_doubleUnderline": "𝗮̳𝗯̳𝗰̳𝗱̳𝗲̳𝗳̳𝗴̳𝗵̳𝗶̳𝗷̳𝗸̳𝗹̳𝗺̳𝗻̳𝗼̳𝗽̳𝗾̳𝗿̳𝘀̳𝘁̳𝘂̳𝘃̳𝘄̳𝘅̳𝘆̳𝘇̳𝗔̳𝗕̳𝗖̳𝗗̳𝗘̳𝗙̳𝗚̳𝗛̳𝗜̳𝗝̳𝗞̳𝗟̳𝗠̳𝗡̳𝗢̳𝗣̳𝗤̳𝗥̳𝗦̳𝗧̳𝗨̳𝗩̳𝗪̳𝗫̳𝗬̳𝗭̳",
  "normal_slash": "a̸b̸c̸d̸e̸f̸g̸h̸i̸j̸k̸l̸m̸n̸o̸p̸q̸r̸s̸t̸u̸v̸w̸x̸y̸z̸A̸B̸C̸D̸E̸F̸G̸H̸I̸J̸K̸L̸M̸N̸O̸P̸Q̸R̸S̸T̸U̸V̸W̸X̸Y̸Z̸",
  "script_slash": "𝒶̸𝒷̸𝒸̸𝒹̸𝑒̸𝒻̸𝑔̸𝒽̸𝒾̸𝒿̸𝓀̸𝓁̸𝓂̸𝓃̸𝑜̸𝓅̸𝓆̸𝓇̸𝓈̸𝓉̸𝓊̸𝓋̸𝓌̸𝓍̸𝓎̸𝓏̸𝒜̸𝐵̸𝒞̸𝒟̸𝐸̸𝐹̸𝒢̸𝐻̸𝐼̸𝒥̸𝒦̸𝐿̸𝑀̸𝒩̸𝒪̸𝒫̸𝒬̸𝑅̸𝒮̸𝒯̸𝒰̸𝒱̸𝒲̸𝒳̸𝒴̸𝒵̸",
  "bold_slash": "𝗮̸𝗯̸𝗰̸𝗱̸𝗲̸𝗳̸𝗴̸𝗵̸𝗶̸𝗷̸𝗸̸𝗹̸𝗺̸𝗻̸𝗼̸𝗽̸𝗾̸𝗿̸𝘀̸𝘁̸𝘂̸𝘃̸𝘄̸𝘅̸𝘆̸𝘇̸𝗔̸𝗕̸𝗖̸𝗗̸𝗘̸𝗙̸𝗚̸𝗛̸𝗜̸𝗝̸𝗞̸𝗟̸𝗠̸𝗡̸𝗢̸𝗣̸𝗤̸𝗥̸𝗦̸𝗧̸𝗨̸𝗩̸𝗪̸𝗫̸𝗬̸𝗭̸",
  "normal_tilde": "a̰b̰c̰d̰ḛf̰g̰h̰ḭj̰k̰l̰m̰n̰o̰p̰q̰r̰s̰t̰ṵv̰w̰x̰y̰z̰A̰B̰C̰D̰ḚF̰G̰H̰ḬJ̰K̰L̰M̰N̰O̰P̰Q̰R̰S̰T̰ṴV̰W̰X̰Y̰Z̰",
  "script_tilde": "𝒶̰𝒷̰𝒸̰𝒹̰𝑒̰𝒻̰𝑔̰𝒽̰𝒾̰𝒿̰𝓀̰𝓁̰𝓂̰𝓃̰𝑜̰𝓅̰𝓆̰𝓇̰𝓈̰𝓉̰𝓊̰𝓋̰𝓌̰𝓍̰𝓎̰𝓏̰𝒜̰𝐵̰𝒞̰𝒟̰𝐸̰𝐹̰𝒢̰𝐻̰𝐼̰𝒥̰𝒦̰𝐿̰𝑀̰𝒩̰𝒪̰𝒫̰𝒬̰𝑅̰𝒮̰𝒯̰𝒰̰𝒱̰𝒲̰𝒳̰𝒴̰𝒵̰",
  "bold_tilde": "𝗮̰𝗯̰𝗰̰𝗱̰𝗲̰𝗳̰𝗴̰𝗵̰𝗶̰𝗷̰𝗸̰𝗹̰𝗺̰𝗻̰𝗼̰𝗽̰𝗾̰𝗿̰𝘀̰𝘁̰𝘂̰𝘃̰𝘄̰𝘅̰𝘆̰𝘇̰𝗔̰𝗕̰𝗖̰𝗗̰𝗘̰𝗙̰𝗚̰𝗛̰𝗜̰𝗝̰𝗞̰𝗟̰𝗠̰𝗡̰𝗢̰𝗣̰𝗤̰𝗥̰𝗦̰𝗧̰𝗨̰𝗩̰𝗪̰𝗫̰𝗬̰𝗭̰",
  "normal_cross": "a̴b̴c̴d̴e̴f̴g̴h̴i̴j̴k̴l̴m̴n̴o̴p̴q̴r̴s̴t̴u̴v̴w̴x̴y̴z̴A̴B̴C̴D̴E̴F̴G̴H̴I̴J̴K̴L̴M̴N̴O̴P̴Q̴R̴S̴T̴U̴V̴W̴X̴Y̴Z̴",
  "script_cross": "𝒶̴𝒷̴𝒸̴𝒹̴𝑒̴𝒻̴𝑔̴𝒽̴𝒾̴𝒿̴𝓀̴𝓁̴𝓂̴𝓃̴𝑜̴𝓅̴𝓆̴𝓇̴𝓈̴𝓉̴𝓊̴𝓋̴𝓌̴𝓍̴𝓎̴𝓏̴𝒜̴𝐵̴𝒞̴𝒟̴𝐸̴𝐹̴𝒢̴𝐻̴𝐼̴𝒥̴𝒦̴𝐿̴𝑀̴𝒩̴𝒪̴𝒫̴𝒬̴𝑅̴𝒮̴𝒯̴𝒰̴𝒱̴𝒲̴𝒳̴𝒴̴𝒵̴",
  "bold_cross": "𝗮̴𝗯̴𝗰̴𝗱̴𝗲̴𝗳̴𝗴̴𝗵̴𝗶̴𝗷̴𝗸̴𝗹̴𝗺̴𝗻̴𝗼̴𝗽̴𝗾̴𝗿̴𝘀̴𝘁̴𝘂̴𝘃̴𝘄̴𝘅̴𝘆̴𝘇̴𝗔̴𝗕̴𝗖̴𝗗̴𝗘̴𝗙̴𝗚̴𝗛̴𝗜̴𝗝̴𝗞̴𝗟̴𝗠̴𝗡̴𝗢̴𝗣̴𝗤̴𝗥̴𝗦̴𝗧̴𝗨̴𝗩̴𝗪̴𝗫̴𝗬̴𝗭̴",
  "normal_arrowBelow": "a͔b͔c͔d͔e͔f͔g͔h͔i͔j͔k͔l͔m͔n͔o͔p͔q͔r͔s͔t͔u͔v͔w͔x͔y͔z͔A͔B͔C͔D͔E͔F͔G͔H͔I͔J͔K͔L͔M͔N͔O͔P͔Q͔R͔S͔T͔U͔V͔W͔X͔Y͔Z͔",
  "script_arrowBelow": "𝒶͔𝒷͔𝒸͔𝒹͔𝑒͔𝒻͔𝑔͔𝒽͔𝒾͔𝒿͔𝓀͔𝓁͔𝓂͔𝓃͔𝑜͔𝓅͔𝓆͔𝓇͔𝓈͔𝓉͔𝓊͔𝓋͔𝓌͔𝓍͔𝓎͔𝓏͔𝒜͔𝐵͔𝒞͔𝒟͔𝐸͔𝐹͔𝒢͔𝐻͔𝐼͔𝒥͔𝒦͔𝐿͔𝑀͔𝒩͔𝒪͔𝒫͔𝒬͔𝑅͔𝒮͔𝒯͔𝒰͔𝒱͔𝒲͔𝒳͔𝒴͔𝒵͔",
  "bold_arrowBelow": "𝗮͔𝗯͔𝗰͔𝗱͔𝗲͔𝗳͔𝗴͔𝗵͔𝗶͔𝗷͔𝗸͔𝗹͔𝗺͔𝗻͔𝗼͔𝗽͔𝗾͔𝗿͔𝘀͔𝘁͔𝘂͔𝘃͔𝘄͔𝘅͔𝘆͔𝘇͔𝗔͔𝗕͔𝗖͔𝗗͔𝗘͔𝗙͔𝗚͔𝗛͔𝗜͔𝗝͔𝗞͔𝗟͔𝗠͔𝗡͔𝗢͔𝗣͔𝗤͔𝗥͔𝗦͔𝗧͔𝗨͔𝗩͔𝗪͔𝗫͔𝗬͔𝗭͔",
  "normal_heartAbove": "a͒b͒c͒d͒e͒f͒g͒h͒i͒j͒k͒l͒m͒n͒o͒p͒q͒r͒s͒t͒u͒v͒w͒x͒y͒z͒A͒B͒C͒D͒E͒F͒G͒H͒I͒J͒K͒L͒M͒N͒O͒P͒Q͒R͒S͒T͒U͒V͒W͒X͒Y͒Z͒",
  "script_heartAbove": "𝒶͒𝒷͒𝒸͒𝒹͒𝑒͒𝒻͒𝑔͒𝒽͒𝒾͒𝒿͒𝓀͒𝓁͒𝓂͒𝓃͒𝑜͒𝓅͒𝓆͒𝓇͒𝓈͒𝓉͒𝓊͒𝓋͒𝓌͒𝓍͒𝓎͒𝓏͒𝒜͒𝐵͒𝒞͒𝒟͒𝐸͒𝐹͒𝒢͒𝐻͒𝐼͒𝒥͒𝒦͒𝐿͒𝑀͒𝒩͒𝒪͒𝒫͒𝒬͒𝑅͒𝒮͒𝒯͒𝒰͒𝒱͒𝒲͒𝒳͒𝒴͒𝒵͒",
  "bold_heartAbove": "𝗮͒𝗯͒𝗰͒𝗱͒𝗲͒𝗳͒𝗴͒𝗵͒𝗶͒𝗷͒𝗸͒𝗹͒𝗺͒𝗻͒𝗼͒𝗽͒𝗾͒𝗿͒𝘀͒𝘁͒𝘂͒𝘃͒𝘄͒𝘅͒𝘆͒𝘇͒𝗔͒𝗕͒𝗖͒𝗗͒𝗘͒𝗙͒𝗚͒𝗛͒𝗜͒𝗝͒𝗞͒𝗟͒𝗠͒𝗡͒𝗢͒𝗣͒𝗤͒𝗥͒𝗦͒𝗧͒𝗨͒𝗩͒𝗪͒𝗫͒𝗬͒𝗭͒",
  "normal_stars": "a͙b͙c͙d͙e͙f͙g͙h͙i͙j͙k͙l͙m͙n͙o͙p͙q͙r͙s͙t͙u͙v͙w͙x͙y͙z͙A͙B͙C͙D͙E͙F͙G͙H͙I͙J͙K͙L͙M͙N͙O͙P͙Q͙R͙S͙T͙U͙V͙W͙X͙Y͙Z͙",
  "script_stars": "𝒶͙𝒷͙𝒸͙𝒹͙𝑒͙𝒻͙𝑔͙𝒽͙𝒾͙𝒿͙𝓀͙𝓁͙𝓂͙𝓃͙𝑜͙𝓅͙𝓆͙𝓇͙𝓈͙𝓉͙𝓊͙𝓋͙𝓌͙𝓍͙𝓎͙𝓏͙𝒜͙𝐵͙𝒞͙𝒟͙𝐸͙𝐹͙𝒢͙𝐻͙𝐼͙𝒥͙𝒦͙𝐿͙𝑀͙𝒩͙𝒪͙𝒫͙𝒬͙𝑅͙𝒮͙𝒯͙𝒰͙𝒱͙𝒲͙𝒳͙𝒴͙𝒵͙",
  "bold_stars": "𝗮͙𝗯͙𝗰͙𝗱͙𝗲͙𝗳͙𝗴͙𝗵͙𝗶͙𝗷͙𝗸͙𝗹͙𝗺͙𝗻͙𝗼͙𝗽͙𝗾͙𝗿͙𝘀͙𝘁͙𝘂͙𝘃͙𝘄͙𝘅͙𝘆͙𝘇͙𝗔͙𝗕͙𝗖͙𝗗͙𝗘͙𝗙͙𝗚͙𝗛͙𝗜͙𝗝͙𝗞͙𝗟͙𝗠͙𝗡͙𝗢͙𝗣͙𝗤͙𝗥͙𝗦͙𝗧͙𝗨͙𝗩͙𝗪͙𝗫͙𝗬͙𝗭͙",
  "aesthetic": "ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ",
  "wavy": "ค๒ς๔єŦﻮђเןкɭ๓ภ๏קợгรՇยשฬאץչค๒ς๔єŦﻮђเןкɭ๓ภ๏קợгรՇยשฬאץչ",
  "hacker": "48cd3f6h1jklmn0pqr57uvwxyz48cd3f6h1jklmn0pqr57uvwxyz",
  "rus": "авсdэfghїjкlмиорqяsтцvшхчzАВСDЭFGHЇJКLМИОРQЯSТЦVШХЧZ",
  "cute": "αႦƈԃҽϝɠԋιʝƙʅɱɳσρϙɾʂƚυʋɯxყȥΑΒCΔΕΡGНІЈΚΛΜΝΟΡQЯЅΤΥVШΧЧΖ"
};

const STANDARD_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Helper to convert plain text into a stylish font
function applyFont(text, fontName) {
  if (!FONTS[fontName]) return text;
  const targetChars = FONTS[fontName];
  let result = "";
  for (let char of text) {
    const idx = STANDARD_CHARS.indexOf(char);
    if (idx !== -1 && idx < targetChars.length / 2) { 
       const targetArr = Array.from(targetChars);
       result += targetArr[idx] || char;
    } else {
      result += char;
    }
  }
  return result;
}

// Generate an array of font names
const fontNames = Object.keys(FONTS);

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("nameInput");
  const grid = document.getElementById("grid-main");
  const toastEl = document.getElementById("copyToast");
  const toast = new bootstrap.Toast(toastEl, { delay: 2000 });

  function generateNames(val) {
    // If input is empty, use 'name' as a placeholder
    const nameStr = val.trim() || "name";
    
    grid.innerHTML = "";
    
    TEMPLATES.forEach((template, index) => {
      // Create random likes count just for display aesthetics like the original
      const likes = Math.floor(Math.random() * 4000) + 100;
      
      // Select a font consistently based on the template index
      const fontName = fontNames[index % fontNames.length];
      const styledName = applyFont(nameStr, fontName);
      
      const resultStr = template.replace("{name}", styledName);
      
      const col = document.createElement("div");
      col.className = "col-12 col-md-6 position-relative";
      
      col.innerHTML = `
        <span class="likes"><span>${likes}</span></span>
        <div class="card-custom">
          <span class="output-text">${resultStr}</span>
          <button class="copy-btn" title="Copy to clipboard"><i class="bi bi-copy"></i></button>
        </div>
      `;
      
      const card = col.querySelector(".card-custom");
      const copyBtn = col.querySelector(".copy-btn");
      
      copyBtn.addEventListener("click", (e) => {
        // Copy to clipboard
        navigator.clipboard.writeText(resultStr).then(() => {
          // Visual feedback
          card.classList.add("copied");
          setTimeout(() => card.classList.remove("copied"), 800);
          
          // Show toast notification
          toast.show();
        }).catch(err => {
          console.error("Failed to copy: ", err);
        });
      });
      
      grid.appendChild(col);
    });
  }

  // Initial render with 'name' placeholder
  generateNames("");

  // Update on typing
  input.addEventListener("input", (e) => {
    generateNames(e.target.value);
  });
});
