import Image from "next/image";
import banner from "@/assets/banner.png";
const Banner = () => {
  return (
    <div className="container mx-auto p-3 ">
      <div className="grid gap-4 md:grid-cols-2 justify-items-center bg-[#222630] rounded-3x p-10 min-h-[70vh] items-center">
        {/* title banner */}
        <div className="space-y-5">
          <h4 className="font-bold text-[#C2F800]">WORKOUT LIBRARY</h4>

          <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl uppercase">
            TRAIN WITH INTENT. <br /> LOG  EVERY SET.
          </h1>
          <p className="text-[#9CA3AF]">
            FitLog is a dark, no-nonsense gym companion: pick a lift, lock it
            into today's plan, and watch the week's work add up.
          </p>

          <a className="btn text-black font-bold bg-[#C2F800]" href="#workout">
            BROWSER WORKOUTS
          </a>
        </div>

        {/* banner image right side  */}
        <div>
          <Image
            src={banner}
            alt="website banner image which shows a muscule man workout"
            width={256}
            height={256}
          ></Image>
        </div>
      </div>
    </div>
  );
};

export default Banner;
