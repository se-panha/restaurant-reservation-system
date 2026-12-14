import Icon from "./Icon";

export const IMG = "https://restaurant-app-alpha-two.vercel.app/assets/images/";
export const photos = {
  amok: IMG + "hero_fish_amok_1791008494075.jpg",
  loklak: IMG + "food_beef_loklak_1791008513667.jpg",
  crab: IMG + "food_kampot_crab_1791012860768.jpg",
  pizza: IMG + "food_woodfired_pizza_1791008525159.jpg",
  pasta: IMG + "food_truffle_pasta_1791012882536.jpg",
  dimsum: IMG + "food_dim_sum_1791008539070.jpg",
  duck: IMG + "food_peking_duck_1791012848187.jpg",
  cocktail: IMG + "drinks_signature_cocktail_1791008552489.jpg",
  mango: IMG + "food_mango_sticky_rice_1791012871422.jpg",
};

export default function ImageBox({
  src,
  alt,
  className = "h-40",
}: {
  src?: string;
  alt: string;
  className?: string;
}) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} className={`w-full object-cover ${className}`} />
    );
  }
  return (
    <div className={`flex w-full items-center justify-center border-2 border-dashed border-orange-200 bg-orange-50/60 text-orange-400 ${className}`}>
      <div className="text-center">
        <Icon name="image" className="mx-auto h-7 w-7" />
        <p className="mt-1 text-xs font-medium">Add photo</p>
      </div>
    </div>
  );
}
