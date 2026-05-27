'use client'

import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";














export default function Pre({children, className, ...props}: HTMLAttributes<HTMLPreElement>) {

    return (
        <pre
        className={cn(className, 'border- border-border bg-secondary text-secondary-foreground p-2')}
        {...props}
        >
            {children}
        </pre>
    )
}