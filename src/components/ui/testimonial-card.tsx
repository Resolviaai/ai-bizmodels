import { cn } from "@/lib/utils"
import { Avatar, AvatarImage } from "@/components/ui/avatar"

export interface TestimonialAuthor {
    name: string
    handle: string
    avatar: string
}

export interface TestimonialCardProps {
    author: TestimonialAuthor
    text: string
    href?: string
    className?: string
}

export function TestimonialCard({
    author,
    text,
    href,
    className
}: TestimonialCardProps) {
    const Card = href ? 'a' : 'div'

    return (
        <Card
            {...(href ? { href } : {})}
            className={cn(
                "flex flex-col rounded-lg border-t",
                "bg-gradient-to-b from-muted/50 to-muted/10 dark:from-white/5 dark:to-transparent",
                "p-4 text-start sm:p-6",
                "hover:from-muted/60 hover:to-muted/20 dark:hover:from-white/10 dark:hover:to-white/5",
                "max-w-[320px] sm:max-w-[320px]",
                "transition-colors duration-300",
                "border-neutral-200 dark:border-white/10",
                className
            )}
        >
            <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12 border border-neutral-200 dark:border-white/10">
                    <AvatarImage src={author.avatar} alt={author.name} />
                </Avatar>
                <div className="flex flex-col items-start">
                    <h3 className="text-md font-semibold leading-none text-neutral-900 dark:text-white">
                        {author.name}
                    </h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        {author.handle}
                    </p>
                </div>
            </div>
            <p className="sm:text-md mt-4 text-sm text-neutral-700 dark:text-neutral-300">
                {text}
            </p>
        </Card>
    )
}
