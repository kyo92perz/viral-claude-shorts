#!/usr/bin/env python3
"""IMAGINA SÓ: "E se você ficasse 3% mais rápido todo dia?" -> words.json, scenes.json, speech windows in visuals-cartoon.ts.
Run from the repo root:  python3 videos/imagina-velocidade/tools/make-scenes.py && node core/scenes.ts videos/imagina-velocidade"""
import os, sys, json
V = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); sys.path.insert(0, os.path.join(V, '..', '..', 'core'))
from shots import build

C, P, E, Q, W, EP, T, SAD, TR, D = 'calm', 'playful', 'energetic', 'curious', 'wonder', 'epic', 'tense', 'sad', 'triumphant', 'dark'
RM, ST, CR, WI, DR = ['room'], ['wind'], ['crowd'], ['wind'], ['drone']
SHOTS = [
 ('hook', 'a01', 0, None, W, [], [('h', 'a01', 9, 0, 'whoosh')]),
 ('hook2', 'a01', 14, None, P, [], [('p', 'a01', 22, 0, 'pop')]),
 ('tease1', 'a02', 0, -0.2, P, ST, []),
 ('tease2', 'a02', 11, None, E, CR, [('f', 'a02', 15, 0, 'click')]),
 ('tease3', 'a02', 18, None, W, [], [('r', 'a02', 27, 0, 'whoosh')]),
 ('math', 'a03', 0, -0.2, Q, [], [('m', 'a03', 21, 0, 'impact')]),
 ('guess', 'a04', 0, -0.2, P, [], [('v', 'a04', 16, 0, 'pop')]),
 # ---- day 1-10
 ('day1', 'b01', 0, -0.4, C, ST, []),
 ('vovo', 'v01', 0, -0.2, P, ST, []),
 ('passed', 'b02', 0, -0.2, P, ST, [('p', 'b02', 10, 0, 'whoosh')]),
 ('day10', 'b02', 14, None, C, ST, []),
 ('compound', 'b03', 0, -0.3, Q, [], [('s', 'b03', 11, 0, 'pop'), ('m', 'b03', 13, 0, 'impact')]),
 ('double', 'b03', 32, None, Q, [], [('d', 'b03', 40, 0, 'pop')]),
 # ---- day 24-82
 ('day24', 'c01', 0, -0.4, E, ST, []),
 ('gate', 't01', 0, -0.2, P, ST, []),
 ('day47', 'c02', 0, -0.4, E, ST, [('m', 'c02', 16, 0, 'pop')]),
 ('bike', 'k01', 0, -0.2, P, ST, []),
 ('day82', 'c03', 0, -0.4, E, CR, [('r', 'c03', 18, 0, 'impact')]),
 ('hundred', 'c03', 30, None, E, CR, [('s', 'c03', 36, 0, 'impact')]),
 ('shoes', 'c04', 0, -0.2, Q, [], [('c', 'c04', 8, 0, 'pop'), ('p', 'c04', 29, 0, 'pop')]),
 # ---- day 100-110
 ('day100', 'd01', 0, -0.4, E, CR, [('l', 'd01', 18, 0, 'pop')]),
 ('radar', 'd02', 0, -0.2, T, CR, [('f', 'd02', 0, 0, 'click'), ('m', 'd02', 6, 0, 'impact')]),
 ('multa', 'm01', 0, -0.2, P, RM, []),
 ('cheetah', 'd03', 0, -0.4, E, ST, [('g', 'd03', 15, 0, 'pop')]),
 ('tired', 'd03', 22, None, P, ST, [('s', 'd03', 27, 0, 'pop')]),
 ('food', 'd04', 0, -0.2, P, RM, [('p', 'd04', 16, 0, 'pop'), ('g', 'd04', 27, 0, 'pop')]),
 # ---- day 150-195
 ('day150', 'e01', 0, -0.4, E, CR, [('f', 'e01', 14, 0, 'whoosh'), ('t', 'e01', 22, 0, 'whoosh')]),
 ('wind', 'e02', 0, -0.2, T, WI, [('m', 'e02', 25, 0, 'hit'), ('g', 'e02', 36, 0, 'pop')]),
 ('curve', 'e03', 0, -0.2, Q, [], [('t', 'e03', 28, 0, 'whoosh')]),
 ('wall', 'k02', 0, -0.2, E, ST, []),
 ('sorry', 't02', 0, -0.2, P, ST, []),
 ('day185', 'f01', 0, -0.4, W, WI, [('w', 'f01', 24, 0, 'pop')]),
 ('sound', 'f02', 0, -0.4, Q, [], [('s', 'f02', 26, 0, 'sting')]),
 ('boom', 'f03', 0, -0.2, T, CR, [('w', 'f03', 12, 0, 'riser'), ('b', 'f03', 21, 0, 'boom')]),
 ('echo', 'f04', 0, -0.2, P, ST, [('r', 'f04', 6, 0, 'whoosh'), ('o', 'f04', 26, 0, 'pop')]),
 ('biel3', 'k03', 0, -0.2, P, ST, []),
 # ---- day 230-280
 ('bullet', 'g01', 0, -0.4, E, [], [('b', 'g01', 24, 0, 'whoosh'), ('a', 'g01', 28, 0, 'pop')]),
 ('meteor', 'g02', 0, -0.2, T, WI, [('f', 'g02', 30, 0, 'hit'), ('m', 'g02', 33, 0, 'riser')]),
 ('news', 'r01', 0, -0.2, T, CR, []),
 ('suit', 'g03', 0, -0.2, P, RM, [('s', 'g03', 7, 0, 'pop')]),
 ('brazil', 'h01', 0, -0.4, W, [], [('l', 'h01', 17, 0, 'whoosh')]),
 ('japan', 'h02', 0, -0.4, W, [], [('j', 'h02', 17, 0, 'pop')]),
 ('hashi', 'm02', 0, -0.2, P, RM, []),
 ('round', 'h03', 0, -0.2, Q, [], [('c', 'h03', 20, 0, 'whoosh')]),
 # ---- day 300-330
 ('orbit', 'i01', 0, -0.4, W, [], [('o', 'i01', 39, 0, 'riser')]),
 ('sunsets', 'i02', 0, -0.3, W, [], [('s', 'i02', 18, 0, 'pop')]),
 ('callhome', 't03', 0, -0.2, P, [], []),
 ('escape', 'i03', 0, -0.4, EP, [], [('j', 'i03', 18, 0, 'whoosh')]),
 ('moon', 'i04', 0, -0.4, W, [], [('l', 'i04', 15, 0, 'pop')]),
 # ---- day 365 and beyond
 ('day365', 'j01', 0, -0.4, EP, [], [('d', 'j01', 0, 0.1, 'impact')]),
 ('lap', 'j02', 0, -0.3, TR, [], [('m', 'j02', 22, 0, 'pop'), ('l', 'j02', 30, 0, 'pop')]),
 ('fastest', 'j02', 32, None, TR, [], []),
 ('probe', 'j03', 0, -0.3, Q, [], [('p', 'j03', 10, 0, 'whoosh')]),
 ('light', 'j03', 19, None, EP, [], [('l', 'j03', 30, 0, 'riser')]),
 ('limit', 'j04', 0, -0.3, D, DR, [('n', 'j04', 4, 0, 'impact')]),
 # ---- the end
 ('lesson', 'z01', 0, -0.4, C, [], [('x', 'z01', 11, 0, 'impact'), ('a', 'z01', 38, 0, 'pop'), ('b', 'z01', 40, 0, 'pop'), ('c', 'z01', 43, 0, 'pop')]),
 ('onepct', 'z02', 0, -0.2, W, [], [('x', 'z02', 11, 0, 'impact')]),
 ('ask', 'z03', 0, -0.2, Q, [], [('a', 'z03', 9, 0, 'pop'), ('b', 'z03', 16, 0, 'pop'), ('c', 'z03', 27, 0, 'pop')]),
 ('sub', 'z04', 0, -0.2, P, [], [('i', 'z04', 2, 0, 'impact')]),
 ('endcard', 't04', 0, -0.2, P, ST, [('w', 't04', 0, 0, 'whoosh')]),
]
build(V, SHOTS, {'style': '2.5d_cartoon', 'fps': 24, 'format': '16:9', 'renderScale': 0.6, 'captions': True,
      'music': {'bpm': 112, 'key': 'A'},
      'notes': 'IMAGINA SÓ: what if you got 3% FASTER every day? Bright Brazil Z toon look in 16:9 (the imagina-tamanho world): Tuco goes from 4 km/h (the grandma passes him) to the speed camera (day 100), the cheetah, the bullet train, the sound barrier, a rifle bullet, orbit (day 300), the Moon and, on day 365, rings around the Earth at 188 000 km/h; then the light limit and the lesson of compound growth. HUD: day + speed. Shot list in tools/make-scenes.py.'},
      talk='IM_LINES', visuals='visuals-cartoon.ts')
sp = os.path.join(V, 'scenes.json'); d = json.load(open(sp))
for sc in d['scenes']: sc['title'] = ' '
json.dump(d, open(sp, 'w'), ensure_ascii=False, indent=1)
