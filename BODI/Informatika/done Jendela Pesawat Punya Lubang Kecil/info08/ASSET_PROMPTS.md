# Panduan Asset ANS-03 (diikuti ketat): sudut kamera, hook, dan prompt asset per klip

Semua klip: 9:16, Style A8 Ricks Clips 2.5D, tokoh Bodi (SVG rig `src/Stickman.tsx`). Latar belakang digambar vektor di `src/scenes/SceneN.tsx` mengikuti
"Prompt Background (Tanpa Karakter)"; kolom "Prompt Video Motion 10 Detik" diwujudkan sebagai animasi Remotion. Prompt di bawah juga bisa dipakai bila
Anda ingin membuat latar foto/AI sendiri lalu menggantikan SVG-nya (taruh gambar di `public/` dan ganti elemen latar di adegan terkait).

| Klip | Sudut kamera & transisi | Hook / tahap | Prompt Background (tanpa karakter) | Prompt Motion | Wujud di proyek |
| :-- | :-- | :-- | :-- | :-- | :-- |
| C1 | Extreme Push-In bleed hole | Hook 3 detik pertama | Interior of modern airliner cabin at 36,000 feet, bright blue sky outside oval window, macro highlight on tiny bleed hole. | Fast zoom onto tiny breather hole while Bodi points closely. | Zoom 1x→8x ke lubang dalam 2,2 dtk; Bodi menunjuk serius (alis fokus) pada 4,8 dtk |
| C2 | Medium shot penumpang panik | Konteks kepanikan | Airplane cabin aisle, panicked passenger character pointing frantically at window hole. | Passenger sweats and points at window; Bodi stays calm. | Penumpang berkeringat menunjuk jendela; Bodi menoleh tenang, alis terangkat |
| C3 | Close-up tangan menahan selotip | Konflik selotip | Cabin window close-up, hand holding duct tape approaching bleed hole. | Bodi grabs wrist holding tape while passengers chuckle. | Tangan petugas membawa selotip; Bodi melompat menahan pergelangan; penumpang terkekeh |
| C4 | X-Ray 3 lapisan akrilik | Jembatan 'You see...' | Dark 3D cutaway showing Outer Pane (thick), Middle Pane (with bleed hole), and Inner Pane. | Camera rotates to 3-layer cutaway; Bodi's glasses flash bright white. | Cutaway 3D CSS berputar; kacamata Bodi memantulkan 3 lapis + kilau putih |
| C5 | Macro aliran udara & embun | Katup tekanan & embun | Macro animation: cabin pressure arrows pressing outer pane safely while mist escapes through middle bleed hole. | Frost clears off window pane as air equalizes. | Penampang 3 panel: panah tekanan, uap keluar lewat lubang, embun hilang |
| C6 | Wide shot jendela cerah → Hard cut | Hard cut klimaks | Crystal-clear oval airplane window view of golden clouds above wing. | Bodi leans back comfortably as clouds glide by. | Jendela oval, awan keemasan melintas; Bodi bersandar; hard cut hening |
