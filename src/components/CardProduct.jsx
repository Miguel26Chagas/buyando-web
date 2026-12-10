import { useState, useEffect, useRef } from "react"
import { Store, ShoppingCart} from 'lucide-react'

const ProductPhotoCarousel = ({ photos, productName }) => {
    const [activeIndex, setActiveIndex] = useState(0)
    const dragStartRef = useRef(null)

    const handleScroll = (event) => {
        const { scrollLeft, clientWidth } = event.currentTarget
        if (!clientWidth) return
        setActiveIndex(Math.round(scrollLeft / clientWidth))
    }

    const handlePointerDown = (event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return
        event.currentTarget.style.scrollBehavior = "auto"
        dragStartRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            scrollLeft: event.currentTarget.scrollLeft,
        }
        event.currentTarget.setPointerCapture(event.pointerId)
    }

    const handlePointerMove = (event) => {
        const dragStart = dragStartRef.current
        if (!dragStart || dragStart.pointerId !== event.pointerId) return
        event.currentTarget.scrollLeft =
            dragStart.scrollLeft - (event.clientX - dragStart.startX)
    }

    const handlePointerUp = (event) => {
        const wasDragging = dragStartRef.current !== null
        dragStartRef.current = null
        if (!wasDragging || !event.currentTarget.clientWidth) return

        const element = event.currentTarget
        const nextPosition =
            Math.round(element.scrollLeft / element.clientWidth) * element.clientWidth
        element.style.scrollBehavior = "smooth"
        element.scrollTo({ left: nextPosition, behavior: "smooth" })
    }

    if (photos.length === 0) {
        return <div className="aspect-square w-full bg-gray-100" />
    }

    return (
        <div className="w-full overflow-hidden">
            <div
                onScroll={handleScroll}
                onPointerDown={photos.length > 1 ? handlePointerDown : undefined}
                onPointerMove={photos.length > 1 ? handlePointerMove : undefined}
                onPointerUp={photos.length > 1 ? handlePointerUp : undefined}
                onPointerCancel={photos.length > 1 ? handlePointerUp : undefined}
                className={`flex aspect-square w-full ${
                    photos.length > 1
                        ? "touch-pan-y cursor-grab snap-x snap-mandatory overflow-x-auto scroll-smooth active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        : "overflow-hidden"
                }`}
            >
                {photos.map((photo, index) => (
                    <img
                        key={`${photo.photo_url}-${index}`}
                        src={photo.photo_url}
                        alt={`${productName} - foto ${index + 1}`}
                        draggable="false"
                        className="h-full w-full shrink-0 snap-center object-cover select-none"
                    />
                ))}
            </div>
            {photos.length > 1 && (
                <div
                    className="flex w-full justify-center gap-1.5 py-2"
                    role="img"
                    aria-label={`Foto ${activeIndex + 1} de ${photos.length}`}
                >
                    {photos.map((photo, index) => (
                        <span
                            key={`${photo.photo_url}-indicator-${index}`}
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ease-in-out ${
                                index === activeIndex ? "scale-110 bg-black" : "bg-gray-300"
                            }`}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export const CardProduct = () => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const controller = new AbortController();
        let urlLocal = 'http://localhost:8000' 

        const get_data = async () => {
            try {
                setLoading(true)
                const response = await fetch(`${urlLocal}/product/all`, {
                    signal: controller.signal
                })

                if (!response.ok) {
                    throw new Error('Falha ao buscar')
                }
                const result = await response.json()
                console.log('Resultado:', result)
                setData(result)
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError(err.message);
                }
            } finally {
                setLoading(false);
            }
        }
        get_data()
        console.log('Data:', data)
        return () => controller.abort();
    }, [])

    if (loading) return <p>Carregando produtos...</p>;
    if (error) return <p>Erro: {error}</p>;

    return (
        <div className="grid grid-cols-1 gap-4 xsm:grid-cols-2 md:gap-6 lg:grid-cols-3 w-[90%] xl:grid-cols-4 max-w-[420px] m-auto">
            {data.map((product) => (
                <div key={product.id} className="box-cards mb-3 flex w-full flex-col overflow-hidden bg-card  m-auto">
                    <div className="relative rounded-2xl shadow-[0_0_3px_rgba(0,0,0,0.1)] overflow-hidden border border-gray-300/50">
                        <ProductPhotoCarousel
                            photos={Array.isArray(product.photo_urls) ? product.photo_urls.filter((photo) => photo?.photo_url) : []}
                            productName={product.name}
                        />
                    </div>
                    <div className="flex flex-col items-start">
                        <h3 className="name-product truncate font-extrabold mt-2">{product.name}</h3>
                        <p className="text-gray-500 text-[9pt] line-clamp-2 mb-2">{product.detail}</p>
                    </div>
                    <div className="flex mb-2 justify-start items-center price text-[10pt] whitespace-nowrap font-extrabold">
                        <span className="font-bold text-[13pt]">{product.price} KZ</span>
                        <Store className="w-[14px] mx-1.5 ml-[18px]" />
                        <span className="truncate text-blue-400 py-2 cursor-pointer">{product.seller.seller_name}</span>
                    </div>
                    <button className="flex justify-center items-center p-3 px-3.5 hover:bg-zinc-800 bg-primary mb-3 w-full text-secondary rounded-lg shadow-[0_0_3px_rgba(0,0,0,0.3)] m"><ShoppingCart className="mr-2 w-[18px]" /> Comprar</button>
                </div>
            ))}
        </div>
    )
}