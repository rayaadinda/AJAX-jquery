import { Bell, Search, Menu, X } from "lucide-react"
import { useState } from "react"

function Navbar() {
	const [isDrawerOpen, setIsDrawerOpen] = useState(false)

	const toggleDrawer = () => {
		setIsDrawerOpen(!isDrawerOpen)
	}

	return (
		<>
			{/* Desktop Navbar */}
			<div className="navbar absolute top-0 left-0 right-0 z-50 bg-transparent">
				<div className="flex-1">
					<ul className="menu menu-horizontal px-1 hidden lg:flex">
						<li>
							<a className="btn btn-ghost text-xl text-white">daisyUI</a>
						</li>
						<li>
							<a href="/" className="text-white hover:text-gray-300">
								Home
							</a>
						</li>
						<li>
							<a href="/movies" className="text-white hover:text-gray-300">
								Movies
							</a>
						</li>
						<li>
							<a href="/series" className="text-white hover:text-gray-300">
								Series
							</a>
						</li>
						<li>
							<a href="/kids" className="text-white hover:text-gray-300">
								Kids
							</a>
						</li>
					</ul>
				</div>
				<div className="flex-none">
					<ul className="menu menu-horizontal px-1">
						<li className="hidden sm:block">
							<a href="" className="text-white hover:text-gray-300">
								<Search />
							</a>
						</li>
						<li className="hidden sm:block">
							<a href="" className="text-white hover:text-gray-300">
								<Bell />
							</a>
						</li>
						<div className="avatar hidden sm:block">
							<div className="w-8 ml-2 rounded-full">
								<img src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp" />
							</div>
						</div>
						<li className="lg:hidden">
							<button
								onClick={toggleDrawer}
								className="text-white hover:text-gray-300"
							>
								<Menu />
							</button>
						</li>
					</ul>
				</div>
			</div>

			<div className={`drawer ${isDrawerOpen ? "drawer-open" : ""} lg:hidden`}>
				<input
					id="mobile-drawer"
					type="checkbox"
					className="drawer-toggle"
					checked={isDrawerOpen}
					onChange={toggleDrawer}
				/>
				<div className="drawer-content">{/* Page content here */}</div>
				<div className="drawer-side z-50">
					<label htmlFor="mobile-drawer" className="drawer-overlay"></label>
					<aside className="min-h-full w-105 bg-base-200 text-base-content">
						<div className="flex items-center justify-between p-4 b">
							<span className="text-xl font-bold">Menu</span>
							<button onClick={toggleDrawer} className="btn btn-ghost btn-sm">
								<X />
							</button>
						</div>

						{/* Navigation menu */}
						<ul className="menu p-4 space-y-2">
							<li>
								<a href="/" className="text-lg">
									Home
								</a>
							</li>
							<li>
								<a href="/movies" className="text-lg">
									Movies
								</a>
							</li>
							<li>
								<a href="/series" className="text-lg">
									Series
								</a>
							</li>
							<li>
								<a href="/kids" className="text-lg">
									Kids
								</a>
							</li>
						</ul>

						{/* User section */}
						<div className="border-t mt-4 pt-4 px-4">
							<div className="flex items-center space-x-3 mb-4">
								<div className="avatar">
									<div className="w-10 rounded-full">
										<img src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp" />
									</div>
								</div>
								<span className="font-medium">User Profile</span>
							</div>

							<ul className="menu p-0 space-y-2">
								<li>
									<a href="" className="flex items-center space-x-2">
										<Search size={18} />
										<span>Search</span>
									</a>
								</li>
								<li>
									<a href="" className="flex items-center space-x-2">
										<Bell size={18} />
										<span>Notifications</span>
									</a>
								</li>
							</ul>
						</div>
					</aside>
				</div>
			</div>
		</>
	)
}

export default Navbar
