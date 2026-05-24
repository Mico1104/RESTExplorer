import type { Route } from "./+types/home";
import { Link } from "react-router";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "RESTExplorer" },
    { name: "Check out country data", content: "Welcome to RESTExplorer!" },
  ];
}

export default function Home() {
  return (
    <div className="px-2 py-32 bg-background md:px-0">
      <div className="container items-center max-w-6xl mx-auto xl:px-5">
        <div className="flex flex-wrap items-center sm:-mx-3">
          <div className="w-full md:w-1/2 md:px-3">
            <div className="space-y-6 sm:max-w-md lg:max-w-lg">
              <h1 className="text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl">
                <span className="block xl:inline">Explore Countries with</span>
                <span className="block text-indigo-600 xl:inline">
                  {" "}
                  Real - Time Data
                </span>
              </h1>
              <p className="mx-auto text-base text-text-muted sm:max-w-md lg:text-xl">
                {" "}
                Discover details about every country around the world – from
                capitals to regions!
              </p>
              <div className="flex flex-col md:justify-start md:items-center sm:flex-row sm:space-x-4 ">
                <Link
                  to="/countries"
                  className="flex items-center justify-center px-6 py-3 text-lg text-white bg-indigo-600 rounded-md hover:bg-indigo-700 hover:shadow-lg transition mb-2"
                >
                  Explore now
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 ml-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>

                <Link
                  to="/about"
                  className="flex items-center mb-2 justify-center px-6 py-3 text-text-muted bg-surface border border-border rounded-md hover:bg-background hover:text-text-primary"
                >
                  Learn more
                </Link>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <div className="overflow-hidden rounded-md shadow-xl">
              <img
                src="country.jpg"
                alt="Explore countries"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
