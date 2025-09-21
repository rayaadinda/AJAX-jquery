import { useTrendingMovies } from "../hooks/useMovies"

function MovieCard() {
	const { data, error, isLoading } = useTrendingMovies()

	if (isLoading) return <div>Loading...</div>
	if (error) return <div>Error: {error.message}</div>

	const movies = data?.results?.slice(0, 8) || []

	return (
		<div>
			<div className="overflow-hidden">
				<div className="flex gap-6 pb-4" style={{ width: "max-content" }}>
					{movies.map((movie) => (
						<div key={movie.id} className="card w-40 rounded-lg">
							<figure>
								<img
									src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
									alt={movie.title}
									className="w-full h-full object-center object-cover rounded-lg"
								/>
							</figure>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default MovieCard
