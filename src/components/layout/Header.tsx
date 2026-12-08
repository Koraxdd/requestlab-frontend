export default function Header() {
    return (
        <header className="flex h-15 shrink-0 items-center justify-between gap-3 border-b border-[#2d303a] px-4 lg:px-6">
            <div className="flex items-center gap-2 text-sm text-[#969fb0]">
                <span>Personal workspace</span>
                <span className="text-[#646e80]">/</span>
                <span className="text-[#d4dae6]">Collection</span>
            </div>
        </header>
    )
}
