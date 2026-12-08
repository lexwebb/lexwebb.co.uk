import Image from "next/legacy/image";
import Link from "next/link";
import React from "react";
import { AiOutlineYoutube } from "react-icons/ai";
import { TiArrowRightThick } from "react-icons/ti";

import { Video } from "../utils/latestVideo";
import Button from "./Button";
import styles from "./ListItemCard.module.scss";
import Typography from "./Typography";

type Props = {
  video: Video;
};

const YoutubeCard: React.FC<Props> = ({ video }) => {
  return (
    <Link
      href={`https://www.youtube.com/watch?v=${video.id}`}
      className={styles.cardLink}
    >
      <Button>
        <div>
          <div className={styles.title}>
            <AiOutlineYoutube />
            <Typography as="h1" size="medium">
              {video.title}
            </Typography>
          </div>
          <div className={styles.thumbText}>
            <Image
              src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
              alt="Thumbnail"
              layout="intrinsic"
              width={480}
              height={360}
            />
            <Typography as="p" size="small" weight="regular">
              {video.description}
            </Typography>
          </div>
        </div>
        <TiArrowRightThick />
      </Button>
    </Link>
  );
};

export default YoutubeCard;
