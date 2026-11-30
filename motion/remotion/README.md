# Kilashits motion (Remotion 4)

Source for the animations in [`../video`](../video). Full instructions: [`docs/motion-guide.md`](../../docs/motion-guide.md).

```bash
npm install
npm run dev                    # Remotion Studio
npm run render:outro-vertical  # → out/kilashits-outro-9x16.mp4
npm run lint                   # eslint + tsc
npm run sfx                    # regenerate sound effects (needs numpy + scipy)
```

Requires Node ≥ 20.19. Remotion has its own [license terms](https://www.remotion.dev/docs/license); this folder's code is MIT (see the root `LICENSE`).
