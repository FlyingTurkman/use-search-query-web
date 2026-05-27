'use client'

import Link from "next/link"
import { buttonVariants } from "../ui/button"
import { FaGithub, FaNpm } from "react-icons/fa6"
import { Label } from "../ui/label"














export default function MainMenu() {

    return (
        <div
        className=" flex flex-row bg-primary text-primary-foreground items-center sticky top-0 left-0 px-4 py-2 w-full border-b border-b-border z-50"
        >
            <Link
            href={'/'}
            className={buttonVariants({ variant: 'outline', size: 'lg' })}
            >
                Use Search Query
            </Link>
            <Link
            href={"https://github.com/FlyingTurkman/use-search-query"}
            target="_blank"
            className={buttonVariants({ variant: 'outline', size: 'xs' })}
            >
                <FaGithub/> Github
            </Link>
            <Link
            href={"https://www.npmjs.com/package/use-search-query"}
            target="_blank"
            className={buttonVariants({ variant: 'outline', size: 'xs' })}
            >
                <FaNpm/> NPM
            </Link>
            <Label
            className="ml-auto"
            >
                Developed by <Link href={"https://github.com/FlyingTurkman"} className={buttonVariants({ variant: 'secondary' })}><FaGithub/> FlyingTurkman</Link>
            </Label>
        </div>
    )
}