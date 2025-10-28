import Image from "next/image";

export default function SlideOut() {
    return (
    <div className="hidden fixed top-1/4 w-[360px] md:flex md:flex-col md:gap-1 right-[-320px]">
      <a href="tel:+448455671010">
        <div className="flex justify-center items-center hover:translate-x-[-280px] duration-500">
          <div className="flex w-[45px] h-[45px] justify-center items-center bg-red-600">
            <Image
              src="/phone-icon.png"
              alt=""
              width={60}
              height={60}
              className="w-[30px] h-[30px]"
            />
          </div>
          <div className="flex items-center pl-4 bg-black w-full h-[45px] text-white">
            01443 706263
          </div>
        </div>
      </a>
      <a href="mailto:sales@dragonsoftdrinx.co.uk">
        <div className="flex justify-center items-center hover:translate-x-[-280px] duration-500">
          <div className="flex w-[45px] h-[45px] justify-center items-center bg-red-600">
            <Image
              src="/email-icon.png"
              alt=""
              width={60}
              height={60}
              className="w-[30px] h-[30px]"
            />
          </div>
          <div className="flex items-center pl-4 bg-black w-full h-[45px] text-white">
            sales@dragonsoftdrinx.co.uk
          </div>
        </div>
      </a>
    </div>
  )
}