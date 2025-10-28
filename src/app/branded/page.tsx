import Image from "next/image"

export default function Branded() {
    return (
        <div>
            <div id="banner">
                <div className="flex flex-col text-white justify-center items-center bg-[url('/cola-bubbles.jpg')] bg-cover bg-fixed h-96 text-shadow-lg text-shadow-black">
                    <h1 className="text-3xl mb-2">
                        Dragon Soft Drinx
                    </h1>
                    <p className="text-xl tracking-widest">
                        Pepsi &amp; Branded Products
                    </p>
                </div>
                <div className="w-5/7 mx-auto flex flex-col">
                    <div className="flex mt-16 justify-center justify-items-center items-center gap-24">
                        <div className="grid grid-cols-1 justify-items-center gap-8">
                            <div>
                                <ul className="list-disc marker:text-red-600 p-5">
                                    <li className="mt-1">
                                        12 litres with 253 half pint servings means there&apos;s huge potential for maximising profit
                                    </li>
                                    <li className="mt-1">
                                        Point of sale equipment supplied promoting your Pepsi Products
                                    </li>
                                    <li className="mt-1">
                                        Market leader and a globally known product
                                    </li>
                                    <li className="mt-1">
                                        Pepsi glasses can be supplied to complete the whole experience to your customer
                                    </li>
                                </ul>
                            </div>
                            <div className="grid grid-cols-3 grid-rows-2 gap-x-24 gap-y-4 justify-center justify-items-center items-center">
                                <Image
                                    src="/pepsi.png"
                                    alt=""
                                    width={256}
                                    height={182}
                                    className="w-32"
                                />
                                <Image
                                    src="/7up.png"
                                    alt=""
                                    width={256}
                                    height={182}
                                    className="w-32"
                                />
                                <Image
                                    src="/pepsi-max.png"
                                    alt=""
                                    width={256}
                                    height={182}
                                    className="w-32"
                                />
                                <Image
                                    src="/tango.png"
                                    alt=""
                                    width={256}
                                    height={182}
                                    className="w-32"
                                />
                                <Image
                                    src="/diet-pepsi.png"
                                    alt=""
                                    width={256}
                                    height={182}
                                    className="w-32"
                                />
                                <Image
                                    src="/pepsi-max-cherry.png"
                                    alt=""
                                    width={256}
                                    height={182}
                                    className="w-32"
                                />
                            </div>
                            <div className="w-show-xs w-show-s w-show-m w-show-l w-show-xl">
                                <Image
                                    src="/pepsi-splash.jpg"
                                    alt=""
                                    width={500}
                                    height={153}
                                />
                            </div>
                        </div>
                        <div className="bg-red-600">
                            <Image
                                src="/pepsi-glass.jpg"
                                alt=""
                                width={512}
                                height={587}
                                className="translate-x-2 -translate-y-2"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-3 grid-rows-2 mt-32 mx-16 gap-y-8 justify-items-center">
                        <a href="../branded/template-blank-box/">
                            <Image
                                src="/pepsi-box.png"
                                alt=""
                                width={200}
                                height={157}
                                className=""
                            />
                        </a>
                        <a href="../branded/pepsi-max/">
                            <Image
                                src="/pepsi-max-box.png"
                                alt=""
                                width={200}
                                height={157}
                            />
                        </a>
                        <a href="../branded/diet-pepsi/">
                            <Image
                                src="/diet-pepsi-box.png"
                                alt=""
                                width={200}
                                height={157}
                            />
                        </a>
                        <a href="../branded/tango/">
                            <Image
                                src="/tango-box.png"
                                alt=""
                                width={200}
                                height={157}
                            />
                        </a>
                        <a href="../branded/7up/">
                            <Image
                                src="/7up-box.png"
                                alt=""
                                width={200}
                                height={157}
                            />
                        </a>
                        <a href="../branded/cherry-max/">
                            <Image
                                src="/pepsi-max-cherry-box.png"
                                alt=""
                                width={200}
                                height={157}
                            />
                        </a>
                    </div>
                    <div className="text-center mt-16">
                        <p className="font-bold">
                                Available in these various sizes
                        </p>
                        <p className="ac">
                            9oz, 12oz, 16oz, 22oz
                        </p>
                    </div>
                    <div className="mx-auto">
                        <Image
                            src="/cup-sizes.jpg"
                            alt=""
                            width={654}
                            height={348}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}