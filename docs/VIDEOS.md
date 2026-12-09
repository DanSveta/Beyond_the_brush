# Adding videos

Every lesson in `js/content.js` has a `video` field:

```js
{ title: "Find your signature", minutes: 2, video: "" }
```

Put a link there and the lesson plays the real video instead of the placeholder.
The name watermark, notes with the time in the video and "watched" (when the video ends) all keep working.

## Which links work

| Link | Example |
|---|---|
| Direct video file | `https://cdn.example.com/blueprint-01.mp4` |
| File in this repo | `videos/blueprint/01.mp4` (small intro clips only) |
| Bunny Stream embed | `https://iframe.mediadelivery.net/embed/<library>/<video-id>` |
| Cloudflare Stream | `https://customer-xxx.cloudflarestream.com/<id>/iframe` |
| Vimeo | `https://vimeo.com/123456789` |
| YouTube (unlisted) | `https://youtu.be/xxxxxxxxxxx` |

Direct files (.mp4) also update the note time and mark the video watched automatically.
Embeds (Bunny, Cloudflare, Vimeo, YouTube) play fine; users tap "Mark as watched" themselves.

## Recommendation: Bunny Stream

- Cheap (pay per GB, a few dollars a month at the start).
- Paid videos can be locked to the domain (Security → Allowed domains: `arafinartistry.com`) so the links don't work if copied.
- Token authentication for the paid courses once the backend is live.
- Automatic quality for slow phone connections.

## Free intro videos

The 90 second intro videos per module can go straight in as links now.
Paid lessons should wait for the backend (see `BACKEND.md`) so only buyers get the link.

## Keep big files out of git
`.gitignore` already skips `.mp4` and `.mov` in `/videos`. GitHub refuses files over 100 MB, and video from a CDN loads much faster.
