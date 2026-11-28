import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Footer() {
    return (
        <footer className="mt-auto bg-primary text-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-6 py-10 text-center md:flex-row md:items-center md:justify-between md:gap-10 md:py-12 md:text-left">
                    <div className="max-w-2xl">
                        <h2 className="text-balance font-serif text-2xl font-semibold leading-snug tracking-tight lg:text-3xl">
                            Sẵn sàng khám phá phong cách của bạn?
                        </h2>
                        <p className="mt-3 text-pretty text-base leading-relaxed text-white/80">
                            Tham gia cộng đồng của hàng ngàn khách hàng hài lòng và tìm kiếm chiếc quần áo yêu thích của bạn hôm nay
                        </p>
                    </div>

                    <Button
                        asChild
                        className="group h-12 w-full shrink-0 gap-3 self-center rounded-lg bg-white px-6 text-base font-semibold text-primary shadow-sm transition-colors hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-primary sm:w-auto"
                    >
                        <Link href="/user/shop">
                            Bắt đầu mua sắm
                            <ChevronRight
                                className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                                aria-hidden="true"
                            />
                        </Link>
                    </Button>
                </div>

                <div className="flex flex-col items-center justify-between gap-3 border-t border-white/20 py-5 text-center sm:flex-row sm:text-left">
                    <Link
                        href="/user/home"
                        className="rounded-sm font-serif text-base font-semibold tracking-[0.2em] transition-colors hover:text-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        ELEGANCE
                    </Link>
                    <p className="text-sm leading-relaxed text-white/75">
                        Cảm ơn quý khách. Hẹn gặp lại lần sau.
                    </p>
                </div>
            </div>
        </footer>
    )
}
