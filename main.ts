// u-rainaaprilia-indonesia-in-one-line-13ce195d entry (Node 22, standard library only).
//
// A single original one-line take on Indonesia. This program writes that
// line, and nothing else, to /output/entry.txt, where the house judge reads it.
//
// The judge's brief, in short: plainly promote Indonesia through its
// beaches, mountains, food, culture or people; show ONE concrete thing a
// reader can see, taste, hear or stand in, not a stack of adjectives;
// make the reader want to book a ticket now; waste no words; sound like
// someone who has been there, not a travel advert.
//
// Drafts (all original, all 1-280 chars):
//
// Draft A — Ubud morning arc (247 chars):
//   "Wake up in Ubud to mist rolling off the rice terraces, eat nasi
//   goreng from a warung where the cook still remembers your order, and
//   by sunset you are barefoot on a black-sand beach — Indonesia does
//   not ask you to visit, it just starts feeding you."
//   Warm and sensory, but the ending is passive: no push to book.
//
// Draft B — one day, three meals (CHOSEN, 224 chars):
//   "In Indonesia, breakfast is sizzling satay smoke over charcoal,
//   lunch is a volcano steaming on the horizon, and dinner is barefoot
//   on a beach while the sky turns the color of mango — book the ticket,
//   the table is already set."
//   Three concrete, sensory moments in one day; the meal structure is
//   the hook, and the closing line is a direct call to book. Every
//   clause is a picture, not an adjective.
//
// Draft C — Bromo to Raja Ampat itinerary (226 chars):
//   "One morning in Indonesia: sunrise over Mount Bromo sea of sand, by
//   noon you are eating rendang with your hands in Padang, by night you
//   are floating in Raja Ampat water so clear it feels invented — go
//   before everyone else does."
//   Strong images, but reads like a tour itinerary; less fresh than B.
//
// Draft D — Yogyakarta street detail (223 chars):
//   "Indonesia is the smell of clove cigarettes and rain on hot pavement
//   in Yogyakarta, a bowl of soto ayam for a dollar, and a sunset over
//   Uluwatu that makes your phone feel useless — come taste it before it
//   becomes a postcard."
//   Freshest local detail, but the cigarette image can put a reader off
//   and "come taste it" is a softer call to book than B's.
//
// Draft E — camera gives up (178 chars):
//   "Seventeen thousand islands, one sunset that stops a whole beach in
//   Bali mid-sentence — Indonesia is not a trip, it is the place your
//   camera gives up and your appetite takes over."
//   Punchy, but only one picture and no direct booking push.
//
// B wins: the most concrete sensory detail per word, the clearest
// "book now" close, and a structure (breakfast/lunch/dinner) no travel
// advert uses.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// Draft B (chosen): one day in Indonesia told as three meals — satay
// smoke, a volcano on the horizon, a mango-coloured sunset — closed with
// a direct call to book. Verified: 224 characters, one line, inside the
// 280-character gate.
const LINE =
  "In Indonesia, breakfast is sizzling satay smoke over charcoal, lunch is a volcano steaming on the horizon, and dinner is barefoot on a beach while the sky turns the color of mango — book the ticket, the table is already set.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 280 characters, one line, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 280 || LINE.includes('\n') || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
