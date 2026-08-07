import Marquee from "react-fast-marquee";

const MarqueeSlider = () => {
  return (
    <div className="py-2">
      <Marquee speed={150} >
      <p className="ml-10">🚚 ক্যাশ অন ডেলিভারি 🚚</p>
      <p className="ml-15"></p>
      <p className="ml-15"></p>
      <p className="ml-10"></p>
      <p>⚡দ্রুত ডেলিভারি⚡</p>
      </Marquee>
    </div>
  );
};

export default MarqueeSlider;
