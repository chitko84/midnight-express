# Local saves, device recognition and privacy

Midnight Express V10 is designed to work without a hosted database or player account.

## Storage architecture

- **IndexedDB** is the primary store for three independent save slots and a rolling recovery copy.
- **LocalStorage** keeps settings, the active slot, a compatibility checkpoint and a random installation identifier.
- **JSON export/import** lets a player back up a slot or manually move it to another browser/device.
- If IndexedDB is unavailable, the game attempts a LocalStorage fallback. Browser storage limits may be lower in private browsing.

## How resume works

1. Start a new journey and choose one of the three save slots.
2. The game autosaves at major progress events and approximately every 15 seconds during active play.
3. Escape, the Pause button or controller Start opens the pause menu. Choose **Save Game** to write immediately.
4. **Save & return to main menu** and **Save & exit game** save before leaving.
5. On the next visit to the same browser profile, choose **Continue Journey** or open **Manage Saves** and load a slot.

The save includes the player's name, avatar, outfit, position, chapter state, inventory, evidence, relationships, reality progression, survival state, settings and playtime.

## Installation identifier

The installation ID is a randomly generated token stored in LocalStorage. It is not a hardware serial number, advertising ID, IP address or browser fingerprint. It normally remains stable in the same browser profile until site data is cleared. It can change when the player clears browser data, uses a different browser/profile, or switches devices.

The identifier is not transmitted anywhere in V10. No external analytics or tracking calls are implemented.

## Important limitations

- Local saves belong to that browser profile on that device. They do not automatically synchronise across devices.
- Clearing browser/site data can erase local saves. Use **Manage Saves → Export JSON** first.
- Browser private mode, storage eviction, low disk space or browser policies may restrict persistence.
- A JSON export can be imported on another device, but this is a manual transfer.
- The browser does not allow a normal webpage to silently close a tab it did not open. **Save & exit game** saves and explains that the player can close the tab/window themselves.

## Player controls

Players can export, import, load, delete individual slots, delete all local saves, and review the privacy notice from **Manage Saves**. The local installation ID can be regenerated from the privacy panel.
