# Bé học tiếng Anh

Trò chơi tiếng Anh cho bé từ 4 tuổi, chạy ngay trên trình duyệt. Có 20 chủ đề học từ qua tranh và giọng đọc, không cần biết chữ, 8 bài học bảng chữ cái có tô chữ bằng ngón tay, và 4 chặng ôn chữ, tập đọc. Không đăng nhập, không thu thập dữ liệu: điểm chỉ lưu trên máy đang dùng.

## Chạy thử trên máy

```
python3 -m http.server
```

Rồi mở http://localhost:8000.

## Các tệp

- `index.html`: toàn bộ giao diện và cách chơi
- `words.js`, `pics.js`: từ và tranh, tạo bằng `npm install && npm run build` từ `tools/build.mjs`
- `audio.js`: giọng đọc, tạo bằng `tools/voice.py`
- `sw.js`, `manifest.webmanifest`: để chơi khi mất mạng và thêm vào màn hình chính

Khi sửa tệp nào, tăng số phiên bản `CACHE` trong `sw.js`.

## Nguồn

- Tranh: [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) của Microsoft, giấy phép MIT
- Giọng Anh: [Piper](https://github.com/rhasspy/piper) ljspeech, dữ liệu LJ Speech thuộc phạm vi công cộng
- Giọng Việt: Piper vais1000, dữ liệu [VAIS-1000](https://ieee-dataport.org/documents/vais-1000-vietnamese-speech-synthesis-corpus), giấy phép CC BY 4.0
- Phông chữ: Andika và Baloo 2, giấy phép SIL OFL
