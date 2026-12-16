# One whole second short is not a thousand bytes short

Rate `1000` bytes per second. Floor `3`.

| Buffered | Whole seconds | Stalled | Bytes still needed |
| --- | --- | --- | --- |
| 2000 | `2` | yes | `1000` |
| 2999 | `2` | yes | `1` |
| 3000 | `3` | no | `0` |

`2999 / 1000` is `2`. The missing second is real in whole seconds, and false in bytes. Multiplying that missing second by the rate invents `1000` bytes. The buffer only needs `1`.

A floor of `0` is a different trap. `0` bytes is `0` seconds, and `0 < 0` is false, so the empty buffer is not stalled. Stalled means strictly below the floor. Empty is not the same word.

This is not a player.
