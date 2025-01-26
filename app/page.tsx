import Image from "next/image";
import InfiniteSlider from '../components/InfiniteSlider';
import Orques from '../components/Orques';
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full relative man scrollbar-thin ">
      <div className="w-full lg:h-screen flex justify-center items-center bg-white "
        style={{
          margin: `clamp(0.5rem, 0.5vw, 300rem) 0`,
        }}
      >
        <div
          className="w-[92.5%] lg:w-[70%] flex flex-col items-center justify-center"
          style={{
            gap: `clamp(0.5rem, 1.5rem, 3rem)`,
          }}
        >
          <div className="w-full flex flex-col  items-start"
            style={{
              gap: `clamp(0.5rem, 1rem, 3rem)`,
            }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full font-semibold inter bg-green-100 text-black text-sm text-center">
              BUILT FOR BETA STAGE AND APP TESTING
            </div>
            <div className="w-full flex flex-col space-y-6">
              <h1 className="text-4xl man md:text-6xl text-left font-light text-navy-900 leading-none select-none">
                Your <span className="text-green-500 select-text leading-none transition duration-500 cursor-pointer hover:italic">reviews</span> shaping the future—one idea at a time.
              </h1>

              <p className="text-lg text-black max-w-2xl">
                Share your feedback, discover new innovations, and help startups grow smarter with every review.
              </p>

              {/* CTA Buttons */}
              <div className="flex gap-2 justify-start">

                <Link
                  href="/explore"
                  className="px-6 py-3 bg-green-400 border-2 border-black hover:bg-green-300
                          transition-colors duration-300 text-black ibm font-semibold rounded-full"
                >
                  Get started
                </Link>

                <Link
                  href="/explore"
                  className="px-6 py-3 bg-white border-2 border-black hover:bg-black/5
                          transition-colors duration-300 text-black ibm font-semibold rounded-full"
                >
                  Explore
                </Link>
              </div>

              {/* Testimonial */}
              <div
                className="flex items-start"
                style={{
                  gap: `clamp(0.5rem, 1rem, 3rem)`,
                }}
              >
                <div className=" w-[30%] lg:w-[10%] aspect-square rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src="/images/person.png"
                    height={200}
                    width={200}
                    alt="Alex Johnson"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className="flex flex-col justify-between h-full items-start text-left"
                  style={{
                    gap: `clamp(0.5rem, 0.5rem, 3rem)`,
                  }}
                >
                  <p className="text-black/90 lg:w-[60%]"
                    style={{
                      fontSize: `clamp(1rem, 1.25vw, 200rem)`,
                    }}
                  >
                    {'"'}This platform gave me a voice in shaping how new apps and startups grow—it{"'"}s game-changing.{'"'}
                  </p>
                  <p className=" text-black/70"
                    style={{
                      fontSize: `clamp(1rem, 1.25vw, 100rem)`
                    }}
                  >
                    Harshil Madaliya, Beta Tester
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Trusted By Section */}
          {/* <div className="w-full text-center items-center flex flex-col gap-6">
            <p className="text-black">
              Trusted by thousands of users to share insights on the latest ideas
            </p>
            <InfiniteSlider />
          </div> */}
        </div>
      </div>
      <Orques />
    </div>
  );
}