---
title: "copilot for djs with censorship resistant streaming"
description: "I built Waddle, an open source AI copilot for DJs. It mixes the music you already own and can go live on a radio station that no platform can switch off"
date: "2026-12-15"
author: "guru"
tags: ["AI", "Web3", "Privacy", "Technical"]
coverImage: "/blog/waddle-statues.png"
aiAssisted: true
---
> Disclaimer

A DJ set can disappear in two ways. It can get muted or taken down because an automated system heard something it recognised, or the account it lives on can get suspended. In both cases somebody else made the decision and you found out afterwards.

I've been building a DJ app called [Waddle](https://waddle.hackyguru.com). It asks two questions. What if an AI could work the decks next to you, the way a coding copilot works next to a developer? And what if the set could go live without a platform in the middle?

This article is about both halves.

![Waddle mixing two songs, with the library below and the AI DJ chat on the right](/blog/waddle-app.jpg)

## it started at ministry of sound

I didn't plan to become someone who builds DJ software. One day I went to [Ministry of Sound](https://www.ministryofsound.com), the club in London, got a little tipsy and made an impulsive purchase: a Pioneer DDJ-FLX4, a small two-deck DJ controller.

Sober me now owned a controller and had no idea how to use it. So I started learning.

That's how I ended up in software like rekordbox, which is what a lot of DJs use to prepare their music and practise at home. It's good at what it does. It finds the tempo and key of your songs and gives you plenty of buttons. But most of the work is still manual. You dig through the library, decide what goes next, set your cue points, line up the phrases and ride the faders yourself.

A lot of that is the craft, and I don't want it to go away. But as a developer who is used to having an AI next to me while I code, I kept seeing room for new features. Why can't I ask my decks for something? Why can't the software suggest the next song, show me how it would mix it and let me take over halfway?

## then claude code played a bachelor party

Earlier this month I made Claude Code DJ at my friend's bachelor party in Bangalore. It was a house party, and my friends and the people who turned up found it exciting.

That was the root idea behind Waddle. Developers already have editors like Cursor, where an AI works next to you in the same window. I wanted that for DJs.

Waddle is my attempt at it, and yes, the controller works with it.

## a copilot, not an autopilot

Most "AI music" today means a model that generates songs. I wasn't interested in that. I have a library full of music made by people and I'd like to hear more of it, mixed well.

So Waddle doesn't make music. You tell it something like "warm house for a rooftop, start easy and build slowly" and it picks songs you already own, puts them in order and mixes them live. It looks at tempo, key, energy and where the drops are, then plans each transition so the next drop lands as the blend ends.

The fun part is watching it work. The AI has its own cursor. It searches your library, drags a song onto a deck, presses play and moves the faders in front of you. Nothing happens behind a loading spinner.

That's also what makes it a copilot. You can see what it's about to do, so you can step in. Touch a fader in the middle of its mix and that fader is yours until the mix ends. Say "more energy" and it changes what comes next while the current song keeps playing. Let it run the whole night or just ask for the next transition.

A few more things it can do:

- **Take the vocals out of any song** while it plays, or keep only the vocals.
- **Loop a line by searching for its words.** Type a lyric and that line repeats over the other deck.
- **Flip the genre.** Ask for drum & bass and it lifts the vocals from your songs, retimes them and lays them over a new beat.

## what stays on your machine

I wrote recently about [why I care about local first software](/articles/i-used-to-hide-my-code), so it would be odd to ship something that uploads your music collection.

Your songs stay on your Mac. Working out the tempo and key, separating the vocals and transcribing the lyrics all run locally. There is no Waddle account, because there is no Waddle server to have an account on.

