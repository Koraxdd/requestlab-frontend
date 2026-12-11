import { ArrowRight, BookOpen } from "lucide-react"

export default function Footer() {
    return (
        <footer className="fixed bottom-0 left-0 right-0 flex h-7 shrink-0 items-center justify-between border-t border-[#303540] bg-[#1c2028] px-4 text-[11px] text-[#929eb1]">
            <div className="flex items-center gap-2">
                <div className="size-1.5 rounded-full bg-[#70c89e]" />
                <span>All systems operational</span>
                <span className="mx-2 text-[#4d586b]">|</span>
                <span>Beta</span>
            </div>
            <div className="flex items-center gap-5">
                <button className="cursor-pointer flex items-center gap-1.5 transition-opacity hover:opacity-80">
                    <BookOpen className="size-3" />
                    Documentation
                    <ArrowRight className="size-3" />
                </button>
                <span>v1.0.0</span>
            </div>
        </footer>
    )
}
