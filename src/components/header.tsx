import Image from "next/image";

export default function Header() {
    return (
        <header>
            <div className="flex justify-between w-full bg-white">
                <div className="items-center self-center">
                    <div className="py-[15px] px-[30px]">
                        <a href="../">
                            <Image
                            src="/dsd-logo.png"
                            alt=""
                            width={512}
                            height={86}
                            />
                        </a>
                    </div>
                </div>
          
                <div className="flex flex-col">
                    <div className="flex h-3/5 w-4/5 gap-4 bg-black clip-custom text-white justify-center items-center self-end px-4">
                        <div className="flex items-center gap-2">
                            <Image
                                src="/phone-icon.png"
                                alt=""
                                width={60}
                                height={60}
                                className="w-[30px] h-[30px]"
                            />
                                01443 706263
                        </div>
                        <div className="flex items-center gap-2">
                            <Image
                                src="/email-icon.png"
                                alt=""
                                width={60}
                                height={60}
                                className="w-[30px] h-[30px]"
                            />
                                sales@dragonsoftdrinx.co.uk
                        </div>
                    </div>
                    <nav className="flex h-2/5 justify-end items-center self-end w-full">
                        <ul className="flex text-black gap-4 pr-4">
                            <li className="btn-hover-effect">
                                <a role="menuitem" href="../">
                                    Home
                                </a>
                                <span className="btn-hover-effect-border"></span>
                            </li>
                            <li className="btn-hover-effect">
                                <a href="../branded/">
                                    Branded
                                </a>
                                <span className="btn-hover-effect-border"></span>
                            </li>
                            <div className="group relative">          
                                <button className="inline-flex items-center group">        
                                    <span className="mr-1">Dragon Premium</span>
                                </button>            {/* menu list */}      
                                <ul className="absolute hidden bg-white p-2 group-hover:block">        
                                    <li className="my-2 text-sm cursor-pointer btn-hover-effect">
                                        <a href="../dragon-premium/carbonated/">
                                            Carbonated
                                        </a>
                                        <span className="btn-hover-effect-border"></span>
                                    </li>        
                                    <li className="my-2 text-sm cursor-pointer btn-hover-effect">
                                        <a href="../dragon-premium/fruit-juices-cordials/">
                                            Fruit Juices &amp; Cordials
                                        </a>
                                        <span className="btn-hover-effect-border"></span>
                                    </li>        
                                    <li className="my-2 text-sm cursor-pointer btn-hover-effect">
                                        <a href="../dragon-premium/slush/">
                                            Slush
                                        </a>
                                        <span className="btn-hover-effect-border"></span>
                                    </li>        
                                    <li className="my-2 text-sm cursor-pointer btn-hover-effect">
                                        <a role="menuitem" href="../dragon-premium/milkshakes/">
                                            Milkshakes
                                        </a>
                                        <span className="btn-hover-effect-border"></span>
                                    </li>            
                                </ul>          
                            </div>
                            <li className="btn-hover-effect">
                                <a href="../about-us/">
                                    About Us
                                </a>
                                <span className="btn-hover-effect-border"></span>
                            </li>
                            <div className="group relative">          
                                <button className="inline-flex items-center group">        
                                    <span className="mr-1">Equipment</span>
                                </button>            {/* menu list */}      
                                <ul className="absolute hidden bg-white p-2 group-hover:block">        
                                    <li className="my-2 text-sm cursor-pointer btn-hover-effect">
                                        <a href="../equipment/trouble-shooting/">
                                            Trouble Shooting
                                        </a>
                                        <span className="btn-hover-effect-border"></span>
                                    </li>           
                                </ul>          
                            </div>
                            <li className="btn-hover-effect">
                                <a href="../become-our-partner/">
                                    Become Our Partner
                                </a>
                                <span className="btn-hover-effect-border"></span>
                            </li>
                            <li className="btn-hover-effect">
                                <a href="../contact-us/">
                                    Contact Us
                                </a>
                                <span className="btn-hover-effect-border"></span>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    )
}

