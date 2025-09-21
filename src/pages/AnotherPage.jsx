import { useState } from "react"
import { useMoviesByCategory } from "../hooks/useMovies"

function AnotherPage() {
	const [selectedCategory, setSelectedCategory] = useState("popular")

	const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500"

	const categories = [
		{ name: "All Popular", value: "popular", endpoint: "/movie/popular" },
		{
			name: "Action",
			value: "action",
			endpoint: "/discover/movie",
			genreId: 28,
		},
		{
			name: "Animation",
			value: "animation",
			endpoint: "/discover/movie",
			genreId: 16,
		},
		{
			name: "Adventure",
			value: "adventure",
			endpoint: "/discover/movie",
			genreId: 12,
		},
		{
			name: "Horror",
			value: "horror",
			endpoint: "/discover/movie",
			genreId: 27,
		},
		{
			name: "Documentary",
			value: "documentary",
			endpoint: "/discover/movie",
			genreId: 99,
		},
		{
			name: "Romance",
			value: "romance",
			endpoint: "/discover/movie",
			genreId: 10749,
		},
		{
			name: "Kids",
			value: "kids",
			endpoint: "/discover/movie",
			genreId: 10751,
		},
		{
			name: "Comedy",
			value: "comedy",
			endpoint: "/discover/movie",
			genreId: 35,
		},
	]

	const categoryConfig = categories.find(
		(cat) => cat.value === selectedCategory
	)
	const { data, error, isLoading } = useMoviesByCategory(
		selectedCategory,
		categoryConfig
	)

	const movies = data?.results || []

	const handleCategoryChange = (categoryValue) => {
		setSelectedCategory(categoryValue)
	}

	return (
		<div className="h-screen w-full bg-white text-black">
			<nav className="bg-white px-8 py-4">
				<div className="flex items-center space-x-8 overflow-x-auto">
					{categories.map((category) => (
						<button
							key={category.value}
							onClick={() => handleCategoryChange(category.value)}
							className={`px-4 py-2 rounded-full whitespace-nowrap font-medium transition-colors ${
								selectedCategory === category.value
									? "bg-black text-white"
									: "text-gray-600 hover:text-black hover:bg-gray-100"
							}`}
						>
							{category.name}
						</button>
					))}
				</div>
			</nav>

			<div className="p-8">
				<h1 className="text-2xl font-medium mb-6">
					{categories.find((cat) => cat.value === selectedCategory)?.name ||
						"Movies"}
				</h1>

				{/* Loading state */}
				{isLoading && (
					<div className="flex justify-center items-center h-64">
						<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
					</div>
				)}

				{/* Error state */}
				{error && (
					<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
						Error loading movies: {error.message}
					</div>
				)}

				{/* Movies grid */}
				{!isLoading && !error && (
					<div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
						{movies.map((movie) => (
							<div
								key={movie.id}
								className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
							>
								<img
									src={
										movie.poster_path
											? `${IMAGE_BASE_URL}${movie.poster_path}`
											: "/placeholder-movie.jpg"
									}
									alt={movie.title}
									className="w-full h-64 object-cover"
								/>
								<div className="p-3">
									<h3 className="font-semibold text-sm mb-1 line-clamp-2">
										{movie.title}
									</h3>
									<p className="text-gray-600 text-xs">
										{movie.release_date
											? new Date(movie.release_date).getFullYear()
											: "N/A"}
									</p>
									<div className="flex items-center mt-2">
										<span className="text-yellow-500 text-sm">⭐</span>
										<span className="text-gray-600 text-xs ml-1">
											{movie.vote_average
												? movie.vote_average.toFixed(1)
												: "N/A"}
										</span>
									</div>
								</div>
							</div>
						))}
					</div>
				)}

				{/* No movies found */}
				{!isLoading && !error && movies.length === 0 && (
					<div className="text-center text-gray-500 mt-8">
						No movies found for this category.
					</div>
				)}
			</div>
		</div>
	)
}

export default AnotherPage
