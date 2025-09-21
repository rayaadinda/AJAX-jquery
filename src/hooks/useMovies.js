import { useQuery } from "@tanstack/react-query"

const API_KEY = import.meta.env.VITE_API_KEY
const BASE_URL = "https://api.themoviedb.org/3"

export const fetchMovies = async (endpoint, params = {}) => {
	// Use Bearer token for all endpoints since your API_KEY is a JWT token
	const authHeaders = {
		Authorization: `Bearer ${API_KEY}`,
		"Content-Type": "application/json",
	}

	let url = `${BASE_URL}${endpoint}`

	if (endpoint !== "/trending/movie/week") {
		url += `?language=en-US&page=1`

		// Handle different filter parameters based on the TMDB API
		if (params.genreId) {
			url += `&with_genres=${params.genreId}`
		}
		if (params.sortBy) {
			url += `&sort_by=${params.sortBy}`
		}
		if (params.releaseYear) {
			url += `&primary_release_year=${params.releaseYear}`
		}
		if (params.minRating) {
			url += `&vote_average.gte=${params.minRating}`
		}
		if (params.withCompanies) {
			url += `&with_companies=${params.withCompanies}`
		}
		// Add more filters as needed based on TMDB discover API
	} else {
		url += "?language=en-US"
	}

	const response = await fetch(url, {
		headers: authHeaders,
	})

	if (!response.ok) {
		throw new Error(`HTTP error! status: ${response.status}`)
	}

	const data = await response.json()
	return data
}

export const useMovies = (queryKey, endpoint, params = {}) => {
	return useQuery({
		queryKey,
		queryFn: () => fetchMovies(endpoint, params),
	})
}

export const useTrendingMovies = () => {
	return useMovies(["trending-movies"], "/trending/movie/week")
}

export const useMoviesByCategory = (category, filters = {}) => {
	// Use discover endpoint for filtering instead of category-specific endpoints
	const endpoint = "/discover/movie"

	return useMovies(["movies", category, filters], endpoint, filters)
}

// Additional specialized hooks for common use cases
export const useMoviesByGenre = (genreId) => {
	return useMoviesByCategory("genre", { genreId })
}

export const usePopularMovies = () => {
	return useMoviesByCategory("popular", { sortBy: "popularity.desc" })
}

export const useTopRatedMovies = () => {
	return useMoviesByCategory("top-rated", { sortBy: "vote_average.desc" })
}
