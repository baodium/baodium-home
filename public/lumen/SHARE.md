# Sharing Lumen with colleagues (you stay in control)

Colleagues get a **personal, time-limited license** — often **locked to their PC**. They cannot usefully reshare the key to another machine. When it expires, they need a **renewal key from you**.

## Your machine (no activation key)

On **your** Mac/PC you can skip license activation entirely. One command does it:

```bash
# If the private key is already in keys/ or $LUMEN_LICENSE_PRIVATE_KEY:
./lumen owner setup

# Or point at the file explicitly:
./lumen owner setup --from /path/to/license-private.pem
```

That:
1. Installs the minting key at `~/.lumen-issuer/license-private.pem` (mode 600 — never share this)
2. Trusts **this machine’s** fingerprint in Lumen’s local config

Colleagues’ installs still require a `LUMEN1.…` key you mint. Check: `./lumen owner status` → Owner: yes.

## What you give them

1. **Windows:** `lumen-portable-windows.zip` + point them at `WINDOWS.md`  
2. **Mac:** `Install-Lumen.command` / portable tarball (existing)  
3. A **license key** you mint (below) — one person, one machine, N days

Do **not** give them `keys/license-private.pem`. That file is how you mint keys.

## Mint a key (on your machine)

```bash
# Colleague runs this and sends you the code:
#   lumen fingerprint          (Mac/Linux)
#   lumen.cmd fingerprint      (Windows)

node scripts/mint-license.mjs --to "Jane Doe" --days 30 --machine abcd1234efab5678
```

Unbound short trials (no machine lock) are capped at **14 days**:

```bash
node scripts/mint-license.mjs --to "Jane trial" --days 7
```

The script prints the `LUMEN1.…` key and writes a copy under `release/licenses/`.

Private key locations (first match wins):

- `keys/license-private.pem` (gitignored)
- `$LUMEN_LICENSE_PRIVATE_KEY` (PEM contents)
- `~/.lumen-issuer/license-private.pem`

## What they run (Windows)

See **WINDOWS.md**. Short version:

```bat
1. Install Node 20+ from nodejs.org
2. Unzip lumen-portable-windows.zip
3. Install-Lumen.cmd
4. lumen.cmd fingerprint          → send you the code
5. lumen.cmd license activate LUMEN1.…
6. lumen.cmd
```

## Renewal

Same fingerprint, new `--days`:

```bash
node scripts/mint-license.mjs --to "Jane Doe" --days 30 --machine abcd1234efab5678
```

They activate the new key; old one stops working after expiry.

## Notes

- License shows in the UI as “Licensed to … · expires … · personal — do not reshare”.  
- Machine-locked keys fail on any other PC.  
- This is a control layer for trusted colleagues — not DRM against a determined attacker with the binaries.
