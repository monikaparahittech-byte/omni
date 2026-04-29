"use client";
import { Building, LockKeyhole, Mail, Quote, UserRound } from "lucide-react";
import { useState } from "react";

export default function SignUpPage() {
    const [agreed, setAgreed] = useState(true);
    const [countryCode, setCountryCode] = useState("+86");

    return (
        <div className="min-h-screen bg-white flex flex-col md:flex-row items-center justify-center ">
            <div className="relative flex items-center justify-center px-25 py-8 overflow-hidden ">
                <svg
                    className="absolute inset-0 pointer-events-none "
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 579 839"
                    preserveAspectRatio="xMidYMid meet"
                    fill="none"
                    style={{ height: "450", width: "500", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
                >
                    <g opacity="0.4">
                        <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M234.331 839C91.3105 704.135 1.6285 514.036 0 303.152C2.4822 426.125 82.9098 530.243 194.2 568.701C193.841 577.823 193.683 586.944 193.683 596.158C193.683 681.157 207.96 762.866 234.331 839Z"
                            fill="url(#paint0_linear_444_360)"
                        />
                        <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M434.028 39.5675C391.44 14.3756 341.987 0 289.238 0C129.484 0 0 132.04 0 294.959C0 296.998 -2.18056e-07 298.971 0.0501624 301.01C2.52963 427.226 82.8686 534.089 194.036 573.561C223.833 584.144 255.872 589.924 289.238 589.924C448.97 589.924 578.454 457.811 578.454 294.959C578.454 185.852 520.401 90.5873 434.028 39.5675ZM290.062 471.946C194.201 471.946 116.521 392.672 116.521 294.959C116.521 197.187 194.201 117.972 290.062 117.972C385.879 117.972 463.603 197.187 463.603 294.959C463.603 392.672 385.879 471.946 290.062 471.946Z"
                            fill="url(#paint1_linear_444_360)"
                        />
                    </g>
                    <defs>
                        <linearGradient id="paint0_linear_444_360" x1="155.621" y1="533.983" x2="161.839" y2="866.016" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#ADD2F3" />
                            <stop offset="1" stopColor="white" />
                        </linearGradient>
                        <linearGradient id="paint1_linear_444_360" x1="112.255" y1="520.433" x2="451.13" y2="68.7075" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#ADD2F3" />
                            <stop offset="1" stopColor="white" />
                        </linearGradient>
                    </defs>
                </svg>

                <div className="relative z-10 max-w-md w-full">
                   <Quote className="rotate-180 h-14 w-14 text-blue-200 relative top-10 right-18"/>

                    <h1 className="text-4xl font-normal text-gray-800 mb-1">
                        Get started with,
                    </h1>
                    <h2 className="text-4xl font-normal  mb-4" style={{ color: "#2563eb" }}>
                        Smarter communication
                    </h2>

                    <p className="text-gray-500 text-base mb-6">
                        Connect, collaborate and communicate&nbsp; seamlessly
                        <br />
                        across teams &amp; domains.
                    </p>

                    <div className="space-y-7">

                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-800 text-sm">Enterprise grade reliability</p>
                                <p className="text-gray-400 text-sm mt-0.5">Built for performance, security and scale.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-800 text-sm">Secure and reliable</p>
                                <p className="text-gray-400 text-sm mt-0.5">Your data is protected with top notch security.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="font-semibold text-gray-800 text-sm">24/7 support</p>
                                <p className="text-gray-400 text-sm mt-0.5">Our team is here to help, anytime you need</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div className="flex items-center justify-center px-10 py-10">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 px-6 py-6">

                    <h3 className="text-center text-xl font-bold text-gray-800 mb-1">
                        Sign-up to Paraengage!
                    </h3>
                    <p className="text-center text-sm text-gray-500 mb-4">
                        Your <span className="text-red-500 font-semibold">1</span> stop solution
                        for connection with people across domains
                    </p>

                    <div >
                        <form className="space-y-2.5">
                            <div className="flex items-center border border-gray-200 rounded-lg px-3 py-2.5 bg-white gap-2">
                                <UserRound className="w-4 h-4 text-gray-400" />
                                <input type="text" placeholder="Name" className="flex-1 text-sm text-gray-700 outline-none placeholder-gray-400 bg-transparent" />
                            </div>

                            <div className="flex items-center border border-gray-200 rounded-lg px-3 py-2.5 bg-white gap-2">
                                <Mail className="w-4 h-4 text-gray-400" />
                                <input type="email" placeholder="Email" className="flex-1 text-sm text-gray-700 outline-none placeholder-gray-400 bg-transparent" />
                            </div>

                            <div className="flex items-center border border-gray-200 rounded-lg bg-white overflow-hidden">
                                <div className="flex items-center gap-1 px-3 py-2.5 border-r border-gray-200 bg-white">
                                    <select
                                        value={countryCode}
                                        onChange={(e) => setCountryCode(e.target.value)}
                                        className="text-sm text-gray-700 outline-none bg-transparent appearance-none pr-3 cursor-pointer"
                                    >
                                        <option value="+86">+86</option>
                                        <option value="+1">+1</option>
                                        <option value="+44">+44</option>
                                        <option value="+91">+91</option>
                                        <option value="+61">+61</option>
                                    </select>
                                    <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                                <input type="tel" placeholder="Enter phone no." className="flex-1 px-3 py-2.5 text-sm text-gray-700 outline-none placeholder-gray-400 bg-transparent" />
                            </div>

                            <div className="flex items-center border border-gray-200 rounded-lg px-3 py-2.5 bg-white gap-2">
                                <Building className="w-4 h-4 text-gray-400" />
                                <input type="text" placeholder="Company Name" className="flex-1 text-sm text-gray-700 outline-none placeholder-gray-400 bg-transparent" />
                            </div>

                            <div className="flex items-center border border-gray-200 rounded-lg px-3 py-2.5 bg-white gap-2">
                                <select className="flex-1 text-sm text-gray-400 outline-none bg-transparent appearance-none cursor-pointer">
                                    <option value="" disabled defaultValue="">Select Company&apos;s Location</option>
                                    <option value="us">United States</option>
                                    <option value="uk">United Kingdom</option>
                                    <option value="in">India</option>
                                    <option value="cn">China</option>
                                    <option value="au">Australia</option>
                                </select>
                                <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>

                            <div className="flex items-center border border-gray-200 rounded-lg px-3 py-2.5 bg-white gap-2">
                                <LockKeyhole className="w-4 h-4 text-gray-400" />
                                <input type="password" placeholder="Password" className="flex-1 text-sm text-gray-700 outline-none placeholder-gray-400 bg-transparent" />
                            </div>

                            <div className="flex items-center gap-2">
                                <input
                                    id="terms"
                                    type="checkbox"
                                    checked={agreed}
                                    onChange={(e) => setAgreed(e.target.checked)}
                                    className="w-4 h-4 accent-blue-600 rounded cursor-pointer"
                                />
                                <label htmlFor="terms" className="text-xs text-gray-500 cursor-pointer">
                                    By clicking on sign-Up you are agreeing to 
                                    <a href="#" className="text-blue-500 hover:underline"> Parahits T&amp;C&apos;s</a>
                                </label>
                            </div>

                            <div className="justify-center flex">
                                <button
                                    className="px-9  py-3 rounded-lg text-white font-semibold text-sm transition-opacity hover:opacity-90"
                                    style={{ backgroundColor: "#2563eb" }}
                                >
                                    Sign-Up
                                </button>
                            </div>
                        </form>

                        <div className="flex items-center gap-3 my-3">
                            <div className="flex-1 h-px bg-gray-200" />
                            <span className="text-xs text-gray-400">OR</span>
                            <div className="flex-1 h-px bg-gray-200" />
                        </div>

                        <p className="text-center text-sm text-gray-500">Sign-Up With</p>
                        <div className="flex justify-center gap-5 mt-1">

                            <button className="w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
                                <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
                                    <circle cx="20" cy="20" r="20" fill="#1877F2" />
                                    <path d="M22 20h3l.5-3.5H22v-2c0-1 .5-1.5 1.5-1.5H26V9.5S24.5 9 23 9c-3 0-5 1.8-5 5v2.5h-3V20h3v10h4V20z" fill="white" />
                                </svg>
                            </button>

                            <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:opacity-80 transition-opacity bg-white">
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                </svg>
                            </button>

                            <button className="w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
                                <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
                                    <circle cx="20" cy="20" r="20" fill="#000" />
                                    <path d="M26.5 21.4c0-3.1 2.5-4.6 2.6-4.7-1.4-2.1-3.6-2.3-4.4-2.4-1.9-.2-3.6 1.1-4.5 1.1-.9 0-2.4-1.1-3.9-1.1-2 0-3.9 1.2-4.9 3-2.1 3.6-.5 9 1.5 12 1 1.4 2.2 3 3.8 3 1.5-.1 2.1-1 3.9-1 1.8 0 2.3 1 3.9 1 1.6 0 2.7-1.5 3.7-2.9.7-1 1.3-2.1 1.6-3.3-3-.1-4.3-2.7-4.3-4.7zm-4-8.7c.8-1 1.4-2.4 1.2-3.7-1.2.1-2.6.8-3.4 1.8-.8.9-1.4 2.3-1.2 3.6 1.3.1 2.6-.6 3.4-1.7z" fill="white" />
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-sm text-gray-500 mt-2">
                            Already have an account?
                            <a href="#" className="text-blue-500 font-medium hover:underline">Login</a>
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
}