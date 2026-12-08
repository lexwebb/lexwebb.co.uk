import fs from "fs";

import { NextPage } from "next";
import React from "react";

import Markdown from "../../../components/Markdown";
import Page from "../../../components/Page";
import YoutubeCard from "../../../components/YoutubeCard";
import { getLatestVideo, Video } from "../../../utils/latestVideo";

interface Props {
  markdown: string;
  video: Video | null;
}

const TheIntrepid: NextPage<Props> = ({ markdown, video }) => {
  return (
    <Page name="The Intrepid">
      <Markdown
        markdown={markdown}
        embed={{
          latestVideo: video ? <YoutubeCard video={video} /> : <></>,
        }}
      />
    </Page>
  );
};

export async function getStaticProps() {
  return {
    props: {
      video: await getLatestVideo(),
      markdown: fs.readFileSync(
        "copy/games/the-intrepid-introduction.md",
        "utf8"
      ),
    },
  };
}

export default TheIntrepid;
