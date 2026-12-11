# Audio assets — مسيرة سوّاق — ملك الموقف

All mp3, each ≤300KB. Voice lines via Fish Audio (no failures). Radio loops are
original numpy-synthesized patterns (no copyrighted melodies), 24.00s each,
80kbps stereo, 40ms edge fades for click-free looping.
Mixing note: radio loops are hot (mean ≈ −9dB) vs voice (mean ≈ −22dB) —
play radio at ~0.2–0.3 volume under voices.

## Voice lines
| File | Voice | Line | Duration | Size |
|---|---|---|---|---|
| passenger-f-greet.mp3 | أسماء | صباح الخير يا أسطى، على الموقف لو سمحت | 4.23s | 67.7KB |
| passenger-f-request.mp3 | أسماء | نزلني عند الكوبري يا أسطى، بعد إذنك | 3.87s | 61.9KB |
| passenger-f-thanks.mp3 | أسماء | تسلم إيدك يا أسطى، ربنا يخليك | 2.77s | 44.3KB |
| passenger-f-complaint.mp3 | مذيعة | يا أسطى حرام عليك، العربية زحمة أوي كده ليه؟ | 4.10s | 65.6KB |
| passenger-f-fare.mp3 | مذيعة | الأجرة كام يا أسطى؟ خمسة جنيه كفاية؟ | 2.85s | 45.6KB |
| passenger-m-greet.mp3 | news anchor | السلام عليكم يا معلم، فاضي ولا محمّل؟ | 3.21s | 51.4KB |
| passenger-m-request.mp3 | news anchor | واحد من هنا يا أسطى، وخد الباقي ليك | 3.13s | 50.2KB |
| passenger-m-hurry.mp3 | news anchor | بسرعة يا أسطى، أنا متأخر على الشغل! | 2.80s | 44.7KB |
| officer-checkpoint.mp3 | news anchor | رخصك ورخصة العربية لو سمحت، واركن على جنب | 4.62s | 74.0KB |
| officer-pass.mp3 | news anchor | تمام، اتفضل عدّي، وخلي بالك من السرعة | 3.32s | 53.1KB |
| mechanic-garage.mp3 | news anchor | العربية محتاجة طقم بوجيهات يا معلم، هتخلص على طول | 4.62s | 74.0KB |
| radio-host-intro.mp3 | مذيعة | أهلاً بيكم في راديو الموقف، معاكم أحلى أغاني شعبية طول الطريق | 4.57s | 73.1KB |

## Radio loops (original synthesis)
| File | Style | Duration | Size |
|---|---|---|---|
| radio1.mp3 | Shaabi 120 BPM, D hijaz lead, maqsum tabla (dum/tek), bass + stabs | 24.00s | 240.6KB |
| radio2.mp3 | Mahraganat 140 BPM, four-on-floor kick/clap/hats, A hijaz arp + riff, octave bass | 24.00s | 240.6KB |
| radio3.mp3 | Baladi 100 BPM, G hijaz accordion-ish lead, wahda tabla, walking bass | 24.00s | 240.6KB |

Whisper sanity check (faster-whisper small, 3 lines): all recognized correctly
(minor mishearings only, e.g. «لو سمحت» → «لو سبحت»).
