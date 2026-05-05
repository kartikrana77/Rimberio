import video from "../assets/hero.mp4"
import remberio from "../assets/Rimberio.png"
import hero from "../assets/hero.jpeg"

const HeroSection = () => {
  return (
    <section className='relative flex min-h-screen items-center justify-center'>
        <div className='absolute inset-0 -z-20 h-full w-full overflow-hidden'>
            <video src={video} className="h-full w-full object-cover" muted autoPlay loop playsInline poster={hero}></video>
        </div>
        <div className=" absolute inset-0 -z-10 bg-liner-to-b from-transparent from-70% to-black"></div>
        <div className="relative z-20 flex h-screen flex-col justify-end pb-20">
            <img src={remberio} alt="remberio" className="w-360 px-4 pt-5"/>
            <p className=" px-27 text-lg tracking-tighter">Paris</p>
        </div>
    </section>
  )
}

export default HeroSection