import ProductCard from "@/components/products/ProductCard";
import { products } from "@/lib/products";

export default function WishlistPage() {
    const wishlistItems = products.slice(1, 4);
    return (
        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="space-y-2 mb-12 text-center">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">My Wishlist</h1>
                <p className="max-w-[900px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Your saved items for future purchase.
                </p>
            </div>

            {wishlistItems.length > 0 ? (
                <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {wishlistItems.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                 <div className="text-center text-muted-foreground">
                    <p>Your wishlist is empty.</p>
                </div>
            )}
        </div>
    )
}
