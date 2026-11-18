# The Room (retired)

The room was Myna's first way into a headset: **Headset**, in the sidebar,
opened the page it was pressed on in a window of Lory's (`drawn/room.co`,
served at `/room/`), the page pictured into the window and its charts
standing out of it as blocks and ribbons. It was retired on 2026-11-17.

What replaces it: every page is drawn by Lory from its own view. A Crow
server started with `CROW_DRAWN` naming Lory's drawn page
(`packages/drawn/web` in Lory's repository) serves each page drawn at
`/_drawn<path>`, beside the page itself: `/_drawn/experiments` for
`/experiments`. Nothing is pictured. Every control of the page works there
as it does on a desk, its charts and tables are drawn as charts and tables,
and the page keeps its session. **Headset**, in the sidebar, now leads to
the page drawn so; in a browser that can open a headset's session every
page also shows Lory's **View in VR**, which leads to the same address. The
drawn page offers **Enter VR**, and **Enter AR** where the headset can show
the room around you. Lory's guide, `site/guide/headset.md`, says what it
draws and how it is tested; Lory Studio (`/studio/`) still holds a page on
a desk as a made-up headset sees it.

The room's sources are left on disk, unhooked from the build, the tests
and the sidebar: `drawn/room.co`, `drawn/room_web/`, `drawn/walks/`,
`myna/web/room` and `myna/web/room-build`, and this chapter as it was,
`drawn/room.md`.