The honest exception is the AI itself. Waddle uses your own [Claude Code](https://claude.com/claude-code) login, so your requests and details about your songs, like titles, artists, tempo and key, go to a model in the cloud. The audio doesn't. Waddle also speaks MCP, an open protocol for connecting AI apps to tools, so you can point a different AI at the decks. One running on your own machine is the version I'd like to end up with.

## the problem with going live

Waddle can stream to the usual places like Twitch, YouTube, Kick and Mixcloud. That's where the listeners are and I'm not going to pretend otherwise.

But look at what you accept when you press that button. The platform knows who you are. It decides whether your set stays up. It can change the rules next month and the audience you built lives in its database, not yours.

For a DJ this isn't hypothetical. Automated copyright matching is blunt. It can't always tell a set you have every right to play from one you don't, and you usually argue your case after the damage is done.

Radio used to have a different answer to this. Pirate stations went on air from ships and tower blocks without asking anyone. Somebody could still come and take the transmitter, but there was no dashboard with a "suspend" button.

## a station with nobody in the middle

That's why the first option in Waddle's live menu isn't a platform. It's Logos radio.

It builds on [Booth](https://github.com/xAlisher/booth-basecamp) by Alisher, a decentralised broadcaster for the [Logos](https://logos.co) stack. I work at Logos, so I'm biased here, but Booth is Alisher's own experimental project and not an official Logos product. Waddle plugs the output of the decks straight into it:

```
Waddle (your Mac)          Logos messaging network        Receiver (a listener)
─────────────────          ───────────────────────        ─────────────────────
signed announcement ─────▶ "this station is on air" ─────▶ finds the station
                                                           checks the signature

the music itself    ◀──────────────── Tor ───────────────▶ plays the stream
```

Four things make this different from a platform:

- **There is no directory to be removed from.** While you're live, your station announces itself over a peer-to-peer network every 15 seconds. Stop and it fades from everyone's list in under a minute.
- **There is no account.** Your station is a cryptographic key on your machine. Somebody can copy your station's name, but they can't copy its key, so listeners can check that it's really you.
- **Your IP address isn't in the announcement.** The music travels over Tor, so listeners don't learn where you are and you don't learn where they are.
- **You choose who finds it.** A public station shows up for everyone. A private one only shows up for people who have its name and password.

The first time I went live I sat looking at the word "connecting" for about twelve minutes while the network registered my station, wondering if it was broken. Then my own mix came back to me through a separate app, over Tor, with no company anywhere in between. Worth the wait.

## the honest gaps

"Censorship resistant" gets thrown around a lot, so here is what it does and doesn't mean today.

**It's resistant, not proof.** Taking one central switch away makes it much harder to silence a station. Your internet provider can still cut you off and your laptop can still run out of battery. Tor hides your address, but it won't help if you say your full name on air.

**It runs on a testnet.** The Logos network is still being built and Booth hasn't been audited. Please don't bet your safety on it yet.

**Listeners need to do some work.** They have to install Logos Basecamp and the [Receiver](https://github.com/xAlisher/receiver-basecamp) module. That's a much smaller audience than a Twitch link will get you.

**Setting it up is heavy.** It's a download of about 635 MB and the first registration takes a few minutes. After that, going live takes well under a minute.

**It isn't a licence to play anything.** No platform deciding for you means the responsibility is yours. Stream your own music, music you've cleared or music from artists who allow it. The point is to protect people who are allowed to speak from systems that can't tell the difference, not to take money from musicians.

## why a dj app

Fair question. There are more serious uses for censorship resistant broadcasting than a house mix. Think of journalists, community stations and people organising in places where that is dangerous.

But I think tools like this need fun reasons to exist too. Nobody learns to run a decentralised radio station during an emergency. They learn because a friend is playing a set on Friday and sent them the name and password. If the infrastructure is already on people's laptops for music, it's there when somebody needs it for something else.

Culture is also one of the first things that gets controlled. Pirate radio mattered because of the music, not in spite of it.

## try it

Waddle is free and open source under the AGPL-3.0. [Download it for Mac](https://waddle.hackyguru.com) (Apple silicon, macOS 13.3 or newer) or read the code on [GitHub](https://github.com/hackyguru/waddle).

It's an early version, so things will break. If you're a DJ, I'd love to know where it gets in your way. If you're a developer, try connecting a local model to the decks or run a station and tell me how long it stayed up.

And if you go live on Logos radio, send me the station name. I'd like to tune in.
