import { dashboard, login, register } from '@/routes';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome(){
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>

            <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4">
                {/* Navigation */}
                <nav className="fixed top-0 right-0 p-6">
                    <div className="flex items-center space-x-4">
                        {auth.user ? (
                            <Link
                                href={dashboard()}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={login()}
                                    className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href={register()}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </nav>

                {/* Main Content */}
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-5xl font-bold text-gray-900 mb-4">
                        Welcome to Laravel
                    </h1>

                    <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                        A powerful PHP framework for building modern web applications.
                    </p>

                    {!auth.user && (
                        <div className="flex justify-center space-x-4 mb-12">
                            <Link
                                href={register()}
                                className="px-8 py-3 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md"
                            >
                                Get Started
                            </Link>
                            <Link
                                href={login()}
                                className="px-8 py-3 bg-white text-blue-600 text-lg font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors shadow-md"
                            >
                                Sign In
                            </Link>
                        </div>
                    )}

                    {auth.user && (
                        <div className="mb-12">
                            <p className="text-lg text-gray-700 mb-4">
                                Welcome back, <span className="font-semibold">{auth.user.name}</span>!
                            </p>
                            <Link
                                href={dashboard()}
                                className="px-8 py-3 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md"
                            >
                                Go to Dashboard
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
