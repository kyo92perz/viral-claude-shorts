#!/usr/bin/env python3
"""As 7 lendas mais perigosas do interior: the shot list -> words.json, scenes.json and the speech windows in visuals.ts.
Run from the repo root:  python3 videos/lenda-top7-interior/tools/make-scenes.py && node core/scenes.ts videos/lenda-top7-interior"""
import os, sys
V = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); sys.path.insert(0, os.path.join(V, '..', '..', 'core'))
from shots import build

D, T, C, P, E, S0, Q = 'dark', 'tense', 'calm', 'playful', 'energetic', 'silence', 'curious'
N = ['night']
SHOTS = [
 ('hook', 'n01', 0, None, T, N, [('h', 'n01', 9, 0, 'sting'), ('c', 'n01', 13, 0, 'thud')]),
 ('h2', 'n01b', 0, -0.2, T, N, [('s', 'n01b', 3, 0, 'pop'), ('u', 'n01b', 9, 0, 'sting')]),
 ('n7', 'n02', 0, -0.2, D, N, [('m', 'n02', 3, 0, 'impact')]),
 ('a7', 'n02', 7, None, E, ['steps'], [('r', 'n02', 17, 0, 'grunt')]),
 ('b7', 'n02b', 0, -0.2, T, ['steps'], [('o', 'n02b', 16, 0, 'sting'), ('c', 'n02b', 17, -0.1, 'whoosh')]),
 ('n6', 'n03', 0, -0.2, D, N, [('m', 'n03', 3, 0, 'impact')]),
 ('a6', 'n03', 6, None, E, ['steps'], [('e', 'n03', 11, 0, 'whoosh'), ('o', 'n03', 15, 0, 'sting')]),
 ('b6', 'n03b', 0, -0.2, E, ['steps'], [('v', 'n03b', 9, 0, 'whoosh'), ('g', 'n03b', 16, 0, 'bell')]),
 ('n5', 'n04', 0, -0.2, D, N, [('m', 'n04', 3, 0, 'impact')]),
 ('a5', 'n04', 9, None, T, ['room'], [('c', 'n04', 13, 0, 'pop')]),
 ('b5a', 'n04b', 0, -0.2, C, ['room'], []),
 ('b5b', 'n04b', 8, None, D, N, [('p', 'n04b', 10, 0, 'whoosh')]),
 ('n4', 'n05', 0, -0.2, S0, ['room'], [('m', 'n05', 3, 0, 'impact')]),
 ('a4', 'n05', 9, None, D, ['drone'], [('a', 'n05', 10, 0, 'sting'), ('p', 'n05', 15, 0, 'thud')]),
 ('b4a', 'n05b', 0, -0.2, D, N, []),
 ('b4b', 'n05b', 6, None, C, ['room'], [('d', 'n05b', 10, 0, 'pop'), ('j', 'n05b', 13, 0, 'pop')]),
 ('n3', 'n06', 0, -0.2, D, N, [('m', 'n06', 3, 0, 'impact')]),
 ('a3', 'n06', 8, None, T, N, [('b', 'n06', 11, 0, 'grunt'), ('g', 'n06', 15, 0, 'whoosh')]),
 ('b3', 'n06b', 0, -0.2, T, N, [('c', 'n06b', 3, 0, 'pop'), ('e', 'n06b', 6, 0, 'grunt')]),
 ('n2', 'n07', 0, -0.2, D, N, [('m', 'n07', 3, 0, 'impact')]),
 ('a2', 'n07', 10, None, S0, ['wind'], [('e', 'n07', 19, 0, 'sting')]),
 ('b2a', 'n07b', 0, -0.2, S0, ['wind'], [('s', 'n07b', 9, 0, 'creak')]),
 ('b2b', 'n07b', 13, None, S0, ['wind'], [('m', 'n07b', 21, 0, 'impact')]),
 ('n1', 'n08', 0, -0.2, D, ['drone'], [('n', 'n08', 3, 0, 'impact'), ('m', 'n08', 5, -0.15, 'grunt')]),
 ('a1', 'n08', 6, None, D, ['drone'], [('b', 'n08', 14, 0, 'impact')]),
 ('b1', 'n08b', 0, -0.2, D, ['drone'], [('b', 'n08b', 2, 0, 'impact')]),
 ('quiet', 'n08b', 8, None, S0, [], [('s', 'n08b', 14, 0, 'sting')]),
 ('end', 'n09', 0, -0.2, D, N, [('q', 'n09', 5, 0, 'grunt')]),
]
build(V, SHOTS, {'style': 'flat2d', 'fps': 30, 'format': '9:16', 'captions': True, 'badge': {'title': 'LENDAS DO BRASIL', 'ep': 'EP.19'},
      'music': {'bpm': 80, 'key': 'D'},
      'notes': 'AS 7 LENDAS MAIS PERIGOSAS DO INTERIOR, Brasil Z toon look: a countdown from 7 to 1 reusing the cast and sets of EP.4-18 (Porca, Mula, Matinta, Pisadeira, Lobisomem, Corpo Seco, Mapinguari), framed by a lonely house with seven pairs of red eyes. Threat colour red. Shot list in tools/make-scenes.py.'},
      talk='T7_LINES', visuals='visuals.ts')
