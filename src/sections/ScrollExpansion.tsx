import ScrollExpandMedia from '../components/blocks/scroll-expansion-hero';
import bgImg from '../assets/scrollvideo/_DSC6985.JPG';
import videoSrc from '../assets/scrollvideo/C3622_00203028.mp4';

export default function ScrollExpansion() {
  return (
    <ScrollExpandMedia
      mediaType="video"
      mediaSrc={videoSrc}
      bgImageSrc={bgImg}
      posterSrc={bgImg}
      title="ابدأ رحلتك معي"
      scrollToExpand="مرّر للأسفل"
    />
  );
}
