import "./App.css"
import AnotherPage from "./pages/AnotherPage"
import HomePage from "./pages/HomePage"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

const queryClient = new QueryClient()

function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<HomePage />
			<AnotherPage />
		</QueryClientProvider>
	)
}

export default App
