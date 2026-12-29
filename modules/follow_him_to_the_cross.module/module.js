// Follow Him to the Cross: Holy Week timeline. Wrapped so its globals ($, EVENTS, ...)
// don't collide with jQuery or other theme scripts.
(function () {
"use strict";
const root = document.getElementById("fhtc");
if (!root) return;
const PALM_SRC = root.dataset.palmSrc || "";
// Solid, compact site nav over this page, the same way the "Header background color"
// module does it; HeaderV2 re-measures --jas-header-h on resize.
const siteHeader = document.getElementById("jas-header");
if (siteHeader) { siteHeader.classList.add("sticky-small"); window.dispatchEvent(new Event("resize")); }
const EVENTS = [
  {
    "id": "event-1",
    "eventNumber": "1",
    "date": 20,
    "time": "5:30 PM",
    "title": "Bethany Anointing",
    "wording": "In Bethany, Mary anoints Jesus' feet with costly perfume. Jesus explains that her act points to His burial.",
    "reference": "John 12:1–8 (cf. Matthew 26:6–13; Mark 14:3–9).",
    "setting": "Saturday late afternoon toward sunset (or early evening after sunset), six days before Passover.",
    "research": "Carson (on John 12:1–2) understands John's time marker \"six days before the Passover\" (John 12:1) as the Saturday before Palm Sunday under a Thursday-evening Passover chronology, noting that Jesus likely arrived in Bethany on Friday afternoon before the Sabbath began at sunset. In the home of Lazarus, Martha, and Mary (Köstenberger & Taylor [Early in the Week; Glossary, \"Mary\"]), Jesus is honored with a dinner (deipnon, John 12:2)—the main evening meal rather than a midday lunch. On this reconstruction, Carson (on John 12:1–2) concludes that the dinner probably occurred on the Sabbath, Saturday evening, near the close of the Sabbath, with the larger crowd of John 12:9–11 arriving after the Sabbath ended at sunset (5:54 PM). Under Jewish Sabbath law, food prepared on Friday before sunset could be served by Martha near the close of the Sabbath on Saturday late afternoon. Shifting from the Original Time of 12:00 PM to 5:30 PM aligns the text message with the evening setting of a deipnon and places Mary's anointing of Jesus's feet with a pound of costly pure nard (worth 300 denarii, nearly a year's wages) inside Carson's preferred late-Sabbath window, just before sunset and the post-Sabbath crowd gathering in Event 02.",
    "perspectives": "Two timing questions are discussed by commentators: (1) While Carson (on John 12:1–2) notes that deipnon normally designates the main evening meal and prefers placing the dinner on Saturday evening before the Sabbath ended, the meal could alternatively have been prepared and eaten shortly after the Sabbath closed at 5:54 PM (around 6:30–7:00 PM). (2) Regarding the day of the anointing, Carson (on John 12:1–8), France (on Mark 14:3–9; Matthew 26:6–13), Osborne (on Matthew 26:6–13), and Köstenberger & Taylor (Glossary, \"Mary\") identify John's account with the anointing in the house of Simon the leper in Matthew 26:6–13 and Mark 14:3–9. Whereas John 12:1–8 places the dinner in chronological sequence six days before Passover, Matthew and Mark insert the story topically alongside Wednesday's priestly plot (\"two days before the Passover,\" Mark 14:1) to contrast Mary's sacrificial devotion with Judas's treacherous greed in betraying Jesus for thirty pieces of silver (Matt 26:14–16; Mark 14:10–11)."
  },
  {
    "id": "event-2",
    "eventNumber": "2",
    "date": 20,
    "time": "8:00 PM",
    "title": "Crowd & Plot",
    "wording": "A crowd comes to see Jesus and Lazarus in Bethany. Many believe in Jesus, and the chief priests plot to kill Lazarus.",
    "reference": "John 12:9–11.",
    "setting": "Saturday evening after the Sabbath ended at sunset (roughly 7:00–10:00 PM), with priestly plotting developing in response.",
    "research": "Carson (on John 12:9–11) and Köstenberger & Taylor (Early in the Week) connect the gathering of the \"large crowd of the Jews\" (ochlos polys ek tōn Ioudaiōn, John 12:9) in Bethany directly to news of Jesus's presence spreading among early Passover pilgrims who had arrived in Jerusalem a week before the feast to undergo ceremonial purification (John 11:55). Because Bethany lay roughly two miles (fifteen stadia, John 11:18) east of Jerusalem on the eastern slope of the Mount of Olives—exceeding the traditional Sabbath- day travel limit of 2,000 cubits (about 1,100 yards or three-fifths of a mile; cf. Acts 1:12; Köstenberger & Taylor [Glossary, \"Mount of Olives\"; Insert])—pilgrims in Jerusalem could walk over to Bethany once the Sabbath ended at 5:54 PM (joining those already camping on the Mount of Olives) to see both Jesus and Lazarus, the living proof of Jesus's power over death. Because John 12:9–11 bridges the Saturday supper (12:2–8) and the next morning's Triumphal Entry (\"The next day,\" tē epaurion, 12:12), 8:30 PM provides a fitting post-banquet evening slot for the crowd's visit and the chief priests' alarm that on account of Lazarus many Jews were going away and believing in Jesus (12:10–11).",
    "perspectives": "Carson (on John 12:9–11) and Köstenberger & Taylor (Early in the Week) note that the chief priests' decision to put Lazarus to death as well (12:10–11) is a thematic summary of their escalating hostility triggered by the Bethany reports rather than a formal Sanhedrin meeting convened at 8:30 PM on Saturday night. Additionally, Bock (on Luke 19:28–44, Sources and Historicity) proposes as a plausible alternative reconstruction that Jesus arrived in Bethany on Saturday (John 12:1), the crowds came to see him on Sunday (12:9– 11), and the Triumphal Entry took place on Monday (12:12). This timeline follows Carson (on John 12:1–12) and Köstenberger & Taylor (Early in the Week; Sunday) in retaining the traditional Saturday evening meal/crowd and Palm Sunday entry."
  },
  {
    "id": "devotional-21",
    "eventNumber": "D",
    "date": 21,
    "time": "7:00 AM",
    "title": "Daily devotional",
    "wording": "Day 1 | Palm Sunday. Take a moment to read today's devotional as we reflect on the events of Holy Week: [DAY 1 DEVOTIONAL LINK] (1 segment)",
    "reference": "",
    "setting": "",
    "research": "",
    "perspectives": ""
  },
  {
    "id": "event-3",
    "eventNumber": "3",
    "date": 21,
    "time": "8:00 AM",
    "title": "Preparing the Donkey and Colt",
    "wording": "As Jesus approaches Jerusalem, He sends two disciples to a nearby village to bring Him a donkey and her unridden colt.",
    "reference": "Matthew 21:1–7; Mark 11:1–7; Luke 19:29–35 (cf. Zechariah 9:9).",
    "setting": "Palm Sunday morning on the Mount of Olives near Bethphage and Bethany, shortly before the 8:45 AM procession begins.",
    "research": "Osborne (on Matthew 21:1–11) and Bock (on Luke 19:29–35) distinguish two clear stages in the Triumphal Entry narrative: the preparatory errand (Matt 21:1–5; Mark 11:1–6; Luke 19:29–34), in which Jesus reaches the area of Bethphage and Bethany on the Mount of Olives and sends two disciples ahead into \"the village opposite you\" (tēn kōmēn tēn katenanti hymōn, Mark 11:2), and the royal procession itself (Matt 21:6–11; Mark 11:7–10; Luke 19:35–40), in which the animals are brought, garments are spread over the colt, and Jesus rides toward Jerusalem. France (on Mark 11:1–7) and Köstenberger & Taylor (Sunday) note that the party is still on the eastern outskirts of the Mount of Olives when the two disciples walk into the village, find the colt tied outside at a doorway in the street (Mark 11:4), answer the owners and bystanders with the words Jesus supplied (\"The Lord needs it,\" Mark 11:3–6; Luke 19:31–34), and lead the animals back. Because the team's baseline schedule anchors the mounted procession at 8:45 AM (Event 04), scheduling the dispatch of the two disciples 45 minutes earlier at 8:00 AM allows a realistic window for walking into the nearby village, untying the animals, speaking with the owners, returning to Jesus, and arranging their cloaks on the colt.",
    "perspectives": "Commentators discuss two details of this preparation: (1) France (on Mark 11:1–3), Osborne (on Matthew 21:1–3), and Bock (on Luke 19:29–34) note that the unnamed village opposite them could be either Bethphage or Bethany, and they weigh whether Jesus's detailed instructions (\"you will find a colt tied...\") reflect supernatural prophetic knowledge or a prior arrangement with the owners in which \"The Lord needs it\" served as a prearranged password. (2) Whereas Mark 11:2 and Luke 19:30 mention only the unridden colt (pōlon), Matthew 21:2, 7 mentions both a donkey (onon) and her colt; Köstenberger & Taylor (Sunday, fn. 1), France (on Matthew 21:2, 7), and Osborne (on Matthew 21:2, 7) explain that Jesus rode the young colt while its mother walked alongside, which naturally helped steady the never-before-ridden foal amid the noisy crowd."
  },
  {
    "id": "event-4",
    "eventNumber": "4",
    "date": 21,
    "time": "8:45 AM",
    "title": "Triumphal Entry Begins",
    "wording": "Jesus rides toward Jerusalem on the colt, fulfilling the prophecy of a humble King. Crowds spread garments and branches, shouting, \"Hosanna!\"",
    "reference": "Matthew 21:7–11; Mark 11:7–10; Luke 19:35–40; John 12:12–19 (cf. Zechariah 9:9; Psalm 118:25–26).",
    "setting": "Palm Sunday morning as the mounted procession moves from the eastern slope of the Mount of Olives toward the descent overlooking Jerusalem.",
    "research": "Retaining the Original Time of 8:45 AM anchors the start of the mounted procession on Palm Sunday morning (\"The next day,\" tē epaurion, John 12:12), 45 minutes after the two disciples were sent to fetch the colt (Event 03). Once the disciples return and spread their outer garments on the colt, Jesus mounts and rides toward Jerusalem (Mark 11:7; Luke 19:35). Köstenberger & Taylor (Sunday), France (on Matthew 21:4–9; Mark 11:7–10), and Osborne (on Matthew 21:4–9) emphasize that instead of entering Jerusalem on Foot like other Passover pilgrims or on a warhorse like a military conqueror, Jesus deliberately enacts Zechariah 9:9 (and recalls Solomon's royal ride on David's mule in 1 Kings 1:32–40) to present himself publicly as Israel's humble Davidic King. Carson (on John 12:12–19) explains that two crowds converge along the road: the disciples and pilgrims coming with Jesus from Bethany who had seen Lazarus raised (John 12:17) and the large festival crowd that heard he was coming and went out from Jerusalem with palm branches to meet him (John 12:12–13, 18; cf. Matt 21:9; Mark 11:9, \"those who went before and those who followed\"). Spreading cloaks and leafy branches to form a royal carpet (cf. 2 Kings 9:13), the crowds shout from Psalm 118:25–26, \"Hosanna to the Son of David! Blessed is he who comes in the name of the Lord!\" (Matt 21:9; Mark 11:9–10; Luke 19:37–38), building to a crescendo as Jesus reaches \"the descent of the Mount of Olives\" (Luke 19:37).",
    "perspectives": "As noted in Event 02, Bock (on Luke 19:28–44, Sources and Historicity; on Luke 19:45–21:4, fn. 2) suggests a possible Monday Triumphal Entry, whereas Carson (on John 12:12–19) and Köstenberger & Taylor (Sunday) place the entry on Sunday morning. Additionally, Carson (on John 12:14–15) notes that John narrates the crowd coming out with palm branches (12:12–13) before mentioning Jesus finding the young donkey (12:14) in order to highlight how Jesus countered the crowd's nationalistic fervor by choosing a peaceful donkey rather than a warhorse."
  },
  {
    "id": "event-5",
    "eventNumber": "5",
    "date": 21,
    "time": "8:55 AM",
    "title": "Weeping over City",
    "wording": "As Jesus approaches Jerusalem, He weeps over the city. Its people have failed to recognize that God has come to them.",
    "reference": "Luke 19:41–44.",
    "setting": "Palm Sunday morning during the descent of the Mount of Olives, immediately following the crowd's acclamation.",
    "research": "Bock (on Luke 19:41–44) and Köstenberger & Taylor (Sunday) pinpoint the geographical and temporal setting of this lament through Luke's temporal clause Kai hōs ēngisen idōn tēn polin (\"And when he drew near and saw the city, he wept over it,\" Luke 19:41). Descending the western slope of the Mount of Olives—about 1,100 yards (three-fifths of a mile) east of Jerusalem across the Kidron Valley (Köstenberger & Taylor [Glossary, \"Mount of Olives\"; Insert])—the road rounds the shoulder of the ridge where the full panorama of the Temple Mount and the walled city suddenly opens into view. Right as the disciples and crowds rejoice at \"the descent of the Mount of Olives\" (Luke 19:37–38) and Pharisees in the crowd urge him to rebuke his disciples (19:39–40), Jesus pauses on the slope to weep audibly (eklausen) over Jerusalem's failure to recognize the time of her divine \"visitation\" (episkopēs, 19:44), foreseeing the Roman siege embankments and the city's destruction in AD 70. Shifting this message 10 minutes later from the Original Time of 8:50 AM to 9:00 AM—fifteen minutes after the 8:45 AM procession begins—gives the crowd-lined procession a more realistic interval to travel from the eastern side of Olivet over the crest to the western descent overlooking Jerusalem.",
    "perspectives": "—"
  },
  {
    "id": "event-6",
    "eventNumber": "6",
    "date": 21,
    "time": "12:30 PM",
    "title": "Greeks Seek Jesus",
    "wording": "Some Greeks ask to see Jesus. He announces that His hour has come to be glorified through death. The Father answers Him from heaven.",
    "reference": "John 12:20–36.",
    "setting": "Palm Sunday midday in the temple courts following the Triumphal Entry (or alternatively Monday/Tuesday daytime).",
    "research": "Köstenberger & Taylor (Scripture Guide; Sunday) place the request of the Greeks (John 12:20–36) on Palm Sunday following the Triumphal Entry, since John narrates it immediately after the Pharisees' exasperated remark at the entry, \"Look, the world has gone after him!\" (John 12:19). Carson (on John 12:20–22) and Köstenberger & Taylor (Glossary, \"Greeks\") explain that these Hellēnes were Gentile God-fearers who had come up to Jerusalem to worship at the Passover festival. Because non-proselyte Gentiles were permitted to enter only the outer Court of the Gentiles—and were prohibited by the stone soreg barrier and its warning inscriptions from entering the inner temple courts—the outer court provides a natural historical setting for their request once Jesus entered the city and temple complex. Carson (on John 12:21–22) notes that they approached Philip (who had a Greek name and hailed from Bethsaida near Gentile territory), and that Philip consulted Andrew—perhaps unsure how their earlier mission restriction in Matthew 10:5 (\"Go nowhere among the Gentiles\") applied—before both brought the request to Jesus. Recognizing the Gentiles' approach as the trigger for his cross work, Jesus announces that \"the hour has come for the Son of Man to be glorified\" like a grain of wheat dying to bear much fruit (12:23–24), prays \"Father, glorify your name\"—answered by a thunderous voice from heaven (12:28–29)—and warns the crowd to walk in the light before departing into hiding (12:35–36). Scheduling this message at 12:30 PM situates this major Johannine scene at midday on Sunday, after the morning entry and well before Jesus's 5:00 PM concluding temple inspection and departure for Bethany.",
    "perspectives": "Carson (on John 12:20–36) observes that John 12:20 (\"Now among those who went up to worship at the feast were some Greeks\") is linked topically to the Pharisees' complaint in 12:19 (\"the world has gone after him!\") and lacks an explicit day marker. Consequently, Carson notes that a couple of days could have elapsed after the entry, in which case this episode could alternatively have occurred on Monday or Tuesday (perhaps prompted by Jesus defending the Court of the Gentiles on Monday as \"a house of prayer for all nations,\" Mark 11:17). This timeline follows Köstenberger & Taylor (Scripture Guide; Sunday) in retaining John's immediate Sunday sequence."
  },
  {
    "id": "event-7",
    "eventNumber": "7",
    "date": 21,
    "time": "5:00 PM",
    "title": "Temple Inspection",
    "wording": "Jesus enters the temple and surveys everything. As evening approaches, He returns to Bethany with the Twelve.",
    "reference": "Mark 11:11; Matthew 21:17.",
    "setting": "Palm Sunday late afternoon toward evening (roughly 4:30–5:30 PM).",
    "research": "France (on Mark 11:11; Matthew 21:12–17) emphasizes Mark's explicit chronological conclusion to Palm Sunday: Jesus entered Jerusalem and went into the temple, and after he \"looked around at everything\" (periblepsamenos panta), \"as it was already late (opsias ēdē ousēs tēs hōras), he went out to Bethany with the twelve\" (Mark 11:11; cf. Matt 21:17). As France (on Mark 11:11) and Köstenberger & Taylor (Sunday; Monday) observe, this deliberate late-afternoon survey of the temple precincts—where merchants and moneychangers were operating in the Court of the Gentiles—demonstrates that Monday morning's temple cleansing was not a sudden burst of temper, but a premeditated prophetic act following Sunday's inspection. Because sunset on Palm Sunday was at 5:55 PM, retaining the Original Time of 5:00 PM fits Mark 11:11's note that the hour was \"already late\" while leaving Jesus and the Twelve nearly an hour of daylight and twilight to walk the two miles back over the Mount of Olives to Bethany.",
    "perspectives": "Commentators discuss two harmonizing questions: (1) France (on Mark 11:11–15; Matthew 21:12–17), Osborne (on Matthew 21:12–17), and Köstenberger & Taylor (Sunday; Monday) follow Mark's explicit overnight interval separating Sunday's late- afternoon temple inspection (Mark 11:11) from Monday morning's temple cleansing (Mark 11:15), explaining that Matthew 21:12–17 and Luke 19:45–46 narrate the entry and cleansing together by topical compression. (As noted in Event 02, Bock [on Luke 19:45– 21:4, fn. 2] also allows for a Monday entry and Wednesday controversies.) (2) Köstenberger & Taylor (Scripture Guide; Sunday) place Matthew's account of Jesus healing the blind and the lame in the temple and receiving the children's cries of \"Hosanna to the Son of David!\" (Matt 21:14–16) during this Sunday late-afternoon temple visit, whereas France (on Matthew 21:14–16) and Osborne (on Matthew 21:12–17) view those healings and the chief priests' protest as the immediate sequel to the temple cleansing on Monday (see Event 10)."
  },
  {
    "id": "devotional-22",
    "eventNumber": "D",
    "date": 22,
    "time": "7:00 AM",
    "title": "Daily devotional",
    "wording": "Day 2 | Holy Monday. Take a moment to read today's devotional as we reflect on the events of Holy Week: [DAY 2 DEVOTIONAL LINK] (1 segment)",
    "reference": "",
    "setting": "",
    "research": "",
    "perspectives": ""
  },
  {
    "id": "event-8",
    "eventNumber": "8",
    "date": 22,
    "time": "8:30 AM",
    "title": "Cursing Fig Tree",
    "wording": "On His way to Jerusalem, Jesus curses a leafy but fruitless fig tree, a prophetic sign of spiritual barrenness.",
    "reference": "Mark 11:12–14; Matthew 21:18–19a.",
    "setting": "Monday morning on the walk from Bethany into Jerusalem (roughly 7:30–9:30 AM).",
    "research": "France (on Mark 11:12–14; Matthew 21:18–22), Osborne (on Matthew 21:18–22), and Köstenberger & Taylor (Monday) anchor this event on Monday morning through Mark's explicit chronological marker Kai tē epaurion exelthontōn autōn apo Bēthanias (\"On the following day, when they came from Bethany, he was hungry,\" Mark 11:12) and Matthew's parallel time note Prōi de epanagōn eis tēn polin (\"In the morning, as he was returning to the city,\" Matt 21:18). Walking the two miles from Bethany over the Mount of Olives toward Jerusalem in the morning hours, Jesus spots a lone fig tree in premature full leaf; although the main fig harvest (te'ēnîm) was not until June (\"for it was not the season for figs,\" Mark 11:13), early green leaves in spring normally accompanied edible pre-season fig buds (paggîm), making the tree's leafy barrenness an enacted prophetic sign of Israel's and the temple's spiritual bankruptcy under the guise of bustling religious activity (France [on Mark 11:12–14]; Osborne [on Matthew 21:18–19]; Köstenberger & Taylor [Monday]). Scheduling this message at 8:30 AM captures the Monday morning walk from Bethany toward Jerusalem prior to the 10:00 AM temple cleansing.",
    "perspectives": "France (on Mark 11:12–14, 20–21; Matthew 21:18–22), Osborne (on Matthew 21:18–22), and Köstenberger & Taylor (Tuesday, fn. 1) point out that Mark 11:12–25 uses a literary \"sandwich\" (intercalation)—splitting the cursing of the fig tree on Monday morning (vv. 12– 14) and the discovery of the withered tree on Tuesday morning (vv. 20–25) to bracket Monday's temple cleansing (vv. 15–19) so the two episodes mutually interpret one another —whereas Matthew 21:18–22 topically telescopes the cursing and the withering into a single Monday morning scene."
  },
  {
    "id": "event-9",
    "eventNumber": "9",
    "date": 22,
    "time": "10:00 AM",
    "title": "Temple Cleansing",
    "wording": "Jesus overturns tables in the temple and drives out buyers and sellers. He declares, \"My house shall be called a house of prayer.\"",
    "reference": "Matthew 21:12–13; Mark 11:15–18; Luke 19:45–48.",
    "setting": "Monday morning in the temple courts (roughly 9:30–11:00 AM).",
    "research": "France (on Mark 11:15–18; Matthew 21:12–13), Osborne (on Matthew 21:12–13), and Köstenberger & Taylor (Monday) follow Mark's explicit Monday sequence (Kai erchontai eis Hierosolyma, \"And they came to Jerusalem. And he entered the temple and began to drive out those who sold and those who bought in the temple,\" Mark 11:15), placing the temple cleansing on Monday morning right after the walk from Bethany and the cursing of the fig tree (Mark 11:12–14). Köstenberger & Taylor (Monday), France (on Mark 11:15–17), Osborne (on Matthew 21:12–13), and Bock (on Luke 19:45–48) explain the scene: in the outer Court of the Gentiles, merchants sold unblemished sacrificial animals (doves, pigeons, sheep, and oxen) and moneychangers charged fees to convert foreign coins into the required Tyrian silver shekel for the temple tax. Overturning the tables of the moneychangers and the seats of the pigeon sellers, refusing to allow anyone to carry vessels or merchandise through the temple courts as a shortcut (Mark 11:16), and quoting Isaiah 56:7 and Jeremiah 7:11 (\"My house shall be called a house of prayer for all the nations? But you have made it a den of robbers,\" Mark 11:17), Jesus indicts the corrupt temple establishment and its exploitation of pilgrims, prompting the chief priests and scribes to seek a way to destroy him (Mark 11:18; Luke 19:47–48). Retaining the Original Time of 10:00 AM situates this dramatic action in the busy morning market hours after Jesus arrives from Bethany.",
    "perspectives": "Commentators address two chronological questions: (1) As noted in Event 07, France (on Matthew 21:12–13) and Osborne (on Matthew 21:12–17) account for Matthew's and Luke's immediate entry-to-cleansing sequence as topical compression alongside Mark's explicit overnight interval (Mark 11:11–15). Bock (on Luke 19:28–44, Sources and Historicity; on Luke 19:45–48; on Luke 19:45–21:4, fn. 2) likewise recognizes that Mark 11:12 places the temple cleansing on the day after the Triumphal Entry, though under Bock's optional reconstruction—in which the Triumphal Entry occurred on Monday—Mark's next-day temple cleansing would fall on Tuesday and the subsequent temple controversies on Wednesday. (2) On the relationship between this Passion Week cleansing and the temple cleansing at the start of Jesus's ministry in John 2:13–22, Carson (on John 2:13–22) and Osborne (on Matthew 21:12–13) argue that two distinct cleansings—one early and one late in Jesus's public ministry—best fit the distinct narrative details and dialogues in the texts, while France (on Matthew 21:12–13) and Bock (on Luke 19:45–48) also weigh the possibility that John or the Synoptics topically relocated a single event."
  },
  {
    "id": "event-10",
    "eventNumber": "10",
    "date": 22,
    "time": "11:15 AM",
    "title": "Temple Healings",
    "wording": "Jesus heals the blind and lame in the temple. Children shout, \"Hosanna to the Son of David!\" The chief priests and scribes are indignant.",
    "reference": "Matthew 21:14–16.",
    "setting": "Monday late morning in the temple courts following the cleansing.",
    "research": "France (on Matthew 21:14–16) and Osborne (on Matthew 21:14–16) note that Matthew connects the approach of the blind and the lame in the temple (Kai prosēlthon autō typhloi kai chōloi en tō hierō, kai etherapeusen autous, Matt 21:14) directly to the temple cleansing (21:12–13). Whereas traditional readings of 2 Samuel 5:8 and priestly purity rules restricted the blind and the lame from the inner temple courts, Jesus welcomes and heals them right in the temple once the commercial tables have been cleared, displaying the messianic restoration promised in Isaiah 35:5–6 (France [on Matthew 21:14]; Osborne [on Matthew 21:14]). At the same time, children in the temple courts echo the pilgrim crowds' acclamation from the day before, shouting, \"Hosanna to the Son of David!\" (Matt 21:15). When the indignant chief priests and scribes protest, \"Do you hear what these are saying?\" Jesus affirms the children's praise by quoting Psalm 8:2 (\"Out of the mouth of infants and nursing babies you have prepared praise,\" Matt 21:16) (France [on Matthew 21:15–16]; Osborne [on Matthew 21:15–16]; Köstenberger & Taylor [Sunday]). Scheduling this scene at 11:15 AM on Monday—75 minutes after the 10:00 AM temple cleansing—captures the immediate sequel to the clearing of the courts as the needy flock to Jesus while the authorities look on in anger.",
    "perspectives": "As noted in Event 07, Köstenberger & Taylor (Scripture Guide; Sunday) place Matthew 21:14–16 on Sunday late afternoon during Jesus's initial post-entry visit to the temple (since Matthew 21:12–17 narrates the entry, cleansing, healings, and departure to Bethany as a single block), whereas France (on Matthew 21:14–16) and Osborne (on Matthew 21:12–17) view the healings and priestly protest as the immediate sequel to the temple cleansing, which Mark 11:15 dates to Monday."
  },
  {
    "id": "event-11",
    "eventNumber": "11",
    "date": 22,
    "time": "6:00 PM",
    "title": "Return to Bethany",
    "wording": "Jesus and His disciples return to Bethany as evening falls.",
    "reference": "Mark 11:19 (cf. Matthew 21:17; Luke 21:37).",
    "setting": "Monday evening near sunset/dusk (roughly 5:30–6:30 PM).",
    "research": "France (on Mark 11:19) and Köstenberger & Taylor (Monday) point to Mark's explicit time marker Kai hotan opse egeneto, exeporeuonto exō tēs poleōs (\"And when evening came they went out of the city,\" Mark 11:19; cf. Matt 21:17; Luke 21:37). Because the chief priests and scribes had begun seeking how to destroy Jesus following the morning's temple cleansing, yet feared the spellbound crowds during daylight hours (Mark 11:18; Luke 19:47–48), leaving Jerusalem around sunset (5:55 PM) fits both safety and logistics. Shifting this message 30 minutes earlier from the Original Time of 6:30 PM (when full darkness would already have fallen) to 6:00 PM allows Jesus and the Twelve to walk the two miles over the Mount of Olives to Bethany in the fading twilight—which also explains why the disciples passed the cursed fig tree on Monday evening without noticing its withered condition until Tuesday morning's daylight (Mark 11:20; France [on Mark 11:19– 20]).",
    "perspectives": "—"
  },
  {
    "id": "devotional-23",
    "eventNumber": "D",
    "date": 23,
    "time": "7:00 AM",
    "title": "Daily devotional",
    "wording": "Day 3 | Holy Tuesday. Take a moment to read today's devotional as we reflect on the events of Holy Week: [DAY 3 DEVOTIONAL LINK] (1 segment)",
    "reference": "",
    "setting": "",
    "research": "",
    "perspectives": ""
  },
  {
    "id": "event-12",
    "eventNumber": "12",
    "date": 23,
    "time": "8:30 AM",
    "title": "Withered Fig Tree",
    "wording": "On the way to Jerusalem, the disciples see that the fig tree Jesus cursed has withered.",
    "reference": "Mark 11:20–21; Matthew 21:19b–20.",
    "setting": "Tuesday morning on the walk from Bethany into Jerusalem (roughly 7:30–9:00 AM).",
    "research": "France (on Mark 11:20–21; Matthew 21:19–20), Osborne (on Matthew 21:19–20), and Köstenberger & Taylor (Tuesday) ground the timing of this discovery in Mark's explicit temporal phrase Kai paraporeuomenoi prōi (\"As they passed by in the morning, they saw the fig tree withered away to its roots,\" Mark 11:20). Having cursed the tree twenty-four hours earlier on Monday morning (Mark 11:12–14)—and having passed it in the fading twilight on Monday evening without noticing its condition (France [on Mark 11:20])—the disciples spot the completely shriveled tree in Tuesday's bright morning light as they walk the two-mile road from Bethany back toward Jerusalem, prompting Peter's surprised exclamation, \"Rabbi, look! The fig tree that you cursed has withered\" (Mark 11:21). Retaining the Original Time of 8:30 AM matches the Monday morning departure rhythm and initiates Tuesday's walk into the city.",
    "perspectives": "France (on Matthew 21:18–22), Osborne (on Matthew 21:18–22), and Köstenberger & Taylor (Tuesday, fn. 1) note that Matthew 21:19b–20 narrates the withering as occurring \"immediately\" (parachrēma) on Monday morning in front of the disciples, explaining that Matthew topically telescoped Mark's two-morning sandwich structure into a single continuous scene."
  },
  {
    "id": "event-14",
    "eventNumber": "14",
    "date": 23,
    "time": "9:30 AM",
    "title": "Authority Challenged",
    "wording": "Religious leaders challenge Jesus' authority in the temple.",
    "reference": "Matthew 21:23–27; Mark 11:27–33; Luke 20:1–8.",
    "setting": "Tuesday morning upon entering the temple courts (roughly 9:00–10:15 AM).",
    "research": "France (on Mark 11:27–33; Matthew 21:23–27), Osborne (on Matthew 21:23–27), Bock (on Luke 20:1–8), and Köstenberger & Taylor (Tuesday) trace the opening confrontation of Tuesday's temple ministry from Mark 11:27: \"And they came again to Jerusalem. And as he was walking in the temple, the chief priests and the scribes and the elders came to him\" (cf. Matt 21:23; Luke 20:1). Having consulted overnight after Monday's temple cleansing, an official delegation representing all three components of the Sanhedrin intercepts Jesus early in his morning teaching session (cf. Luke 21:38, \"early in the morning all the people came to him in the temple to hear him\") to demand, \"By what authority are you doing these things, or who gave you this authority to do them?\" (Mark 11:28). Jesus counters with a dilemma regarding whether John's baptism was \"from heaven or from man\" (Mark 11:30), reducing the leaders to silence. Shifting this opening clash 30 minutes earlier from the Original Time of 10:00 AM to 9:30 AM connects it directly to the end of the morning walk from Bethany (Events 12–13) and opens the needed morning and afternoon space so that Tuesday's extensive block of parables, debates, and woes (Events 14–20) can unfold naturally rather than being compressed between 10:00 AM and 12:00 PM.",
    "perspectives": "Köstenberger & Taylor (Tuesday) and France (on Mark 11:20–27) follow the continuous Marcan sequence locating the temple debates on Tuesday after the Tuesday-morning discovery of the withered fig tree. Luke introduces the exchange more generally as En mia tōn hēmerōn (\"One day, as Jesus was teaching the people in the temple,\" Luke 20:1), and Bock (on Luke 19:45–21:4, fn. 2; on Luke 20:1–8) notes both the topical grouping of the controversy dialogues and his optional reconstruction in which a Monday Triumphal Entry would shift these temple controversies to Wednesday."
  },
  {
    "id": "event-16",
    "eventNumber": "16",
    "date": 23,
    "time": "11:30 AM",
    "title": "Taxes to Caesar",
    "wording": "Asked about taxes, Jesus says to give Caesar what is Caesar's and God what is God's.",
    "reference": "Matthew 22:15–22; Mark 12:13–17; Luke 20:20–26.",
    "setting": "Tuesday late morning in the temple courts.",
    "research": "Köstenberger & Taylor (Tuesday), France (on Mark 12:13–17; Matthew 22:15–22), Osborne (on Matthew 22:15–22), and Bock (on Luke 20:20–26) highlight the direct causal and temporal link between the conclusion of the parables and this political trap. Because the leaders feared the crowd and could not arrest Jesus on the spot after the Wicked Tenants parable (Mark 12:12; Luke 20:19), \"they watched him and sent spies, who pretended to be sincere, that they might catch him in something he said, so as to deliver him up to the authority and jurisdiction of the governor\" (Luke 20:20; cf. Matt 22:15, Tote poreuthentes, \"Then the Pharisees went and plotted how to entangle him in his words\"). Sending a coalition of Pharisees (who resented Roman taxation) and Herodians (supporters of Herod's dynasty loyal to Rome), they ask whether it is lawful to pay the imperial poll tax (kēnsos) to Caesar—calculating that a \"yes\" will alienate the nationalistic crowd while a \"no\" will give grounds to hand him over to Pilate as a rebel. Jesus's famous reply over the denarius bearing Caesar's image—\"Render to Caesar the things that are Caesar's, and to God the things that are God's\" (Mark 12:17)—leaves them marveling and silent. Shifting this event one hour later from the Original Time of 10:30 AM to 11:30 AM accommodates the 10:15 AM Three Parables (Event 15) and allows roughly 45 minutes after the parables conclude for the Pharisees to withdraw, confer with the Herodians, and send their spies back into the temple crowd.",
    "perspectives": "See Event 14 regarding France's (on Mark 12:13–17) and Bock's (on Luke 20:20–26) observation on the topical grouping of the temple controversies."
  },
  {
    "id": "event-17",
    "eventNumber": "17",
    "date": 23,
    "time": "12:00 PM",
    "title": "Sadducees & Resurrection",
    "wording": "Sadducees question Jesus about the resurrection. He declares that God is the God of the living.",
    "reference": "Matthew 22:23–33; Mark 12:18–27; Luke 20:27–40.",
    "setting": "Tuesday midday in the temple courts.",
    "research": "Osborne (on Matthew 22:23–33), France (on Matthew 22:23–33; Mark 12:18–27), Bock (on Luke 20:27–40), and Köstenberger & Taylor (Tuesday) anchor the timing of this third wave of temple questioning in Matthew's explicit chronological marker En ekeinē tē hēmera (\"The same day Sadducees came to him, who say that there is no resurrection,\" Matt 22:23), immediately after the Pharisees and Herodians marveled at Jesus's tax answer and withdrew (Matt 22:22). Seeing their Pharisaic rivals publicly outwitted in the temple courts around midday, the priestly Sadducees step forward with a hypothetical levirate marriage conundrum (Deut 25:5–6) involving a woman who marries seven brothers in succession, attempting to ridicule bodily resurrection. Jesus rebukes them for knowing neither the Scriptures nor the power of God, appealing to the Pentateuch in Exodus 3:6 (\"I am the God of Abraham, and the God of Isaac, and the God of Jacob\") to prove that God is the God of the living (Köstenberger & Taylor [Tuesday, fn. 2]; Osborne [on Matthew 22:31– 32]). Shifting this message from the Original Time of 11:00 AM to 12:15 PM preserves a 45-minute interval after the 11:30 AM tax debate (Event 16) as the midday temple crowds watch another group of challengers fall silent.",
    "perspectives": "See Event 14 regarding France's (on Mark 12:18–27) and Bock's (on Luke 20:27–40) note on the topical compilation of the temple debates."
  },
  {
    "id": "event-18",
    "eventNumber": "18",
    "date": 23,
    "time": "1:00 PM",
    "title": "Greatest Commandment",
    "wording": "Asked which commandment is greatest, Jesus says to love God wholly and your neighbor as yourself.",
    "reference": "Matthew 22:34–40; Mark 12:28–34.",
    "setting": "Tuesday early afternoon in the temple courts.",
    "research": "France (on Mark 12:28–34; Matthew 22:34–40), Osborne (on Matthew 22:34–40), and Köstenberger & Taylor (Tuesday) point out that both Mark and Matthew lock this episode into the immediate aftermath of the Sadducees' defeat. Mark 12:28 notes that one of the scribes \"came up and heard them disputing with one another, and seeing that he answered them well, asked him,\" while Matthew 22:34–35 states, \"But when the Pharisees heard that he had silenced (ephimōsen) the Sadducees, they gathered together. And one of them, a lawyer (nomikos), asked him a question to test him\". Because the scribe had been standing in the crowd listening to the exchange with the Sadducees, virtually no narrative gap separates the Sadducees' withdrawal from this question about which commandment is greatest in the law. Jesus unites the Shema (Deut 6:4–5) and Leviticus 19:18, calling for wholehearted love of God and neighbor, and commends the scribe's perceptive response: \"You are not far from the kingdom of God\" (Mark 12:34). Moving this message from the Original Time of 11:30 AM to 1:00 PM maintains a natural 45-minute progression after the 12:15 PM Sadducees debate in the same temple court gathering.",
    "perspectives": "Bock (on Luke 10:25–28, Sources and Historicity), France (on Matthew 22:34–40), and Osborne (on Matthew 22:34–40) note two points of comparison: (1) Whereas some scholars view Luke 10:25–28 (the lawyer's question that introduces the Good Samaritan parable on the journey to Jerusalem) as a topical relocation of this Tuesday exchange, Bock and Osborne show that the differences in setting, question (\"What shall I do to inherit eternal life?\" vs. \"Which commandment is the greatest?\"), and speaker indicate that Luke 10 records a distinct, earlier exchange, while Luke 20:39–40 briefly echoes the close of this Tuesday scene. (2) Matthew 22:34–35 highlights the hostile Pharisaic group motive (\"to test him\"), whereas Mark 12:28–34 highlights the individual scribe's sincere appreciation of Jesus's answer (France [on Matthew 22:34–40]; Osborne [on Matthew 22:34–40])."
  },
  {
    "id": "event-20",
    "eventNumber": "20",
    "date": 23,
    "time": "2:00 PM",
    "title": "Seven Woes / Hypocrisy",
    "wording": "Jesus condemns the hypocrisy of religious leaders who shut the kingdom of heaven in people's faces.",
    "reference": "Matthew 23:1–39; Mark 12:38–40; Luke 20:45–47.",
    "setting": "Tuesday mid-afternoon in the temple courts.",
    "research": "Osborne (on Matthew 23:1–39), France (on Matthew 23:1–39; Mark 12:38–40), Bock (on Luke 20:45–47), and Köstenberger & Taylor (Tuesday) note that this public denunciation follows directly upon the silencing of the scribes and Pharisees over Psalm 110:1 (Tote ho Iēsous elalēsen tois ochlois kai tois mathētais autou, \"Then Jesus said to the crowds and to his disciples,\" Matt 23:1; cf. Luke 20:45, \"And in the hearing of all the people he said to his disciples\"). Because Jesus's opponents are still standing in the temple courts alongside the listening pilgrim crowds and disciples, Jesus delivers a sweeping public indictment of scribal and Pharisaic hypocrisy (summarized concisely in Mark 12:38–40 and Luke 20:45–47 and expanded in Matthew's Seven Woes, 23:1–36), culminating in his lament over Jerusalem and his farewell declaration over the temple, \"See, your house is left to you desolate\" (Matt 23:37–39). Shifting this discourse from the Original Time of 12:00 PM to 2:00 PM accommodates the full sequence of morning and midday temple debates (Events 14–19) and eliminates the original schedule's five-and-a-half-hour afternoon gap, providing a realistic 90-minute window for this lengthy discourse before the Widow's Offering (3:30 PM, Event 21), Jesus's permanent exit from the temple (4:00 PM, Event 22), and the Olivet Discourse (4:30 PM, Event 23).",
    "perspectives": "France (Introduction, \"The Matthean Discourses\"; on Matthew 23:1–39) and Osborne (on Matthew 23:1–39) note that while Mark 12:38–40 and Luke 20:45–47 preserve a brief summary of what Jesus spoke on that Tuesday afternoon in the temple, Matthew 23:1–39 compiles an extended anthology of Jesus's anti-scribal and anti-Pharisaic woes—paralleled in part in Luke's earlier Pharisee dinner in Luke 11:37–54 and in Luke 13:34–35 (Bock [on Luke 11:37–54; 13:34–35])."
  },
  {
    "id": "event-23",
    "eventNumber": "23",
    "date": 23,
    "time": "4:30 PM",
    "title": "Olivet Discourse",
    "wording": "On the Mount of Olives, Jesus teaches about coming judgment, tribulation and His return in glory.",
    "reference": "Matthew 24:3–25:46; Mark 13:3–37; Luke 21:7–36.",
    "setting": "Tuesday late afternoon into early evening on the Mount of Olives (beginning around 4:30 PM and continuing toward or past sunset).",
    "research": "France (on Mark 13:3–37; Matthew 24:3–25:46), Osborne (on Matthew 24:3–25:46), Bock (on Luke 21:7–36), and Köstenberger & Taylor (Tuesday) trace the walk from the eastern temple gate across the Kidron Valley and up the western slope of the Mount of Olives—a distance of roughly 600 to 1,100 yards requiring 15 to 25 minutes on foot. Once Jesus sits down on the Mount of Olives \"opposite the temple\" (katenanti tou hierou, Mark 13:3)— looking directly back across the Kidron ravine at the golden sanctuary—Peter, James, John, and Andrew approach him privately (kat' idian) to ask when the temple will be destroyed and what the sign of his coming (parousia) and the end of the age will be (Matt 24:3; Mark 13:3–4). Shifting the start of the Olivet Discourse one hour earlier from the Original Time of 5:30 PM to 4:30 PM (30 minutes after leaving the temple precincts at 4:00 PM) is important for two reasons: (1) sunset on Tuesday was at 5:56 PM, so a 5:30 PM start would leave less than half an hour of daylight; and (2) beginning at 4:30 PM allows Jesus and the disciples to view the temple complex in full late-afternoon light across the valley while providing over an hour of daylight (and the ensuing twilight) for this extended two-chapter eschatological discourse before they retire to Bethany for the night.",
    "perspectives": "France (Introduction, \"The Matthean Discourses\"; on Matthew 24:1–25:46) and Osborne (on Matthew 24:1–25:46) note that while Matthew 24:4–44 closely parallels Mark's eschatological discourse (Mark 13:5–37), Matthew expands the concluding call to vigilance with three parables of readiness (the Faithful and Wicked Servants, the Ten Virgins, and the Talents) and the judgment of the Sheep and the Goats in Matthew 24:45–25:46. Additionally, Bock (on Luke 21:5–7) observes that Luke leaves the transition from the temple courts unwritten so that the discourse continues before the disciples in the temple precincts before Jesus goes out at night to lodge on Olivet (Luke 21:37), whereas Mark 13:1–3 and Matthew 24:1–3 explicitly narrate the walk out of the temple to the Mount of Olives prior to the private discourse."
  },
  {
    "id": "devotional-24",
    "eventNumber": "D",
    "date": 24,
    "time": "7:00 AM",
    "title": "Daily devotional",
    "wording": "Day 4 | Holy Wednesday. Take a moment to read today's devotional as we reflect on the events of Holy Week: [DAY 4 DEVOTIONAL LINK] (1 segment)",
    "reference": "",
    "setting": "",
    "research": "",
    "perspectives": ""
  },
  {
    "id": "event-24",
    "eventNumber": "24",
    "date": 24,
    "time": "10:00 AM",
    "title": "Daily Temple Teaching",
    "wording": "During this final week, Jesus teaches in the temple, drawing people who come to hear Him.",
    "reference": "Luke 21:37–38.",
    "setting": "General Holy Week daytime pattern (placed on Wednesday morning in the traditional schedule; alternatively a summary of Sunday– Tuesday).",
    "research": "Bock (on Luke 21:37–38) and Carson (on John 18:2) explain that Luke 21:37–38 uses iterative imperfect verbs (ēn didaskōn... exerchomenos ēulizeto... ōrthrizen) to summarize Jesus's daily routine during the early days of Holy Week: teaching by day in the temple courts while the people rose early in the morning (ōrthrizen) to hear him, and going out at night to lodge on the Mount of Olives. Köstenberger & Taylor (Scripture Guide; Wednesday) place Luke 21:37–38 under Wednesday in their Holy Week timeline to represent Jesus's ongoing daytime teaching ministry and popularity among the people in contrast to the Sanhedrin's covert plotting, making the Original Time of 10:00 AM a fitting morning devotional slot.",
    "perspectives": "Köstenberger & Taylor (Scripture Guide, fn. 1) explicitly note that \"we don't really know for sure that either of these events [Luke 21:37–38 or the Sanhedrin plot] occurred on Wednesday. This is just one possible option.\" Likewise, France (on Matthew 24:1; Mark 13:1) and Osborne (on Matthew 24:1) view Jesus's exit from the temple at the end of Tuesday (Matt 24:1; Mark 13:1) as his final departure from the temple precincts, which would mean Luke 21:37–38 is a retrospective summary of Sunday–Tuesday rather than a separate Wednesday temple appearance (with Wednesday spent quietly in Bethany)."
  },
  {
    "id": "event-25",
    "eventNumber": "25",
    "date": 24,
    "time": "11:00 AM",
    "title": "Sanhedrin Plot",
    "wording": "The chief priests and elders plot to secretly arrest Jesus and kill Him.",
    "reference": "Matthew 26:1–5; Mark 14:1–2; Luke 22:1–2.",
    "setting": "Wednesday daytime (\"two days before the Passover\" in the standard Thursday-Passover chronology; exact hour unrecorded).",
    "research": "Osborne (on Matthew 26:1–5), France (on Matthew 26:1–5; Mark 14:1–2), Bock (on Luke 22:1–2), and Köstenberger & Taylor (Wednesday) anchor this gathering in the explicit chronological notice of Matthew 26:2 (\"You know that after two days [meta dyo hēmeras] the Passover is coming\") and Mark 14:1 (\"It was now two days before the Passover and the Feast of Unleavened Bread\"). Reckoned backward from the Thursday-evening Passover meal (or Friday's festival day) using inclusive Jewish counting, \"two days before\" falls on Wednesday (Nisan 13). Matthew 26:1–3 links this priestly meeting directly to the conclusion of the Olivet Discourse with Tote (\"Then the chief priests and the elders of the people gathered in the palace [aulē] of the high priest, whose name was Caiaphas\"), where they resolve to arrest Jesus by stealth (dolō) and kill him, yet agree to wait until after the weeklong festival (\"Not during the feast, lest there be an uproar among the people,\" Matt 26:5; Mark 14:2; Köstenberger & Taylor [Wednesday; fn. 1]). Retaining the Original Time of 11:00 AM places this daytime strategy session in Caiaphas's residence shortly before Judas approaches them.",
    "perspectives": "While the day (\"two days before the Passover,\" Wednesday) is textually anchored in Matthew 26:2 and Mark 14:1, Köstenberger & Taylor (Scripture Guide, fn. 1), France (on Mark 14:1–2), and Osborne (on Matthew 26:1–5) note that the exact hour of the meeting is unrecorded."
  },
  {
    "id": "event-26",
    "eventNumber": "26",
    "date": 24,
    "time": "12:30 PM",
    "title": "Judas's Bargain",
    "wording": "Judas agrees to betray Jesus for thirty pieces of silver.",
    "reference": "Matthew 26:14–16; Mark 14:10–11; Luke 22:3–6.",
    "setting": "Wednesday midday following the priests' tactical plotting (exact hour unrecorded).",
    "research": "Osborne (on Matthew 26:14–16), France (on Matthew 26:14–16; Mark 14:10–11), Bock (on Luke 22:3–6), and Köstenberger & Taylor (Wednesday; Friday) explain how Judas's defection solved the Sanhedrin's timing dilemma: whereas the chief priests had just resolved not to arrest Jesus during the feast (Matt 26:5; Mark 14:2)—intending to wait until the weeklong Feast of Unleavened Bread ended on Nisan 21 and the pilgrim crowds dispersed—Judas's offer to hand him over from the inside \"in the absence of a crowd\" (ater ochlou, Luke 22:6) at night delighted them and allowed them to move their timetable up to Passover night. Inside Matthew and Mark's topical sandwich (Matt 26:1–16; Mark 14:1– 11), the Evangelists juxtapose Judas's approach to the chief priests and captains of the temple guard (Luke 22:4) with the Bethany anointing so readers can contrast Mary's sacrificial devotion (300 denarii) with Judas's treacherous greed in accepting thirty silver shekels (roughly 120 denarii or four months' wages; cf. Exod 21:32; Zech 11:12; Köstenberger & Taylor [Friday]). Shifting slightly from the Original Time of 12:00 PM to 12:30 PM gives the chief priests and elders a 90-minute window to hold their 11:00 AM strategy session before Judas arrives and strikes his bargain.",
    "perspectives": "As with Event 25, France (on Mark 14:10–11), Osborne (on Matthew 26:14–16), and Bock (on Luke 22:3–6) note that while the Synoptics pair Judas's bargain with the Wednesday plot (\"two days before the Passover\"), the exact clock hour of Judas's visit to the priests is unrecorded."
  },
  {
    "id": "event-27",
    "eventNumber": "27",
    "date": 24,
    "time": "6:30 PM",
    "title": "Betrayal Draws Near",
    "wording": "Judas looks for an opportunity to betray Jesus away from the crowds.",
    "reference": "Matthew 26:16; Mark 14:11; Luke 22:6.",
    "setting": "Wednesday evening after sunset as Nisan 14 begins (devotional reflection on Judas's ongoing search for an opportunity).",
    "research": "Osborne (on Matthew 26:16), France (on Matthew 26:16; Mark 14:11), and Bock (on Luke 22:6) highlight the imperfect verbs at the close of the bargain narrative—apo tote ezētei eukairian (\"And from that moment he sought an opportunity to betray him,\" Matt 26:16), ezētei pōs auton eukairōs paradō (\"And he sought how to hand him over at a suitable time,\" Mark 14:11), and ezētei eukairian tou paradounai auton autois ater ochlou (\"And he sought an opportunity to betray him to them in the absence of a crowd,\" Luke 22:6)— which describe Judas's ongoing watch from Wednesday afternoon onward for a suitable moment to hand Jesus over to the authorities away from the crowds. Because sunset on Wednesday (5:56 PM) marked the transition in Jewish time reckoning into the new day of Nisan 14 (the Day of Passover Preparation; Köstenberger & Taylor [Thursday, \"Jesus's Final Days\" table]), retaining the Original Time of 6:30 PM provides a fitting Wednesday evening reflection as night falls and the final twenty-four-hour countdown to the Last Supper and betrayal begins.",
    "perspectives": "—"
  },
  {
    "id": "devotional-25",
    "eventNumber": "D",
    "date": 25,
    "time": "7:00 AM",
    "title": "Daily devotional",
    "wording": "Day 5 | Maundy Thursday. Take a moment to read today's devotional as we reflect on the events of Holy Week: [DAY 5 DEVOTIONAL LINK] (1 segment)",
    "reference": "",
    "setting": "",
    "research": "",
    "perspectives": ""
  },
  {
    "id": "event-28",
    "eventNumber": "28",
    "date": 25,
    "time": "10:00 AM",
    "title": "Passover Prep",
    "wording": "Jesus sends Peter and John into Jerusalem to prepare the Passover meal.",
    "reference": "Matthew 26:17–19; Mark 14:12–16; Luke 22:7–13.",
    "setting": "Thursday daytime (\"on the first day of Unleavened Bread, when they sacrificed the Passover lamb\").",
    "research": "Köstenberger & Taylor (Thursday, \"Preparations for the Passover\"), Osborne (on Matthew 26:17–19), and Bock (on Luke 22:7–13) explain the logistics and discrete nature of Thursday's Passover preparations. Because Deuteronomy 16:5–6 required the Passover meal to be eaten within the walls of Jerusalem, and because Judas was actively looking for an opportunity to betray him away from the crowds (Luke 22:6), Jesus sends Peter and John (named in Luke 22:8) ahead into the city with a prearranged signal—to follow a man carrying a jar of water (an unusual sight in a culture where women normally carried water jars) into the house he enters (Mark 14:13–15; Luke 22:10–12). By not naming the homeowner or location aloud in front of the Twelve, Jesus prevented Judas from alerting the chief priests before the Last Supper and Farewell Discourse could take place (Bock [on Luke 22:10]; Osborne [on Matthew 26:18]; Köstenberger & Taylor [Thursday]). Retaining the Original Time of 10:00 AM on Thursday morning gives Peter and John the needed daytime hours to walk from Bethany into Jerusalem, locate and ready the large furnished upper room, purchase the unleavened bread, bitter herbs, fruit sauce (charoseth), and wine, and sacrifice and roast the Passover lamb before evening.",
    "perspectives": "Evangelical scholars are divided over how to harmonize the Synoptic statements that Jesus and the disciples prepared and ate the Passover on Thursday (Matt 26:17–19; Mark 14:12–16; Luke 22:7–15) with the Johannine statements that on Friday morning the Jewish leaders wanted to avoid defilement \"so that they might eat the Passover\" (John 18:28) and that Pilate sentenced Jesus on \"the day of Preparation of the Passover\" (paraskeuē tou pascha, John 19:14). Carson (on John 13:1; 18:28; 19:14), Bock (Excursus 11, \"Last Supper: The Nature and Timing of the Meal\"), Osborne (on Matthew 26:17–19), and Köstenberger & Taylor (Thursday, fn. 1; \"Jesus's Final Days\" table) hold that Jesus ate a regular Passover meal on Thursday evening: they explain that \"eat the Passover\" in John 18:28 refers to the continuing festive peace-offerings (chagigah) eaten during the seven-day Feast of Unleavened Bread (which was merged with Passover in popular usage, Luke 22:1) and that paraskeuē tou pascha in John 19:14 means \"Friday of Passover week\" (with Carson, Bock, and Osborne also reviewing dual-calendar proposals in which Galileans/Pharisees reckoned the day from sunrise to sunrise and sacrificed lambs on Thursday while Judaeans/Sadducees reckoned from sunset to sunset and sacrificed on Friday). Conversely, France (on Mark 14:12–17; Matthew 26:17–19) prefers the view that the official temple lamb slaughter occurred on Friday afternoon and that Jesus deliberately held an anticipated Passover meal twenty-four hours early on Thursday evening (the start of Nisan 14 by sunset reckoning), which in France's reconstruction would place the disciples' room preparations after sunset on Thursday evening rather than on Thursday morning."
  },
  {
    "id": "event-29",
    "eventNumber": "29",
    "date": 25,
    "time": "6:00 PM",
    "title": "Footwashing",
    "wording": "Jesus washes His disciples' feet during the evening meal, teaching them to follow His example.",
    "reference": "John 13:1–20.",
    "setting": "Thursday evening after nightfall (roughly 6:45– 8:00 PM), during the early courses of the Passover supper.",
    "research": "Carson (on John 13:1–20) and Köstenberger & Taylor (Thursday, \"The Last Supper and Jesus's Cleansing of His Community\") establish the timing of the Last Supper and footwashing from two textual and legal markers: (1) Matthew 26:20 and Mark 14:17 state Opsias de genomenēs (\"When it was evening, he reclined at table with the twelve\"), and Jewish law (Deut 16:6; m. Pesachim 10:1) required the Passover meal to begin only after nightfall (sunset on Thursday was at 5:57 PM, with full nightfall arriving around 6:25–6:30 PM); and (2) John 13:2, 4 notes that Jesus rose from supper to wash their feet deipnou ginomenou (\"during supper / while supper was underway\") after the Twelve had already reclined on the U-shaped triclinium couches with dusty feet because no servant was present and none of the disciples had volunteered for the menial task upon arrival. Shifting from the Original Time of 6:00 PM (just three minutes after sunset, before nightfall or the start of the meal) to 7:15 PM allows Jesus and the Twelve to arrive at the Upper Room after dark, recline around the triclinium, and begin the opening courses of the supper before Jesus rises to wash their feet while Judas is still present at the table (John 13:10–11, 26).",
    "perspectives": "—"
  },
  {
    "id": "event-30",
    "eventNumber": "30",
    "date": 25,
    "time": "6:30 PM",
    "title": "Betrayal Foretold",
    "wording": "Jesus declares, \"One of you will betray Me.\" Judas departs into the night.",
    "reference": "Matthew 26:20–25; Mark 14:17–21; Luke 22:21–23; John 13:21–30.",
    "setting": "Thursday evening during the course of the Passover meal (roughly 7:30–8:30 PM).",
    "research": "Carson (on John 13:21–30) and Köstenberger & Taylor (Thursday, \"Seating Arrangements at the Last Supper\" diagram & Commentary) reconstruct the exact physical and temporal mechanics of this scene: while they are eating (esthiontōn autōn, Matt 26:21; Mark 14:18) and immediately after the footwashing and its explanation (Tauta eipōn, \"After saying these things,\" John 13:21), Jesus is troubled in his spirit and announces that one of them will betray him. Because the diners reclined on their left elbows around a three-sided triclinium with John in the place of honor to Jesus's right (\"reclining at table at Jesus's chest,\" John 13:23, 25) and Judas in the other seat of honor immediately to Jesus's left, Jesus could dip the morsel of bread (psōmion) into the common dish and hand it to Judas (John 13:26; Matt 26:23–25) while speaking quietly enough that the other disciples across the table thought he was instructing Judas as treasurer to buy provisions for the feast or give to the poor (John 13:28–29; Köstenberger & Taylor [Thursday]). Shifting from the Original Time of 6:30 PM to 7:45 PM (30 minutes after the 7:15 PM footwashing) matches John's dramatic timestamp as Judas exits immediately after receiving the morsel—\"And it was night\" (ēn de nyx, John 13:30)—while leaving Judas a realistic five-hour window (7:45 PM–1:10 AM) to alert the chief priests, muster the Roman cohort and temple police, and lead them to Gethsemane.",
    "perspectives": "Bock (on Luke 22:21–23), France (on Mark 14:17–25; Matthew 26:20–29), Osborne (on Matthew 26:20–29), and Köstenberger & Taylor (Thursday, fn. 5) note that whereas Matthew 26:21–25 and Mark 14:18–21 place the betrayal prediction before the institution of the bread and cup (and John 13:30 has Judas depart immediately after receiving the morsel), Luke 22:21–23 places the betrayal announcement after the bread and cup. Bock and Köstenberger & Taylor explain that Luke groups the table sayings topically to contrast Jesus's self-giving sacrifice with Judas's betrayal and to transition into the disciples' dispute over greatness in Luke 22:24–30."
  },
  {
    "id": "event-31",
    "eventNumber": "31",
    "date": 25,
    "time": "7:00 PM",
    "title": "Bread and Cup",
    "wording": "Jesus gives the bread and cup, declaring His body given and His blood poured out for them.",
    "reference": "Matthew 26:26–29; Mark 14:22–25; Luke 22:14–20; 1 Corinthians 11:23–26.",
    "setting": "Thursday evening near the conclusion of the Passover meal (roughly 8:00–9:00 PM).",
    "research": "France (on Matthew 26:26–29; Mark 14:22–25), Osborne (on Matthew 26:26–29), Bock (on Luke 22:14–20), and Köstenberger & Taylor (Thursday, \"The Final Passover: The Synoptics\") trace the institution of the Lord's Supper within the flow of the Passover meal: \"Now as they were eating (Esthiontōn de autōn), Jesus took bread, and after blessing it broke it and gave it to the disciples\" (Matt 26:26; Mark 14:22), declaring it his body given for them, and \"likewise the cup after they had eaten\" (meta to deipnēsai, Luke 22:20; 1 Cor 11:25), declaring it the new covenant in his blood poured out for many for the forgiveness of sins (Matt 26:28; cf. Exod 24:8; Jer 31:31–34). Osborne (on Matthew 26:26–27) and Bock (on Luke 22:17–20) explain how these elements align with the Passover liturgy: Luke's preliminary cup (Luke 22:17–18) corresponds to the first (or second) cup preceding the main course, the breaking of the unleavened bread opens the main meal, and the cup instituted \"after supper\" (Luke 22:20) corresponds to the third cup—the \"cup of blessing\" or redemption (cf. 1 Cor 10:16)—drunk at the conclusion of the meal. Shifting from the Original Time of 7:00 PM to 8:15 PM situates the institution of the bread and cup 30 minutes after the 7:45 PM betrayal announcement and departure of Judas, as the main Passover supper concludes.",
    "perspectives": "Commentators note two debates: (1) On whether the Last Supper was a regular Thursday Passover meal or an anticipated meal, see Event 28. (2) Commentators differ on whether Judas remained for the bread and cup: Carson (on John 13:30), Osborne (on Matthew 26:25–26), and Köstenberger & Taylor (Thursday) favor Judas departing after receiving the morsel in John 13:30 prior to the institution of the Lord's Supper (following Matthew's and Mark's sequence), whereas Bock (on Luke 22:19–23) and France (on Matthew 26:21–25) allow that Judas may have been present for the bread and cup as in Luke's sequence."
  },
  {
    "id": "event-33",
    "eventNumber": "33",
    "date": 25,
    "time": "7:30 PM",
    "title": "Farewell Discourse",
    "wording": "Jesus comforts His disciples and promises the Holy Spirit. He calls them to abide in Him.",
    "reference": "John 13:31–16:33; Luke 22:31–34.",
    "setting": "Thursday night in the Upper Room (and/or en route), spanning roughly 9:00–10:15 PM.",
    "research": "Carson (on John 13:31–16:33) and Köstenberger & Taylor (Thursday, \"The Farewell Discourse Begins\" & \"The Farewell Discourse Continues\") anchor the start of the Farewell Discourse in Judas's departure from the table: Hote oun exēlthen, legei Iēsous (\"When he had gone out, Jesus said, 'Now is the Son of Man glorified,'\" John 13:31). Across chapters 13–16, Jesus gives the new commandment to love one another (13:34–35), answers Peter's pledge to lay down his life by predicting his three denials before the rooster crows (13:36–38; paralleled in Luke 22:31–34 by Jesus's warning that Satan has demanded to sift the disciples like wheat and his assurance that he has prayed for Peter's faith not to fail), responds to questions from Thomas (14:5), Philip (14:8), and Judas not Iscariot (14:22), promises the Paraklētos or Spirit of truth (14:16–26; 15:26; 16:7–15), and teaches on the True Vine and the branches (15:1–17). Shifting from the Original Time of 7:30 PM (which left only 15 minutes for the entire four-chapter discourse in the original baseline) to 9:00 PM allows the Passover meal and institution of the Lord's Supper (Events 29– 32) to conclude first and provides a dedicated 75-minute window (9:00–10:15 PM) for this extensive farewell teaching before the closing hymn and departure to the Mount of Olives.",
    "perspectives": "Commentators discuss two harmonizing questions: (1) Because Jesus says, \"Rise, let us go from here\" (Egeiresthe, agōmen enteuthen) at the end of John 14:31 yet continues teaching in John 15–16 and praying in John 17 before crossing the Kidron in John 18:1, Carson (on John 14:31; 18:1) weighs two main explanations: either Jesus and the Eleven rose to prepare for departure at 14:31 but lingered in the Upper Room (or its courtyard) while Jesus delivered chapters 15–17 before exiting at 18:1, or they left the Upper Room at 14:31 and walked slowly toward the city gate while Jesus taught chapters 15–16 and prayed chapter 17 along the way. Köstenberger & Taylor (Thursday, fn. 21) prefer the en-route view, suggesting that the True Vine discourse (15:1– 17) may have been spoken while walking past vineyards or viewing the golden vine on the temple gates. Either spatial scenario fits within the 9:00–10:45 PM timeframe. (2) Regarding the predictions of Peter's denials in John 13:36–38 and Luke 22:31–34 (in the Upper Room) versus Matthew 26:31–35 and Mark 14:27–31 (on the walk to Olivet after the hymn), Köstenberger & Taylor (Thursday, fn. 30) and Osborne (on Matthew 26:31–35) note that Jesus likely warned the insistent Peter twice—first during the Upper Room conversation and again on the road to Gethsemane (Event 35)—while France (on Mark 14:27–31) and Bock (on Luke 22:31–34) also allow for a single prediction placed topically by the Evangelists."
  },
  {
    "id": "event-36",
    "eventNumber": "36",
    "date": 25,
    "time": "7:45 PM",
    "title": "High Priestly Prayer",
    "wording": "Jesus lifts His eyes to heaven and prays for His disciples and all who will believe in Him.",
    "reference": "John 17:1–26.",
    "setting": "Thursday late night at the conclusion of the Farewell Discourse, immediately before crossing the Kidron Valley into Gethsemane (roughly 10:45–11:10 PM).",
    "research": "Carson (on John 17:1–26) and Köstenberger & Taylor (Thursday, \"The Farewell Discourse Continues\") anchor the High Priestly Prayer in John's explicit literary sequence: \"When Jesus had spoken these words, he lifted up his eyes to heaven, and said, 'Father, the hour has come'\" (John 17:1), and immediately after the prayer concludes, \"When Jesus had spoken these words, he went out with his disciples across the brook Kidron\" (John 18:1). In the longest recorded prayer of Jesus in the New Testament, he intercedes for his own glorification (17:1–5), for the Eleven's preservation, unity, and sanctification in the truth (17:6–19), and for all future believers who will believe in him through their witness (17:20– 26). Shifting from the Original Time of 7:45 PM (which left only five minutes before Gethsemane in the original baseline) to 10:45 PM situates this climactic prayer after the meal, Farewell Discourse, and hymn, and immediately prior to the 11:10 PM crossing of the Kidron Valley into Gethsemane.",
    "perspectives": "As noted in Event 33, Carson (on John 14:31; 17:1; 18:1) and Köstenberger & Taylor (Thursday, fn. 21) discuss whether Jesus prayed John 17 just before stepping out of the Upper Room or while pausing with the disciples in Jerusalem (such as near the temple courts or eastern city gate) right before descending into the Kidron ravine in John 18:1."
  },
  {
    "id": "event-38",
    "eventNumber": "38",
    "date": 25,
    "time": "8:00 PM",
    "title": "Gethsemane Vigil",
    "wording": "In Gethsemane, Jesus prays in deep sorrow while His disciples sleep.",
    "reference": "Matthew 26:36–46; Mark 14:32–42; Luke 22:40–46.",
    "setting": "Late Thursday night into early Friday morning in Gethsemane (roughly 11:30 PM–1:10 AM).",
    "research": "France (on Mark 14:32–42; Matthew 26:36–46), Osborne (on Matthew 26:36–46), Bock (on Luke 22:40–46), and Köstenberger & Taylor (Thursday, \"The Garden of Gethsemane\") trace the structure and duration of the Gethsemane vigil. Upon arriving at the garden around 11:30 PM, Jesus leaves eight disciples near the entrance (\"Sit here, while I go over there and pray,\" Matt 26:36) and takes his inner circle—Peter, James, and John—farther into the olive grove, sharing his deep anguish (\"My soul is very sorrowful, even to death; remain here, and watch with me,\" Matt 26:38; Mark 14:34) before withdrawing \"about a stone's throw\" (Luke 22:41) and falling on his face in prayer. When he returns after his first extended season of prayer to find the exhausted disciples sleeping, he asks Peter, \"So, could you not watch with me one hour (mian hōran)?\" (Matt 26:40; Mark 14:37)— indicating a sustained late-night vigil across the three prayer cycles rather than a brief five- minute pause. Shifting from the Original Time of Thursday 7:50 PM to 11:30 PM resolves the severe compression in the original schedule (which had placed the entire evening from the footwashing through the arrest between 6:00 PM and 8:00 PM, followed by an eleven- hour gap until 7:00 AM Friday) and initiates a realistic 100-minute garden vigil (11:30 PM– 1:10 AM) leading into the overnight arrest and Jewish trials.",
    "perspectives": "Köstenberger & Taylor (Thursday, fn. 37) and Bock (on Luke 22:43–44) discuss the text- critical debate over Luke 22:43–44 (the angel strengthening Jesus and his sweat becoming like great drops of blood): Köstenberger & Taylor judge the verses probably absent from Luke's original text based on their omission in several early Alexandrian manuscripts (𝔓75\\mathfrak{P}^{75}, B, W), whereas Bock weighs the early manuscript and patristic support and argues for their inclusion as original to Luke. Additionally, Bock (on Luke 22:40–46) notes that Luke summarizes the Gethsemane prayer in a single cycle, whereas Matthew 26:36–46 and Mark 14:32–42 explicitly present three prayer-and-return cycles."
  },
  {
    "id": "event-39",
    "eventNumber": "39",
    "date": 26,
    "time": "12:10 AM",
    "title": "\"Not My Will\"",
    "wording": "Jesus submits to His Father and prays, \"Yet not My will, but Yours be done.\"",
    "reference": "Matthew 26:39, 42; Mark 14:36; Luke 22:42.",
    "setting": "During the sustained Gethsemane prayer cycles just after midnight (early Friday morning).",
    "research": "France (on Mark 14:35–41; Matthew 26:39–44), Osborne (on Matthew 26:39–44), Bock (on Luke 22:42), and Köstenberger & Taylor (Thursday, \"The Garden of Gethsemane\") highlight the internal progression across the three prayer cycles in Gethsemane: in the first cycle, Jesus falls on his face and asks if it is possible for the cup of divine wrath (cf. Isa 51:17–23; Jer 25:15–18) to pass from him, while submitting, \"nevertheless, not as I will, but as you will\" (Matt 26:39; Mark 14:35–36; Luke 22:42); after returning to find Peter, James, and John asleep and rebuking Peter for not watching \"one hour\" (Matt 26:40; Mark 14:37), Jesus goes away a second time (ek deuterou, Matt 26:42) and prays with settled resolve, \"My Father, if this cannot pass unless I drink it, your will be done,\" before praying the same words a third time (ek tritou, Matt 26:44). Shifting from the Original Time of Thursday 7:55 PM to 12:10 AM on Friday—40 minutes into the garden vigil and an hour before the 1:10 AM arrest—situates Jesus's second and third prayer cycles right after the midnight transition from the second Roman night watch (mesonuktion, 9:00 PM–12:00 AM) into the third watch (alektorophōnia, 12:00–3:00 AM; cf. Mark 13:35; Köstenberger & Taylor [Friday, \"Jewish Reckoning of Time\"]).",
    "perspectives": "—"
  },
  {
    "id": "event-40",
    "eventNumber": "40",
    "date": 26,
    "time": "1:10 AM",
    "title": "Betrayal & Arrest",
    "wording": "Judas betrays Jesus with a kiss. Jesus is arrested, and His disciples flee.",
    "reference": "Matthew 26:47–50, 55–56; Mark 14:43–46, 48–52; Luke 22:47–48, 52– 53; John 18:2–9, 12.",
    "setting": "Overnight in the dead of night (after midnight, early Friday morning).",
    "research": "Köstenberger & Taylor (Scripture Guide; Friday, \"The Betrayal and Arrest of Jesus\"), Carson (on John 18:2–9, 12), France (on Mark 14:43–52; Matthew 26:47–56), Osborne (on Matthew 26:47–56), and Bock (on Luke 22:47–53) trace the arrival of the arresting force in the dead of night (\"perhaps after midnight, early Friday morning,\" Köstenberger & Taylor [Scripture Guide; Friday]). Immediately as Jesus finishes waking the sleeping disciples at the end of his third prayer cycle (\"Rise, let us be going; see, my betrayer is at hand. While he was still speaking [Eti autou lalountos], Judas came,\" Matt 26:46–47; Mark 14:42–43), Judas arrives with lanterns and torches (John 18:3—needed even under the Passover full moon to search beneath the dark canopy of the olive trees and inside garden grottoes, Carson [on John 18:3]) leading a detachment of Roman soldiers (speira) under their tribune (chiliarchos, John 18:12) alongside temple police officers and servants sent by the chief priests and elders. After Judas identifies Jesus in the darkness with the prearranged sign of a kiss (Matt 26:48–49) and Jesus steps forward in sovereign authority—causing the arresting party to draw back and fall to the ground at his declaration Egō eimi (\"I am he,\" John 18:4–6) and securing his disciples' safe release (18:8–9)—the soldiers seize Jesus and the disciples flee into the night (Matt 26:56; Mark 14:50). Shifting the arrest from the Original Time of Thursday 8:00 PM to 1:10 AM on Friday gives Judas the necessary hours after his 7:45 PM departure from the Upper Room to assemble the Roman cohort and temple police, accommodates the late-night Gethsemane vigil, and initiates the overnight Jewish trial sequence leading to daybreak (Matt 27:1; Mark 15:1).",
    "perspectives": "—"
  },
  {
    "id": "event-42",
    "eventNumber": "42",
    "date": 26,
    "time": "1:50 AM",
    "title": "Annas & Caiaphas",
    "wording": "Jesus is taken for questioning before Annas and then Caiaphas, the high priest.",
    "reference": "John 18:12–14, 19–24; Matthew 26:57– 66; Mark 14:53–64; Luke 22:54.",
    "setting": "Overnight following the arrest in Gethsemane (roughly 1:45–3:00 AM).",
    "research": "Carson (on John 18:12–14, 19–24) and Köstenberger & Taylor (Friday, \"The Jewish Trial of Jesus [Phase 1]: Informal\" & \"From the Garden of Gethsemane to the Palace of the High Priest\" map; Glossary; Insert) reconstruct both the travel time from Gethsemane and the reason Jesus was brought \"first to Annas\" (prōton pros Hannan, John 18:13—recorded only in John). Marching a bound prisoner at night from Gethsemane across the Kidron ravine and up the steep eastern slope into Jerusalem's Upper City—where the high-priestly compound (plausibly identified with the 6,500-square-foot Palatial Mansion excavated opposite the southwest corner of the Temple Mount, Köstenberger & Taylor [Friday, fn. 30; Insert]) stood roughly 0.75 to 1 mile uphill— required 25 to 35 minutes on foot, placing their arrival around 1:50 AM. Although deposed by the Romans in AD 15, Annas remained the patriarch of the high-priestly family (with five sons and his son-in-law Caiaphas holding the office) and still bore the revered title \"high priest\" (John 18:19, 22; cf. Luke 3:2; Köstenberger & Taylor [Friday, fn. 15; Glossary, \"Annas\"]). Annas conducts a preliminary informal hearing regarding Jesus's disciples and teaching (John 18:19–23)—buying time while messengers wake and summon a quorum of the Sanhedrin across Jerusalem—before sending Jesus bound across the courtyard to Caiaphas (John 18:24; Matt 26:57; Mark 14:53). Shifting from the Original Time of 7:00 AM (which had compressed the entire Jewish trial, Peter's denials, Pilate's trial, Herod's trial, and the march to Golgotha into a single two-hour window between 7:00 and 9:00 AM) to 1:50 AM honors the combined Gospel witness that the arrest, the initial high-priestly proceedings (before Annas in John and Caiaphas in Matthew and Mark), and Peter's three denials before the rooster crowed all occurred overnight prior to the daybreak transition recorded across all four Gospels (Matt 27:1; Mark 15:1; Luke 22:66; John 18:28).",
    "perspectives": "Whereas Carson (on John 18:12–24), Osborne (on Matthew 26:57–68), and Köstenberger & Taylor (Friday) distinguish three stages in the Jewish proceedings—(1) the preliminary hearing before Annas (John 18:13–23), (2) the night trial before Caiaphas and the gathered Sanhedrin (Matt 26:57–66; Mark 14:53–64), and (3) the formal post-sunrise ratification (Matt 27:1; Mark 15:1)—France (on Mark 14:53–65; Matthew 26:57–68) argues for a continuous-inquiry model in which informal nocturnal questioning and witness interviews ran through the night into a single formal Sanhedrin judgment at dawn, and Bock (on Luke 22:54–71) notes that Luke summarizes and conflates the Jewish proceedings into the daybreak Sanhedrin examination (Luke 22:66–71; cf. Köstenberger & Taylor [Friday, fn. 17]) after narrating Peter's overnight denials."
  },
  {
    "id": "event-43",
    "eventNumber": "43",
    "date": 26,
    "time": "3:05 AM",
    "title": "First Denial",
    "wording": "In the high priest's courtyard, Peter denies knowing Jesus for the first time.",
    "reference": "Matthew 26:69–70; Mark 14:66–68; Luke 22:55–57; John 18:15–18.",
    "setting": "Overnight in the high-priestly courtyard near the boundary of the third and fourth night watches (~3:00 AM).",
    "research": "Carson (on John 18:15–18), France (on Mark 14:54, 66–68; Matthew 26:58, 69–70), Osborne (on Matthew 26:69–70), Bock (on Luke 22:54–57), and Köstenberger & Taylor (Friday, \"Peter Denies Jesus\" & fn. 23, 30) highlight the spatial and temporal cues that anchor Peter's first denial in the night hours: (1) having trailed the arresting posse \"at a distance\" (Matt 26:58; Mark 14:54; Luke 22:54) and gained entry to the high priest's compound through \"another disciple\" (likely John) speaking to the servant girl watching the door (John 18:15–16), Peter descends the steps into the central courtyard (\"below in the courtyard,\" Mark 14:66; Köstenberger & Taylor [Friday, fn. 30]); (2) because the night air at Jerusalem's elevation was cold (hoti psychos ēn, John 18:18), the guards and servants had kindled a charcoal fire (anthrakian), whose firelight illuminated Peter's face as he sat warming himself (Luke 22:55–56); and (3) when the servant girl doorkeeper recognizes him and Peter denies knowing Jesus before them all, he retreats toward the entrance gateway (proaulion) and Mark 14:68 notes that \"the rooster crowed\" for the first time. Shifting from the Original Time of 7:10 AM (nearly two hours after sunrise) to 3:05 AM aligns this first rooster crow with the close of the third Roman night watch (alektorophōnia, \"cockcrow,\" 12:00–3:00 AM) and sets up the roughly 90-minute span to the third denial (\"after an interval of about an hour,\" Luke 22:59) before dawn.",
    "perspectives": "Carson (on John 18:15–27) and Köstenberger & Taylor (Friday, fn. 23) note that John narrates Peter's first denial (18:15–18) before Annas's interrogation and transfer of Jesus to Caiaphas (18:19–24), whereas Matthew 26:69–75 and Mark 14:66–72 group all three denials after Caiaphas's examination, and Luke 22:55–62 groups all three denials before the dawn Sanhedrin session. Carson and Köstenberger & Taylor explain that because the courtyard denials and the upstairs examinations occurred simultaneously across the same shared compound, Matthew, Mark, and Luke narrated the trial and courtyard scenes in topical blocks, whereas John interleaved them to highlight the simultaneous contrast between Jesus's faithful witness inside and Peter's denials outside."
  },
  {
    "id": "event-44",
    "eventNumber": "44",
    "date": 26,
    "time": "3:25 AM",
    "title": "Second Denial & Trial",
    "wording": "Peter denies Jesus a second time. Inside, Jesus remains silent before His false accusers.",
    "reference": "Matthew 26:59–63a, 71–72; Mark 14:55–60, 69–70a; Luke 22:58; John 18:25.",
    "setting": "Overnight, \"a little later\" during the high- priestly interrogation before Caiaphas.",
    "research": "Bock (on Luke 22:58), France (on Mark 14:55–60, 69–70; Matthew 26:59–63, 71–72), Osborne (on Matthew 26:59–63, 71–72), Carson (on John 18:25), and Köstenberger & Taylor (Friday, \"The Jewish Trial of Jesus [Phase 2]: More Formal\" & \"Peter Denies Jesus\") point to the explicit short-interval markers in Luke 22:58 (Kai meta brachy, \"And a little later\") and Mark 14:70 (meta mikron, \"after a little while\") that separate the first and second denials. Having retreated from the central courtyard toward the darkened entrance porch (pylōna, Matt 26:71; proaulion, Mark 14:68) after the first maid's challenge at 3:05 AM, yet returning to stand and warm himself by the fire (John 18:25), Peter is spotted again \"a little later\" (3:25 AM) by the maid, another servant girl (Matt 26:71), and bystanders, prompting his second denial backed by an oath (\"I do not know the man,\" Matt 26:72). Simultaneously, inside the reception hall across the courtyard, Caiaphas and the gathered Sanhedrin spend this 3:00–4:30 AM window parading successive false witnesses whose testimonies fail to agree under Deuteronomy 17:6 and 19:15—even when two come forward twisting Jesus's early saying from John 2:19 about destroying and raising the temple in three days—while Jesus remains silent in fulfillment of Isaiah 53:7 (Matt 26:59– 63a; Mark 14:55–61a; Köstenberger & Taylor [Friday, fn. 16]). Shifting from the Original Time of 7:20 AM to 3:25 AM places this second denial 20 minutes (\"a little later\") after the 3:05 AM first denial and roughly an hour before the 4:35 AM third denial (Luke 22:59).",
    "perspectives": "Osborne (on Matthew 26:71), France (on Mark 14:69; Matthew 26:71), Bock (on Luke 22:58), and Carson (on John 18:25) note that the four Gospels highlight different speakers in the second denial: the same servant girl speaking to the bystanders (Mark 14:69), \"another servant girl\" speaking to the bystanders (Matt 26:71), \"someone else\" [masculine heteros] addressing Peter (Luke 22:58), and plural \"they said to him\" (John 18:25). All four commentators explain that once the maids pointed Peter out, multiple people in the courtyard group joined in at once to question him."
  },
  {
    "id": "event-45",
    "eventNumber": "45",
    "date": 26,
    "time": "4:35 AM",
    "title": "Third Denial & Crow",
    "wording": "Peter denies Jesus a third time. A rooster crows. Jesus looks at Peter, who weeps bitterly.",
    "reference": "Matthew 26:73–75; Mark 14:70b–72; Luke 22:59–62; John 18:26–27.",
    "setting": "Pre-dawn, roughly one hour after the second denial.",
    "research": "Bock (on Luke 22:59–62), Carson (on John 18:26–27), France (on Mark 14:70–72; Matthew 26:73–75), Osborne (on Matthew 26:73–75), and Köstenberger & Taylor (Friday, \"Peter Denies Jesus\" & fn. 28–30) anchor the timing of the third denial in Luke's explicit interval marker in Luke 22:59: Kai diastasēs hōsei hōras mias (\"And after an interval of about an hour still another insisted, saying, 'Certainly this man also was with him, for he too is a Galilean'\"). As Peter tries to blend in with the courtyard crowd during the hour following his second denial (3:25–4:35 AM), his distinctive northern Galilean pronunciation of Aramaic gutturals betrays him to the bystanders (Matt 26:73; Mark 14:70; France [Introduction, \"Galilee and Jerusalem\"]), and a relative of Malchus—whose ear Peter had cut off in Gethsemane three hours earlier—presses him directly: \"Did I not see you in the garden with him?\" (John 18:26). Panicked by the threat of arrest for his sword attack in the garden, Peter invokes a curse on himself and swears (katathematizein kai omnyein, Matt 26:74; Mark 14:71), \"I do not know this man of whom you speak!\" Immediately, while he is still speaking, the rooster crows a second time (Mark 14:72; Luke 22:60), and \"the Lord turned and looked at Peter\" (Luke 22:61)—either through the window of the reception hall overlooking the courtyard or while being led across the courtyard by the guards at the close of Caiaphas's night interrogation (Köstenberger & Taylor [Friday & fn. 30]; Bock [on Luke 22:61]). Remembering Jesus's word, Peter goes out into the night and weeps bitterly (Matt 26:75; Luke 22:62). Shifting from the Original Time of 7:30 AM to 4:35 AM honors Luke's \"interval of about an hour\" after the 3:25 AM second denial and places the climactic rooster crow in the pre-dawn hours prior to the 5:27 AM sunrise.",
    "perspectives": "Köstenberger & Taylor (Friday, fn. 29), France (on Mark 14:68, 72), and Osborne (on Matthew 26:74–75) note that Mark alone records two rooster crowings (Mark 14:30, 68, 72), whereas Matthew, Luke, and John mention only the decisive crow after the third denial; Köstenberger & Taylor and Osborne explain that Mark preserves the fuller Petrine detail while the other Evangelists focus on the second, climactic crowing before dawn."
  },
  {
    "id": "event-46",
    "eventNumber": "46",
    "date": 26,
    "time": "4:50 AM",
    "title": "Custody Mockery",
    "wording": "Jesus affirms that He is the Messiah. Condemned for blasphemy, He is mocked and struck.",
    "reference": "Matthew 26:63b–68; Mark 14:61b–65; Luke 22:63–65.",
    "setting": "Pre-dawn in high-priestly custody following Caiaphas's night interrogation.",
    "research": "Bock (on Luke 22:63–65), France (on Mark 14:61–65; Matthew 26:63–68), Osborne (on Matthew 26:63–68), and Köstenberger & Taylor (Friday, \"The Jewish Trial of Jesus [Phase 2]: More Formal\") show how the Synoptic timelines converge in the pre-dawn hour between 4:35 AM and 5:45 AM: inside the hall, Caiaphas breaks the deadlock of contradictory witnesses by putting Jesus under oath (\"I adjure you by the living God, tell us if you are the Christ, the Son of God,\" Matt 26:63), eliciting Jesus's climactic affirmation combining Psalm 110:1 and Daniel 7:13 (\"I am, and you will see the Son of Man seated at the right hand of Power, and coming with the clouds of heaven,\" Mark 14:62; Matt 26:64). Tearing his robes, Caiaphas declares that Jesus has uttered blasphemy, and the council condemns him as deserving death (Matt 26:65–66; Mark 14:63–64). Right as the night session adjourns to await legal daybreak and Jesus is handed over to the temple police guards—allowing Jesus to turn and look at Peter at 4:35 AM (Luke 22:61) as Peter flees— the men holding Jesus in custody (hoi synechontes auton, Luke 22:63) fill the remaining pre-dawn hour (4:50 AM) before the 5:45 AM dawn ratification by spitting in his face, blindfolding him, striking him, and mocking his prophetic claims (\"Prophesy to us, you Christ! Who is it that struck you?\" Matt 26:67–68; Mark 14:65; Luke 22:63–65) in fulfillment of Isaiah 50:6 and 52:14 (Köstenberger & Taylor [Friday]). Shifting from the Original Time of 7:40 AM to 4:50 AM situates this custody abuse in its proper pre-dawn setting between Peter's third denial (4:35 AM) and the daybreak Sanhedrin session (5:45 AM).",
    "perspectives": "Bock (on Luke 22:63–71) and Köstenberger & Taylor (Friday, fn. 17, 23) note that Luke places the guards' mockery (22:63–65) before narrating the Sanhedrin's questioning at daybreak (22:66–71), whereas Matthew 26:67–68 and Mark 14:65 place the mockery immediately after Caiaphas's night interrogation. Bock and Köstenberger & Taylor explain that Luke summarized and conflated the phases of the Jewish trial into the dawn session while keeping the pre-dawn custody abuse in its chronological place between Peter's 4:35 AM exit and daybreak."
  },
  {
    "id": "event-47",
    "eventNumber": "47",
    "date": 26,
    "time": "5:45 AM",
    "title": "Dawn Sanhedrin",
    "wording": "At daybreak, the Sanhedrin confirms its verdict and sends Jesus bound to Pilate.",
    "reference": "Matthew 27:1–2; Mark 15:1; Luke 22:66–23:1; John 18:28.",
    "setting": "Daybreak / shortly after sunrise (~5:27 AM).",
    "research": "Köstenberger & Taylor (Friday, \"The Jewish Trial of Jesus [Phase 3]: The Final Verdict\"), France (on Mark 15:1; Matthew 27:1–2), Osborne (on Matthew 27:1–2), Bock (on Luke 22:66–71), and Carson (on John 18:28) emphasize the unanimous four-Gospel convergence on daybreak here: Prōias de genomenēs (\"When morning came,\" Matt 27:1), Kai euthys prōi (\"And as soon as it was morning,\" Mark 15:1), Kai hōs egeneto hēmera (\"When day came,\" Luke 22:66), and ēn de prōi (\"It was early morning,\" John 18:28). Because Jewish legal custom required capital proceedings to be ratified during daylight hours (cf. m. Sanhedrin 4:1; Osborne [on Matthew 27:1]; Köstenberger & Taylor [Friday]) and because the chief priests were eager to bring Jesus before Pilate as early as possible before the city crowds stirred, the council reconvenes right after the 5:27 AM sunrise to confirm the death verdict, formulate the political charge of kingship/sedition for the Roman tribunal, and march Jesus bound to Pilate's headquarters. Shifting from the Original Time of 7:50 AM to 5:45 AM honors the explicit \"as soon as it was morning\" Gospel markers and opens a realistic three-hour window (5:45–9:00 AM) for the multi-stage Roman trials before Pilate and Herod prior to the 9:00 AM crucifixion.",
    "perspectives": "As noted in Event 42, France (on Mark 15:1; Matthew 27:1) views this dawn consultation as the conclusion of a single continuous overnight inquiry rather than a separate formal session, whereas Osborne (on Matthew 27:1) and Köstenberger & Taylor (Friday) view it as the third and final stage of the Jewish trial ratifying the night verdict after sunrise, and Bock (on Luke 22:66–71) notes that Luke focuses his summary of the Sanhedrin's christological questioning at this daybreak session."
  },
  {
    "id": "event-48",
    "eventNumber": "48",
    "date": 26,
    "time": "6:15 AM",
    "title": "Death of Judas",
    "wording": "Seeing Jesus condemned, Judas is filled with remorse, returns the silver and takes his own life. Day 6 | Good Friday. Take a moment to read today's devotional as we reflect on the events of Holy Week: [DAY 6 DEVOTIONAL LINK] (2 segments)",
    "reference": "Matthew 27:3–10 (cf. Acts 1:18–19).",
    "setting": "Friday early morning following the dawn Sanhedrin condemnation (with the priests' purchase of the field unfolding subsequently).",
    "research": "Osborne (on Matthew 27:3–10), France (on Matthew 27:3–10), and Köstenberger & Taylor (Friday, \"Judas Hangs Himself\") point to Matthew's temporal connector Tote idōn Ioudas ho paradidous auton hoti katekrithē (\"Then when Judas, his betrayer, saw that Jesus was condemned, he changed his mind,\" Matt 27:3), which ties the onset of Judas's remorse directly to the conclusion of the 5:45 AM dawn Sanhedrin session and the leading of Jesus in chains toward Pilate's headquarters (Matt 27:1–2). Having stayed up through the night watching the outcome of his betrayal, Judas sees the bound prisoner led away around 6:00 AM, brings the thirty pieces of silver back to the chief priests and elders at the temple (6:15 AM), and confesses, \"I have sinned by betraying innocent blood\" (Matt 27:4). Callously rebuffed by the priests (\"What is that to us? See to it yourself\"), Judas hurls the silver coins into the temple sanctuary (naos) and departs to hang himself (27:5), while the scrupulous chief priests refuse to put \"blood money\" into the temple treasury (cf. Deut 23:18) and instead take counsel to buy the potter's field as a burial place for strangers, fulfilling Jeremiah 19:1–14 and Zechariah 11:11–13 (27:6–10; Köstenberger & Taylor [Friday & fn. 35–36]; Osborne [on Matthew 27:6–10]).",
    "perspectives": "Osborne (on Matthew 27:3–10), France (on Matthew 27:3–10), and Köstenberger & Taylor (Friday, fn. 33) note two harmonizing details: (1) While Judas's remorse and return of the silver were triggered by the dawn condemnation on Friday morning, Matthew uses topical \"story time\" to complete Judas's entire narrative arc here before beginning Pilate's trial— including the chief priests' subsequent legal counsel to purchase the Potter's Field (Field of Blood), which unfolded after that morning. (2) Regarding the manner of Judas's death in Matthew 27:5 (\"he went and hanged himself\") and Acts 1:18 (\"falling headlong he burst open in the middle and all his bowels gushed out\"), Köstenberger & Taylor (Friday, fn. 33) and Osborne (on Matthew 27:5) explain that the accounts are complementary: Judas hanged himself (Matt 27:5), and his suspended body subsequently fell (either when the rope or branch broke or after decomposing) and burst open on the rocks below (Acts 1:18)."
  },
  {
    "id": "event-50",
    "eventNumber": "50",
    "date": 26,
    "time": "6:50 AM",
    "title": "Trial before Herod",
    "wording": "Pilate sends Jesus to Herod. Jesus remains silent as Herod questions Him. Herod mocks Him.",
    "reference": "Luke 23:6–12.",
    "setting": "Friday early morning between roughly 6:50 AM and 7:25 AM.",
    "research": "Bock (on Luke 23:6–12) and Köstenberger & Taylor (Friday, \"The Roman Trial of Jesus [Phase 2]: Herod Antipas\", fn. 51, & \"From Pontius Pilate to Herod Antipas\" map; Insert) reconstruct the travel and interview logistics of this uniquely Lukan phase of the Roman trial: when Pilate's initial not-guilty declaration at ~6:45 AM provokes the chief priests to shout that Jesus has been stirring up the people \"from Galilee even to this place\" (Luke 23:4–5), Pilate learns that Jesus is a Galilean under the jurisdiction of Herod Antipas (tetrarch of Galilee, who was in Jerusalem for the Passover) and sends Jesus to him (23:6– 7). Because Herod Antipas resided at the Hasmonean Palace overlooking the Tyropoeon Valley—just a 10-minute walk eastward from Herod's Palace (Köstenberger & Taylor [Friday, fn. 51; Insert])—shifting this event from the Original Time of 8:00 AM to 6:50 AM allows a realistic 35-minute working interval (6:50–7:25 AM) for the 10-minute walk there, Herod questioning the silent Jesus \"at some length\" (en logois hikanois, Luke 23:9) while the chief priests vehemently accuse him (23:10), Herod and his soldiers treating him with contempt and arraying him in splendid royal clothing (23:11), and the 10-minute march back to Pilate by 7:25 AM.",
    "perspectives": "—"
  },
  {
    "id": "event-52",
    "eventNumber": "52",
    "date": 26,
    "time": "7:30 AM",
    "title": "Barabbas Demanded",
    "wording": "Pilate finds Jesus innocent, but the crowd demands Barabbas' release and Jesus' crucifixion.",
    "reference": "Matthew 27:15–23; Mark 15:6–14; Luke 23:13–23; John 18:38b–40.",
    "setting": "Friday morning before Pilate's tribunal.",
    "research": "France (on Mark 15:6–14; Matthew 27:15–23), Osborne (on Matthew 27:15–23), Bock (on Luke 23:13–23), Carson (on John 18:38b–40), and Köstenberger & Taylor (Friday, \"Barabbas\" & \"The Call for Crucifixion\") trace how the Barabbas episode fits into the morning progression: while Jesus was being shuttled between Pilate and Herod (6:30–7:25 AM), a local Jerusalem crowd—likely including supporters of the imprisoned insurrectionist and murderer Barabbas (Köstenberger & Taylor [Glossary, \"Barabbas\"]; France [on Mark 15:8])—\"came up\" (anabas ho ochlos, Mark 15:8) to the praetorium to request the customary Passover prisoner release. Perceiving that the chief priests had delivered Jesus up out of envy (Matt 27:18; Mark 15:10) and noting that neither he nor Herod found any capital guilt in him (Luke 23:14–15), Pilate offers to release \"the King of the Jews.\" After the brief pause during which his wife's warning arrives (7:25 AM, Matt 27:19) and the chief priests lobby the crowd (Matt 27:20; Mark 15:11), Pilate asks for their decision at 7:30 AM (\"Which of the two do you want me to release for you?\" Matt 27:21)—triggering the crowd's demand for Barabbas (ironically meaning \"son of the father,\" Köstenberger & Taylor [Friday, fn. 54]; Osborne [on Matthew 27:16]) and the first cries of \"Crucify him!\" (Matt 27:21–23; Mark 15:12–14; Luke 23:18–23; John 18:40). Shifting 40 minutes earlier from the Original Time of 8:10 AM to 7:30 AM leaves the necessary 90-minute window before the 9:00 AM crucifixion for the two-stage flogging/scourging, Pilate's final exchanges with Jesus and the priests, the sentencing at Gabbatha, and the march to Golgotha.",
    "perspectives": "—"
  },
  {
    "id": "event-53",
    "eventNumber": "53",
    "date": 26,
    "time": "7:40 AM",
    "title": "Flogging & Mockery",
    "wording": "Jesus is flogged and crowned with thorns. Soldiers mock Him, shouting, \"Hail, King of the Jews!\"",
    "reference": "John 19:1–3 (cf. Luke 23:16, 22; Matthew 27:27–30; Mark 15:16–19).",
    "setting": "Friday morning inside the Roman praetorium (roughly 7:40–8:00 AM).",
    "research": "Carson (on John 19:1–3) and Köstenberger & Taylor (Friday, \"The Call for Crucifixion\" & fn. 60) anchor this punishment in John's sequence: immediately after the crowd rejects his amnesty offer and demands Barabbas (John 18:40), \"Then Pilate took Jesus and flogged (emastigōsen) him. And the soldiers twisted together a crown of thorns and put it on his head and arrayed him in a purple robe. They came up to him, saying, 'Hail, King of the Jews!' and struck him with their hands\" (John 19:1–3). Carson (on John 19:1–5) and Köstenberger & Taylor (Friday & fn. 60) explain that Pilate ordered this pre-verdict flogging —likely a lighter Roman fustigatio beating rather than the horrific verberatio scourging that accompanied a death sentence—in an attempt to carry out his repeated proposal in Luke 23:16, 22 (\"I will therefore punish [paideusas] and release him\"), hoping that parading the bloodied, mocked prisoner before the crowd would satisfy their hostility and allow him to release Jesus (John 19:4–5). Shifting 40 minutes earlier from the Original Time of 8:20 AM to 7:40 AM (10 minutes after the 7:30 AM Barabbas demand) provides a 20-minute window for this flogging and soldiers' mockery inside the praetorium before Pilate brings Jesus back outside at 8:00 AM.",
    "perspectives": "Carson (on John 19:1–3) and Köstenberger & Taylor (Friday, fn. 60, 79) favor a two-flogging reconstruction in which this lighter pre-verdict fustigatio in John 19:1–3 (aimed at release; cf. Luke 23:16, 22) was followed after the final condemnation by the severe post-verdict verberatio scourging in Matthew 27:26 and Mark 15:15 (Event 55), while noting that the soldiers' mockery with the crown of thorns and purple/scarlet robe in John 19:2–3 and Matthew 27:27–30 / Mark 15:16–19 may represent either two episodes of mockery or different narrative placements of the same mockery. Osborne (on Matthew 27:26) identifies Matthew's post-verdict scourging as the severe verberatio, while France (on Mark 15:15–20; Matthew 27:26–31) notes the different placements in John and the Synoptics and leaves open whether one or two floggings occurred."
  },
  {
    "id": "event-55",
    "eventNumber": "55",
    "date": 26,
    "time": "8:10 AM",
    "title": "Handwashing, Scourging & Verdict",
    "wording": "Pilate washes his hands, releases Barabbas and hands Jesus over to be crucified.",
    "reference": "Matthew 27:24–26; Mark 15:15; Luke 23:24–25; John 19:16a.",
    "setting": "Friday morning from the final verdict through the post-sentence scourging and preparations for the march to Golgotha (roughly 8:10–8:35 AM).",
    "research": "Osborne (on Matthew 27:24–26), France (on Matthew 27:24–26; Mark 15:15), Bock (on Luke 23:24–25), Carson (on John 19:16a), and Köstenberger & Taylor (Friday, \"The Final Verdict\") trace the conclusion of the Roman trial: seeing that he is gaining nothing and that a riot is beginning, Pilate takes water and washes his hands before the crowd (adopting a Jewish symbolic gesture of disclaiming bloodguilt, cf. Deut 21:6–9; Ps 26:6; Osborne [on Matthew 27:24]), declaring, \"I am innocent of this man's blood; see to it yourselves,\" to which the people answer, \"His blood be on us and on our children!\" (Matt 27:24–25). Capitulating to their demand, Pilate releases the insurrectionist Barabbas, subjects Jesus to the brutal pre-crucifixion scourging (phragellōsas, Matt 27:26; Mark 15:15—the severe Roman verberatio using a leather whip interwoven with bone and metal that shredded the prisoner's back and hastened death; Köstenberger & Taylor [Friday & fn. 60, 75]; Osborne [on Matthew 27:26]), and delivers him over to the soldiers to be crucified (Luke 23:24–25; John 19:16a). Shifting 20 minutes earlier from the Original Time of 8:30 AM to 8:10 AM provides a 25-minute working interval (8:10–8:35 AM) for the post-verdict scourging, the removal of the mocking robe and reclothing of Jesus (Matt 27:31; Mark 15:20), and the start of the execution march out of the palace before Simon of Cyrene is requisitioned at the city gate at 8:35 AM.",
    "perspectives": "See Event 53 regarding the two-flogging reconstruction (Carson [on John 19:1–3]; Köstenberger & Taylor [Friday, fn. 60]) versus single-flogging harmonizations, and Event 54 regarding John 19:14's \"about the sixth hour.\""
  },
  {
    "id": "event-56",
    "eventNumber": "56",
    "date": 26,
    "time": "8:35 AM",
    "title": "Simon of Cyrene",
    "wording": "As Jesus is led to Golgotha, soldiers force Simon of Cyrene to carry His cross.",
    "reference": "Matthew 27:31–32; Mark 15:20–21; Luke 23:26; John 19:16b–17.",
    "setting": "Friday morning along the route from the praetorium to Golgotha.",
    "research": "Carson (on John 19:16b–17), France (on Mark 15:20–21; Matthew 27:31–32), Osborne (on Matthew 27:31–32), Bock (on Luke 23:26), and Köstenberger & Taylor (Friday, \"The Road to Golgotha\" & \"From Pontius Pilate to Golgotha\" map; Glossary; Insert) trace the exact sequence of the execution march: at approximately 8:25–8:30 AM, after the final sentence and scourging, Jesus leaves Pilate's praetorium \"bearing his own cross\" (John 19:17—the horizontal crossbeam or patibulum, weighing 30 to 40 pounds according to Köstenberger & Taylor [Friday], or up to 75–100 pounds). Weakened by a sleepless night, dehydration, and severe blood loss from the Roman beatings, Jesus falters just as the procession passes out of the city through the Gennath (Garden) Gate in Jerusalem's western Second Wall (Exerchomenoi de, \"As they went out,\" Matt 27:32; Köstenberger & Taylor [Friday; Insert]) around 8:35 AM. Right at the gate, the soldiers requisition (angareuousin) Simon of Cyrene, a North African Jewish pilgrim and father of Alexander and Rufus (known to Mark's Roman readers, Mark 15:21; cf. Rom 16:13; France [on Mark 15:21]; Köstenberger & Taylor [Friday]) \"who was coming in from the country\" (Mark 15:21; Luke 23:26), forcing him to carry the crossbeam behind Jesus for the remaining distance to Golgotha. Shifting 10 minutes earlier from the Original Time of 8:45 AM to 8:35 AM accommodates Jesus's roadside prophecy to the weeping Daughters of Jerusalem at 8:45 AM (Event 57) before the procession reaches Golgotha at 9:00 AM.",
    "perspectives": "—"
  },
  {
    "id": "event-58",
    "eventNumber": "58",
    "date": 26,
    "time": "9:00 AM",
    "title": "Crucified at Golgotha",
    "wording": "Jesus is crucified at Golgotha between two criminals.",
    "reference": "Matthew 27:33–34, 38; Mark 15:22–23, 25, 27; Luke 23:33; John 19:17–18.",
    "setting": "Mark's \"third hour\" (~9:00 AM).",
    "research": "France (on Mark 15:22–27; Matthew 27:33–38), Osborne (on Matthew 27:33–38), Bock (on Luke 23:33), Carson (on John 19:17–18), and Köstenberger & Taylor (Friday, \"The Road to Golgotha\" & \"The Crucifixion\") anchor the start of the crucifixion in Mark's explicit timestamp in Mark 15:25: Ēn de hōra tritē kai estaurōsan auton (\"And it was the third hour when they crucified him\"). Reckoned from sunrise (~5:27–6:00 AM), the \"third hour\" corresponds to 9:00 AM, matching the Original Time and initiating the six-hour period on the cross until the ninth hour (3:00 PM). Upon arriving at Golgotha (\"Place of a Skull,\" located outside the city walls in keeping with Lev 24:14; Num 15:35–36; Heb 13:12; Köstenberger & Taylor [Friday, fn. 85]), Jesus is offered wine mixed with myrrh (Mark 15:23) or gall (Matt 27:34; cf. Ps 69:21)—a narcotic drink provided to dull a condemned prisoner's pain (France [on Mark 15:23]; Osborne [on Matthew 27:34])—but after tasting it he refuses to drink, choosing to endure the cross and drink the Father's cup with an unclouded mind. There the soldiers nail Jesus to the cross between two insurrectionists/ robbers (lēstai in Matt 27:38; Mark 15:27; called kakourgoi, \"criminals/evildoers,\" in Luke 23:32–33; cf. John 19:18; Bock [on Luke 23:32–33]), one on his right and one on his left, fulfilling Isaiah 53:12 (Köstenberger & Taylor [Friday]).",
    "perspectives": "As detailed under Event 54, Köstenberger & Taylor (Friday, \"Jewish Reckoning of Time\"), Carson (on John 19:14), and France (on Mark 15:25) note that if \"the third hour\" (Mark 15:25) and \"about the sixth hour\" (John 19:14) are read as broad three-hour quadrants of the morning rather than exact hours, the crucifixion could alternatively be placed slightly later in the morning (around 10:00–10:30 AM). Retaining the standard 9:00 AM rendering of Mark 15:25 provides a full three-hour morning window (9:00 AM–12:00 PM) for the seven pre-darkness crucifixion scenes (Events 58–64) before the sixth-hour darkness falls at noon."
  },
  {
    "id": "event-59",
    "eventNumber": "59",
    "date": 26,
    "time": "9:15 AM",
    "title": "\"Father, Forgive Them\"",
    "wording": "From the cross, Jesus prays, \"Father, forgive them; for they do not know what they are doing.\"",
    "reference": "Luke 23:34a.",
    "setting": "Early during the crucifixion as the soldiers nail Jesus to the cross.",
    "research": "Bock (on Luke 23:34a) and Köstenberger & Taylor (Friday, \"The Crucifixion\") point to the exact placement and verb tense of this first of the Seven Sayings from the cross in Luke 23:33–34a: immediately after stating \"there they crucified him, and the criminals, one on his right and one on his left\" (23:33) and before the soldiers cast lots to divide his garments (23:34b), Luke writes Ho de Iēsous elegen (\"And Jesus was saying, 'Father, forgive them, for they know not what they do'\"). The imperfect verb elegen indicates that Jesus uttered this prayer repeatedly right as the Roman execution squad drove the nails through his hands/ wrists and feet and hoisted the cross into its socket—embodying his own teaching on loving one's enemies (Matt 5:44; Luke 6:27–28) and fulfilling Isaiah 53:12 (\"yet he bore the sin of many, and makes intercession for the transgressors\"; Bock [on Luke 23:34a]; Köstenberger & Taylor [Friday]). Retaining the Original Time of 9:15 AM—fifteen minutes after the 9:00 AM arrival and nailing—captures this immediate opening intercession from the cross.",
    "perspectives": "Bock (on Luke 23:34a & Additional Note) notes the text-critical debate over Luke 23:34a, which is absent from several early Alexandrian and Western manuscripts (𝔓75\\mathfrak{P}^{75}, B, D, W) but supported by ℵ*\\aleph^*, A, C, D2^2, L, Ψ\\Psi, and early patristic witnesses; both Bock and Köstenberger & Taylor (Friday)* defend the saying as historically authentic and original to Luke (noting that later copyists likely omitted the prayer because they struggled to reconcile it with the destruction of Jerusalem in AD 70)."
  },
  {
    "id": "event-60",
    "eventNumber": "60",
    "date": 26,
    "time": "9:30 AM",
    "title": "Dividing Garments",
    "wording": "Roman soldiers divide Jesus' garments and cast lots for His tunic, fulfilling Scripture.",
    "reference": "Matthew 27:35–36; Mark 15:24; Luke 23:34b; John 19:23–24.",
    "setting": "Morning at the foot of the cross.",
    "research": "Carson (on John 19:23–24), France (on Mark 15:24; Matthew 27:35–36), Osborne (on Matthew 27:35–36), Bock (on Luke 23:34b), and Köstenberger & Taylor (Friday, \"Gambling for Jesus's Clothes\") note that all four Gospels place the dividing of Jesus's clothes as the four-man Roman execution detail's first routine act once the cross was upright: Hoi oun stratiōtai, hote estaurōsan ton Iēsoun, elabon ta himatia autou kai epoiēsan tessara merē, hekastō stratiōtē meros (\"When the soldiers had crucified Jesus, they took his garments and divided them into four parts, one part for each soldier; also his tunic,\" John 19:23; cf. Matt 27:35–36, \"And when they had crucified him, they divided his garments among them by casting lots. Then they sat down and kept watch over him there\"). Claiming a condemned prisoner's clothing was a legal perquisite (spolia) of the four-soldier execution squad (Osborne [on Matthew 27:35–36]; Carson [on John 19:23]): after dividing his four outer articles (head covering, outer cloak, belt, and sandals) into four shares, they decide not to tear his seamless inner tunic (chitōn, woven in one piece from top to bottom) and instead cast lots for it, unwittingly fulfilling Psalm 22:18 (\"They divided my garments among them, and for my clothing they cast lots,\" John 19:24; Carson [on John 19:23–24]; Köstenberger & Taylor [Friday]). Retaining the Original Time of 9:30 AM places this action at the foot of the cross right after the nailing and Jesus's prayer of forgiveness, as the soldiers settle down to guard him.",
    "perspectives": "—"
  },
  {
    "id": "event-61",
    "eventNumber": "61",
    "date": 26,
    "time": "9:45 AM",
    "title": "\"King of the Jews\"",
    "wording": "In three languages, the inscription above Jesus reads, \"Jesus of Nazareth, the King of the Jews.\"",
    "reference": "Matthew 27:37; Mark 15:26; Luke 23:38; John 19:19–22.",
    "setting": "Morning at the crucifixion.",
    "research": "Carson (on John 19:19–22), France (on Mark 15:26; Matthew 27:37), Osborne (on Matthew 27:37), and Köstenberger & Taylor (Introduction, \"Jesus's Crucifixion Epitaph\" table; Friday, \"The Charge\") highlight the trilingual inscription (titulus) fastened above Jesus's head on the cross stating the legal charge on which he was executed: \"Jesus of Nazareth, the King of the Jews\" (John 19:19; abbreviated in Matt 27:37; Mark 15:26; Luke 23:38). Because the crucifixion site lay just outside the city gate along a busy road, many Passover pilgrims read the inscription, which was written in Aramaic (the local vernacular of Palestine), Latin (the official language of the Roman Empire), and Greek (the international language of the Mediterranean world) (John 19:20; Köstenberger & Taylor [Friday]). Stung by Pilate's public placard proclaiming the crucified Jesus as their King, the chief priests go back to Pilate to demand that he change the wording to \"This man said, I am King of the Jews,\" only to be rebuffed by Pilate's curt declaration, \"What I have written I have written\" (Ho gegrapha, gegrapha, John 19:21–22). Retaining the Original Time of 9:45 AM—45 minutes after the 9:00 AM crucifixion—allows time for the titulus to be read by the crowds at Golgotha and for the chief priests to protest to Pilate and be turned away before joining the mockery at the cross at 10:00 AM.",
    "perspectives": "—"
  },
  {
    "id": "event-62",
    "eventNumber": "62",
    "date": 26,
    "time": "10:00 AM",
    "title": "Passersby Mock",
    "wording": "Passersby and religious leaders mock Jesus, challenging Him to save Himself and leave the cross.",
    "reference": "Matthew 27:39–44; Mark 15:29–32; Luke 23:35–37.",
    "setting": "Morning hours on the cross (roughly 9:30– 11:00 AM).",
    "research": "France (on Mark 15:29–32; Matthew 27:39–44), Osborne (on Matthew 27:39–44), Bock (on Luke 23:35–37), and Köstenberger & Taylor (Friday, \"The Crucifixion\") point to the string of iterative imperfect verbs across the Synoptics (eblasphēmoun... elegon... ōneidizon, Matt 27:39–44; Mark 15:29–32; exemyktērizon, Luke 23:35) describing sustained, repeated waves of mockery across the morning hours. Because the Golgotha quarry lay immediately beside the busy road entering the Gennath Gate (Köstenberger & Taylor [Glossary, \"Golgotha\"; Insert]), four distinct groups join in the taunting: (1) passersby wagging their heads in fulfillment of Psalm 22:7 and challenging him to destroy the temple and rebuild it in three days and come down from the cross if he is the Son of God (Matt 27:39–40; echoing Satan's temptation in Matt 4:3, 6, France [on Matthew 27:40]); (2) the chief priests, scribes, and elders scoffing, \"He saved others; he cannot save himself. He is the King of Israel; let him come down now from the cross, and we will believe in him. He trusts in God; let God deliver him now, if he desires him\" (Matt 27:41–43, echoing Ps 22:8); (3) the Roman soldiers offering sour wine and mocking him as King of the Jews (Luke 23:36–37); and (4) initially both crucified criminals reviling him in the same way (Matt 27:44; Mark 15:32). Retaining the Original Time of 10:00 AM captures the height of this morning mockery.",
    "perspectives": "—"
  },
  {
    "id": "event-63",
    "eventNumber": "63",
    "date": 26,
    "time": "11:00 AM",
    "title": "Penitent Criminal",
    "wording": "One criminal mocks Jesus. The other appeals to Him in faith. Jesus promises him paradise.",
    "reference": "Luke 23:39–43.",
    "setting": "Late morning on the cross prior to the noon darkness.",
    "research": "Bock (on Luke 23:39–43) and Köstenberger & Taylor (Friday, \"The Two Robbers\") trace the progression on the cross leading to this second of the Seven Sayings: whereas initially both criminals joined the crowd and leaders in reviling Jesus (Matt 27:44; Mark 15:32), as the morning wears on one of the criminals—having witnessed Jesus's prayer of forgiveness for his executioners (Luke 23:34a), his patient endurance under mockery, and the royal inscription overhead (23:38)—undergoes a profound change of heart. When the other criminal rails at Jesus (\"Are you not the Christ? Save yourself and us!\" Luke 23:39), the penitent criminal rebukes his companion (\"Do you not fear God, since you are under the same sentence of condemnation? And we indeed justly, for we are receiving the due reward of our deeds; but this man has done nothing wrong,\" 23:40–41) and appeals in faith, \"Jesus, remember me when you come into your kingdom\" (23:42), receiving Jesus's royal assurance: \"Truly, I say to you, today you will be with me in Paradise\" (23:43; Bock [on Luke 23:42–43]; Köstenberger & Taylor [Friday & fn. 97]). Retaining the Original Time of 11:00 AM allows an hour after the 10:00 AM mockery for the criminal's heart to soften and places this exchange in the late morning before the noon darkness (Luke 23:44).",
    "perspectives": "Osborne (on Matthew 27:44), France (on Mark 15:32; Matthew 27:44), Bock (on Luke 23:39–43), and Köstenberger & Taylor (Friday) note that Matthew 27:44 and Mark 15:32 state generically in the plural that \"the robbers who were crucified with him also reviled him,\" whereas Luke 23:39–43 distinguishes the unrepentant criminal from the penitent one; Osborne, Bock, and Köstenberger & Taylor explain either that both criminals initially mocked Jesus before one repented later in the morning, or that Matthew and Mark used a generalizing plural to categorize the mockery coming from the crosses."
  },
  {
    "id": "event-64",
    "eventNumber": "64",
    "date": 26,
    "time": "11:30 AM",
    "title": "Mary & John",
    "wording": "From the cross, Jesus entrusts His mother's care to John.",
    "reference": "John 19:25–27.",
    "setting": "Late morning at the cross prior to the noon darkness.",
    "research": "Carson (on John 19:25–27) and Köstenberger & Taylor (Friday, \"The Crucifixion\") note that John places this third of the Seven Sayings from the cross after the soldiers divide his garments (John 19:23–25) and before Jesus's final moments at the close of the darkness (19:28–30). Seeing his widowed mother Mary standing near the cross alongside his mother's sister, Mary the wife of Clopas, Mary Magdalene, and \"the disciple whom he loved\" (John)—and because his own younger brothers did not yet believe in him (John 7:5; Carson [on John 19:26–27]; Köstenberger & Taylor [Friday & Glossary, \"Mary (mother of Jesus)\"])—Jesus honors the fifth commandment even in his dying agony by entrusting his mother to John's filial care (\"Woman, behold, your son!... Behold, your mother!\" 19:26– 27). As Carson (on John 19:27) explains, the phrase \"And from that hour (ap' ekeinēs tēs hōras) the disciple took her to his own home\" means \"from that time onward\" rather than requiring John to leave the cross immediately and miss Jesus's death (which John personally witnesses in 19:35). Retaining the Original Time of 11:30 AM situates this tender family provision in the final half hour of daylight before supernatural darkness envelops Golgotha at 12:00 PM.",
    "perspectives": "Because John 19:25–27 connects this scene to the soldiers' division of the garments (vv. 23–24) with men oun... de (\"So the soldiers did these things, but standing by the cross...\") and does not mention the three-hour darkness, Carson (on John 19:25–27) notes that the exact clock hour during the morning crucifixion window is not explicitly stated in John's text. Additionally, Carson (on John 19:25) and Köstenberger & Taylor (Glossary, \"Salome\" & \"Mary [wife of Clopas]\") note that the Greek list in John 19:25 can be read as referring to either four women (Jesus's mother, her sister [likely Salome, the mother of James and John in Matt 27:56 / Mark 15:40], Mary the wife of Clopas, and Mary Magdalene) or three women (taking \"Mary the wife of Clopas\" in apposition to \"his mother's sister\")."
  },
  {
    "id": "event-65",
    "eventNumber": "65",
    "date": 26,
    "time": "12:00 PM",
    "title": "Darkness Begins",
    "wording": "As Jesus hangs on the cross, darkness covers the land at midday.",
    "reference": "Matthew 27:45; Mark 15:33; Luke 23:44–45a.",
    "setting": "From the \"sixth hour\" (~12:00 PM) until the \"ninth hour\" (~3:00 PM).",
    "research": "Osborne (on Matthew 27:45), France (on Mark 15:33; Matthew 27:45), Bock (on Luke 23:44–45a), and Köstenberger & Taylor (Friday, \"The Death of Jesus\") anchor this timestamp in the unanimous witness of all three Synoptic Gospels: Apo de hektēs hōras skotos egeneto epi pasan tēn gēn heōs hōras enatēs (\"Now from the sixth hour there was darkness over all the land until the ninth hour,\" Matt 27:45; Mark 15:33; Luke 23:44). Reckoned from sunrise, the \"sixth hour\" corresponds to 12:00 PM (noon) and the \"ninth hour\" to 3:00 PM, matching the Original Time. As all the commentators observe, a natural solar eclipse is astronomically impossible during the full moon of Passover (mid-Nisan), marking this three-hour midday darkness (\"while the sun's light failed,\" tou hēliou eklipontos, Luke 23:45a) as a supernatural cosmic sign of divine judgment and lament— echoing the ninth Egyptian plague prior to the first Passover (Exod 10:21–23) and the prophetic Day of the Lord when God makes \"the sun go down at noon and darkens the earth in broad daylight\" as in mourning for an only son (Amos 8:9–10; Köstenberger & Taylor [Friday]; Osborne [on Matthew 27:45]; Bock [on Luke 23:44–45a]).",
    "perspectives": "—"
  },
  {
    "id": "event-66",
    "eventNumber": "66",
    "date": 26,
    "time": "1:30 PM",
    "title": "Suffering in Darkness",
    "wording": "Darkness remains over the land. Jesus continues to suffer upon the cross.",
    "reference": "Matthew 27:45; Mark 15:33; Luke 23:44.",
    "setting": "Mid-darkness devotional check-in between 12:00 PM and 3:00 PM.",
    "research": "France (on Mark 15:33–34; Matthew 27:45–46), Osborne (on Matthew 27:45–46), and Köstenberger & Taylor (Friday, \"The Death of Jesus\") draw attention to the solemn narrative silence that falls across the Gospels during the three hours of darkness from the sixth hour (12:00 PM) to the ninth hour (3:00 PM): in Matthew 27:45–46 and Mark 15:33– 34, the announcement that darkness covered the land from the sixth to the ninth hour is followed immediately by Jesus's cry of dereliction at the ninth hour, with no intervening dialogue or incidents recorded. Retaining the Original Time of 1:30 PM—the exact 90- minute midpoint of the three-hour darkness—provides a powerful midday devotional check-in that helps subscribers experience the weight of those three silent hours as Jesus hangs on the cross bearing the judgment of the world's sin.",
    "perspectives": "—"
  },
  {
    "id": "event-67",
    "eventNumber": "67",
    "date": 26,
    "time": "2:58 PM",
    "title": "Cry of Dereliction",
    "wording": "Jesus cries out with a loud voice, \"My God, My God, why have You forsaken Me?\"",
    "reference": "Matthew 27:46–49; Mark 15:34–36.",
    "setting": "Around the ninth hour (~3:00 PM), shortly before the final sayings and Jesus's death.",
    "research": "Osborne (on Matthew 27:46-49), France (on Mark 15:34-36; Matthew 27:46-49), and Köstenberger & Taylor (Friday, \"Jesus Dies\") identify this cry as the decisive ninth-hour marker at the close of the darkness that had lasted from the sixth to the ninth hour (Matt 27:45; Mark 15:33; Luke 23:44). Matthew writes peri de tēn enatēn hōran (\"about the ninth hour\"), while Mark writes kai tē hōra tē enatē (\"and at the ninth hour\"); both expressions are customarily rendered as approximately 3:00 PM, not a modern minute-and-second timestamp. Jesus' words from Psalm 22:1 (Eli, Eli in Matthew; Eloi, Eloi in Mark) express the anguish of the righteous sufferer and, in the evangelical reading developed by these commentators, the gravity of his sin-bearing death (cf. 2 Cor 5:21). The opening of Psalm 22 also evokes the psalm's movement from suffering toward vindication. Some bystanders hear the opening syllables as an appeal to Elijah, whether through confusion or mockery (Matt 27:47, 49; Mark 15:35-36). In Matthew, someone then runs at once to offer sour wine (27:48); John 19:28-30 and Luke 23:46 supply the final sayings in the usual Gospel harmony. Moving the message from the Original Time of 2:40 PM to 2:58 PM brings the cry closer to the explicit ninth-hour reference and to the tightly connected final actions before the recommended 3:00:00 PM death notice. The approximately two-minute interval is a plausible scheduling reconstruction, not a duration demonstrable from the texts: the Evangelists narrate a short connected sequence but never measure its exact length.",
    "perspectives": "Commentators note two details in this exchange: (1) Osborne (on Matthew 27:46) and France (on Mark 15:34; Matthew 27:46) observe that Mark 15:34 transliterates the Aramaic vocative Eloi, whereas Matthew 27:46 gives the Hebrew form Eli (matching Ps 22:1 MT), which makes the bystanders' wordplay with Ēlias (Elijah) in 27:47 even more transparent. (2) Osborne (on Matthew 27:47) and France (on Matthew 27:47; Mark 15:35) weigh whether the bystanders genuinely misheard Jesus's cry through the darkness and agony (perhaps among Greek-speaking onlookers less familiar with the Hebrew/Aramaic psalm) or callously distorted his words in deliberate mockery."
  },
  {
    "id": "event-68",
    "eventNumber": "68",
    "date": 26,
    "time": "2:59 PM",
    "title": "\"I Am Thirsty\"",
    "wording": "To fulfill Scripture, Jesus says, \"I am thirsty.\" He is given sour wine.",
    "reference": "John 19:28–29; Matthew 27:48; Mark 15:36.",
    "setting": "Very near the end of the crucifixion, between the cry of dereliction and the final sayings (~3:00 PM).",
    "research": "Carson (on John 19:28-29), Osborne (on Matthew 27:48), France (on Mark 15:36; Matthew 27:48), and Köstenberger & Taylor (Friday, \"Jesus Dies\") discuss the sour-wine episode near the end of the crucifixion. Matthew 27:48 explicitly states that a bystander ran at once (kai eutheōs) after Jesus' cry and the Elijah misunderstanding; Mark 15:36 likewise describes someone running to fill a sponge with sour wine (oxos). John 19:28-29 reports Jesus saying Dipsō (\"I thirst\") to fulfill Scripture (especially Ps 69:21), then receiving sour wine from a sponge raised on hyssop (hyssōpos), a possible allusion to the Passover hyssop of Exodus 12:22. A natural but inferential harmonization identifies John's drink with the late offering in Matthew and Mark; John does not explicitly say that Jesus' expression of thirst prompted the individual described by the Synoptics to run. The jar of sour wine was present at the execution site (John 19:29), making a rapid response plausible, but neither its exact distance from the cross nor the time needed to lift the sponge is recorded. Locating the message at 2:59 PM, one minute after Event 67 and 45 seconds before the recommended 2:59:45 PM declaration, gives room for the bystanders' reaction and the physical act of offering the drink while preserving the narrative's close progression. The interval is an illustrative scheduling judgment, not a claim that the Gospels establish a one-minute duration.",
    "perspectives": "Three nuances are worth retaining: (1) The sour wine accepted near Jesus' death (Matt 27:48; Mark 15:36; John 19:28-30) is distinguished in the traditional harmony from the earlier wine mixed with gall or myrrh that Jesus declined (Matt 27:34; Mark 15:23) and from the soldiers' mockery with sour wine (Luke 23:36); see Köstenberger & Taylor (Friday) and Osborne (on Matthew 27:34, 48). (2) Matthew distinguishes the person offering the sponge from others urging delay, whereas Mark includes the Elijah remark with the drink- bearer's action (France [on Mark 15:36; Matthew 27:48-49]). (3) John names hyssop; Matthew and Mark describe a reed or stalk (kalamos). Carson (on John 19:29) discusses the Passover resonance of hyssop, while France and Osborne discuss the different narrative descriptions. The identification of the Synoptic and Johannine offerings is persuasive but remains a cross-Gospel inference."
  },
  {
    "id": "event-69",
    "eventNumber": "69",
    "date": 26,
    "time": "2:59:45 PM",
    "title": "\"It Is Finished!\"",
    "wording": "Jesus declares, \"It is finished!\"",
    "reference": "John 19:30a (cf. Matthew 27:50; Mark 15:37).",
    "setting": "After receiving the sour wine, in the closely connected final sequence before death (~3:00 PM).",
    "research": "Carson (on John 19:30a) and Köstenberger & Taylor (Friday, \"Jesus Dies\") emphasize John's close temporal link: hote oun elaben to oxos, ho Iēsous eipen, Tetelestai (\"When Jesus had received the sour wine, he said, 'It is finished'\"). Tetelestai (perfect form of teleō) announces the completion of the work the Father gave Jesus to do (cf. John 17:4), with profound significance for the saving purpose of his death; it should not be treated merely as a lexical proof of a particular payment formula. John immediately continues with Jesus bowing his head and giving up his spirit (19:30b). Matthew 27:50 and Mark 15:37 record a loud cry just before death without transcribing its words, so identifying that cry specifically with Tetelestai is a traditional harmonization rather than an explicit statement by either Evangelist. The Original Time of 2:50 PM allowed ten minutes before the scheduled death at 3:00 PM; John's tightly connected account provides no reason to require such a pause, although it does not prove that a longer pause was impossible. Scheduling \"It is finished!\" at 2:59:45 PM communicates its immediate relationship to the final prayer and death: ten seconds before Event 70 and fifteen seconds before the death announcement. Those seconds are chosen for the text-message experience, not recovered historical measurements.",
    "perspectives": "Osborne (on Matthew 27:50), France (on Matthew 27:50; Mark 15:37), Bock (on Luke 23:46), and Carson (on John 19:30) discuss how the untranscribed loud cry in Matthew and Mark relates to John's \"It is finished!\" and Luke's \"Father, into your hands I commit my spirit!\" Köstenberger & Taylor (Friday, \"The Last Seven Sayings of Jesus\" and \"Jesus Dies\") present the traditional seven-sayings harmony, in which John and Luke preserve two successive final utterances. The precise identification of the Synoptic loud cry and the duration between the sayings, however, cannot be established from the Gospel wording alone."
  },
  {
    "id": "event-70",
    "eventNumber": "70",
    "date": 26,
    "time": "2:59:55 PM",
    "title": "\"Into Your Hands\"",
    "wording": "Jesus prays, \"Father, into Your hands I commit My spirit.\"",
    "reference": "Luke 23:46a.",
    "setting": "Immediately before His last breath near the ninth hour (~3:00 PM); the elapsed seconds are unknown.",
    "research": "Bock (on Luke 23:46a) and Köstenberger & Taylor (Friday, \"Jesus Dies\" and fn. 109-110) locate Jesus' final prayer at the very end of his life: Kai phōnēsas phōnē megalē ho Iēsous eipen, Pater, eis cheiras sou paratithemai to pneuma mou. Touto de eipōn exepneusen (\"Jesus, calling out with a loud voice, said, 'Father, into your hands I commit my spirit!' And having said this he breathed his last,\" Luke 23:46). Luke's \"having said this\" makes the prayer the immediate narrative predecessor of death, without specifying a five-second or other measurable interval. Jesus quotes Psalm 31:5, adding \"Father\" and expressing trust as he entrusts his life into the Father's hands. This supports the evangelical interpretation of a voluntary, obedient death (cf. John 10:17-18); it does not require us to infer that the Father-Son relationship underwent a precisely identifiable change between Jesus' earlier cry of dereliction and this prayer. Moving the message from the Original Time of 2:59 PM to 2:59:55 PM places it five illustrative seconds before the 3:00:00 PM death message and ten seconds after \"It is finished!\" in the traditional harmony. This exceptionally close spacing intentionally reflects Luke's literary sequence rather than claiming to measure the historical duration of Jesus' final words.",
    "perspectives": "See Event 69 regarding the coordination of John 19:30a (\"It is finished!\") and Luke 23:46a (\"Father, into your hands I commit my spirit!\") with the loud cry of Matthew 27:50 and Mark 15:37."
  },
  {
    "id": "event-71",
    "eventNumber": "71",
    "date": 26,
    "time": "3:00 PM",
    "title": "Breathes His Last",
    "wording": "Jesus breathes His last.",
    "reference": "Matthew 27:50; Mark 15:37; Luke 23:46b; John 19:30b.",
    "setting": "Around the \"ninth hour\" (~3:00 PM).",
    "research": "Osborne (on Matthew 27:45-50), France (on Mark 15:33-37; Matthew 27:45-50), Bock (on Luke 23:44-46), Carson (on John 19:30b), and Köstenberger & Taylor (Friday, \"Jesus Dies\") place Jesus' death within the climactic sequence marked by the ninth hour, at the close of the darkness extending from roughly noon to roughly 3:00 PM. Mark 15:34 explicitly attaches that hour to Jesus' cry of dereliction; the Gospels then recount the sour wine, final cry or sayings, and death without providing elapsed minutes. In the traditional harmony, Jesus' declaration Tetelestai (John 19:30a) and final prayer (Luke 23:46a) precede his death. John states that he \"bowed his head and gave up his spirit\" (klinas tēn kephalēn paredōken to pneuma), Matthew says that he yielded up his spirit (aphēken to pneuma), and Mark and Luke say that he breathed his last (exepneusen). The commentators connect this portrayal of Jesus' self-giving death with his declaration that he lays down his life willingly (John 10:17-18), without requiring a specific medical reconstruction of the mechanism of crucifixion. The ninth hour was also an hour of temple prayer (Acts 3:1), and the death occurs against the broader background of afternoon sacrificial worship. The later codification in m. Pesachim 5:1 distinguishes the ordinary afternoon tamid schedule from its earlier timing on Passover eve; therefore the theological association with Jesus as the Passover Lamb and once-for-all sacrifice (1 Cor 5:7; Heb 9-10) is stronger than any claim that a named sacrifice coincided with his final breath at the exact second. Retaining the Original Time of 3:00 PM, expressed as 3:00:00 PM for scheduling alongside seconds- specific messages, provides a recognizable and theologically resonant climax while remaining an explicitly approximate historical reconstruction.",
    "perspectives": "While all four Gospels connect Jesus's final words and death closely with the ninth hour (Matt 27:45–50; Mark 15:33–37; Luke 23:44–46), ancient hour designations marked approximate daytime periods rather than exact modern clock minutes (Köstenberger & Taylor [Friday, \"Jewish Reckoning of Time\"]; Carson [on John 19:14]). Placing the Cry of Dereliction at 2:58 PM and Jesus's death at 3:00:00 PM represents a coherent, textually grounded reconstruction within that ninth-hour window rather than an assertion of stopwatch measurement."
  },
  {
    "id": "event-72",
    "eventNumber": "72",
    "date": 26,
    "time": "3:00:05 PM",
    "title": "Veil Torn & Quake",
    "wording": "The temple curtain tears in two from top to bottom. The earth shakes and rocks split.",
    "reference": "Matthew 27:51–53; Mark 15:38; Luke 23:45b.",
    "setting": "At or very close to Jesus's death near the ninth hour (~3:00 PM), with differing Gospel narrative order.",
    "research": "Osborne (on Matthew 27:51-53), France (on Mark 15:38; Matthew 27:51-53), Bock (on Luke 23:45b), and Köstenberger & Taylor (Friday, \"Supernatural Phenomena\") discuss the temple curtain (katapetasma) being torn \"from top to bottom\" (ap' anōthen heōs katō) and, in Matthew, the earthquake, split rocks, and opened tombs. Matthew introduces these signs immediately after reporting Jesus' death (kai idou, \"and behold,\" 27:51); Mark similarly places the torn curtain after Jesus' final breath (15:37-38), whereas Luke narrates the tearing before Jesus' final prayer (23:45-46). These passages connect the events closely but do not establish a literal five-second delay or prove the signs occurred in a particular second-by-second order. The top-to-bottom tear is commonly read as a sign of divine action, judgment on the temple order, and access to God's presence opened through Jesus' death (cf. Heb 9:11-10:22); the passive verb eschisthē alone does not identify the agent, nor do the Gospels say which priests, if any, witnessed the tear. Matthew's shaking earth, broken rocks, and opened tombs heighten the scene's apocalyptic significance. Shifting from the Original Time of 3:01 PM to 3:00:05 PM puts the message virtually alongside the 3:00:00 PM death announcement. The five-second interval is a deliberate messaging convention representing a near-simultaneous biblical association, not a historical claim that the curtain first tore exactly five seconds after Jesus died.",
    "perspectives": "Three interpretive questions remain: (1) Bock (on Luke 23:45b) discusses Luke's placement of the torn curtain before the final prayer, in contrast to Matthew 27:50-51 and Mark 15:37-38, which narrate it after Jesus' death. Topical grouping of darkness and curtain-tearing in Luke is a plausible harmonization, but the precise physical order is not independently recoverable; this schedule follows Matthew and Mark for the order of text delivery. (2) Köstenberger & Taylor (Friday, \"Supernatural Phenomena\"), Osborne (on Matthew 27:51), France (on Mark 15:38; Matthew 27:51), and Bock (on Luke 23:45b) consider the identification of the curtain, whether the inner veil before the Most Holy Place or an outer sanctuary curtain. The detail affects some architectural arguments but does not diminish its theological force. (3) Osborne (on Matthew 27:51-53), France (on Matthew 27:51-53), and Köstenberger & Taylor (Friday, \"Supernatural Phenomena\") note the unusual sequence of the opened tombs and raised saints. Matthew explicitly places the saints' emergence from the tombs and appearance in Jerusalem after Jesus' resurrection (27:53); the exact point at which the raising itself occurred is disputed, so those later appearances must not be represented as occurring on Good Friday."
  },
  {
    "id": "event-76",
    "eventNumber": "76",
    "date": 26,
    "time": "4:00 PM",
    "title": "Joseph Requests Body",
    "wording": "Joseph of Arimathea requests Jesus' body. Pilate confirms His death and grants the request.",
    "reference": "Matthew 27:57–58; Mark 15:42–45; Luke 23:50–52; John 19:38.",
    "setting": "Late Friday afternoon (\"when evening had come, since it was the day of Preparation,\" roughly 3:45–4:30 PM).",
    "research": "France (on Mark 15:42–45; Matthew 27:57–58), Osborne (on Matthew 27:57–58), Bock (on Luke 23:50–52), Carson (on John 19:38), and Köstenberger & Taylor (Friday, \"The Burial of Jesus\") explain the urgent race against the clock between Jesus's death at 3:00 PM and the onset of the Sabbath at sunset (5:57 PM). Mark 15:42–43 notes that \"when evening had come (Kai ēdē opsias genomenēs), since it was the day of Preparation, that is, the day before the Sabbath,\" Joseph of Arimathea—a wealthy, respected member of the Sanhedrin who had not consented to the council's decision (Luke 23:50–51) and a secret disciple of Jesus (Matt 27:57; John 19:38)—took courage and went to Pilate to ask for the body of Jesus. As France (on Mark 14:17; 15:42; Matthew 27:57) and Osborne (on Matthew 27:57) explain, the Greek term \"evening\" (opsia) is elastic, and Mark's explanatory clause (\"since it was the day of Preparation, that is, the day before the Sabbath,\" Mark 15:42) makes clear that here it refers to the late-afternoon hours before sunset (in Jewish usage, the earlier afternoon \"evening\" began around 3:00 PM as the sun declined, prior to the onset of the new day at sunset, 5:57 PM, when all burial work had to cease). Because Pilate was surprised that Jesus was already dead, he summoned the centurion from Golgotha to verify Jesus's death before granting the corpse (ptōma) to Joseph (Mark 15:44–45). Shifting one hour earlier from the Original Time of 5:00 PM (which would leave less than an hour before the 5:57 PM sunset for Pilate to summon the centurion, Joseph to purchase a linen shroud, Joseph and Nicodemus to take down, wash, and wrap the body with 75 pounds of spices, and the women to return home and prepare spices before sundown in Luke 23:56) to 4:00 PM—right after the 3:40 PM spear thrust (Meta de tauta, \"After these things,\" John 19:38)—provides the necessary 90-minute late-afternoon window (4:00–5:30 PM) to complete the verification, purchase, and burial before the Sabbath begins.",
    "perspectives": "—"
  },
  {
    "id": "event-77",
    "eventNumber": "77",
    "date": 26,
    "time": "5:30 PM",
    "title": "Burial in Tomb",
    "wording": "Jesus' body is wrapped in linen and placed in a tomb. A stone is rolled against its entrance.",
    "reference": "Matthew 27:59–61; Mark 15:46–47; Luke 23:53–56a; John 19:39–42.",
    "setting": "Late Friday afternoon shortly before the Sabbath begins at sundown (5:57 PM).",
    "research": "Carson (on John 19:39–42), France (on Mark 15:46–47; Matthew 27:59–61), Osborne (on Matthew 27:59–61), Bock (on Luke 23:53–56a), and Köstenberger & Taylor (Friday, \"The Burial of Jesus\"; Insert, \"The Tomb of Jesus\") trace the hasty completion of the burial just before the Sabbath dawned (kai sabbaton epephōsken, \"and the Sabbath was beginning,\" Luke 23:54). After purchasing a clean linen shroud (sindōn, Mark 15:46) and taking the body down from the cross, Joseph of Arimathea is joined by fellow Sanhedrin member Nicodemus (who had earlier come to Jesus by night in John 3:1–2), bringing an extravagant royal tribute of a hundred litrai (about 75 pounds in Roman weight) of myrrh and aloes (John 19:39; Carson [on John 19:39]; Köstenberger & Taylor [Friday]). Because the Sabbath was approaching and Joseph's own newly hewn rock-cut family tomb lay in a garden right beside Golgotha (\"since the tomb was close at hand,\" John 19:41–42; fulfilling Isa 53:9, \"with a rich man in his death,\" Matt 27:57–60; Köstenberger & Taylor [Friday; Insert]), they bind Jesus's body in linen cloths with the spices, lay him on the rock bench inside the chamber, and roll a great stone across the low entrance while Mary Magdalene and Mary the mother of Joses watch where he is laid (Matt 27:60–61; Mark 15:46–47). Shifting 20 minutes earlier from the Original Time of 5:50 PM (only seven minutes before the 5:57 PM sunset) to 5:30 PM ensures that Joseph and Nicodemus finish sealing the tomb and that the watching women have time to return to their lodging and prepare their initial spices and ointments (Luke 23:55–56a) before the Sabbath begins at 5:57 PM.",
    "perspectives": "On how the women's Friday late-afternoon preparation of spices before the Sabbath (Luke 23:56a) relates to their Saturday-evening purchase of spices after the Sabbath (Mark 16:1), see Event 80."
  },
  {
    "id": "devotional-27",
    "eventNumber": "D",
    "date": 27,
    "time": "7:00 AM",
    "title": "Daily devotional",
    "wording": "Day 7 | Holy Saturday. Take a moment to read today's devotional as we reflect on the events of Holy Week: [DAY 7 DEVOTIONAL LINK] (1 segment)",
    "reference": "",
    "setting": "",
    "research": "",
    "perspectives": ""
  },
  {
    "id": "event-78",
    "eventNumber": "78",
    "date": 27,
    "time": "9:00 AM",
    "title": "Sabbath Rest",
    "wording": "Jesus' body lies in the tomb. The women who prepared spices for His burial rest on the Sabbath according to the commandment.",
    "reference": "Luke 23:56b.",
    "setting": "Friday sundown (5:57 PM) through Saturday sundown (5:58 PM) across the Sabbath day.",
    "research": "Bock (on Luke 23:56b) and Köstenberger & Taylor (Saturday, \"The Jewish Leaders Post Guards\" & fn. 1) highlight Luke's poignant summary of Holy Saturday: Kai to men sabbaton hēsychasan kata tēn entolēn (\"On the Sabbath they rested according to the commandment,\" Luke 23:56b; cf. Exod 20:8–11). Having prepared their personal supply of spices and ointments before sundown on Friday (Luke 23:56a), the faithful Galilean women suspend their burial preparations from Friday sunset (5:57 PM) through Saturday sunset (5:58 PM) in obedience to the fourth commandment, while the eleven disciples—whose Sabbath activities are not directly recorded in the Gospels, though Köstenberger & Taylor (Saturday) note we can presume their state from their Sunday evening posture behind locked doors (John 20:19)—spend the day reeling in grief, shock, and fear, and Jesus's body rests in the tomb for the second day of the three-day inclusive count (Friday, Saturday, Sunday; Köstenberger & Taylor [Saturday, fn. 1]). Scheduling this Sabbath-morning reflection at 9:00 AM (an hour later than the 8:00 AM slot in the initial draft) gives subscribers a Saturday morning pause to reflect on the silence of the tomb before the chief priests and Pharisees approach Pilate at 11:00 AM.",
    "perspectives": "—"
  },
  {
    "id": "event-79",
    "eventNumber": "79",
    "date": 27,
    "time": "11:00 AM",
    "title": "Guard at the Tomb",
    "wording": "Remembering Jesus' words, \"After three days I will rise,\" the religious leaders obtain Pilate's permission to seal the tomb and post a guard.",
    "reference": "Matthew 27:62–66.",
    "setting": "Saturday morning / daytime (\"the next day, that is, after the day of Preparation\").",
    "research": "Osborne (on Matthew 27:62–66), France (on Matthew 27:62–66), and Köstenberger & Taylor (Saturday, \"The Jewish Leaders Post Guards\") anchor this scene on Saturday through Matthew's distinctive circumlocution in Matthew 27:62: Tē de epaurion, hētis estin meta tēn paraskeuēn (\"The next day, that is, after the day of Preparation, the chief priests and the Pharisees gathered before Pilate\"). As Osborne (on Matthew 27:62) and France (on Matthew 27:62) note, Matthew avoids calling the day \"the Sabbath\" directly in order to highlight the irony that the religious leaders—who had repeatedly accused Jesus of breaking the Sabbath—now go to the Gentile governor on the high Sabbath of Passover week and seal the tomb. Remembering that Jesus had predicted while still alive, \"After three days I will rise\" (Matt 27:63; cf. Matt 12:40; 16:21; 17:23; 20:19), the chief priests and Pharisees ask Pilate to order the tomb secured until the third day lest the disciples steal the body and claim he rose from the dead (27:64). Pilate grants their request (\"You have a guard of soldiers; go, make it as secure as you can,\" 27:65), and they go and secure the sepulcher by sealing the stone (stretching a cord across the stone fastened with clay stamped with the official Roman or high-priestly signet) and posting the guard in front of it (27:66)—unwittingly providing hostile verification that the tomb was secure and could not be looted by the disciples (Osborne [on Matthew 27:65–66]; Köstenberger & Taylor [Saturday]). Scheduling this message at 11:00 AM places this delegation in the late morning of the Sabbath after the morning temple services.",
    "perspectives": "Osborne (on Matthew 27:65), France (on Matthew 27:65), and Köstenberger & Taylor (Saturday & fn. 4) note that Pilate's Greek phrase Echete koustōdian (Matt 27:65) can be read either as an indicative (\"You have a guard [of Roman soldiers]\") or as an imperative (\"Take a guard\"), and commentators discuss whether the guard consisted of Roman soldiers (favored by the Latin loanword koustōdia, the soldiers calling Pilate \"the governor\" in 28:14, and the priests promising to keep them out of trouble with Pilate if he hears of their failure) or Jewish temple police."
  },
  {
    "id": "event-81",
    "eventNumber": "81",
    "date": 28,
    "time": "5:30 AM",
    "title": "Earthquake & Angel",
    "wording": "An earthquake occurs and an angel rolls away the stone; the guards tremble in fear.",
    "reference": "Matthew 28:2–4.",
    "setting": "Early Sunday morning around dawn/sunrise (~5:25–5:45 AM), shortly before the women arrive at the tomb.",
    "research": "Osborne (on Matthew 28:2–4), France (on Matthew 28:2–4), and Köstenberger & Taylor (Sunday, \"The Resurrection\") examine Matthew's dramatic account of the opening of the tomb: \"And behold, there was a great earthquake, for an angel of the Lord descended from heaven and came and rolled back the stone and sat on it. His appearance was like lightning, and his clothing white as snow. And for fear of him the guards trembled and became like dead men\" (Matt 28:2–4). As Osborne (on Matthew 28:2) and France (on Matthew 28:2) point out, the angel does not roll away the massive stone to let Jesus out (Jesus had already risen, and in his glorified resurrection body could pass through closed barriers, cf. John 20:19, 26), but to let the witnesses in so the women and disciples can see that the tomb is empty. Because Mark 16:3–4, Luke 24:2, and John 20:1 all report that the stone had already been rolled away before the women reached the tomb around 6:00 AM—from which Köstenberger & Taylor (Sunday, \"The Resurrection\") infer that the paralyzed guards had recovered enough to flee and the angel had moved inside the tomb prior to the women's arrival—scheduling this message at 5:30 AM (right around Easter Sunday sunrise at 5:25 AM, while the women are setting out on their walk) situates the earthquake and angelic descent just prior to the women's arrival.",
    "perspectives": "Osborne (on Matthew 28:2–4) and France (on Matthew 28:2–4) note that Matthew's Kai idou seismos egeneto megas (\"And behold, there was a great earthquake,\" 28:2) can be read either as an explanatory flashback (gar, \"for an angel of the Lord had descended...\") recounting what had just occurred before the women arrived (harmonizing with Mark 16:4, Luke 24:2, and John 20:1, as favored by Köstenberger & Taylor [Sunday, \"The Resurrection\"]), or as occurring in Matthew's compressed narrative presentation just as the women drew near."
  },
  {
    "id": "event-82",
    "eventNumber": "82",
    "date": 28,
    "time": "6:00 AM",
    "title": "Women Find Tomb Empty",
    "wording": "At dawn, the women arrive at Jesus' tomb. The stone has been rolled away, and Jesus' body is gone.",
    "reference": "Matthew 28:1; Mark 16:2–4; Luke 24:1–3; John 20:1.",
    "setting": "Very early on the first day of the week, moving from pre-dawn darkness to shortly after sunrise (roughly 5:30–6:15 AM).",
    "research": "Köstenberger & Taylor (Sunday, \"The Empty Tomb\" & fn. 5, 11), Osborne (on Matthew 28:1), France (on Mark 16:2–4; Matthew 28:1), Bock (on Luke 24:1–3), and Carson (on John 20:1) coordinate the four Gospel time markers for the women's Easter morning walk to the tomb: \"toward the dawn (tē epiphōskousē) of the first day of the week\" (Matt 28:1), \"at early dawn\" (orthrou batheōs, Luke 24:1), \"early, while it was still dark\" (prōi skotias eti ousēs, John 20:1), and \"very early on the first day of the week, when the sun had risen\" (lian prōi... anateilantos tou hēliou, Mark 16:2). As Köstenberger & Taylor (Sunday, fn. 11), Osborne (on Matthew 28:1), and Carson (on John 20:1) explain, these descriptions capture the beginning and end of the women's walk from their lodgings (in Jerusalem or Bethany): Mary Magdalene, Mary the mother of James, Salome, Joanna, and other women (Luke 24:10) set out in the pre-dawn twilight while it is still dark (John 20:1; Luke 24:1) and arrive at the garden tomb shortly after sunrise (Mark 16:2). Wondering along the way, \"Who will roll away the stone for us from the entrance of the tomb?\" (Mark 16:3), they look up on arrival to find the massive circular stone (4.5 feet in diameter; Köstenberger & Taylor [Insert, \"The Tomb of Jesus\"]) already rolled back and the body of the Lord Jesus gone (Luke 24:2–3). Retaining the Original Time of 6:00 AM matches Köstenberger & Taylor's (Sunday, \"The Empty Tomb\") explicit estimate (\"perhaps between 6:00 and 6:15 a.m.\").",
    "perspectives": "Köstenberger & Taylor (Sunday, \"The Empty Tomb\") and Carson (on John 20:1–2) discuss two main ways to coordinate Mary Magdalene's movements in John 20:1–2 with the other women in the Synoptics: (1) most likely (Köstenberger & Taylor's preferred view, supported by Mary's plural \"We do not know where they have laid him\" in John 20:2), all the women walked to the tomb together, and upon seeing the stone rolled away, Mary Magdalene immediately ran to alert Peter and John while the other women stepped inside the tomb and saw the angels (Event 83); or (2) Mary Magdalene arrived at the tomb slightly ahead of the other women while it was still dark, saw the stone moved, and ran to fetch Peter and John just before the other women arrived after sunrise."
  },
  {
    "id": "event-83",
    "eventNumber": "83",
    "date": 28,
    "time": "6:15 AM",
    "title": "\"He Has Risen!\"",
    "wording": "The angel announces to the women, \"He is not here, for He has risen, just as He said. Come, see the place where He was lying.\"",
    "reference": "Matthew 28:5–7; Mark 16:5–7; Luke 24:4–8.",
    "setting": "Early Sunday morning inside the empty tomb.",
    "research": "France (on Mark 16:5–7; Matthew 28:5–7), Osborne (on Matthew 28:5–7), Bock (on Luke 24:4–8), and Köstenberger & Taylor (Sunday, \"The Empty Tomb\") trace the women's entry into the tomb immediately after discovering the stone rolled back. Stepping through the low entrance into the rock-cut chamber and finding the burial bench empty (Luke 24:3), the perplexed women are startled by dazzling angelic messengers (Mark 16:5; Luke 24:4), who calm their fears and proclaim the central message of Easter: \"Why do you seek the living among the dead? He is not here, for he has risen, as he said. Come, see the place where he lay\" (Luke 24:5–6; Matt 28:5–6). After reminding the women of Jesus's Galilean passion and resurrection predictions (Luke 24:6–8), the angel commissions them to go quickly and tell his disciples \"and Peter\" (Mark 16:7—singled out for personal reassurance after his three denials; France [on Mark 16:7]; Köstenberger & Taylor [Sunday, fn. 8]) that he is going before them to Galilee. Shifting 15 minutes earlier from the Original Time of 6:30 AM to 6:15 AM places this angelic announcement inside the tomb 15 minutes after the women arrive at 6:00 AM and allows the cascading sequence of Easter morning reports and appearances (Events 84–88) to unfold cleanly before 9:30 AM.",
    "perspectives": "Köstenberger & Taylor (Sunday, \"The Empty Tomb\"), Osborne (on Matthew 28:2–5), and Bock (on Luke 24:4) note that Luke 24:4 mentions \"two men... in dazzling apparel\" (cf. \"two angels in white\" in John 20:12), whereas Matthew 28:2–5 and Mark 16:5 mention one angel/\"young man\"; they explain that two angels were present, while Matthew and Mark focus on the angel who spoke as the spokesman."
  },
  {
    "id": "event-84",
    "eventNumber": "84",
    "date": 28,
    "time": "6:45 AM",
    "title": "Women Report to Disciples",
    "wording": "With fear and great joy, the women hurry to tell the disciples that Jesus has risen. The disciples do not believe their report.",
    "reference": "Matthew 28:8; Mark 16:8; Luke 24:9– 11; John 20:2.",
    "setting": "Early Sunday morning as the women hurry back into Jerusalem.",
    "research": "Köstenberger & Taylor (Sunday, \"The Women Tell the Disciples\"), Carson (on John 20:2), Bock (on Luke 24:8–11), Osborne (on Matthew 28:8), and France (on Mark 16:8; Matthew 28:8) coordinate the stages of the women's departure and initial reports. Mary Magdalene, having left the tomb first upon seeing the stone rolled away, runs to Simon Peter and the beloved disciple John with the urgent report, \"They have taken the Lord out of the tomb, and we do not know where they have laid him\" (John 20:2). Meanwhile, the other women flee the tomb trembling with fear and great joy (Matt 28:8; Mark 16:8)—saying nothing to any passersby along the road out of awe (Mark 16:8), but hurrying to report the angelic message to the disciples (Matt 28:8; Luke 24:9–10), who initially regard their words as \"an idle tale\" (lēros) and do not believe them (Luke 24:11; Köstenberger & Taylor [Sunday]; Osborne [on Matthew 28:8]). Scheduling this additional message at 6:45 AM, 30 minutes after the 6:15 AM angelic announcement allows time for the women's hasty run from the tomb outside the walls back into Jerusalem and sets up Peter and John's 7:15 AM race to the tomb.",
    "perspectives": "Köstenberger & Taylor (Sunday & fn. 17) and Bock (on Luke 24:9–12) discuss whether Peter and John ran to the tomb immediately upon hearing Mary Magdalene's initial report that the body was missing (John 20:2–3) or after the other women also arrived with their report of the angels (Luke 24:9–12). As noted in Event 87, Köstenberger & Taylor (Sunday) also suggest that because the apostles were likely staying in multiple locations across Jerusalem and Bethany, the other women may have reported first to Peter and John and then been met by the risen Jesus (Matt 28:9–10, Event 87 at 8:00 AM) while still on their way to inform the remaining disciples."
  },
  {
    "id": "devotional-28",
    "eventNumber": "D",
    "date": 28,
    "time": "7:00 AM",
    "title": "Daily devotional",
    "wording": "Day 8 | Resurrection Sunday. Take a moment to read today's devotional as we reflect on the events of Holy Week: [DAY 8 DEVOTIONAL LINK] (1 segment)",
    "reference": "",
    "setting": "",
    "research": "",
    "perspectives": ""
  },
  {
    "id": "event-85",
    "eventNumber": "85",
    "date": 28,
    "time": "7:15 AM",
    "title": "Peter & John Run to Tomb",
    "wording": "Peter and John run to Jesus' tomb. They find the linen cloths and the face cloth lying separately. John sees and believes.",
    "reference": "Luke 24:12; John 20:3–10.",
    "setting": "Sunday morning following Mary Magdalene's and the women's report.",
    "research": "Carson (on John 20:3–10), Bock (on Luke 24:12), and Köstenberger & Taylor (Sunday, \"Peter and John Rush to the Tomb\") trace the eyewitness details of Peter and John's race to the sepulcher following the women's report. Setting out together and running through the streets to the garden tomb, the younger beloved disciple (John) outruns Peter, arrives first, and stoops to peer through the low doorway—seeing the linen strips (othonia) lying on the stone bench without entering (John 20:4–5; Köstenberger & Taylor [Insert, \"The Tomb of Jesus\"]). Arriving moments later, Simon Peter goes straight into the tomb and observes not only the linen cloths lying there, but also the face cloth (soudarion) that had been on Jesus's head, \"not lying with the linen cloths but folded up (entetyligmenon) in a place by itself\" (John 20:6–7)—decisive physical evidence that neither grave robbers nor disciples had stolen the body, since no thief or hurried conspirator would unwrap a corpse oiled with 75 pounds of sticky myrrh and aloes and neatly fold the head cloth before carrying away a naked body (Carson [on John 20:6–7]; Köstenberger & Taylor [Sunday]). Entering behind Peter, John \"saw and believed\" (John 20:8), while Peter returns home marveling at what had happened (Luke 24:12). Shifting 15 minutes earlier from the Original Time of 7:30 AM to 7:15 AM (30 minutes after the 6:45 AM report) allows time for their run to the tomb and inspection before Mary Magdalene's encounter with the risen Jesus outside the tomb at 7:45 AM.",
    "perspectives": "Bock (on Luke 24:12 & Additional Note) notes that while a few Western witnesses (D, Old Latin) omit Luke 24:12, the verse is overwhelmingly supported by early Alexandrian and other manuscripts (𝔓75\\mathfrak{P}^{75}, ℵ\\aleph, A, B, W, Θ\\Theta, Ψ\\Psi) and is confirmed by Luke's own cross-reference in Luke 24:24 (\"Some of those who were with us went to the tomb and found it just as the women had said\"; Köstenberger & Taylor [Sunday, fn. 19])."
  },
  {
    "id": "event-86",
    "eventNumber": "86",
    "date": 28,
    "time": "7:45 AM",
    "title": "Appearance to Mary",
    "wording": "Weeping outside the tomb, Mary Magdalene mistakes the risen Jesus for the gardener. Jesus calls her by name, \"Mary!\" She recognizes Him.",
    "reference": "John 20:11–18 (cf. Mark 16:9–11).",
    "setting": "Sunday morning in the garden immediately after Peter and John return home.",
    "research": "Carson (on John 20:11–18) and Köstenberger & Taylor (Sunday, \"Mary Returns to the Tomb and Encounters Jesus\") trace the first post-resurrection appearance of Jesus. Having followed Peter and John back to the garden tomb and remaining behind after the two men return to their homes (John 20:10–11), Mary Magdalene stands outside the tomb weeping. Stooping to look inside, she sees two angels in white sitting at the head and foot of the stone bench where Jesus's body had lain, who ask, \"Woman, why are you weeping?\" (20:12–13). Turning around, she sees Jesus standing there, but through her tears and grief (and supernatural veiling, cf. Luke 24:16; Köstenberger & Taylor [Sunday, fn. 22]) mistakes him for the caretaker/gardener (kēpouros) until Jesus speaks her name in Aramaic, \"Mary!\" (Mariam), prompting her joyful cry of recognition, \"Rabboni!\" (\"Teacher,\" 20:14–16). Instructing her not to cling to him because he has not yet ascended to the Father, Jesus commissions her to go to his \"brothers\" (his disciples, whom he now addresses with deep familial intimacy despite their desertion on Friday morning; Carson [on John 20:17]; Köstenberger & Taylor [Sunday]) and announce, \"I am ascending to my Father and your Father, to my God and your God\" (20:17–18). Scheduling this encounter at 7:45 AM—30 minutes after Peter and John's 7:15 AM inspection—situates Mary's appearance in the garden right after the two apostles depart.",
    "perspectives": "France (Appended Note, \"The Textual Evidence for the Ending of Mark\"; on Mark 16:9–20) and Köstenberger & Taylor (Sunday, fn. 13) note that while the Longer Ending of Mark (Mark 16:9–20, which states in 16:9 that Jesus \"appeared first to Mary Magdalene\") is absent from the earliest Greek manuscripts (ℵ\\aleph, B) and was likely not original to Mark, John 20:1–18 independently narrates Mary's encounter at the tomb. On how Mary's encounter relates to Jesus's appearance to the other women in Matthew 28:9–10, see Event 87."
  },
  {
    "id": "event-89",
    "eventNumber": "89",
    "date": 28,
    "time": "2:30 PM",
    "title": "Road to Emmaus",
    "wording": "The risen Jesus joins two disciples on the road to Emmaus and explains from the Scriptures why the Christ had to suffer and enter His glory.",
    "reference": "Luke 24:13–32 (cf. Mark 16:12).",
    "setting": "Easter Sunday afternoon on the seven-mile walk from Jerusalem to Emmaus (roughly 2:00–4:30 PM), culminating in recognition at the late-afternoon meal (~5:00 PM).",
    "research": "Bock (on Luke 24:13–32) and Köstenberger & Taylor (Sunday, \"Encounter on Emmaus Road\"; Glossary, \"Emmaus\") reconstruct the timeline of the Emmaus journey from three explicit markers in Luke's text: (1) it occurred \"that very day\" (en autē tē hēmera, Luke 24:13, Easter Sunday) after the women's morning report of the angelic vision and Peter and John's inspection of the empty tomb had circulated among the wider group of disciples (24:22–24); (2) Emmaus lay \"sixty stadia\" (about seven miles) from Jerusalem (24:13), a walk that took roughly two to two-and-a-half hours on foot (Köstenberger & Taylor [Glossary, \"Emmaus\"]; Bock [on Luke 24:13]); and (3) by the time Cleopas and his companion reached the village and urged the unrecognized Jesus to stay with them, \"it is toward evening and the day is now far spent\" (pros hesperan estin kai kekliken ēdē hē hēmera, 24:29)—indicating late afternoon as the sun declined toward the 5:59 PM sunset (Bock [on Luke 24:29]). Shifting 90 minutes earlier from the Original Time of 4:00 PM to 2:30 PM for the road conversation allows Cleopas and his companion to walk the seven miles during the early-to-mid afternoon (2:00–4:30 PM) while Jesus opens Moses and all the Prophets to explain the Messiah's suffering and glory (24:25–27), arrive at Emmaus in the late afternoon (\"toward evening,\" ~4:30 PM), recline at table and recognize him when he breaks the bread (~5:00 PM, 24:30–31), and immediately set out on the two-hour, seven-mile return hike to Jerusalem (5:00–7:30 PM, Event 91).",
    "perspectives": "Bock (on Luke 24:13 & Additional Note) notes that while several geographical sites have been proposed for ancient Emmaus—most notably el-Qubeibeh (about 7 miles northwest of Jerusalem) and Qaluniya / Motza (about 4 miles west of Jerusalem), as well as Nicopolis / 'Amwas (about 20 miles west, reflected in a textual variant reading \"160 stadia\" in ℵ\\aleph, K, Θ\\Theta)—the best-supported reading is \"sixty stadia\" (~7 miles, 𝔓75\\mathfrak{P}^{75}, A, B, D, L, W; Köstenberger & Taylor [Sunday; Glossary, \"Emmaus\"]), requiring roughly a two-hour walk each way."
  },
  {
    "id": "event-92",
    "eventNumber": "92",
    "date": 28,
    "time": "8:00 PM",
    "title": "Appearance to Disciples",
    "wording": "The risen Jesus stands among His gathered disciples, saying, \"Peace be with you.\" He shows them His hands and feet and eats fish before them.",
    "reference": "Luke 24:36–43; John 20:19–20.",
    "setting": "Sunday night inside the locked room in Jerusalem.",
    "research": "Bock (on Luke 24:36–43), Carson (on John 20:19–20), and Köstenberger & Taylor (Sunday, \"Jesus Appears to the Ten without Thomas\") synchronize the Lukan and Johannine accounts of Jesus's Easter Sunday evening appearance to the gathered disciples in Jerusalem. John 20:19 anchors the time on \"the evening of that day, the first day of the week\" (Ousēs oun opsias tē hēmera ekeinē tē mia sabbatōn), with the doors locked for fear of the Jewish authorities, while Luke 24:36 anchors the exact narrative moment: \"As they were talking about these things (Tauta de autōn lalountōn—the reports of the appearance to Simon and the Emmaus road encounter), Jesus himself stood among them, and said to them, 'Peace to you!'\" Startled and thinking they are seeing a ghost/spirit (pneuma, Luke 24:37), the disciples are reassured by Jesus showing them his pierced hands, feet, and side, inviting them to touch and see that he has flesh and bones (Luke 24:39–40; John 20:20), and eating a piece of broiled fish before their eyes (Luke 24:41–43)—decisively proving the physical, bodily reality of his resurrection (Bock [on Luke 24:39–43]; Carson [on John 20:20]; Köstenberger & Taylor [Sunday]). Shifting one hour later from the Original Time of 7:00 PM (or 6:00 PM in the initial draft) to 8:00 PM is essential to allow the Emmaus disciples to complete their two-hour, seven-mile return walk to Jerusalem (5:00–7:30 PM) and share their report with the Eleven (7:30–8:00 PM) before Jesus stands in their midst.",
    "perspectives": "Carson (on John 20:19) notes that although in strict Jewish liturgical reckoning a new calendar day began at sunset (5:59 PM), in ordinary narrative usage \"the evening of that day, the first day of the week\" naturally designates the Sunday night hours following Easter Sunday's daytime events before people retired for sleep (or reflects Roman midnight-to- midnight reckoning)."
  }
];

// Original ATRI devotional copy extracted from supplied HTML exports.
const DEVOTIONALS = {
  "21": {
    "title": "The King Who Weeps",
    "path": [
      "Jesus enters Jerusalem riding on a colt as the crowds rejoice (Luke 19:28–40; John 12:12–15)",
      "As He approaches the city, He weeps over Jerusalem (Luke 19:41–44)",
      "He enters the temple, looks around at everything, and leaves for Bethany at evening (Mark 11:11)"
    ],
    "reference": "Luke 19:41–42 (NASB)",
    "verse": "“When He approached Jerusalem, He saw the city and wept over it, saying, ‘If you had known on this day, even you, the things which make for peace! But now they have been hidden from your eyes.’”",
    "road": [
      "The Son of David entered His city to the sound of praise. Cloaks were laid upon the road. Branches were lifted in expectation. The crowd proclaimed what was true, though they did not yet understand the weight of their own words.",
      "“Blessed is the King who comes in the name of the Lord.”",
      "Christ, You did not silence their praise, for You are the promised King. Yet You were not carried by their expectations. As the voices rose, Your heart bore the knowledge they lacked.",
      "When You drew near and saw the city, You wept.\nOnly One who truly knows peace can grieve when it is refused. Only One who sees judgment clearly can sorrow before it falls. The crowd rejoiced in anticipated deliverance. You saw coming devastation. They proclaimed a kingdom. You prepared for a cross.",
      "Their praise was not wrong. It was incomplete.",
      "They desired freedom from Rome. You came to reconcile them to God.",
      "They welcomed a ruler. You arrived as Redeemer.",
      "Still, You entered. Not compelled by acclaim, nor deterred by coming rejection. You rode forward in obedience to the Father’s will. By evening, You stood in the temple courts, looking upon what You would soon cleanse. The King had come to His city, and nothing would turn Him aside.",
      "The hour draws near.",
      "Let the rejoicing crowd consider the weeping King."
    ],
    "invitation": [
      "The crowd spoke rightly yet understood poorly. It is possible to proclaim Christ and still misunderstand His mission. It is possible to celebrate His nearness and remain blind to the peace He brings.",
      "Where do I rejoice in Christ while resisting what He sees?",
      "If His tears expose what I overlook, will I listen?"
    ],
    "prayer": [
      "Lord Jesus, You are the rightful King, and Your authority is marked by tears. Guard me from shallow praise that avoids deep surrender. Teach me to welcome You not only as Savior from what troubles me, but as Lord over what I would rather keep. Open my eyes to the peace that comes through Your cross."
    ],
    "closing": [
      "This morning’s texts will begin with celebration and quickly turn to sorrow. Do not rush past the shift. When praise fills your screen, remember the tears that follow. The hour draws near. Walk carefully with the King who sees more than you do."
    ]
  },
  "22": {
    "title": "The House He Claims",
    "path": [
      "Enters the temple and drives out those buying and selling (Mark 11:15–16)",
      "Declares the temple to be a house of prayer for all the nations (Mark 11:17; Isaiah 56:7; Jeremiah 7:11)",
      "Leaves the city at evening and returns to Bethany (Mark 11:19)"
    ],
    "reference": "Mark 11:17 (NASB)",
    "verse": "“And He began to teach and say to them, ‘Is it not written: “My house will be called a house of prayer for all the nations”? But you have made it a den of robbers.’”",
    "road": [
      "The King entered His house, not as a guest but as its rightful Lord. The outer courts were active and orderly, sacrifices moving in rhythm, currency exchanging hands, systems functioning with familiar efficiency. Yet what appeared devoted had grown distorted, and what was meant to facilitate communion had become crowded with convenience.",
      "Christ, You did not step into the temple to preserve its appearance. You entered to restore its purpose.",
      "Only One who possesses the house has authority to cleanse it. Only One who is Himself the true dwelling place of God among men can define what worship must be. When You declared, “My house shall be called a house of prayer for all the nations,” You were not adjusting a practice; You were reclaiming holy ground.",
      "Prayer had been displaced by profit. Reverence had yielded to routine. Access to God had become mediated by transaction rather than surrender. What was meant to echo with dependence now resounded with commerce.",
      "And so You overturned the tables.",
      "Not as a display of temper, but as an expression of covenant fidelity. Not to dismantle worship, but to purify it. You would not allow what was common to move freely through what was consecrated. You would not leave untouched what misrepresented the Father’s heart.",
      "The temple was a shadow of reconciliation. You stood within it as the fulfillment of reconciliation. The symbol could not remain corrupted when the Substance had arrived.",
      "You cleanse what You claim. You purify what You inhabit. You confront what You love.",
      "The hour draws nearer.",
      "Let the defiled house yield to holy fire."
    ],
    "invitation": [
      "The temple was not abandoned; it was misdirected. Its activity was not empty of motion, but empty of prayer. It is possible to maintain the structure of devotion while losing the substance of communion. It is possible to protect what feels sacred while resisting what is truly holy.",
      "If Christ claims what is His, then He does not overlook what distorts it.",
      "Where has religious activity replaced true dependence on the Lord?",
      "Where have I grown accustomed to what He intends to overturn?"
    ],
    "prayer": [
      "Lord Jesus, You are holy and You are near. You do not cleanse to shame, but to restore. Enter what I have allowed to become familiar. Overturn what crowds out communion. Remove what misrepresents Your presence. Make my life a house of prayer, ordered by Your zeal and sustained by Your mercy. Let nothing remain that resists Your rightful claim."
    ],
    "closing": [
      "Today’s texts will not whisper; they will overturn. As each message arrives, do not measure Christ’s zeal by your comfort. The hour draws nearer. Yield quickly to the cleansing that prepares you for what is to come."
    ]
  },
  "23": {
    "title": "The Tree That Testifies",
    "path": [
      "On the road, the disciples see the fig tree withered from the roots (Mark 11:20–21)",
      "In the temple courts, chief priests and elders question His authority (Mark 11:27–33)",
      "Pharisees and Herodians test Him about Caesar’s tax (Mark 12:13–17)",
      "Sadducees dispute the resurrection (Mark 12:18–27)",
      "A scribe asks about the greatest commandment (Mark 12:28–34)",
      "Jesus pronounces woes and laments over Jerusalem (Matthew 23:1–39)",
      "On the Mount of Olives, He speaks of coming judgment and the Son of Man’s return (Mark 13:1–37)"
    ],
    "reference": "Mark 11:20–21 (NASB)",
    "verse": "“As they were passing by in the morning, they saw the fig tree withered from the roots. Being reminded, Peter said to Him, ‘Rabbi, look, the fig tree which You cursed has withered.’”",
    "road": [
      "When the disciples passed by in the morning, the tree that had once promised fruit stood withered from the roots. It was not merely fading at the edges or stripped of a few branches. Its life had been addressed at its source. What had appeared healthy from a distance was now revealed as hollow at its core.",
      "Christ, You did not curse the tree in impatience. You revealed through it what fruitlessness becomes when examined by the authority of the Son.",
      "The fig tree had leaves, and leaves create expectation. Leaves suggest vitality. Leaves signal that fruit should be near. Yet when You approached seeking what rightfully belonged to the season, there was nothing to offer. The appearance remained. The substance did not.",
      "Only One who searches the heart can speak to the root. Only One who stands as Judge and Redeemer can expose what lies beneath outward profession. What occurred on the road was not isolated from what would unfold in the temple courts. The withered tree was a living parable.",
      "Israel had the law. The leaders had the Scriptures. The temple had sacrifice.",
      "But heaven sought fruit. The tree withered from the roots.",
      "That morning’s sight would echo throughout the day. Authority would be challenged, but the true Authority stood unmoved. Wisdom would be tested, yet divine wisdom answered without strain. Resurrection would be debated, though Life Himself was speaking. Commandments would be recited, while love for God stood embodied before them. Woes would be pronounced because leaves cannot conceal barrenness forever.",
      "You were not merely answering questions. You were unveiling reality.",
      "The fig tree testified that proximity to sacred things does not equal participation in divine life. It warned that covenant privilege without covenant obedience cannot endure inspection. It declared that fruitlessness, when left unrepented, does not remain neutral.",
      "You expose what is barren. You judge what is rootless. You call forth what is real.",
      "The hour draws nearer.",
      "Let the barren and the believing examine their fruit."
    ],
    "invitation": [
      "The withered tree was not meant to provoke curiosity but reflection. It stands as a warning that leaves can deceive both the observer and the one who bears them. Activity, knowledge, and proximity to sacred things cannot substitute for obedience that flows from a living root.",
      "If Christ searches beneath the surface, He searches in mercy as well as truth.",
      "Where have I relied on appearance rather than abiding?",
      "If He examines the root, will He find living faith or hollow profession?"
    ],
    "prayer": [
      "Lord Jesus, You see what lies beneath what I display. You do not mistake leaves for fruit, nor words for obedience. Search the root of my life. Where there is barrenness, bring repentance. Where there is profession without perseverance, bring renewal. Let my faith not be external only, but rooted deeply in You, the true source of life. Preserve me from the judgment that fruitlessness invites, and grow in me what endures."
    ],
    "closing": [
      "The questions in the temple today will grow sharper as the hours unfold. Authority will be tested. Truth will be resisted. Judgment will be declared. As each message arrives, remember the tree on the road. The hour draws nearer. Let what is unseen in you be made ready before it is exposed."
    ]
  },
  "24": {
    "title": "The Price of Betrayal",
    "path": [
      "Jesus teaches openly as chief priests and scribes watch for a way to arrest Him (Luke 20:1; 22:2)",
      "Chief priests and elders plot to kill Him but fear the crowds (Matthew 26:3–5)",
      "Judas agrees to betray Jesus for thirty pieces of silver (Matthew 26:14–16)",
      "As evening falls, Jesus withdraws from Jerusalem with the disciples (Luke 21:37)"
    ],
    "reference": "Matthew 26:14–15 (NASB)",
    "verse": "“Then one of the twelve, named Judas Iscariot, went to the chief priests and said, ‘What are you willing to give me to betray Him to you?’ And they weighed out thirty pieces of silver to him.”",
    "road": [
      "The plotting had been quiet.",
      "The hostility restrained by fear.",
      "The leaders watched and waited.",
      "But on this day, betrayal found a voice.",
      "Christ, You were not seized by accident. You were not overtaken by surprise. The cross did not begin in Gethsemane; it moved forward when one of Your own measured Your worth in silver.",
      "Thirty pieces.",
      "The price of a slave.",
      "The valuation of wounded property.",
      "The sum weighed out for the Shepherd of Israel.",
      "Only One who knew the Father’s will in full could remain unmoved by the smallness of that exchange. Only One who had already resolved to lay down His life could endure being sold by familiar hands.",
      "Judas did not force the hour.",
      "He stepped into it.",
      "What had been plotted in secret now gained cooperation from within the circle of twelve. Proximity did not prevent betrayal. Participation in miracles did not secure loyalty. The presence of Christ does not override the will of man.",
      "The silver was counted.",
      "The agreement made.",
      "The opportunity sought.",
      "Yet even here, redemption was not threatened.",
      "The Lamb was not cornered.",
      "The Son was not overpowered.",
      "The covenant was not at risk.",
      "What men arranged in darkness, the Father had ordained for glory.",
      "You withdrew that evening not in retreat, but in resolve. The hour did not rush You. It moved according to the Father’s design.",
      "The hour draws nearer.",
      "Let the faithful and the wavering consider the cost."
    ],
    "invitation": [
      "Judas walked with You, listened to You, witnessed Your works, and still negotiated Your worth. Betrayal did not begin with silver. It began with a heart that no longer treasured You rightly. The exchange in the temple courts only revealed what had already shifted within.",
      "Where has my heart begun to value something more than Christ?",
      "Where has my loyalty to Him begun to weaken?"
    ],
    "prayer": [
      "Lord Jesus, You were sold, yet You did not resist the path set before You. Guard my heart from quiet drift. Preserve me from divided loyalty. Let Your worth remain greater than any gain I might pursue. Where my devotion weakens, strengthen it. Where my allegiance falters, restore it. Keep me near You in truth."
    ],
    "closing": [
      "Today’s texts move quietly but decisively. There is no public spectacle, only decisions made in shadow. As each message arrives, remember that the hour draws nearer. Guard your heart in the small exchanges, for they shape the greater surrender."
    ]
  },
  "25": {
    "title": "The Cup Remains",
    "path": [
      "Jesus sends Peter and John to prepare the Passover (Luke 22:7–13)",
      "He washes the disciples’ feet and gives a new commandment (John 13:3–15, 34)",
      "He exposes the betrayer; Judas departs into the night (John 13:21–30)",
      "He institutes the Lord’s Supper (Luke 22:19–20)",
      "He teaches, comforts, and calls them to abide (John 14–17)",
      "He goes to Gethsemane and prays in agony (Luke 22:39–44)",
      "He is betrayed with a kiss and arrested (Luke 22:47–53)"
    ],
    "reference": "Luke 22:42 (NASB)",
    "verse": "“Father, if You are willing, remove this cup from Me; yet not My will, but Yours be done.”",
    "road": [
      "The table had been set and the covenant meal shared. Bread was broken. The cup passed from hand to hand. Words of love and promise filled the room as feet were washed by the One whom angels worship. The betrayer stepped into the night and was followed by a hymn sung as You led them toward the Mount of Olives.",
      "Everything unfolded according to divine appointment. Yet what remained before You was not symbolic. It was substance.",
      "Christ, the garden was not an interruption to redemption. It was its proving ground.",
      "The cup You faced was the concentrated judgment of God against sin — the righteous wrath stored up across generations of rebellion. From Eden’s first transgression to Israel’s covenant failures, from hidden idolatry to open hypocrisy, the debt of humanity stood before the justice of God. That cup was not deserved by You. It belonged to us.",
      "Only One without sin could stand before it without condemnation. Only One fully obedient could accept what justice required. Your request was not rebellion against the Father’s will. It was the honest weight of holy humanity confronting suffering unmeasured. Yet even in anguish, Your obedience did not fracture.",
      "“Not My will, but Yours be done.”",
      "This was not reluctant submission. It was covenant resolve. The will of the Son aligned perfectly with the will of the Father. Redemption would not be forced upon You by soldiers or sealed by betrayal. It was embraced in surrender long before the arrest.",
      "The disciples slept beneath sorrow. The betrayer advanced through darkness. The guards approached with weapons. But heaven had already heard the greater victory.",
      "The cross was not imposed upon You. It was chosen in prayer. The cup was not removed. It remained.",
      "The hour has come.",
      "Let the willing and the wavering watch and pray."
    ],
    "invitation": [
      "Obedience in the garden preceded suffering on the cross. Surrender was settled before the nails were driven. The battle was not first against soldiers, but against the will.",
      "Where do I resist the Father’s will when it conflicts with my comfort?",
      "What cup am I asking to be removed when He is calling me to trust Him within it?"
    ],
    "prayer": [
      "Father, not my will, but Yours be done. When obedience feels costly and surrender feels heavy, anchor me in the obedience of the Son. Teach me to trust Your will above my fear. Strengthen my resolve where I am weak. Keep me awake where I would drift. Let my submission be real, shaped by Christ who chose the cup for my redemption."
    ],
    "closing": [
      "Tonight’s texts will move from table to garden to arrest. Do not hurry past the prayer in the darkness. The cross was embraced before it was endured. The hour has come. Watch with Him."
    ]
  },
  "26": {
    "title": "It Is Finished",
    "path": [
      "Through the night, Jesus is questioned and abused under guard (Luke 22:63–65)",
      "Peter denies Him three times; the rooster crows; Peter weeps (Luke 22:54–62)",
      "The council condemns Him and sends Him to Pilate (Luke 22:66–71)",
      "Pilate and Herod examine and mock Him (Luke 23:1–12)",
      "The crowd demands Barabbas (Luke 23:18–25)",
      "Soldiers mock Him and crown Him with thorns (Matthew 27:27–31)",
      "He is led to Golgotha; Simon carries the cross (Luke 23:26)",
      "He is crucified at the third hour (Mark 15:25)",
      "Darkness covers the land from the sixth to the ninth hour (Mark 15:33)",
      "He cries out and declares, “It is finished” (John 19:30)",
      "He dies; the curtain tears; the earth shakes (Matthew 27:50–51)",
      "His body is laid in a tomb before evening (John 19:38–42)"
    ],
    "reference": "John 19:30 (NASB)",
    "verse": "“Therefore when Jesus had received the sour wine, He said, ‘It is finished!’ And He bowed His head and gave up His spirit.”",
    "road": [
      "The night had already borne witness to injustice, false testimony, striking hands, and a disciple’s denial sealed by the thrice cry of the rooster. By dawn, the Innocent stood condemned while a murderer was released. Mockery replaced judgment. A crown of thorns crowned the King of glory.",
      "Christ, nothing about this day was accidental or out of the Godhead's sovereign control.",
      "The cross was not the triumph of Rome nor the success of religious envy. It was the ordained convergence of divine justice and divine mercy. What men intended as disposal, God ordained as redemption.",
      "At the third hour, You were nailed to wood fashioned by human hands. At the sixth hour, darkness fell not as coincidence but as sign. Creation itself bore witness that something more than execution was taking place. Judgment was not falling upon a criminal. It was falling upon the Substitute.",
      "The cry of abandonment was not theatrical; it was covenantal. The sinless One stood where covenant breakers deserved to stand. The wrath stored against rebellion was not dismissed. It was poured out.",
      "Only One could bear it. Only One could endure it. Only One could finish it.",
      "When You said, “It is finished,” You did not declare defeat. You announced completion. The debt was paid in full. The sacrifice was accepted. The shadows of temple and altar reached their fulfillment. The veil that concealed access tore from top to bottom because access had been secured by blood.",
      "You bowed Your head. You gave up Your spirit. No one took Your life. In love, You laid it down.",
      "The cross was not tragedy alone; it was transaction. Not merely suffering, but satisfaction. Not merely death, but redemption accomplished.",
      "The hour has been fulfilled.",
      "Let the guilty and the forgiven behold the Lamb."
    ],
    "invitation": [
      "The cross does not simply display love; it demands reckoning. If the Son of God bore wrath in my place, then my sin is neither small nor excusable. Yet if He finished the work entirely, then my striving adds nothing to what He accomplished.",
      "Do I treat my sin lightly when it required such a price?",
      "Do I trust fully in what Christ has finished, or do I still attempt to complete what He declared done?"
    ],
    "prayer": [
      "Lord Jesus, You finished what I could never begin. You bore what I could never endure. Keep me from diminishing the weight of my sin or the sufficiency of Your sacrifice. Let gratitude replace pride. Let repentance replace excuse. Anchor my hope not in effort, but in the finished work of the cross."
    ],
    "closing": [
      "Today’s texts will move hour by hour through suffering, darkness, and death. Do not rush to the resurrection. Stand at the cross. The hour has been fulfilled. Behold the Lamb who takes away the sin of the world."
    ]
  },
  "27": {
    "title": "The Silence Between",
    "path": [
      "Chief priests and Pharisees secure the tomb with a seal and a guard (Matthew 27:62–66)",
      "It is the Sabbath. The women rest and wait (Luke 23:56)",
      "Jesus remains in the tomb. The Sabbath passes in silence (Matthew 27:59–61)"
    ],
    "reference": "Matthew 27:65–66 (NASB)",
    "verse": "“Pilate said to them, ‘You have a guard; go, make it as secure as you know how.’ And they went and made the grave secure, and along with the guard they set a seal on the stone.\"",
    "road": [
      "The stone was rolled into place.",
      "The seal was fixed.",
      "The guard was posted.",
      "From earth’s vantage point, it was finished in the language of defeat. The body lay wrapped in linen. The voices that once cried “Hosanna” were absent. The disciples were scattered, gathering quietly behind closed doors. The women rested because the Sabbath required it, though their hearts were not at rest.",
      "Silence settled over Jerusalem.",
      "Christ, nothing moved visibly. No miracle interrupted the stillness. No angel announced what was coming. The tomb appeared final. The seal appeared secure. The guard appeared sufficient.",
      "But heaven was not anxious.",
      "The work declared finished on Friday did not unravel in the grave. The covenant sealed in blood did not weaken in darkness. The Father did not reconsider. The Son did not fail. The Spirit did not withdraw.",
      "The body lay still. The promise did not.",
      "On earth, there were questions. Had they misunderstood? Had hope been misplaced? What does obedience mean when it seems to end in loss? What does faith hold to when the voice of Christ is silent?",
      "In heaven, there was no uncertainty. The Lamb slain from the foundation of the world had completed the offering. The rest of the Sabbath did not signal defeat; it marked completion. As God once rested after creation, so now redemption awaited its unveiling.",
      "The stone was sealed.",
      "The guard was set.",
      "The silence held.",
      "The hour has been fulfilled.",
      "Let the waiting and the weary remain steadfast."
    ],
    "invitation": [
      "There are moments when obedience feels unanswered and hope appears buried. Saturday teaches us that silence is not abandonment and stillness is not failure. What appears sealed to us is never sealed to God.",
      "When heaven seems quiet, will I remain faithful?",
      "When I cannot see movement, will I trust what Christ has finished?"
    ],
    "prayer": [
      "Father, when I sit in silence and do not understand Your timing, steady my heart. When circumstances appear sealed and immovable, remind me that You are not confined by stone or guard. Teach me to wait without despair. Anchor me in the finished work of Christ while I await what You will reveal."
    ],
    "closing": [
      "Today’s texts will feel quiet. A stone. A seal. A Sabbath. Do not mistake silence for defeat. The hour has been fulfilled. Remain watchful in hope."
    ]
  },
  "28": {
    "title": "He Has Risen",
    "path": [
      "Very early, women go to the tomb with spices (Matthew 28:1; Luke 24:1)",
      "The stone is rolled away; the tomb is empty (Matthew 28:2–6)",
      "Angels announce, “He is not here, for He has risen.” (Matthew 28:6)",
      "The risen Jesus appears to Mary Magdalene (John 20:11–18)",
      "On the road to Emmaus, He opens the Scriptures and is known in the breaking of bread (Luke 24:13–35)",
      "That evening, Jesus stands among the disciples and says, “Peace be with you.” (John 20:19–20)"
    ],
    "reference": "Matthew 28:6 (NASB)",
    "verse": "“He is not here, for He has risen, just as He said. Come, see the place where He was lying.”",
    "road": [
      "The women came at first light, carrying spices meant for death. They did not arrive expecting triumph. They came prepared to anoint a body, to grieve what had been lost, to sit near what had been sealed.",
      "The stone had already been moved.",
      "Not to let Him out.",
      "But to let witnesses in.",
      "Christ, the resurrection was not reversal. It was revelation.",
      "The cross had not failed. The grave had not prevailed. The silence of Saturday had not undone the work of Friday. What was declared finished was now declared victorious. The Father had accepted the sacrifice. Death had exhausted its claim. The Son did not escape the grave; He conquered it.",
      "Only One who truly died could truly rise. Only One who bore sin’s penalty could break sin’s power. The empty tomb was not spectacle. It was vindication.",
      "“He is not here, for He has risen, just as He said.”",
      "Just as He said.",
      "The promise spoken in Galilee.",
      "The warnings given on the road.",
      "The assurance whispered before betrayal.",
      "Nothing had failed.",
      "Mary wept until her name was spoken. Two disciples walked in confusion until the Scriptures were opened. The gathered eleven trembled until the risen Christ stood among them and spoke peace.",
      "The resurrection did not erase the wounds. It transformed them. The One who was crucified now stood alive. Not as memory. Not as spirit. But as Lord.",
      "The hour has been fulfilled.",
      "Let the fearful and the faithful behold the risen King."
    ],
    "invitation": [
      "The resurrection is not merely proof that Jesus lives. It is the declaration that His sacrifice was sufficient and His promises trustworthy. If He has risen just as He said, then every word He spoke stands.",
      "Do I live as though Christ is risen, or as though the stone still seals hope?",
      "Where must resurrection truth confront my lingering fear?"
    ],
    "prayer": [
      "Risen Lord, You are not confined to a grave nor limited by what I see. Thank You that death did not hold You and sin did not defeat You. Strengthen my faith in what You have accomplished. Speak my name as You did Mary’s. Open the Scriptures as You did on the road. Stand among my fears and speak peace. Let resurrection truth shape how I live."
    ],
    "closing": [
      "Today’s texts will move from an empty tomb to opened eyes to spoken peace. Do not rush past the wonder. The hour has been fulfilled. Rejoice in the risen Christ."
    ]
  }
};

const DAYS=[
 {date:20,weekday:"Saturday",label:"Bethany",title:"Saturday before Palm Sunday",sub:"The beginning in Bethany"},
 {date:21,weekday:"Sunday",label:"Palm Sunday",title:"Palm Sunday",sub:"The arrival in Jerusalem"},
 {date:22,weekday:"Monday",label:"Holy Monday",title:"Holy Monday",sub:"The temple and the fig tree"},
 {date:23,weekday:"Tuesday",label:"Holy Tuesday",title:"Holy Tuesday",sub:"Teaching in Jerusalem"},
 {date:24,weekday:"Wednesday",label:"Holy Wednesday",title:"Holy Wednesday",sub:"The plot and the betrayal"},
 {date:25,weekday:"Thursday",label:"Maundy Thursday",title:"Maundy Thursday",sub:"The final meal and the garden"},
 {date:26,weekday:"Friday",label:"Good Friday",title:"Good Friday",sub:"The trial, the cross and the burial"},
 {date:27,weekday:"Saturday",label:"Holy Saturday",title:"Holy Saturday",sub:"The Sabbath rest"},
 {date:28,weekday:"Sunday",label:"Easter Sunday",title:"Resurrection Sunday",sub:"He is risen"}
];
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const dayFor=d=>DAYS.find(x=>x.date===d);
const scheduledDay=d=>EVENTS.filter(e=>e.date===d);
const dev=e=>e.eventNumber==="D"||e.isReflection;
const REFLECTIONS=DAYS.filter(d=>!scheduledDay(d.date).some(dev)).map(d=>({id:"reflection-"+d.date,date:d.date,isReflection:true,eventNumber:"D",title:DEVOTIONALS[d.date]?.title||"Opening Saturday reflection",wording:"",reference:DEVOTIONALS[d.date]?.reference||"",time:"",setting:""}));
const ALL_MOMENTS=[...EVENTS,...REFLECTIONS];
const getEvent=id=>ALL_MOMENTS.find(e=>e.id===id);
const dayEvents=d=>[...ALL_MOMENTS.filter(e=>e.date===d&&dev(e)),...ALL_MOMENTS.filter(e=>e.date===d&&!dev(e))];
function timestamp(e){const m=e.time.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)$/i);if(!m)throw Error("Invalid scheduled time: "+e.time);return new Date(2027,2,e.date,Number(m[1])%12+(m[4].toUpperCase()==="PM"?12:0),Number(m[2]),Number(m[3]||0)).getTime()}
const SCHEDULE=EVENTS.map(e=>({...e,stamp:timestamp(e)})).sort((a,b)=>a.stamp-b.stamp);
const CAMPAIGN_END=new Date(2027,2,29).getTime();
function getClockState(now){let index=-1;for(let i=0;i<SCHEDULE.length;i++){if(SCHEDULE[i].stamp<=now)index=i;else break}return {latest:index>=0?SCHEDULE[index]:null,next:SCHEDULE[index+1]||null,index,finished:now>=CAMPAIGN_END}}
function eventTitle(e){return dev(e)?DEVOTIONALS[e.date]?.title||e.title:e.title}
function currentDateTime(ms){const f=new Intl.DateTimeFormat("en-US",{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});return f.format(new Date(ms))}
const params=new URLSearchParams(location.search);
let simulated=(params.get("clock")||root.dataset.clock||"preview")!=="actual",playing=false,playTimer=null;
let previewStamp=new Date(2027,2,22,8,30).getTime();
const dates=$("#days"),timeline=$("#timeline"),search=$("#findEvent"),searchResults=$("#searchResults"),clear=$("#clearSearch");
let initial=getEvent(location.hash.slice(1));
if(initial&&!initial.isReflection&&simulated)previewStamp=timestamp(initial);
let clockState=getClockState(simulated?previewStamp:Date.now());
let current=initial||clockState.latest||clockState.next||EVENTS[0];
let currentDate=current.date,filter="All",expanded=new Set(initial?[initial.id]:[]);
let followingLive=!initial||initial.id===clockState.latest?.id;
function timePeriod(time){
 if(!time)return "Morning";
 const m=time.match(/^(\d{1,2}):\d{2}(?::\d{2})?\s*(AM|PM)$/i);
 if(!m)return "During the day";let h=Number(m[1])%12+(m[2].toUpperCase()==="PM"?12:0);
 return h<6?"Before dawn":h<12?"Morning":h<17?"Afternoon":"Evening";
}
function shortRef(s){return String(s).split(";")[0].split(" (cf.")[0].replace(/\.$/,"")}
function scriptureUrl(s){return "https://www.biblegateway.com/passage/?search="+encodeURIComponent(shortRef(s))}
function timeHtml(s){if(!s)return "AM";const m=s.match(/^(.*)\s(AM|PM)$/i);return m?esc(m[1])+"<small>"+esc(m[2])+"</small>":esc(s)}
function wording(e){if(!dev(e))return e.wording;if(e.wording)return e.wording.replace(/^(Day\s+\d+\s*\|\s*[^.]+\.\s*)/i,"").replace(/:\s*\[DAY \d+ DEVOTIONAL LINK\]\s*\(1 segment\)/i,".");return DEVOTIONALS[e.date]?.road[0]||"The devotional for this day has not yet been supplied."}
function researchBlock(title,body){return body?`<details class="research"><summary>${esc(title)}</summary><p>${esc(body)}</p></details>`:""}
function devotionalParagraphs(paragraphs){return paragraphs.map(p=>'<p>'+esc(p)+'</p>').join("")}
function devotionalReading(e){
 const copy=DEVOTIONALS[e.date];if(!copy)return '<p class="context-text">The opening Saturday devotional is awaiting copy.</p>';
 return `<div class="dev-reading"><section class="dev-path"><h4 class="context-heading">His Path Today</h4><ul>${copy.path.map(p=>'<li>'+esc(p)+'</li>').join("")}</ul></section><section class="dev-word scripture"><span class="scripture-label">The Word</span><blockquote>${esc(copy.verse)}</blockquote><p class="dev-reference">${esc(copy.reference)}</p></section><section class="dev-road"><h4 class="context-heading">The Road</h4>${devotionalParagraphs(copy.road)}</section><section class="dev-invitation"><h4 class="context-heading">The Invitation</h4>${devotionalParagraphs(copy.invitation)}</section><section class="dev-prayer"><h4 class="context-heading">Prayer</h4>${devotionalParagraphs(copy.prayer)}</section><section class="dev-closing"><h4 class="context-heading">Closing Thought</h4>${devotionalParagraphs(copy.closing)}</section></div><div class="link-row dev-link-row"><button type="button" class="btn-custom copy-link" data-close-dev="${e.id}">Close devotional</button><button type="button" class="btn-custom copy-link" data-copy="${e.id}">Copy devotional link</button></div>`;
}
function detailHtml(e){
 if(dev(e))return devotionalReading(e);
 return `${e.id==="event-4"?'<img class="feature-img" src="'+esc(PALM_SRC)+'" alt="Artistic reconstruction of a donkey colt walking over palm branches and garments">':""}<div class="scripture"><span class="scripture-label">Scripture</span><p>${esc(e.reference)}</p><a href="${esc(scriptureUrl(e.reference))}" target="_blank" rel="noopener noreferrer">Read the passage on Bible Gateway</a></div><h4 class="context-heading">Historical setting</h4><p class="context-text">${esc(e.setting)}</p>${researchBlock("A closer look at the research",e.research)}${researchBlock("How scholars understand this event",e.perspectives)}<div class="link-row"><button type="button" class="btn-custom copy-link" data-copy="${e.id}">Copy link to this moment</button></div>`;
}
function renderDates(){
 dates.innerHTML=DAYS.map(d=>`<button class="btn-custom day-button" type="button" data-day="${d.date}" aria-pressed="${d.date===currentDate}" data-live-day="${d.date===clockState.latest?.date&&!clockState.finished}" aria-label="${esc(d.title+", March "+d.date)}"><span class="day-num">${d.date}</span><span><span class="day-name">${esc(d.label)}</span><span class="day-weekday">${esc(d.weekday)}</span></span></button>`).join("");
}
function renderDay(){
 let d=dayFor(currentDate), list=dayEvents(currentDate);
 $("#dayDate").textContent=d.weekday+", March "+d.date;
 $("#dayTitle").textContent=d.title;$("#daySub").textContent=d.sub;
 $("#previousDay").disabled=currentDate===20;$("#nextDay").disabled=currentDate===28;
 const following=$("#followingDay"),end=$(".end-day");
 end.hidden=currentDate===28;
 $("#followingDayLabel").textContent=currentDate===28?"":dayFor(currentDate+1).title;
 following.disabled=currentDate===28;
 let periods=[...new Set(list.filter(e=>!dev(e)).map(e=>timePeriod(e.time)))];
 const filterValues=["All",...periods];
 if(!filterValues.includes(filter))filter="All";
 $("#periods").innerHTML=filterValues.map(p=>`<button class="btn-custom period-filter" type="button" data-period="${esc(p)}" aria-pressed="${p===filter}">${esc(p==="All"?"All moments":p)}</button>`).join("");
 renderTimeline();
}
function renderTimeline(){
 const all=dayEvents(currentDate),normal=all.filter(e=>!dev(e)),data=filter==="All"?all:all.filter(e=>dev(e)||e.id===clockState.latest?.id||timePeriod(e.time)===filter);
 const count=data.filter(e=>!e.isReflection).length,total=all.filter(e=>!e.isReflection).length;
 $("#eventCount").textContent=filter==="All"?count+" moments":count+" of "+total+" moments";
 let previous="";
 timeline.innerHTML=data.map(e=>{
  const p=timePeriod(e.time),open=expanded.has(e.id),isDev=dev(e),isCurrent=e.id===clockState.latest?.id&&!clockState.finished,isNext=e.id===clockState.next?.id;
  let period=isDev?"":p===previous?"":`<div class="period-heading">${esc(p)}</div>`;if(!isDev)previous=p;
  const ref=isDev?DEVOTIONALS[e.date]?.reference||"Daily devotional":shortRef(e.reference);
  const title=eventTitle(e),message=isDev?wording(e):e.wording;
  return period+`<article id="${e.id}" class="timeline-event${isDev?" devotional":""}${isCurrent?" is-current":""}${isNext?" is-next":""}" ${isCurrent?'aria-current="true"':""} data-moment="${e.id}"><div class="time-col" aria-label="${esc(e.time||"Morning devotional")}">${e.time?timeHtml(e.time):'<span class="reflection-time">Daily</span>'}</div><div class="event-card${open?" is-open":""}"><div class="event-main"><div class="moment-status" ${isCurrent||isNext?"":"hidden"}>${isCurrent?"Most recent text":"Coming next"}</div>${isDev?'<div class="dev-label">Daily devotional</div>':""}<h3 class="event-title">${esc(title)}</h3><p class="event-message">${esc(message)}</p><div class="event-actions"><span class="ref-short">${esc(ref)}</span><button type="button" class="btn-custom explore-btn" data-toggle="${e.id}" aria-expanded="${open}" aria-controls="detail-${e.id}"><span>${open?(isDev?"Close devotional":"Close details"):isDev?"Read devotional":"Explore Scripture & context"}</span><span class="chevron ${open?"up":"down"}" aria-hidden="true"></span></button></div></div><div id="detail-${e.id}" class="event-detail"${open?"":" hidden"}>${open?detailHtml(e):""}</div></div></article>`;
 }).join("");
}
function selectDate(date,scroll=false,event=null,follow=false){
 const data=dayEvents(date);if(!data.length)return;
 currentDate=date;filter="All";current=event||data[0];followingLive=follow;
 expanded=new Set(event?[event.id]:[]);renderDates();renderDay();if(event)reflectLink(current,true);else history.replaceState(null,"","#day-"+date);
 const button=dates.querySelector('[data-day="'+date+'"]');
 if(window.matchMedia("(max-width:790px)").matches)button?.scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"});
 if(scroll)$("#dayHeader").scrollIntoView({behavior:"smooth",block:"start"});
}
function revealEvent(e,scroll=true){
 if(!e)return;
 selectDate(e.date,false,e);
 reflectLink(e,true);
 if(scroll)requestAnimationFrame(()=>document.getElementById(e.id)?.scrollIntoView({behavior:"smooth",block:"start"}))
}
function reflectLink(e,write){
 if(!e)return;

 if(write)history.replaceState(null,"","#"+e.id);
}
function toggleEvent(button){
 const e=getEvent(button.dataset.toggle);if(!e)return;
 const article=document.getElementById(e.id),card=article.querySelector(".event-card"),d=document.getElementById("detail-"+e.id),open=!expanded.has(e.id);
 if(open){
  expanded.add(e.id);d.innerHTML=detailHtml(e);d.hidden=false;card.classList.add("is-open");
  current=e;reflectLink(e,true);
 }else{
  expanded.delete(e.id);d.hidden=true;card.classList.remove("is-open");
 }
 button.setAttribute("aria-expanded",String(open));
 button.innerHTML=`<span>${open?(dev(e)?"Close devotional":"Close details"):dev(e)?"Read devotional":"Explore Scripture & context"}</span><span class="chevron ${open?"up":"down"}" aria-hidden="true"></span>`;
}
function toast(text){const el=$("#toast");el.textContent=text;el.style.visibility="visible";clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.style.visibility="hidden",2600)}
async function copyLink(id){const u=new URL(location.href);u.hash=id;try{await navigator.clipboard.writeText(u.href);toast("Event link copied")}catch{const el=document.createElement("textarea");el.value=u.href;document.body.append(el);el.select();const ok=document.execCommand("copy");el.remove();toast(ok?"Event link copied":"Could not copy the link. Select the address in your browser.")}}
dates.addEventListener("click",e=>{const b=e.target.closest("[data-day]");if(b)selectDate(Number(b.dataset.day),false)});
$("#previousDay").addEventListener("click",()=>selectDate(currentDate-1,true));
$("#nextDay").addEventListener("click",()=>selectDate(currentDate+1,true));
$("#followingDay").addEventListener("click",()=>selectDate(currentDate+1,true));
$("#periods").addEventListener("click",e=>{const b=e.target.closest("[data-period]");if(!b)return;filter=b.dataset.period;$("#periods").querySelectorAll("[data-period]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.period===filter)));renderTimeline()});
timeline.addEventListener("click",e=>{const b=e.target.closest("[data-toggle]");if(b){toggleEvent(b);return}const c=e.target.closest("[data-copy]");if(c){copyLink(c.dataset.copy);return}const close=e.target.closest("[data-close-dev]");if(close){const b=timeline.querySelector('[data-toggle="'+close.dataset.closeDev+'"]');if(b){toggleEvent(b);document.getElementById(close.dataset.closeDev)?.scrollIntoView({behavior:"smooth",block:"start"})}}});
function runSearch(){
 const q=search.value.trim().toLowerCase();clear.hidden=!q;
 if(!q){searchResults.hidden=true;searchResults.innerHTML="";return}
 const terms=q.split(/\s+/);const matches=ALL_MOMENTS.filter(e=>terms.every(t=>[eventTitle(e),e.wording,dev(e)?DEVOTIONALS[e.date]?.reference:e.reference,dayFor(e.date).title,"March "+e.date,e.time].join(" ").toLowerCase().includes(t)));
 searchResults.innerHTML=matches.length?matches.slice(0,22).map(e=>`<button class="btn-custom search-result" type="button" data-result="${e.id}"><strong>${esc(eventTitle(e))}</strong><small>${esc(dayFor(e.date).label+" · March "+e.date+" · "+(e.time||"Daily devotional"))}</small></button>`).join("")+(matches.length>22?`<p class="empty-search">Showing 22 of ${matches.length}. Narrow your search to see more.</p>`:""):'<p class="empty-search">No events found. Try another word or Scripture reference.</p>';
 searchResults.hidden=false;
}
search.addEventListener("input",runSearch);search.addEventListener("focus",runSearch);
search.addEventListener("keydown",e=>{if(e.key==="Escape")searchResults.hidden=true;if(e.key==="Enter"){let b=searchResults.querySelector("[data-result]");if(b){e.preventDefault();b.click()}}});
clear.addEventListener("click",()=>{search.value="";runSearch();search.focus()});
searchResults.addEventListener("click",e=>{const b=e.target.closest("[data-result]");if(b){search.value="";runSearch();revealEvent(getEvent(b.dataset.result))}});
document.addEventListener("click",e=>{if(!e.target.closest(".search-wrap"))searchResults.hidden=true});
const about=$("#aboutDialog");
document.querySelectorAll("[data-about]").forEach(b=>b.addEventListener("click",()=>about.showModal()));
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>about.close()));
about.addEventListener("click",e=>{if(e.target===about){const r=about.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)about.close()}});
window.addEventListener("hashchange",()=>{let e=getEvent(location.hash.slice(1));if(e)revealEvent(e);else if(/^#day-2[0-8]$/.test(location.hash))selectDate(Number(location.hash.slice(-2)))});
function jumpLatest(scroll=true){const e=clockState.latest||clockState.next||SCHEDULE[0];selectDate(e.date,false,null,true);if(scroll)requestAnimationFrame(()=>document.getElementById(e.id)?.scrollIntoView({behavior:"smooth",block:"start"}))}
function updateClock(advance=false){
 const now=simulated?previewStamp:Date.now(),prior=clockState;clockState=getClockState(now);
 const {latest,next,finished}=clockState;
 $("#liveLabel").textContent=simulated?(playing?"Live preview · playing":"Live experience preview"):finished?"Holy Week complete":latest?"Holy Week · live":"Holy Week begins March 20";
 $("#liveTitle").textContent=finished?"The journey is complete":latest?eventTitle(latest):"The journey begins soon";
 $("#liveTime").textContent=latest&&!finished?dayFor(latest.date).title+" · "+latest.time+" · most recent text":finished?"All moments are available to revisit": "March 20–28, 2027";
 $("#nextText").textContent=next?eventTitle(next)+" · "+dayFor(next.date).label+", "+next.time:"All scheduled messages are available.";
 $("#jumpLatest").textContent=latest?finished?"Revisit final moment":"Go to latest moment":"Go to first moment";
 if(prior.latest?.id!==latest?.id||prior.next?.id!==next?.id||prior.finished!==finished){
  if(followingLive&&latest&&latest.date!==currentDate){selectDate(latest.date,false,null,true)}
  else{renderDates();renderTimeline()}
  if(advance&&followingLive&&latest)requestAnimationFrame(()=>document.getElementById(latest.id)?.scrollIntoView({behavior:"smooth",block:"start"}));
 }
}
function setMode(mode){const u=new URL(location.href);u.searchParams.set("clock",mode);try{history.replaceState(null,"",u.href)}catch{}}
function setPreview(stamp,jump=true){simulated=true;previewStamp=stamp;setMode("preview");updateClock();syncClockFields();if(jump)jumpLatest()}
function syncClockFields(){const d=new Date(previewStamp),p=n=>String(n).padStart(2,"0");$("#previewDay").value=String(d.getDate());$("#previewTime").value=p(d.getHours())+":"+p(d.getMinutes())+":"+p(d.getSeconds())}
function stopPlay(){if(playTimer)clearInterval(playTimer);playTimer=null;playing=false;$("#stopPlaying").hidden=true;$("#playPreview").textContent="Play timeline preview";updateClock()}
function step(n){const i=clockState.index+n;if(i<0||i>=SCHEDULE.length){toast(n>0?"This is the final message.":"This is the first message.");return false}setPreview(SCHEDULE[i].stamp);return true}
const clockDialog=$("#clockDialog");
$("#previewDay").innerHTML=DAYS.map(d=>`<option value="${d.date}">Mar ${d.date} · ${esc(d.label)}</option>`).join("");
$("#clockTop")?.addEventListener("click",()=>{syncClockFields();clockDialog.showModal()});
document.querySelectorAll("[data-clock-close]").forEach(b=>b.addEventListener("click",()=>clockDialog.close()));
$("#jumpLatest").addEventListener("click",()=>jumpLatest());
$("#applyPreview").addEventListener("click",()=>{stopPlay();const d=Number($("#previewDay").value),t=$("#previewTime").value.split(":").map(Number);if(!dayFor(d)||!Number.isFinite(t[0])||!Number.isFinite(t[1]))return;setPreview(new Date(2027,2,d,t[0],t[1],t[2]||0).getTime());clockDialog.close()});
$("#previousMoment").addEventListener("click",()=>{stopPlay();if(step(-1))clockDialog.close()});
$("#nextMoment").addEventListener("click",()=>{stopPlay();if(step(1))clockDialog.close()});
$("#playPreview").addEventListener("click",()=>{if(playing){stopPlay();return}if(!simulated||clockState.index>=SCHEDULE.length-1)setPreview(SCHEDULE[0].stamp);playing=true;followingLive=true;$("#stopPlaying").hidden=false;$("#playPreview").textContent="Pause timeline preview";clockDialog.close();updateClock();jumpLatest();playTimer=setInterval(()=>{if(!step(1))stopPlay()},4000)});
$("#stopPlaying").addEventListener("click",stopPlay);
$("#actualTime").addEventListener("click",()=>{stopPlay();simulated=false;setMode("actual");updateClock();clockDialog.close();jumpLatest()});
renderDates();renderDay();updateClock();syncClockFields();
setInterval(()=>{if(!simulated)updateClock(true)},1000);
if(initial)requestAnimationFrame(()=>document.getElementById(initial.id)?.scrollIntoView({behavior:"instant",block:"start"}));
else if(/^#day-2[0-8]$/.test(location.hash))selectDate(Number(location.hash.slice(-2)));
else if(!simulated&&clockState.latest&&!clockState.finished)requestAnimationFrame(()=>jumpLatest());
})();
