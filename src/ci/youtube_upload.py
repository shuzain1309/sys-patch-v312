"""Upload final video + captions to YouTube (Data API v3). Usage: youtube_upload.py video.mp4 seo.json captions.srt
Secrets (env): YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN.  Optional: YT_PRIVACY (private|unlisted|public, default private).
NOTE: videos uploaded through an unaudited API project are forced to private by YouTube; publish from Studio, or pass the API compliance audit."""
import json
import os
import sys

def normalize_description(s):
    """Turn literal escape sequences stored in metadata into real newlines."""
    s = str(s or "")
    s = s.replace("\\r\\n", "\n").replace("\\n", "\n").replace("\\r", "\n")
    s = s.replace("/n/n", "\n\n")
    import re as _re
    return _re.sub(r"(?<=\s)/n(?=\s|$)", "\n", s)


from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError
from googleapiclient.http import MediaFileUpload

video, seo_path, srt = sys.argv[1:4]
seo = json.load(open(seo_path, encoding="utf-8"))
creds = Credentials(None, refresh_token=os.environ["YT_REFRESH_TOKEN"], token_uri="https://oauth2.googleapis.com/token",
                    client_id=os.environ["YT_CLIENT_ID"], client_secret=os.environ["YT_CLIENT_SECRET"],
                    scopes=["https://www.googleapis.com/auth/youtube.upload", "https://www.googleapis.com/auth/youtube.force-ssl"])
creds.refresh(Request())
yt = build("youtube", "v3", credentials=creds, cache_discovery=False)

tags, total = [], 0
for t in seo.get("tags", []):  # YouTube limit: about 500 characters across all tags
    if total + len(t) + 1 > 480:
        break
    tags.append(t); total += len(t) + 1
body = {
    "snippet": {"title": seo["title"][:100], "description": normalize_description(seo["description"])[:4900], "tags": tags,
                "categoryId": str(seo.get("categoryId", "27")), "defaultLanguage": "en", "defaultAudioLanguage": "en"},
    "status": {"privacyStatus": "private" if os.environ.get("YT_PUBLISH_AT") else os.environ.get("YT_PRIVACY", "private"), "selfDeclaredMadeForKids": False,
               },
}
if os.environ.get("YT_PUBLISH_AT"):
    body["status"]["publishAt"] = os.environ["YT_PUBLISH_AT"]


def insert(b):
    req = yt.videos().insert(part="snippet,status", body=b, media_body=MediaFileUpload(video, chunksize=64 * 1024 * 1024, resumable=True))
    resp = None
    while resp is None:
        st, resp = req.next_chunk()
        if st:
            print(f"upload {int(st.progress() * 100)}%", flush=True)
    return resp


resp = insert(body)
vid = resp["id"]
print("video id", vid, "privacy", body["status"]["privacyStatus"])
yt.captions().insert(part="snippet", body={"snippet": {"videoId": vid, "language": "en", "name": "English", "isDraft": False}},
                     media_body=MediaFileUpload(srt, mimetype="application/octet-stream")).execute()
print("captions uploaded")
if len(sys.argv) > 4 and os.path.exists(sys.argv[4]):
    try:
        yt.thumbnails().set(videoId=vid, media_body=MediaFileUpload(sys.argv[4], mimetype="image/jpeg")).execute()
        print("thumbnail set")
    except Exception as e:
        print("::warning::thumbnail set failed:", str(e)[:300])
json.dump({"id": vid, "url": f"https://youtu.be/{vid}"}, open("out/youtube.json", "w"))
open("out/video_id.txt", "w").write(vid)
print("video url https://youtu.be/" + vid)
playlist = seo.get("playlist")
if playlist:
    try:
        items = yt.playlists().list(part="snippet", mine=True, maxResults=50).execute().get("items", [])
        match = next((i for i in items if i["snippet"]["title"].strip().lower() == playlist.strip().lower()), None)
        if match:
            yt.playlistItems().insert(part="snippet", body={"snippet": {"playlistId": match["id"],
                "resourceId": {"kind": "youtube#video", "videoId": vid}}}).execute()
            print("added to playlist", playlist)
        else:
            print("::warning::playlist not found:", playlist, "| available:", [i["snippet"]["title"] for i in items])
    except Exception as e:
        print("::warning::playlist insert failed:", str(e)[:300])
