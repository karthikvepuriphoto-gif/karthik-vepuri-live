// All videos on the site live in this one list. To add a video, add an entry.
//
//  kind: "live"  -> a full livestream (16:9). The FIRST "live" entry is the big
//                   featured player; any more appear below it, one per row.
//                   Highlight films and short cuts are add-ons and have no
//                   example videos for now.
//
//  id        YouTube video id (the part after /live/ or ?v=)
//  note      one honest sentence about what the viewer is looking at
//  crop916   true when YouTube's thumbnail is a letterboxed 16:9 frame of a
//            vertical video (Shorts), so we crop it to the centre.
export type Video = {
  id: string;
  kind: "live" | "short";
  title: string;
  channel: string;
  note: string;
  crop916?: boolean;
};

export const videos: Video[] = [
  {
    id: "ror9AweyUX4",
    kind: "live",
    title: "Rohan Weds Manasa – Pellikoduku",
    channel: "Karthik Vepuri",
    note: "A full-length wedding livestream, as it was shared with family watching from afar.",
  },
  {
    id: "SbIoveFRQZY",
    kind: "live",
    title: "Niruktha Gotoor & Kevin Carder – Wedding",
    channel: "Karthik Vepuri",
    note: "Another full-length wedding livestream, from my channel.",
  },
  {
    id: "KKF0oJhPLQQ",
    kind: "live",
    title: "Niruktha Gotoor and Kevin Carder – Reception",
    channel: "Karthik Vepuri",
    note: "A full-length livestream that includes a Christian wedding reception.",
  },
];

export const thumb = (id: string, size: "maxresdefault" | "hqdefault" = "maxresdefault") =>
  `https://i.ytimg.com/vi/${id}/${size}.jpg`;
export const watchUrl = (v: Video) =>
  v.kind === "live" ? `https://www.youtube.com/live/${v.id}` : `https://www.youtube.com/shorts/${v.id}`;
