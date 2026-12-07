# Lumen on Windows — simple install

You need **two things** from the owner:

1. The **Windows zip** (`lumen-portable-windows.zip`)
2. A **personal license key** (`LUMEN1.…`) — usually locked to your PC

Do **not** forward the zip or your key. Ask the owner for a renewal when it expires.

## 1. Install Node.js 20+ (once)

1. Open [https://nodejs.org](https://nodejs.org) → download the **LTS** Windows installer  
2. Run it (default options are fine)  
3. Open a **new** Command Prompt or PowerShell and check:

```bat
node -v
```

You want `v20` or newer.

## 2. Unzip Lumen

1. Unzip `lumen-portable-windows.zip` somewhere easy, e.g. `C:\Users\You\lumen-portable`  
2. Open that folder in File Explorer

## 3. Activate your license

1. Double-click **`Install-Lumen.cmd`** (first run installs dependencies)  
   — or open Command Prompt in that folder and run `lumen.cmd`  
2. If you were asked for a fingerprint first, run:

```bat
lumen.cmd fingerprint
```

Send that 16-character code to the owner so they can mint a key locked to **this** PC.

3. Activate the key they send you:

```bat
lumen.cmd license activate LUMEN1.paste-your-key-here
```

4. Check it:

```bat
lumen.cmd license status
```

## 4. Run Lumen

```bat
lumen.cmd
```

Chrome should open the Solo page.

1. **Enable answers**  
2. Paste your **OpenAI API key** in AI settings (top right) — stored only on this PC  
3. **Start listening** → pick the Chrome tab for Zoom / Teams / Meet → turn on **Also share tab audio**

## Renewal

When the license expires, ask the owner for a new key (same machine fingerprint). Then:

```bat
lumen.cmd license activate LUMEN1.new-key-here
```

## Notes

- License keys are **personal** and often **machine-locked** — they will not work on a colleague’s PC.  
- Config lives in `%APPDATA%\Lumen\` (survives updates).  
- Update later (keeps AI key + license): `lumen.cmd update`
