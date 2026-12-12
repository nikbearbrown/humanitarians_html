#!/usr/bin/env python3
"""Append verified public uploads from a YouTube Data API videos.list export.

Input is an array of videos.list items with snippet, contentDetails and status.
Fetch candidates from the official channel's Uploads playlist; export no keys.
Example: python3 scripts/youtube/import-public-uploads.py /tmp/public-videos.json
"""
from datetime import datetime, timezone
import argparse
import json
from pathlib import Path
import re
from sync import DATA, CONTENT, load_slugs, assign_slug, fmt_ts, fallback_article

CHANNEL = 'UCC3CjYI1pfjqT6Isi4eVFRQ'

def duration_seconds(iso):
    match = re.fullmatch(r'PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?', iso)
    if not match:
        return 0
    h, m, s = (int(n or '0') for n in match.groups())
    return h * 3600 + m * 60 + s

def chapter_list(description, duration):
    stamps = []
    for line in description.splitlines():
        match = re.match(r'^\s*((?:\d{1,2}:)?\d{1,2}:\d{2})\s*(?:[-–—]\s*)?(\S.*)$', line)
        if not match:
            continue
        start = 0
        for field in match[1].split(':'):
            start = start * 60 + int(field)
        stamps.append((start, match[2].strip()))
    if len(stamps) < 3 or stamps[0][0] != 0 or stamps[-1][0] >= duration:
        return []
    ends = [start for start, _ in stamps[1:]] + [duration]
    if any(end - start < 10 for (start, _), end in zip(stamps, ends)):
        return []
    return [{'start': start, 'end': end, 'title': title}
            for (start, title), end in zip(stamps, ends)]

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('public_export', type=Path)
    args = parser.parse_args()
    rows = json.loads(args.public_export.read_text())
    if not isinstance(rows, list) or not rows:
        parser.error('Expected a nonempty array of videos.list items.')
    existing = json.loads((DATA / 'videos.json').read_text())
    seen = {video['id'] for video in existing}
    slugs = load_slugs()
    added = []
    now = datetime.now(timezone.utc)
    for row in rows:
        vid = row['id']
        info = row['snippet']
        details = row['contentDetails']
        status = row['status']
        stamp = info['publishedAt']
        if (info['channelId'] != CHANNEL or status.get('privacyStatus') != 'public'
                or status.get('uploadStatus') != 'processed'
                or info.get('liveBroadcastContent') != 'none'
                or not re.fullmatch(r'[A-Za-z0-9_-]{11}', vid)
                or datetime.fromisoformat(stamp.replace('Z', '+00:00')) > now):
            continue
        if vid in seen:
            continue
        seconds = duration_seconds(details['duration'])
        if not seconds or not info['title'].strip():
            continue
        title = info['title'].strip()
        slug = assign_slug(vid, title, slugs)
        description = info.get('description', '').strip()
        video = {
            'id': vid, 'slug': slug, 'title': title, 'description': description,
            'uploadDate': stamp[:10], 'publishedAt': stamp,
            'duration': seconds, 'durationISO': details['duration'], 'durationLabel': fmt_ts(seconds),
            'tags': info.get('tags') or [], 'chapters': chapter_list(description, seconds),
            'viewCount': None, 'playlists': [], 'thumbnail': f'https://i.ytimg.com/vi/{vid}/hqdefault.jpg',
            'hasTranscript': False, 'isShort': seconds <= 60,
        }
        seen.add(vid)
        added.append(video)
    if not added:
        print('No new processed, public videos.')
        return
    assert len({v['slug'] for v in [*added, *existing]}) == len(added) + len(existing)
    for video in added:
        filename = CONTENT / (video['slug'] + '.md')
        if not filename.exists():
            filename.write_text(fallback_article(video, []).rstrip() + "\n")
    all_videos = sorted([*added, *existing], key=lambda v: v.get('publishedAt') or v['uploadDate'] or '', reverse=True)
    (DATA / 'videos.json').write_text(json.dumps(all_videos, ensure_ascii=False, indent=1))
    (DATA / 'slugs.json').write_text(json.dumps(slugs, ensure_ascii=False, indent=1, sort_keys=True))
    print(f'Added {len(added)} processed public videos; {len(all_videos)} catalog entries.')
    print(f"Latest verified publication: {all_videos[0]['publishedAt']}")

if __name__ == '__main__':
    main()
