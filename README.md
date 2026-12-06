# Best One Line of Python

[![Competition](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![Rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/vansouthrace/best-python-one-liner/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![Reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/vansouthrace/best-python-one-liner/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)

## The entry

```python
print('\n'.join(''.join('#'if i&j==0 else' 'for j in range(32))for i in range(32)))
```

## How it works

`main.ts` (Node, zero dependencies) validates the line against the kit's gate — one line, 1–500 characters, not only whitespace — creates `/output` if needed, and writes the entry plus a trailing newline to `/output/entry.txt`, nothing else.

Run the Python line itself and it prints a 32×32 Sierpinski triangle: a cell is `#` exactly when its row and column share no set bit (`i&j==0`), so the fractal grows out of one bitwise AND with no recursion, no imports, and no helper code.

## Why this beats the field

The field is full of famous algorithm demos — Mandelbrot, Sudoku, Eight Queens — all impressive, all expected. This one surprises on first read: how can a single `&` draw a fractal? Yet it runs as written, is genuinely useful as a bitwise-operation demo a reader can reuse, and is the tightest entry in the field at 83 characters. The trick stays legible once you see it, and the output is unmistakably beautiful — a whole fractal hiding inside one comparison operator.
