# p5.party Codespace Deepstream Server (Starter)

This repo spins up a Deepstream server that p5.party can connect to.

## Quick start (GitHub Codespaces)

1. Create a new, empty GitHub repo (e.g., `party-server`) and upload these files.
2. Click **Code → Codespaces → Create codespace on main**.
3. In the Codespace terminal:
   ```bash
   npm install
   npm start
   ```
   You should see: `✅ Deepstream running on 0.0.0.0:6020`

4. Open the **Ports** panel. Find port **6020** → set **Visibility** to **Public** → copy the **Forwarded Address**.
   - The public address will look like `https://6020-<hash>.<region>.app.github.dev`
   - For p5.party, use the **WSS** form: `wss://6020-<hash>.<region>.app.github.dev`

5. In your p5 sketch:
   ```js
   partyConnect("wss://6020-<hash>.<region>.app.github.dev", "class_demo_1");
   const shared = partyLoadShared("shared", { x: 200, y: 200 });
   ```

## Notes

- The server runs only while the Codespace is active. If it suspends, just `npm start` again.
- Data is in-memory only—perfect for classroom demos.
- This config is permissive; do not put secrets here. For long‑term use, configure Deepstream permissions.
