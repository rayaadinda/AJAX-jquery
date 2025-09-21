import { ChevronRight } from "lucide-react"
import Navbar from "../components/Navbar"
import MovieCard from "../components/MovieCard"

function HomePage() {
	return (
		<div className="relative min-h-screen">
			<div
				className="absolute inset-0 bg-cover bg-center bg-no-repeat"
				style={{
					backgroundImage:
						"url('https://images8.alphacoders.com/135/1354384.png')",
				}}
			>
				<div className="absolute inset-0 bg-opacity-40"></div>
				<div className="absolute inset-0 bg-gradient-to-t from-10% from-white via-white/30 to-transparent"></div>
			</div>

			<div className="relative z-10">
				<Navbar />

				<div className="hero min-h-screen p-4">
					<div className="flex flex-col w-full h-full p-4">
						<div className="h-full text-white content-center">
							<article className="max-w-lg text-wrap ">
								<h1 className="text-xl sm:text-4xl font-medium">
									Frieren: Beyond Journey's End
								</h1>
								<p className="max-w-xs font-light mt-4 mb-4 text-sm sm:text-base">
									Elf mage Frieren and her fellow adventurers have defeated the
									Demon King and brought peace to the land.
								</p>
							</article>

							<div className="flex gap-4">
								<button
									className="btn btn-soft rounded-2xl"
									onClick={() =>
										window.open(
											"https://www.netflix.com/title/81726714",
											"_blank"
										)
									}
								>
									Watch Now
								</button>
								<button className="btn rounded-2xl text-white font-light border-none bg-white/10 backdrop-blur-[2px] border boder-white/10 before:content-[' '] before:absolute before:insert-0 before:border before:border-white/20">
									Details{" "}
									<a href="">
										<ChevronRight />
									</a>
								</button>
							</div>
						</div>
						<div className="">
							<h2 className=" text-white text-2xl font-medium mb-2">
								Trending Movies
							</h2>
							<MovieCard />
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default HomePage
