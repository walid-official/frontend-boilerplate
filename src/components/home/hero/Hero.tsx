'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { BookOpen, Award, ClipboardCheck } from 'lucide-react';

export const Hero = () => {
    return (
        <div className="relative w-full overflow-hidden">
            {/* Main Banner Section */}
            <div className=" max-w-7xl mx-auto flex flex-col lg:flex-row">
                {/* Left Side - Text and CTA */}
                <div className=" flex flex-col justify-center bg-gradient-to-r from-purple-100 via-purple-50 to-white px-6 py-16 lg:px-12 lg:py-24">
                    {/* Decorative Icons */}

                    {/* Headline */}
                    <div className="">
                        <h1 className="text-4xl font-bold leading-tight text-slate-800 md:text-5xl lg:text-6xl">
                            All the{' '}
                            <span className="text-teal-500">Skills</span>
                            <br />
                            You Need in
                            <br />
                            One Place
                        </h1>
                    </div>

                    {/* CTA Button */}
                    <div className=" mb-4">
                        <Button
                            size="lg"
                            className="bg-teal-500 px-8 py-6 text-lg font-semibold text-white hover:bg-teal-600"
                        >
                            Start Learning Now
                        </Button>
                    </div>

                    {/* Disclaimer */}
                    <p className=" text-sm text-gray-600">
                        No credit card required. By clicking &apos;Start a Free Trial&apos;.
                    </p>
                </div>

                {/* Right Side - Student Image */}
                <div className=" flex flex-1 items-center justify-center bg-gradient-to-r from-white via-pink-50 to-pink-100 px-6 py-16 lg:px-12 lg:py-24">
                 
                 

                    {/* Student Image */}
                    <div className="">
                        <Image
                            src="/hero.png"
                            alt="Student with books and laptop"
                            width={500}
                            height={600}
                            className="h-auto w-full"
                            priority
                        />
                    </div>
                </div>
            </div>

            {/* Bottom Features Section */}
            <div className="relative bg-teal-500 px-6 py-12 lg:px-12 lg:py-16">
                {/* Diagonal Stripe Pattern */}
                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)'
                }}></div>

                <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
                    {/* Feature 1: Top Instructors */}
                    <div className="flex flex-col items-center text-center text-white">
                        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white">
                            <BookOpen className="h-10 w-10 text-teal-500" />
                        </div>
                        <h3 className="mb-2 text-xl font-bold">Top Instructors</h3>
                        <p className="text-sm opacity-90">From world top universities</p>
                    </div>

                    {/* Feature 2: Online Certification */}
                    <div className="flex flex-col items-center text-center text-white">
                        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white">
                            <Award className="h-10 w-10 text-teal-500" />
                        </div>
                        <h3 className="mb-2 text-xl font-bold">Online Certification</h3>
                        <p className="text-sm opacity-90">From industry recognized</p>
                    </div>

                    {/* Feature 3: Lifetime Access */}
                    <div className="flex flex-col items-center text-center text-white">
                        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white">
                            <ClipboardCheck className="h-10 w-10 text-teal-500" />
                        </div>
                        <h3 className="mb-2 text-xl font-bold">Lifetime Access</h3>
                        <p className="text-sm opacity-90">For first track goals</p>
                    </div>
                </div>
            </div>
        </div>
    );
};