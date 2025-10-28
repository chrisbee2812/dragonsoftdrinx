import Image from "next/image";

export default function Header() {
    return (
        <footer className="bg-[url(/footer-bg.png)] bg-cover pt-4">
            <div className="">
                <div className="flex justify-center gap-22 pb-4">
                    <div className="">
                        <Image
                            src="/39.png"
                            alt=""
                            width={256}
                            height={182}
                            className="w-[128px] h-auto"
                        />
                    </div>
                    <div className="">
                        <Image
                            src="/40.png"
                            alt=""
                            width={256}
                            height={182}
                            className="w-[128px] h-auto"
                        />
                    </div>
                    <div className="">
                        <Image
                            src="/36.png"
                            alt=""
                            width={256}
                            height={182}
                            className="w-[128px] h-auto"
                        />
                    </div>
                    <div className="">
                        <Image
                            src="/37.png"
                            alt=""
                            width={256}
                            height={182}
                            className="w-[128px] h-auto"
                        />
                    </div>
                    <div className="">
                        <Image
                            src="/38.png"
                            alt=""
                            width={256}
                            height={182}
                            className="w-[128px] h-auto"
                        />
                    </div>
                    <div className="">
                        <Image
                            src="/127.png"
                            alt=""
                            width={256}
                            height={182}
                            className="w-[128px] h-auto"
                        />
                    </div>
                </div>
                <div className="flex justify-center gap-12">
                    <div className="">
                        <div className="">
                            <Image
                                src="/dsd-logo.png"
                                alt=""
                                width={256}
                                height={182}
                            />
                        </div>
                        <div className="ml-4 mt-4">
                            For all your soft drinks solutions
                        </div>
                    </div>
                    <div className="flex flex-col gap-4">
                        <div>
                            <div className="font-bold">
                                Company Address
                            </div>
                            <div>
                                Unit 4B &amp; 4C, Coopers Court, 
                            </div>
                            <div>
                                Caerphilly Road, Ystrad Mynach,
                            </div>
                            <div>
                                CF82 7EP
                            </div>
                        </div>
                        <div>
                            VAT Number 984 1593 81
                        </div>
                    </div>
                    <div className="">
                        <div className="font-bold">
                            Contact Details 
                        </div>
                        <div>
                            sales@dragonsoftdrinx.co.uk
                        </div>
                    </div>
                    <div className="">
                        <div className="font-bold">
                            Dragon Soft Drinx Ltd.
                        </div>
                        <div>
                            Registered in England and Wales:
                        </div>
                        <div>
                            Co. Number 07060119
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex gap-2 align-center pb-2 pl-96">
                <a href="privacy/">
                    <span className="font-bold text-red-600">
                        PRIVACY 
                    </span>
                </a>
                <span className="font-bold">
                        |  
                </span>
                <a href="cookies/">
                    <span className="font-bold text-red-600">
                        COOKIES
                    </span>
                </a>
            </div>
        </footer>
    )
}