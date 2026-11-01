import { TypeIcon, Github, Twitter } from "lucide-react"
import { Link } from "@tanstack/react-router"

export default function Footer() {
    return (
        <>
            <footer className="border-t hm-border hm-surface pt-12 pb-8">
                <div className="hm-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <TypeIcon className="w-8 h-8 text-primary" />
                            <div>
                                <p className="font-bold text-lg hm-text">Typing Practice</p>
                                <p className="text-sm hm-text-muted">Improve your typing speed and accuracy</p>
                            </div>
                        </div>
                    </div>

                    {/* Practice Links */}
                    <div className="space-y-4">
                        <h6 className="text-sm font-semibold hm-text uppercase tracking-wider">Practice</h6>
                        <div className="flex flex-col gap-2">
                            <Link to="/" className="text-sm hm-text-muted hover:hm-text transition-colors">Home</Link>
                            <Link to="/practice" search={{ topic: 'physics', eclipsedTime: 60 }} className="text-sm hm-text-muted hover:hm-text transition-colors">Practice</Link>
                            <Link to="/lessons" className="text-sm hm-text-muted hover:hm-text transition-colors">Typing Lessons</Link>
                            <Link to="/code" className="text-sm hm-text-muted hover:hm-text transition-colors">Code Practice</Link>
                            <Link to="/custom-text" className="text-sm hm-text-muted hover:hm-text transition-colors">Custom Text</Link>
                        </div>
                    </div>

                    {/* Resources Links */}
                    <div className="space-y-4">
                        <h6 className="text-sm font-semibold hm-text uppercase tracking-wider">Resources</h6>
                        <div className="flex flex-col gap-2">
                            <Link to="/guide" className="text-sm hm-text-muted hover:hm-text transition-colors">Typing Guide</Link>
                            <Link to="/stats" className="text-sm hm-text-muted hover:hm-text transition-colors">Statistics</Link>
                            <Link to="/saved-text" className="text-sm hm-text-muted hover:hm-text transition-colors">Saved Texts</Link>
                            <Link to="/about" className="text-sm hm-text-muted hover:hm-text transition-colors">About</Link>
                        </div>
                    </div>

                    {/* Legal & Connect Links */}
                    <div className="space-y-4">
                        <div className="space-y-4">
                            <div>
                                <h6 className="text-sm font-semibold hm-text uppercase tracking-wider">Legal</h6>
                                <div className="flex flex-col gap-2">
                                    <Link to="/privacy" className="text-sm hm-text-muted hover:hm-text transition-colors">Privacy Policy</Link>
                                    <Link to="/terms" className="text-sm hm-text-muted hover:hm-text transition-colors">Terms of Service</Link>
                                </div>
                            </div>
                            <div>
                                <h6 className="text-sm font-semibold hm-text uppercase tracking-wider">Connect</h6>
                                <div className="flex flex-col gap-2">
                                    <a 
                                        href="https://github.com" 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="text-sm hm-text-muted hover:hm-text transition-colors flex items-center gap-2"
                                    >
                                        <Github className="w-4 h-4" />
                                        GitHub
                                    </a>
                                    <a 
                                        href="https://twitter.com" 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="text-sm hm-text-muted hover:hm-text transition-colors flex items-center gap-2"
                                    >
                                        <Twitter className="w-4 h-4" />
                                        Twitter
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>

            <footer className="border-t hm-border hm-surface py-4">
                <div className="hm-container flex items-center justify-between text-xs hm-text-muted">
                    <p>Copyright © {new Date().getFullYear()} Typing Practice</p>
                </div>
            </footer>
        </>
    )
}
