import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200 mt-auto">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center md:flex-row flex-col">
                    <div className="mb-4 md:mb-0">
                        <Link to="/" className="text-2xl font-bold text-primary-600">
                            JobConnect
                        </Link>
                        <p className="mt-2 text-sm text-gray-500">
                            Connecting talent with opportunity.
                        </p>
                    </div>
                    <div className="flex space-x-6">
                        <a href="#" className="text-gray-400 hover:text-gray-500">
                            <span className="sr-only">Facebook</span>
                            {/* Placeholder for icon */}
                            Terms
                        </a>
                        <a href="#" className="text-gray-400 hover:text-gray-500">
                            <span className="sr-only">Twitter</span>
                            Privacy
                        </a>
                        <a href="#" className="text-gray-400 hover:text-gray-500">
                            <span className="sr-only">GitHub</span>
                            Contact
                        </a>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-200 pt-8 text-center">
                    <p className="text-base text-gray-400">
                        &copy; {new Date().getFullYear()} JobConnect. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
