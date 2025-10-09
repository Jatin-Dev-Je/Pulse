import Image from "next/image";

import { Button } from "@/components/ui/button";

export function HeroSection() {
	return (
		<section className="relative flex h-screen w-full flex-col overflow-hidden bg-gradient-to-b from-[#4A3B77] to-[#2D1B55] text-white">
			{/* Animated Background Elements */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				<div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
				<div className="absolute -bottom-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
				<div className="absolute top-1/2 left-1/4 w-4 h-4 bg-blue-400/30 rounded-full animate-bounce delay-500"></div>
				<div className="absolute top-1/3 right-1/4 w-3 h-3 bg-purple-400/30 rounded-full animate-bounce delay-700"></div>
				<div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-yellow-400/40 rounded-full animate-ping delay-300"></div>
			</div>

			{/* Header */}
			<header className="absolute top-0 left-0 z-10 flex w-full items-center justify-between p-4 md:p-6 animate-fade-in">
				<div className="flex items-center gap-2 text-lg md:text-xl font-bold">
					<span className="text-yellow-400 animate-pulse">⚡</span> Pulse
				</div>
				<div className="flex gap-2 md:gap-4">
					<Button className="rounded-lg border border-white/30 bg-transparent px-3 py-2 text-sm md:px-4 md:py-2 md:text-base text-white transition-all duration-300 hover:bg-white/10 hover:scale-105">
						Continue as Guest
					</Button>
					<Button className="rounded-lg bg-blue-500 px-3 py-2 text-sm md:px-4 md:py-2 md:text-base transition-all duration-300 hover:bg-blue-600 hover:scale-105">
						Get Started
					</Button>
				</div>
			</header>

			{/* Main Content */}
			<div className="flex flex-1 flex-col items-center justify-center px-4 md:px-8 lg:px-16 pt-12 md:pt-16 pb-20">
				<div className="max-w-2xl mx-auto text-center mb-3 md:mb-4 animate-slide-up">
					<h1 className="mb-2 md:mb-3 text-2xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight animate-fade-in-up delay-200">
						Learn. Revise.{" "}
						<span className="text-blue-400 animate-pulse">Evolve.</span>
					</h1>
					<p className="mb-3 md:mb-4 text-xs md:text-sm lg:text-base text-gray-300 max-w-lg mx-auto leading-relaxed animate-fade-in-up delay-400">
						Pulse helps you revise smarter from your coursebooks using AI.<br />
						Unlock your full potential and master any subject with ease.
					</p>
					<div className="flex flex-col sm:flex-row justify-center gap-2 animate-fade-in-up delay-600">
						<Button className="rounded-lg bg-blue-500 px-3 py-2 md:px-4 md:py-2 text-xs md:text-sm font-medium transition-all duration-300 hover:bg-blue-600 hover:scale-105 hover:shadow-lg shadow-blue-500/25">
							Get Started for Free
						</Button>
						<Button className="rounded-lg border border-white/30 bg-transparent px-3 py-2 md:px-4 md:py-2 text-xs md:text-sm font-medium text-white transition-all duration-300 hover:bg-white/10 hover:scale-105">
							Continue as Guest
						</Button>
					</div>
				</div>

				{/* Hero Illustration */}
				<div className="w-full max-w-xs md:max-w-md lg:max-w-lg animate-float delay-800">
					<div className="relative w-full aspect-[4/3]">
						<Image
							src="/hero-illustration.svg"
							alt="Student learning with Pulse AI"
							fill
							className="object-contain rounded-2xl transition-transform duration-500 hover:scale-105"
							priority
						/>
					</div>
				</div>
			</div>

			{/* Footer */}
			<footer className="w-full py-4 md:py-5 text-center text-sm md:text-base text-gray-300 bg-black/10 backdrop-blur-sm animate-fade-in delay-1000">
				Built with <span className="text-red-400 animate-pulse">❤️</span> by Pulse AI.
			</footer>
		</section>
	);
}
